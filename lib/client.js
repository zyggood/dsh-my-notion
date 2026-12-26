window.__ModuleLoader__.load({id:`dsh-my-notion`,factory:e=>{var t={exports:{}};t.exports;let n=e("react"),r=e("react/jsx-runtime"),i=Object.freeze([`slots`,`locale`,`layout`]),a=`dsh-my-notion`,o=`dsh-my-notion`,s=`0.1.0`,c=`/api/dsh-my-notion/bootstrap`;function l(e){if(e&&typeof e==`object`){if(typeof e.panelInfo?.getSnapshot==`function`)try{let t=e.panelInfo.getSnapshot();if(t&&(typeof t.activePanelId==`string`||t.activePanelId===null))return t.activePanelId}catch{}if(typeof e.getActivePanel==`function`)try{let t=e.getActivePanel();if(typeof t==`string`||t===null)return t}catch{}for(let t of[`activePanelId`,`activePanel`,`selectedPanel`,`currentPanel`])if(t in e){let n=e[t];if(typeof n==`string`||n===null)return n}}}function u(e,t=!1){let n=l(e);return n===void 0?t:n===a}let d=null,f=null,p=null,m=null;function h(e){m=e}function g(){return window.__DSH_MY_NOTION_CHUNKS__||(window.__DSH_MY_NOTION_CHUNKS__={factories:{},register(e,t){this.factories[e]=t}}),window.__DSH_MY_NOTION_CHUNKS__}async function _(){try{let e=await fetch(c,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`});if(!e.ok)return s;let t=await e.json();if(t?.ok&&typeof t.value?.chunkHash==`string`&&t.value.chunkHash)return t.value.chunkHash}catch{}return s}function v(){let e=g(),t=e.factories[`0.1.0`]??Object.values(e.factories)[0];if(typeof t!=`function`)return null;if(!m)throw Error(`dsh-my-notion shell require was not bound before loading editor chunk`);let n=t(m);if(!n||typeof n.Workspace!=`function`)throw Error(`dsh-my-notion editor chunk did not export Workspace`);return n}function y(){return d}function b(){let e=typeof window<`u`?window.__DSH_MY_NOTION_CHUNKS__:void 0;if(e?.factories)for(let t of Object.keys(e.factories))delete e.factories[t]}function x(e=!1){return d&&!e?Promise.resolve(d):(p&&!e||(p=(async()=>{let t=await _();if(!e&&d&&f===t)return d;let n=`/api/dsh-my-notion/chunk/editor.js?v=${encodeURIComponent(t)}${e?`&t=${Date.now()}`:``}`;b(),await new Promise((e,t)=>{let r=document.querySelector(`script[data-dsh-my-notion-chunk="editor"]`);r&&r.remove();let i=document.createElement(`script`);i.async=!0,i.src=n,i.dataset.dshMyNotionChunk=`editor`,i.onload=()=>e(),i.onerror=()=>t(Error(`Failed to load ${n}`)),document.head.appendChild(i)});let r=v();if(!r)throw Error(`Editor chunk loaded but did not register a factory`);return d=r,f=t,r})().finally(()=>{p=null})),p)}function S(){let e=document.querySelector(`script[data-dsh-my-notion-chunk="editor"]`);e&&e.remove(),d=null,f=null,p=null,b()}function C(e){let t=typeof e.size==`number`?e.size:18;return(0,r.jsxs)(`svg`,{width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,r.jsx)(`rect`,{x:`4.5`,y:`4.5`,width:`13`,height:`15.5`,rx:`2.4`,stroke:`currentColor`,strokeWidth:`1.4`,opacity:`0.4`,transform:`rotate(-5 11 12)`}),(0,r.jsx)(`rect`,{x:`6.2`,y:`4.2`,width:`13`,height:`15.5`,rx:`2.4`,stroke:`currentColor`,strokeWidth:`1.65`,fill:`none`,opacity:e.active?1:.9}),(0,r.jsx)(`path`,{d:`M9.5 9.2h6.4M9.5 12.2h6.4M9.5 15.2h4`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,opacity:e.active?1:.85})]})}function w(e){let{t,view:i=`page`,open:a}=e,[o,s]=(0,n.useState)(`loading`);return(0,n.useEffect)(()=>{let e=new AbortController;return fetch(c,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`,signal:e.signal}).then(e=>e.json()).then(e=>{!e?.ok||!e.value?s(`error`):s({spaces:Array.isArray(e.value.spaces)?e.value.spaces.length:0,pages:Array.isArray(e.value.pages)?e.value.pages.length:0})}).catch(e=>{e?.name!==`AbortError`&&s(`error`)}),()=>e.abort()},[]),(0,r.jsxs)(`div`,{className:`mn-mini`,children:[o===`loading`&&(0,r.jsx)(`span`,{children:t(`mini.loading`)}),o===`error`&&(0,r.jsx)(`span`,{children:t(`mini.error`)}),typeof o==`object`&&(0,r.jsxs)(`div`,{className:`mn-mini-stats`,children:[(0,r.jsx)(`span`,{children:t(`mini.spaces`,{count:o.spaces})}),(0,r.jsx)(`span`,{className:`mn-mini-dot`,children:`·`}),(0,r.jsx)(`span`,{children:t(`mini.pages`,{count:o.pages})})]}),i===`page`&&typeof o==`object`&&o.pages===0&&(0,r.jsx)(`span`,{children:t(`mini.empty`)}),(0,r.jsx)(`div`,{className:`mn-mini-actions`,children:(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:a,children:t(`mini.open`)})})]})}function T(){let e={loaded:!1,loading:!1,error:null,spaces:[],pages:[],selectedPageId:null,activeSpaceId:null},t=new Set,n=n=>{e={...e,...n};for(let e of t)e()};return{getSnapshot(){return e},subscribe(e){return t.add(e),()=>{t.delete(e)}},async refresh(){if(!e.loading){n({loading:!0,error:null});try{let e=await fetch(`/api/dsh-my-notion/bootstrap`,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`}),t=await e.json().catch(()=>null);if(!e.ok||!t?.ok)throw Error(t?.error?.message||`HTTP ${e.status}`);n({loaded:!0,loading:!1,error:null,spaces:Array.isArray(t.value?.spaces)?t.value.spaces:[],pages:Array.isArray(t.value?.pages)?t.value.pages:[]})}catch(e){n({loading:!1,error:e instanceof Error?e.message:String(e)})}}},applySync(e){n({loaded:!0,loading:!1,error:null,spaces:e.spaces,pages:e.pages,selectedPageId:e.selectedPageId,activeSpaceId:e.activeSpaceId})},async createPage(t,r){try{let i=await fetch(`/api/dsh-my-notion/pages/create`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({spaceId:t,parentId:r,title:``})}),a=await i.json().catch(()=>null);if(!i.ok||!a?.ok)throw Error(a?.error?.message||`HTTP ${i.status}`);let o=a.value?.page;if(!o)return null;let s=e.pages.some(e=>e.id===o.id);return n({loaded:!0,pages:s?e.pages:[...e.pages,o],selectedPageId:o.id,activeSpaceId:o.spaceId}),o.id}catch(e){return n({error:e instanceof Error?e.message:String(e)}),null}},async createDatabase(t,r,i){try{let a=await fetch(`/api/dsh-my-notion/databases/create`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({spaceId:t,parentId:r,template:i})}),o=await a.json().catch(()=>null);if(!a.ok||!o?.ok)throw Error(o?.error?.message||`HTTP ${a.status}`);let s=o.value?.page;if(!s)return null;let c=e.pages.some(e=>e.id===s.id);return n({loaded:!0,pages:c?e.pages.map(e=>e.id===s.id?s:e):[...e.pages,s],selectedPageId:s.id,activeSpaceId:s.spaceId}),s.id}catch(e){return n({error:e instanceof Error?e.message:String(e)}),null}},async trashPage(t){try{let r=await fetch(`/api/dsh-my-notion/pages/trash`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({id:t})}),i=await r.json().catch(()=>null);if(!r.ok||!i?.ok)throw Error(i?.error?.message||`HTTP ${r.status}`);let a=Array.isArray(i.value?.trashedIds)?i.value.trashedIds:[t],o=new Set(a);return n({pages:e.pages.filter(e=>!o.has(e.id)),selectedPageId:e.selectedPageId&&o.has(e.selectedPageId)?null:e.selectedPageId}),a}catch(e){return n({error:e instanceof Error?e.message:String(e)}),[]}}}}function E(e){let{wide:t=!0,t:i,store:a,onSelectPage:o,onOpenSearch:s,onOpenPanel:c,onPagesTrashed:l}=e,[u,d]=(0,n.useState)(!1),[f,p]=(0,n.useState)(()=>a.getSnapshot()),[m,h]=(0,n.useState)(()=>new Set),[g,_]=(0,n.useState)(()=>new Set),[v,y]=(0,n.useState)(!1),[b,x]=(0,n.useState)(null),S=(0,n.useRef)(null),w=(0,n.useRef)(null);(0,n.useEffect)(()=>{if(!b)return;let e=e=>{w.current&&!w.current.contains(e.target)&&x(null)},t=e=>{e.key===`Escape`&&x(null)};return document.addEventListener(`mousedown`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),window.removeEventListener(`keydown`,t)}},[b]),(0,n.useEffect)(()=>a.subscribe(()=>p(a.getSnapshot())),[a]),(0,n.useEffect)(()=>{u&&!f.loaded&&!f.loading&&!f.error&&a.refresh()},[u,f.loaded,f.loading,f.error,a]);let T=(0,n.useMemo)(()=>f.pages.filter(e=>!e.isTrashed),[f.pages]),E=(0,n.useMemo)(()=>{let e=new Map;for(let t of T)e.set(t.id,t);return e},[T]);(0,n.useEffect)(()=>{if(f.spaces.length===0)return;let e=f.selectedPageId?E.get(f.selectedPageId):void 0,t=e?.spaceId??f.activeSpaceId??void 0;if(h(e=>{let n=!1,r=new Set(e);return r.size===0&&(r.add(f.spaces[0].id),n=!0),t&&!r.has(t)&&(r.add(t),n=!0),n?r:e}),e?.parentId){let t=[],n=new Set,r=e.parentId;for(;r&&!n.has(r);){n.add(r);let e=E.get(r);if(!e)break;t.push(e.id),r=e.parentId}t.length>0&&_(e=>{let n=!1,r=new Set(e);for(let e of t)r.has(e)||(r.add(e),n=!0);return n?r:e})}},[f.spaces,f.selectedPageId,f.activeSpaceId,E]),(0,n.useEffect)(()=>{if(!u||!f.selectedPageId||!S.current)return;let e=window.requestAnimationFrame(()=>{(S.current?.querySelector(`.mn-dsh-footer-row.active`))?.scrollIntoView({block:`nearest`})});return()=>{window.cancelAnimationFrame(e)}},[u,f.selectedPageId,f.pages.length]);let D=(0,n.useMemo)(()=>{let e=new Map;for(let t of T){let n=t.parentId&&E.has(t.parentId)?t.parentId:`__root__`,r=`${t.spaceId}::${n}`,i=e.get(r);i?i.push(t):e.set(r,[t])}for(let t of e.values())t.sort((e,t)=>e.sortOrder-t.sortOrder||e.createdAt-t.createdAt);return e},[T,E]),O=(0,n.useMemo)(()=>T.filter(e=>e.isFavorite),[T]),k=(0,n.useCallback)(e=>{h(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),A=(0,n.useCallback)(e=>{_(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),j=(0,n.useCallback)(async e=>{!f.loaded&&!f.loading&&await a.refresh();let t=a.getSnapshot(),n=t.spaces,r=t.selectedPageId?E.get(t.selectedPageId)?.spaceId:void 0;return e??t.activeSpaceId??r??n.find(e=>m.has(e.id))?.id??n[0]?.id},[f.loaded,f.loading,a,E,m]),M=(0,n.useCallback)((e,t)=>{let n=e.getBoundingClientRect(),r=Math.max(8,Math.min(n.left,window.innerWidth-192-8)),i=n.top-148-6>=8?n.top-148-6:Math.max(8,Math.min(n.bottom+4,window.innerHeight-148-8));x(e=>e&&e.spaceId===t?null:{spaceId:t,top:i,left:r})},[]),N=(0,n.useCallback)(async(e,t=null)=>{if(!v){x(null),y(!0);try{let n=await j(e);if(!n)return;d(!0),h(e=>new Set(e).add(n)),t&&_(e=>new Set(e).add(t));let r=await a.createPage(n,t);r&&(o(r),c())}finally{y(!1)}}},[v,j,a,o,c]),P=(0,n.useCallback)(async(e,t)=>{if(!v){x(null),y(!0);try{let n=await j(t);if(!n)return;d(!0),h(e=>new Set(e).add(n));let r=await a.createDatabase(n,null,e);r&&(o(r),c())}finally{y(!1)}}},[v,j,a,o,c]),F=(0,n.useCallback)(async e=>{let t=await a.trashPage(e);t.length>0&&l?.(t)},[a,l]);if(!t)return null;let I=e=>e.icon||(e.kind===`database`?`📊`:`📄`),L=(e,t,n)=>{if(n.has(e.id))return null;let a=new Set(n);a.add(e.id);let s=D.get(`${e.spaceId}::${e.id}`)??[],c=g.has(e.id),l=f.selectedPageId===e.id;return(0,r.jsxs)(`div`,{children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row${l?` active`:``}`,style:{paddingLeft:10+t*12},onClick:()=>o(e.id),title:e.title||i(`footerTree.untitled`),children:[(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-chev${s.length===0?` leaf`:``}`,"aria-label":i(`footerTree.toggle`),onClick:t=>{t.stopPropagation(),s.length>0&&A(e.id)},children:c?`▾`:`▸`}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-icon`,"aria-hidden":`true`,children:I(e)}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:e.title||i(`footerTree.untitled`)}),(0,r.jsxs)(`span`,{className:`mn-dsh-footer-row-actions`,children:[(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-add`,title:i(`footerTree.addChild`),"aria-label":i(`footerTree.addChild`),disabled:v,onClick:t=>{t.stopPropagation(),N(e.spaceId,e.id)},children:`+`}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-add danger`,title:i(`footerTree.trash`),"aria-label":i(`footerTree.trash`),onClick:t=>{t.stopPropagation(),F(e.id)},children:(0,r.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2`})})})]})]}),c&&s.map(e=>L(e,t+1,a))]},e.id)};return(0,r.jsxs)(`div`,{className:`mn-dsh-footer${u?` expanded`:``}`,children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-head`,children:[(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-toggle`,"aria-expanded":u,"aria-label":i(`footerTree.toggle`),onClick:()=>d(e=>!e),children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-glyph`,"aria-hidden":`true`,children:(0,r.jsx)(C,{size:16,active:u})}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-title`,children:i(`panel.title`)}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-head-chev`,"aria-hidden":`true`,children:u?`▾`:`▸`})]}),(0,r.jsxs)(`div`,{className:`mn-dsh-footer-actions`,children:[(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-act`,title:i(`footerTree.search`),"aria-label":i(`footerTree.search`),onClick:e=>{e.stopPropagation(),s()},children:(0,r.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`7`,cy:`7`,r:`4.5`}),(0,r.jsx)(`path`,{d:`M10.5 10.5L13.5 13.5`})]})}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-act`,title:i(`footerTree.newPage`),"aria-label":i(`footerTree.newPage`),disabled:v,onClick:e=>{e.stopPropagation(),M(e.currentTarget,void 0)},children:(0,r.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M8 3.2v9.6M3.2 8h9.6`})})})]})]}),u&&(0,r.jsxs)(`div`,{ref:S,className:`mn-dsh-footer-body`,children:[f.loading&&!f.loaded&&(0,r.jsx)(`div`,{className:`mn-dsh-footer-note`,children:i(`footerTree.loading`)}),f.error&&(0,r.jsxs)(`div`,{className:`mn-dsh-footer-note error`,children:[(0,r.jsx)(`span`,{children:f.error}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-retry`,onClick:()=>void a.refresh(),children:i(`footerTree.retry`)})]}),!f.loading&&!f.error&&f.loaded&&f.spaces.length===0&&(0,r.jsx)(`div`,{className:`mn-dsh-footer-note`,children:i(`footerTree.empty`)}),O.length>0&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-section`,children:[(0,r.jsx)(`div`,{className:`mn-dsh-footer-section-label`,children:i(`footerTree.favorites`)}),O.map(e=>(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row${f.selectedPageId===e.id?` active`:``}`,style:{paddingLeft:18},onClick:()=>o(e.id),title:e.title||i(`footerTree.untitled`),children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-icon`,"aria-hidden":`true`,children:I(e)}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:e.title||i(`footerTree.untitled`)})]},`fav:${e.id}`))]}),(0,r.jsx)(`div`,{className:`mn-dsh-footer-divider`})]}),f.spaces.length>0&&(0,r.jsxs)(`div`,{className:`mn-dsh-footer-section`,children:[(0,r.jsx)(`div`,{className:`mn-dsh-footer-section-label`,children:i(`footerTree.spaces`)}),f.spaces.map(e=>{let t=m.has(e.id),n=D.get(`${e.id}::__root__`)??[];return(0,r.jsxs)(`div`,{children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row space`,onClick:()=>k(e.id),title:e.name,children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-chev`,"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-icon`,"aria-hidden":`true`,children:e.icon||`📁`}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:e.name}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-add`,title:i(`footerTree.newPage`),"aria-label":i(`footerTree.newPage`),disabled:v,onClick:t=>{t.stopPropagation(),M(t.currentTarget,e.id)},children:`+`})]}),t&&(n.length>0?n.map(e=>L(e,1,new Set)):(0,r.jsx)(`div`,{className:`mn-dsh-footer-note indent`,children:i(`footerTree.empty`)}))]},e.id)})]})]}),b&&(0,r.jsxs)(`div`,{ref:w,className:`mn-dsh-footer-create-menu`,style:{top:b.top,left:b.left},role:`menu`,children:[(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void N(b.spaceId,null),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`📄`}),(0,r.jsx)(`span`,{children:i(`footerTree.newPage`)})]}),(0,r.jsx)(`div`,{className:`mn-dsh-footer-create-sep`}),(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void P(`blank`,b.spaceId),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`🗃️`}),(0,r.jsx)(`span`,{children:i(`footerTree.newBlankDb`)})]}),(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void P(`tasks`,b.spaceId),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`✅`}),(0,r.jsx)(`span`,{children:i(`footerTree.newTasksDb`)})]}),(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void P(`notes`,b.spaceId),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`📚`}),(0,r.jsx)(`span`,{children:i(`footerTree.newNotesDb`)})]})]})]})}let D={en:{"panel.title":`My Notion`,"panel.backToChat":`Chat`,"mini.open":`Open workspace`,"mini.spaces":`{count} spaces`,"mini.pages":`{count} pages`,"mini.empty":`Local workspace ready. Open to start writing.`,"mini.error":`Could not reach workspace service.`,"mini.loading":`Loading workspace summary…`,"shell.loading":`Loading editor…`,"shell.errorTitle":`Could not load editor`,"shell.errorBody":`Check that the dsh-my-notion Host routes are running and retry.`,"shell.retry":`Retry`,"common.close":`Close`,"contextMenu.openWorkspace":`Open in My Notion`,"contextMenu.newPage":`New page in My Notion`,"footerTree.toggle":`Toggle My Notion pages`,"footerTree.newPage":`New page`,"footerTree.addChild":`Add subpage`,"footerTree.search":`Search pages (Ctrl+Shift+K)`,"footerTree.favorites":`Favorites`,"footerTree.spaces":`Spaces`,"footerTree.newBlankDb":`Blank database`,"footerTree.newTasksDb":`Tasks board (template)`,"footerTree.newNotesDb":`Notes library (template)`,"footerTree.empty":`No pages yet`,"footerTree.untitled":`Untitled`,"footerTree.loading":`Loading pages…`,"footerTree.retry":`Retry`,"footerTree.trash":`Move to trash`},zh:{"panel.title":`My Notion`,"panel.backToChat":`返回对话`,"mini.open":`打开工作区`,"mini.spaces":`{count} 个空间`,"mini.pages":`{count} 个页面`,"mini.empty":`本地工作区已就绪，点击打开开始记录。`,"mini.error":`无法连接工作区服务。`,"mini.loading":`正在加载工作区摘要…`,"shell.loading":`正在加载编辑器…`,"shell.errorTitle":`编辑器加载失败`,"shell.errorBody":`请确认 dsh-my-notion Host 路由正常运行后重试。`,"shell.retry":`重试`,"common.close":`关闭`,"contextMenu.openWorkspace":`在 My Notion 中打开`,"contextMenu.newPage":`在 My Notion 中新建页面`,"footerTree.toggle":`展开或收起 My Notion 目录`,"footerTree.newPage":`新建页面`,"footerTree.addChild":`新建子页面`,"footerTree.search":`搜索页面 (Ctrl+Shift+K)`,"footerTree.favorites":`收藏`,"footerTree.spaces":`空间`,"footerTree.newBlankDb":`空白数据库`,"footerTree.newTasksDb":`任务看板（模板）`,"footerTree.newNotesDb":`笔记库（模板）`,"footerTree.empty":`暂无页面`,"footerTree.untitled":`无标题`,"footerTree.loading":`正在加载目录…`,"footerTree.retry":`重试`,"footerTree.trash":`移入回收站`}};function O(){let e=document.createElement(`style`);return e.dataset.plugin=a,e.textContent=`
.mn-shell-wrap {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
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

.mn-error-stack {
  max-width: 640px;
  max-height: 180px;
  overflow: auto;
  text-align: left;
  font-size: 11.5px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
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

/* ---- DSH Left Sidebar Footer Collapsible Tree --------------------------- */

div:has(> [data-slot="sidebar.footer.action"] .mn-dsh-footer) {
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
}

.mn-dsh-footer {
  flex: none;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin-top: 6px;
  padding: 8px var(--dsh-sidebar-paint-inset, 8px) 2px;
  border-top: 0.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09)));
  font-family: inherit;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-dsh-footer.expanded {
  padding-bottom: 6px;
  margin-bottom: 2px;
  border-bottom: 0.5px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-dsh-footer-head {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  border-radius: var(--dsw-radius-md, 10px);
  padding: 0 8px;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  border: 0.5px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  transition: background 120ms ease, border-color 120ms ease;
}

.mn-dsh-footer-head:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.14));
}

.mn-dsh-footer-toggle {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 2px;
  display: flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
  text-align: left;
}

.mn-dsh-footer-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-dsh-footer-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-dsh-footer-head-chev {
  font-size: 11px;
  opacity: 0.65;
  flex-shrink: 0;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-dsh-footer-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  opacity: 0.72;
  transition: opacity 110ms ease;
}

.mn-dsh-footer-head:hover .mn-dsh-footer-actions,
.mn-dsh-footer.expanded .mn-dsh-footer-actions {
  opacity: 1;
}

.mn-dsh-footer-act {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
}

.mn-dsh-footer-act:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-dsh-footer-body {
  max-height: min(300px, 38vh);
  overflow-y: auto;
  overflow-x: hidden;
  margin-top: 2px;
  padding: 2px 0 4px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-dsh-footer-section {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-dsh-footer-section-label {
  padding: 4px 10px 2px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary, #646a73);
  opacity: 0.85;
  user-select: none;
}

.mn-dsh-footer-row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 6px 0 8px;
  border-radius: var(--dsw-radius-sm, 6px);
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  min-width: 0;
  box-sizing: border-box;
  user-select: none;
  transition: background 100ms ease, color 100ms ease;
}

.mn-dsh-footer-row.space {
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
  padding-left: 6px;
}

.mn-dsh-footer-row:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-dsh-footer-row.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-dsh-footer-chev {
  appearance: none;
  border: none;
  background: transparent;
  color: inherit;
  opacity: 0.7;
  width: 14px;
  height: 14px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  flex-shrink: 0;
  cursor: pointer;
}

.mn-dsh-footer-chev.leaf {
  visibility: hidden;
  pointer-events: none;
}

.mn-dsh-footer-icon {
  font-size: 13px;
  line-height: 1;
  flex-shrink: 0;
  width: 16px;
  text-align: center;
}

.mn-dsh-footer-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-dsh-footer-add {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  width: 20px;
  height: 20px;
  padding: 0;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 1;
  flex-shrink: 0;
  cursor: pointer;
  opacity: 0;
  transition: opacity 100ms ease, background 100ms ease;
}

.mn-dsh-footer-row:hover .mn-dsh-footer-add {
  opacity: 1;
}

.mn-dsh-footer-add:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-dsh-footer-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 100ms ease;
}

.mn-dsh-footer-row:hover .mn-dsh-footer-row-actions {
  opacity: 1;
}

.mn-dsh-footer-row-actions .mn-dsh-footer-add {
  opacity: 1;
}

.mn-dsh-footer-add.danger:hover {
  background: rgba(220, 38, 38, 0.12);
  color: #dc2626;
}

.mn-dsh-footer-note {
  padding: 4px 10px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-dsh-footer-note.indent {
  padding-left: 28px;
  opacity: 0.75;
}

.mn-dsh-footer-note.error {
  color: #dc2626;
  justify-content: space-between;
}

.mn-dsh-footer-retry {
  appearance: none;
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 11px;
  cursor: pointer;
  flex-shrink: 0;
}

.mn-dsh-footer-divider {
  height: 0.5px;
  margin: 5px 8px 3px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-dsh-footer-create-menu {
  position: fixed;
  z-index: 9300;
  min-width: 184px;
  padding: 4px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-dsh-footer-create-item {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  width: 100%;
  padding: 6px 8px;
  border-radius: 5px;
  font: inherit;
  font-size: 12.5px;
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: left;
  cursor: pointer;
}

.mn-dsh-footer-create-item:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
}

.mn-dsh-footer-create-sep {
  height: 0.5px;
  margin: 3px 6px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-panel-icon-anchor {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-panel-toggle-hint {
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  white-space: nowrap;
  pointer-events: none;
}
`,document.head.appendChild(e),()=>{e.remove()}}function k(){let e=!1,t=new Set,n=new Set,r=()=>{for(let e of t)e()};return{open(){e||(e=!0,r())},close(){e&&(e=!1,r())},toggle(){e=!e,r()},isOpen(){return e},subscribe(e){return t.add(e),()=>{t.delete(e)}},onSelectPage(e){return n.add(e),()=>{n.delete(e)}},selectPage(e){for(let t of n)t(e)}}}function A(){return(0,r.jsx)(`div`,{className:`mn-shell-wrap`,"aria-busy":`true`,children:(0,r.jsx)(`div`,{className:`mn-skeleton-layout`,children:(0,r.jsxs)(`div`,{className:`mn-skeleton-main`,children:[(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`24%`}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:34,width:`54%`,marginTop:18}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`86%`,marginTop:8}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`70%`}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:68,width:`92%`,marginTop:8}})]})})})}var j=class extends n.Component{state={error:null};static getDerivedStateFromError(e){return{error:e instanceof Error?e:Error(String(e))}}componentDidCatch(e,t){console.error(`[dsh-my-notion] panel error:`,e,t)}handleRetry=()=>{this.setState({error:null}),this.props.onRetry()};render(){let{error:e}=this.state;if(!e)return this.props.children;let{shellT:t}=this.props,n=typeof e.stack==`string`?e.stack.split(`
`).slice(0,6).join(`
`):``;return(0,r.jsx)(`div`,{className:`mn-shell-wrap`,role:`alert`,children:(0,r.jsxs)(`div`,{className:`mn-shell-status`,children:[(0,r.jsx)(`h3`,{children:t(`shell.errorTitle`)}),(0,r.jsx)(`p`,{children:e.message||t(`shell.errorBody`)}),n&&(0,r.jsx)(`pre`,{className:`mn-error-stack`,children:n}),(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:this.handleRetry,children:t(`shell.retry`)})]})})}};function M(e,t=!0){let[r,i]=(0,n.useState)(()=>y()),[a,o]=(0,n.useState)(null),[s,c]=(0,n.useState)(null),l=(0,n.useCallback)((t=!1)=>{o(null),x(t).then(t=>{let n=e(t);c(()=>n),i(t)}).catch(e=>o(e instanceof Error?e.message:String(e)))},[e]);return(0,n.useEffect)(()=>{if(t){if(r&&!s){let t=e(r);c(()=>t)}else r||l(!1)}},[t,r,s,e,l]),{chunk:r,editorT:s,error:a,load:l}}function N(e){let{shellT:t,ensureLocales:i,switcher:a,onMountChange:o,pendingPageId:s,onClearPendingPage:c,pendingWorkspaceIntent:l,onClearPendingWorkspaceIntent:u,onTreeSync:d,subscribeExternalTrash:f}=e,{chunk:p,editorT:m,error:h,load:g}=M(i,!0);if((0,n.useEffect)(()=>(o(1),()=>o(-1)),[o]),h)return(0,r.jsx)(`div`,{className:`mn-shell-wrap`,children:(0,r.jsxs)(`div`,{className:`mn-shell-status`,children:[(0,r.jsx)(`h3`,{children:t(`shell.errorTitle`)}),(0,r.jsx)(`p`,{children:t(`shell.errorBody`)}),(0,r.jsx)(`p`,{style:{opacity:.7,fontSize:12},children:h}),(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>g(!0),children:t(`shell.retry`)})]})});if(!p||!m)return(0,r.jsx)(A,{});let _=p.Workspace;return(0,r.jsx)(_,{t:m,switcher:a,pendingPageId:s,onClearPendingPage:c,pendingWorkspaceIntent:l,onClearPendingWorkspaceIntent:u,onTreeSync:d,subscribeExternalTrash:f})}function P(e){let{shellT:t,ensureLocales:i,switcher:a,openPanel:o,setPendingPage:s}=e,[c,l]=(0,n.useState)(()=>a.isOpen()),{chunk:u,editorT:d,error:f}=M(i,c);if((0,n.useEffect)(()=>a.subscribe(()=>l(a.isOpen())),[a]),!c)return null;if(f)return(0,r.jsx)(`div`,{className:`mn-overlay-loading`,onClick:()=>a.close(),children:(0,r.jsxs)(`div`,{className:`mn-overlay-card`,onClick:e=>e.stopPropagation(),children:[(0,r.jsx)(`span`,{children:t(`shell.errorTitle`)}),(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:()=>a.close(),children:t(`common.close`)})]})});if(!u||!d)return(0,r.jsx)(`div`,{className:`mn-overlay-loading`,onClick:()=>a.close(),children:(0,r.jsx)(`div`,{className:`mn-overlay-card`,onClick:e=>e.stopPropagation(),children:(0,r.jsx)(`span`,{children:t(`shell.loading`)})})});let p=u.QuickSwitcher;return(0,r.jsx)(p,{t:d,onClose:()=>a.close(),onSelect:e=>{a.close(),s(e),o(),a.selectPage(e)}})}function F(e){let{size:t,active:i,isCurrentlyActive:a,onClosePanel:o}=e,s=(0,n.useRef)(null),c=(0,n.useRef)(!!i);return c.current=!!i,(0,n.useEffect)(()=>{let e=s.current?.closest(`button`);if(!e||e.getAttribute(`role`)===`menuitem`||e.closest(`[role="menu"]`)!==null)return;let t=e=>{a(c.current)&&(e.preventDefault(),e.stopPropagation(),o())};return e.addEventListener(`click`,t,!0),()=>{e.removeEventListener(`click`,t,!0)}},[a,o]),(0,r.jsx)(`span`,{ref:s,className:`mn-panel-icon-anchor`,children:(0,r.jsx)(C,{size:t,active:i})})}function I(e){e.effect(O,`my-notion: shell stylesheet`),e.effect(()=>e.locale.register(o,D),`my-notion: shell dictionaries`);let t=e.locale.bind(o),i=k(),s=T(),c=null,d=t=>(c||=t.registerFullLocales(e.locale,`dsh-my-notion.editor`),c.t),f=0,p=null,m=null,h=new Set,g=new Set,_=new Set,v=e=>(_.add(e),()=>{_.delete(e)}),y=e=>{for(let t of _)t(e)},b=e=>{p=e;for(let e of h)e()},x=()=>{p=null;for(let e of h)e()},C=e=>{m=e;for(let e of g)e()},A=()=>{m=null;for(let e of g)e()},M=e=>{f=Math.max(0,f+e)},I=()=>{try{e.layout.selectPanel(a)}catch{}},L=()=>{i.isOpen()&&i.close();try{e.layout.selectPanel(null)}catch{}},R=t=>u(e.layout,t||f>0);e.effect(()=>{let t=t=>{if((t.metaKey||t.ctrlKey)&&t.shiftKey&&!t.altKey&&t.key.toLowerCase()===`k`){let n=l(e.layout);((n===void 0?f>0:n===`dsh-my-notion`)||i.isOpen())&&(t.preventDefault(),t.stopPropagation(),i.toggle())}else t.key===`Escape`&&i.isOpen()&&(t.preventDefault(),i.close())};return window.addEventListener(`keydown`,t,!0),()=>{window.removeEventListener(`keydown`,t,!0)}},`my-notion: cmd-shift-k hotkey`),e.effect(()=>()=>{if(S(),c){try{c.dispose()}catch{}c=null}try{let t=l(e.layout);(t===void 0?f>0:t===`dsh-my-notion`)&&e.layout.selectPanel(null)}catch{}},`my-notion: teardown`);let z=()=>{let[e,a]=(0,n.useState)(p),[o,c]=(0,n.useState)(m),[l,u]=(0,n.useState)(0);(0,n.useEffect)(()=>{let e=()=>a(p),t=()=>c(m);return h.add(e),g.add(t),()=>{h.delete(e),g.delete(t)}},[]);let f=(0,n.useCallback)(()=>{S(),u(e=>e+1)},[]);return(0,r.jsx)(j,{shellT:t,onRetry:f,children:(0,r.jsx)(N,{shellT:t,ensureLocales:d,switcher:i,onMountChange:M,pendingPageId:e,onClearPendingPage:x,pendingWorkspaceIntent:o,onClearPendingWorkspaceIntent:A,onTreeSync:e=>s.applySync(e),subscribeExternalTrash:v},l)})};e.effect(()=>e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:a,order:85,label:()=>t(`panel.title`),locale:o},e=>(0,r.jsx)(F,{size:e?.size,active:e?.active,isCurrentlyActive:R,onClosePanel:L}))),`my-notion: sidebar entry`),e.effect(()=>e.slots.inject(`sidebar.panellist.trailing`,()=>e.slots.register({name:`sidebar.panellist.trailing`,id:a,locale:o},e=>!e?.wide||!e?.active?null:(0,r.jsxs)(`span`,{className:`mn-panel-toggle-hint`,children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`⇄ `}),t(`panel.backToChat`)]}))),`my-notion: sidebar trailing hint`),e.effect(()=>e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:a,locale:o},()=>(0,r.jsx)(z,{}))),`my-notion: main workspace`),e.effect(()=>e.slots.inject(`plugins.bundle.config`,()=>e.slots.register({name:`plugins.bundle.config`,key:a,locale:o},e=>(0,r.jsx)(w,{t,view:e?.view,open:I}))),`my-notion: plugins-page card`),e.effect(()=>e.slots.inject(`shell.overlay`,()=>e.slots.register({name:`shell.overlay`,id:a,locale:o},()=>(0,r.jsx)(P,{shellT:t,ensureLocales:d,switcher:i,openPanel:I,setPendingPage:b}))),`my-notion: quick switcher overlay`),e.effect(()=>e.slots.inject(`sidebar.footer.action`,()=>e.slots.register({name:`sidebar.footer.action`,id:a,order:-10,locale:o},e=>(0,r.jsx)(E,{wide:e?.wide,t,store:s,onSelectPage:e=>{b(e),I(),i.selectPage(e)},onOpenSearch:()=>i.open(),onOpenPanel:I,onPagesTrashed:y}))),`my-notion: sidebar footer tree`);let B=n=>{let r=n?.contextMenus;if(!r||typeof r.register!=`function`)return;let i=r.register({id:`${a}:workspace`,target:`workspace`,order:250,resolve(e){if(!e?.path)return[];let n=e.path,r=e.displayTitle??null;return[{id:`${a}:open-workspace`,label:t(`contextMenu.openWorkspace`),separatorBefore:!0,run(){C({workspacePath:n,workspaceName:r,action:`open`}),I()}},{id:`${a}:new-workspace-page`,label:t(`contextMenu.newPage`),run(){C({workspacePath:n,workspaceName:r,action:`create-page`}),I()}}]}});typeof i==`function`&&(typeof n?.effect==`function`?n:e).effect(()=>i,`my-notion: workspace context menu`)};typeof e.inject==`function`?e.inject([`contextMenus`],e=>{B(e)}):e.contextMenus&&B(e)}return t.exports={name:a,inject:[...i],apply:I,__bindRequire:h},t.exports&&typeof t.exports.__bindRequire==`function`&&t.exports.__bindRequire(e),t.exports}});