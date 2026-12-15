import {chart,profile,cycles,periods,links,hidden,element,ten,ko,elements as E,names} from './pillars.js'
import {stamp,returnHome} from './market.js'
import Calendar from './calendar.js'
const $=q=>document.querySelector(q),form=$('form'),out=$('article'),cal=new Calendar()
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
$('#unknown').onchange=()=>{
 const u=$('#unknown').checked
 for(const id of ['h','n','sex','city'])$('#'+id).disabled=u
 $('#modeNote').textContent=u?'시간 미상으로 대운과 경도 보정을 생략합니다.':'대운은 성별 기준을 고르면 표시됩니다. 경도 보정은 일주와 시주에만 적용합니다.'
}
form.oninput=()=>$('#error').textContent=''
form.onsubmit=e=>{
 e.preventDefault()
 const [Y,M,D,H,N]=['y','m','d','h','n'].map(id=>Number($('#'+id).value)),leap=$('#leap').checked,u=$('#unknown').checked
 const err=msg=>$('#error').textContent=msg
 if(!(lunar?cal.setLunarDate(Y,M,D,leap):cal.setSolarDate(Y,M,D))||lunar&&cal.getLunarCalendar().intercalation!==leap)return err('달력에 없는 날짜입니다. 날짜와 윤달 여부를 확인해 주세요.')
 const {year:y,month:m,day:d}=cal.getSolarCalendar()
 if(Date.UTC(y,m-1,d)>today.getTime())return err('오늘까지의 날짜를 입력해 주세요.')
 const data=chart(y,m,d,u?null:H,N,Number($('#city').value))
 show(data,cycles(data,$('#sex').value))
}
 const advice=['자신의 기준을 세우는 달입니다. 여러 의견을 듣기 전에 원하는 결과를 한 문장으로 적어 보세요.','다른 사람의 속도가 신경 쓰일 수 있어요. 함께 도전할 목표를 정해 경쟁심을 활용해 보세요.','익숙한 일을 조금씩 다듬기 좋습니다. 매일 같은 시간에 15분씩 손을 움직여 보세요.','평소 품었던 의문을 꺼내 볼 때입니다. 제안에 구체적인 사례를 하나 덧붙여 보세요.','우연한 만남에 여지를 두세요. 달력에 비워 둔 하루가 새로운 경험으로 채워질 수 있습니다.','흩어진 것을 모으는 달입니다. 미뤄 둔 정산이나 답장을 하나씩 끝내면 마음이 가벼워질 거예요.','여러 요청이 겹치면 급한 일부터 가려내세요. 새 약속을 잡기 전에 이미 맡은 일의 마감을 확인해 보세요.','약속을 지키는 과정에서 믿음이 자랍니다. 진행 상황을 한 번 먼저 알려 주세요.','엉뚱한 생각도 기록해 두세요. 막힌 문제를 다른 각도에서 풀 단서가 될 수 있습니다.','배운 내용을 말로 설명해 보세요. 어디를 더 공부하면 좋을지 선명해집니다.']
const paint=['#286749','#ae3929','#8b591f','#595e71','#25588f']
const groups=['함께할 사람을 고르는 힘','생각을 표현하는 힘','자원을 나누고 관리하는 힘','책임을 맡고 기준을 세우는 힘','배우고 이해하는 힘']
const actions=['혼자 정해도 되는 일과 함께 정할 일을 구분해 보세요.','구상에 머물던 아이디어를 짧은 글이나 시제품으로 옮겨 보세요.','여러 제안이 들어올 때 시간과 비용을 같은 표에 적어 보세요.','처음 맡을 때 역할의 범위와 마감일을 함께 정해 보세요.','배운 내용을 내 말로 정리해서 누군가에게 설명해 보세요.']
const force=['신약 쪽','중간 범위','신강 쪽']
const style=['먼저 기댈 곳을 찾고 한 걸음씩 나아가기','두 가지 가능성을 작게 시험하고 결정하기','쌓인 힘을 바깥으로 꺼내 나누기']
const habits=['한 번에 한 가지씩 새 일을 시작해 보세요.','평소 속으로만 하던 칭찬을 말로 건네 보세요.','정해진 시간에 반복할 작은 습관을 만들어 보세요.','손이 잘 가지 않는 물건과 오래된 약속을 정리해 보세요.','답을 서두르기 전에 이야기를 끝까지 들어 보세요.']
const places=['앞으로 키울 계획','가까운 관계와 일상','일과 사회생활','오랜 인연과 가족','올해의 목표','장기 계획','이달의 일정']
const meaning={천간합:'서로 다른 생각을 한 제안으로 묶어 보세요.',육합:'호흡이 맞는 한 사람과 작은 약속을 잡아 보세요.',삼합:'흩어진 역할을 한 가지 목표 아래 모아 보세요.',충:'기존 일정과 새 요구가 겹칠 수 있으니 조정할 여지를 남겨 두세요.',형:'자신에게 지나치게 엄격한 기준을 두고 있는지 살펴보세요.',삼형:'여러 요구를 한꺼번에 떠안기 전에 우선순위를 정하세요.',파:'익숙한 방식에서 자주 어긋나는 작은 부분을 찾아보세요.',해:'서로 당연하게 여기는 전제가 같은지 말로 확인해 보세요.'}
const chip=v=>namesFor(v)+' '+ko(v.pair)+' '+v.type
const namesFor=v=>v.ids.map(i=>names[i]).join('·')
const tags=arr=>arr.length?'<div class=chips>'+arr.map(v=>'<span>'+chip(v)+'</span>').join('')+'</div>':''
const focus=(arr,slot)=>arr.find(v=>v.ids.includes(slot))||arr.find(v=>v.ids.some(i=>i<4))||arr[0]
const story=v=>v?places[v.ids[0]]+'에 주목할 때입니다. '+meaning[v.type]:''
const stampDate=(ms,time=true)=>new Date(ms).toISOString().slice(0,time?16:10).replace('T',' ').replaceAll('-','.')
const ym=ms=>stampDate(ms).slice(0,7)
const sections=(title,body)=>'<details class=book><summary>'+title+'</summary>'+body+'</details>'
const termDate=ms=>stampDate(ms).slice(5)
function show(data,luck){
 const {pillars:p,clock,local,u,border}=data
 const {base,day,weights,count,total,strength,support,order,balance,visible,pattern,natal}=profile(p)
 const months=periods(),start=months[1].from,yearPair=months[1].year,decade=luck?.at(start)||''
 const role=c=>titles[ten(day,c)],stem=c=>ko(c)+E[element(c)]+'('+c+')'
 const annual=links([...p,yearPair,decade],4),main=focus(annual,2)
 const t=ten(day,yearPair[0]),read=themes[t],wealth=ten(day,hidden(yearPair[1])[0])
 const top=order.filter(k=>weights[k]===weights[order[0]]),dominant=top.map(k=>E[k]).join('·')
 const theme=main?({충:'변화에 여유를 두는 해',육합:'둘이서 길을 여는 해',천간합:'생각을 모아 뜻을 이루는 해',삼합:'여럿의 힘이 모이는 해',형:'스스로에게 여백을 주는 해',삼형:'우선순위를 바꾸는 해',해:'말로 마음을 확인하는 해',파:'익숙한 틀을 손보는 해'})[main.type]:read[0]
 const pace=['부탁할 일 하나를 미리 정해 두면 혼자 감당할 몫이 가벼워집니다.','작은 시도를 두 번 해 보고 더 잘 맞는 쪽을 남겨 보세요.','이미 익힌 것을 누군가에게 건네는 일이 다음 기회로 이어질 수 있습니다.']
 const lead=(main?story(main):actions[pattern>>1])+' '+pace[strength]
 const fig=(c,sub)=>`<strong style="color:${paint[element(c)]}">${c} <small>${ko(c)}</small></strong><em>${sub}</em>`
 const pillars=p.map((v,i)=>`<div class="pillar ${i===1?'self':''}">${names[i]}${v?fig(v[0],i===1?'나 · 일간':role(v[0]))+fig(v[1],role(hidden(v[1])[0])):'<p>—</p>미상'}</div>`).join('')
 const hiddenRows=p.map((v,i)=>v?`<p class=note><b>${names[i]} · ${ko(v[1])}</b>　${hidden(v[1]).map(c=>ko(c)+'('+role(c)+')').join(' · ')}</p>`:'').join('')
 const cyclesHTML=luck?cyclePanel(luck,p,start,months.at(-1).until,role):'<p class=sub>대운을 보려면 태어난 시간과 대운 계산 기준을 함께 선택해 주세요.</p>'
 const origin=visible?stem(visible)+'가 천간에도 나타나 이 글자를 우선했습니다.':'천간에 드러난 월지의 지장간이 없어 본기를 사용했습니다.'
 const explain=`<p>일간 ${stem(day)} 기준으로 지지 아래에는 본기의 십성을 표시합니다. 지장간은 본기부터 적었습니다.</p>${hiddenRows}<p><b>월지 ${ko(p[2][1])} · ${titles[pattern]} 중심</b><br>${origin} 월지에서 읽는 주제는 ${groups[pattern>>1]}입니다.</p><b>원국 안의 관계</b>${tags(natal)||'<p>표시 기준에 맞는 조합이 없습니다.</p>'}${natal.length?'<p>'+story(focus(natal,1))+'</p>':''}<p class=sub>천간합, 육합, 삼합, 충·형·파·해를 살핍니다. 삼합과 삼형은 세 글자가 모두 있을 때만 표시합니다. 합으로 오행이 바뀌는지는 판정하지 않습니다.</p>`
 const bars=weights.map((w,k)=>`<b style="color:${paint[k]}">${E[k]}　${count[k]}자</b><span><b style="width:${w/total*100}%;background:${paint[k]}"></b></span><b>${Math.round(w/total*100)}%</b>`).join('')
 const calc=`<p>왼쪽은 원국에 보이는 ${u?6:8}글자의 개수입니다. 막대는 일간 자신을 빼고 나머지 천간과 지지에 각 10점, 태어난 달의 지지에 20점을 준 비중입니다.</p><p>지지 점수는 지장간 개수에 따라 본기부터 10, 7·3 또는 6·3·1로 나눕니다. 표시 비율은 반올림합니다.</p><p>일간과 같은 ${E[base]} 및 일간을 돕는 ${E[(base+4)%5]}의 합이 ${(support*100).toFixed(1)}%입니다. 월하당은 40% 미만을 신약 쪽, 60% 초과를 신강 쪽으로 봅니다.</p><p>신약 쪽은 인성·비겁, 신강 쪽은 식상·재성·관성 중 비중이 낮은 오행부터 제안합니다. 이 가중치와 구간은 월하당의 간이 기준입니다. 격국이나 용신을 확정하는 방식은 아닙니다.</p>`
 const books=['일과 성취','재물과 생활','연애와 가까운 인연','배움과 진로','가족과 오래된 관계']
 const study=['혼자 끝낼 수 있는 짧은 과제를 정하고 완성 날짜를 적어 보세요.','비슷한 목표를 가진 사람과 한 달간 진행 상황을 나눠 보세요.','매주 같은 주제로 연습한 결과물을 한곳에 모아 보세요.','배운 내용을 처음 보는 사람이 이해할 수 있게 다시 써 보세요.','낯선 분야의 공개 수업에서 새로운 관심사를 찾아보세요.','기초 과정 하나를 골라 처음부터 끝까지 마쳐 보세요.','실전처럼 시간을 정해 놓고 어려운 과제에 도전해 보세요.','관심 있는 직무에서 요구하는 역량을 하나씩 확인해 보세요.','지금까지 관계없다고 생각한 두 분야에서 공통점을 찾아보세요.','먼저 그 길을 걸은 사람에게 구체적인 질문을 한 가지 건네 보세요.']
 const family=['한 사람이 도맡던 집안일을 돌아가며 해 보세요.','오래된 사진 속 장소를 함께 찾아가 보세요.','가족 모임에 드는 시간과 비용을 미리 이야기해 보세요.','가족 일정에 각자 꼭 지키고 싶은 날을 하나씩 표시해 보세요.','어른에게 어린 시절 이야기를 듣고 짧게 기록해 보세요.']
 const lines=[read[2],themes[wealth][3],read[4],study[pattern],family[ten(day,p[3][0])>>1]]
 const slots=[2,0,1,2,3]
 const readings=books.map((name,i)=>{
 const slot=slots[i],v=annual.find(a=>a.ids.includes(slot)),source=p[slot]?slot:2
 const c=i===3?hidden(p[2][1])[0]:p[source][0]
 const note=[titles[t],titles[wealth],titles[t],'월지 중심 '+titles[pattern],'연간 '+role(p[3][0])][i]+' / '+(v?chip(v):names[source]+' '+stem(c)+' · '+role(c))
 const action=v?meaning[v.type]:habits[element(c)]
 return sections(name,`<p>${lines[i]} ${action}</p><p class=note>풀이 근거　${note}</p>`)
 }).join('')
 out.innerHTML=`<div class=banner><div class=tag>2027 정미년　·　${role(yearPair[0])} · ${role(hidden(yearPair[1])[0])}</div><h2>${theme}</h2><p>${lead}</p></div>
 <div class=sub>양력 ${stampDate(clock,!u)}${u?' · 시간 미상':local!==clock?'<br>경도 보정 후 '+stampDate(local):' · 한국 표준시'}</div>
 ${u?'<p class=note>시주를 뺀 여섯 글자로 풀이합니다. '+(border?'절입 당일이라 정오를 기준으로 계산했습니다. 실제 출생 시각에 따라 연주·월주가 달라질 수 있습니다.':'태어난 시각에 따라 오행의 균형이 달라질 수 있습니다.')+'</p>':''}
 <h3>나의 사주 원국</h3><div class="row pillars">${pillars}</div>
 <p>나를 나타내는 글자는 <b>${stem(day)}</b>입니다. 태어난 달의 ${titles[pattern]}에서 ${groups[pattern>>1]}을 읽습니다.</p>
 ${sections('지장간 · 십성과 원국의 관계',explain)}
 <h3>오행의 균형</h3><div class=bars>${bars}</div><p>가장 비중이 큰 오행은 <b>${dominant}</b>입니다. 일간을 돕는 쪽의 비중은 ${(support*100).toFixed(1)}%로, <b>${force[strength]}</b>으로 풀이했습니다.</p>
 <div class=insight><b>${style[strength]}</b><br>${balance.length?'균형을 위해 살펴볼 오행은 '+balance.map(k=>E[k]).join('·')+'입니다. '+habits[balance[0]]:'한 오행을 따로 권하지 않습니다. '+actions[pattern>>1]}</div>
 ${sections('오행 비중과 신강·신약 계산법',calc)}
 <h3>정미년의 흐름</h3><p>${read[1]}</p><p class=note>입춘 ${termDate(start)}부터 정화(丁)는 ${titles[t]}, 미토(未)의 본기인 기토(己)는 ${titles[wealth]}입니다.</p>
 ${tags(annual)}${main?'<div class=sub>첫 화면에서 주목한 조합　'+chip(main)+'</div>':''}
 <h3>나의 대운</h3>${cyclesHTML}
 <h3>다섯 가지 운세첩</h3>${readings}
 <h3>열두 달의 흐름</h3><p class=sub>각 달의 절입부터 다음 절입 전까지입니다. 1월 소한부터 입춘 전까지는 병오년입니다.</p><div class=row id=months></div><div id=month aria-live=polite></div>
 <footer>전통 명리학을 바탕으로 쓴 오락용 해석입니다.</footer><button class=go id=homeBtn>야시장으로 돌아가기</button><button id=again>생년월일 다시 입력</button>`
 months.forEach(({term,from,until,pair,year},i)=>{
 const b=document.createElement('button');b.textContent=i+1+'월';$('#months').append(b)
 b.onclick=()=>{
 for(const el of $('#months').children)el.setAttribute('aria-pressed',el===b)
 const cycle=luck?.at(from)||'',hits=links([...p,year,cycle,pair],6),key=focus(hits,1)
 const note=key?story(key):actions[ten(day,hidden(pair[1])[0])>>1]
 $('#month').innerHTML=`<b>${term} · ${ko(pair)}월　${role(pair[0])}</b><p class=sub>${termDate(from)} ~ ${termDate(until)} 전</p><p>${advice[ten(day,pair[0])]} ${note}</p>${tags(hits)}<div class=sub>${ko(year)}년 ${cycle?'· '+ko(cycle)+' 대운 ':''}· 월지 본기 ${role(hidden(pair[1])[0])}</div>`
 }})
 $('#months').children[1].click()
 $('#homeBtn').onclick=returnHome
 $('#again').onclick=()=>{out.hidden=true;$('main').hidden=false;scrollTo(0,0)}
 stamp(0,theme,lead+' '+read[1])
 $('main').hidden=true;out.hidden=false;scrollTo(0,0)
}
function cyclePanel(luck,p,start,end,role){
 const current=luck.at(start)
 const idx=luck.entries.findIndex(x=>x.pair===current)
 const strip=luck.entries.slice(Math.max(0,idx-1),Math.max(0,idx-1)+4).map(x=>`<span class="${x.pair===current?'current':''}">${ym(x.from)}　${ko(x.pair)}</span>`).join('')
 const changes=luck.entries.filter(x=>x.from>start&&x.from<end)
 const linksNow=current?links([...p,'',current],5):[]
 return `<p>${luck.forward?'순행':'역행'} · 첫 대운은 출생 후 약 ${Math.floor(luck.months/12)}년 ${luck.months%12}개월부터입니다.</p><div class=chips>${strip}</div>
 ${current?`<p>2027년 입춘 기준 <b>${ko(current)}(${current}) 대운</b>입니다. 천간은 ${role(current[0])}, 지지 본기는 ${role(hidden(current[1])[0])}입니다. ${advice[titles.indexOf(role(current[0]))]}</p>${tags(linksNow)}`:'<p>입춘 기준 첫 대운이 시작되기 전입니다.</p>'}
 ${changes.map(x=>'<p class=note>'+ym(x.from)+' 무렵부터 '+ko(x.pair)+' 대운이 시작됩니다.</p>').join('')}
 <div class=sub>절입까지의 시간 차를 3일당 1년으로 환산했습니다. 시작 월은 근삿값이며 해당 월 초부터 적용합니다.</div>`
}
