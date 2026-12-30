
const KEY='paper-pine:email';
const saved=localStorage.getItem(KEY);
if(saved){document.getElementById('sub-done').hidden=false;document.getElementById('sub-email').textContent=saved;}
document.getElementById('sub-form').addEventListener('submit',e=>{
 e.preventDefault(); const v=document.getElementById('email').value.trim();
 localStorage.setItem(KEY,v);
 document.getElementById('sub-done').hidden=false; document.getElementById('sub-email').textContent=v;
});

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
