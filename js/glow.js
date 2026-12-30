// Start on activation so the finger has lifted. Mount above the resulting scene.
document.addEventListener('click',event=>{
 const target=event.target.closest('button:enabled,[role=button],a[href]');
 if(!target)return;
 const box=target.getBoundingClientRect();
 const x=event.detail?event.clientX:box.left+box.width/2;
 const y=event.detail?event.clientY:box.top+box.height/2;
 requestAnimationFrame(()=>{
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const glow=document.createElement('span');
  glow.className='tap-glow';
  glow.setAttribute('aria-hidden','true');
  Object.assign(glow.style,{
   position:'fixed',inset:'0',pointerEvents:'none',overflow:'hidden',zIndex:2147483647
  });
  const halo=document.createElement('span');
  Object.assign(halo.style,{
   position:'absolute',width:'124px',height:'124px',left:x-62+'px',top:y-62+'px',
   background:'radial-gradient(circle,#fffbe8 0%,#ffdf89ce 7%,#ffbd4490 17%,#faba3c33 39%,transparent 69%),radial-gradient(circle,transparent 42%,#ffdb78b0 44%,#ffce5d33 46%,transparent 50%)'
  });
  glow.append(halo);
  (document.querySelector('dialog[open]')||document.body).append(glow);
  const anim=halo.animate(calm?[{opacity:.75},{opacity:0}]:[
   {opacity:.92,transform:'scale(.36)'},{opacity:1,transform:'scale(.75)',offset:.26},
   {opacity:.68,transform:'scale(.92)',offset:.52},{opacity:0,transform:'scale(1.12)'}
  ],{duration:calm?240:620,easing:'ease-out'});
  anim.onfinish=anim.oncancel=()=>glow.remove();
 });
},true);
