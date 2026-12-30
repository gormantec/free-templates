
const KEY='atlas-reading:requested';
const btn=document.getElementById('request'),note=document.getElementById('req-note');
function render(){const on=localStorage.getItem(KEY)==='1';btn.textContent=on?'Requested ✓':'Request this book';btn.classList.toggle('btn-ghost',on);note.hidden=!on;}
btn.addEventListener('click',()=>{localStorage.setItem(KEY,localStorage.getItem(KEY)==='1'?'0':'1');render();});
render();

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
