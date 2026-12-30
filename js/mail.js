function mailBar(inbox){
 const icon=inbox?'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>':'<path d="M13 4H4v16h16v-9M9 15l1-4 10-9 3 3-10 9z"/>'
 return '<div class="mail-bar"><svg aria-hidden="true" viewBox="0 0 24 24">'+icon+'</svg>'+(inbox?'받은 메일':'새 메일')+'<span>'+(inbox?'면접을 마치고 며칠 뒤':'런던 · 2027')+'</span></div>'
}
function applicationMail(){
 return `<form class="mail" onsubmit="submitApp(event)">
 ${mailBar(false)}
 <div class="mail-body">
 <div class="mail-line"><span>받는 사람</span>헤일 탐정 사무소</div>
 <div class="mail-line"><span>제목</span><strong>사설탐정 조수 지원</strong></div>
 <p>안녕하세요.<br>조수 채용 공고를 보고 지원서를 보냅니다.</p>
 <fieldset>
 <legend><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 11 11 20a6 6 0 0 1-8-9l9-9a4.3 4.3 0 0 1 6 6l-9 9a2.2 2.2 0 0 1-3-3l8-8"/></svg>채용 지원서</legend>
 <div class="mail-job">사설탐정 조수　·　London, UK<br>자료 조사, 사건 기록 및 현장 조사 보조</div>
 <div class="mail-fields"><label>성<input name="last" required maxlength="12" autocomplete="off"></label><label>이름<input name="first" required maxlength="16" autocomplete="off"></label></div>
 <label>성별<select name="gender" required><option value="">선택</option><option>여성</option><option>남성</option></select></label>
 </fieldset>
 <small role="status">게임에서 쓸 가명을 입력하세요. 실제 메일은 발송되지 않습니다.</small>
 <button type="submit"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 3 20 9-20 9 3-9zM5 12h16"/></svg>지원서 보내기</button>
 </div></form>`
}
function resultMail(first,last){
 return '<section class="mail">'+mailBar(true)+'<div class="mail-body"><h2>채용 결과 안내</h2>'+
 '<div class="mail-from"><span>보낸 사람</span><strong>Ian Hale</strong></div>'+
 '<div class="mail-from"><span>받는 사람</span>'+esc(first+' '+last)+'</div><hr>'+
 [32,34,36,38,40,42].map(i=>'<p>'+esc(lines[i].replace('{이름}',()=>first))+'</p>').join('')+
 '<div class="mail-signature"><strong>Ian Hale</strong><br>Hale Detective Agency</div>'+jump('확인',55)+'</div></section>'
}

function sendMailScene(openInbox){
 if(app.inert)return
 const form=app.querySelector('form.mail')
 const veil=document.createElement('button')
 veil.type='button'
 veil.className='mail-passage'
 veil.innerHTML='<span>면접을 마치고 며칠 뒤</span><strong><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>새 메일 열기</strong>'
 const motion=Element.prototype.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 app.inert=true
 document.body.append(veil)
 veil.focus({preventScroll:true})
 function play(el,frames,duration,delay=0){
  if(motion&&el)return el.animate(frames,{duration,delay,fill:'both',easing:'ease-in-out'})
 }
 const readyAt=performance.now()+(motion?1300:0)
 veil.onclick=()=>{
  if(performance.now()<readyAt)return
  veil.onclick=null
  openInbox()
  const incoming=app.querySelector('section.mail')
  const finish=()=>{
   veil.remove()
   app.inert=false
   incoming?.querySelector('button')?.focus({preventScroll:true})
  }
  if(!motion)return finish()
  play(veil,[{opacity:1},{opacity:0}],320)
  const arrival=play(incoming,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],410)
  if(arrival)arrival.finished.then(finish,finish)
  else finish()
 }
 play(form.querySelector('button svg'),[{transform:'none'},{transform:'translate(36px,-10px)',opacity:0}],210)
 play(form,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-32px) scale(.96)'}],350,80)
 play(veil,[{opacity:0},{opacity:1}],430)
 play(veil.firstChild,[{opacity:0},{opacity:1}],380,780)
 play(veil.lastChild,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],320,1300)
}
