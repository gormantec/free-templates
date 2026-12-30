
const KEY='juniper-profile:following';
const btn=document.getElementById('follow'),note=document.getElementById('follow-note');
function render(){const on=localStorage.getItem(KEY)==='1';btn.textContent=on?'Following':'Follow maker';note.hidden=!on;}
btn.addEventListener('click',()=>{localStorage.setItem(KEY,localStorage.getItem(KEY)==='1'?'0':'1');render();});
document.getElementById('msg').addEventListener('click',()=>{location.href='mailto:hello@example.com?subject=Hello%20Mara';});
render();

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
