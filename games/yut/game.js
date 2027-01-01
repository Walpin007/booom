'use strict';
const $ = s => document.querySelector(s);
const decks = [
 ['재물운','올해 내 곳간에는 어떤 복이 들까요?',[
 '되찾은 엽전|잊었던 적립금이나 묵혀 둔 물건에서 작은 여윳돈을 발견할 수 있어요.',
 '첫 저금의 기쁨|동전 한 닢을 모으듯 작게 시작해 보세요. 모으는 재미가 먼저 찾아옵니다.',
 '든든한 살림|자주 쓰는 것과 가끔 쓰는 것이 눈에 들어옵니다. 지갑에도 여유가 생기겠어요.',
 '재주가 여는 곳간|가볍게 즐기던 취미를 눈여겨보는 사람이 생깁니다. 작은 부탁이 반가운 기회가 되겠어요.',
 '풍성한 결실|오래 공들인 일에 반가운 보답이 따릅니다. 기쁜 날을 함께할 사람도 곁에 있겠어요.',
 '뜻밖의 선물|예상하지 못한 곳에서 고마운 선물이 찾아옵니다. 나누는 즐거움까지 누려 보세요.']],
 ['인연운','어떤 마음이 내 곁에 머물까요?',[
 '다시 닿은 안부|문득 생각나는 사람이 있나요? 짧은 안부가 끊어졌던 대화를 다시 이어 줍니다.',
 '첫마디의 온기|먼저 건넨 인사 한마디가 오래 기억됩니다. 익숙한 길에서 새 인연을 만나겠어요.',
 '나란히 걷는 마음|함께 걷고 밥을 먹는 평범한 시간이 소중한 추억이 됩니다. 약속 하나를 잡아 보세요.',
 '한 뼘 가까이|미뤄 둔 속마음을 꺼낼 때입니다. 생각보다 가까운 곳에 내 편이 있어요.',
 '깊어지는 인연|오랜 시간을 함께한 사람의 새로운 매력을 발견합니다. 고맙다는 말을 아끼지 마세요.',
 '마음을 잇는 실|취향이 꼭 맞는 사람과 밤 깊도록 웃을 일이 생깁니다. 작은 초대에 응해 보세요.']],
 ['직장운','일터에서는 어떤 길이 열릴까요?',[
 '다시 온 제안|한때 접어 둔 아이디어가 다시 주목받습니다. 그때의 메모를 꺼내 보세요.',
 '배움의 첫날|낯선 도구 하나가 일하는 방식을 바꿉니다. 쉬운 일 하나부터 써 보세요.',
 '신뢰가 쌓이는 해|꾸준히 지킨 작은 약속들이 동료의 믿음으로 돌아옵니다. 함께 일할 맛이 나겠어요.',
 '빛나는 한 수|모두가 익숙해진 불편을 발견합니다. 당신이 바꾼 작은 절차가 팀의 시간을 아껴 줍니다.',
 '공이 드러나는 날|보이지 않던 수고를 알아주는 사람이 생깁니다. 올해 해낸 일을 한 줄씩 남겨 보세요.',
 '더 넓은 무대|새 역할을 맡아 실력을 펼칠 기회가 옵니다. 든든한 동료와 첫걸음을 내디뎌 보세요.']],
 ['건강운','나를 돌보는 데 무엇이 좋을까요?',[
 '한 박자 쉬어가기|달력에 나만의 빈칸을 만들어 보세요. 느긋한 오후가 반가운 선물이 됩니다.',
 '작은 기지개|아침에 창문을 열고 가볍게 기지개를 켜 보세요. 산뜻한 하루를 여는 작은 의식입니다.',
 '고른 하루의 리듬|식사와 쉬는 시간에 나만의 리듬이 생깁니다. 무리 없이 즐길 수 있는 일상을 찾아보세요.',
 '산책의 즐거움|늘 지나던 길을 조금 돌아가 보세요. 걷는 동안 계절이 바뀌는 즐거움을 만납니다.',
 '함께하는 활력|좋아하는 사람과 몸을 움직이는 시간이 늘어납니다. 함께 웃을 수 있는 놀이를 골라 보세요.',
 '기운찬 사계절|몸을 움직이는 재미에 푹 빠지는 해입니다. 신나는 날에도 쉬어 가는 여유를 챙기세요.']],
 ['소망운','이루고 싶은 소원 하나를 떠올려 보세요.',[
 '다시 꺼낸 꿈|잠시 미뤄 두었던 꿈에 마음이 갑니다. 지금의 나에게 맞게 소원을 다시 써 보세요.',
 '첫걸음의 힘|소원에 날짜 하나를 붙여 보세요. 멀게만 보이던 꿈의 첫걸음이 눈앞에 놓입니다.',
 '차곡차곡 쌓인 힘|작은 실천을 꾸준히 이어 갈 힘이 생깁니다. 달력에 쌓인 표시가 뿌듯하겠어요.',
 '길이 보이는 때|막연하던 바람이 구체적인 계획으로 바뀝니다. 먼저 해 본 사람에게 이야기를 들어 보세요.',
 '가까워진 소망|오래 바라던 일에 반가운 진전이 생깁니다. 함께 기뻐할 사람에게 소식을 전해 보세요.',
 '소원등이 뜨는 밤|혼자서는 멀게 느껴졌던 꿈에 동행이 생깁니다. 마음속 바람을 말로 꺼내 보세요.']],
 ['기회운','어디에서 반가운 소식이 올까요?',[
 '다시 열리는 문|한 번 놓쳤던 기회가 다른 모습으로 돌아옵니다. 예전에 받은 연락을 살펴보세요.',
 '작은 초대장|가벼운 모임에서 흥미로운 이야기를 듣게 됩니다. 궁금한 것이 있다면 한마디 건네 보세요.',
 '가까운 귀인|늘 곁에 있던 사람이 뜻밖의 길을 알려 줍니다. 고민 한 가지를 함께 나눠 보세요.',
 '낯선 길의 발견|평소와 다른 길에서 새로운 관심사를 만납니다. 잠시 발걸음을 멈춰도 좋겠어요.',
 '때맞춘 소식|필요한 순간에 기다리던 소식이 도착합니다. 그동안 준비한 것을 꺼낼 차례입니다.',
 '활짝 열린 대문|뜻밖의 만남으로 선택의 폭이 넓어집니다. 가장 마음이 뛰는 일부터 살펴보세요.']]
];
const names=['빽도','도','개','걸','윷','모'];
const blessings=[
 '쌓아 온 정성이 결실을 맺고, 함께 나눌 기쁨도 커지는 해입니다.',
 '사람과 사람이 이어지며, 평범한 하루가 따뜻한 추억으로 남는 해입니다.',
 '차근차근 익힌 솜씨가 빛을 발하고, 일터에서 내 자리가 넓어지는 해입니다.',
 '내 속도에 맞춰 하루를 보내며, 좋아하는 일을 오래 즐기는 해입니다.',
 '마음속에 간직한 소망이 일상 속 작은 실천으로 자라나는 해입니다.',
 '뜻밖의 반가운 소식이 찾아오고, 새 길을 함께할 사람을 만나는 해입니다.'
];
const intro=$('#home'),play=$('#play'),end=$('#end'), action=$('#primary'),tray=$('#tray'),reveal=$('#reveal');
const ctx=$('canvas').getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let state='home',historyList=[],poses=[],owner=null,frameId=0;
const pi=Math.PI,sin=Math.sin,cos=Math.cos;
const clamp=x=>Math.max(0,Math.min(x,1));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function rank(f){
 const k=f.filter(Boolean).length;
 return k===0?5:k===1&&f[0]?0:k;
}
function screen(mode){
 intro.hidden=mode!=='home';play.hidden=mode!=='play';end.hidden=mode!=='end';action.hidden=!end.hidden;
}
function button(mode,label){
 action.dataset.mode=mode;
 action.textContent=label;
}
function home(){
 cancelAnimationFrame(frameId);
 historyList=[];poses=[];owner=null;state='home';screen('home');
 button('home','시작하기');
}
function progress(index,done){
 $('#progress').innerHTML=decks.map((_,i)=>'<i class="'+(i<index||i===index&&done?'done':i===index?'now':'')+'"></i>').join('')+'<b>'+(index+1)+' / '+decks.length+'</b>';
}
function hint(text){
 const box=$('#info');
 box.hidden=false;
 const detail=document.createElement('small');
 detail.textContent=text;
 box.replaceChildren(document.createTextNode(decks[historyList.length][1]),detail);
}
function category(){
 const n=historyList.length;
 $('#category').textContent=decks[n][0];progress(n,false);
 reveal.hidden=true;tray.disabled=false;
}
function ready(){
 screen('play');state='ready';category();
 hint('윷이나 버튼을 꾹 누르고 있다가 손을 떼세요');
 button('ready','윷 던지기');
 draw([[230,784,-.65],[587,773,.65],[354,1007,.69],[730,985,-.7]].map(([x,y,angle],i)=>({
  x,y,angle,roll:i===0||i===3?0:pi,tilt:.39,lift:0,size:1.06
 })));
}
function commitThrow(faces){
 const n=historyList.length, r=rank(faces);
 const [title,msg]=decks[n][2][r].split('|');
 historyList.push({r,title,msg});
 state='reading';tray.disabled=true;
 $('#leave').disabled=false;
 $('#info').hidden=true;
 reveal.querySelector('h3').innerHTML='<span class="stamp">'+names[r]+'</span>'+title;
 reveal.querySelector('p').textContent=msg;
 reveal.hidden=false;progress(n,true);
 if(historyList.length===decks.length)button('finish','종합 운세 보기');
 else button('next',decks[n+1][0]+' 던지기');
}
function finish(){
 state='end';screen('end');
 const best=historyList.reduce((a,p,i)=>p.r>historyList[a].r?i:a,0);
 const lucky=historyList.filter(p=>p.r>=4).length;
 $('#blessing').textContent=lucky>=4?'여러 갈래의 복이 한데 모이는 해입니다. 기쁜 일을 나눌수록 복이 커집니다.':
 historyList.filter(p=>p.r===0).length>=2?'잊고 지낸 인연과 미뤄 둔 꿈을 다시 만나는 해입니다. 반갑게 맞이해 보세요.':blessings[best];
 $('#rows').innerHTML=historyList.map(({r,title},i)=>'<div class="row"><span>'+decks[i][0]+'</span><span class="stamp">'+names[r]+'</span><span>'+title+'</span></div>').join('');
}
// Each grab takes ownership of the currently visible poses, including mid-flight.
function grab(input){
 if(owner!==null||state==='home'||state==='end'||$('#confirm').open)return false;
 if(state==='reading'){
  if(historyList.length===decks.length)return false;
  category();
 }
 cancelAnimationFrame(frameId);
 owner=input;state='holding';
 $('#leave').disabled=true;
 button('held','손을 떼면 던져요');
 hint('누르고 있는 동안 윷이 계속 돌아갑니다');
 const start=performance.now(),source=poses;
 function spin(now){
  if(state!=='holding'||owner!==input)return;
  const sec=Math.max(0,(now-start)/1000),f=smooth(clamp(sec/.26));
  const speed=reduced.matches ? 0.18:1;
  draw(source.map((p,i)=>{
   const phase=sec*speed*(3.45+i*.15)+i*1.59;
   return {
    x:lerp(p.x,260+147*i+31*sin(phase),f),
    y:lerp(p.y,893+72*cos(phase),f),
    angle:lerp(p.angle,(i-1.5)*.16+.24*sin(phase*1.3),f),
    tilt:lerp(p.tilt,.3+.55*sin(phase*1.5),f),
    roll:p.roll+sec*(10.8+i*1.4)*speed,
    lift:lerp(p.lift,128+30*sin(phase),f),size:lerp(p.size,1,f)
   };
  }));
  frameId=requestAnimationFrame(spin);
 }
 frameId=requestAnimationFrame(spin);
 return true;
}
function release(input){
 if(owner!==input||state!=='holding')return;
 owner=null;cancelAnimationFrame(frameId);
 state='air';
 button('air','다시 굴리기');
 hint('윷이 멈추기 전에 다시 누르면 한 번 더 굴려요');
 const seed=crypto.getRandomValues(new Uint8Array(9));
 const faces=[1,2,4,8].map(mask=>!!(seed[0]&mask));
 const source=poses,start=performance.now();
 const targets=source.map((p,i)=>{
  const flat=faces[i]?pi:0;
  return {
   x:[206,394,582,764][i]+(seed[i+1]/255-.5)*29,
   y:[752,795,720,782][i]+(seed[i+5]/255-.5)*32,
   angle:[-.34,.13,.32,-.2][i]+(seed[i+1]/255-.5)*.21,
   tilt:.41,roll:flat+2*pi*(Math.ceil((p.roll-flat)/(2*pi))+(reduced.matches?0:2+i%2)),
   size:.91,lift:0
  };
 });
 const duration=reduced.matches?950:1370;
 function fall(now){
  if(state!=='air')return;
  const t=clamp((now-start)/duration);
  draw(source.map((p,i)=>{
   const goal=targets[i],hit=.735+.022*i;
   const u=clamp(t/hit),travel=1-(1-u)**1.45;
   const bounce=clamp((t-hit)/(1-hit));
   const rebound=Math.abs(sin(bounce*pi*2))*(1-bounce)**1.7;
   const arc=4*u*(1-u),dir=i%2?1:-1,amp=reduced.matches ? 0.12:1;
   const offset=Math.min(382,Math.min(p.y,goal.y)-262);
   return {
    x:lerp(p.x,goal.x,travel)+[1,-1,1,-1][i]*(arc*20+rebound*7)*amp,
    y:lerp(p.y,goal.y,travel),
    angle:lerp(p.angle,goal.angle,travel)+dir*(arc*1.22+rebound*.2)*amp,
    tilt:lerp(p.tilt,goal.tilt,travel)+sin(2*pi*u)*.7*amp,
    roll:lerp(p.roll,goal.roll,travel)+rebound*.74*amp,
    lift:Math.min(lerp(p.y,goal.y,travel)-321,p.lift*(1-u)+amp*(offset*arc+rebound*86)),
    size:lerp(p.size,goal.size,travel)
   };
  }));
  if(t<1)frameId=requestAnimationFrame(fall);
  else commitThrow(faces);
 }
 frameId=requestAnimationFrame(fall);
}
function isNavigation(){
 return state==='home'||(state==='reading'&&historyList.length===decks.length);
}
for(const node of [action,tray]){
 node.oncontextmenu=e=>e.preventDefault();
 node.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||isNavigation())return;
  if(grab(e.pointerId)){
   e.preventDefault();
   try{node.setPointerCapture(e.pointerId)}catch{}
  }
 };
 node.onlostpointercapture=e=>release(e.pointerId);
 node.onkeydown=e=>{
  if(!['Space','Enter'].includes(e.code)||isNavigation())return;
  e.preventDefault();
  if(!e.repeat)grab(e.code);
 };
 node.onclick=e=>{
  if(isNavigation()){
   if(node===action)state==='home'?ready():finish();
  }else if(e.detail===0&&grab('accessible'))release('accessible');
 };
}
window.addEventListener('pointerup',e=>release(e.pointerId),true);
window.addEventListener('pointercancel',e=>release(e.pointerId),true);
window.addEventListener('keyup',e=>release(e.code));
window.addEventListener('blur',()=>release(owner));
document.addEventListener('visibilitychange',()=>{if(document.hidden)release(owner)});
$('#leave').onclick=()=>$('#confirm').showModal();
$('#stay').onclick=()=>$('#confirm').close();
$('#quit').onclick=()=>{$('#confirm').close();home()};
$('#again').onclick=home;
// Cross-section of a half-round stick, viewed slightly from the end.
function stick(c,roll,tilt,marked){
 const radius=43,length=306,half=length*cos(tilt)/2;
 const point=x=>[radius*x*cos(roll),radius*x*sin(roll)*sin(tilt)];
 const edge=a=>[radius*sin(a+roll),-radius*cos(a+roll)*sin(tilt)];
 const fill=(vertices,color,stroke=color,w=.9)=>{
  c.beginPath();for(const v of vertices)c.lineTo(...v);c.closePath();
  c.fillStyle=color;c.fill();c.strokeStyle=stroke;c.lineWidth=w;c.stroke();
 };
 const off=([x,y],d)=>[x,y+d];
 const path=Array.from({length:41},(_,i)=>edge(pi*(i/40-.5)));
 const cap=tilt>0?half:-half;
 const quad=(p,q)=>[off(p,-half),off(q,-half),off(q,half),off(p,half)];
 const pigment=(a)=>{const v=.65+.30*cos(a+.52)+.10*Math.pow(Math.max(0,cos(a+.53)),9);return 'rgb('+[250,172,85].map(x=>Math.round(x*v)).join(',')+')'};
 for(let i=0;i<40;i++){
  const a=(i/40-.5)*pi;
  if(cos(roll+a+pi/80)<0)continue;
  const p=path[i],q=path[i+1];
  fill(quad(p,q),pigment(roll+a));
  c.strokeStyle=i%4?'rgba(92,44,14,.22)':'rgba(255,242,176,.44)';c.lineWidth=1.15;c.beginPath();
  c.moveTo(p[0],p[1]-half*(.85+.15*cos(i)));c.bezierCurveTo(p[0]+sin(i)*6,-32,p[0]+cos(i)*4,59,p[0],p[1]+half*(.86+.13*sin(i)));c.stroke();
  if(i%3===0){
   c.beginPath();c.moveTo(p[0]+.4,p[1]-half*.9);
   c.lineTo(q[0],p[1]-half*.3);c.stroke();
  }
 }
 if(cos(roll)<0){
  const [p,q]=[path[0],path[40]];
  const wood=c.createLinearGradient(p[0],0,q[0],0);
  wood.addColorStop(0,'#daa365');wood.addColorStop(.06,'#ffdfaa');wood.addColorStop(.64,'#f9d098');wood.addColorStop(1,'#e9ae71');
  fill(quad(p,q),wood,'#a86328',1.8);
  for(let j=0;j<45;j++){
   const [x,y]=point((j-22)/22);c.beginPath();
   c.moveTo(x,y-half*(.68+.32*cos(j)));c.bezierCurveTo(x+3*sin(j),y-40,x+sin(j)*6,y+60,x,y+half*(.78+.22*sin(j)));
   c.strokeStyle=j%3?'#b867243c':'#fff4dd99';c.lineWidth=1.7;c.stroke();
  }
  if(marked){
   c.fillStyle='#af2b16';c.beginPath();c.ellipse(0,-half*.71,9*Math.abs(cos(roll)),9,0,0,2*pi);c.fill();
  }
 }
 if(cos(roll)>0){
  c.lineCap='round';c.lineWidth=10.5;c.strokeStyle='#482519';
  for(const y of [-80,0,80])for(const d of [-1,1]){
   c.beginPath();
   for(let j=-8;j<=8;j++){
    const a=j/16;if(cos(roll+a)<0)continue;
    const p=edge(a);c.lineTo(p[0],p[1]+y+(j*2*d+sin(j*.6+y)*.65)*cos(tilt));
   }c.stroke();
  }
 }
 const endwood=c.createLinearGradient(-radius,cap,radius,cap);
 endwood.addColorStop(0,'#864325');endwood.addColorStop(.66,'#b67036');endwood.addColorStop(1,'#7b3b1e');
 fill(path.map(p=>off(p,cap)),endwood,'#79461f',1.7);
 for(let j=1;j<5;j++){
  c.beginPath();for(const p of path)c.lineTo(p[0]*j/5,cap+p[1]*j/5);
  c.lineWidth=1;c.strokeStyle='#7747226b';c.stroke();
 }
}
function draw(next){
 poses=next;
 ctx.clearRect(0,0,960,1246);
 for(const p of poses){
  ctx.save();
  ctx.translate(p.x-13-p.lift*.09,p.y+16);ctx.rotate(p.angle);
  const shade=ctx.createRadialGradient(0,0,0,0,0,1);
  const strength=.37/(1+p.lift/140);
  shade.addColorStop(0,'rgba(59,32,15,'+strength+')');
  shade.addColorStop(.54,'rgba(68,40,20,'+strength*.78+')');
  shade.addColorStop(1,'rgba(84,54,35,0)');
  ctx.scale(p.size*(69+p.lift*.09),p.size*204);
  ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 const order=[0,1,2,3].sort((a,b)=>(poses[a].lift-poses[b].lift)||(poses[a].y-poses[b].y));
 for(const i of order){
  const p=poses[i],scale=p.size*(1+p.lift*.00058);
  ctx.save();
  const edge=161*scale;
  ctx.translate(Math.max(edge,Math.min(960-edge,p.x)),p.y-p.lift);ctx.scale(scale,scale);ctx.rotate(p.angle);
  stick(ctx,p.roll,p.tilt,i===0);
  ctx.restore();
 }
}
$('#save').onclick=async()=>{
 const page=document.createElement('canvas');page.width=1080;page.height=1600;
 const c=page.getContext('2d'),bg=new Image();bg.src='courtyard.webp';await Promise.all([bg.decode(),document.fonts.ready]);
 c.fillStyle='#fdf4e9';c.fillRect(0,0,1080,1600);
 c.drawImage(bg,0,0,1080,1600);

 c.textAlign='center';
 function ink(str,x,y,size,color='#302018'){c.fillStyle=color;c.font=size+'px Bok,serif';c.fillText(str,x,y,900)}
 ink('2027 새해 윷점',540,154,62,'#7d291c');
 c.lineWidth=4;c.strokeStyle='#28190e';ink('복 한 판',540,298,160);c.strokeText('복 한 판',540,298);
 historyList.forEach(({r,title},i)=>{
  const y=724+i*95;
  ink(decks[i][0],212,y,68);ink(names[r],452,y,70,'#a92f20');ink(title,755,y,56);
  c.fillStyle='#bba385';c.fillRect(100,y+29,880,1);
 });
 const [first,...rest]=$('#blessing').textContent.replace(/(, |다\. )/,'$1|').split('|');
 ink(first,540,1322,56,'#872b20');ink(rest.join(''),540,1392,56,'#872b20');
 const image=page.toDataURL('image/png');
 $('#preview img').src=image;
 $('#preview a').href=image;
 $('#preview').showModal();
};
$('#close').onclick=()=>$('#preview').close();
