function memoStatus(message){
 const status=document.getElementById('memo-status')
 if(!status)return
 clearTimeout(status.timer)
 status.textContent=message
 if(message==='✓ 저장됨')status.timer=setTimeout(()=>{status.textContent=''},1500)
}
