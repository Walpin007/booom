// Local coordinates follow the 900 by 600 reference artwork.
const host=document.getElementById('crowd'), market=document.getElementById('market')
const screen=document.createElement('canvas')
host.attachShadow({mode:'open'}).append(screen)
screen.width=1800;screen.height=1200
screen.style.cssText='display:block;width:100%;height:100%;pointer-events:none'
const ctx=screen.getContext('2d')
ctx.scale(2,2)
ctx.imageSmoothingEnabled=false
const dyes=[
 ['#63183b','#ca2942','#ff6370'],['#14244c','#27498a','#6785dc'],
 ['#441f57','#8d458d','#ed95cf'],['#115056','#177e82','#65d7c7'],
 ['#833654','#df6088','#ffc5c9'],['#683331','#b76939','#ffc165'],
 ['#3d2a5a','#63589c','#b0a4f4'],['#55354b','#bc8b83','#ffe7c8']]
const ink='#170f29',skin='#ffdaac',shade='#dc8c70',gold='#ffc861',white='#fff0d8'
const cache=new Map()
function sprite(style,color,step,hand,bow,blink){
 const id=[style,color,step,hand,bow,blink].join()
 if(cache.has(id))return cache.get(id)
 const c=document.createElement('canvas');c.width=40;c.height=42
 const g=c.getContext('2d')
 g.translate(19,40)
 const [dark,mid,light]=dyes[color],girl=['bun','child','fur','lady'].includes(style),hat=['gat','elder'].includes(style)
 function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function oval(x,y,w,h,col){
 for(let i=0;i<h;i++){let r=Math.round(w*Math.sqrt(1-Math.pow((2*i+1)/h-1,2))/2);box(x-r,y+i,2*r,1,col)}
 }
 function sleeve(x,y,raised){
 const dx=raised?1:-1
 for(let i=0;i<6;i++){
 const xx=x+Math.round(i*.7),yy=y-i*dx
 box(xx-2,yy-2,6,6,ink);box(xx-1,yy-1,4,4,dark);box(xx-1,yy-1,4,2,light);box(xx,yy,3,2,mid)
 }
 box(x+2,y-5*dx,5,2,white)
 const end=y-7*dx
 box(x+3,end-1,5,5,ink);box(x+4,end,3,3,skin)
 }
 for(const side of [-1,1]){
 const px=side*(step===0?2:4),py=step===side?-1:0
 box(px-2,py-5,4,4,white);box(px-2,py-2,6,3,ink);box(px+1,py-2,2,1,'#847188')
 }
 const lift=step===0?0:-1
 g.translate(0,lift)
 const bodyY=bow?2:0
 for(let i=0;i<14;i++){
 const r=4+Math.floor(i*(girl?.39:.25)),x=bow?Math.round((14-i)*.27):0
 const y=-16+i
 box(x-r-1,y,2*r+2,1,ink);box(x-r,y,2*r,1,dark)
 box(x-r+2,y,r+2,1,mid);box(x+3,y,Math.max(1,r-4),1,light)
 if(i>6){box(x-2,y,1,1,light);box(x-4,y,1,1,dark)}
 }
 box(-8,-3,16,1,ink);box(-5,-4,10,1,light)
 g.translate(bow?4:0,bodyY)
 box(-5,-18,10,6,mid);box(-5,-17,3,5,light)
 for(let i=0;i<5;i++){box(i-2,-18+i,2,1,white);box(5-i,-18+i,1,1,white)}
 box(-5,-12,11,2,dark);box(1,-12,3,2,gold);box(2,-10,1,4,gold)
 if(hand>0)sleeve(4,-16,hand===2)
 else {box(5,-14,2,5,ink);box(5,-14,1,4,light)}
 g.translate(bow?2:0,bow?1:0)
 if(girl){oval(-6,-31,9,9,ink);oval(-6,-30,6,4,'#45304a')}
 oval(0,-32,18,16,ink);oval(1,-29,15,13,ink);oval(1,-28,13,11,shade);oval(2,-28,12,10,skin)
 box(7,-23,2,3,skin);box(-5,-23,3,4,shade);box(-5,-23,2,3,skin)
 oval(0,-31,15,7,'#312036');box(-7,-26,5,4,ink);box(-6,-23,2,2,ink)
 for(let i=0;i<5;i++)box(i-3,-25-i,2,2,'#312036')
 box(-5,-29,6,1,'#67506a');box(-6,-28,3,1,'#513951')
 for(let x of [1,6]){box(x,-23,1,blink||bow?1:3,ink);if(!blink&&!bow)box(x,-23,1,1,'#543238')}
 box(-2,-21,2,1,'#f59177');box(3,-19,2,1,'#9c453c')
 if(girl){
 box(-8,-26,5,1,gold);box(-7,-28,3,5,'#c52346');box(-8,-27,5,3,'#fa3a52');box(-6,-26,1,1,'#ffea88')
 if(style==='fur'){oval(-1,-19,14,5,white);box(-6,-17,11,2,'#e0bca9')}
 }else if(hat){
 box(-5,-38,10,8,ink);box(-4,-37,8,6,'#2f2942');box(-3,-37,2,5,'#514061');box(-6,-32,12,2,'#110e20')
 box(-12,-30,25,3,ink);box(-10,-30,21,1,'#59445c');box(-5,-27,1,10,'#523441')
 for(let j=-25;j<-16;j+=3)box(-5,j,1,1,gold)
 }else{oval(-2,-35,6,6,ink);box(-7,-27,14,2,dark);box(-5,-27,11,1,light)}
 if(style==='elder'){oval(3,-19,8,6,'#b49ba0');box(1,-19,5,3,white);box(2,-16,2,2,white);box(-1,-20,7,1,'#725255')}
 g.translate(bow?-2:0,bow?-1:0)
 if(!hand){
 const swing=step*2
 box(-7+swing,-16,6,9,ink);box(-6+swing,-16,4,7,mid);box(-6+swing,-16,2,6,light);box(-5+swing,-10,4,2,white)
 box(-3+swing,-8,3,2,skin)
 }else{box(-6,-16,5,6,dark);box(-5,-15,6,4,mid);box(-2,-14,4,2,light);box(1,-14,2,2,white);box(3,-14,2,2,skin)}
 cache.set(id,c);return c
}
const stalls=[
 [117,294,'elder',5,'복전 한 닢 어때요?','두 닢에 얼마예요?','한 닢 더 드리죠!'],
 [427,280,'gat',6,'올해 운을 보세요!','두 명도 되나요?','두 분 다 모시죠!'],
 [752,304,'lady',4,'고운 비단 보세요!','조금 깎아 주세요.','댕기도 얹어 드리죠!'],
 [85,522,'boy',3,'제비 뽑고 가세요!','한 번 더 뽑을까요?','이번엔 덤이오!'],
 [335,519,'elder',7,'말린 매실 있어요!','한 줌 더 주시면요?','넉넉히 담았소!'],
 [559,523,'lady',2,'별빛 구경 오세요!','저 별도 팔아요?','달빛은 덤이에요!'],
 [816,526,'boy',1,'비밀 상자 한 번!','반값에 주세요!','좋소, 오늘만!']]
const chat=[['새해 복 많이 받아요!','댁에도 복이 가득하길!'],['어디 가세요?','약초방에 들르려고요.'],['눈이 참 예쁘죠?','발자국도 소복해요.'],['따뜻한 차 한 잔?','좋죠, 같이 가요!'],['저기 달 좀 봐요!','소원 빌었어요?'],['오랜만이에요!','어머, 반가워요!']]
const looks=['bun','gat','fur','boy','lady','child','gat','bun','boy','fur','lady','gat','child','bun']
const groups=stalls.map((s,i)=>{
 const upper=i<3, left=upper?[28,299,656][i]:[25,237,458,697][i-3],right=upper?[277,599,870][i]:[215,437,674,875][i-3]
 const direction=i===6?-1:1
 const center=(left+right)/2+(i===1?12:0)
 return {s,i,left,right,center,upper,direction,period:29+i*1.17,offset:[10,1,17,4,21,12,26][i],last:-1}
})
let time=0,lastFrame=0
const people=[],words=[]
function add(id,style,color,x,y,face,walking=false,gesture='',text='',scale=1,shop=false){
 const small=style==='child',size=scale*(small?.92:1.23)
 const step=walking?[0,1,0,-1][Math.floor(time*(small?10:7)+id)%4]:0
 const bow=gesture==='bow'
 const hand=gesture==='wave'?2:gesture==='talk'?1:0
 const frame=sprite(style,color,step,hand===2&&Math.floor(time*4)%2?1:hand,bow,(time+id*.71)%3.8<.13)
 people.push({frame,x,y,face,size,shop})
 if(text)words.push({x,y:y-size*37,text,shop})
}
function scene(group){
 const {s,i,center,upper,direction:dir,period,offset,left,right}=group
 const [x,y,owner,dye,call,question,answer]=s
 const t=(time+offset)%period,round=Math.floor((time+offset)/period)
 if(round!==group.last){
 group.last=round;group.lines=chat[(Math.floor(Math.random()*chat.length)+i)%chat.length]
 group.meet=center+(Math.random()-.5)*19
 group.stop=1+Math.random()*1.8
 }
 const mid=group.meet,base=upper?334:561
 const h=i===1?33:upper?28:37,door=x+dir*37
 const calling=t>=period-3&&t<period-.4,trade=t>=7&&t<13
 const deal=round%3
 const vendorText=calling?[call,'어서 오세요!','구경하고 가세요!'][deal]:t>=10&&t<12.7?[answer,'두 분이면 깎아 드리죠.','한 번 더 보시겠어요?'][deal]:'' 
 add(30+i,owner,dye,x,y,dir,false,calling?'wave':trade?(t<8?'bow':'talk'):'',vendorText,upper?.9:1,true)
 const near=mid-dir*19,far=mid+dir*19
 const edge=dir===1?right:left,other=dir===1?left:right
 const hello=t>17&&t<23.5
 const a=[
 [0,other+dir*12,base+6],[group.stop,other+dir*12,base+6],[7,door,y+h],[13,door,y+h],
 [17,near,base],[23.5,near,base],[period,other+dir*12,base+6]]
 const b=[[0,edge,base+12],[5,far,base+7],[6,far,base+7],[10,edge,base+13],[12,edge,base+13],[17,far,base+3],[23.5,far,base+3],[period,edge,base+12]]
 ;[a,b].forEach((path,j)=>{
 const k=path.findIndex(p=>p[0]>t),[start,ax,ay]=path[k-1],[end,bx,by]=path[k]
 const ratio=(t-start)/(end-start),walk=ax!==bx||ay!==by
 const px=ax+(bx-ax)*ratio,py=ay+(by-ay)*ratio
 let face=walk?Math.sign(bx-ax)||dir:j?-dir:dir,pose='',say=''
 if(!j&&trade){
 face=-dir
 if(t<8||t>12.3)pose='bow'
 else if(t<10) {pose='talk';say=[question,"둘이 오면 얼마죠?","좀 더 볼게요."][deal]}
 }
 if(hello){
 face=j?-dir:dir
 const speaking=j?t>20.4&&t<22.9:t>17.8&&t<20.35
 if(t<17.8+j*.35||t>23)pose='bow'
 else if(speaking){pose=j?'talk':'wave';say=group.lines[j]}
 }
 const id=i*2+j
 add(id,looks[id], [4,1,0,6,2,3,1,4,3,7,0,6,5,2][id],px,py,face,walk,pose,say,upper?.92:1)
 })
}
function bubble({x,y,text,shop}){
 ctx.font='bold 12px sans-serif'
 const w=Math.ceil(ctx.measureText(text).width)+18
 let l=Math.max(5,Math.min(x-w/2,895-w)),top=y-25
 for(const [cx,cy] of [[450,162],[144,216],[747,216],[112,414],[333,414],[558,414],[783,414]]){
 if(Math.abs(cx-x)>w/2+72||Math.abs(cy-top-11)>48)continue
 const right=cx+72,left=cx-72-w
 l=right+w<895&&x>cx||left<5?right:left
 top=y-1
 }
 const tail=Math.max(l+8,Math.min(x,l+w-8))
 ctx.fillStyle=shop?'#632438':'#171839';ctx.strokeStyle=shop?'#ffcf77':'#f8e4bb';ctx.lineWidth=1.25
 ctx.beginPath();ctx.roundRect(l,top,w,22,6);ctx.fill();ctx.stroke()
 ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(tail-4,top+22);ctx.lineTo(tail+Math.sign(x-tail)*5,top+27);ctx.lineTo(tail+4,top+22);ctx.fill()
 ctx.fillStyle='#fff7dd';ctx.textAlign='center';ctx.fillText(text,l+w/2,top+15)
}
const background=document.querySelector('#map img')
// Restore foreground strings and the counter edges above the actors.
const masks=[
 [64,318,141,343,224,322,224,333,141,357,64,328],
 [548,322,622,348,692,330,692,343,622,361,548,334],
 [696,328,750,343,842,314,842,325,750,356,696,339],
 [80,286,151,287,151,315,80,315],
 [271,506,380,506,380,539,271,539],
 [515,506,603,506,603,538,515,538]]
function foreground(counters){
 if(!background.naturalWidth)return
 ctx.save();ctx.beginPath()
 for(const points of counters?masks.slice(3):masks.slice(0,3)){
 ctx.moveTo(points[0],points[1])
 for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1])
 ctx.closePath()
 }
 ctx.clip();ctx.drawImage(background,0,0,900,600);ctx.restore()
}
function draw(){
 ctx.clearRect(0,0,900,600);people.length=0;words.length=0
 for(const group of groups)scene(group)
 // Passers-by join from either end of each lane.
 for(let j=0;j<4;j++){
 const dir=j%2?1:-1,progress=((time*(22+j*3)+[84,284,305,620][j])%970)-35
 add(60+j,['child','gat','fur','boy'][j],[3,5,4,6][j],dir===1?progress:900-progress,[341,323,588,580][j],dir,true,'','',j<2?.86:1)
 }
 people.sort((a,b)=>Number(b.shop)-Number(a.shop)||a.y-b.y)
 let clipped=false
 for(const p of people){
 if(!clipped&&!p.shop){foreground(true);clipped=true}
 const {x,y,face,size,frame}=p
 ctx.save();ctx.translate(Math.round(x*2)/2,Math.round(y*2)/2)
 ctx.fillStyle='#23173870';ctx.beginPath();ctx.ellipse(0,0,12*size,3*size,0,0,Math.PI*2);ctx.fill()
 ctx.scale(face*size,size);ctx.drawImage(frame,-19,-40);ctx.restore()
 }
 foreground(false)
 const used=[]
 const street=document.getElementById('street'),offset=street.scrollLeft
 const middle=(offset+Math.min(street.clientWidth,host.clientWidth)/2)*900/host.clientWidth
 words.sort((a,b)=>Math.abs(a.x-middle)-Math.abs(b.x-middle))
 for(const w of words){
 if(used.some(o=>Math.abs(o.x-w.x)<174&&Math.abs(o.y-w.y)<44))continue
 if(used.length===4)break
 bubble(w);used.push(w)
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let timer=0
function tick(now){
 if(document.hidden||market.hidden||reduced.matches)return
 timer=requestAnimationFrame(tick)
 if(now-lastFrame<50)return
 time+=Math.min(.12,(now-lastFrame)/1000)
 lastFrame=now;draw()
}
function resume(){
 cancelAnimationFrame(timer);lastFrame=performance.now()
 if(!document.hidden&&!market.hidden){draw();if(!reduced.matches)timer=requestAnimationFrame(tick)}
}
new MutationObserver(resume).observe(market,{attributes:true,attributeFilter:['hidden']})
document.addEventListener('visibilitychange',resume)
reduced.addEventListener('change',resume)
background.addEventListener('load',resume)
resume()
