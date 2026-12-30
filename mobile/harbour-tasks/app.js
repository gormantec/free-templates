
const KEY='harbour-tasks:v1';
let tasks=JSON.parse(localStorage.getItem(KEY)||'null')||[
 {id:1,title:'Send the harbour invoice',meta:'Accounts · due 11:00',done:false},
 {id:2,title:'Photograph the new buoys',meta:'Yard · due 13:00',done:false},
 {id:3,title:'Book the crane for Thursday',meta:'Yard · due today',done:false}];
const list=document.getElementById('tasks'),count=document.getElementById('count'),fill=document.getElementById('bar-fill'),empty=document.getElementById('empty');
function save(){localStorage.setItem(KEY,JSON.stringify(tasks));}
function render(){
 list.innerHTML='';
 tasks.forEach(t=>{
  const li=document.createElement('li'); li.className=t.done?'done':'';
  li.innerHTML='<span><span class="t"></span><br><small class="muted"></small></span>';
  li.querySelector('.t').textContent=t.title; li.querySelector('small').textContent=t.meta;
  const b=document.createElement('span'); b.className='badge'+(t.done?'':' badge-soft'); b.textContent=t.done?'Done':'Due';
  li.appendChild(b);
  li.addEventListener('click',()=>{t.done=!t.done;save();render();});
  list.appendChild(li);
 });
 const done=tasks.filter(t=>t.done).length;
 count.textContent=tasks.length?done+' of '+tasks.length+' done':'0 done';
 fill.style.width=tasks.length?(done/tasks.length*100)+'%':'0';
 empty.hidden=tasks.length>0;
}
document.getElementById('add-form').addEventListener('submit',e=>{
 e.preventDefault(); const input=document.getElementById('new-task');
 tasks.unshift({id:Date.now(),title:input.value.trim(),meta:'Studio · due today',done:false});
 input.value=''; save(); render();
});
document.getElementById('clear').addEventListener('click',()=>{tasks=tasks.filter(t=>!t.done);save();render();});
render();

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
