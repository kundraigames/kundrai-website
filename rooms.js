// Rooms: an empty picture with one cut-out per item laid over it. Positions are percentages of the picture.
const ROOM={
  thing(box,key,s,delay=0){const i=new Image();i.className='thing';i.alt='';i.src=`img/${key}-${s[0]}.webp`;i.dataset.k=s[0];i.style.cssText=`left:${s[1]}%;top:${s[2]}%;width:${s[3]}%;height:${s[4]}%;animation-delay:${delay}ms`;return i},
  still:matchMedia('(prefers-reduced-motion:reduce)').matches
};
// the kitchen of the sample board: every find brings one thing, and the visitor puts it in its place
ROOM.kitchen=(()=>{
  const box=document.querySelector('[data-room=kitchen].room'),T=document.getElementById('ktext');if(!box)return null;
  const spots=Object.fromEntries(JSON.parse(box.dataset.spots).map(s=>[s[0],s])),NAMES={0:'food bowl',5:'treat jar',7:'plate of pet cookies',4:'food scoop',2:'bone'},ORDER=[0,5,7,4,2];
  const body=new Image();body.className='body';box.append(body);
  let pet='',placed=0,given=0,last='';
  const things=()=>[...box.querySelectorAll('.thing')];
  function text(){
    const wait=given-placed;
    T.textContent=placed===5?`The kitchen feels like home, and ${pet} agrees. In the app, each room has eight things to collect.`
      :wait>1?`${wait} things are ready. Tap a green dot to put each one in its place.`
      :wait?`The ${last} is ready. Tap the green dot to put it in its place.`
      :given?`${placed} of 5 in place. Find ${pet} again on the board for the next one.`
      :`It is a little bare. Find ${pet} on the board, and the first thing comes home.`;
  }
  return{
    ORDER,NAMES,left:()=>given-placed,onplace:null,
    pet(n){pet=n;body.src=`img/body-${n.toLowerCase()}.webp`;body.alt=`${n} sitting on the kitchen rug`;text()},
    give(n){ // the n-th find, counted from 0
      const k=ORDER[n],s=spots[k],d=document.createElement('button');given++;last=NAMES[k];
      d.type='button';d.className='dot';d.style.cssText=`left:${s[1]+s[3]/2}%;top:${s[2]+s[4]/2}%`;d.setAttribute('aria-label',`Put the ${NAMES[k]} in its place`);
      d.onclick=()=>{d.remove();body.before(ROOM.thing(box,'kitchen',s));placed++;if(given>placed)last=NAMES[ORDER.find((o,i)=>i<given&&!things().some(t=>+t.dataset.k===o))];text();this.onplace?.();(box.querySelector('.dot')||T).focus?.({preventScroll:true})};
      box.append(d);text()},
    reset(){box.querySelectorAll('.dot,.thing').forEach(e=>e.remove());placed=given=0;text()}
  };
})();
// the gallery: a bare room fills up, one thing after another
{
  const box=document.getElementById('show'),F=document.getElementById('flip'),tabs=[...document.querySelectorAll('#rtabs button')];
  if(box){
    let cur=tabs[0].dataset,full=false,seen=false;const pic=new Image(1755,1000);box.append(pic);
    const label=()=>{F.textContent=full?'Empty the room':'Furnish it';pic.alt=`The ${cur.name} room, ${full?'furnished with eight pet things':'still bare'}`};
    const clear=()=>{box.querySelectorAll('.thing').forEach(e=>e.remove());full=false;label()};
    const fill=()=>{clear();full=true;JSON.parse(cur.spots).forEach((s,n)=>box.append(ROOM.thing(box,cur.room,s,ROOM.still?0:250+n*170)));label()};
    const open=b=>{cur=b.dataset;tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));clear();pic.src=`img/room-${cur.room}.jpg`;document.getElementById('rnote').textContent=cur.note;if(seen)pic.decode().catch(()=>0).then(()=>{if(cur===b.dataset&&!full)fill()})};
    tabs.forEach(b=>b.onclick=()=>open(b));F.onclick=()=>full?clear():fill();
    label();tabs[0].setAttribute('aria-pressed','true');document.getElementById('rnote').textContent=cur.note;
    // load the pictures shortly before they are needed, and furnish the room once it is in view
    new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();pic.src=`img/room-${cur.room}.jpg`}},{rootMargin:'900px'}).observe(box);
    new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();seen=true;if(!full)fill()}},{threshold:.45}).observe(box);
  }
}
