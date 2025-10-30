(function(){
  const toggle=document.getElementById('theme-toggle');
  const saved=localStorage.getItem('theme');
  if(saved){document.body.setAttribute('data-theme',saved);toggle.textContent=saved==='dark'?'Light':'Dark'}
  toggle.addEventListener('click',function(){
    const current=document.body.getAttribute('data-theme')||'light';
    const next=current==='dark'?'light':'dark';
    document.body.setAttribute('data-theme',next);
    localStorage.setItem('theme',next);
    toggle.textContent=next==='dark'?'Light':'Dark';
  });
  const form=document.getElementById('contact-form');
  const nameEl=document.getElementById('name');
  const emailEl=document.getElementById('email');
  const messageEl=document.getElementById('message');
  const errName=document.getElementById('error-name');
  const errEmail=document.getElementById('error-email');
  const errMessage=document.getElementById('error-message');
  const success=document.getElementById('form-success');
  function validateEmail(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    let valid=true;
    errName.textContent='';errEmail.textContent='';errMessage.textContent='';success.textContent='';
    const name=nameEl.value.trim();
    const email=emailEl.value.trim();
    const message=messageEl.value.trim();
    if(!name){errName.textContent='Please enter your name.';valid=false}
    if(!email||!validateEmail(email)){errEmail.textContent='Please enter a valid email address.';valid=false}
    if(!message||message.length<10){errMessage.textContent='Please enter a message (10+ characters).';valid=false}
    if(!valid){return}
    success.textContent='Message sent. Thank you!';
    form.reset();
  });
})();