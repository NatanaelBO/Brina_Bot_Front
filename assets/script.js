'use strict';
const links=[...document.querySelectorAll('.toc a[href^="#"]')];
const sections=[...document.querySelectorAll('.doc section[id]')];
function highlight(){
 const offset=(document.querySelector('.site-header')?.offsetHeight||0)+140;
 let selected=sections[0]?.id;
 for(const s of sections){if(s.getBoundingClientRect().top<=offset)selected=s.id;else break;}
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&sections.length)selected=sections.at(-1).id;
 for(const a of links){const active=a.hash==='#'+selected;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
}
addEventListener('scroll',highlight,{passive:true});addEventListener('resize',highlight);highlight();
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
document.querySelectorAll('.mobile-toc a').forEach(a=>a.addEventListener('click',()=>{a.closest('details').open=false;}));
