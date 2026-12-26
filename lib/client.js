window.__ModuleLoader__.load({id:`dsh-my-notion`,factory:e=>{var t={exports:{}};t.exports;let n=e("react"),r=e("react/jsx-runtime"),i=Object.freeze([`slots`,`locale`,`layout`]),a=`dsh-my-notion`,o=`dsh-my-notion`,s=`0.1.0`,c=`/api/dsh-my-notion/bootstrap`;function l(e){if(e&&typeof e==`object`){if(typeof e.panelInfo?.getSnapshot==`function`)try{let t=e.panelInfo.getSnapshot();if(t&&(typeof t.activePanelId==`string`||t.activePanelId===null))return t.activePanelId}catch{}if(typeof e.getActivePanel==`function`)try{let t=e.getActivePanel();if(typeof t==`string`||t===null)return t}catch{}for(let t of[`activePanelId`,`activePanel`,`selectedPanel`,`currentPanel`])if(t in e){let n=e[t];if(typeof n==`string`||n===null)return n}}}function u(e,t=!1){let n=l(e);return n===void 0?t:n===a}let d=null,f=null,p=null,m=null;function h(e){m=e}function g(){return window.__DSH_MY_NOTION_CHUNKS__||(window.__DSH_MY_NOTION_CHUNKS__={factories:{},register(e,t){this.factories[e]=t}}),window.__DSH_MY_NOTION_CHUNKS__}async function _(){try{let e=await fetch(c,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`});if(!e.ok)return s;let t=await e.json();if(t?.ok&&typeof t.value?.chunkHash==`string`&&t.value.chunkHash)return t.value.chunkHash}catch{}return s}function v(){let e=g(),t=e.factories[`0.1.0`]??Object.values(e.factories)[0];if(typeof t!=`function`)return null;if(!m)throw Error(`dsh-my-notion shell require was not bound before loading editor chunk`);let n=t(m);if(!n||typeof n.Workspace!=`function`)throw Error(`dsh-my-notion editor chunk did not export Workspace`);return n}function y(){return d}function b(){let e=typeof window<`u`?window.__DSH_MY_NOTION_CHUNKS__:void 0;if(e?.factories)for(let t of Object.keys(e.factories))delete e.factories[t]}function x(e=!1){return d&&!e?Promise.resolve(d):(p&&!e||(p=(async()=>{let t=await _();if(!e&&d&&f===t)return d;let n=`/api/dsh-my-notion/chunk/editor.js?v=${encodeURIComponent(t)}${e?`&t=${Date.now()}`:``}`;b(),await new Promise((e,t)=>{let r=document.querySelector(`script[data-dsh-my-notion-chunk="editor"]`);r&&r.remove();let i=document.createElement(`script`);i.async=!0,i.src=n,i.dataset.dshMyNotionChunk=`editor`,i.onload=()=>e(),i.onerror=()=>t(Error(`Failed to load ${n}`)),document.head.appendChild(i)});let r=v();if(!r)throw Error(`Editor chunk loaded but did not register a factory`);return d=r,f=t,r})().finally(()=>{p=null})),p)}function S(){let e=document.querySelector(`script[data-dsh-my-notion-chunk="editor"]`);e&&e.remove(),d=null,f=null,p=null,b()}function C(e){let t=typeof e.size==`number`?e.size:18;return(0,r.jsxs)(`svg`,{width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,r.jsx)(`rect`,{x:`4.5`,y:`4.5`,width:`13`,height:`15.5`,rx:`2.4`,stroke:`currentColor`,strokeWidth:`1.4`,opacity:`0.4`,transform:`rotate(-5 11 12)`}),(0,r.jsx)(`rect`,{x:`6.2`,y:`4.2`,width:`13`,height:`15.5`,rx:`2.4`,stroke:`currentColor`,strokeWidth:`1.65`,fill:`none`,opacity:e.active?1:.9}),(0,r.jsx)(`path`,{d:`M9.5 9.2h6.4M9.5 12.2h6.4M9.5 15.2h4`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,opacity:e.active?1:.85})]})}function w(e){let{t,view:i=`page`,open:a}=e,[o,s]=(0,n.useState)(`loading`);return(0,n.useEffect)(()=>{let e=new AbortController;return fetch(c,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`,signal:e.signal}).then(e=>e.json()).then(e=>{!e?.ok||!e.value?s(`error`):s({spaces:Array.isArray(e.value.spaces)?e.value.spaces.length:0,pages:Array.isArray(e.value.pages)?e.value.pages.length:0})}).catch(e=>{e?.name!==`AbortError`&&s(`error`)}),()=>e.abort()},[]),(0,r.jsxs)(`div`,{className:`mn-mini`,children:[o===`loading`&&(0,r.jsx)(`span`,{children:t(`mini.loading`)}),o===`error`&&(0,r.jsx)(`span`,{children:t(`mini.error`)}),typeof o==`object`&&(0,r.jsxs)(`div`,{className:`mn-mini-stats`,children:[(0,r.jsx)(`span`,{children:t(`mini.spaces`,{count:o.spaces})}),(0,r.jsx)(`span`,{className:`mn-mini-dot`,children:`·`}),(0,r.jsx)(`span`,{children:t(`mini.pages`,{count:o.pages})})]}),i===`page`&&typeof o==`object`&&o.pages===0&&(0,r.jsx)(`span`,{children:t(`mini.empty`)}),(0,r.jsx)(`div`,{className:`mn-mini-actions`,children:(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:a,children:t(`mini.open`)})})]})}function T({open:e}){return(0,r.jsx)(`svg`,{width:`8`,height:`8`,viewBox:`0 0 8 8`,className:`mn-dsh-footer-arrow${e?` open`:``}`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M2 1.2L6.6 4 2 6.8z`,fill:`currentColor`})})}function E({open:e}){return(0,r.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`,"aria-hidden":`true`,children:e?(0,r.jsx)(`path`,{d:`M2 4.5V12a1 1 0 0 0 1 1h10l1.2-5H4.2L3 12M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1V8`}):(0,r.jsx)(`path`,{d:`M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z`})})}function D({size:e=14}){return(0,r.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2`})})}function O({page:e}){return e.icon?(0,r.jsx)(`span`,{children:e.icon}):(0,r.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.35`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:e.kind===`database`?(0,r.jsx)(`path`,{d:`M2.5 3.5h11v9h-11zM2.5 6.8h11M6.3 6.8v5.7`}):(0,r.jsx)(`path`,{d:`M4 2.5h5.5L12.5 5.5v8h-8.5zM6 8h4.5M6 10.5h3`})})}function k(){let e={loaded:!1,loading:!1,error:null,spaces:[],pages:[],selectedPageId:null,activeSpaceId:null},t=new Set,n=n=>{e={...e,...n};for(let e of t)e()};return{getSnapshot(){return e},subscribe(e){return t.add(e),()=>{t.delete(e)}},async refresh(){if(!e.loading){n({loading:!0,error:null});try{let e=await fetch(`/api/dsh-my-notion/bootstrap`,{method:`POST`,headers:{"content-type":`application/json`},body:`{}`}),t=await e.json().catch(()=>null);if(!e.ok||!t?.ok)throw Error(t?.error?.message||`HTTP ${e.status}`);n({loaded:!0,loading:!1,error:null,spaces:Array.isArray(t.value?.spaces)?t.value.spaces:[],pages:Array.isArray(t.value?.pages)?t.value.pages:[]})}catch(e){n({loading:!1,error:e instanceof Error?e.message:String(e)})}}},applySync(e){n({loaded:!0,loading:!1,error:null,spaces:e.spaces,pages:e.pages,selectedPageId:e.selectedPageId,activeSpaceId:e.activeSpaceId})},async createPage(t,r){try{let i=await fetch(`/api/dsh-my-notion/pages/create`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({spaceId:t,parentId:r,title:``})}),a=await i.json().catch(()=>null);if(!i.ok||!a?.ok)throw Error(a?.error?.message||`HTTP ${i.status}`);let o=a.value?.page;if(!o)return null;let s=e.pages.some(e=>e.id===o.id);return n({loaded:!0,pages:s?e.pages:[...e.pages,o],selectedPageId:o.id,activeSpaceId:o.spaceId}),o.id}catch(e){return n({error:e instanceof Error?e.message:String(e)}),null}},async createDatabase(t,r,i){try{let a=await fetch(`/api/dsh-my-notion/databases/create`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({spaceId:t,parentId:r,template:i})}),o=await a.json().catch(()=>null);if(!a.ok||!o?.ok)throw Error(o?.error?.message||`HTTP ${a.status}`);let s=o.value?.page;if(!s)return null;let c=e.pages.some(e=>e.id===s.id);return n({loaded:!0,pages:c?e.pages.map(e=>e.id===s.id?s:e):[...e.pages,s],selectedPageId:s.id,activeSpaceId:s.spaceId}),s.id}catch(e){return n({error:e instanceof Error?e.message:String(e)}),null}},async trashPage(t){try{let r=await fetch(`/api/dsh-my-notion/pages/trash`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({id:t})}),i=await r.json().catch(()=>null);if(!r.ok||!i?.ok)throw Error(i?.error?.message||`HTTP ${r.status}`);let a=Array.isArray(i.value?.trashedIds)?i.value.trashedIds:[t],o=new Set(a);return n({pages:e.pages.filter(e=>!o.has(e.id)),selectedPageId:e.selectedPageId&&o.has(e.selectedPageId)?null:e.selectedPageId}),a}catch(e){return n({error:e instanceof Error?e.message:String(e)}),[]}}}}function A(e){let{wide:t=!0,t:i,store:a,onSelectPage:o,onOpenSearch:s,onOpenPanel:c,onOpenTrash:l,onPagesTrashed:u}=e,[d,f]=(0,n.useState)(!1),[p,m]=(0,n.useState)(()=>a.getSnapshot()),[h,g]=(0,n.useState)(()=>new Set),[_,v]=(0,n.useState)(()=>new Set),[y,b]=(0,n.useState)(!1),[x,S]=(0,n.useState)(null),C=(0,n.useRef)(null),w=(0,n.useRef)(null);(0,n.useEffect)(()=>{if(!x)return;let e=e=>{w.current&&!w.current.contains(e.target)&&S(null)},t=e=>{e.key===`Escape`&&S(null)};return document.addEventListener(`mousedown`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),window.removeEventListener(`keydown`,t)}},[x]),(0,n.useEffect)(()=>a.subscribe(()=>m(a.getSnapshot())),[a]),(0,n.useEffect)(()=>{d&&!p.loaded&&!p.loading&&!p.error&&a.refresh()},[d,p.loaded,p.loading,p.error,a]);let k=(0,n.useMemo)(()=>p.pages.filter(e=>!e.isTrashed&&!e.databaseId),[p.pages]),A=(0,n.useMemo)(()=>{let e=new Map;for(let t of k)e.set(t.id,t);return e},[k]);(0,n.useEffect)(()=>{if(p.spaces.length===0)return;let e=p.selectedPageId?A.get(p.selectedPageId):void 0,t=e?.spaceId??p.activeSpaceId??void 0;if(g(e=>{let n=!1,r=new Set(e);return r.size===0&&(r.add(p.spaces[0].id),n=!0),t&&!r.has(t)&&(r.add(t),n=!0),n?r:e}),e?.parentId){let t=[],n=new Set,r=e.parentId;for(;r&&!n.has(r);){n.add(r);let e=A.get(r);if(!e)break;t.push(e.id),r=e.parentId}t.length>0&&v(e=>{let n=!1,r=new Set(e);for(let e of t)r.has(e)||(r.add(e),n=!0);return n?r:e})}},[p.spaces,p.selectedPageId,p.activeSpaceId,A]),(0,n.useEffect)(()=>{if(!d||!p.selectedPageId||!C.current)return;let e=window.requestAnimationFrame(()=>{(C.current?.querySelector(`.mn-dsh-footer-row.active`))?.scrollIntoView({block:`nearest`})});return()=>{window.cancelAnimationFrame(e)}},[d,p.selectedPageId,p.pages.length]);let j=(0,n.useMemo)(()=>{let e=new Map;for(let t of k){let n=t.parentId&&A.has(t.parentId)?t.parentId:`__root__`,r=`${t.spaceId}::${n}`,i=e.get(r);i?i.push(t):e.set(r,[t])}for(let t of e.values())t.sort((e,t)=>e.sortOrder-t.sortOrder||e.createdAt-t.createdAt);return e},[k,A]),M=(0,n.useMemo)(()=>k.filter(e=>e.isFavorite),[k]),N=(0,n.useCallback)(e=>{g(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),P=(0,n.useCallback)(e=>{v(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),F=(0,n.useCallback)(async e=>{!p.loaded&&!p.loading&&await a.refresh();let t=a.getSnapshot(),n=t.spaces,r=t.selectedPageId?A.get(t.selectedPageId)?.spaceId:void 0;return e??t.activeSpaceId??r??n.find(e=>h.has(e.id))?.id??n[0]?.id},[p.loaded,p.loading,a,A,h]),I=(0,n.useCallback)((e,t)=>{let n=e.getBoundingClientRect(),r=Math.max(8,Math.min(n.left,window.innerWidth-192-8)),i=n.top-148-6>=8?n.top-148-6:Math.max(8,Math.min(n.bottom+4,window.innerHeight-148-8));S(e=>e&&e.spaceId===t?null:{spaceId:t,top:i,left:r})},[]),L=(0,n.useCallback)(async(e,t=null)=>{if(!y){S(null),b(!0);try{let n=await F(e);if(!n)return;f(!0),g(e=>new Set(e).add(n)),t&&v(e=>new Set(e).add(t));let r=await a.createPage(n,t);r&&(o(r),c())}finally{b(!1)}}},[y,F,a,o,c]),R=(0,n.useCallback)(async(e,t)=>{if(!y){S(null),b(!0);try{let n=await F(t);if(!n)return;f(!0),g(e=>new Set(e).add(n));let r=await a.createDatabase(n,null,e);r&&(o(r),c())}finally{b(!1)}}},[y,F,a,o,c]),z=(0,n.useCallback)(async e=>{let t=await a.trashPage(e);t.length>0&&u?.(t)},[a,u]);if(!t)return null;let B=(e,t,n)=>{if(n.has(e.id))return null;let a=new Set(n);a.add(e.id);let s=j.get(`${e.spaceId}::${e.id}`)??[],c=s.length>0,l=_.has(e.id),u=p.selectedPageId===e.id;return(0,r.jsxs)(`div`,{children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row${c?` expandable`:``}${u?` active`:``}`,style:{paddingInlineStart:`calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + ${t*16}px)`},onClick:()=>o(e.id),title:e.title||i(`footerTree.untitled`),children:[c?(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-slot mn-dsh-footer-slot-btn`,"aria-label":i(`footerTree.toggle`),"aria-expanded":l,onClick:t=>{t.stopPropagation(),P(e.id)},children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-glyph-idle${u?` active`:``}`,"aria-hidden":`true`,children:(0,r.jsx)(O,{page:e})}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-glyph-hover`,"aria-hidden":`true`,children:(0,r.jsx)(T,{open:l})})]}):(0,r.jsx)(`span`,{className:`mn-dsh-footer-slot${u?` active`:``}`,"aria-hidden":`true`,children:(0,r.jsx)(O,{page:e})}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:e.title||i(`footerTree.untitled`)}),(0,r.jsxs)(`span`,{className:`mn-dsh-footer-row-actions`,children:[(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-add`,title:i(`footerTree.addChild`),"aria-label":i(`footerTree.addChild`),disabled:y,onClick:t=>{t.stopPropagation(),L(e.spaceId,e.id)},children:`+`}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-add danger`,title:i(`footerTree.trash`),"aria-label":i(`footerTree.trash`),onClick:t=>{t.stopPropagation(),z(e.id)},children:(0,r.jsx)(D,{size:12})})]})]}),l&&s.map(e=>B(e,t+1,a))]},e.id)};return(0,r.jsxs)(`div`,{className:`mn-dsh-footer${d?` expanded`:``}`,children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-head`,children:[(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-toggle`,"aria-expanded":d,"aria-label":i(`footerTree.toggle`),onClick:()=>f(e=>!e),children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-title`,children:i(`panel.title`)}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-head-chev`,"aria-hidden":`true`,children:(0,r.jsx)(T,{open:d})})]}),(0,r.jsxs)(`div`,{className:`mn-dsh-footer-actions`,children:[(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-act`,title:i(`footerTree.search`),"aria-label":i(`footerTree.search`),onClick:e=>{e.stopPropagation(),s()},children:(0,r.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`7`,cy:`7`,r:`4.5`}),(0,r.jsx)(`path`,{d:`M10.5 10.5L13.5 13.5`})]})}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-act`,title:i(`footerTree.newPage`),"aria-label":i(`footerTree.newPage`),disabled:y,onClick:e=>{e.stopPropagation(),I(e.currentTarget,void 0)},children:(0,r.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M8 3.2v9.6M3.2 8h9.6`})})})]})]}),d&&(0,r.jsxs)(`div`,{ref:C,className:`mn-dsh-footer-body`,children:[p.loading&&!p.loaded&&(0,r.jsx)(`div`,{className:`mn-dsh-footer-note`,children:i(`footerTree.loading`)}),p.error&&(0,r.jsxs)(`div`,{className:`mn-dsh-footer-note error`,children:[(0,r.jsx)(`span`,{children:p.error}),(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-retry`,onClick:()=>void a.refresh(),children:i(`footerTree.retry`)})]}),!p.loading&&!p.error&&p.loaded&&p.spaces.length===0&&(0,r.jsx)(`div`,{className:`mn-dsh-footer-note`,children:i(`footerTree.empty`)}),M.length>0&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-section`,children:[(0,r.jsx)(`div`,{className:`mn-dsh-footer-section-label`,children:i(`footerTree.favorites`)}),M.map(e=>(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row${p.selectedPageId===e.id?` active`:``}`,onClick:()=>o(e.id),title:e.title||i(`footerTree.untitled`),children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-slot${p.selectedPageId===e.id?` active`:``}`,"aria-hidden":`true`,children:(0,r.jsx)(O,{page:e})}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:e.title||i(`footerTree.untitled`)})]},`fav:${e.id}`))]}),(0,r.jsx)(`div`,{className:`mn-dsh-footer-divider`})]}),p.spaces.length>0&&(0,r.jsxs)(`div`,{className:`mn-dsh-footer-section`,children:[(0,r.jsx)(`div`,{className:`mn-dsh-footer-section-label`,children:i(`footerTree.spaces`)}),p.spaces.map(e=>{let t=h.has(e.id),n=j.get(`${e.id}::__root__`)??[],a=!!(p.selectedPageId&&A.get(p.selectedPageId)?.spaceId===e.id);return(0,r.jsxs)(`div`,{children:[(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row space expandable`,onClick:()=>N(e.id),title:e.name,children:[(0,r.jsxs)(`span`,{className:`mn-dsh-footer-slot`,"aria-hidden":`true`,children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-glyph-idle${a?` active`:``}`,children:!e.icon||e.icon===`📁`?(0,r.jsx)(E,{open:t}):e.icon}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-glyph-hover`,children:(0,r.jsx)(T,{open:t})})]}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:e.name}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-row-actions`,children:(0,r.jsx)(`button`,{type:`button`,className:`mn-dsh-footer-add`,title:i(`footerTree.newPage`),"aria-label":i(`footerTree.newPage`),disabled:y,onClick:t=>{t.stopPropagation(),I(t.currentTarget,e.id)},children:`+`})})]}),t&&(n.length>0?n.map(e=>B(e,1,new Set)):(0,r.jsx)(`div`,{className:`mn-dsh-footer-note indent`,children:i(`footerTree.empty`)}))]},e.id)})]}),(0,r.jsx)(`div`,{className:`mn-dsh-footer-divider`}),(0,r.jsxs)(`div`,{className:`mn-dsh-footer-row`,role:`button`,tabIndex:0,onClick:l,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},title:i(`footerTree.trashBin`),children:[(0,r.jsx)(`span`,{className:`mn-dsh-footer-slot`,"aria-hidden":`true`,children:(0,r.jsx)(D,{size:14})}),(0,r.jsx)(`span`,{className:`mn-dsh-footer-label`,children:i(`footerTree.trashBin`)})]})]}),x&&(0,r.jsxs)(`div`,{ref:w,className:`mn-dsh-footer-create-menu`,style:{top:x.top,left:x.left},role:`menu`,children:[(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void L(x.spaceId,null),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`📄`}),(0,r.jsx)(`span`,{children:i(`footerTree.newPage`)})]}),(0,r.jsx)(`div`,{className:`mn-dsh-footer-create-sep`}),(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void R(`blank`,x.spaceId),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`🗃️`}),(0,r.jsx)(`span`,{children:i(`footerTree.newBlankDb`)})]}),(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void R(`tasks`,x.spaceId),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`✅`}),(0,r.jsx)(`span`,{children:i(`footerTree.newTasksDb`)})]}),(0,r.jsxs)(`button`,{type:`button`,className:`mn-dsh-footer-create-item`,role:`menuitem`,onClick:()=>void R(`notes`,x.spaceId),children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`📚`}),(0,r.jsx)(`span`,{children:i(`footerTree.newNotesDb`)})]})]})]})}let j={en:{"panel.title":`My Notion`,"panel.backToChat":`Chat`,"mini.open":`Open workspace`,"mini.spaces":`{count} spaces`,"mini.pages":`{count} pages`,"mini.empty":`Local workspace ready. Open to start writing.`,"mini.error":`Could not reach workspace service.`,"mini.loading":`Loading workspace summary…`,"shell.loading":`Loading editor…`,"shell.errorTitle":`Could not load editor`,"shell.errorBody":`Check that the dsh-my-notion Host routes are running and retry.`,"shell.retry":`Retry`,"common.close":`Close`,"contextMenu.openWorkspace":`Open in My Notion`,"contextMenu.newPage":`New page in My Notion`,"footerTree.toggle":`Toggle My Notion pages`,"footerTree.newPage":`New page`,"footerTree.addChild":`Add subpage`,"footerTree.search":`Search pages (Ctrl+Shift+K)`,"footerTree.favorites":`Favorites`,"footerTree.spaces":`Spaces`,"footerTree.newBlankDb":`Blank database`,"footerTree.newTasksDb":`Tasks board (template)`,"footerTree.newNotesDb":`Notes library (template)`,"footerTree.empty":`No pages yet`,"footerTree.untitled":`Untitled`,"footerTree.loading":`Loading pages…`,"footerTree.retry":`Retry`,"footerTree.trash":`Move to trash`,"footerTree.trashBin":`Trash`},zh:{"panel.title":`My Notion`,"panel.backToChat":`返回对话`,"mini.open":`打开工作区`,"mini.spaces":`{count} 个空间`,"mini.pages":`{count} 个页面`,"mini.empty":`本地工作区已就绪，点击打开开始记录。`,"mini.error":`无法连接工作区服务。`,"mini.loading":`正在加载工作区摘要…`,"shell.loading":`正在加载编辑器…`,"shell.errorTitle":`编辑器加载失败`,"shell.errorBody":`请确认 dsh-my-notion Host 路由正常运行后重试。`,"shell.retry":`重试`,"common.close":`关闭`,"contextMenu.openWorkspace":`在 My Notion 中打开`,"contextMenu.newPage":`在 My Notion 中新建页面`,"footerTree.toggle":`展开或收起 My Notion 目录`,"footerTree.newPage":`新建页面`,"footerTree.addChild":`新建子页面`,"footerTree.search":`搜索页面 (Ctrl+Shift+K)`,"footerTree.favorites":`收藏`,"footerTree.spaces":`空间`,"footerTree.newBlankDb":`空白数据库`,"footerTree.newTasksDb":`任务看板（模板）`,"footerTree.newNotesDb":`笔记库（模板）`,"footerTree.empty":`暂无页面`,"footerTree.untitled":`无标题`,"footerTree.loading":`正在加载目录…`,"footerTree.retry":`重试`,"footerTree.trash":`移入回收站`,"footerTree.trashBin":`回收站`}};function M(){let e=document.createElement(`style`);return e.dataset.plugin=a,e.textContent=`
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

.mn-dsh-footer{flex:none;width:100%;min-width:0;box-sizing:border-box;margin-top:2px;padding:4px 0 2px;border-top:0.5px solid var(--dsw-alias-border-l3,rgba(0,0,0,.08));font-family:inherit;font-size:14px;color:var(--dsw-alias-label-primary,#1f2329)}
.mn-dsh-footer.expanded{padding-bottom:6px;margin-bottom:4px;border-bottom:0.5px solid var(--dsw-alias-border-l3,rgba(0,0,0,.08))}
.mn-dsh-footer-head{display:flex;align-items:center;gap:4px;height:36px;padding:0 0 0 var(--dsh-sidebar-row-padding,12px);box-sizing:border-box;background:transparent;border:none;border-radius:var(--dsw-radius-md,10px)}
.mn-dsh-footer-toggle{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-tertiary,#81858c);flex:1;min-width:0;height:100%;padding:0;display:inline-flex;align-items:center;gap:6px;cursor:pointer;font:inherit;font-size:14px;font-weight:400;line-height:20px;text-align:left;transition:color 120ms ease}
.mn-dsh-footer-toggle:hover{color:var(--dsw-alias-label-primary,#1f2329)}
.mn-dsh-footer-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mn-dsh-footer-head-chev{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--dsw-alias-label-caption,#adb2b8)}
.mn-dsh-footer-arrow{transition:transform 150ms var(--ds-ease-in-out,ease)}
.mn-dsh-footer-arrow.open{transform:rotate(90deg)}
.mn-dsh-footer-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}
.mn-dsh-footer-act{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-secondary,#646a73);width:28px;height:28px;padding:0;border-radius:var(--dsw-radius-sm,6px);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.mn-dsh-footer-act:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.mn-dsh-footer-body{max-height:min(300px,38vh);overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--dsh-scrollbar-thumb,transparent) transparent}
.mn-dsh-footer-body::-webkit-scrollbar{width:4px}
.mn-dsh-footer-body::-webkit-scrollbar-thumb{border-radius:99px;background:var(--dsh-scrollbar-thumb,transparent)}
.mn-dsh-footer-body::-webkit-scrollbar-thumb:hover{background:var(--dsh-scrollbar-thumb-hover,rgba(0,0,0,.2))}
.mn-dsh-footer-section{display:flex;flex-direction:column}
.mn-dsh-footer-section-label{padding:6px 8px 2px var(--dsh-sidebar-row-padding,12px);font-size:12px;line-height:16px;font-weight:400;color:var(--dsw-alias-label-tertiary,#81858c);user-select:none}
.mn-dsh-footer-row{display:flex;align-items:center;gap:var(--dsh-sidebar-label-gap,6px);height:32px;border-radius:var(--dsw-radius-md,10px);border-inline:var(--dsh-sidebar-paint-inset,3px) solid transparent;background-clip:padding-box;box-sizing:border-box;padding:0 8px;padding-inline-start:calc(var(--dsh-sidebar-row-padding,12px) - var(--dsh-sidebar-paint-inset,3px));font-size:14px;font-weight:400;line-height:20px;color:var(--dsw-alias-label-primary,#1f2329);cursor:pointer;min-width:0;user-select:none}
@media(hover:hover){.mn-dsh-footer-row:hover{background-color:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}}
.mn-dsh-footer-row.active{background-color:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.mn-dsh-footer-slot{flex:none;width:16px;height:20px;display:inline-flex;align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary,#81858c);font-size:13.5px;line-height:1}
.mn-dsh-footer-slot-btn{appearance:none;border:none;background:transparent;padding:0;cursor:pointer}
.mn-dsh-footer-slot.active,.mn-dsh-footer-glyph-idle.active{color:var(--dsw-alias-state-business-primary,#4f46e5)}
.mn-dsh-footer-glyph-idle{display:inline-flex;align-items:center;justify-content:center}
.mn-dsh-footer-glyph-hover{display:none;align-items:center;justify-content:center;color:var(--dsw-alias-label-caption,#adb2b8)}
@media(hover:hover){.mn-dsh-footer-row.expandable:hover .mn-dsh-footer-glyph-idle{display:none}.mn-dsh-footer-row.expandable:hover .mn-dsh-footer-glyph-hover{display:inline-flex}}
@media(hover:none){.mn-dsh-footer-row.expandable .mn-dsh-footer-glyph-idle{display:none}.mn-dsh-footer-row.expandable .mn-dsh-footer-glyph-hover{display:inline-flex}}
.mn-dsh-footer-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mn-dsh-footer-row-actions{flex:none;display:none;align-items:center;gap:4px}
@media(hover:hover){.mn-dsh-footer-row:hover .mn-dsh-footer-row-actions,.mn-dsh-footer-row:focus-within .mn-dsh-footer-row-actions{display:inline-flex}}
@media(hover:none){.mn-dsh-footer-row .mn-dsh-footer-row-actions{display:inline-flex}}
.mn-dsh-footer-add{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-tertiary,#81858c);width:24px;height:24px;padding:0;border-radius:var(--dsw-radius-xs,4px);display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1;cursor:pointer}
.mn-dsh-footer-add:hover{color:var(--dsw-alias-label-primary,#1f2329)}
.mn-dsh-footer-add.danger:hover{color:var(--dsw-alias-state-danger-primary,#dc2626)}
.mn-dsh-footer-note{padding:4px 12px;font-size:12px;color:var(--dsw-alias-label-tertiary,#81858c);display:flex;align-items:center;gap:6px}
.mn-dsh-footer-note.indent{padding-inline-start:calc(var(--dsh-sidebar-row-padding,12px) + 22px)}
.mn-dsh-footer-note.error{color:var(--dsw-alias-state-danger-primary,#dc2626);justify-content:space-between}
.mn-dsh-footer-retry{appearance:none;border:0.5px solid currentColor;background:transparent;color:inherit;border-radius:4px;padding:1px 6px;font-size:11px;cursor:pointer;flex-shrink:0}
.mn-dsh-footer-divider{height:0.5px;margin:4px var(--dsh-sidebar-row-padding,12px);background:var(--dsw-alias-border-l3,rgba(0,0,0,.08))}
.mn-dsh-footer-create-menu{position:fixed;z-index:9300;min-width:184px;padding:4px;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-elevated,var(--dsw-alias-bg-base,#fff));border:0.5px solid var(--dsw-alias-border-l3,rgba(0,0,0,.12));box-shadow:var(--dsw-shadow-md,0 8px 24px rgba(0,0,0,.14));display:flex;flex-direction:column;gap:1px}
.mn-dsh-footer-create-item{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-primary,#1f2329);width:100%;height:32px;padding:0 10px;border-radius:var(--dsw-radius-sm,6px);font:inherit;font-size:13px;display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer}
.mn-dsh-footer-create-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.mn-dsh-footer-create-sep{height:0.5px;margin:3px 6px;background:var(--dsw-alias-border-l3,rgba(0,0,0,.08))}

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
`,document.head.appendChild(e),()=>{e.remove()}}function N(){let e=!1,t=new Set,n=new Set,r=()=>{for(let e of t)e()};return{open(){e||(e=!0,r())},close(){e&&(e=!1,r())},toggle(){e=!e,r()},isOpen(){return e},subscribe(e){return t.add(e),()=>{t.delete(e)}},onSelectPage(e){return n.add(e),()=>{n.delete(e)}},selectPage(e){for(let t of n)t(e)}}}function P(){return(0,r.jsx)(`div`,{className:`mn-shell-wrap`,"aria-busy":`true`,children:(0,r.jsx)(`div`,{className:`mn-skeleton-layout`,children:(0,r.jsxs)(`div`,{className:`mn-skeleton-main`,children:[(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`24%`}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:34,width:`54%`,marginTop:18}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`86%`,marginTop:8}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:14,width:`70%`}}),(0,r.jsx)(`div`,{className:`mn-skel`,style:{height:68,width:`92%`,marginTop:8}})]})})})}var F=class extends n.Component{state={error:null};static getDerivedStateFromError(e){return{error:e instanceof Error?e:Error(String(e))}}componentDidCatch(e,t){console.error(`[dsh-my-notion] panel error:`,e,t)}handleRetry=()=>{this.setState({error:null}),this.props.onRetry()};render(){let{error:e}=this.state;if(!e)return this.props.children;let{shellT:t}=this.props,n=typeof e.stack==`string`?e.stack.split(`
`).slice(0,6).join(`
`):``;return(0,r.jsx)(`div`,{className:`mn-shell-wrap`,role:`alert`,children:(0,r.jsxs)(`div`,{className:`mn-shell-status`,children:[(0,r.jsx)(`h3`,{children:t(`shell.errorTitle`)}),(0,r.jsx)(`p`,{children:e.message||t(`shell.errorBody`)}),n&&(0,r.jsx)(`pre`,{className:`mn-error-stack`,children:n}),(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:this.handleRetry,children:t(`shell.retry`)})]})})}};function I(e,t=!0){let[r,i]=(0,n.useState)(()=>y()),[a,o]=(0,n.useState)(null),[s,c]=(0,n.useState)(null),l=(0,n.useCallback)((t=!1)=>{o(null),x(t).then(t=>{let n=e(t);c(()=>n),i(t)}).catch(e=>o(e instanceof Error?e.message:String(e)))},[e]);return(0,n.useEffect)(()=>{if(t){if(r&&!s){let t=e(r);c(()=>t)}else r||l(!1)}},[t,r,s,e,l]),{chunk:r,editorT:s,error:a,load:l}}function L(e){let{shellT:t,ensureLocales:i,switcher:a,onMountChange:o,pendingPageId:s,onClearPendingPage:c,pendingWorkspaceIntent:l,onClearPendingWorkspaceIntent:u,pendingOpenTrash:d,onClearPendingOpenTrash:f,onTreeSync:p,subscribeExternalTrash:m}=e,{chunk:h,editorT:g,error:_,load:v}=I(i,!0);if((0,n.useEffect)(()=>(o(1),()=>o(-1)),[o]),_)return(0,r.jsx)(`div`,{className:`mn-shell-wrap`,children:(0,r.jsxs)(`div`,{className:`mn-shell-status`,children:[(0,r.jsx)(`h3`,{children:t(`shell.errorTitle`)}),(0,r.jsx)(`p`,{children:t(`shell.errorBody`)}),(0,r.jsx)(`p`,{style:{opacity:.7,fontSize:12},children:_}),(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>v(!0),children:t(`shell.retry`)})]})});if(!h||!g)return(0,r.jsx)(P,{});let y=h.Workspace;return(0,r.jsx)(y,{t:g,switcher:a,pendingPageId:s,onClearPendingPage:c,pendingWorkspaceIntent:l,onClearPendingWorkspaceIntent:u,pendingOpenTrash:d,onClearPendingOpenTrash:f,onTreeSync:p,subscribeExternalTrash:m})}function R(e){let{shellT:t,ensureLocales:i,switcher:a,openPanel:o,setPendingPage:s}=e,[c,l]=(0,n.useState)(()=>a.isOpen()),{chunk:u,editorT:d,error:f}=I(i,c);if((0,n.useEffect)(()=>a.subscribe(()=>l(a.isOpen())),[a]),!c)return null;if(f)return(0,r.jsx)(`div`,{className:`mn-overlay-loading`,onClick:()=>a.close(),children:(0,r.jsxs)(`div`,{className:`mn-overlay-card`,onClick:e=>e.stopPropagation(),children:[(0,r.jsx)(`span`,{children:t(`shell.errorTitle`)}),(0,r.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:()=>a.close(),children:t(`common.close`)})]})});if(!u||!d)return(0,r.jsx)(`div`,{className:`mn-overlay-loading`,onClick:()=>a.close(),children:(0,r.jsx)(`div`,{className:`mn-overlay-card`,onClick:e=>e.stopPropagation(),children:(0,r.jsx)(`span`,{children:t(`shell.loading`)})})});let p=u.QuickSwitcher;return(0,r.jsx)(p,{t:d,onClose:()=>a.close(),onSelect:e=>{a.close(),s(e),o(),a.selectPage(e)}})}function z(e){let{size:t,active:i,isCurrentlyActive:a,onClosePanel:o}=e,s=(0,n.useRef)(null),c=(0,n.useRef)(!!i);return c.current=!!i,(0,n.useEffect)(()=>{let e=s.current?.closest(`button`);if(!e||e.getAttribute(`role`)===`menuitem`||e.closest(`[role="menu"]`)!==null)return;let t=e=>{a(c.current)&&(e.preventDefault(),e.stopPropagation(),o())};return e.addEventListener(`click`,t,!0),()=>{e.removeEventListener(`click`,t,!0)}},[a,o]),(0,r.jsx)(`span`,{ref:s,className:`mn-panel-icon-anchor`,children:(0,r.jsx)(C,{size:t,active:i})})}function B(e){e.effect(M,`my-notion: shell stylesheet`),e.effect(()=>e.locale.register(o,j),`my-notion: shell dictionaries`);let t=e.locale.bind(o),i=N(),s=k(),c=null,d=t=>(c||=t.registerFullLocales(e.locale,`dsh-my-notion.editor`),c.t),f=0,p=null,m=!1,h=null,g=new Set,_=new Set,v=new Set,y=e=>(v.add(e),()=>{v.delete(e)}),b=e=>{for(let t of v)t(e)},x=e=>{p=e;for(let e of g)e()},C=()=>{p=null;for(let e of g)e()},T=()=>{m=!0;for(let e of g)e();I()},E=()=>{m=!1;for(let e of g)e()},D=e=>{h=e;for(let e of _)e()},O=()=>{h=null;for(let e of _)e()},P=e=>{f=Math.max(0,f+e)},I=()=>{try{e.layout.selectPanel(a)}catch{}},B=()=>{i.isOpen()&&i.close();try{e.layout.selectPanel(null)}catch{}},V=t=>u(e.layout,t||f>0);e.effect(()=>{let t=t=>{if((t.metaKey||t.ctrlKey)&&t.shiftKey&&!t.altKey&&t.key.toLowerCase()===`k`){let n=l(e.layout);((n===void 0?f>0:n===`dsh-my-notion`)||i.isOpen())&&(t.preventDefault(),t.stopPropagation(),i.toggle())}else t.key===`Escape`&&i.isOpen()&&(t.preventDefault(),i.close())};return window.addEventListener(`keydown`,t,!0),()=>{window.removeEventListener(`keydown`,t,!0)}},`my-notion: cmd-shift-k hotkey`),e.effect(()=>()=>{if(S(),c){try{c.dispose()}catch{}c=null}try{let t=l(e.layout);(t===void 0?f>0:t===`dsh-my-notion`)&&e.layout.selectPanel(null)}catch{}},`my-notion: teardown`);let H=()=>{let[e,a]=(0,n.useState)(p),[o,c]=(0,n.useState)(m),[l,u]=(0,n.useState)(h),[f,v]=(0,n.useState)(0);(0,n.useEffect)(()=>{let e=()=>{a(p),c(m)},t=()=>u(h);return g.add(e),_.add(t),()=>{g.delete(e),_.delete(t)}},[]);let b=(0,n.useCallback)(()=>{S(),v(e=>e+1)},[]);return(0,r.jsx)(F,{shellT:t,onRetry:b,children:(0,r.jsx)(L,{shellT:t,ensureLocales:d,switcher:i,onMountChange:P,pendingPageId:e,onClearPendingPage:C,pendingWorkspaceIntent:l,onClearPendingWorkspaceIntent:O,pendingOpenTrash:o,onClearPendingOpenTrash:E,onTreeSync:e=>s.applySync(e),subscribeExternalTrash:y},f)})};e.effect(()=>e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:a,order:85,label:()=>t(`panel.title`),locale:o},e=>(0,r.jsx)(z,{size:e?.size,active:e?.active,isCurrentlyActive:V,onClosePanel:B}))),`my-notion: sidebar entry`),e.effect(()=>e.slots.inject(`sidebar.panellist.trailing`,()=>e.slots.register({name:`sidebar.panellist.trailing`,id:a,locale:o},e=>!e?.wide||!e?.active?null:(0,r.jsxs)(`span`,{className:`mn-panel-toggle-hint`,children:[(0,r.jsx)(`span`,{"aria-hidden":`true`,children:`⇄ `}),t(`panel.backToChat`)]}))),`my-notion: sidebar trailing hint`),e.effect(()=>e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:a,locale:o},()=>(0,r.jsx)(H,{}))),`my-notion: main workspace`),e.effect(()=>e.slots.inject(`plugins.bundle.config`,()=>e.slots.register({name:`plugins.bundle.config`,key:a,locale:o},e=>(0,r.jsx)(w,{t,view:e?.view,open:I}))),`my-notion: plugins-page card`),e.effect(()=>e.slots.inject(`shell.overlay`,()=>e.slots.register({name:`shell.overlay`,id:a,locale:o},()=>(0,r.jsx)(R,{shellT:t,ensureLocales:d,switcher:i,openPanel:I,setPendingPage:x}))),`my-notion: quick switcher overlay`),e.effect(()=>e.slots.inject(`sidebar.footer.action`,()=>e.slots.register({name:`sidebar.footer.action`,id:a,order:-10,locale:o},e=>(0,r.jsx)(A,{wide:e?.wide,t,store:s,onSelectPage:e=>{x(e),I(),i.selectPage(e)},onOpenSearch:()=>i.open(),onOpenPanel:I,onOpenTrash:T,onPagesTrashed:b}))),`my-notion: sidebar footer tree`);let U=n=>{let r=n?.contextMenus;if(!r||typeof r.register!=`function`)return;let i=r.register({id:`${a}:workspace`,target:`workspace`,order:250,resolve(e){if(!e?.path)return[];let n=e.path,r=e.displayTitle??null;return[{id:`${a}:open-workspace`,label:t(`contextMenu.openWorkspace`),separatorBefore:!0,run(){D({workspacePath:n,workspaceName:r,action:`open`}),I()}},{id:`${a}:new-workspace-page`,label:t(`contextMenu.newPage`),run(){D({workspacePath:n,workspaceName:r,action:`create-page`}),I()}}]}});typeof i==`function`&&(typeof n?.effect==`function`?n:e).effect(()=>i,`my-notion: workspace context menu`)};typeof e.inject==`function`?e.inject([`contextMenus`],e=>{U(e)}):e.contextMenus&&U(e)}return t.exports={name:a,inject:[...i],apply:B,__bindRequire:h},t.exports&&typeof t.exports.__bindRequire==`function`&&t.exports.__bindRequire(e),t.exports}});