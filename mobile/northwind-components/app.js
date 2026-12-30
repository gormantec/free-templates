
document.querySelectorAll('#filters .chip').forEach(chip=>{
 chip.addEventListener('click',()=>{
  document.querySelectorAll('#filters .chip').forEach(c=>c.setAttribute('aria-pressed','false'));
  chip.setAttribute('aria-pressed','true');
  const cat=chip.dataset.cat;
  document.querySelectorAll('.comp').forEach(card=>{card.hidden=!(cat==='all'||card.dataset.cat===cat);});
 });
});

if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
