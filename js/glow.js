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
  const stars=calm?[[0,0,12,0]]:[[0,0,17,0],[10,-9,8,24],[-9,6,5,42]];
  for(const [dx,dy,size,delay] of stars){
   const star=document.createElement('span');
   Object.assign(star.style,{
    position:'absolute',width:size+'px',height:size+'px',
    left:x+dx-size/2+'px',top:y+dy-size/2+'px',
    filter:'drop-shadow(0 0 1.5px #e2be7980)'
   });
   star.innerHTML='<svg width="100%" height="100%" viewBox="0 0 20 20" style="display:block"><path fill="#fff5dd" d="M10 0Q10.7 8.1 11.9 8.6Q13 9.5 20 10Q10.9 10.6 10.8 12.6L10 20Q9.4 11.4 8.1 11.1Q7 10.5 0 10Q8 9.4 8.7 8.5Q9.5 7.4 10 0Z"/></svg>';
   glow.append(star);
   const peak=dx===0 ? .45 : .32;
   star.animate(calm?[{opacity:peak},{opacity:0}]:[
    {opacity:0,transform:'scale(.38)'},{opacity:peak,transform:'scale(1)',offset:.24},
    {opacity:peak*.9,transform:'scale(.88)',offset:.48},{opacity:0,transform:'scale(.16)'}
   ],{delay,duration:calm?130:358,fill:'both'});
  }
  (document.querySelector('dialog[open]')||document.body).append(glow);
  setTimeout(()=>glow.remove(),calm?150:420);
 });
},true);
