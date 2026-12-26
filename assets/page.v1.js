const h=document.getElementById('hdr'),b=document.getElementById('burger'),m=document.getElementById('mnav');
const f=()=>h.classList.toggle('scrolled',scrollY>24);f();addEventListener('scroll',f,{passive:true});
b.addEventListener('click',()=>b.setAttribute('aria-expanded',m.classList.toggle('open')));
