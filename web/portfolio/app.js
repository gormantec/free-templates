
document.getElementById('contact-form').addEventListener('submit',e=>{
 e.preventDefault();
 document.getElementById('contact-done').hidden=false;
 e.target.reset();
});
