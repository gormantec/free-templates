
document.getElementById('book-form').addEventListener('submit',e=>{
 e.preventDefault();
 document.getElementById('book-done').hidden=false;
 e.target.reset();
});
