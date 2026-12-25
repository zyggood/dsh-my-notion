window.__ModuleLoader__.load({id:`dsh-my-notion`,factory:e=>{var t={exports:{}};t.exports;let n=e("react"),r=e("react-dom"),i=e("react/jsx-runtime"),a=Object.freeze([`slots`,`locale`,`layout`]),o=`dsh-my-notion`,s=`dsh-my-notion`,c=`my-notion`,l=`0.1.0`,u=`/api/dsh-my-notion/bootstrap`;function d(e){if(e&&typeof e==`object`){if(typeof e.panelInfo?.getSnapshot==`function`)try{let t=e.panelInfo.getSnapshot();if(t&&(typeof t.activePanelId==`string`||t.activePanelId===null))return t.activePanelId}catch{}if(typeof e.getActivePanel==`function`)try{let t=e.getActivePanel();if(typeof t==`string`||t===null)return t}catch{}for(let t of[`activePanelId`,`activePanel`,`selectedPanel`,`currentPanel`])if(t in e){let n=e[t];if(typeof n==`string`||n===null)return n}}}let f=null,p=null,m=null;function h(e){m=e}function g(){return window.__DSH_MY_NOTION_CHUNKS__||(window.__DSH_MY_NOTION_CHUNKS__={factories:{},register(e,t){this.factories[e]=t}}),window.__DSH_MY_NOTION_CHUNKS__}async function _(){try{let e=await fetch(u,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`});if(!e.ok)return l;let t=await e.json();if(t?.ok&&typeof t.value?.chunkHash==`string`&&t.value.chunkHash)return t.value.chunkHash}catch{}return l}function v(){let e=g(),t=e.factories[`0.1.0`]??Object.values(e.factories)[0];if(typeof t!=`function`)return null;if(!m)throw Error(`dsh-my-notion shell require was not bound before loading editor chunk`);let n=t(m);if(!n||typeof n.Workspace!=`function`)throw Error(`dsh-my-notion editor chunk did not export Workspace`);return n}function y(){return f}function b(e=!1){if(f&&!e)return Promise.resolve(f);if(p&&!e)return p;let t=v();return t&&!e?(f=t,Promise.resolve(t)):(p=(async()=>{let t=await _(),n=`/api/dsh-my-notion/chunk/editor.js?v=${encodeURIComponent(t)}${e?`&t=${Date.now()}`:``}`;await new Promise((e,t)=>{let r=document.querySelector(`script[data-dsh-my-notion-chunk="editor"]`);r&&r.remove();let i=document.createElement(`script`);i.async=!0,i.src=n,i.dataset.dshMyNotionChunk=`editor`,i.onload=()=>e(),i.onerror=()=>t(Error(`Failed to load ${n}`)),document.head.appendChild(i)});let r=v();if(!r)throw Error(`Editor chunk loaded but did not register a factory`);return f=r,r})().finally(()=>{p=null}),p)}function x(){let e=document.querySelector(`script[data-dsh-my-notion-chunk="editor"]`);e&&e.remove()}function S(e){let t=typeof e.size==`number`?e.size:18;return(0,i.jsxs)(`svg`,{width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`4.5`,y:`4.5`,width:`13`,height:`15.5`,rx:`2.4`,stroke:`currentColor`,strokeWidth:`1.4`,opacity:`0.4`,transform:`rotate(-5 11 12)`}),(0,i.jsx)(`rect`,{x:`6.2`,y:`4.2`,width:`13`,height:`15.5`,rx:`2.4`,stroke:`currentColor`,strokeWidth:`1.65`,fill:`none`,opacity:e.active?1:.9}),(0,i.jsx)(`path`,{d:`M9.5 9.2h6.4M9.5 12.2h6.4M9.5 15.2h4`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,opacity:e.active?1:.85})]})}function C(e){let{t,view:r=`page`,open:a}=e,[o,s]=(0,n.useState)(`loading`);return(0,n.useEffect)(()=>{let e=new AbortController;return fetch(u,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`,signal:e.signal}).then(e=>e.json()).then(e=>{!e?.ok||!e.value?s(`error`):s({spaces:Array.isArray(e.value.spaces)?e.value.spaces.length:0,pages:Array.isArray(e.value.pages)?e.value.pages.length:0})}).catch(e=>{e?.name!==`AbortError`&&s(`error`)}),()=>e.abort()},[]),(0,i.jsxs)(`div`,{className:`mn-mini`,children:[o===`loading`&&(0,i.jsx)(`span`,{children:t(`mini.loading`)}),o===`error`&&(0,i.jsx)(`span`,{children:t(`mini.error`)}),typeof o==`object`&&(0,i.jsxs)(`div`,{className:`mn-mini-stats`,children:[(0,i.jsx)(`span`,{children:t(`mini.spaces`,{count:o.spaces})}),(0,i.jsx)(`span`,{className:`mn-mini-dot`,children:`·`}),(0,i.jsx)(`span`,{children:t(`mini.pages`,{count:o.pages})})]}),r===`page`&&typeof o==`object`&&o.pages===0&&(0,i.jsx)(`span`,{children:t(`mini.empty`)}),(0,i.jsx)(`div`,{className:`mn-mini-actions`,children:(0,i.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:a,children:t(`mini.open`)})})]})}function w(){let e={},t=[],n=0,r=!1,i=null,a=new Set,o=()=>{n+=1;for(let e of a)e()},s=()=>i||(i=fetch(`/api/dsh-my-notion/sessions/map`,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`}).then(e=>e.json()).then(n=>{n?.ok&&n.value&&(e=n.value.bySessionId||{},t=Array.isArray(n.value.workspaces)?n.value.workspaces:[],r=!0,o())}).catch(()=>{}).finally(()=>{i=null}),i);return{fetchOnce(){return r?Promise.resolve():s()},refresh:s,get(t){return e[t]},getAll(){return e},getWorkspaces(){return t},setMapping(t){t?.sessionId&&(e={...e,[t.sessionId]:t},o())},updateByPageId(t,n){let r=!1,i={...e};for(let[e,a]of Object.entries(i))a.pageId===t&&(i[e]={...a,...n.title===void 0?{}:{title:n.title},...n.icon===void 0?{}:{icon:n.icon}},r=!0);r&&(e=i,o())},removeByPageIds(t){if(!t||t.length===0)return;let n=new Set(t),r=!1,i={};for(let[t,a]of Object.entries(e))n.has(a.pageId)?r=!0:i[t]=a;r&&(e=i,o())},subscribe(e){return a.add(e),()=>{a.delete(e)}},getVersion(){return n}}}let T={en:{"panel.title":`My Notion`,"mini.open":`Open overview`,"mini.spaces":`{count} spaces`,"mini.pages":`{count} pages`,"mini.empty":`Local workspace ready. Create a page from the sidebar or open overview.`,"mini.error":`Could not reach workspace service.`,"mini.loading":`Loading workspace summary…`,"shell.loading":`Loading editor…`,"shell.errorTitle":`Could not load editor`,"shell.errorBody":`Check that the dsh-my-notion Host routes are running and retry.`,"shell.retry":`Retry`,"common.close":`Close`,"conv.viewLabel":`My Notion`,"newDoc.tooltip":`New Notion page or database`,"newDoc.newPage":`New page`,"newDoc.blankDb":`Blank database`,"newDoc.tasksDb":`Tasks database`,"newDoc.notesDb":`Notes database`,"newDoc.creating":`Creating…`,"newDoc.error":`Could not create page`},zh:{"panel.title":`My Notion`,"mini.open":`打开概览`,"mini.spaces":`{count} 个空间`,"mini.pages":`{count} 个页面`,"mini.empty":`本地工作区已就绪，可从侧边栏新建页面或打开概览。`,"mini.error":`无法连接工作区服务。`,"mini.loading":`正在加载工作区摘要…`,"shell.loading":`正在加载编辑器…`,"shell.errorTitle":`编辑器加载失败`,"shell.errorBody":`请确认 dsh-my-notion Host 路由正常运行后重试。`,"shell.retry":`重试`,"common.close":`关闭`,"conv.viewLabel":`My Notion`,"newDoc.tooltip":`新建 Notion 页面或数据库`,"newDoc.newPage":`新建页面`,"newDoc.blankDb":`空白数据库`,"newDoc.tasksDb":`任务数据库`,"newDoc.notesDb":`笔记数据库`,"newDoc.creating":`正在创建…`,"newDoc.error":`创建页面失败`}};function E(){let e=document.createElement(`style`);return e.dataset.plugin=o,e.textContent=`
.mn-shell-wrap {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}

.mn-skeleton-layout {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.mn-skeleton-main {
  flex: 1;
  padding: 36px 48px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 820px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Hide DSH chat composer ONLY while a Page-backed session displays the My Notion view */
[data-conversation-content][data-mn-page-view="true"] [data-composer-seat] {
  display: none !important;
}

/* Sidebar New Session + New Notion Page flex wrapper (sidebar.session.action HOC) */
.mn-new-session-hoc {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  min-width: 0;
}

.mn-new-session-hoc.rail {
  flex-direction: column;
  gap: 4px;
}

.mn-new-session-native {
  flex: 1;
  min-width: 0;
  display: flex;
}

.mn-new-session-hoc.rail .mn-new-session-native {
  width: 100%;
  justify-content: center;
}

.mn-new-doc-btn {
  appearance: none;
  flex: 0 0 auto;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
}

.mn-new-doc-btn:hover,
.mn-new-doc-btn[aria-expanded="true"] {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.14));
}

.mn-new-doc-btn:disabled {
  opacity: 0.5;
  cursor: wait;
}

.mn-doc-popover {
  position: fixed;
  z-index: 9200;
  min-width: 196px;
  padding: 5px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}

.mn-doc-popover-item {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 7px 10px;
  font-size: 13px;
  line-height: 1.3;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
  cursor: pointer;
}

.mn-doc-popover-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-doc-popover-sep {
  height: 1px;
  margin: 3px 6px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-doc-popover-err {
  padding: 4px 10px 6px;
  font-size: 11.5px;
  color: #dc2626;
}

/* Crisp 14px leading icon inside DSH sidebar session rows */
.mn-row-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 13px;
  line-height: 1;
  user-select: none;
}

.mn-skel {
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  animation: mn-pulse 1.35s ease-in-out infinite;
}

@keyframes mn-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.95; }
}

.mn-shell-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 32px;
  text-align: center;
  gap: 10px;
}

.mn-shell-status h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-shell-status p {
  margin: 0;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary, #646a73);
  max-width: 360px;
}

.mn-shell-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease;
}

.mn-shell-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-shell-btn.primary {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-shell-btn.primary:hover {
  opacity: 0.92;
}

.mn-mini {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-mini-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-mini-dot {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-mini-actions {
  display: flex;
  gap: 8px;
  padding-top: 2px;
}

.mn-overlay-loading {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 14vh;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
}

.mn-overlay-card {
  width: min(520px, calc(100vw - 32px));
  padding: 20px;
  border-radius: 12px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
`,document.head.appendChild(e),()=>{e.remove()}}function D(e,t){try{return typeof e.get==`function`?e.get(t):e[t]}catch{return}}function O(e,t=c){try{localStorage.setItem(`dsh.conversation.${e}`,JSON.stringify({draft:``,view:t,viewRequest:null}))}catch{}}function k(e,t){let n=t.getWorkspaces(),r=D(e,`workspaces`),i=D(e,`sessions`);try{let e=r?.getSnapshot?.()??r?.snapshot,t=Array.isArray(e?.items)?e.items:[];if(t.length>0){let e=i?.getSnapshot?.()?.currentId??i?.currentId,n=(e?t.find(t=>Array.isArray(t?.sessionIds)&&t.sessionIds.includes(e)):null)||t[0];if(n)return{workspaceId:n.workspaceId??n.id??null,cwd:n.path??n.cwd??null,workspaceName:n.title??n.name??null}}}catch{}try{let e=i?.getSnapshot?.(),t=e?.currentId,r=t?e?.byId?.[t]?.cwd:void 0;if(typeof r==`string`&&r){let e=n.find(e=>e.path.toLowerCase()===r.toLowerCase());return{workspaceId:e?.id??null,cwd:r,workspaceName:e?.name??null}}}catch{}let a=n[0];return a?{workspaceId:a.id??null,cwd:a.path,workspaceName:a.name}:{}}function A(e,t){O(t,c);try{e.layout.selectPanel(null)}catch{}let n=D(e,`uiWorkspace`);if(typeof n?.openSession==`function`)try{n.openSession(t)}catch{}}async function j(e){let t=await fetch(`/api/dsh-my-notion/pages/create-session-page`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(e)}),n=await t.json().catch(()=>null);if(!n?.ok)throw Error(n?.error?.message||`HTTP ${t.status}`);return n.value}function M(){let e=!1,t=new Set,n=new Set,r=()=>{for(let e of t)e()};return{open(){e||(e=!0,r())},close(){e&&(e=!1,r())},toggle(){e=!e,r()},isOpen(){return e},subscribe(e){return t.add(e),()=>{t.delete(e)}},onSelectPage(e){return n.add(e),()=>{n.delete(e)}},selectPage(e){for(let t of n)t(e)}}}function N(){return(0,i.jsx)(`div`,{className:`mn-shell-wrap`,"aria-busy":`true`,children:(0,i.jsx)(`div`,{className:`mn-skeleton-layout`,children:(0,i.jsxs)(`div`,{className:`mn-skeleton-main`,children:[(0,i.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`24%`}}),(0,i.jsx)(`div`,{className:`mn-skel`,style:{height:34,width:`54%`,marginTop:18}}),(0,i.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`86%`,marginTop:8}}),(0,i.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`70%`}}),(0,i.jsx)(`div`,{className:`mn-skel`,style:{height:68,width:`92%`,marginTop:8}})]})})})}function P(e){let{sessionId:t,sessionMap:r}=e,[,a]=(0,n.useState)(()=>r.getVersion());if((0,n.useEffect)(()=>r.subscribe(()=>a(r.getVersion())),[r]),!t)return null;let o=r.get(t);if(!o)return null;let s=o.icon||(o.kind===`database`?`📊`:`📄`);return(0,i.jsx)(`span`,{className:`mn-row-icon`,"aria-hidden":`true`,children:s})}function F(e){let{wide:t=!0,children:a,t:o,ctx:s,sessionMap:c}=e,[l,u]=(0,n.useState)(!1),[d,f]=(0,n.useState)(!1),[p,m]=(0,n.useState)(null),[h,g]=(0,n.useState)({top:0,left:0}),_=(0,n.useRef)(null),v=(0,n.useRef)(null),y=(0,n.useCallback)(()=>{d||(m(null),u(e=>{if(!e&&_.current){let e=_.current.getBoundingClientRect(),n=Math.min(t?e.left:e.right+8,window.innerWidth-210),r=t?e.bottom+6:Math.max(8,e.top);g({top:r,left:Math.max(8,n)})}return!e}))},[d,t]);(0,n.useEffect)(()=>{if(!l)return;let e=e=>{let t=e.target;_.current?.contains(t)||v.current?.contains(t)||u(!1)},t=e=>{e.key===`Escape`&&u(!1)};return document.addEventListener(`mousedown`,e,!0),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e,!0),document.removeEventListener(`keydown`,t,!0)}},[l]);let b=async(e,t)=>{f(!0),m(null);try{let n=await j({...k(s,c),kind:e,...t?{template:t}:{}});c.setMapping(n.mapping),u(!1),A(s,n.sessionId)}catch(e){m(e instanceof Error?e.message:o(`newDoc.error`))}finally{f(!1)}};return(0,i.jsxs)(`div`,{className:`mn-new-session-hoc${t?``:` rail`}`,children:[(0,i.jsx)(`div`,{className:`mn-new-session-native`,children:a}),(0,i.jsx)(`button`,{ref:_,type:`button`,className:`mn-new-doc-btn`,title:o(`newDoc.tooltip`),"aria-label":o(`newDoc.tooltip`),"aria-haspopup":`menu`,"aria-expanded":l,disabled:d,onClick:y,children:d?`…`:`📄`}),l&&typeof document<`u`&&(0,r.createPortal)((0,i.jsxs)(`div`,{ref:v,className:`mn-doc-popover`,role:`menu`,style:{top:h.top,left:h.left},children:[(0,i.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-doc-popover-item`,disabled:d,onClick:()=>void b(`page`),children:[(0,i.jsx)(`span`,{children:`📄`}),(0,i.jsx)(`span`,{children:o(d?`newDoc.creating`:`newDoc.newPage`)})]}),(0,i.jsx)(`div`,{className:`mn-doc-popover-sep`}),(0,i.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-doc-popover-item`,disabled:d,onClick:()=>void b(`database`,`blank`),children:[(0,i.jsx)(`span`,{children:`📊`}),(0,i.jsx)(`span`,{children:o(`newDoc.blankDb`)})]}),(0,i.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-doc-popover-item`,disabled:d,onClick:()=>void b(`database`,`tasks`),children:[(0,i.jsx)(`span`,{children:`✅`}),(0,i.jsx)(`span`,{children:o(`newDoc.tasksDb`)})]}),(0,i.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-doc-popover-item`,disabled:d,onClick:()=>void b(`database`,`notes`),children:[(0,i.jsx)(`span`,{children:`📝`}),(0,i.jsx)(`span`,{children:o(`newDoc.notesDb`)})]}),p&&(0,i.jsx)(`div`,{className:`mn-doc-popover-err`,children:p})]}),document.body)]})}function I(e,t=!0){let[r,i]=(0,n.useState)(()=>y()),[a,o]=(0,n.useState)(null),[s,c]=(0,n.useState)(()=>{let t=y();return t?e(t):null}),l=(0,n.useCallback)((t=!1)=>{o(null),b(t).then(t=>{c(()=>e(t)),i(t)}).catch(e=>o(e instanceof Error?e.message:String(e)))},[e]);return(0,n.useEffect)(()=>{t&&!r&&l(!1)},[t,r,l]),{chunk:r,editorT:s,error:a,load:l}}function L(e){let{shellT:t,ensureLocales:r,switcher:a,sessionMap:o,ctx:s,onMountChange:c,pendingPageId:l,onClearPendingPage:u}=e,{chunk:d,editorT:f,error:p,load:m}=I(r,!0);if((0,n.useEffect)(()=>(c(1),()=>c(-1)),[c]),p)return(0,i.jsx)(`div`,{className:`mn-shell-wrap`,children:(0,i.jsxs)(`div`,{className:`mn-shell-status`,children:[(0,i.jsx)(`h3`,{children:t(`shell.errorTitle`)}),(0,i.jsx)(`p`,{children:t(`shell.errorBody`)}),(0,i.jsx)(`p`,{style:{opacity:.7,fontSize:12},children:p}),(0,i.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>m(!0),children:t(`shell.retry`)})]})});if(!d||!f)return(0,i.jsx)(N,{});let h=d.OverviewPanel;return(0,i.jsx)(h,{t:f,switcher:a,pendingPageId:l,onClearPendingPage:u,onOpenSession:e=>A(s,e),onMappingChange:e=>o.setMapping(e),onPagesTrashed:e=>o.removeByPageIds(e),onRefreshSessionMap:()=>void o.refresh()})}function R(e){let{sessionId:t,shellT:r,ensureLocales:a,switcher:o,sessionMap:s,ctx:c,onConvMountChange:l,pendingPageId:u,onClearPendingPage:d}=e,{chunk:f,editorT:p,error:m,load:h}=I(a,!0);if((0,n.useEffect)(()=>(l(1),()=>l(-1)),[l]),m)return(0,i.jsx)(`div`,{className:`mn-shell-wrap`,children:(0,i.jsxs)(`div`,{className:`mn-shell-status`,children:[(0,i.jsx)(`h3`,{children:r(`shell.errorTitle`)}),(0,i.jsx)(`p`,{children:m}),(0,i.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>h(!0),children:r(`shell.retry`)})]})});if(!f||!p)return(0,i.jsx)(N,{});let g=f.SessionPageView;return(0,i.jsx)(g,{t:p,sessionId:t,switcher:o,pendingPageId:u,onClearPendingPage:d,onOpenSession:e=>A(c,e),onMappingChange:e=>s.setMapping(e),onPageUpdated:(e,t)=>s.updateByPageId(e,t),onPagesTrashed:e=>s.removeByPageIds(e)})}function z(e){let{shellT:t,ensureLocales:r,switcher:a,openPanel:o,setPendingPage:s}=e,[c,l]=(0,n.useState)(()=>a.isOpen()),{chunk:u,editorT:d,error:f}=I(r,c);if((0,n.useEffect)(()=>a.subscribe(()=>l(a.isOpen())),[a]),!c)return null;if(f)return(0,i.jsx)(`div`,{className:`mn-overlay-loading`,onClick:()=>a.close(),children:(0,i.jsxs)(`div`,{className:`mn-overlay-card`,onClick:e=>e.stopPropagation(),children:[(0,i.jsx)(`span`,{children:t(`shell.errorTitle`)}),(0,i.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:()=>a.close(),children:t(`common.close`)})]})});if(!u||!d)return(0,i.jsx)(`div`,{className:`mn-overlay-loading`,onClick:()=>a.close(),children:(0,i.jsx)(`div`,{className:`mn-overlay-card`,onClick:e=>e.stopPropagation(),children:(0,i.jsx)(`span`,{children:t(`shell.loading`)})})});let p=u.QuickSwitcher;return(0,i.jsx)(p,{t:d,onClose:()=>a.close(),onSelect:e=>{a.close(),s(e),o(),a.selectPage(e)}})}function B(e){e.effect(E,`my-notion: shell stylesheet`),e.effect(()=>e.locale.register(s,T),`my-notion: shell dictionaries`);let t=e.locale.bind(s),r=M(),a=w();a.fetchOnce();let l=null,u=t=>(l||=t.registerFullLocales(e.locale,`dsh-my-notion.editor`),l.t),f=0,p=0,m=null,h=new Set,g=e=>{m=e;for(let e of h)e()},_=()=>{m=null;for(let e of h)e()},v=e=>{f=Math.max(0,f+e)},y=e=>{p=Math.max(0,p+e)},b=()=>{try{e.layout.selectPanel(o)}catch{}};e.effect(()=>{let t=t=>{if((t.metaKey||t.ctrlKey)&&t.shiftKey&&!t.altKey&&t.key.toLowerCase()===`k`){let n=d(e.layout);((n===void 0?f>0:n===`dsh-my-notion`)||p>0||r.isOpen())&&(t.preventDefault(),t.stopPropagation(),r.toggle())}else t.key===`Escape`&&r.isOpen()&&(t.preventDefault(),r.close())};return window.addEventListener(`keydown`,t,!0),()=>{window.removeEventListener(`keydown`,t,!0)}},`my-notion: cmd-shift-k hotkey`),e.effect(()=>()=>{if(x(),l){try{l.dispose()}catch{}l=null}try{let t=d(e.layout);(t===void 0?f>0:t===`dsh-my-notion`)&&e.layout.selectPanel(null)}catch{}},`my-notion: teardown`);let D=()=>{let[o,s]=(0,n.useState)(m);return(0,n.useEffect)(()=>{let e=()=>s(m);return h.add(e),()=>{h.delete(e)}},[]),(0,i.jsx)(L,{shellT:t,ensureLocales:u,switcher:r,sessionMap:a,ctx:e,onMountChange:v,pendingPageId:o,onClearPendingPage:_})},O=o=>{let[s,c]=(0,n.useState)(m);return(0,n.useEffect)(()=>{let e=()=>c(m);return h.add(e),()=>{h.delete(e)}},[]),(0,i.jsx)(R,{sessionId:o?.sessionId||``,shellT:t,ensureLocales:u,switcher:r,sessionMap:a,ctx:e,onConvMountChange:y,pendingPageId:s,onClearPendingPage:_})};e.effect(()=>e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:o,order:85,label:()=>t(`panel.title`),locale:s},e=>(0,i.jsx)(S,{size:e?.size,active:e?.active}))),`my-notion: sidebar entry`),e.effect(()=>e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:o,locale:s},()=>(0,i.jsx)(D,{}))),`my-notion: main overview`),e.effect(()=>e.slots.inject(`plugins.bundle.config`,()=>e.slots.register({name:`plugins.bundle.config`,key:o,locale:s},e=>(0,i.jsx)(C,{t,view:e?.view,open:b}))),`my-notion: plugins-page card`),e.effect(()=>e.slots.inject(`shell.overlay`,()=>e.slots.register({name:`shell.overlay`,id:o,locale:s},()=>(0,i.jsx)(z,{shellT:t,ensureLocales:u,switcher:r,openPanel:b,setPendingPage:g}))),`my-notion: quick switcher overlay`),e.effect(()=>e.slots.inject(`sidebar.session.action`,()=>e.slots.register({name:`sidebar.session.action`,id:o,locale:s},n=>(0,i.jsx)(F,{wide:n?.wide,t,ctx:e,sessionMap:a,children:n?.children}))),`my-notion: sidebar new page action`),e.effect(()=>e.slots.inject(`sidebar.session.row.leading`,()=>e.slots.register({name:`sidebar.session.row.leading`,id:o,order:10},e=>(0,i.jsx)(P,{sessionId:e?.sessionId,sessionMap:a}))),`my-notion: sidebar session row icon`),e.effect(()=>e.slots.inject(`conversation.view`,()=>e.slots.register({name:`conversation.view`,scope:`session`,id:c,order:-10,label:()=>t(`conv.viewLabel`),locale:s},e=>(0,i.jsx)(O,{sessionId:e?.sessionId}))),`my-notion: conversation view`)}return t.exports={name:o,inject:[...a],apply:B,__bindRequire:h},t.exports&&typeof t.exports.__bindRequire==`function`&&t.exports.__bindRequire(e),t.exports}});