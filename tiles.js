{
// Quiet picture on the home page: soft game tiles that spell a K, its arms matching the logo. One tile changes color now and then.
const K=['........','.vv..kk.','.vv.kk..','.vvkk...','.vvkk...','.vv.kk..','.vv..gg.','........'],P=['#cfe6ec','#f7e6b8','#d5eadb','#f3d3dc','#f8d3c2','#ffffff'];
const T=document.getElementById('tiles'),S={k:['#0f6070','#1b7282','#2a8494'],v:['#a5ccd5','#b3d5dc','#98c4ce'],g:['#e2af2c','#e8bb48']};
const cells=[...K.join('')].map((k,i)=>{const e=document.createElement('i');e.style.setProperty('--c',S[k]?S[k][(i*7+(i>>3))%S[k].length]:P[(i%8*5+(i>>3)*2+(i>>4))%6]);T.append(e);return[e,k]});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(document.hidden)return;const[e,k]=cells[Math.random()*64|0];const s=S[k]||P;e.style.setProperty('--c',s[Math.random()*s.length|0])},1400);
}
