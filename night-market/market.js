const $=s=>document.querySelector(s),market=$('#market'),street=$('#street'),map=$('#map'),dialog=$('#stall'),house=$('#house')
const shops=[
 ['월하당','사주 · 종합운',50,23],
 ['황금상회','재물운',16.45,26,'복전을 던져 새해의 재물운을 살펴보세요.','coin',['福 던지기'],[
 ['앞면 · 모이는 복','작게 시작한 습관이 결실을 맺는 해입니다. 한 달에 한 번, 아낀 돈으로 무엇을 하고 싶은지 적어 보세요.'],
 ['뒷면 · 흐르는 복','가까운 사람과 나눈 시간이 오래 남는 해입니다. 소중한 사람에게 대접할 따뜻한 한 끼를 계획해 보세요.']]],
 ['월하정','인연운',83.55,26,'새해에 이어 가고 싶은 인연을 떠올리며 실타래를 고르세요.','thread',['結 다홍','緣 자주','心 연분홍'],[
 ['다홍실 · 다시 잇는 사이','문득 떠오른 이름이 있나요? 함께 웃었던 날의 사진 한 장을 찾아 안부를 건네 보세요.'],
 ['자줏실 · 깊어지는 인연','짧은 만남이 오래 이어질 수 있습니다. 다음에 만날 날을 먼저 제안해 보세요.'],
 ['분홍실 · 뜻밖의 공감','가벼운 취미 이야기가 마음을 여는 열쇠입니다. 요즘 가장 즐거웠던 일을 들려주세요.']]],
 ['출세당','직장운',12.45,65,'일과 배움에 관한 고민을 떠올리며 대나무 제비를 뽑아 보세요.','stick',['一 첫째','二 둘째','三 셋째'],[
 ['첫째 패 · 등용','새 역할을 맡을 기회가 보입니다. 그동안 해낸 일 중 자랑하고 싶은 한 가지를 정리해 두세요.'],
 ['둘째 패 · 동행','멀리 가려면 동료의 경험을 빌릴 때입니다. 혼자 풀던 문제를 다른 시선으로 바라보세요.'],
 ['셋째 패 · 결실','미뤄 둔 일의 마지막 한 조각에 힘을 써 보세요. 완성한 작업 하나가 다음 도전의 밑거름이 됩니다.']]],
 ['약초방','건강운',37.45,65,'향을 떠올리며 약재 하나를 골라 올해의 생활 습관을 읽어 보세요.','herb',['梅 매실','桂 계피','菊 국화'],[
 ['매실 · 아침의 리듬','바쁜 하루에도 나만의 시작을 만들어 보세요. 창문을 열고 계절의 냄새를 느끼는 잠깐이면 충분합니다.'],
 ['계피 · 느긋한 저녁','달력에 빈칸을 남길수록 좋은 해입니다. 일주일에 하루는 약속 없는 저녁을 즐겨 보세요.'],
 ['국화 · 계절 산책','같은 길도 계절마다 표정이 달라집니다. 가까운 산책길에서 매달 한 장씩 사진을 남겨 보세요.']]],
 ['별빛공방','행운의 물건',62.45,65,'오늘 밤 눈길이 머무는 별을 골라 보세요.','star',['✧ 새벽별','✦ 저녁별','✶ 북극성'],[
 ['새벽별 · 작은 수첩','깨어나자마자 떠오른 아이디어를 담아 두세요. 어느 날 메모 두 줄이 하나의 계획으로 이어질지 모릅니다.'],
 ['저녁별 · 푸른 찻잔','하루에 한 번, 찻잔이 비워질 때까지는 누구의 재촉도 받지 않는 시간을 누려 보세요.'],
 ['북극성 · 은빛 열쇠고리','열쇠를 쥘 때마다 올해의 목표를 한 번 떠올려 보세요. 바쁜 날에도 방향을 잃지 않도록요.']]],
 ['수상한 골목','비밀 운세',87.45,65,'골목 끝에 주인 없는 상자 세 개가 놓여 있습니다. 하나만 열어 보세요.','box',['壹 나무함','貳 옥함','參 비단함'],[
 ['낡은 승차권','익숙한 길에서 한 정거장 먼저 내리는 날, 좋아하게 될 풍경을 발견할지도 모릅니다.'],
 ['이름 없는 편지','그동안 고마움을 전하지 못한 사람이 있나요? 올해 첫 편지는 그 사람에게 보내 보세요.'],
 ['작은 청동 거울','연말의 나에게 한 줄 남겨 보세요. 새해 마지막 밤에 다시 읽으면 뜻밖의 변화를 발견할 거예요.']]]
]
const records=Array(7).fill(null),signs=[]
let busy=false
function update(){
 const n=records.filter(Boolean).length
 signs.forEach((el,i)=>el.classList.toggle('done',!!records[i]))
 $('#stamps').innerHTML=records.map(v=>'<span class="'+(v?'lit':'')+'"></span>').join('')+'　'+n+' / 7'
 $('#hint').textContent=n===7?'일곱 곳의 도장을 모았습니다':street.scrollWidth>street.clientWidth+2?'좌우로 밀어 가게를 찾으세요':'가게 간판을 눌러 입장하세요'
 $('#scrollBtn').textContent=n===7?'두루마리 펼치기':'운세 두루마리'
}
export function stamp(i,title,body,extra=''){records[i]={title,body,extra};update()}
let pos=0
export function returnHome(){
 house.hidden=true;market.hidden=false;street.scrollLeft=pos;scrollTo(0,0);update()
}
function modal(title,html){
 dialog.innerHTML='<button class=close aria-label="닫기">×</button><div class=seal>丁未　·　2027</div><h2 id=shopTitle>'+title+'</h2>'+html
 dialog.querySelector('.close').onclick=()=>dialog.close()
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function directory(){
 modal('야시장 안내',shops.map(([name,type],i)=>`<button class=list data-i="${i}"><b>${name}</b>　${type}<span>${records[i]?'방문 완료':'입장'}</span></button>`).join(''))
 dialog.querySelectorAll('.list').forEach(b=>b.onclick=()=>visit(+b.dataset.i))
}
function result(i){
 const item=records[i]
 modal(shops[i][0],`<hr><h3 style="border:0;padding:0">${item.title}</h3><p>${item.body}</p><div class=seal>방문 도장　印</div><button class=go>야시장으로 돌아가기</button><button class=minor>운세 두루마리</button>`)
 dialog.querySelector('.go').onclick=()=>dialog.close()
 dialog.querySelector('.minor').onclick=scrollBook
}
function visit(i){
 if(busy)return
 const [name,type,x,y,help,kind,options,results]=shops[i]
 if(!i){
 dialog.close();pos=street.scrollLeft;market.hidden=true;house.hidden=false;window.paint();scrollTo(0,0);return
 }
 if(records[i])return result(i)
 const colors=kind==='thread'?['#c33130','#832461','#df7788']:['#964735','#2b685e','#783953']
 modal(name,`<div class=sub>${type} · 재미로 보는 체험 운세</div><p>${help}</p><div class=choices>${options.map((v,j)=>`<button class="choice ${kind}" style="--tone:${colors[j]}"><span>${v.split(' ')[0]}</span>${v.split(' ')[1]}</button>`).join('')}</div><footer>한 번 고른 결과는 이번 방문 동안 유지됩니다.</footer>`)
 dialog.querySelectorAll('.choice').forEach((button,j)=>button.onclick=()=>{
 if(busy)return
 busy=true
 const index=kind==='thread'||kind==='herb'||kind==='star'?j:Math.floor(Math.random()*results.length)
 button.classList.add('pick')
 dialog.querySelectorAll('.choice').forEach(b=>{if(b!==button)b.style.opacity='.3'})
 stamp(i,...results[index])
 setTimeout(()=>{busy=false;if(dialog.open&&dialog.contains(button))result(i)},650)
 })
}
function scrollBook(){
 const done=records.every(Boolean)
 modal(done?'2027 운세 두루마리':'나의 운세 두루마리',`<p>${done?'일곱 곳의 이야기가 모두 담겼습니다.':(7-records.filter(Boolean).length)+'곳을 더 방문하면 완성됩니다.'}</p>`+records.map((v,i)=>v?`<div class=entry><div class=sub>${shops[i][0]} · ${shops[i][1]}</div><b>${v.title}</b><p>${v.body}</p></div>`:`<button class=list data-i="${i}">${shops[i][0]}<span>방문하기</span></button>`).join('')+'<button class=go>야시장으로 돌아가기</button><footer>새로고침하면 이번 방문 기록이 초기화됩니다.</footer>')
 dialog.querySelectorAll('.list').forEach(b=>b.onclick=()=>visit(+b.dataset.i))
 dialog.querySelector('.go').onclick=()=>dialog.close()
}
shops.forEach(([name,type,x,y],i)=>{
 const el=document.createElement('button');el.className='shop';el.innerHTML='<b>'+name+'</b><span>'+type+'</span>'
 el.style.left=x+'%';el.style.top=y+'%';el.onclick=()=>visit(i);map.append(el);signs.push(el)
})
for(let i=0;i<86;i++){
 const flake=document.createElement('em'),size=1+Math.random()*3
 flake.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;animation-duration:${6+Math.random()*11}s;animation-delay:-${Math.random()*18}s;opacity:${Math.random()*.7+.25}`
 $('#snow').append(flake)
}
$('#directory').onclick=directory;$('#scrollBtn').onclick=scrollBook;$('#back').onclick=returnHome
function center(){if(!market.hidden){street.scrollLeft=(street.scrollWidth-street.clientWidth)/2;update()}}
center();window.addEventListener('resize',center)
