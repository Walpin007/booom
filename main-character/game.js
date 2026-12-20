'use strict'
const groups=['친절','발견','회복']
const deck=[
 ['인사의 여운','매장을 나설 때 직원에게 “좋은 하루 보내세요”라고 인사하기. 세 번의 방문에서 한 번씩.',3],
 ['말로 건넨 선물','동료에게 잘했다고 느낀 점을 직접 말해 주기. 서로 다른 두 사람에게 한 번씩.',2],
 ['작은 수고를 알아보는 눈','오늘 누군가 덕분에 편했던 일을 하나 골라 그 사람에게 구체적으로 감사 인사하기.'],
 ['문이 닫히기 전에','뒤에 오는 사람이 있다면 잠깐 문을 잡아 주기.'],
 ['오랜만의 안부','문득 떠오른 사람에게 짧은 안부 한 줄 보내기.'],
 ['이야기의 다음 장','동료가 지난번에 들려준 이야기의 뒷얘기를 물어보기.'],
 ['반가운 이름','오늘 마주친 사람에게 먼저 웃으며 인사하기. 두 번이면 충분해요.',2],
 ['마지막 한 조각','함께 쓰는 공간을 떠날 때 내 자리 주변까지 살짝 정돈하기.'],
 ['끝까지 듣는 시간','누군가 이야기를 마칠 때까지 기다렸다가 궁금했던 점 한 가지 물어보기.'],
 ['작은 추천','요즘 자주 듣는 노래 한 곡을 친구에게 추천하기.'],
 ['고마웠던 그날','가까운 사람에게 예전에 고마웠던 일 하나를 떠올려 들려주기.'],
 ['커피 한 잔의 응원','잠시 쉬러 갈 때 바쁜 동료에게 같이 쉴지 한 번 물어보기.'],
 ['배경의 주인공','늘 걷던 길에서 처음 보는 간판이나 작은 그림 하나 찾아보기.'],
 ['하늘의 팔레트','서로 다른 시간에 하늘을 두 번 보고 색이 어떻게 달라졌는지 떠올려 보기.',2],
 ['한 블록의 모험','시간이 괜찮다면 평소와 다른 안전한 길로 한 블록 걷기.'],
 ['오늘의 사운드트랙','지금 이 순간에 배경음악을 넣는다면 어떤 곡일지 한 곡 골라 보기.'],
 ['빛이 머문 자리','오늘 햇빛이나 조명이 유난히 예쁘게 닿은 곳 하나 찾아보기.'],
 ['도시의 박자','잠시 멈춰서 주변에서 들리는 서로 다른 소리 세 가지 구별하기.',3],
 ['나만의 색 찾기','오늘의 색을 하나 정하고 그 색을 가진 물건 세 개 찾아보기.',3],
 ['점심의 다른 시점','평소와 다른 자리에 앉아서 점심 먹기.'],
 ['영화의 첫 장면','지금 눈앞에 보이는 장면에 영화 제목 하나 붙여보기.'],
 ['숨은 초록','길이나 사무실에서 작은 식물을 찾아 잎 모양을 살펴보기.'],
 ['어제와 다른 오늘','늘 보던 풍경에서 어제와 달라진 것 하나 찾아보기.'],
 ['엔딩 크레딧','오늘을 영화로 만든다면 마지막에 넣고 싶은 장면 하나 골라보기.'],
 ['한 모금의 여백','하던 일을 잠깐 멈추고 물 한 잔을 천천히 마시기.'],
 ['나를 위한 한 곡','좋아하는 노래 한 곡을 다른 일 없이 처음부터 끝까지 듣기.'],
 ['잠깐의 정적','휴대폰을 뒤집어 두고 1분 동안 아무것도 하지 않기.'],
 ['조금 멀리','화면에서 눈을 떼고 창밖 먼 곳을 잠시 바라보기.'],
 ['작은 마침표','오늘 마무리한 일 중 마음에 드는 것 하나 떠올려 보기.'],
 ['비워 둔 한 칸','책상이나 가방 속에서 이제 필요하지 않은 물건 하나 꺼내 정리하기.'],
 ['따뜻한 문장','친한 친구에게 해줄 법한 다정한 말을 오늘의 나에게도 한 번 해보기.'],
 ['나만의 휴게실','조용히 쉴 수 있는 곳에서 3분만 혼자 보내기.'],
 ['첫 세 입','다음 식사 때 처음 세 입은 화면을 보지 않고 맛에 집중해 보기.'],
 ['가벼운 어깨','편하게 앉아 어깨에 힘을 풀고 잠깐 쉬기.'],
 ['내일의 나에게','내일 아침 필요한 물건 하나를 미리 챙겨 두기.'],
 ['쉬는 시간도 일정','오늘 남은 시간 중 오롯이 나를 위한 5분을 정해서 쉬기.']
].map(([title,body,total=1],id)=>({title,body,total,id,group:Math.floor(id/12)}))
const day=(t=Date.now())=>{const d=new Date(t);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function fresh(){return {version:1,current:null,log:[],seen:[],last:null,interval:1,mode:'card',gap:1}}
function draw(s,group,random=Math.random){
 const pool=deck.filter(q=>group===undefined||q.group===group)
 const unseen=pool.filter(q=>!s.seen.includes(q.id))
 const remaining=unseen.length?unseen:pool.filter(q=>q.id!==s.seen.at(-1))
 const {id}=remaining[Math.floor(random()*remaining.length)]
 s.seen=[...s.seen.filter(i=>i!==id),id].slice(-10)
 s.current={id,count:0,accepted:false,at:Date.now()}
}
function due(s){return !s.current&&(s.last===null||day()>=s.last+s.gap)}
function settle(s,done,random=Math.random){
 if(!s.current)return false
 if(done){
  if(!s.current.accepted||s.current.count!==deck[s.current.id].total)return false
  s.log.push({id:s.current.id,at:Date.now(),note:''})
 }
 s.current=null
 s.last=day()
 s.gap=s.interval===1?1:2+Math.floor(random()*2)
 return true
}
function stats(s){
 const totals=groups.map((_,g)=>s.log.filter(e=>deck[e.id].group===g).length)
 const best=totals.indexOf(Math.max(...totals))
 const title=s.log.length===0?'첫 장면을 기다리는 사람':s.log.length<3?'이야기를 시작한 사람':['마음을 건네는 사람','풍경 수집가','쉼을 아는 사람'][best]
 return {totals,title}
}
function validate(data){
 const id=n=>Number.isInteger(n)&&n>=0&&n<deck.length
 const time=t=>Number.isSafeInteger(t)&&t>=0&&t<=8640000000000000
 const check=b=>{if(!b)throw new Error('invalid backup')}
 check(data?.version===1&&['card','stat','both','off'].includes(data.mode)&&[1,2].includes(data.interval)&&[1,2,3].includes(data.gap))
 check(data.last===null||Number.isInteger(data.last)&&Math.abs(data.last)<1000000)
 check(Array.isArray(data.seen)&&data.seen.length<=10&&data.seen.every(id)&&Array.isArray(data.log))
 const c=data.current
 if(c!==null)check(c&&id(c.id)&&time(c.at)&&typeof c.accepted==='boolean'&&Number.isInteger(c.count)&&c.count>=0&&c.count<=deck[c.id].total&&(c.accepted||!c.count))
 const log=data.log.map(e=>{check(id(e.id)&&time(e.at)&&typeof e.note==='string'&&e.note.length<=100);return {id:e.id,at:e.at,note:e.note}})
 return {version:1,mode:data.mode,interval:data.interval,gap:data.gap,last:data.last,seen:data.seen,log,current:c&&{id:c.id,count:c.count,accepted:c.accepted,at:c.at}}
}
