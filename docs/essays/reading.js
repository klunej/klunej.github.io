/* Editorial tools — local UI only; no tracking or storage. */
(() => {
 'use strict';
 const article=document.querySelector('#essay-reading');
 if(!article)return;
 const bar=document.querySelector('.reading-progress');
 const headings=[...article.querySelectorAll('h2[id]')].filter(h=>h.id!=='citation-heading');
 const links=[...document.querySelectorAll('.reading-sidebar a[href^="#"]')];
 const end=article.querySelector('#sources-and-evidence');
 let scheduled=false, active=null;
 const update=()=>{
   scheduled=false;
   const top=article.getBoundingClientRect().top+window.scrollY;
   const finish=end?end.getBoundingClientRect().top+window.scrollY:top+article.offsetHeight;
   const p=Math.max(0,Math.min(1,(window.scrollY-top)/Math.max(1,finish-top)));
   if(bar){bar.hidden=false;bar.firstElementChild.style.transform='scaleX('+p+')';}
   let current=null;
   for(const heading of headings){if(heading.getBoundingClientRect().top<=Math.min(160,window.innerHeight*.22))current=heading.id;else break;}
   if(current!==active){active=current;for(const link of links){if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
 };
 const request=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});window.addEventListener('pageshow',request);request();
 article.addEventListener('click',event=>{
   const link=event.target.closest('a[id^="cite-"][href^="#r"]');
   if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   const ref=document.getElementById(link.hash.slice(1));const back=ref&&ref.querySelector('.ref-back');if(back)back.href='#'+link.id;
 });
 const button=document.querySelector('.citation-copy'), copy=document.querySelector('#citation-text'), status=document.querySelector('.citation-status');
 if(button&&copy&&status){
   button.hidden=false;
   button.addEventListener('click',async()=>{
     try{if(!navigator.clipboard||!navigator.clipboard.writeText)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(copy.textContent.trim());status.textContent='Citation copied.';}
     catch{const selection=window.getSelection();if(selection){const range=document.createRange();range.selectNodeContents(copy);selection.removeAllRanges();selection.addRange(range);}status.textContent='Citation selected. Copy it using your browser or keyboard.';}
   });
 }
})();
