
const KEY='ember-trail:joined';
let joined=JSON.parse(localStorage.getItem(KEY)||'[]');
document.querySelectorAll('.join').forEach(b=>{
 const on=joined.includes(b.dataset.id);
 b.textContent=on?'Joined':'Join'; b.classList.toggle('btn-ghost',on);
 b.addEventListener('click',()=>{
   joined=joined.includes(b.dataset.id)?joined.filter(x=>x!==b.dataset.id):[...joined,b.dataset.id];
   localStorage.setItem(KEY,JSON.stringify(joined)); b.textContent=joined.includes(b.dataset.id)?'Joined':'Join'; b.classList.toggle('btn-ghost',joined.includes(b.dataset.id));
 });
});

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
