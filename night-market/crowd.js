// Local coordinates follow the 900 by 600 reference artwork.
const host=document.getElementById('crowd'), market=document.getElementById('market')
const screen=document.createElement('canvas')
host.attachShadow({mode:'open'}).append(screen)
screen.width=1800;screen.height=1200
screen.style.cssText='display:block;width:100%;height:100%;pointer-events:none'
let ctx=screen.getContext('2d')
ctx.scale(2,2)
ctx.imageSmoothingEnabled=false
const stalls=[
 [112,256,'elder',5,'복전 한 닢 어때요?','두 닢에 얼마예요?','한 닢 더 드리죠!'],
 [450,254,'gat',6,'올해 운을 보세요!','두 명도 되나요?','두 분 다 모시죠!'],
 [750,256,'lady',4,'고운 비단 보세요!','조금 깎아 주세요.','댕기도 얹어 드리죠!'],
 [83,492,'boy',3,'제비 뽑고 가세요!','한 번 더 뽑을까요?','이번엔 덤이오!'],
 [312,492,'elder',7,'말린 매실 있어요!','한 줌 더 주시면요?','넉넉히 담았소!'],
 [541,492,'lady',2,'별빛 구경 오세요!','저 별도 팔아요?','달빛은 덤이에요!'],
 [795,492,'boy',1,'비밀 상자 한 번!','반값에 주세요!','좋소, 오늘만!']]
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
 const small=style==='child',size=scale*(small?1.02:1.32)
 const step=walking?[0,1,0,-1][Math.floor(time*(small?10:7)+id)%4]:0
 const bow=gesture==='bow'
 const hand=gesture==='wave'?2:gesture==='talk'?1:0
 const frame=sprite(style,color,step,hand===2&&Math.floor(time*4)%2?1:hand,bow,(time+id*.71)%3.8<.13)
 // Routes are separated by the shop row. Keep feet outside every solid base.
 if(!shop){
 const upper=y<380
 y=Math.max(upper?284:520,Math.min(y,upper?345:584))
 for(const o of footprints){
 if(Math.abs(x-o.x)<o.rx+7&&Math.abs(y-o.y)<o.ry+4)y=o.y+(y<o.y?-1:1)*(o.ry+4)
 }
 }
 people.push({frame,x,y,face,size,shop})
 if(text)words.push({x,y:y-size*39,text,shop})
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
 const mid=group.meet,base=upper?303:546
 const h=i===1?34:38,door=x+dir*29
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
 for(const [cx,cy] of [[450,138],[144,157],[747,157],[112,395],[333,395],[558,395],[783,395]]){
 if(Math.abs(cx-x)>w/2+65||Math.abs(cy-top-11)>39)continue
 const right=cx+72,left=cx-72-w
 l=right+w<895&&x>cx||left<5?right:left
 top=y-8
 }
 const tail=Math.max(l+8,Math.min(x,l+w-8))
 ctx.fillStyle=shop?'#632438':'#171839';ctx.strokeStyle=shop?'#ffcf77':'#f8e4bb';ctx.lineWidth=1.25
 ctx.beginPath();ctx.roundRect(l,top,w,22,6);ctx.fill();ctx.stroke()
 ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(tail-4,top+22);ctx.lineTo(tail+Math.sign(x-tail)*5,top+27);ctx.lineTo(tail+4,top+22);ctx.fill()
 ctx.fillStyle='#fff7dd';ctx.textAlign='center';ctx.fillText(text,l+w/2,top+15)
}
const background=document.querySelector('#map img')
async function atlas(url){
 const image=new Image()
 image.src=url
 await image.decode()
 return image
}
const [houses,props,actors]=await Promise.all(['houses.webp','props.webp','actors.webp'].map(atlas))
const houseTiles=[[0,72,189,218],[190,50,374,218],[375,75,563,218],[564,72,750,218],[0,293,189,448],[190,299,374,448],[375,278,563,448],[564,300,750,448]]
const propTiles=[[12,29,202,179],[224,30,416,179],[438,24,626,179],[4,216,208,380],[218,216,421,380],[431,221,637,380],[2,397,211,624],[254,397,372,623],[421,396,638,624]]
function tile(image,index,x,y,w,h){
 const [l,t,r,b]=(image===houses?houseTiles:propTiles)[index]
 const unit=image.width/(image===houses?750:640)
 ctx.drawImage(image,Math.round(l*unit),Math.round(t*unit),Math.floor((r-l)*unit),Math.floor((b-t)*unit),x-w/2,y-h,w,h)
}
function sprite(style,color,step,hand,bow,blink){
 const row=['bun','gat','fur','boy','lady','child','elder'].indexOf(style)*8+color
 const pose=bow?5:hand===2?4:hand===1?3:step===1?1:step===-1?2:0
 return [(pose+(blink?6:0))*40,row*42]
}
function shade(x,y,w,h,col){
 ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()
}
function glow(x,y,r,color){
 const grad=ctx.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,color);grad.addColorStop(1,'#fc904000')
 ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,2*r,2*r)
}
const scenery=[],footprints=[]
function place(y,render,x=0,rx=0,ry=0){
 scenery.push({y,render})
 if(rx)footprints.push({x,y,rx,ry})
}
function tree(x,y,h,k=6){
 const w=h*(k===6?.9:.96)
 place(y,()=>{shade(x,y,w*.31,6,'#16164a66');tile(props,k,x,y,w,h)},x,w*.15,8)
}
function lamp(x,y,h){
 place(y,()=>{shade(x-5,y,16,4,'#21134466');tile(props,7,x,y,h*.52,h);glow(x+h*.09,y-h*.55,24,'#ffb44673')},x,10,6)
}
function string(x,end,y,h){
 place(y,()=>{
 const curve=u=>y-h+14*4*u*(1-u)
 ctx.beginPath();ctx.moveTo(x,y-h);ctx.quadraticCurveTo((x+end)/2,y-h+28,end,y-h)
 ctx.lineWidth=1.7;ctx.strokeStyle='#43182f';ctx.stroke()
 const n=Math.floor((end-x)/25)
 for(let j=1;j<n;j++){
 const a=x+j*(end-x)/n,b=curve(j/n)+6
 glow(a,b,13,'#ff9966ae');shade(a,b,5,6,'#85233a');shade(a,b,4,5,'#fd4933')
 ctx.fillStyle='#ffb35d';ctx.fillRect(a-2,b-3,2,6)
 ctx.fillStyle='#741c2a';ctx.fillRect(a-3,b-6,6,2);ctx.fillRect(a-2,b+5,4,2)
 }
 })
}
for(const [x,y,h,k] of [[12,229,149,6],[55,217,96,8],[278,210,124,6],[318,222,90,8],[598,213,99,6],[632,226,106,8],[878,236,165,6],[838,216,106,8],[12,441,131,6],[220,430,101,8],[445,434,112,6],[671,429,107,8],[888,434,125,6]])tree(x,y,h,k)
for(const [i,x,y,w,h] of [[0,148,246,256,181],[1,450,246,276,198],[2,752,246,258,181],[4,112,484,222,145],[5,337,484,218,149],[6,562,484,220,156],[3,787,484,216,148]]){
 place(y,()=>{shade(x,y,w*.46,10,'#18133765');tile(houses,i,x,y,w,h)},x,w*.41,10)
}
for(const [x,y,i] of [[112,274,0],[750,274,1],[83,510,2],[312,510,3],[541,510,4],[795,510,5]]){
 place(y,()=>{shade(x,y,34,4,'#4b183062');tile(props,i,x,y,63,35)},x,30,7)
}
// Side displays share the storefront base; the main counter remains in front of its vendor.
for(const [x,y,i] of [[63,254,0],[224,252,0],[682,253,1],[825,253,1],[41,485,2],[174,486,2],[266,486,3],[376,486,3],[606,486,4],[850,486,5]]){
 place(y,()=>{shade(x,y,23,4,'#2214336b');tile(props,i,x,y,46,30)},x,21,5)
}
for(const [x,y,h] of [[263,264,67],[310,257,70],[592,257,70],[643,264,67],[196,505,57],[421,505,57],[650,505,57],[710,505,57]])lamp(x,y,h)
for(const [x,end] of [[12,211],[239,431],[466,655],[681,889]]){
 string(x,end,376,46)
 lamp(x,376,56);lamp(end,376,56)
}
for(const [x,end] of [[257,337],[562,646]])string(x,end,235,83)
for(const [x,y,h,k] of [[1,384,114,8],[898,381,110,6],[11,622,111,8],[68,630,87,6],[892,625,137,8],[838,633,95,6]])tree(x,y,h,k)
lamp(116,607,64);lamp(780,607,64)
// Merge only static scenery that shares one depth interval between occupied lanes.
const layers=[]
for(const [back,front] of [[0,254],[254,279],[279,486],[486,512],[512,640]]){
 const items=scenery.filter(v=>v.y>back&&v.y<=front).sort((a,b)=>a.y-b.y)
 const canvas=document.createElement('canvas')
 const top=Math.max(0,items[0].y-205)
 canvas.width=1800;canvas.height=2*(Math.min(front+16,600)-top)
 const main=ctx
 ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.translate(0,-top);ctx.imageSmoothingEnabled=false
 for(const item of items)item.render()
 ctx=main
 layers.push({y:items[0].y,render(){ctx.drawImage(canvas,0,top,900,canvas.height/2)}})
}
function actor({frame,x,y,face,size}){
 ctx.save();ctx.translate(Math.round(x*2)/2,Math.round(y*2)/2)
 shade(0,1,11*size,3*size,'#20143e65')
 ctx.scale(face*size,size)
 ctx.drawImage(actors,frame[0],frame[1],40,42,-19,-40,40,42)
 ctx.restore()
}
function draw(){
 ctx.clearRect(0,0,900,600);people.length=0;words.length=0
 for(const [x,y] of [[148,257],[450,263],[752,257],[112,500],[337,500],[562,500],[787,500]])glow(x,y,110,'#ffaf52ac')
 for(const group of groups)scene(group)
 for(let j=0;j<4;j++){
 const dir=j%2?1:-1,progress=((time*(22+j*3)+[84,284,305,620][j])%970)-35
 add(60+j,['child','gat','fur','boy'][j],[3,5,4,6][j],dir===1?progress:900-progress,[345,328,584,570][j],dir,true,'','',j<2?.93:1)
 }
 // Painter's order uses the ground contact, never the top of the asset.
 const list=layers.concat(people).sort((a,b)=>a.y-b.y)
 for(const item of list)if(item.render)item.render();else actor(item)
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

resume()
