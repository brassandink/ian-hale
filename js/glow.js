// Keep feedback separate from the scene, which may disappear on the same tap.
document.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!e.target.closest('button:enabled,[role=button],a[href]'))return;
 const light=document.createElement('span');
 light.setAttribute('aria-hidden','true');
 Object.assign(light.style,{
   position:'fixed',pointerEvents:'none',zIndex:9999,borderRadius:'50%',
   width:'86px',height:'86px',left:e.clientX-43+'px',top:e.clientY-43+'px',
   background:'radial-gradient(circle,#fff9ddec 0%,#ffdf9390 12%,#ffc14c44 35%,#f6c3651a 53%,transparent 70%),radial-gradient(circle,transparent 45%,#ffdd895c 47%,transparent 50%)'
 });
 (e.target.closest('dialog[open]')||document.body).append(light);
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const anim=light.animate(calm?[{opacity:.55},{opacity:0}]:[
  {opacity:.75,transform:'scale(.24)'},{opacity:.95,transform:'scale(.63)',offset:.25},
  {opacity:0,transform:'scale(1.13)'}],{duration:calm?145:420,easing:'ease-out'});
 anim.onfinish=anim.oncancel=()=>light.remove();
},true);
