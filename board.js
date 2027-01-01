{
// Small sample board. R holds each square's color. The answer is worked out from the rules, and there is exactly one.
const R='0000100001322113221433444',N=5,COLORS=['pink','yellow','blue','green','purple'];
const $=i=>document.getElementById(i),B=$('board'),S=$('say'),PB=[...document.querySelectorAll('#pets button')];
const row=k=>k/N|0,col=k=>k%N;
const why=(a,b)=>R[a]===R[b]?'color':row(a)===row(b)?'row':col(a)===col(b)?'column':Math.abs(row(a)-row(b))<2&&Math.abs(col(a)-col(b))<2?'touch':'';
const solve=(r=0,got=[])=>{if(r===N)return got;for(let c=0;c<N;c++){const k=r*N+c;if(got.every(g=>!why(g,k))){const s=solve(r+1,[...got,k]);if(s)return s}}return null};
const ANSWER=new Set(solve());
let crossed=new Set(),found=new Set(),pet=PB[0].dataset,last=-1,at=0,note=null,miss=-1;
const src=()=>`img/pet-${pet.n.toLowerCase()}.webp`;
B.innerHTML=[...R].map((t,k)=>`<button type="button" data-k="${k}" style="--t:${t}"></button>`).join('');
const cells=[...B.children];
// one thing about the app for every pet found
const NEWS=[
  n=>[`You found ${n}!`,'In the app, you can design a pet of your own in any color you like. Yes, even pink.'],
  n=>[`There is ${n} again!`,'Have a pet at home? Add a photo in the app to find its cartoon look-alike.'],
  n=>['Three found!','In the app, you give your pet a name, and it lives in the rooms you furnish.'],
  n=>['Just one to go!',"Toys and treats hide on the app's boards too. Collect them to furnish your pet's rooms."],
  n=>['You found all five!',`${n} is impressed. In the app, the boards get bigger as you go.`]];
const WRONG={color:n=>`${n} is already in this color.`,row:n=>`${n} is already in this row.`,column:n=>`${n} is already in this column.`,touch:n=>`This square touches one where you found ${n}.`};
function draw(k){
  const e=cells[k],f=found.has(k),x=crossed.has(k);
  e.innerHTML=f?`<img class="pet" src="${src()}" alt="">`:x?'<img class="x" src="img/cross.webp" alt="">':'';
  e.classList.toggle('found',f);
  e.setAttribute('aria-label',`Row ${row(k)+1}, column ${col(k)+1}, ${COLORS[R[k]]}: ${f?pet.n:x?'crossed out':'empty'}`);
}
function say(){
  const [t,m]=note?note(pet.n):[`${pet.n} the ${pet.k} is hiding`,'Tap once to cross a square out. Tap twice to find your pet.'];
  S.innerHTML=`<div class="line"><img src="${src()}" alt=""><p><b>${t}</b>${m}</p></div><div class="got"></div>`;tray();S.classList.remove('new');void S.offsetWidth;S.classList.add('new');
  $('count').textContent=`${found.size} of ${N} found`;$('again').textContent=found.size===N?'Play again':'Start over';
}
// what came home so far, with the way to the kitchen
function tray(){
  const K=ROOM.kitchen,G=S.querySelector('.got'),n=found.size;
  G.innerHTML=n?K.ORDER.slice(0,n).map(k=>`<img src="img/gift-${k}.webp" alt="${K.NAMES[k]}">`).join('')+`<a href="#kitchen">${K.left()>1?'Place them':K.left()?'Place it':'See the kitchen'}</a>`:`<span>Each find brings home something for the kitchen.</span>`;
}
function tryPet(k){
  if(ANSWER.has(k)){crossed.delete(k);found.add(k);draw(k);ROOM.kitchen.give(found.size-1);note=NEWS[found.size-1];return say()}
  // never place a wrong pet: cross the square out and say why
  const g=[...found].find(f=>why(f,k)),w=g===undefined?'':why(g,k);
  crossed.add(k);draw(k);cells[k].classList.remove('no');void cells[k].offsetWidth;cells[k].classList.add('no');
  note=n=>['Not this one',(w?WRONG[w](n):`${n} is not hiding here.`)+' We crossed it out for you.'];say();
}
B.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,t=Date.now();if(found.has(k)||(k===miss&&t-at<450))return;
  if(last===k&&t-at<450){last=-1;at=t;miss=k;return tryPet(k)}
  last=k;at=t;miss=-1;crossed.has(k)?crossed.delete(k):crossed.add(k);draw(k);
};
function pick(b){pet=b.dataset;PB.forEach(x=>x.setAttribute('aria-pressed',x===b));cells.forEach((_,k)=>draw(k));ROOM.kitchen.pet(pet.n);say()}
PB.forEach(b=>b.onclick=()=>pick(b));
$('again').onclick=()=>{crossed.clear();found.clear();note=null;last=-1;ROOM.kitchen.reset();cells.forEach((_,k)=>draw(k));say()};
// inside the page, so the address does not change
S.addEventListener('click',e=>{if(e.target.closest('a')){e.preventDefault();document.getElementById('kitchen').scrollIntoView({behavior:ROOM.still?'auto':'smooth'})}});
ROOM.kitchen.onplace=tray;
pick(PB[0]);
}
