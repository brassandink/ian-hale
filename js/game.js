const landingPreview=new URLSearchParams(location.search).get('preview')==='landing';

const artUrls={"office": "assets/images/office.webp", "wake": "assets/images/wake.webp", "lane": "assets/images/lane.webp", "photo": "assets/images/photo.webp", "case": "assets/images/case.webp"};
const $=s=>document.querySelector(s), app=$('#app'),modal=$('#modal'),key='hale06.v1',D={};
let g,home=true,zoom=1,marks=false,back=false,tab=0,typing,skip,muted=false,fast=false,canSave=true,ctx;
const wakePreview=new URLSearchParams(location.search).get('preview')==='wake'
const wakeLayer=document.getElementById('wake-scene')
const wakeImage=wakeLayer.querySelector('img')
let showingWake=false, wakeClosing=false
const galleryKey='hale.gallery.wake'
let wakeUnlocked=false
if(!wakePreview&&!landingPreview){
 try{wakeUnlocked=localStorage.getItem(galleryKey)==='1'}catch{}
 // Saves made before the gallery existed.
 if(g?.at>100||g?.seen?.wakeArt)wakeUnlocked=true
 if(wakeUnlocked)try{localStorage.setItem(galleryKey,'1')}catch{}
}
function showArt(){
 if(!wakeUnlocked)return
 popup('특별 삽화','<figure class="art-view"><img src="'+artUrls.wake+'" alt="추리소설을 들어 올리는 이안"><figcaption>프롤로그　·　첫 출근</figcaption></figure>'+btn('메뉴로','settings()'))
}
function registerArt(){
 if(wakeUnlocked)return
 wakeUnlocked=true
 if(!wakePreview&&!landingPreview){
  g.seen.wakeArt=true
  store()
  try{localStorage.setItem(galleryKey,'1')}catch{}
 }
 // Reserve space before the fade starts, so the artwork never jumps.
 wakeLayer.dataset.notice='yes'
 fitWake()
 const header=app.querySelector('header')
 const fade=wakeLayer.getAnimations?.().find(a=>a.transitionProperty==='opacity')
 const queueNotice=()=>setTimeout(()=>{
  if(showingWake&&header.isConnected)showUnlockNotice(header)
 },250)
 if(fade)fade.finished.then(queueNotice,()=>{})
 else queueNotice()
}
function showUnlockNotice(header){
 const notice=document.createElement('aside')
 notice.className='art-notice'
 notice.setAttribute('role','status')
 notice.innerHTML='<strong>✦　특별 삽화가 등록되었습니다.</strong><br>메뉴에서 다시 볼 수 있습니다.'
 header.append(notice)
 setTimeout(()=>notice.remove(),3500)
}
function hideArt(){
 if(!showingWake||wakeClosing)return
 g.wakeClosed=true
 showingWake=false
 wakeClosing=true
 wakeLayer.classList.remove('visible')
 wakeLayer.setAttribute('aria-hidden','true')
 store()
 const box=app.querySelector('.talk')
 box.inert=true
 const finish=()=>{
   wakeClosing=false
   box.inert=false
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish()
 else setTimeout(finish,440)
}
wakeImage.addEventListener('click',hideArt)
function fitWake(){
 if(!showingWake)return
 const top=app.querySelector('header').getBoundingClientRect().bottom+(wakeLayer.dataset.notice==='yes'?68:0)
 const bottom=app.querySelector('.box').getBoundingClientRect().top
 wakeLayer.style.setProperty('--wake-y',(top+bottom)/2+'px')
 wakeLayer.style.setProperty('--wake-h',Math.max(0,bottom-top)+'px')
}
function updateWake(n){
 showingWake=n===100&&!g.wakeClosed
 if(!showingWake){wakeLayer.classList.remove('visible');delete wakeLayer.dataset.notice}
 if((n===87||n===91||n===99||showingWake)&&!wakeImage.hasAttribute('src'))wakeImage.src=artUrls.wake
 wakeLayer.setAttribute('aria-hidden',String(!showingWake))
}
function revealWake(){
 if(!showingWake)return
 fitWake()
 if(wakeImage.naturalWidth){wakeLayer.classList.add('visible');registerArt()}
}
wakeImage.addEventListener('load',revealWake)
window.addEventListener('resize',fitWake)
document.fonts.ready.then(fitWake)
function esc(t){return String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function fresh(){return {at:0,log:[],seen:{},fav:{},note:'',piles:[0,0,0],sel:0,history:{}}}
function store(){if(landingPreview||wakePreview)return;try{localStorage.setItem(key,JSON.stringify({g,fast,muted}));canSave=true;return true}catch{canSave=false;return false}}
function editMemo(value){
 g.note=value
 memoStatus(store()?'✓ 저장됨':'저장 실패 · 메모를 따로 복사해 주세요.')
}
try{let a=JSON.parse(localStorage.getItem(key));if(a){({g,fast,muted}=a)}}catch{canSave=false}
function fx(long=false){if(muted)return;try{ctx??=new AudioContext();if(ctx.state=='suspended')ctx.resume();let n=ctx.createBuffer(1,ctx.sampleRate*(long?.32:.11),ctx.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.115*(1-i/a.length)**2;let node=ctx.createBufferSource(),f=ctx.createBiquadFilter();f.frequency.value=long?900:1700;node.buffer=n;node.connect(f).connect(ctx.destination);node.start()}catch{}}
function txt(ids){return ids.split(' ').map(i=>lines[i].replace(/^\*\*([①-④] )?(이안|조수)\*\*　/,'').replaceAll('**','')).join('\n')}
function add(id,ids,to,label,face,choices){D[id]={text:txt(ids),to,label,face,choices}}
function seq(route,to){route.forEach(([id,ids,label,face],i)=>add(id,ids,route[i+1]?.[0]??to,label,face))}
function opt(id,ids,arr,face){add(id,ids,0,'',face,arr)}
seq([[55,'55'],[59,'59 61'],[65,'65','건물 안으로 들어간다'],[71,'71 73'],[77,'77','사무소에 들어간다'],[87,'87'],[91,'91 93'],[99,'99'],[100,'99'],[103,'103 105','','이안 헤일']],111)
opt(111,'111',[['좋은 아침입니다.',115],['혹시 제가 너무 일찍 왔나요?',118],['조금 더 주무셔도 되는데요.',122]])
function replies(pairs,to,label){for(let ids of pairs)add(+ids.split(' ')[0],ids,to,label,'이안 헤일')}
replies(['115 116','118 119 120','122 123 124'],128)
seq([[128,'128'],[132,'132 136'],[140,'140 144'],[148,'148'],[154,'154 156']],160)
opt(160,'160 162',[['…저 밑에요?',166],['제가 도와드릴게요.',170],['생각보다 일거리가 많네요.',173]],'이안 헤일')
replies(['166 167 168','170 171','173 174 175'],179)
add(179,'179',181,'서류를 정리한다')
seq([[191,'191 193'],[197,'197 198 199','책상을 살펴본다']],203)
seq([[211,'211','수첩을 펼친다'],[217,'217','메모 탭을 선택한다'],[223,'223'],[227,'227 228 229'],[231,'231','수첩을 닫는다']],203)
add(237,'237',243,'포장지를 벗긴다')
opt(243,'243 245',[['감사합니다. 잘 보관할게요.',249],['이것까지 미리 준비해 두셨어요?',251],['그런데 왜 열쇠가 머그잔 안에…?',253]],'이안 헤일')
replies(['249','251','253 254 255'],203,'열쇠를 챙긴다')
add(261,'261 263 264 265',203,'만년필을 돌려준다','이안 헤일')
add(271,'271 273 275',203,'조사를 마친다','이안 헤일')
add(293,'293 295',299,'“시계는 아직도 멈춰 있네요.”')
opt(299,'299 300 301',[['그러고 보니 궁금한 게 하나 있는데요.',307],['수리할 게 많으시네요.',335]],'이안 헤일')
seq([[307,'307','','조수'],[311,'311 313 315'],[319,'319','','조수 · 면접 당일'],[321,'321'],[323,'323','','조수 · 면접 당일'],[327,'327 329 331','조사를 마친다']],287)
replies(['335 336 337'],287,'조사를 마친다')
opt(343,'343 345',[['그런데 주무시고 계셨잖아요.',349],['범인은 알아내셨어요?',351]],'이안 헤일')
replies(['349','351 352 353'],287,'조사를 마친다')
add(359,'359 361',365,'','이안 헤일')
add(365,'365 367',287,'조사를 마친다','이안 헤일')
add(377,'377',379);add(379,'379 381 383',287,'조사를 마친다','이안 헤일')
add(391,'391 393',397)
opt(397,'397',[['주로 어떤 사건을 맡으시나요?',401],['제가 잘할 수 있을지 모르겠네요.',404],['오늘부터 바로 일을 시작하나요?',408],['지금은 없습니다.',415]],'이안 헤일')
replies(['401 402','404 405 406','408 409'],415)
seq([[415,'415 417 419'],[423,'423 425 427','봉투를 받는다']],442)
add(444,'444',452,'사진을 살펴본다')
seq([[466,'466 468 470'],[474,'474'],[476,'476 478','','이안 헤일'],[482,'482 484','사진을 조사한다']],486)
opt(498,'484',[498,499,500,501].map((v,i)=>[lines[v].slice(5,-3),[503,507,509,511][i]]),'이안 헤일')
replies(['503 504 505','507','509','511 512 513'],517)
add(517,'517 519',522,'첫 조사 마치기','이안 헤일')
function btn(t,act,c=''){return '<button class="'+c+'" onclick="'+act+'">'+t+'</button>'}
function jump(t,n,c=''){return btn(t,'go('+n+')',c)}
function shell(t){return '<section class=center>'+t+'</section>'}
// Undo only consecutive dialogue screens, never completed interactions.
function previousLine(){
 if(wakeClosing)return
 if(g.at===100&&g.wakeClosed){g.wakeClosed=false;store();render();return}
 g.wakeClosed=false
 const step=g.trail?.pop()
 if(!step)return
 g.log.splice(-step.count,step.count)
 g.log.unshift(...step.trimmed)
 g.at=step.at
 if(g.at===217)g.tutorialTab=1
 store()
 render()
 if(skip)skip()
}
function go(n){
 if(wakeClosing)return
 if(g.at===100&&n===103&&showingWake){hideArt();return}
 if(n===100)g.wakeClosed=false
 if(wakePreview&&n===91){wakeUnlocked=false;skip=null;g=fresh();g.at=91;render();return}
 if(landingPreview&&n===87){location.href="./?v=35";return}
 if(skip){skip();return}
 let prev=g.at;
 if(n===217)g.tutorialTab=1
 if(n===223)g.tutorialTab=4
 if(prev===231){g.seen.book=true;g.lastTab=g.tutorialTab??4;delete g.tutorialTab}
 if([249,251,253].includes(prev))g.seen.key=true;
 if([261,271,365,327,335,349,351].includes(prev))g.seen[prev]=true;
 if(prev===379)g.seen[377]=true;if(prev===365)g.seen.sofa=true;
 if(n===359&&g.seen.sofa)n=360;if(n===237&&g.seen.key)n=238;if(n===211&&g.seen.book){notebook();return}
 if(prev===486&&n===498)g.seen.child=true;
 if(n===466)back=false;
 if(n===474)g.seen.client=true;
 if(n===452||n===486)g.find='';
 const before=g.log.length
 if(D[prev]?.choices)g.log.push('조수  ·  '+D[prev].choices.find(v=>v[1]===n)?.[0]);
 if(D[n]&&n!==100)g.log.push(D[n].text)
 const count=g.log.length-before
 const trimmed=g.log.splice(0,Math.max(0,g.log.length-120))
 if(D[prev]&&D[n]&&n<442&&n>prev){
  g.trail??=[]
  g.trail.push({at:prev,count,trimmed})
 }else g.trail=[]
 g.at=n;marks=false;back=false;zoom=1;store();render();if([181,203,217,442,452,486,522].includes(n))fx(true)
}
D[238]={text:'포장지를 벗긴 흰 머그잔이다. 안에 들어 있던 사무소 열쇠는 잘 챙겨 두었다.',to:203,label:'조사를 마친다'};D[360]={text:txt('359 361'),face:'이안 헤일',to:287,label:'조사를 마친다'}
function start(){modal.close();home=false;g=fresh();store();render()}
function submitApp(ev){ev.preventDefault();let f=new FormData(ev.target);if(!f.get('first').trim()||!f.get('last').trim()){ev.target.querySelector('small').textContent='성과 이름을 입력해 주세요.';return}
delete g.draft;g.first=f.get('first').trim();g.last=f.get('last').trim();g.gender=f.get('gender');fx();sendMailScene(()=>go(26))}
function returnHome(){
 if(g.at===0){
  const form=app.querySelector('form.mail')
  if(form)g.draft=Object.fromEntries(new FormData(form))
 }
 if(store())showHome()
 else popup('저장할 수 없습니다','<p>지금은 홈에서 이어할 수 있지만 새로고침하면 진행 상황을 잃을 수 있어요.</p>'+btn('그래도 홈으로','showHome()'))
}
function showHome(){
 modal.close()
 home=true
 render()
 app.scrollTop=0
}
const homeButton='<button type="button" class="to-home" aria-label="홈으로" title="홈으로" onclick="returnHome()"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button>'
function title(){app.innerHTML='<section class="title"><div class=crest>H</div><div class="rule en">LONDON · 2027</div><h1>헤일 탐정 사무소</h1><div class=en style="margin:8px 0 37px">HALE DETECTIVE AGENCY</div>'+(g?btn('이어하기','home=false;render()'):'')+btn('새 이야기',g?'restart()':'start()')+btn('환경 설정','settings()')+'<small>첫 출근　·　체험판  0.35</small>'+(canSave?'':'<small>현재 환경에서는 진행 기록을 저장할 수 없어요.</small>')+'</section>'}
function goal(n){return n<26?'채용 지원서':n<55?'받은 편지함':n<87?'2월 8일 월요일 · 런던':n<181?'오전 9시 50분 · 첫 출근':n<203?'책상 위의 서류 정리':n<287?'수첩과 머그잔 확인':n<391?'사무소 둘러보기':n<442?'첫 번째 업무':n<486?'의뢰 내용 확인':n<522?'가족사진 조사':'첫 조사 완료'}
function lineNav(n,hasControls){
 const prev=g.trail?.length?btn('◂　이전','event.stopPropagation();previousLine()','prev'):''
 const next=hasControls?'':'<button class="next">다음　▾</button>'
 return prev||next?'<div class="line-nav">'+prev+next+'</div>':''
}
function render(showFiled=false){
 if(!home && g.at===181 && g.piles.every(Boolean) && !showFiled){go(191);return}
 drag=null;
 clearInterval(typing);skip=null;let n=home?-1:g.at;
 updateWake(n)
 $('#art').className=n===423?'artcase':'';let art=n>=55&&n<=77?'lane':n===423?'case':'office';
 $('#art').style.backgroundImage='url('+artUrls[art]+')';
 app.className=home?'home':n<55||[181,203,287,442,452,486,522].includes(n)?'inspect':'';
 if(home){title();return}
 if(n===442){
  app.innerHTML=shell('<section class="panel break-card"><div class="en rule">PROLOGUE</div><p>첫 출근　·　프롤로그 완료</p><hr><div class="en gold">CASE 01</div><h2>사진을 찍은 사람</h2><i>The One Behind the Camera</i><nav>'+btn('홈으로','returnHome()')+jump('계속 진행하기',444,'primary')+'</nav><small>'+(canSave?'진행 상황을 저장했습니다.':'이 브라우저에서는 저장이 제한됩니다.')+'</small></section>')
  return
 }
 let hd='<header><div><span class=en>'+(n<442?'PROLOGUE':'CASE 01')+'</span><br>'+goal(n)+'</div><nav>'+(g.log.length?btn('대사록','logbook()'):'')+(g.seen.book?btn('수첩','notebook()',ianNew()?'ian-dot':''):'')+btn('메뉴','settings()')+homeButton+'</nav></header>'
 if(landingPreview)hd='<header><div><span class=en>PROLOGUE</span><br>'+goal(n)+'</div><nav>'+btn('계단참','skip=null;go(71)')+'<a href="./?v=35" class="gold">게임으로</a></nav></header>'
 if(wakePreview)hd='<header><div><span class=en>PROLOGUE</span><br>첫 출근</div><nav>'+btn('다시 보기','skip=null;go(91)')+btn('메뉴','settings()')+'<a href="./?v=35" class="gold">게임으로</a></nav></header>'
 let body=''
 if(wakePreview&&n===111)body='<section class="bottom"><div class="box talk" role="button" tabindex="0" onclick="go(91)"><div id="words"></div><span class="next">다시 보기　↻</span></div></section>'
 else if(n===0)body=applicationMail()
 else if(n===26)body=resultMail(g.first,g.last)
 else if(n===181)body=piles()
 else if(n===203)body=desk()
 else if(n===287)body=office()
 else if(n===452||n===486)body=photo()
 else if(n===522)body=shell('<div class=panel><div class="rule en">SCENE　01</div><h2>첫 조사를 마쳤습니다</h2><p>다음 장면　·　기억 속의 오빠</p><p class=small>이번 체험판은 에밀리와의 면담 직전까지입니다.</p><br><nav>'+jump('사진 다시 조사하기',486)+btn('홈으로','returnHome()')+'</nav></div>')
 else{
 let d=D[n],who=d.face||(/이안\*\*/.test(lines[n])?'이안 헤일':'');
 let extra=n===71?'<img class="landing-art" src="./assets/images/landing.webp" alt="나무 계단을 올라 마주한 두 문. 왼쪽 2A에 황동 명패가 달려 있다. 오른쪽은 2B.">':n===77?'<div class=plaque><b>2A</b><br>HALE DETECTIVE AGENCY</div>':detail(n);
 const action=!d.choices&&d.label;
 const controls=d.choices?'<div class=opts>'+d.choices.map(([t,i])=>jump(t,i)).join('')+'</div>':
  n===211?'':action?jump(landingPreview?'미리보기 마치기':d.label,d.to,'story-action'):'';
 const advance=action?'onclick="if(skip)skip()"':d.choices?'':'onclick="go('+d.to+')"';
 const tutorial=[211,217,223,227,231].includes(n)
 body=(tutorial?'<section class="tutorial">'+bookPage(n===211?-1:(g.tutorialTab??(n===217?1:4)),true,n===217)+'</section>':extra?shell(extra):'')+'<section class=bottom>'+controls+
  '<div class="box '+(d.choices||action?'':'talk')+'" '+advance+'>'+
  (who?'<span class=name>'+who+'</span>':'')+'<div id=words style="white-space:pre-line"></div>'+
  lineNav(n,d.choices||action)+'</div></section>'
 }
 app.innerHTML=hd+body
 if(n===287||n===203)app.scrollTop=0
 if(n===0&&g.draft){
  for(const field of app.querySelectorAll('form.mail [name]'))field.value=g.draft[field.name]??''
 }
 revealWake();if(n<55)app.scrollTop=0;
 if(n===444) $('.bottom').classList.add('enter-case');
 let words=$('#words');if(words){let t=D[n].text.replace(/^> /,'');words.textContent=t;
 if(!fast&&n!==100&&n!==211&&n!==217&&!D[n].choices){
 const action=$('.story-action');
 if(action)action.hidden=true;
 words.textContent='';let i=0;skip=()=>{clearInterval(typing);words.textContent=t;if(action)action.hidden=false;skip=null};typing=setInterval(()=>{words.textContent=t.slice(0,++i);if(i>=t.length)skip()},25)}}
}
function piles(){

 const filed=g.piles.filter(Boolean),k=filed.length
 const paper=i=>'<i aria-hidden="true" class="sheet sheet'+i+'"></i>'
 return shell('<div class="panel sort-title"><h2>서류 정리 <span>'+k+' / 3</span></h2><p class=small>서류를 아래 서류함으로 끌어 놓으세요.</p></div>'+
 '<div class="desk sorting">'+[1,2,3].filter(i=>!filed.includes(i)).map(i=>
 '<button aria-label="서류 '+i+'" aria-pressed="'+(g.sel===i)+'" data-file="'+i+'" class="file '+(g.sel===i?'on':'')+'" onclick="pick('+i+')">'+paper(i)+'</button>').join('')+
 '<button class=tray onclick="place()" aria-label="서류함">'+filed.map((i,j)=>'<span style="--level:'+j+'">'+paper(i)+'</span>').join('')+'</button></div>'+
 '<div class=small role=status id=tip>'+(g.sel?'서류함을 눌러 넣으세요.':'서류와 서류함을 차례로 눌러도 돼요.')+'</div>')
}

function pick(i){g.sel=g.sel===i?0:i;store();render()}
function place(){
 if(!g.sel){$('#tip').textContent='먼저 서류를 골라 주세요.';return}
 let j=g.piles.indexOf(0);
 if(j<0||g.piles.includes(g.sel))return;
 g.piles[j]=g.sel;g.sel=0;fx();
 const complete=g.piles.every(Boolean)
 if(complete&&matchMedia('(prefers-reduced-motion:reduce)').matches){go(191);return}
 store();render(complete)
 const sheet=$('.tray span:last-of-type')
 if(sheet&&sheet.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)sheet.animate([{translate:'0 -26px',opacity:.4},{translate:'0 0',opacity:1}],{duration:210,easing:'ease-out'})
 if(complete){
  $('#tip').textContent='서류를 모두 정리했습니다.'
  const board=$('.sorting')
  setTimeout(()=>{if(board.isConnected)go(191)},510)
 }
}
let drag=null;
app.addEventListener('pointerdown',e=>{
 const file=e.target.closest('[data-file]');
 if(!file||drag||e.button!==0||!e.isPrimary)return;
 file.setPointerCapture(e.pointerId);
 drag={file,id:e.pointerId,x:e.clientX,y:e.clientY,tray:$('.tray')};
});
function overTray(d,e){
 const r=d.tray.getBoundingClientRect(), f=d.file.getBoundingClientRect();
 const inside=(x,y)=>x>=r.left-10&&x<=r.right+10&&y>=r.top-12&&y<=r.bottom+10;
 return inside(e.clientX,e.clientY)||inside(f.left+f.width/2,f.top+f.height/2);
}
app.addEventListener('pointermove',e=>{
 const d=drag;if(!d||e.pointerId!==d.id)return;
 let x=e.clientX-d.x,y=e.clientY-d.y;
 if(!d.moved&&Math.hypot(x,y)<5)return;
 if(!d.moved)d.file.getAnimations().forEach(a=>a.cancel());d.moved=true;
 d.file.classList.add('held');
 d.file.style.transform='translate('+x+'px,'+(y-(e.pointerType==='touch'?20:0))+'px) rotate(-4deg) scale(1.06)';
 d.tray.classList.toggle('ready',overTray(d,e));
});
function endDrag(e){
 const d=drag;if(!d||e.pointerId!==d.id)return;
 drag=null;
 if(!d.moved)return;
 const ok=e.type==='pointerup'&&overTray(d,e);
 d.file.classList.remove('held');d.file.style.transform='';d.tray.classList.remove('ready');
 // A drag may synthesize a click even when the pointer is captured.
 if(!ok){
  const copy=d.file.cloneNode(true);d.file.replaceWith(copy)
  if(copy.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)copy.animate([{transform:'translate('+(e.clientX-d.x)+'px,'+(e.clientY-d.y)+'px) rotate(-4deg)'},{transform:getComputedStyle(copy).transform}],{duration:190,easing:'ease-out'})
 }
 if(ok){g.sel=Number(d.file.dataset.file);place()}
 else if($('#tip')) $('#tip').textContent='서류함 위에서 손을 놓으세요.';
}
for(const evt of ['pointerup','pointercancel','lostpointercapture'])app.addEventListener(evt,endDrag);
// Isolate the sprites from the provided green-screen inventory.
const src=new Image()
src.onload=()=>{
 const c=document.createElement('canvas');c.width=c.height=src.width
 const ctx=c.getContext('2d');ctx.drawImage(src,0,0)
 const pixels=ctx.getImageData(0,0,c.width,c.height),a=pixels.data
 for(let i=0;i<a.length;i+=4){
  const spill=a[i+1]-Math.max(a[i],a[i+2])
  if(spill>15){a[i+3]=Math.max(0,255-spill*2.7);a[i+1]-=spill}
 }
 ctx.putImageData(pixels,0,0)
 c.toBlob(blob=>{app.style.setProperty('--atlas','url('+URL.createObjectURL(blob)+')')})
}
src.onerror=()=>document.body.classList.add('atlas-error')
src.src='assets/images/props.webp'
function sprite(i){
 return '<i aria-hidden="true" class="'+(i>=4&&i<=7?'room-icon':'desk-icon')+(i===7?' hearth':'')+'" style="--x:'+i%3*50+'%;--y:'+Math.floor(i/3)*50+'%"></i>'
}
function desk(){
 const s=g.seen,done=[s.book,s.key,s[261],s[271]],k=Number(!!s.book)+Number(!!s.key)
 const labels=g.deskLabels!==false||document.body.classList.contains('atlas-error')
 const props=['가죽 수첩','머그잔','만년필','연필'].map((name,i)=>
 '<button '+(i===2&&done[i]?'hidden':'')+' class="prop '+(done[i]?'checked':'')+'" aria-label="'+name+(done[i]?' 확인 완료':'')+'" onclick="go('+[211,237,261,271][i]+')">'+sprite(i)+(labels?'<span>'+name+'</span>':'')+'</button>').join('')
 return '<section class="workspace"><div class="brief"><div>수첩과 머그잔 확인　<b>'+k+' / 2</b></div><button aria-pressed="'+labels+'" onclick="g.deskLabels='+!labels+';store();render()">'+(labels?'표시 끄기':'조사 위치 보기')+'</button></div><div class="worktop">'+props+'</div><div class="routes">'+(k===2?jump('사무소를 둘러본다',287)+jump('이안에게 돌아간다',391):'<button disabled>책상 위 물건을 눌러 살펴보세요.</button>')+'</div></section>'
}
function office(){
 const s=g.seen,done=[s[327]||s[335],s[349]||s[351],s.sofa,s[377]]
 return '<section class="roam"><div class="drift">'+['벽시계','추리소설','가죽 소파','벽난로'].map((name,i)=>
 '<button class="'+(done[i]?'done':'')+'" aria-label="'+name+(done[i]?' 확인 완료':'')+'" onclick="go('+[293,343,359,377][i]+')">'+sprite([4,5,6,7][i])+'<span>'+name+'</span></button>').join('')+'</div><div class="routes">'+jump('내 책상으로',203)+jump('이안에게 돌아간다',391)+'</div></section>'
}
function detail(n){
 const id=({237:1,238:1,261:2,271:3,243:8,293:4,319:4,321:4,323:4,343:5,359:6,360:6,377:7})[n]
 return id===undefined?'':'<div class="detail '+(id===8?'key':'')+'">'+sprite(id)+'</div>'
}

function tutorialPage(i){
 if(i===4&&g.at===217){go(223);return}
 g.tutorialTab=i
 store()
 app.querySelector('.tutorial').innerHTML=bookPage(i,true)
}
function bookPage(i,tutorial=false,opening=false){
 const names=['증거','인물','진술','장소','메모','즐겨찾기']
 const cover='<button id="cover" onclick="go(217)"><i></i><i></i><b>H</b><small>HALE</small><strong>DETECTIVE AGENCY</strong><span>수첩을 펼친다</span></button>'
 if(i===-1)return '<div id="book">'+cover+'</div>'
 let s=g.seen,items=[
 [0,s.key,'2A 열쇠','흰 머그잔에 들어 있던 사무소 열쇠.'],[0,s.photo,'가족사진 · 1988년 여름','이 사진을 찍은 사람을 찾아 주세요.'],[1,true,'이안 헤일','헤일 탐정 사무소의 사설탐정.'],[1,s.client,'에밀리 터너','의뢰인. 사진 가운데 서 있는 아이.'],[2,s.client,'이안 헤일','의뢰인이 부모님의 유품을 정리하다 사진을 발견했다.'],[3,true,'헤일 탐정 사무소','런던 · 제본소 위층 2A'],...[0,1,2].map(j=>[0,s['f'+j],['부모님의 얼굴','아이의 얼굴','맞잡은 손'][j],lines[490+j].split('　')[1]])]

 const tabs=names.map((name,j)=>{
  const action='onclick="'+(tutorial?'tutorialPage':'notebook')+'('+j+')"'
  return '<button '+action+' class="'+(j===1&&ianNew()?'ian-dot':'')+'" aria-label="'+name+'" aria-pressed="'+(j===i)+'">'+(j===5?'★':name)+'</button>'
 }).join('')
 const cards=items.map(([cat,ok,h,t],j)=>{
  if(!ok||!(cat===i||i===5&&g.fav[j]))return ''
  const star='<button aria-label="'+h+' 즐겨찾기" aria-pressed="'+!!g.fav[j]+'" onclick="favorite('+j+','+tutorial+')" >'+(g.fav[j]?'★':'☆')+'</button>'
  return '<article><h2>'+h+star+'</h2>'+t+(j===2?'<div>'+ianEntry()+'</div>':'')+(j===1?'<img alt="가족사진" style="width:100%" src="assets/images/photo.webp">':'')+'</article>'
 }).join('')
 const memo='<textarea aria-label="개인 메모" maxlength="2500" placeholder="기록하고 싶은 내용을 남겨 보세요." oninput="editMemo(this.value)">'+esc(g.note)+'</textarea>'
 return '<div id="book"><div class="tabs" role="group" aria-label="수첩 색인">'+tabs+'</div><div id="sheet"><small>HALE · NOTES</small><h1>'+names[i]+'</h1><div id="entries">'+(i===4?memo:cards||'아직 기록이 없습니다.')+'</div>'+(i===4?'<div id="memo-status" role="status">'+(canSave?'':'저장할 수 없습니다.')+'</div>':'')+'<div id="page">— 0'+(i+1)+' —</div></div>'+(opening?cover.replace('onclick="go(217)"','class="opening" inert onanimationend="this.remove()"'):'')+'</div>'
}
function view(front,hot=false){
let h=hot?[[0,30,13,22],[0,72,27,22],[1,50,56,22],[2,38,84,17],[2,63,84,17]].map(([i,x,y,w])=>'<button aria-label="'+['부모님의 얼굴','아이의 얼굴','맞잡은 손'][i]+'" class=spot style="left:'+(x-w/2)+'%;top:'+(y-w*.75)+'%;width:'+w+'%;height:'+w*1.5+'%" onclick="find('+i+')"></button>').join(''):''
return '<div class="viewer '+(marks?'marked':'')+'">'+(front?'<div class=photo style="width:'+zoom*100+'%;cursor:'+(zoom>1?'grab':'default')+'">'+h+'</div>':'<div class="photo back">이 사진을 찍은 사람을 찾아 주세요.</div>')+'</div>'}
function find(i){g.seen['f'+i]=1;g.find=lines[490+i].split('　')[1];store();$('#obs').textContent=g.find;$('#discuss').hidden=!g.seen.f1}
function flip(){back=!back;zoom=1;if(back){g.seen.photo=true;store()}fx();render()}
let grab;
app.addEventListener('pointerdown',e=>{if(zoom===2&&e.target.closest('.photo')&&e.pointerType==='mouse'){let v=$('.viewer');grab=[e.clientX+v.scrollLeft,e.clientY+v.scrollTop,e.clientX,e.clientY];e.preventDefault()}})
let block=false;
document.addEventListener('pointermove',e=>{if(grab&&Math.hypot(e.clientX-grab[2],e.clientY-grab[3])>5){block=true;let v=$('.viewer');if(v)v.scrollTo(grab[0]-e.clientX,grab[1]-e.clientY)}})
document.addEventListener('pointerup',()=>{grab=null;setTimeout(()=>block=false,0)})
app.addEventListener('click',e=>{if(block&&e.target.closest('.photo')){e.stopPropagation();e.preventDefault()}},true)
function enlarge(){zoom=zoom===1?2:1;render();let v=$('.viewer');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;v.scrollTop=(v.scrollHeight-v.clientHeight)/2}
function photo(){let hot=g.at===486;return shell('<div class=panel><span class=gold>1988년 여름　·　런던</span><div id=obs>'+(back?'사진 뒷면':hot?(g.find||'사진에서 살펴볼 곳을 눌러 보세요.'):back?'사진 뒷면':lines[452])+'</div></div>'+view(!back,hot)+'<nav>'+(!back?btn(zoom===1?'확대한다':'원래 크기','enlarge()'):'')+btn(back?'앞면 보기':'뒤집는다','flip()')+(hot?btn(marks?'표시 끄기':'⌕ 조사 위치','marks=!marks;render()'):'')+'</nav><div style="margin-top:10px" id=discuss '+((hot?g.seen.f1:g.seen.photo)?'':'hidden')+'>'+jump(hot?'이안과 대화한다':'이안에게 건넨다',hot?498:466,'primary')+'</div>')}
function popup(t,b){modal.innerHTML='<div class=row><h3>'+t+'</h3>'+btn('닫기','modal.close()')+'</div>'+b;if(!modal.open)modal.showModal();modal.scrollTop=0}
function logbook(){popup('대사록',g.log.map(x=>'<p class=log-entry>'+esc(x).replaceAll('\n','<br>')+'</p>').join(''));modal.scrollTop=modal.scrollHeight}
// Only the case ending may set seen.case01Closed. Scene 01 is not the ending.
function ianNotes(s){
 const clock=!!(s[327]||s[335]),sofa=!!s.sofa
 const tasks=[['조수용 머그잔 구입',true],['사무소 열쇠 복사',true],['소파 사진 촬영',true],['수리점에 사진 전송',sofa]]
 if(clock)tasks.push(['벽시계 수리 문의',false])
 return {tasks,mask:Number(clock)+2*Number(sofa)+4*Number(!!s.case01Closed)}
}
function ianNew(){
 const mask=ianNotes(g.seen).mask
 return mask!==(g.ianChecked||0)
}
function ianEntry(){
 if(g.seen.case01Closed)return btn('개인 수첩　›','readIan()','ian-tag')
 return ianNotes(g.seen).mask?'<span class="ian-tag">개인 수첩 · 기록 해금</span><br><small>사건 종결 후 열람 가능</small>':''
}
function readIan(){
 if(!g.seen.case01Closed)return
 g.ianChecked=ianNotes(g.seen).mask
 store()
 app.querySelector('.ian-dot')?.classList.remove('ian-dot')
 popup('이안의 개인 수첩','<h4>2월 8일, 월요일</h4>'+ianNotes(g.seen).tasks.map(([t,done])=>'<div>· '+(done?'<s>'+t+'</s>':t)+'</div>').join('')+btn('인물로 돌아가기','notebook(1)'))
}
function notebook(i=g.lastTab??0){
 if(i===1&&ianNew()&&!g.seen.case01Closed){
  g.ianChecked=ianNotes(g.seen).mask
  store()
  app.querySelector('.ian-dot')?.classList.remove('ian-dot')
 }
 tab=i;g.lastTab=i;store()
 popup('가죽 수첩',bookPage(i))
}
function favorite(j,tutorial=false){
 g.fav[j]=!g.fav[j]
 if(tutorial)tutorialPage(g.tutorialTab??(g.at===217?1:4))
 else notebook(tab)
}
function restart(){popup('새 이야기','<p>이전 진행 기록과 개인 메모가 지워집니다. 처음부터 시작할까요?</p><nav>'+btn('취소','modal.close()')+btn('처음부터','start()')+'</nav>')}
let reading=14;
function setReading(value){
 reading=Math.min(20,Math.max(13,Math.round(Number(value))||14));
 document.body.style.setProperty('--reading',reading+'px');
 document.body.classList.toggle('large-type',reading>15);
 if($('#reading-size')){
  $('#reading-size').textContent=reading+'px';
  $('#smaller').disabled=reading===13;
  $('#bigger').disabled=reading===20;
 }
 try{if(!landingPreview&&!wakePreview)localStorage.setItem('hale.reading',String(reading))}catch{}
}
try{setReading(localStorage.getItem('hale.reading'))}
catch{setReading(14)}
function readingControls(){
 return `<div class="reading-controls" role="group" aria-label="글자 크기">
 <label for="reading-size">글자 크기</label>
 <button id="smaller" aria-label="글자 작게" onclick="setReading(reading-1)" ${reading===13?'disabled':''}>−</button>
 <output id="reading-size">${reading}px</output>
 <button id="bigger" aria-label="글자 크게" onclick="setReading(reading+1)" ${reading===20?'disabled':''}>＋</button>
 <button onclick="setReading(14)">기본</button></div>
 <div class="reading-sample">“사진 한 장을 보여드리겠습니다.”</div>`
}
function settings(){popup('메뉴','<p>헤일 탐정 사무소　·　체험판 0.35</p>'+(wakeUnlocked?'<nav>'+btn('특별 삽화','showArt()')+'</nav>':'')+readingControls()+'<nav>'+btn('글자 출력　'+(fast?'즉시':'차례로'),'fast=!fast;if(skip)skip();store();settings()')+btn('종이 효과음　'+(muted?'꺼짐':'켜짐'),'muted=!muted;store();settings()')+'</nav>'+(home||wakePreview?'':'<nav>'+btn('홈으로','returnHome()')+btn('처음부터','restart()')+'</nav>')+'<p class=small>'+(canSave?'진행 상황을 이 브라우저에 자동 저장합니다.':'저장이 제한된 환경입니다. 창을 닫으면 진행이 사라집니다.')+'<br>화면의 대화창을 누르거나 Enter 키로 다음 내용을 읽습니다. 글자가 나오는 중에는 한 번 눌러 문장을 완성합니다. 황동색 테두리의 행동 버튼이 나타나면 버튼을 눌러 진행합니다.</p><p class=small>프롤로그와 CASE 01 첫 사진 조사까지의 개발용 체험판입니다. 이미지와 효과음은 임시 자료입니다.</p>')}
document.onkeydown=e=>{if(modal.open||e.repeat||home||/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName))return;if(['Enter',' '].includes(e.key)){const next=$('.talk, .story-action, #cover');if(next){e.preventDefault();next.click()}}}
if(wakePreview){g=fresh();g.at=91;home=false;fast=false}
if(landingPreview){g=fresh();g.at=71;home=false;fast=true}
render()
