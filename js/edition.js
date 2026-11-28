(() => {
 const root=document.documentElement, nav=[...document.querySelectorAll('.chapter-nav a')];
 let pending=false;
 const update=()=>{pending=false; const max=Math.max(1,root.scrollHeight-innerHeight);root.style.setProperty('--reading',`${Math.min(100,Math.max(0,scrollY/max*100))}%`);let active=null;for(const a of nav){const section=document.querySelector(a.hash);if(section && section.getBoundingClientRect().top<=innerHeight*.45)active=a;}for(const a of nav){a.classList.toggle('active',a===active);if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}};
 const queue=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);queue();
})();
