// 4 Dec 2026 (Kevy, live): "when you tap Study / Combos / Cards it takes you to a full screen, away from the deck select".
// These three open as full-screen pages (CSS in card-binder.css) with a "← Back" button at the top left. Opening one adds a
// browser history entry, so the tablet's own Back gesture closes the page instead of leaving the lab.
const IDS=['branded-study','theatre-picker','card-binder','matchup-room'];
export function installFullscreenPages(doc=document,win=window){
 let pushed=null;/* id of the page that owns the current history entry */
 const isOpen=d=>d&&(d.open||d.hasAttribute('open'));
 const close=d=>{try{d.close()}catch{d.removeAttribute('open')}};
 for(const id of IDS){const d=doc.getElementById(id);if(!d)continue;d.classList.add('fs-page');
  new MutationObserver(()=>{if(isOpen(d)){doc.body.classList.add('fs-page-open');if(pushed!==id){try{win.history.pushState({ddlPage:id},'');pushed=id}catch{}}}
   else{if(!IDS.some(i=>isOpen(doc.getElementById(i))))doc.body.classList.remove('fs-page-open');if(pushed===id){pushed=null;try{if(win.history.state?.ddlPage===id)win.history.back()}catch{}}}}).observe(d,{attributes:true,attributeFilter:['open']})}
 win.addEventListener('popstate',()=>{const id=pushed;pushed=null;const d=id&&doc.getElementById(id);if(isOpen(d))close(d)});
}
