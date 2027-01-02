/**
 * DSH native LLM runtime adapter with zero `@deepseek-ai/*` runtime imports.
 *
 * Reads `ctx.get('llm')` and `ctx.get('agentDefaultModel')` dynamically so
 * unit tests and standalone environments degrade cleanly when no model is mounted.
 *
 * @module dsh-my-notion/lib/ai-runtime
 */

/**
 * Create a tagged error carrying a stable machine code.
 * @param {string} code
 * @param {string} message
 * @returns {Error & { code: string }}
 */
function createCodedError(code, message) {
  const err = new Error(message)
  if (code === 'aborted') err.name = 'AbortError'
  Object.defineProperty(err, 'code', { value: code, enumerable: true, configurable: true, writable: true })
  return /** @type {Error & { code: string }} */ (err)
}

/**
 * Normalize a `{ provider, model }` route object.
 * @param {unknown} raw
 * @returns {{ provider: string, model: string } | null}
 */
export function normalizeModelRoute(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const candidate = /** @type {{ provider?: unknown, model?: unknown }} */ (raw)
  const provider = typeof candidate.provider === 'string' ? candidate.provider.trim() : ''
  const model = typeof candidate.model === 'string' ? candidate.model.trim() : ''
  if (!provider || !model) return null
  return { provider, model }
}

/**
 * Safely read a Cordis service without throwing when absent.
 * @param {any} ctx
 * @param {string} key
 * @returns {any}
 */
function getService(ctx, key) {
  if (!ctx) return undefined
  try {
    if (typeof ctx.get === 'function') {
      const value = ctx.get(key)
      if (value !== undefined) return value
    }
  } catch {
    // Fall through to direct property access.
  }
  try {
    return ctx[key]
  } catch {
    return undefined
  }
}

/**
 * Build a lightweight AI runtime wrapper around DSH's `llm` and `agentDefaultModel`.
 *
 * @param {any} ctx
 */
export function createAiRuntime(ctx) {
  /**
   * Discover LLM availability, default model, and advertised models.
   * @param {AbortSignal} [signal]
   */
  async function getStatus(signal) {
    signal?.throwIfAborted?.()
    const llm = getService(ctx, 'llm')
    if (!llm || typeof llm.stream !== 'function') {
      return {
        available: false,
        defaultModel: null,
        models: [],
        reason: 'llm-unavailable',
      }
    }

    const defaultModelSvc = getService(ctx, 'agentDefaultModel')
    let defaultModel = null
    try {
      const sel = typeof defaultModelSvc?.currentSelection === 'function'
        ? defaultModelSvc.currentSelection()
        : null
      defaultModel = normalizeModelRoute(sel)
    } catch {
      defaultModel = null
    }

    /** @type {{ provider: string, providerName: string, id: string, name: string }[]} */
    const models = []
    if (typeof llm.listProviders === 'function') {
      let providers = []
      try {
        const list = llm.listProviders()
        if (Array.isArray(list)) providers = list
      } catch {
        providers = []
      }

      if (typeof llm.listModels === 'function') {
        const providerEntries = providers
          .map((p) => {
            const providerId = typeof p?.id === 'string' ? p.id.trim() : ''
            if (!providerId) return null
            const providerName = typeof p?.name === 'string' && p.name.trim() ? p.name.trim() : providerId
            return { providerId, providerName }
          })
          .filter(Boolean)

        const settled = await Promise.allSettled(
          providerEntries.map(async ({ providerId, providerName }) => {
            const advertised = await llm.listModels(providerId)
            return { providerId, providerName, advertised }
          }),
        )
        signal?.throwIfAborted?.()
        for (const item of settled) {
          if (item.status !== 'fulfilled') continue
          const { providerId, providerName, advertised } = item.value
          if (!Array.isArray(advertised)) continue
          for (const m of advertised) {
            const id = typeof m?.id === 'string' ? m.id.trim() : ''
            if (!id) continue
            const name = typeof m?.name === 'string' && m.name.trim() ? m.name.trim() : id
            models.push({ provider: providerId, providerName, id, name })
          }
        }
      }
    }

    if (!defaultModel && models.length > 0) {
      defaultModel = { provider: models[0].provider, model: models[0].id }
    }

    if (!defaultModel) {
      return {
        available: false,
        defaultModel: null,
        models,
        reason: 'no-model',
      }
    }

    return {
      available: true,
      defaultModel,
      models,
    }
  }

  /**
   * Resolve the exact `{ provider, model }` route for a request.
   * @param {unknown} requestedModel
   * @param {AbortSignal} [signal]
   * @returns {Promise<{ provider: string, model: string }>}
   */
  async function resolveRoute(requestedModel, signal) {
    const llm = getService(ctx, 'llm')
    if (!llm || typeof llm.stream !== 'function') {
      throw createCodedError('dsh-unavailable', 'DSH LLM service is not available')
    }
    const explicit = normalizeModelRoute(requestedModel)
    if (explicit) return explicit
    const status = await getStatus(signal)
    if (!status.available || !status.defaultModel) {
      throw createCodedError('dsh-unavailable', 'No model is configured in DeepSeek Harness')
    }
    return status.defaultModel
  }

  /**
   * Stream text deltas from a one-shot DSH LLM call.
   *
   * @param {object} opts
   * @param {string} [opts.system]
   * @param {string} opts.prompt
   * @param {{ provider: string, model: string } | null} [opts.model]
   * @param {number} [opts.maxTokens]
   * @param {number} [opts.temperature]
   * @param {AbortSignal} [opts.signal]
   */
  async function* streamText(opts) {
    const {
      system,
      prompt,
      model,
      maxTokens = 2048,
      temperature,
      signal,
    } = opts ?? {}

    signal?.throwIfAborted?.()
    const llm = getService(ctx, 'llm')
    if (!llm || typeof llm.stream !== 'function') {
      throw createCodedError('dsh-unavailable', 'DSH LLM service is not available')
    }

    const userPrompt = typeof prompt === 'string' ? prompt : ''
    if (!userPrompt.trim()) {
      throw createCodedError('bad-request', 'prompt is required')
    }

    const route = await resolveRoute(model, signal)
    signal?.throwIfAborted?.()

    const messages = [{ role: 'user', content: [{ type: 'text', text: userPrompt }] }]
    const resolvedMaxTokens = Number.isFinite(maxTokens) && maxTokens > 0
      ? Math.min(Math.round(maxTokens), 8192)
      : 2048

    let iterable
    if (typeof llm.prepareCall === 'function') {
      const prepared = await llm.prepareCall(
        { provider: route.provider, model: route.model, maxTokens: resolvedMaxTokens },
        signal,
      )
      signal?.throwIfAborted?.()
      const req = {
        ...prepared.config,
        messages,
        ...(typeof system === 'string' && system.trim() ? { system: system.trim() } : {}),
        ...(typeof temperature === 'number' && Number.isFinite(temperature) ? { temperature } : {}),
        ...(signal ? { signal } : {}),
      }
      iterable = prepared.stream(req)
    } else {
      const req = {
        provider: route.provider,
        model: route.model,
        messages,
        maxTokens: resolvedMaxTokens,
        ...(typeof system === 'string' && system.trim() ? { system: system.trim() } : {}),
        ...(typeof temperature === 'number' && Number.isFinite(temperature) ? { temperature } : {}),
        ...(signal ? { signal } : {}),
      }
      iterable = llm.stream(req)
    }

    let text = ''
    let usage = null
    let finishReason = 'stop'

    for await (const chunk of iterable) {
      signal?.throwIfAborted?.()
      if (!chunk || typeof chunk !== 'object') continue
      if (chunk.type === 'text-delta' && typeof chunk.text === 'string' && chunk.text.length > 0) {
        text += chunk.text
        yield { type: 'delta', text: chunk.text }
      } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string' && chunk.text.length > 0) {
        yield { type: 'reasoning', text: chunk.text }
      } else if (chunk.type === 'usage' && chunk.usage) {
        usage = chunk.usage
      } else if (chunk.type === 'finish' && chunk.reason) {
        const kind = chunk.reason.kind
        if (kind === 'error') {
          const failure = chunk.reason.failure ?? {}
          throw createCodedError(
            typeof failure.code === 'string' && failure.code ? failure.code : 'ai-failed',
            typeof failure.message === 'string' && failure.message ? failure.message : 'LLM request failed',
          )
        }
        if (kind === 'aborted') {
          const failure = chunk.reason.failure ?? {}
          throw createCodedError(
            'aborted',
            typeof failure.message === 'string' && failure.message ? failure.message : 'LLM request aborted',
          )
        }
        finishReason = typeof kind === 'string' ? kind : 'stop'
      }
    }

    signal?.throwIfAborted?.()
    yield {
      type: 'done',
      text,
      usage,
      finishReason,
      route,
    }
  }

  /**
   * Collect a full one-shot LLM text completion.
   * @param {Parameters<typeof streamText>[0]} opts
   */
  async function completeText(opts) {
    let result = {
      text: '',
      usage: null,
      finishReason: 'stop',
      route: null,
    }
    for await (const event of streamText(opts)) {
      if (event.type === 'done') {
        result = {
          text: event.text,
          usage: event.usage,
          finishReason: event.finishReason,
          route: event.route,
        }
      }
    }
    return result
  }

  return {
    getStatus,
    resolveRoute,
    streamText,
    completeText,
  }
}
