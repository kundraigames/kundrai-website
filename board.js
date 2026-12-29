{
// Small sample board. Colors are the puzzle's regions; it has exactly one answer.
const R='0000100001322113221433444',C=['#f3bccb','#f7e0a0','#a9d8e6','#b9dfc4','#f6b79c'],N=5;
const names=['pink','yellow','blue','green','orange'];
const B=document.getElementById('board'),S=document.getElementById('say');
let v=Array(25).fill(0); // 0 empty, 1 cross, 2 pet
const clash=(a,b)=>{const r=a/N|0,c=a%N,q=b/N|0,d=b%N;return r===q||c===d||R[a]===R[b]||(Math.abs(r-q)<2&&Math.abs(c-d)<2)};
B.innerHTML=[...R].map((k,i)=>`<button type="button" data-i="${i}" style="--c:${C[k]}"></button>`).join('');
const cells=[...B.children];
function draw(){
  const on=v.flatMap((x,i)=>x===2?[i]:[]),bad=new Set(on.filter(a=>on.some(b=>a!==b&&clash(a,b))));
  cells.forEach((e,i)=>{e.innerHTML=v[i]===2?'<img src="img/cat-face.webp" alt="">':v[i]?'×':'';e.classList.toggle('bad',bad.has(i));
    e.setAttribute('aria-label',`Row ${(i/N|0)+1}, column ${i%N+1}, ${names[R[i]]}: ${['empty','crossed out','cat'][v[i]]}${bad.has(i)?', breaks a rule':''}`)});
  S.textContent=bad.size?'Two cats clash. Check the rules.':on.length===N?'Solved! You found all five.':on.length?`${on.length} of 5 found`:'Tap once for a cross, twice for a cat.';
}
B.onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;v[i]=(v[i]+1)%3;draw()}};
document.getElementById('again').onclick=()=>{v.fill(0);draw()};
draw();
}
