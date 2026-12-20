'use strict'
const notices=(()=>{
 const prefix='llmc.alerts.v1'
 const settings={on:false,badge:true,details:false,latest:''}
 try{
  const saved=JSON.parse(localStorage.getItem(prefix))
  if(saved)for(const k of Object.keys(settings))if(typeof saved[k]===typeof settings[k])settings[k]=saved[k]
 }catch{}
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const installed=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches
 const mustInstall=()=>ios&&!installed()
 const support=()=>window.isSecureContext&&'serviceWorker'in navigator&&'Notification'in window&&typeof Notification.requestPermission==='function'&&typeof window.ServiceWorkerRegistration?.prototype?.showNotification==='function'
 const badgeOK=()=>typeof navigator.setAppBadge==='function'&&typeof navigator.clearAppBadge==='function'
 const permission=()=>support()?Notification.permission:'unavailable'
 const enabled=()=>settings.on&&permission()==='granted'&&!mustInstall()
 const pending=()=>!!state.current&&!state.current.accepted
 const text=()=>mustInstall()?'홈 화면에서 열기':!support()?'앱 안에서만 표시':permission()==='denied'?'권한 꺼짐':enabled()?'켜짐':'꺼짐'
 function persist(){
  try{localStorage.setItem(prefix,JSON.stringify(settings))}
  catch{warn('알림 설정은 이번 실행에만 적용됩니다.')}
 }
 function feedback(t){if($('permissionText'))$('permissionText').textContent=t}
 let registration=null
 async function connect(){
  if(!('serviceWorker'in navigator)||!window.isSecureContext)return null
  try{
   const root=new URL('./',location.href).href
   const r=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
   if(r.scope!==root)return null
   if(!r.active){
    const worker=r.installing||r.waiting
    if(!worker)return null
    await new Promise(resolve=>{
     const timer=setTimeout(resolve,10000)
     function check(){if(['activated','redundant'].includes(worker.state)){clearTimeout(timer);worker.removeEventListener('statechange',check);resolve()}}
     worker.addEventListener('statechange',check);check()
    })
   }
   if(!r.active)return null
   registration=r
   return r
  }catch{return null}
 }
 const ready=connect()
 const getCopy=(q,example=false)=>{
  const title=example?'테스트 · 퀘스트 발견':'새 퀘스트 발견'
  return settings.details?{title:example?'테스트 · '+q.title:q.title,body:q.body}:{title,body:'일상에 작은 퀘스트가 도착했어요. 상태창에서 확인해 보세요.'}
 }
 const currentQuest=()=>deck[state.current?.id??0]
 async function notify(test=false){
  if(!enabled()||(!test&&!pending()))return false
  const token=state.current?.at+':'+state.current?.id
  if(!test&&settings.latest===token)return false
  const reg=registration||await ready||await connect()
  if(!reg||!enabled())throw Error('not ready')
  if(!test&&(!pending()||token!==state.current.at+':'+state.current.id||token===settings.latest))return false
  const {title,body}=getCopy(currentQuest(),test)
  const tag=test?'llmc-test':'llmc-quest'
  await reg.showNotification(title,{body,tag,icon:new URL('./icon-192.png',location.href).href,lang:'ko-KR'})
  if(!test){settings.latest=token;persist()}
  return true
 }
 async function sync(){
  const isPending=pending()
  $('bell-count').hidden=!isPending||!settings.badge
  $('bell').setAttribute('aria-label',isPending&&settings.badge?'알림 설정, 새 퀘스트 1개':'알림 설정')
  if(badgeOK()){
   try{if(enabled()&&settings.badge&&isPending)await navigator.setAppBadge(1)
    else if(installed()||settings.on)await navigator.clearAppBadge()
   }catch{}
  }
  if(!isPending||!enabled()){
   const reg=registration||await ready
   try{if(reg?.getNotifications)for(const n of await reg.getNotifications())if(n.tag==='llmc-quest'||(!enabled()&&n.tag==='llmc-test'))n.close()}catch{}
  }
 }
 function updatePreview(){
  const {title,body}=getCopy(currentQuest())
  $('previewTitle').textContent=title
  $('previewBody').textContent=body
 }
 function toggle(id,label,value){
  return '<div class="row"><span>'+label+'</span><button class="switch" data-act="'+id+'" role="switch" aria-label="'+label+'" aria-checked="'+value+'">'+(value?'켜짐':'꺼짐')+'</button></div>'
 }
 function panel(message=''){
  const can=support()&&!mustInstall()
  const denied=permission()==='denied'
  const guide=mustInstall()?'Safari 공유 메뉴에서 “홈 화면에 추가”를 선택하고 웹 앱으로 연 뒤 이곳에서 알림을 허용해 주세요.':
   !can?'이 브라우저에서는 화면 안의 알림과 미리보기만 지원됩니다.':
   denied?'기기의 알림 설정에서 메인 캐릭터의 알림을 허용한 뒤 다시 열어 주세요.':
   '앱이 열려 있거나 다시 열릴 때 새 퀘스트가 발견되면 한 번 알립니다. 앱이 닫힌 동안에는 자동 발송되지 않습니다.'
  const control=can&&!denied?actions(button('alertPower',enabled()?'알림 끄기':'알림 허용하기',enabled()?'':'primary'),...(enabled()?[button('alertTest','테스트 알림','primary')]:[])):''
  show('알림과 배지',
   '<div id="alertPreview"><img src="./icon-180.png" alt=""><div><small>메인 캐릭터 · 미리보기</small><b id="previewTitle"></b><p id="previewBody"></p></div></div>'+
   '<p class="caption">'+guide+'</p>'+control+'<p id="permissionText" role="status"></p>'+
   toggle('alertDetails','퀘스트 내용 미리보기',settings.details)+
   toggle('alertBadge','새 퀘스트 배지',settings.badge)+
   '<p class="caption">수락하거나 지나가면 배지 1이 사라집니다. '+(badgeOK()?'홈 화면 배지는 설치 후 알림 권한과 기기 배지 설정이 필요합니다.':'이 환경에서는 앱 안의 종 아이콘에만 표시됩니다.')+'</p>'+
   '<p class="caption">알림에는 메모나 대화가 포함되지 않습니다. 잠금 화면에 실제로 표시되는 내용은 기기 설정에 따라 달라집니다.</p>'+
   (!state.current&&state.last!==null?'<h3>다음 퀘스트</h3><p class="caption">'+nextDate()+' 오전 9시 일정 파일입니다. 캘린더에서 추가를 확인하세요. 이후 게임 주기를 바꿔도 저장한 일정은 자동으로 변경되지 않습니다.</p>'+actions(button('alertCalendar','캘린더 일정 저장')):'')+
   actions(button('close','확인')))
  updatePreview();feedback(message)
 }
 function calendar(){
  if(state.current||state.last===null)return
  const iso=d=>d.toISOString().slice(0,19).replace(/[-:]/g,'')+'Z'
  const date=new Date((state.last+state.gap)*86400000)
  const when=new Date(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),9)
  const link=new URL('./?v=020',location.href).href
  const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//LLMC//Main Character//KO','BEGIN:VEVENT',
   'UID:llmc-'+(state.last+state.gap)+'@walpin007.github.io','DTSTAMP:'+iso(new Date()),
   'DTSTART:'+iso(when),'DTEND:'+iso(new Date(+when+300000)),
   'SUMMARY:새 일상 퀘스트 확인하기','URL:'+link,'DESCRIPTION:'+link,
   'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:오늘의 퀘스트','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}))
  a.download='MainCharacter.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 async function action(a){
  if(a==='alertCalendar')return calendar()
  if(a==='alerts')return panel()
  if(a==='alertDetails'||a==='alertBadge'){
   const k=a==='alertDetails'?'details':'badge'
   settings[k]=!settings[k];persist();sync()
   const b=document.querySelector('[data-act="'+a+'"]')
   b.setAttribute('aria-checked',String(settings[k]));b.textContent=settings[k]?'켜짐':'꺼짐'
   updatePreview();return
  }
  if(a==='alertPower'){
   if(enabled()){settings.on=false;persist();sync();panel('알림을 껐습니다.');return}
   try{
    const result=permission()==='granted'?'granted':await Notification.requestPermission()
    if(result!=='granted'){settings.on=false;persist();sync();panel('알림이 허용되지 않았습니다.');return}
    const reg=registration||await ready||await connect()
    if(!reg){panel('알림 준비에 실패했습니다. 연결 상태를 확인하고 다시 시도해 주세요.');return}
    settings.on=true;persist();sync();panel('알림을 켰습니다. 테스트 알림을 눌러 확인해 보세요.')
   }catch{feedback('알림 권한을 확인할 수 없습니다. 홈 화면에서 다시 시도해 주세요.')}
   return
  }
  if(a==='alertTest'){
   try{feedback(await notify(true)?'테스트 알림을 요청했습니다. 알림 센터를 확인해 주세요.':'알림 권한을 먼저 확인해 주세요.')}
   catch{feedback('알림을 표시하지 못했습니다. 기기의 알림 설정과 네트워크를 확인해 주세요.')}
  }
 }
 function discovered(){
  if(!pending())return
  speak('새로운 퀘스트가 도착했어요.')
  notify().catch(()=>warn('기기 알림을 표시하지 못했습니다. 앱에서 퀘스트를 확인해 주세요.'))
 }
 if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data?.type==='open-quest'&&e.source?.scriptURL===new URL('sw.js',location.href).href){
   dialog.close();tick();sync()
  }
 })
 return {action,discovered,sync,text}
})()
