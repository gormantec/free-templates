
const stories={
 'The 10pm noodle queue':'One stall, two tables, and a line that forms before the lanterns are lit. The queue is not superstition — it is a review written by regulars. By ten, the broth has been going since dawn, the noodles are cut to order, and the whole square smells of star anise. We joined the line to find out why nobody minds waiting.',
 'Open-air cinema returns to the square':'The projector comes out of retirement this Friday. Blankets, deckchairs and the last of the summer films under the string lights.',
 'The busker with the second-hand piano':'He wheels it in every evening, tunes two keys by ear, and plays requests until the market closes.'
};
document.querySelectorAll('#filters .chip').forEach(chip=>{
 chip.addEventListener('click',()=>{
  document.querySelectorAll('#filters .chip').forEach(c=>c.setAttribute('aria-pressed','false'));
  chip.setAttribute('aria-pressed','true');
  const cat=chip.dataset.cat;
  document.querySelectorAll('.story').forEach(el=>{el.hidden=!(cat==='all'||el.dataset.cat===cat);});
 });
});
function openStory(title){
 document.getElementById('home-view').hidden=true;
 const v=document.getElementById('story-view'); v.hidden=false;
 document.getElementById('story-title').textContent=title;
 document.getElementById('story-body').textContent=stories[title]||'';
 window.scrollTo(0,0);
}
document.querySelector('.open').addEventListener('click',()=>openStory('The 10pm noodle queue'));
document.querySelectorAll('.row-item.story').forEach(el=>el.addEventListener('click',()=>openStory(el.querySelector('span').firstChild.textContent.trim())));
document.getElementById('back').addEventListener('click',()=>{document.getElementById('story-view').hidden=true;document.getElementById('home-view').hidden=false;});

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
