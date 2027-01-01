// Hide & Paw icon: the window is empty, the puppy rises, the paws land on the rim, and the finished icon takes over. Plays once in view; tap to see it again.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.appicon').forEach(b=>{
  const top=b.firstElementChild,L=['head','front','paws'].map(n=>{const i=new Image();i.alt='';i.className='l-'+n;i.src=`img/app-${n}.webp`;return i});
  let ready=false,seen=false;
  const play=()=>{if(!ready)return;b.classList.remove('go');void b.offsetWidth;b.classList.add('go')};
  // until the layers are loaded the finished icon stays, so nothing can look broken
  Promise.all(L.map(i=>i.decode())).then(()=>{L.forEach(i=>b.insertBefore(i,top));ready=true;if(seen)play()}).catch(()=>{});
  new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){seen=true;o.disconnect();play()}},{threshold:.6}).observe(b);
  b.addEventListener('click',play);
});
