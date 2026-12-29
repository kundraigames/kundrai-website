{
const f=document.getElementById('contact'),o=document.getElementById('sent'),b=f.querySelector('button'),mail=f.dataset.mail;
const say=(t,bad)=>{o.hidden=false;o.className=bad?'err':'';o.textContent=t};
f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!f.elements.access_key.value)return say(`The form is not connected yet, so nothing was sent. Please write to ${mail}.`,true);
  b.disabled=true;b.textContent='Sending';o.hidden=true;
  try{
    const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||d.success===false)throw 0;
    f.reset();say('Thank you. Your message was sent, and we will reply by email.');
  }catch(x){say(`Sorry, your message was not sent. Please try again, or write to ${mail}.`,true)}
  b.disabled=false;b.textContent='Send message';
});
}
