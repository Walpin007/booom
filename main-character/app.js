'use strict'
const $=id=>document.getElementById(id)
const key='llmc.v1',dialog=document.querySelector('dialog')
const esc=t=>String(t).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const fmt=(n,opt)=>new Date(n).toLocaleString('ko-KR',opt)
const date=n=>fmt(n,{month:'long',day:'numeric',weekday:'short'})
const clock=n=>fmt(n,{hour:'2-digit',minute:'2-digit',hour12:false})
const button=(a,t,cl='')=>`<button data-act="${a}" class="${cl}">${t}</button>`
const actions=(...list)=>'<div class="actions">'+list.join('')+'</div>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'
const labels={card:'장면 카드',stat:'능력치와 칭호',both:'카드 + 능력치',off:'기록만'}
let state=fresh(),locked=false,finished=false,restore=null
function warn(msg){$('warning').textContent=msg;$('warning').hidden=false}
try{const raw=localStorage.getItem(key);if(raw)state=validate(JSON.parse(raw))}
catch{locked=true;warn('기존 기록을 읽을 수 없어 임시로 실행합니다. 새 기록은 백업해 주세요.')}
function save(){
 if(locked)return
 try{localStorage.setItem(key,JSON.stringify(state));$('warning').hidden=true}
 catch{warn('기기 저장이 제한됩니다. 설정에서 백업을 내려받으세요.')}
}
function speak(t,me=false){
 const b=document.createElement('div');b.className='bubble'+(me?' me':'')
 if(!me)b.innerHTML='<small>SYSTEM</small>'
 b.append(document.createTextNode(t));const box=$('thread');box.append(b)
 if(box.childElementCount>24)box.firstChild.remove()
 box.scrollTop=box.scrollHeight
}
function art(i){
 const shapes=[['..xxx..xxx..','.xoooxxooox.','xoWooooooooX','xWoooooooooX','xooooooooooX','.xooooooooX.','..xooooooX..','...xooooX...','....xooX....','.....XX.....'],
 ['.....xx.....','.....xx.....','....xoox....','...xowwox...','..xowwwwox..','xxowwwwwwoxx','xxowwwwwwoxx','..xowwwwox..','...xowwox...','....xoox....','.....xx.....','.....xx.....'],
 ['....xxx.....','..xxoX..w...','.xooX..www..','.xooX...w...','xoooX.......','xoooox......','xooooox...xx','.xoooooxxxoX','.xooooooooX.','..xooooooX..','...xooooX...','....XXXX....']]
 const [x,o,X]=[['#ffc1ae','#ff887e','#cd5269'],['#ffebac','#ffbd6e','#ffd78b'],['#ccceff','#a3a5ff','#777ae1']][i]
 const colors={x,o,X,W:'#fff4d9',w:'#fff9d9'}
 return '<svg viewBox="0 0 12 12" aria-hidden="true">'+shapes[i].map((line,j)=>[...line].map((p,k)=>p==='.'?'':`<rect x="${k}" y="${j+(i===0?1:0)}" width="1" height="1" fill="${colors[p]}"/>`).join('')).join('')+'</svg>'
}
const cards=()=>['card','both'].includes(state.mode)
const levels=()=>['stat','both'].includes(state.mode)
const scene=(e,n)=>`<canvas class="scene" data-seed="${e.id*37+n*13}" aria-label="장면 ${n}의 도시 풍경"></canvas>`
function paintCards(){
 document.querySelectorAll('.scene').forEach(c=>{
  if(c.clientWidth)paintSceneCard(c,Number(c.dataset.seed))
 })
}
function sys(t,at){return `<div class="sys"><b>✦</b>SYSTEM<span>${t}</span><time>${clock(at)}</time></div>`}
function render(){
 const c=state.current,n=state.log.length,e=state.log.at(-1)
 const box=$('event')
 if(c){
  const q=deck[c.id],ready=c.count===q.total
  const swap='<button data-act="swap" class="swap" aria-label="다른 퀘스트" title="다른 퀘스트"><svg viewBox="0 0 24 24"><path d="M4 10a8 8 0 0 1 14-3l2 2V4m0 5h-5M20 14a8 8 0 0 1-14 3l-2-2v5m0-5h5"/></svg></button>'
  box.innerHTML=sys(c.accepted?'진행 중':'퀘스트 발견',c.at)+
   `<div class="tag">${art(q.group)}<div><small>${groups[q.group]} · ${q.total}회</small><h1>${q.title}</h1></div></div><p>${q.body}</p>`+
   (c.accepted&&q.total>1?`<div class="meter flex">${Array.from({length:q.total},(_,i)=>'<i class="'+(i<c.count?'on':'')+'"></i>').join('')}${c.count} / ${q.total}</div>`:'')+
   (c.accepted?actions(button('skip','그만두기'),...(c.count?[button('minus','−1')]:[]),ready||q.total===1?button('done','완료하기','primary'):button('plus','한 번 했어요','primary')):actions(swap,button('skip','지나가기'),button('accept','수락하기','primary')))
 }else if(e&&(finished||e.at&&day(e.at)===state.last&&day(e.at)===day()&&state.seen.at(-1)===e.id)){
  const q=deck[e.id]
  box.innerHTML=sys('퀘스트 완료',e.at)+(cards()?scene(e,n):'')+
   `<div class="tag"><div><small>${cards()?'장면 '+String(n).padStart(3,'0')+' · ':''}${date(e.at)}</small><h1>${q.title}</h1></div></div>`+
   (levels()?`<p><strong>${groups[q.group]} +1</strong>　${stats(state).title}</p>`:'')+
   '<p>기록장에 오늘의 장면을 남겼어요.</p>'+actions(button('book','기록장 열기'),button('memo','한 줄 남기기','primary'))
 }else{
  box.innerHTML=sys('대기 중',Date.now())+'<div class="tag">'+art(2)+'<h1>잠시 쉬어가는 장면</h1></div><p>다음 퀘스트는 '+nextDate()+'에 열립니다. 먼저 둘러봐도 좋아요.</p>'+actions(button('book','기록장'),button('quest','지금 탐색','primary'))
 }
 notices.sync()
 paintCards();$('thread').scrollTop=$('thread').scrollHeight
 if(innerHeight<=650)requestAnimationFrame(()=>window.scrollTo(0,document.body.scrollHeight))
}
function nextDate(){return state.last===null?'오늘':date(Date.now()+86400000*(state.last+state.gap-day()))}
function tick(){
 if(locked)return
 if(due(state)){finished=false;draw(state);save();render();notices.discovered()}
}
function show(title,html){
 $('title').textContent=title;$('inside').innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;paintCards()
}
function book(){
 const n=state.log.length
 show('나의 기록장',n?'<p>지금까지 <strong>'+n+'개</strong>의 퀘스트를 마쳤어요.</p><div id="entries"></div>':'<p>아직 비어 있어요. 첫 퀘스트를 마치면 이곳에 기록이 남아요.</p>'+actions(button('close','돌아가기')))
 if(!n)return
 let end=n
 function more(){
  const from=Math.max(0,end-10)
  for(let i=end-1;i>=from;i--){
   const e=state.log[i],q=deck[e.id]
   $('entries').insertAdjacentHTML('beforeend',`<article><small>${cards()?'SCENE '+String(i+1).padStart(3,'0')+' · ':''}${new Date(e.at).getFullYear()}년 ${date(e.at)} · ${groups[q.group]}</small>${cards()?scene(e,i+1):''}<h3>${q.title}</h3><p>${q.body}</p><input aria-label="장면 ${i+1} 메모" class="note" data-note="${i}" placeholder="한 줄 메모 · 자동 저장" value="${esc(e.note)}" maxlength="100"></article>`)
  }
  end=from
  if(end){const b=document.createElement('button');b.textContent='이전 기록 더 보기';b.onclick=()=>{b.remove();more()};$('entries').append(b)}
  paintCards()
 }
 more()
}
function status(){
 const {title,totals}=stats(state),c=state.current
 show('상태창',sys('나의 이야기',Date.now())+(levels()?'<h3>'+title+'</h3>':'')+row('완료한 퀘스트',state.log.length+'개')+row('현재 상태',c?(c.accepted?'퀘스트 진행 중':'퀘스트 발견'):'쉬는 중')+
 (c?row(deck[c.id].title,c.count+' / '+deck[c.id].total):row('다음 퀘스트',nextDate()))+
 (levels()?groups.map((v,i)=>row(v,totals[i]+' pt')).join('')+'<p class="caption">퀘스트를 마칠 때마다 해당 능력치가 1씩 오릅니다. 세 번째 완료부터 가장 높은 능력치에 따라 칭호가 달라집니다.</p>':'')+
 actions(button('book','기록장'),button('close','돌아가기','primary')))
}
function settings(){
 const select=(id,t,options,val)=>`<label class="row">${t}<select id="${id}">${Object.entries(options).map(([k,v])=>'<option value="'+k+'" '+(val==k?'selected':'')+'>'+v+'</option>').join('')}</select></label>`
 show('설정',select('interval','발견 주기',{1:'매일',2:'2~3일마다'},state.interval)+select('mode','보상 실험',labels,state.mode)+
 '<p class="caption">완료하거나 지나간 다음부터 선택한 주기로 새 퀘스트가 열립니다. 기다리지 않고 하단의 퀘스트를 눌러도 됩니다. 보상을 바꿔도 기존 기록은 유지됩니다.</p>'+
 '<h3>도시 풍경</h3>'+
 select('skyTime','배경 시간',{auto:'기기 시간',dawn:'새벽',morning:'아침',noon:'한낮',sunset:'노을',night:'밤'},citySky.preferences.time)+
 select('skyMotion','배경 움직임',{system:'기기 설정 따르기',play:'켜기',stop:'멈추기'},citySky.preferences.motion)+
 '<p class="caption">기기 시간을 선택하면 하늘과 도시의 빛이 하루에 맞춰 변합니다. 배경 시간은 퀘스트 일정에 영향을 주지 않습니다.</p>'+
 '<button data-act="alerts" class="noticeLink">알림과 배지<span>'+notices.text()+'</span></button>'+
 '<h3>나의 데이터</h3><p class="caption">기록은 현재 브라우저에만 저장됩니다. 사이트 데이터 삭제나 기기 변경 전에는 미리 백업해 주세요. 백업에 메모가 포함됩니다.</p>'+
 actions(button('export','백업 저장'),button('import','복원하기'))+
 '<h3>사용할 수 있는 말</h3><p class="caption">상태창 · 퀘스트 · 피곤해 · 기록장 · 설정 · 알림<br>정해진 말에 반응하며 대화는 새로고침하면 사라집니다.</p><p class="caption">개인 개발판 v0.3.0 · 퀘스트 '+deck.length+'개</p>')
}
function skip(){settle(state,false);finished=false;speak('이번 퀘스트는 지나갔어요. 다음에 또 만나요.')}
function act(a){
 const c=state.current,q=c&&deck[c.id]
 if(a==='close')return dialog.close()
 if(a==='book')return book()
 if(a==='memo'){book();$('entries').querySelector('input').focus();return}
 if(a==='settings')return settings()
 if(a.startsWith('alert'))return notices.action(a)
 if(a==='status')return status()
 if(a==='export'){
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));link.download='MainCharacter-'+Date.now()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);return
 }
 if(a==='import'){$('file').value='';$('file').click();return}
 if(a==='restore'&&restore){state=restore;restore=null;locked=false;finished=false;dialog.close();$('thread').replaceChildren();if(due(state))draw(state);speak('백업을 복원했어요.')}
 else if(a==='quest'){
  if(c?.accepted)return speak(q.title+' · '+c.count+' / '+q.total+'회 진행 중입니다.')
  if(c)return speak('발견한 퀘스트가 있어요. 다른 퀘스트는 카드 왼쪽의 교체 버튼으로 찾아보세요.')
  finished=false;draw(state);speak('새로운 퀘스트를 발견했어요.')
 }else if(a==='rest'){
  if(c?.accepted)return speak('잠시 쉬어도 괜찮아요. 진행 중인 퀘스트는 그대로 둘게요.')
  finished=false;draw(state,2);speak('가볍게 쉬어 갈 수 있는 퀘스트를 찾았어요.')
 }else if(a==='swap'&&c&&!c.accepted)draw(state)
 else if(a==='accept'&&c&&!c.accepted){c.accepted=true;speak('수락할게요.',true);speak('시간 제한은 없어요. 마치면 아래에 표시해 주세요.')}
 else if(a==='skip'&&c){
  if(c.accepted)return show('그만둘까요?','<p>이번 진행 횟수만 사라집니다. 이미 남긴 기록은 유지돼요.</p>'+actions(button('close','계속하기'),button('quit','그만두기')))
  skip()
 }else if(a==='quit'&&c){dialog.close();skip()}
 else if(a==='plus'&&c?.accepted&&c.count<q.total)c.count++
 else if(a==='minus'&&c?.accepted&&c.count>0)c.count--
 else if(a==='done'&&c?.accepted){
  if(q.total===1)c.count=1
  if(!settle(state,true))return
  finished=true;$('thread').replaceChildren()
 }else return
 save();render()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act)})
$('inside').addEventListener('input',e=>{
 const i=e.target.dataset.note
 if(i!==undefined){state.log[i].note=e.target.value.slice(0,100);save()}
})
$('inside').addEventListener('change',e=>{
 const {id,value}=e.target
 if(id==='skyTime')return citySky.configure('time',value)
 if(id==='skyMotion')return citySky.configure('motion',value)
 if(id==='mode')state.mode=value
 else if(id==='interval'){state.interval=Number(value);state.gap=value==='1'?1:2+Math.floor(Math.random()*2)}
 else return
 if(due(state)){finished=false;draw(state)}
 save();render()
})
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 try{
  if(f.size>5000000)throw Error()
  restore=validate(JSON.parse(await f.text()))
  show('기록 복원',`<p>현재 기록 ${state.log.length}개와 진행 상태를 백업의 기록 ${restore.log.length}개 및 진행 상태로 교체합니다.</p>`+actions(button('close','취소'),button('restore','교체하기','primary')))
 }catch{restore=null;show('복원하지 못했습니다','<p>이 앱의 백업 파일을 선택해 주세요. 현재 기록은 그대로입니다.</p>')}
}
$('command').onsubmit=e=>{
 e.preventDefault();const t=$('msg').value.trim();if(!t)return
 $('msg').value='';$('msg').blur();speak(t,true)
 if(/알림|배지|뱃지/.test(t))act('alerts')
 else if(/상태창|내 상태/.test(t))act('status')
 else if(/기록|앨범/.test(t))act('book')
 else if(/설정/.test(t))act('settings')
 else if(/피곤|쉬고|회복|지쳤/.test(t))act('rest')
 else if(/퀘스트|뭐 없어|탐색/.test(t))act('quest')
 else if(/완료|했어/.test(t)&&state.current?.accepted)speak('기록은 퀘스트 카드의 진행 버튼으로 남길 수 있어요.')
 else speak('제가 알아듣는 말은 ‘상태창’, ‘퀘스트’, ‘피곤해’, ‘기록장’, ‘설정’입니다.')
}
addEventListener('resize',paintCards)
addEventListener('pageshow',()=>{tick();notices.sync()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();notices.sync()}})
setInterval(tick,60000)
const newlyDue=due(state)&&state.last!==null
if(due(state)){draw(state);save()}
render()
if(newlyDue)notices.discovered()
