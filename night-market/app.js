import {stamp,returnHome} from './market.js'
import Calendar from './calendar.js'
const $=q=>document.querySelector(q),form=$('form'),out=$('article'),cal=new Calendar()
const G='甲乙丙丁戊己庚辛壬癸',B='子丑寅卯辰巳午未申酉戌亥',E='목화토금수',kr=s=>[...s].map(x=>'갑을병정무기경신임계자축인묘진사오미신유술해'[(G+B).indexOf(x)]).join('')
const titles=['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인']
const themes=[
['내 이름으로 결정하는 해','다른 사람과 보조를 맞추느라 미뤄 둔 일이 있나요? 올해는 스스로 정한 기준이 힘을 발휘합니다.','작은 일 하나를 처음부터 끝까지 직접 이끌어 보세요.','친구와 함께 쓰는 돈은 각자의 몫을 먼저 정해 두세요.','가까운 사람에게도 혼자만의 시간을 허락해 주세요.'],
['경쟁 속에서 동료를 찾는 해','앞서가는 사람이 자꾸 눈에 들어온다면 그 사람에게 먼저 말을 걸어 보세요. 서로 다른 강점이 보일 수 있습니다.','동료와 한 가지씩 기술을 바꿔 가르쳐 보세요.','모임에서 분위기에 휩쓸려 큰 비용을 떠맡지 마세요.','승부를 겨루던 상대와 같은 편이 되어 보세요.'],
['꾸준한 솜씨가 빛나는 해','손에 익은 일에서 즐거움을 되찾는 시기입니다. 매주 쌓이는 작은 결과물이 연말에는 제법 두툼한 기록이 되겠습니다.','반복하는 일을 다른 사람도 따라 할 수 있게 정리해 보세요.','자주 쓰는 도구에 들인 비용을 사용 횟수와 함께 살펴보세요.','정성 들여 차린 한 끼로 마음을 전해 보세요.'],
['한마디가 물꼬를 트는 해','당연하게 여겼던 방식에 의문이 생깁니다. 바꾸고 싶은 점을 작은 시안으로 보여 주면 말에 힘이 실립니다.','오래된 절차에서 한 단계를 덜어내는 실험을 해 보세요.','새 취미에 필요한 물건은 빌려 써 보고 골라도 좋습니다.','솔직한 의견을 건네기 전에 상대가 원하는 도움을 물어보세요.'],
['낯선 곳에서 기회를 만나는 해','평소 가던 길을 벗어날 때 새로운 쓰임새가 보이는 시기입니다. 가벼운 만남에서 나온 제안을 메모해 두세요.','다른 분야의 사람과 짧은 프로젝트를 시도해 보세요.','새 기회에 들어갈 시간과 비용의 한도를 정해 두세요.','친구의 초대에 응해 처음 가는 자리에 들러 보세요.'],
['작은 결실이 차곡차곡 쌓이는 해','매일 돌보던 일이 조금씩 모양을 갖춥니다. 그동안 얼마나 걸어왔는지 알 수 있도록 한 달 단위로 기록해 보세요.','완료 기준을 정하고 마무리한 일을 눈에 보이게 남기세요.','자동결제 목록에서 한동안 쓰지 않은 항목을 찾아보세요.','소박한 약속을 꾸준히 지키는 태도가 신뢰를 키웁니다.'],
['어려운 과제에서 힘을 발견하는 해','책임이 커지는 순간에는 어디까지 맡을 수 있는지 선을 그어 보세요. 한 가지에 집중할 여유가 생깁니다.','까다로운 과제는 첫 점검 날짜부터 잡아 두세요.','갑작스러운 지출에 대비할 여유를 남겨 두세요.','버거운 부탁에는 가능한 범위를 분명히 말해 주세요.'],
['쌓아 온 신뢰가 드러나는 해','한결같은 태도가 눈에 띄는 시기입니다. 보이지 않는 곳에서 맡아 온 역할을 사람들에게 알려도 좋겠습니다.','맡은 역할과 성과를 한 장으로 정리해 보세요.','정기 지출의 갱신 날짜를 달력에 모아 두세요.','함께 지킬 약속을 두 사람이 직접 정해 보세요.'],
['뜻밖의 관심사가 길을 여는 해','한동안 접어 둔 호기심이 돌아오는 시기입니다. 서로 상관없어 보였던 경험 두 가지를 이어 보세요.','낯선 분야에서 배운 방법을 익숙한 일에 적용해 보세요.','배움에 드는 비용은 짧은 체험을 거쳐 결정해 보세요.','혼자 즐기던 관심사를 다른 사람에게 소개해 보세요.'],
['배움이 든든한 바탕이 되는 해','먼저 길을 걸은 사람의 조언이 오래 남을 수 있습니다. 막연한 고민을 구체적인 질문 한 줄로 바꿔 보세요.','경험이 많은 사람에게 작업물 하나를 보여 주고 조언을 구해 보세요.','이미 가진 책과 강의부터 다시 펼쳐 보세요.','오래전에 도움을 준 사람에게 안부를 전해 보세요.']]
const relation=(a,b)=>((Math.floor(b/2)-Math.floor(a/2)+5)%5)*2+(a+b)%2
function pillars(Y,M,D,H,N){
 // The solar-term library works in UTC+8. The day and hour use Korean civil time.
 const t=new Date(Date.UTC(Y,M-1,D,H-1,N)),l=Solar.fromYmdHms(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),t.getUTCHours(),N,0).getLunar()
 const day=Solar.fromYmd(Y,M,D).getLunar().getDayInGanZhi(),b=Math.floor((H+1)/2)%12
 return [G[(G.indexOf(day[0])*2+b)%10]+B[b],day,l.getMonthInGanZhiExact(),l.getYearInGanZhiExact()]
}
const today=new Date(Date.now()+32400000),year=today.getUTCFullYear()
function options(id,label,count,start=1,step=1){
 const el=$('#'+id);el.add(new Option(label,''));for(let i=0;i<count;i++){let v=start+i*step;el.add(new Option(String(v).padStart(2,'0')+label,v))}
}
options('y','년',year-1899,year,-1);options('m','월',12);options('d','일',31);options('h','시',24,0);options('n','분',60,0);$('#n').value='0'
let lunar=false
for(const id of ['sun','moon'])$('#'+id).onclick=()=>{
 lunar=id==='moon';$('#leapBox').hidden=!lunar;$('#leap').checked=false
 for(const btn of ['sun','moon'])$('#'+btn).setAttribute('aria-pressed',btn===id)
 $('#error').textContent=''
}
$('#unknown').onchange=()=>{$('#h').disabled=$('#n').disabled=$('#unknown').checked}
form.oninput=()=>$('#error').textContent=''
form.onsubmit=e=>{
 e.preventDefault()
 const [Y,M,D,H,N]=['y','m','d','h','n'].map(id=>Number($('#'+id).value)),leap=$('#leap').checked,u=$('#unknown').checked
 const err=msg=>$('#error').textContent=msg
 if(!(lunar?cal.setLunarDate(Y,M,D,leap):cal.setSolarDate(Y,M,D))||lunar&&cal.getLunarCalendar().intercalation!==leap)return err('달력에 없는 날짜입니다. 날짜와 윤달 여부를 확인해 주세요.')
 const {year:y,month:m,day:d}=cal.getSolarCalendar()
 if(Date.UTC(y,m-1,d)>today.getTime())return err('오늘까지의 날짜를 입력해 주세요.')
 const p=pillars(y,m,d,u?12:H,u?0:N);if(u)p[0]=''
 const a=G.indexOf(p[1][0]),t=relation(a,3),ground=relation(a,5),read=themes[t],count=[0,0,0,0,0]
 for(const c of p.join(''))count[G.includes(c)?Math.floor(G.indexOf(c)/2):[4,2,0,0,2,1,1,2,3,3,2,4][B.indexOf(c)]]++
 const border=u&&pillars(y,m,d,0,0)[2]!==pillars(y,m,d,23,59)[2]
 out.innerHTML=`<div class=sub>2027　丁未年　·　${titles[t]}의 해</div><h2>${read[0]}</h2><p>${read[1]}</p>
 <div class=sub>양력 ${y}년 ${m}월 ${d}일 · ${u?'시간 미상':H+'시 '+N+'분'}${border?'<br>절입 당일입니다. 정오 기준으로 표시하며 태어난 시각에 따라 연주나 월주가 달라질 수 있습니다.':''}</div>
 <div class=row style="margin:16px 0">${p.map((v,i)=>`<div class=pillar>${['시주','일주','월주','연주'][i]}<span class=han>${v||'—'}</span>${kr(v)||'미상'}</div>`).join('')}</div>
 <details><summary>오행 분포와 풀이 근거 보기</summary>
 <p>${count.map((n,i)=>E[i]+' '+n).join('　')}</p>겉으로 드러난 ${u?6:8}글자의 오행 개수입니다. 지장간이나 계절에 따른 강약은 반영하지 않습니다.<p>태어난 날의 천간인 ${kr(G[a])}${E[a>>1]}(${G[a]}) 기준으로 2027년 정미의 정화(丁)는 ${titles[t]}, 미토(未)의 본기인 기토(己)는 ${titles[ground]}입니다. 정화로 한 해의 주제와 일·인연을, 기토로 재물에 관한 조언을 풀었습니다.</p></details>
 <h3>세 가지 운세첩</h3><p class=sub>궁금한 운세를 눌러 한 장씩 펼쳐 보세요.</p>
 ${['일과 성취','재물과 생활','사람과 인연'].map((label,j)=>`<details class=book><summary><b>${['功','財','緣'][j]}</b>　${label}</summary><p>${[read[2],themes[ground][3],read[4]][j]}</p></details>`).join('')}
 <h3>월별 운세</h3><p class=sub>각 절기가 시작되는 날부터 다음 절기 전까지의 흐름입니다. 1월은 병오년에 속합니다.</p><div class=row id=months></div><div id=month></div>
 <footer>전통 명리학을 활용한 재미로 보는 간이 풀이입니다.</footer><button class=go id=homeBtn>야시장으로 돌아가기</button><button id=again>생년월일 다시 입력</button>`
 const advice=['자신의 기준을 세우는 달입니다. 여러 의견을 듣기 전에 원하는 결과를 한 문장으로 적어 보세요.','다른 사람의 속도가 신경 쓰일 수 있어요. 함께 도전할 목표를 정해 경쟁심을 활용해 보세요.','익숙한 일을 조금씩 다듬기 좋습니다. 매일 같은 시간에 15분씩 손을 움직여 보세요.','평소 품었던 의문을 꺼내 볼 때입니다. 제안에 구체적인 사례를 하나 덧붙여 보세요.','우연한 만남에 여지를 두세요. 달력에 비워 둔 하루가 새로운 경험으로 채워질 수 있습니다.','흩어진 것을 모으는 달입니다. 미뤄 둔 정산이나 답장을 하나씩 끝내면 마음이 가벼워질 거예요.','여러 요청이 겹치면 급한 일부터 가려내세요. 새 약속을 잡기 전에 이미 맡은 일의 마감을 확인해 보세요.','약속을 지키는 과정에서 믿음이 자랍니다. 진행 상황을 한 번 먼저 알려 주세요.','엉뚱한 생각도 기록해 두세요. 막힌 문제를 다른 각도에서 풀 단서가 될 수 있습니다.','배운 내용을 말로 설명해 보세요. 어디를 더 공부하면 좋을지 선명해집니다.']
 const seasons=['지난해에서 넘어온 일','올해 처음 시작하는 일','새롭게 만난 사람들','봄에 세운 계획','가족과 보내는 시간','상반기에 거둔 성과','하반기에 맡을 역할','휴식과 일의 균형','다시 시작할 공부','오래된 인연','연말까지 지킬 약속','다음 해로 가져갈 습관']
 const terms=['1.5 소한','2.4 입춘','3.6 경칩','4.5 청명','5.6 입하','6.6 망종','7.7 소서','8.8 입추','9.8 백로','10.8 한로','11.8 입동','12.7 대설']
 terms.forEach((term,i)=>{
 const b=document.createElement('button');b.textContent=i+1+'월';$('#months').append(b)
 b.onclick=()=>{
 for(const el of $('#months').children)el.setAttribute('aria-pressed',el===b)
 const mon=pillars(2027,i+1,15,12,0)[2],rel=relation(a,G.indexOf(mon[0]))
 $('#month').innerHTML=`<b>${term} · ${kr(mon)}월 · ${titles[rel]}</b><p>${advice[rel]}</p><p class=sub>이달에 돌아볼 것　·　${seasons[i]}</p>`
 }})
 $('#months').children[1].click()
 $('#homeBtn').onclick=returnHome
 $('#again').onclick=()=>{out.hidden=true;$('main').hidden=false;scrollTo(0,0)}
 stamp(0,read[0],read[1],p.map(v=>kr(v)||'미상').join(' · '))
 $('main').hidden=true;out.hidden=false;scrollTo(0,0)
}
