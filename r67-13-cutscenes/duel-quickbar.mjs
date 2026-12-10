// r34 quick Pause / One action (Claude, 23 Oct 2026; ChatGPT RELAY-022 #9: pausing meant opening the big settings panel).
// Two small buttons beside Skip FX that press the existing #pause / #step buttons, so the app's own pause logic runs
// unchanged (app.mjs is pinned). Labels and disabled states mirror those buttons.
export function installDuelQuickbar(){
 const bar=document.createElement('div');bar.id='duel-quickbar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Playback');
 bar.innerHTML='<button type="button" data-for="pause"></button><button type="button" data-for="step"></button>';document.body.append(bar);
 const label={pause:t=>/resume/i.test(t)?'▶ Resume':'❚❚ Pause',step:()=>'▶❚ One action'};
 function sync(){for(const b of bar.querySelectorAll('button')){const src=document.getElementById(b.dataset.for);b.hidden=!src;if(!src)continue;b.textContent=label[b.dataset.for](src.textContent||'');b.disabled=src.disabled;b.title=src.textContent||'';b.setAttribute('aria-pressed',String(b.dataset.for==='pause'&&/resume/i.test(src.textContent||'')))}
  bar.hidden=!document.body.classList.contains('in-duel')}
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;document.getElementById(b.dataset.for)?.click();setTimeout(sync,0)});
 const mo=new MutationObserver(sync);for(const id of ['pause','step']){const n=document.getElementById(id);if(n)mo.observe(n,{attributes:true,childList:true,characterData:true,subtree:true})}
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});sync();
 // Bug batch 2 Dec 18:xx (Claude, self-checked): the bar and Skip FX overlapped at 1180x820 / 820x1180, and on phones Skip FX
 // covered the Learn/Duel/Broadcast/Instant pace row. The CSS for both comes from many layered theme files, so instead of
 // another !important rule this measures the real boxes and moves things apart: the bar goes beside Skip FX (right, else
 // left, else above), never over the decision panel or Continue effect; on narrow screens Skip FX is lifted above the
 // pace row. Placement is remembered while Skip FX is hidden, so the bar doesn't jump every scene.
 const skip=document.getElementById('skip-fx'),pace=document.getElementById('quick-pace');let slot=null,raf=0;
 const vis=e=>!!e&&!e.hidden&&!e.closest('[hidden]')&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden';
 const hit=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
 function place(){raf=0;if(!document.body.classList.contains('in-duel'))return;
  /* 10 Dec 19:00 (dot RELAY-571 row 1): Watch has fixed places for these (css/r49-mobile.css), clear of the hand, LP and every zone. */
  if((innerWidth<=900&&innerHeight>innerWidth||innerWidth>=1000&&innerHeight>=600&&innerWidth>innerHeight)&&!document.body.hasAttribute('data-pc-play')){slot=null;for(const n of [skip,bar])if(n)for(const p of ['left','top','right','bottom'])n.style.removeProperty(p);return}
  if(skip){skip.style.removeProperty('bottom');if(innerWidth<=760&&vis(skip)&&vis(pace)){const s=skip.getBoundingClientRect(),q=pace.getBoundingClientRect();if(hit(s,q))skip.style.setProperty('bottom',Math.round(innerHeight-q.top+8)+'px','important')}}
  if(!vis(bar))return;
  if(vis(skip)){const s=skip.getBoundingClientRect();
   for(const p of ['left','top','right','bottom'])bar.style.removeProperty(p);
   const w=bar.offsetWidth,h=bar.offsetHeight,G=8,M=8;
   const avoid=[...document.querySelectorAll('.decision-column,#continue-effect,#quick-pace')].filter(vis).map(e=>e.getBoundingClientRect());
   const mid=s.top+(s.height-h)/2,cands=[{l:s.right+G,t:mid},{l:s.left-G-w,t:mid},{l:Math.min(Math.max(M,s.left+(s.width-w)/2),innerWidth-M-w),t:s.top-G-h}];
   slot=cands.find(c=>{const r={left:c.l,top:c.t,right:c.l+w,bottom:c.t+h};return c.l>=M&&c.t>=M&&r.right<=innerWidth-M&&r.bottom<=innerHeight-M&&!hit(r,s)&&!avoid.some(a=>hit(r,a))})||null;
   if(slot)slot={l:slot.l,b:innerHeight-slot.t-h}}
  if(slot&&!vis(skip)){const r={left:slot.l,right:slot.l+bar.offsetWidth,bottom:innerHeight-slot.b,top:innerHeight-slot.b-bar.offsetHeight};if([...document.querySelectorAll('.decision-column,#continue-effect')].filter(vis).some(e=>hit(r,e.getBoundingClientRect())))slot=null}
  if(slot){bar.style.setProperty('left',Math.round(slot.l)+'px','important');bar.style.setProperty('right','auto','important');bar.style.setProperty('bottom',Math.round(slot.b)+'px','important');bar.style.setProperty('top','auto','important')}
  else for(const p of ['left','top','right','bottom'])bar.style.removeProperty(p)}
 const later=()=>{if(!raf)raf=requestAnimationFrame(place)};
 if(skip)new MutationObserver(later).observe(skip,{attributes:true,attributeFilter:['hidden','class']});
 addEventListener('resize',()=>{slot=null;later()});new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['class','data-pc-play']});later();
 return {sync,place};
}
