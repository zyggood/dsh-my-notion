/**
 * Tiny, dependency-free formula language for Notion-style formula properties.
 *
 * The tokenizer, recursive-descent parser and tree evaluator in this module are
 * deliberately self-contained. Formula text is never interpreted as JavaScript.
 *
 * @module dsh-my-notion/lib/formula
 */

const BUILTIN_FUNCTIONS = Object.freeze(new Set([
  'concat',
  'length',
  'round',
  'floor',
  'ceil',
  'abs',
  'min',
  'max',
  'empty',
  'now',
  'datebetween',
  'formatdate',
  'tonumber',
  'format',
  'contains',
  'lower',
  'upper',
  'trim',
  'if',
]))

const DEFAULT_MAX_DEPTH = 32

const IDENT_START_RE = /[A-Za-z_$]/
const IDENT_PART_RE = /[A-Za-z0-9_$]/
const NUMBER_RE = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/
const HEX_RE = /^[0-9A-Fa-f]{4}$/

/**
 * Build a syntax error with a stable, user-facing prefix.
 * @param {string} message
 * @param {number} position - Zero-based source offset.
 * @returns {Error}
 */
function syntaxError(message, position) {
  return new Error(`Formula syntax error at position ${position + 1}: ${message}`)
}

/**
 * Convert any thrown value into a clean error message.
 * @param {unknown} error
 * @returns {string}
 */
function errorMessage(error) {
  if (error instanceof Error) return error.message
  return String(error)
}

/**
 * Tokenize formula source.
 * @param {string} source
 * @returns {{ type: string, value?: unknown, position: number }[]}
 */
function tokenize(source) {
  const tokens = []
  let index = 0

  while (index < source.length) {
    const ch = source[index]

    if (/\s/.test(ch)) {
      index += 1
      continue
    }

    if (ch === '"' || ch === "'") {
      const quote = ch
      const start = index
      index += 1
      let value = ''
      let closed = false

      while (index < source.length) {
        const current = source[index]
        if (current === quote) {
          index += 1
          closed = true
          break
        }

        if (current === '\\') {
          index += 1
          if (index >= source.length) {
            throw syntaxError('Unterminated escape sequence in string literal', start)
          }
          const escape = source[index]
          switch (escape) {
            case 'n': value += '\n'; index += 1; break
            case 'r': value += '\r'; index += 1; break
            case 't': value += '\t'; index += 1; break
            case 'b': value += '\b'; index += 1; break
            case 'f': value += '\f'; index += 1; break
            case '\\': value += '\\'; index += 1; break
            case '"': value += '"'; index += 1; break
            case "'": value += "'"; index += 1; break
            case '/': value += '/'; index += 1; break
            case 'u': {
              const digits = source.slice(index + 1, index + 5)
              if (!HEX_RE.test(digits)) {
                throw syntaxError('Invalid Unicode escape sequence in string literal', index - 1)
              }
              value += String.fromCharCode(Number.parseInt(digits, 16))
              index += 5
              break
            }
            default:
              throw syntaxError(`Unsupported escape sequence "\\${escape}" in string literal`, index - 1)
          }
          continue
        }

        value += current
        index += 1
      }

      if (!closed) {
        throw syntaxError('Unterminated string literal', start)
      }

      tokens.push({ type: 'string', value, position: start })
      continue
    }

    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[index + 1] ?? ''))) {
      const start = index
      const match = NUMBER_RE.exec(source.slice(index))
      if (!match) throw syntaxError('Invalid number literal', start)
      const literal = match[0]
      index += literal.length
      tokens.push({ type: 'number', value: Number(literal), position: start })
      continue
    }

    if (IDENT_START_RE.test(ch)) {
      const start = index
      index += 1
      while (index < source.length && IDENT_PART_RE.test(source[index])) index += 1
      tokens.push({ type: 'identifier', value: source.slice(start, index), position: start })
      continue
    }

    if (ch === '(' || ch === ')' || ch === '+' || ch === '-' || ch === '*' ||
        ch === '/' || ch === '%' || ch === '?' || ch === ':' || ch === ',') {
      tokens.push({ type: 'punctuation', value: ch, position: index })
      index += 1
      continue
    }

    if (ch === '!') {
      if (source[index + 1] === '=') {
        tokens.push({ type: 'operator', value: '!=', position: index })
        index += 2
      } else {
        tokens.push({ type: 'operator', value: '!', position: index })
        index += 1
      }
      continue
    }

    if (ch === '=') {
      if (source[index + 1] === '=') {
        tokens.push({ type: 'operator', value: '==', position: index })
        index += 2
        continue
      }
      throw syntaxError('Unexpected "="; equality requires "=="', index)
    }

    if (ch === '<' || ch === '>') {
      const next = source[index + 1]
      if (next === '=') {
        tokens.push({ type: 'operator', value: `${ch}=`, position: index })
        index += 2
      } else {
        tokens.push({ type: 'operator', value: ch, position: index })
        index += 1
      }
      continue
    }

    if (ch === '&' || ch === '|') {
      if (source[index + 1] === ch) {
        tokens.push({ type: 'operator', value: `${ch}${ch}`, position: index })
        index += 2
        continue
      }
      throw syntaxError(`Unexpected "${ch}"; logical operators require "${ch}${ch}"`, index)
    }

    throw syntaxError(`Unexpected character "${ch}"`, index)
  }

  tokens.push({ type: 'eof', position: source.length })
  return tokens
}

/**
 * Recursive-descent parser for the formula grammar.
 * @param {{ type: string, value?: unknown, position: number }[]} tokens
 * @returns {Record<string, unknown>}
 */
function parseTokens(tokens) {
  let index = 0

  const peek = () => tokens[index]
  const advance = () => tokens[index++]
  const atPunctuation = (value) => peek().type === 'punctuation' && peek().value === value
  const atOperator = (value) => (
    (peek().type === 'operator' || peek().type === 'punctuation') &&
    peek().value === value
  )
  const atWord = (...words) => peek().type === 'identifier' && words.includes(String(peek().value).toLowerCase())

  const consumePunctuation = (value, message) => {
    if (!atPunctuation(value)) throw syntaxError(message, peek().position)
    return advance()
  }

  const parsePrimary = () => {
    const token = peek()

    if (token.type === 'number') {
      advance()
      return { type: 'literal', value: token.value }
    }

    if (token.type === 'string') {
      advance()
      return { type: 'literal', value: token.value }
    }

    if (token.type === 'identifier') {
      const word = String(token.value)
      const lower = word.toLowerCase()

      if (lower === 'true' || lower === 'false') {
        advance()
        return { type: 'literal', value: lower === 'true' }
      }
      if (lower === 'null') {
        advance()
        return { type: 'literal', value: null }
      }

      advance()
      if (!atPunctuation('(')) {
        throw syntaxError(`Unexpected identifier "${word}"; expected a function call`, token.position)
      }
      advance()
      const args = []
      if (!atPunctuation(')')) {
        while (true) {
          args.push(parseTernary())
          if (atPunctuation(',')) {
            advance()
            if (atPunctuation(')')) {
              throw syntaxError('Trailing comma in function call', peek().position)
            }
            continue
          }
          break
        }
      }
      consumePunctuation(')', 'Expected ")" to close function call')

      const call = { type: 'call', name: lower, args }
      if (lower === 'prop') {
        if (args.length !== 1 || args[0].type !== 'literal' || typeof args[0].value !== 'string') {
          throw syntaxError('prop() requires exactly one string literal argument', token.position)
        }
        call.propertyName = args[0].value
      }
      return call
    }

    if (token.type === 'punctuation' && token.value === '(') {
      advance()
      const expression = parseTernary()
      consumePunctuation(')', 'Expected ")" to close grouped expression')
      return expression
    }

    if (token.type === 'eof') {
      throw syntaxError('Unexpected end of formula', token.position)
    }

    throw syntaxError(`Unexpected token "${String(token.value ?? token.type)}"`, token.position)
  }

  const parseUnary = () => {
    if (atOperator('-') || atOperator('!')) {
      const operator = advance().value
      return { type: 'unary', operator, argument: parseUnary() }
    }
    if (atWord('not')) {
      advance()
      return { type: 'unary', operator: '!', argument: parseUnary() }
    }
    return parsePrimary()
  }

  const parseMultiplicative = () => {
    let left = parseUnary()
    while (atOperator('*') || atOperator('/') || atOperator('%')) {
      const operator = advance().value
      const right = parseUnary()
      left = { type: 'binary', operator, left, right }
    }
    return left
  }

  const parseAdditive = () => {
    let left = parseMultiplicative()
    while (atOperator('+') || atOperator('-')) {
      const operator = advance().value
      const right = parseMultiplicative()
      left = { type: 'binary', operator, left, right }
    }
    return left
  }

  const parseComparison = () => {
    let left = parseAdditive()
    while (atOperator('>') || atOperator('>=') || atOperator('<') || atOperator('<=')) {
      const operator = advance().value
      const right = parseAdditive()
      left = { type: 'binary', operator, left, right }
    }
    return left
  }

  const parseEquality = () => {
    let left = parseComparison()
    while (atOperator('==') || atOperator('!=')) {
      const operator = advance().value
      const right = parseComparison()
      left = { type: 'binary', operator, left, right }
    }
    return left
  }

  const parseAnd = () => {
    let left = parseEquality()
    while (atOperator('&&') || atWord('and')) {
      advance()
      const right = parseEquality()
      left = { type: 'binary', operator: '&&', left, right }
    }
    return left
  }

  const parseOr = () => {
    let left = parseAnd()
    while (atOperator('||') || atWord('or')) {
      advance()
      const right = parseAnd()
      left = { type: 'binary', operator: '||', left, right }
    }
    return left
  }

  const parseTernary = () => {
    const test = parseOr()
    if (!atPunctuation('?')) return test
    advance()
    const consequent = parseTernary()
    consumePunctuation(':', 'Expected ":" in ternary expression')
    const alternate = parseTernary()
    return { type: 'ternary', test, consequent, alternate }
  }

  const ast = parseTernary()
  if (peek().type !== 'eof') {
    throw syntaxError(`Unexpected token "${String(peek().value ?? peek().type)}"`, peek().position)
  }
  return ast
}

/**
 * Walk every node in an AST.
 * @param {Record<string, unknown>} node
 * @param {(node: Record<string, unknown>) => void} visit
 */
function walkAst(node, visit) {
  if (!node || typeof node !== 'object') return
  visit(node)
  switch (node.type) {
    case 'unary':
      walkAst(node.argument, visit)
      break
    case 'binary':
      walkAst(node.left, visit)
      walkAst(node.right, visit)
      break
    case 'ternary':
      walkAst(node.test, visit)
      walkAst(node.consequent, visit)
      walkAst(node.alternate, visit)
      break
    case 'call':
      for (const arg of node.args ?? []) walkAst(arg, visit)
      break
    default:
      break
  }
}

/**
 * Collect referenced property keys from prop(...) calls, preserving first-use order.
 * @param {Record<string, unknown>} ast
 * @returns {string[]}
 */
function collectReferencedProperties(ast) {
  const names = []
  const seen = new Set()
  walkAst(ast, (node) => {
    if (node.type === 'call' && node.name === 'prop' && typeof node.propertyName === 'string') {
      if (!seen.has(node.propertyName)) {
        seen.add(node.propertyName)
        names.push(node.propertyName)
      }
    }
  })
  return names
}

const MAX_FORMULA_CACHE = 512
const FORMULA_AST_CACHE = new Map()
const FORMULA_NUMBER_FORMATTER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

function arrayMin(numbers) {
  let min = numbers[0]
  for (let i = 1; i < numbers.length; i += 1) {
    if (numbers[i] < min) min = numbers[i]
  }
  return min
}

function arrayMax(numbers) {
  let max = numbers[0]
  for (let i = 1; i < numbers.length; i += 1) {
    if (numbers[i] > max) max = numbers[i]
  }
  return max
}

/**
 * Parse a formula expression into an AST (cached by expression string).
 *
 * @param {string} expression
 * @returns {{ ok: true, ast: Record<string, unknown>, referencedProps: string[] } | { ok: false, error: string }}
 */
export function parseFormula(expression) {
  if (typeof expression !== 'string') {
    return { ok: false, error: 'Formula expression must be a string.' }
  }
  const cached = FORMULA_AST_CACHE.get(expression)
  if (cached) {
    FORMULA_AST_CACHE.delete(expression)
    FORMULA_AST_CACHE.set(expression, cached)
    return cached
  }
  let result
  try {
    const ast = parseTokens(tokenize(expression))
    result = { ok: true, ast, referencedProps: collectReferencedProperties(ast) }
  } catch (error) {
    result = { ok: false, error: errorMessage(error) }
  }
  if (FORMULA_AST_CACHE.size >= MAX_FORMULA_CACHE) {
    const oldestKey = FORMULA_AST_CACHE.keys().next().value
    if (oldestKey !== undefined) FORMULA_AST_CACHE.delete(oldestKey)
  }
  FORMULA_AST_CACHE.set(expression, result)
  return result
}

/**
 * Build exact id, exact name and case-insensitive name resolvers.
 * @param {unknown} properties
 */
export function createPropertyResolver(properties) {
  const list = Array.isArray(properties) ? properties.filter(p => p && typeof p === 'object') : []
  const byId = new Map()
  const byExactName = new Map()
  const byLowerName = new Map()

  for (const prop of list) {
    if (typeof prop.id === 'string' && !byId.has(prop.id)) byId.set(prop.id, prop)
    if (typeof prop.name === 'string') {
      if (!byExactName.has(prop.name)) byExactName.set(prop.name, prop)
      const lower = prop.name.toLowerCase()
      if (!byLowerName.has(lower)) byLowerName.set(lower, prop)
    }
  }

  return {
    list,
    resolve(key) {
      if (typeof key !== 'string') return null
      if (byId.has(key)) return byId.get(key)
      if (byExactName.has(key)) return byExactName.get(key)
      return byLowerName.get(key.toLowerCase()) ?? null
    },
  }
}

/**
 * Verify a call's argument count against its declared signature.
 * @param {string} name
 * @param {number} count
 * @returns {string | null}
 */
function arityError(name, count) {
  const fixed = {
    length: [1, 1],
    round: [1, 2],
    floor: [1, 1],
    ceil: [1, 1],
    abs: [1, 1],
    empty: [1, 1],
    now: [0, 0],
    datebetween: [3, 3],
    formatdate: [2, 2],
    tonumber: [1, 1],
    format: [1, 1],
    contains: [2, 2],
    lower: [1, 1],
    upper: [1, 1],
    trim: [1, 1],
    if: [3, 3],
  }

  if (name === 'concat') return null
  if (name === 'min' || name === 'max') {
    return count >= 1 ? null : `Function ${name} expects at least 1 argument, got ${count}`
  }

  const range = fixed[name]
  if (!range) return null
  const [min, max] = range
  if (count < min || count > max) {
    const expected = min === max ? `${min}` : `${min}-${max}`
    return `Function ${name} expects ${expected} argument${max === 1 ? '' : 's'}, got ${count}`
  }
  return null
}

/**
 * Validate syntax, known functions, arity and property references.
 *
 * @param {string} expression
 * @param {unknown} properties
 * @returns {{ ok: true, referencedProps: string[] } | { ok: false, error: string }}
 */
export function validateFormula(expression, properties) {
  const parsed = parseFormula(expression)
  if (!parsed.ok) return parsed

  const resolver = createPropertyResolver(properties)
  let validationError = null

  walkAst(parsed.ast, (node) => {
    if (validationError || node.type !== 'call') return
    const name = String(node.name)
    const args = Array.isArray(node.args) ? node.args : []

    if (name === 'prop') {
      if (typeof node.propertyName !== 'string' || !resolver.resolve(node.propertyName)) {
        validationError = `Unknown property: "${String(node.propertyName)}"`
      }
      return
    }

    if (!BUILTIN_FUNCTIONS.has(name)) {
      validationError = `Unknown function: ${name}`
      return
    }

    const problem = arityError(name, args.length)
    if (problem) validationError = problem
  })

  if (validationError) return { ok: false, error: validationError }
  return { ok: true, referencedProps: parsed.referencedProps }
}

/**
 * Return a formula value category.
 * @param {unknown} value
 * @returns {'string' | 'number' | 'boolean' | 'date' | 'null' | 'array' | 'object'}
 */
export function formulaValueType(value) {
  if (value === null || value === undefined) return 'null'
  if (value instanceof Date) return 'date'
  if (Array.isArray(value)) return 'array'
  switch (typeof value) {
    case 'string': return 'string'
    case 'number': return 'number'
    case 'boolean': return 'boolean'
    case 'object': return 'object'
    default: return 'object'
  }
}

/**
 * Interpret a value as a boolean for formula conditions.
 * @param {unknown} value
 * @returns {boolean}
 */
function isTruthy(value) {
  if (value === null || value === undefined) return false
  if (typeof value === 'boolean') return value
  if (typeof value === 'number') return Number.isFinite(value) && value !== 0
  if (typeof value === 'string') return value.length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}

/**
 * Convert a scalar to a finite number, or NaN.
 * @param {unknown} value
 * @returns {number}
 */
function numericValue(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : Number.NaN
  if (typeof value === 'boolean') return value ? 1 : 0
  if (value === null || value === undefined) return 0
  if (value instanceof Date) {
    const ms = value.getTime()
    return Number.isFinite(ms) ? ms : Number.NaN
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return 0
    return Number(trimmed)
  }
  return Number.NaN
}

/**
 * Format a value for concat().
 * @param {unknown} value
 * @returns {string}
 */
function concatString(value) {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) return value.toISOString()
  if (Array.isArray(value)) return value.map(concatString).join(', ')
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }
  return String(value)
}

/**
 * Convert a date-like value to a JavaScript Date, or null when invalid.
 * Date-only strings use local midnight so calendar formatting stays stable.
 * @param {unknown} value
 * @returns {Date | null}
 */
function parseDate(value) {
  if (value === null || value === undefined || value === '') return null
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : new Date(value.getTime())
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return null
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return null
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed)
    if (dateOnly) {
      const year = Number(dateOnly[1])
      const month = Number(dateOnly[2]) - 1
      const day = Number(dateOnly[3])
      const date = new Date(year, month, day)
      return Number.isNaN(date.getTime()) ? null : date
    }
    if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
      const numeric = Number(trimmed)
      if (!Number.isFinite(numeric)) return null
      const date = new Date(numeric)
      return Number.isNaN(date.getTime()) ? null : date
    }
    const parsed = new Date(trimmed)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }
  if (typeof value === 'object' && !Array.isArray(value) && 'start' in value) {
    return parseDate(value.start)
  }
  return null
}

/**
 * Compare two values for `==` using formula-friendly null and date semantics.
 * @param {unknown} left
 * @param {unknown} right
 * @returns {boolean}
 */
function valuesEqual(left, right) {
  const a = left === undefined ? null : left
  const b = right === undefined ? null : right
  if (a === null || b === null) return a === b

  const aDate = a instanceof Date ? a : null
  const bDate = b instanceof Date ? b : null
  if (aDate && bDate) return aDate.getTime() === bDate.getTime()

  if (typeof a === 'number' || typeof b === 'number') {
    const an = numericValue(a)
    const bn = numericValue(b)
    if (Number.isFinite(an) && Number.isFinite(bn)) return an === bn
  }

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false
    return a.every((item, index) => valuesEqual(item, b[index]))
  }

  return a === b
}

/**
 * Compare two values for ordering.
 * @param {unknown} left
 * @param {unknown} right
 * @returns {number}
 */
function compareValues(left, right) {
  const aDate = left instanceof Date ? left : parseDate(left)
  const bDate = right instanceof Date ? right : parseDate(right)
  const leftLooksDate = left instanceof Date || (typeof left === 'string' && /^\d{4}-\d{2}-\d{2}/.test(left))
  const rightLooksDate = right instanceof Date || (typeof right === 'string' && /^\d{4}-\d{2}-\d{2}/.test(right))
  if (leftLooksDate && rightLooksDate && aDate && bDate) {
    return aDate.getTime() - bDate.getTime()
  }

  if ((typeof left === 'number' || typeof right === 'number') &&
      Number.isFinite(numericValue(left)) && Number.isFinite(numericValue(right))) {
    return numericValue(left) - numericValue(right)
  }

  const a = concatString(left)
  const b = concatString(right)
  if (a < b) return -1
  if (a > b) return 1
  return 0
}

/**
 * Read a property from row context using id/name precedence.
 * @param {Record<string, unknown>} context
 * @param {Record<string, unknown>} propDef
 * @param {string} requestedName
 * @returns {unknown}
 */
function readContextProperty(context, propDef, requestedName) {
  const rowContext = context.rowContext && typeof context.rowContext === 'object' ? context.rowContext : {}
  const propBag = rowContext.properties && typeof rowContext.properties === 'object' ? rowContext.properties : null
  const candidates = [propDef.id, propDef.name, requestedName].filter(name => typeof name === 'string' && name)

  for (const candidate of candidates) {
    if (propBag && Object.hasOwn(propBag, candidate)) return propBag[candidate]
  }
  for (const candidate of candidates) {
    if (Object.hasOwn(rowContext, candidate)) return rowContext[candidate]
  }
  return undefined
}

/**
 * Resolve a prop(...) node, recursively evaluating formula properties.
 * @param {Record<string, unknown>} node
 * @param {Record<string, unknown>} context
 * @returns {unknown}
 */
function evaluateProperty(node, context) {
  const name = String(node.propertyName)
  const propDef = context.resolver.resolve(name)
  if (!propDef) {
    const lower = name.toLowerCase()
    const rowContext = context.rowContext && typeof context.rowContext === 'object' ? context.rowContext : {}
    if (lower === 'title') return rowContext.title ?? null
    if (lower === 'created_time' || lower === 'createdat' || lower === 'created_at') return rowContext.createdAt ?? null
    if (lower === 'updated_time' || lower === 'updatedat' || lower === 'updated_at') return rowContext.updatedAt ?? null
    throw new Error(`Unknown property: "${name}"`)
  }

  if (propDef.type === 'formula') {
    const expression = typeof propDef.formulaExpression === 'string'
      ? propDef.formulaExpression
      : (typeof propDef.formula === 'string'
          ? propDef.formula
          : (typeof propDef.expression === 'string' ? propDef.expression : null))
    if (!expression || !expression.trim()) {
      throw new Error(`Formula property "${propDef.name ?? propDef.id ?? name}" has no formula expression.`)
    }

    const identity = String(propDef.id ?? propDef.name ?? name)
    if (context.memo && context.memo.has(identity)) {
      return context.memo.get(identity)
    }
    if (context.visited.has(identity)) {
      throw new Error(`Circular formula reference detected at "${propDef.name ?? identity}".`)
    }

    context.visited.add(identity)
    try {
      const result = evaluateInternal(expression, context.rowContext, context.resolver.list, {
        ...context.options,
        resolver: context.resolver,
        memo: context.memo,
        visited: context.visited,
        depth: context.depth + 1,
        maxDepth: context.maxDepth,
      })
      if (context.memo) context.memo.set(identity, result)
      return result
    } finally {
      context.visited.delete(identity)
    }
  }

  const type = String(propDef.type ?? '')
  const rowContext = context.rowContext && typeof context.rowContext === 'object' ? context.rowContext : {}
  if (type === 'title') return rowContext.title ?? null
  if (type === 'created_time') return rowContext.createdAt ?? null
  if (type === 'updated_time') return rowContext.updatedAt ?? null

  const value = readContextProperty(context, propDef, name)
  return value === undefined ? null : value
}

/**
 * Evaluate an expression tree.
 * @param {Record<string, unknown>} node
 * @param {Record<string, unknown>} context
 * @returns {unknown}
 */
function evaluateNode(node, context) {
  switch (node.type) {
    case 'literal':
      return node.value

    case 'property':
      return evaluateProperty(node, context)

    case 'unary': {
      const value = evaluateNode(node.argument, context)
      if (node.operator === '!') return !isTruthy(value)
      const numeric = numericValue(value)
      if (!Number.isFinite(numeric)) throw new Error('Unary "-" requires a numeric value.')
      return numeric === 0 ? 0 : -numeric
    }

    case 'binary':
      return evaluateBinary(node, context)

    case 'ternary': {
      const condition = evaluateNode(node.test, context)
      return isTruthy(condition)
        ? evaluateNode(node.consequent, context)
        : evaluateNode(node.alternate, context)
    }

    case 'call':
      return evaluateCall(node, context)

    default:
      throw new Error(`Unsupported formula node: ${String(node.type)}`)
  }
}

/**
 * Evaluate a binary operator, short-circuiting logical operators.
 * @param {Record<string, unknown>} node
 * @param {Record<string, unknown>} context
 * @returns {unknown}
 */
function evaluateBinary(node, context) {
  const operator = String(node.operator)

  if (operator === '||') {
    if (isTruthy(evaluateNode(node.left, context))) return true
    return isTruthy(evaluateNode(node.right, context))
  }
  if (operator === '&&') {
    if (!isTruthy(evaluateNode(node.left, context))) return false
    return isTruthy(evaluateNode(node.right, context))
  }

  const left = evaluateNode(node.left, context)
  const right = evaluateNode(node.right, context)

  switch (operator) {
    case '==':
      return valuesEqual(left, right)
    case '!=':
      return !valuesEqual(left, right)
    case '>':
      return compareValues(left, right) > 0
    case '>=':
      return compareValues(left, right) >= 0
    case '<':
      return compareValues(left, right) < 0
    case '<=':
      return compareValues(left, right) <= 0
    case '+':
      if (typeof left === 'string' || typeof right === 'string') {
        return concatString(left) + concatString(right)
      }
      return finiteArithmetic(numericValue(left) + numericValue(right), '+')
    case '-':
      return finiteArithmetic(numericValue(left) - numericValue(right), '-')
    case '*':
      return finiteArithmetic(numericValue(left) * numericValue(right), '*')
    case '/': {
      const divisor = numericValue(right)
      if (!Number.isFinite(divisor)) throw new Error('Division requires numeric values.')
      if (divisor === 0) return null
      return finiteArithmetic(numericValue(left) / divisor, '/')
    }
    case '%': {
      const divisor = numericValue(right)
      if (!Number.isFinite(divisor)) throw new Error('Modulo requires numeric values.')
      if (divisor === 0) return null
      return finiteArithmetic(numericValue(left) % divisor, '%')
    }
    default:
      throw new Error(`Unsupported operator: ${operator}`)
  }
}

/**
 * Normalize `-0` to `+0`.
 * @param {number} value
 * @returns {number}
 */
function normalizeZero(value) {
  return value === 0 ? 0 : value
}

/**
 * Reject non-finite arithmetic results (overflow) and normalize -0.
 * @param {number} value
 * @param {string} operator
 * @returns {number | null}
 */
function finiteArithmetic(value, operator) {
  if (!Number.isFinite(value)) {
    throw new Error(`Arithmetic operator "${operator}" produced a non-finite value.`)
  }
  return normalizeZero(value)
}

/**
 * Return the flattened scalar list used by aggregate functions.
 * @param {unknown[]} args
 * @returns {unknown[]}
 */
function flattenValues(args) {
  const out = []
  const visit = (value) => {
    if (Array.isArray(value)) {
      for (const item of value) visit(item)
      return
    }
    out.push(value)
  }
  for (const arg of args) visit(arg)
  return out
}

/**
 * Support the requested dateBetween units, singular and plural.
 * @param {string} unit
 * @returns {string | null}
 */
function normalizeDateUnit(unit) {
  const lower = String(unit).trim().toLowerCase()
  if (lower === 'millisecond' || lower === 'milliseconds') return 'milliseconds'
  if (lower === 'second' || lower === 'seconds') return 'seconds'
  if (lower === 'minute' || lower === 'minutes') return 'minutes'
  if (lower === 'hour' || lower === 'hours') return 'hours'
  if (lower === 'day' || lower === 'days') return 'days'
  if (lower === 'week' || lower === 'weeks') return 'weeks'
  if (lower === 'month' || lower === 'months') return 'months'
  if (lower === 'year' || lower === 'years') return 'years'
  return null
}

/**
 * Calculate date1 - date2 in the requested unit.
 * @param {unknown} first
 * @param {unknown} second
 * @param {unknown} unitValue
 * @returns {number}
 */
function dateBetween(first, second, unitValue) {
  const date1 = parseDate(first)
  const date2 = parseDate(second)
  if (!date1 || !date2) throw new Error('dateBetween() requires two valid dates.')
  const unit = normalizeDateUnit(String(unitValue))
  if (!unit) throw new Error(`Unsupported date unit: "${String(unitValue)}"`)

  const diff = date1.getTime() - date2.getTime()
  switch (unit) {
    case 'milliseconds': return normalizeZero(Math.trunc(diff))
    case 'seconds': return normalizeZero(Math.trunc(diff / 1000))
    case 'minutes': return normalizeZero(Math.trunc(diff / 60000))
    case 'hours': return normalizeZero(Math.trunc(diff / 3600000))
    case 'days': return normalizeZero(Math.trunc(diff / 86400000))
    case 'weeks': return normalizeZero(Math.trunc(diff / 604800000))
    case 'months': {
      const monthDiff = (date1.getFullYear() - date2.getFullYear()) * 12 +
        (date1.getMonth() - date2.getMonth())
      return normalizeZero(Math.trunc(monthDiff))
    }
    case 'years': {
      const monthDiff = (date1.getFullYear() - date2.getFullYear()) * 12 +
        (date1.getMonth() - date2.getMonth())
      return normalizeZero(Math.trunc(monthDiff / 12))
    }
    default:
      throw new Error(`Unsupported date unit: "${unit}"`)
  }
}

/**
 * Format a date with the supported token set.
 * @param {unknown} value
 * @param {unknown} fmt
 * @returns {string}
 */
function formatDateFormula(value, fmt) {
  const date = parseDate(value)
  if (!date) throw new Error('formatDate() requires a valid date.')
  if (typeof fmt !== 'string') throw new Error('formatDate() requires a string format.')
  const pad = (number, width = 2) => String(number).padStart(width, '0')
  const hours12 = date.getHours() % 12 || 12
  return fmt.replace(/YYYY|YY|MM|DD|HH|hh|mm|ss/g, (token) => {
    switch (token) {
      case 'YYYY': return pad(date.getFullYear(), 4)
      case 'YY': return pad(date.getFullYear() % 100, 2)
      case 'MM': return pad(date.getMonth() + 1)
      case 'DD': return pad(date.getDate())
      case 'HH': return pad(date.getHours())
      case 'hh': return pad(hours12)
      case 'mm': return pad(date.getMinutes())
      case 'ss': return pad(date.getSeconds())
      default: return token
    }
  })
}

/**
 * Coerce a value to a number for toNumber().
 * @param {unknown} value
 * @returns {number}
 */
function toNumberFormula(value) {
  if (typeof value === 'number') return value
  if (typeof value === 'boolean') return value ? 1 : 0
  if (value === null || value === undefined || value === '') return 0
  if (value instanceof Date) return value.getTime()
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return 0
    return Number(trimmed)
  }
  return Number(value)
}

/**
 * User-facing format() implementation.
 * @param {unknown} value
 * @returns {string}
 */
function formatFormula(value) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return ''
    return FORMULA_NUMBER_FORMATTER.format(value)
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? '' : value.toISOString()
  }
  if (Array.isArray(value)) return value.map(formatFormula).join(', ')
  if (typeof value === 'object') return concatString(value)
  return String(value)
}

/**
 * Evaluate one call node.
 * @param {Record<string, unknown>} node
 * @param {Record<string, unknown>} context
 * @returns {unknown}
 */
function evaluateCall(node, context) {
  const name = String(node.name)
  const args = Array.isArray(node.args) ? node.args : []

  if (name !== 'prop' && !BUILTIN_FUNCTIONS.has(name)) {
    throw new Error(`Unknown function: ${name}`)
  }
  const problem = name === 'prop' ? null : arityError(name, args.length)
  if (problem) throw new Error(problem)

  if (name === 'if') {
    return isTruthy(evaluateNode(args[0], context))
      ? evaluateNode(args[1], context)
      : evaluateNode(args[2], context)
  }

  if (name === 'prop') return evaluateProperty(node, context)

  const values = args.map(arg => evaluateNode(arg, context))

  switch (name) {
    case 'concat':
      return values.map(concatString).join('')

    case 'length': {
      const value = values[0]
      if (value === null || value === undefined) return 0
      if (Array.isArray(value)) return value.length
      if (typeof value === 'string') return value.length
      return concatString(value).length
    }

    case 'round': {
      const numeric = numericValue(values[0])
      if (!Number.isFinite(numeric)) throw new Error('round() requires a numeric value.')
      const decimals = values.length > 1 ? Math.trunc(numericValue(values[1])) : 0
      if (!Number.isFinite(decimals)) throw new Error('round() requires a numeric decimal count.')
      const bounded = Math.max(0, Math.min(15, decimals))
      const factor = 10 ** bounded
      const rounded = Math.round(numeric * factor) / factor
      return rounded === 0 ? 0 : rounded
    }

    case 'floor': {
      const numeric = numericValue(values[0])
      if (!Number.isFinite(numeric)) throw new Error('floor() requires a numeric value.')
      return normalizeZero(Math.floor(numeric))
    }

    case 'ceil': {
      const numeric = numericValue(values[0])
      if (!Number.isFinite(numeric)) throw new Error('ceil() requires a numeric value.')
      return normalizeZero(Math.ceil(numeric))
    }

    case 'abs': {
      const numeric = numericValue(values[0])
      if (!Number.isFinite(numeric)) throw new Error('abs() requires a numeric value.')
      return Math.abs(numeric)
    }

    case 'min':
    case 'max': {
      const numbers = flattenValues(values)
        .map(numericValue)
        .filter(value => Number.isFinite(value))
      if (numbers.length === 0) return null
      return name === 'min' ? arrayMin(numbers) : arrayMax(numbers)
    }

    case 'empty': {
      const value = values[0]
      if (value === null || value === undefined || value === '') return true
      if (typeof value === 'number' && Number.isNaN(value)) return true
      if (Array.isArray(value)) return value.length === 0
      return false
    }

    case 'now':
      return new Date().toISOString()

    case 'datebetween':
      return dateBetween(values[0], values[1], values[2])

    case 'formatdate':
      return formatDateFormula(values[0], values[1])

    case 'tonumber':
      return toNumberFormula(values[0])

    case 'format':
      return formatFormula(values[0])

    case 'contains':
      return concatString(values[0]).includes(concatString(values[1]))

    case 'lower':
      return concatString(values[0]).toLowerCase()

    case 'upper':
      return concatString(values[0]).toUpperCase()

    case 'trim':
      return concatString(values[0]).trim()

    default:
      throw new Error(`Unknown function: ${name}`)
  }
}

/**
 * Internal evaluator that throws on failure so nested formula calls can abort.
 * @param {string} expression
 * @param {unknown} rowContext
 * @param {unknown} properties
 * @param {Record<string, unknown>} options
 * @returns {unknown}
 */
function evaluateInternal(expression, rowContext, properties, options) {
  const parsed = parseFormula(expression)
  if (!parsed.ok) throw new Error(parsed.error)

  const depth = Number.isFinite(options.depth) && options.depth >= 0 ? Math.trunc(options.depth) : 0
  const maxDepth = Number.isFinite(options.maxDepth) && options.maxDepth >= 0
    ? Math.trunc(options.maxDepth)
    : DEFAULT_MAX_DEPTH
  if (depth > maxDepth) {
    throw new Error(`Formula evaluation exceeded the maximum depth of ${maxDepth}.`)
  }

  const resolver = options.resolver && typeof options.resolver.resolve === 'function'
    ? options.resolver
    : createPropertyResolver(properties)
  const memo = options.memo instanceof Map ? options.memo : null
  const visited = options.visited instanceof Set ? options.visited : new Set()
  const context = {
    rowContext: rowContext && typeof rowContext === 'object' ? rowContext : {},
    resolver,
    memo,
    options,
    visited,
    depth,
    maxDepth,
  }

  return evaluateNode(parsed.ast, context)
}

/**
 * Evaluate a formula against a row context.
 *
 * @param {string} expression
 * @param {unknown} rowContext
 * @param {unknown} properties
 * @param {{ visited?: Set<string>, depth?: number, maxDepth?: number, resolver?: { list: unknown[], resolve: (key: string) => any }, memo?: Map<string, unknown> }} [options]
 * @returns {{ ok: true, value: unknown, valueType: string } | { ok: false, error: string }}
 */
export function evaluateFormula(expression, rowContext, properties, options = {}) {
  const safeOptions = options && typeof options === 'object' ? options : {}
  try {
    const value = evaluateInternal(expression, rowContext, properties, safeOptions)
    return { ok: true, value, valueType: formulaValueType(value) }
  } catch (error) {
    return { ok: false, error: errorMessage(error) }
  }
}
