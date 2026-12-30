const menu=document.getElementById('menu');
menu.addEventListener('click',()=>{
  const open=document.querySelector('nav').classList.toggle('open');
  menu.setAttribute('aria-expanded',open);
});
document.getElementById('year').textContent=new Date().getFullYear();
const filters=document.querySelectorAll('[data-f]');
filters.forEach(b=>b.addEventListener('click',()=>{
  filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('[data-t]').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.t!==b.dataset.f);
}));
