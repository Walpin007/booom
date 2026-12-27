// Archived scenes retain their original still illustration and seed.
function paintSceneCard(canvas, seed){
 const box=canvas.getBoundingClientRect()
 const w=canvas.width=Math.round(box.width/1.8)
 const h=canvas.height=Math.round(box.height*w/box.width)
 const g=canvas.getContext('2d')
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const int=(a,b)=>Math.floor(a+rand()*(b-a+1))
 const rect=(x,y,u,v,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(u),Math.round(v))}
 function dot(x,y,r,c){for(let j=-r;j<=r;j++){let k=Math.floor(Math.sqrt(r*r-j*j));rect(x-k,y+j,k*2+1,1,c)}}
 const H=Math.round(h*.76)
 const x0=Math.round(w*.54), sunY=Math.round(H*.68), R=Math.max(6,Math.round(Math.min(H*.13,w*.092)))
 const grad=g.createLinearGradient(0,0,0,H*1.12)
 const palettes=[['#101737','#35377c','#9169ad','#eb8d95','#ffbd80','#ffd491','#855e9d'],['#111d48','#244f8a','#638bc3','#a9c8de','#ffd1af','#fda58b','#574994'],['#1d183c','#533989','#af77b4','#e587b8','#ffc8ab','#fdaf8e','#6d477c']]
 const palette=palettes[seed%3]
 ;[0,.26,.45,.59,.72,.84,1].forEach((s,i)=>grad.addColorStop(s,palette[i]))
 rect(0,0,w,h,grad)
 for(let i=0;i<w*H/485;i++){
   const x=int(0,w),y=int(0,H*.49)
   g.globalAlpha=rand()*.72+.25; rect(x,y,1,1,'#ffefd2')
   if(i%16===0){rect(x-1,y,3,1,'#fff2c9');rect(x,y-2,1,5,'#fff2c9')}
 }
 g.globalAlpha=1
 const halo=g.createRadialGradient(x0,sunY,0,x0,sunY,R*4)
 halo.addColorStop(0,'#ffe991dd');halo.addColorStop(.46,'#ffaf5e66');halo.addColorStop(1,'#ff906600')
 rect(0,0,w,h,halo);dot(x0,sunY,R,'#fff5bf')
 for(let i=0;i<Math.max(11,w/13);i++){
   const x=int(-16,w+12),y=int(H*.27,H*.78),s=int(5,Math.max(8,Math.min(36,H*.165)))
   if(Math.abs(x-x0)<R*1.55&&Math.abs(y-sunY)<R*1.8)continue
   const warm=y>H*.52
   g.globalAlpha=warm?.48:.26
   for(let j=0;j<7;j++){
    const dx=int(-s,s),dy=int(0,s*.19)
    rect(x+dx,y-dy,int(4,s+4),dy+1,warm?'#f78382':'#c580bd')
    rect(x+dx,y+1,int(4,s+4),1,warm?'#ffde9c':'#fca7b9')
   }
 }
 g.globalAlpha=1
 for(let i=0;i<11;i++)rect(x0+int(-R*3,R*2),sunY+int(2,R*2),int(3,R+8),1,'#ffcc8c88')
 const towerX=Math.round(w*.205),peak=Math.floor(H*.63)
 for(let t=0;t<3;t++){
   let walk=0
   for(let x=0;x<w;x++){
    walk=walk*.91+rand()*1.7-.85
    const y=(.815+t*.055+.038*Math.sin(x*.044+t*1.6)+.018*Math.sin(x*.097))*H+walk-(t===1?.078*H*Math.exp(-(((x-towerX)/26)**2)):0)
    rect(x,y,1,H-y+3,['#be7291','#8f6094','#5e4d89'][t])
   }
 }
 const tc='#504480'
 rect(towerX,peak-H*.15,1,H*.41,tc);rect(towerX-1,peak+2,3,H*.25,tc)
 rect(towerX-3,peak,7,3,tc);rect(towerX-4,peak-1,9,1,tc);rect(towerX-2,peak-3,5,2,tc)
 rect(towerX-2,peak+1,4,1,'#ffba94');rect(towerX,peak-H*.15,1,2,'#ffe7aa')
 for(let n=0;n<3;n++){
  let x=-10
  while(x<w){
   const b=int(3+n*2,9+n*5),y=Math.floor(H-(int(3,Math.max(6,H*.18))*(n===1?1.13:.76))*(.35+.65*Math.min(1,Math.abs(x-x0)/55)))
   const color=[['#83568a','#9c6396'],['#493e77','#5b477e'],['#2c2b57','#373264']][n][int(0,1)]
   rect(x,y,b,H-y,color);rect(x+b-2,y,2,H-y,n===2?'#52406a':'#bc7a93')
   if(rand()<.55)rect(x+2,y-2,Math.max(b-6,2),2,color)
   if(rand()<.24)rect(x+3,y-int(4,9),1,9,color)
   for(let j=y+2;j<H-1;j+=3)for(let i=x+1;i<x+b-2;i+=3)if(rand()<.49)rect(i,j,int(1,2),1,rand()<.52?'#ffcf8e':'#c485ab')
   x+=b+int(0,2)
  }
 }
 const water=g.createLinearGradient(0,H,0,h);water.addColorStop(0,'#a36997');water.addColorStop(.25,'#4d467c');water.addColorStop(1,'#141938')
 rect(0,H,w,h-H,water)
 for(let i=0;i<w*(h-H)/11;i++){
  const x=int(-6,w),y=int(H,h)
  g.globalAlpha=rand()*.65
  rect(x,y,int(1,10),1,Math.abs(x-x0)<int(3,R*2)?'#ffca7d':rand()<.5?'#ff93a5':'#322e70')
 }
 g.globalAlpha=1
 const bridge=H+Math.floor(h*.052)
 rect(0,bridge,w,3,'#34305e');rect(0,bridge,w,1,'#ffa785')
 for(let x=-10;x<w;x+=31){rect(x,bridge+3,4,11,'#3b335f');rect(x-2,bridge+3,8,2,'#3b335f');rect(x+8,bridge-4,1,4,tc);rect(x+8,bridge-4,2,1,'#fff0a4')}
 for(let i=0;i<5;i++){
   const x=x0+int(1,4)*6+i*4, y=peak-int(3,15)
   rect(x,y,2,1,tc);rect(x-2,y-1,2,1,tc);rect(x+2,y-1,1,1,tc)
 }
}

// Each keyframe contains local hour, starlight, window lighting and a palette:
// six sky stops, three cloud tones, two hills, three city layers, river, reflection and halo.
const citySky=(()=>{
 const midnight='080f2b 162655 283975 464884 705893 9b77ab 30376b 524f89 7775a8 48447d 302e61 2d3065 1a2049 101732 413e79 9ebfff b5d5ff'
 const noon='164376 378fd3 66b8ee 9bd8ff c2ecff e5f7ff 99c7ec e2f6ff ffffff 86b2d2 678fba 6793bb 486997 2d476c 559bc6 d5faff fffee4'
 const stops=[
  [0,1,.83,midnight],[4.25,1,.70,midnight],
  [5.5,.7,.60,'13173e 384380 7569a8 b381b1 ed9eac ffcaa3 705e9f b585bd e4adca 947ca2 6d638e 665e92 413e6e 252949 856da2 ffcaa9 ffbca3'],
  [6.5,.06,.25,'293663 666cb3 ba97c6 f3b29d ffd48d fff0bc d18aa0 ffbe98 ffe2be cb8b97 9f7493 987397 66537c 403756 c78d97 ffe5a9 ffc17b'],
  [8,0,.05,'275893 639fdc 8ac2ef b6dbfe f5e3d8 ffe6bd 9bbee7 ffe7db fff7e9 a3b0ce 798fba 768db6 516b92 39466d 8cb7d2 fff4ce ffe5a5'],
  [11,0,.015,noon],[14,0,.015,noon],
  [16.5,0,.08,'223f79 4c79b7 8baddb d2c1d8 fbd1b3 ffe1a3 9f96bf ffd1b9 fff0c6 b598b3 927fa0 897fa8 585c89 323958 a184ab fff2bd ffd8a0'],
  [17.65,.25,.55,'121b41 393a80 9169ad eb8d95 ffbd80 ffd491 a15688 ed8e93 ffda9b be7291 8f6094 83588b 493e77 2c2b57 a36997 ffca7d ffc169'],
  [18.5,.62,.89,'101437 333572 6750a3 b35a9b f2818f ffa470 633f89 b763a0 ff9b8f a85f8d 6b4786 604778 342e5b 1c2042 7e4780 ffac8c ffa073'],
  [19.75,.95,1,'0b1234 1d2a60 3b4088 65529f 935ca0 d47b9c 483876 755198 b16ba1 6a4880 453467 3c3569 262454 111833 563d81 bbc8ff b5cdff'],
  [22,1,1,midnight],[24,1,.83,midnight]
 ].map(([hour,stars,lights,colors])=>({hour,stars,lights,colors:colors.split(' ').map(x=>parseInt(x,16))}))
 const clamp=x=>Math.max(0,Math.min(1,x))
 const mix=(a,b,t)=>a+(b-a)*t
 function blend(a,b,t){
  const c=[16,8,0].map(n=>Math.round(mix(a>>n&255,b>>n&255,t)))
  return 'rgb('+c.join(',')+')'
 }
 function lighting(hour){
  const i=stops.findIndex(s=>s.hour>hour),a=stops[i-1],b=stops[i]
  const t=(hour-a.hour)/(b.hour-a.hour)
  return {stars:mix(a.stars,b.stars,t),lights:mix(a.lights,b.lights,t),colors:a.colors.map((c,j)=>blend(c,b.colors[j],t))}
 }
 function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 }
 function layer(w,h){
  const el=document.createElement('canvas');el.width=w;el.height=h
  return el.getContext('2d')
 }
 function pixel(g,x,y,w,h,c){
  g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)
 }
 function disc(g,x,y,r,c){
  for(let j=-r;j<=r;j++){
   const dx=Math.floor(Math.sqrt(r*r-j*j))
   pixel(g,x-dx,y+j,dx*2+1,1,c)
  }
 }
 function gradient(g,y,h,cols){
  const grad=g.createLinearGradient(0,y,0,y+h)
  cols.forEach((c,i)=>grad.addColorStop(i/(cols.length-1),c))
  pixel(g,0,y,g.canvas.width,h,grad)
 }
 // Pixel cloud silhouettes are coherent strips with several overlapping lobes.
 function cloudSprite(size,colors,seed,thin){
  const rnd=random(seed),w=size,h=Math.max(4,Math.round(w*(thin?.095:.235)))
  const g=layer(w,h+3)
  const lobes=[[.46+rnd()*.18,.17+rnd()*.12,.83+rnd()*.17]]
  for(let i=0;i<9;i++)lobes.push([.12+i*.095,.09+rnd()*.14,(.27+rnd()*.53)*Math.sin((i+1)*Math.PI/10)])
  let jitter=0
  for(let x=0;x<w;x++){
   const t=x/w
   if(x%3===0)jitter=(rnd()-.5)*.10
   const v=Math.max(0,...lobes.map(([cx,r,a])=>a*Math.sqrt(Math.max(0,1-((t-cx)/r)**2))))
   const height=Math.round(h*(v+jitter*.55))
   if(height<=0)continue
   const base=h-Math.round((1+Math.sin(x*.21+seed))*h*.044)
   const top=base-height
   pixel(g,x,top,1,height,colors[6])
   pixel(g,x,top,1,Math.max(1,Math.floor(height*(.56+.16*Math.sin(x*.23)))),colors[7])
   pixel(g,x,top,1,Math.max(1,Math.floor(height*.15)),colors[8])
  }
  for(let i=0;i<6;i++)pixel(g,Math.floor(rnd()*w*.75),h+Math.floor(rnd()*3),Math.floor(rnd()*w*.22)+2,1,i%3?colors[6]:colors[7])
  return g.canvas
 }
 function build(w,h,wide,H,hour){
  const {stars,lights,colors:c}=lighting(hour)
  const sky=layer(w,H),city=layer(w,h),front=layer(w,h)
  const rnd=random(23),int=(a,b)=>a+Math.floor(rnd()*(b-a+1))
  gradient(sky,0,H,c.slice(0,6))
  const pinpoints=Array.from({length:Math.ceil(w*H/660)},()=>[int(1,w-2),int(1,H*.72),rnd()*6,rnd()*.9+.7])
  const orbs=[]
  for(const moon of [false,true]){
   const progress=moon?((hour+24-18.85)%24)/11.22:(hour-6.02)/12.25
   if(progress<-.06||progress>1.06)continue
   const u=clamp(progress),arc=Math.sin(u*Math.PI)
   const x=Math.round(w*(wide?.14+.29*u:.32+.42*u))
   const y=Math.round(H*(.89-.55*arc))
   const r=Math.max(4,Math.round(Math.min(H*(moon?.085:.124),w*(moon?.071:.09))))
   const alpha=clamp(arc*6)
   const tint=moon?'#b3ceff':c[16]
   const glow=sky.createRadialGradient(x,y,r*.5,x,y,r*4.6)
   const transparent=moon?'#b3ceff00':tint.replace('rgb(','rgba(').replace(')',',0)')
   glow.addColorStop(0,tint);glow.addColorStop(1,transparent)
   sky.globalAlpha=alpha*(moon?.42:.65);pixel(sky,0,0,w,H,glow)
   sky.globalAlpha=alpha
   disc(sky,x,y,r,moon?'#e4edff':'#fff7ce')
   if(moon){
    const craters=[[-.42,-.25,.19],[.2,.5,.14],[.46,.14,.1],[-.27,.03,.1]]
    for(const [a,b,m] of craters)disc(sky,x+r*a,y+r*b,Math.max(1,Math.floor(r*m)),'#c6d8fa')
   }else{
    for(let i=0;i<4;i++)pixel(sky,x-r*1.6+i*2,y+r*(.38+.17*i),Math.round(1.5*r),1,'#ffdab486')
   }
   sky.globalAlpha=1;orbs.push({x,y,r,alpha})
  }
  const clouds=[]
  for(let d=0;d<3;d++){
   const width=Math.max(24,Math.round(Math.min(w*.28,H*(.38+.12*d))))
   const count=Math.ceil(w/width)+1
   const period=w+width+4
   for(let i=0;i<count;i++){
    const size=Math.max(14,Math.round(width*(.48+rnd()*.5)))
    const y=Math.floor((.63-.18*d+rnd()*.14)*H)
    const sprite=cloudSprite(size,c,317+d*201+i,d!==1&&i%3!==1)
    clouds.push({sprite,y,period,x:(i+rnd()*.61)*period/count,speed:(.63+d*1.05)*(wide?1.42:1),opacity:(.43+rnd()*.45)*(1-.47*stars)})
   }
  }
  // All geometry uses a fixed random stream. A change in lighting never moves the skyline.
  const towerX=Math.floor(w*(wide?.105:.205)),peak=Math.floor(H*.63)
  for(let t=0;t<3;t++){
   let walk=0
   for(let x=0;x<w;x++){
    walk=walk*.91+rnd()*1.7-.85
    const y=Math.floor((.814+t*.048+.034*Math.sin(x*.044+t*1.6)+.018*Math.sin(x*.097))*H+walk-(t===1?.078*H*Math.exp(-(((x-towerX)/26)**2)):0))
    pixel(city,x,y,1,H-y+2,c[9+t])
   }
  }
  const tc=c[12],tip=Math.floor(H*.48)
  pixel(city,towerX,tip,1,H-tip,tc)
  pixel(city,towerX-1,peak+2,3,H-peak,tc)
  pixel(city,towerX-3,peak,7,3,tc);pixel(city,towerX-4,peak-1,9,1,tc)
  pixel(city,towerX-2,peak-3,5,2,tc);pixel(city,towerX-2,peak+1,4,1,c[15])
  for(let n=0;n<3;n++){
   for(let x=-10;x<w;){
    const b=int(4+n*2,9+n*5)
    const y=H-Math.floor(int(3,Math.max(7,H*.175))*(n===1?1.11:.76)*(.35+.65*Math.min(1,Math.abs(x-w*(wide?.25:.54))/55)))
    const color=c[11+n]
    pixel(city,x,y,b,H-y,color)
    city.globalAlpha=rnd()*.14
    pixel(city,x,y,b,H-y,c[5]);city.globalAlpha=.24
    pixel(city,x+b-2,y,2,H-y,c[7]);city.globalAlpha=1
    if(rnd()<.55)pixel(city,x+2,y-2,Math.max(b-6,2),2,color)
    if(rnd()<.24){const a=int(4,9);pixel(city,x+3,y-a,1,a,color)}
    for(let j=y+2;j<H-1;j+=3)for(let i=x+1;i<x+b-2;i+=3){
     const chance=rnd(),bulb=rnd(),length=int(1,2)
     city.globalAlpha=.28;pixel(city,i,j,length,1,bulb<.42?c[9]:'#142449')
     city.globalAlpha=clamp((lights*.54+.045-chance)*12)
     pixel(city,i,j,length,1,bulb<.5?'#ffcc81':bulb<.78?'#fff1bb':'#aaccff')
    }
    city.globalAlpha=1;x+=b+int(0,2)
   }
  }
  gradient(city,H,h-H,[c[14],c[12],c[13],'#111936'])
  for(let i=0;i<w*(h-H)/29;i++){
   const x=int(-6,w),y=int(H,h)
   city.globalAlpha=rnd()*.42;pixel(city,x,y,int(1,9),1,rnd()<.5?c[9]:c[13])
  }
  city.globalAlpha=1
  const bridge=H+Math.floor(h*.052)
  pixel(front,0,bridge,w,3,c[13]);pixel(front,0,bridge,w,1,c[7])
  for(let x=-10;x<w;x+=31){
   pixel(front,x,bridge+3,4,11,c[13]);pixel(front,x-2,bridge+3,8,2,c[13])
   pixel(front,x+8,bridge-4,1,4,tc);pixel(front,x+8,bridge-4,2,1,lights>.25?'#fff0a4':c[8])
  }
  const rail=Math.round(wide?h*.827:H+.067*h),ink='#101431'
  pixel(front,0,rail,w,5,ink);pixel(front,0,rail,w,1,c[7])
  for(let i=3;i<w;i+=22)pixel(front,i,rail+4,2,h-rail,ink)
  pixel(front,0,rail+23,w,3,ink)
  const cx=Math.round(w*(wide?.28:.79)),cy=rail-14
  const rows=['.#.....#..','.##...##..','.#######..','#########.','#########.','.#######..','..#####...','..######..','..#######.','.########.','.#########','##########','##########','.########.']
  rows.forEach((row,j)=>[...row].forEach((p,i)=>{
   if(p==='#')pixel(front,cx+i,cy+j,1,1,row[i-1]!=='#'&&j<11?c[8]:ink)
  }))
  for(const side of [0,w])for(let j=0;j<40;j++){
   const x=int(0,Math.max(12,w*.1)),y=rail+int(-9,34)+x*.34
   disc(front,side===0?x:w-x,Math.round(y),int(2,8),rnd()<.3?'#21204a':ink)
  }
  const shade=front.createLinearGradient(0,rail,0,h)
  shade.addColorStop(0,'#0b102000');shade.addColorStop(wide?.94:.54,'#0c1027ed');shade.addColorStop(1,'#080e22')
  pixel(front,0,rail,w,h-rail,shade)
  const waves=Array.from({length:Math.floor(w*(rail-H)/105)},()=>[int(0,w),int(H+1,rail+3),rnd()*6,int(2,9)])
  return {sky,city,front,clouds,orbs,stars,lights,pinpoints,waves,c,H,w,h,wide,cx,cy,towerX,tip}
 }
 // Staggered wing beats, glides and two crossing paths keep silhouettes legible at pixel scale.
 function flock(g,s,t,far){
  const {w,H,wide,stars}=s
  const period=far?39:27
  const progress=((t+(far?28:6))%period)/(far?30:18)
  if(progress>1)return
  const dir=far?-1:1, size=far?1:wide?1.6:1.25
  const leadX=progress*(w+108)-14
  const x=far?w-leadX:leadX
  const y=H*((far?.64:.48)-.115*Math.sin(Math.PI*progress)+.035*Math.sin(t*.58))
  const formation=[[0,0],[10,-4],[13,5],[21,-7],[25,9],[34,-10]]
  g.globalAlpha=(far?.66:.94)*(1-.28*stars)
  for(let i=0;i<(far?3:stars>.82?3:6);i++){
   const [dx,dy]=formation[i],phase=t+i*1.57
   const bx=Math.round(x-dir*dx*size+Math.sin(phase*.7)*1.4)
   const by=Math.round(y+dy*size+Math.sin(phase*1.53)*1.4)
   if(bx< -8||bx>w+8)continue
   const flap=Math.sin(phase*10.9)*(Math.sin(phase*1.4)>.34?.14:1)
   const tip=Math.round((-1+1.85*flap)*size)
   const color=stars>.7?'#10132e':'#262447'
   pixel(g,bx-1,by,3,1,color)
   for(const side of [-1,1]){
    for(let j=1;j<=Math.round(3*size);j++){
     const u=j/Math.round(3*size)
     const offset=Math.round(tip*u-Math.sin(Math.PI*u)*size*.85)
     pixel(g,bx+j*side,by+offset,1,far||j>2?1:2,color)
    }
   }
  }
  g.globalAlpha=1
 }
 function frame(g,s,t){
  const {w,H,c,sky,city,front,stars,lights,orbs,clouds,pinpoints,waves,cx,cy,tip,towerX}=s
  g.drawImage(sky.canvas,0,0)
  if(stars>.01){
   for(let i=0;i<pinpoints.length;i++){
    const [x,y,phase,speed]=pinpoints[i]
    if(orbs.some(o=>(x-o.x)**2+(y-o.y)**2<(o.r+3)**2))continue
    const pulse=.5+.5*Math.sin(t*speed+phase)
    g.globalAlpha=stars*(.2+.77*pulse)
    pixel(g,x,y,1,1,'#ffefcd')
    if(i%16===0&&pulse>.43){
     g.globalAlpha*=pulse
     pixel(g,x-1,y,3,1,'#ffe9c8');pixel(g,x,y-2,1,5,'#fff2cf')
    }
   }
   const meteor=(t+22)%37
   if(meteor<1.2&&stars>.48){
    for(let j=0;j<18;j++){
     g.globalAlpha=stars*Math.sin(Math.PI*meteor/1.2)*(1-j/18)**2
     pixel(g,w*.61-meteor*67+j,H*.12+meteor*31-j*.46,2,1,'#fff7de')
    }
   }
  }
  for(const cloud of clouds){
   const {sprite,x,y,speed,period,opacity}=cloud
   g.globalAlpha=opacity
   g.drawImage(sprite,Math.floor((x+t*speed)%period)-sprite.width,y-sprite.height)
  }
  g.globalAlpha=1
  flock(g,s,t,true);flock(g,s,t,false)
  g.drawImage(city.canvas,0,0)
  // Glints are clipped to the river and drawn behind the bridge and railing.
  for(const [x,y,p,width] of waves){
   const px=x+Math.sin(t*.94+p)*3
   const brightness=.48+.45*Math.sin(t*1.9+p+y*.59)
   g.globalAlpha=brightness*.45
   pixel(g,px,y,width,1,p<3?c[9]:c[13])
   if(lights>.22&&p>4.45){
    g.globalAlpha=brightness*lights*.65
    pixel(g,px,y,Math.floor(width*.7),1,p>5.2?'#ffd192':'#aabaff')
   }
  }
  for(const {x,r,alpha} of orbs){
   for(let i=0;i<cy+14-H;i++){
    const a=i*4.13+t*1.74
    const size=1+Math.floor((.22+.78*Math.cos(i*7.3+t*.67)**2)*r*1.55)
    g.globalAlpha=alpha*(.33+.24*Math.cos(a*.82))
    pixel(g,x-size*.5+Math.sin(a)*r*.6,H+1+i,size,1,c[15])
   }
  }
  g.globalAlpha=1;g.drawImage(front.canvas,0,0)
  for(let j=0;j<15;j++){
   const swing=j/14
   pixel(g,cx+8+Math.sin(j*.3)*2+j*.48+Math.sin(t*1.44-j*.09)*3.6*swing,cy+12+j,2,2,'#101431')
  }
  g.globalAlpha=.29+.71*Math.max(0,Math.sin(t*2.8))**4
  pixel(g,towerX,tip,1,2,'#ff785f')
  g.globalAlpha=1
 }
 const times={auto:null,dawn:5.5,morning:7.5,noon:12,sunset:17.65,night:22}
 const modes=['system','play','stop']
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 const preferences={time:'auto',motion:'system'}
 try{
  const saved=JSON.parse(localStorage.getItem('llmc.sky.v1'))
  if(saved&&Object.hasOwn(times,saved.time))preferences.time=saved.time
  if(saved&&modes.includes(saved.motion))preferences.motion=saved.motion
 }catch{}
 const canvas=document.getElementById('sky')
 const g=canvas.getContext('2d',{alpha:false})
 let scene,stamp='',w,h,H,wide,raf=0,timer=0,elapsed=0,previous=null
 function refresh(){
  const now=new Date()
  const seconds=now.getHours()*3600+now.getMinutes()*60+now.getSeconds()
  const slot=Math.floor(seconds/15)
  const label=preferences.time==='auto'?slot:preferences.time
  if(!scene||stamp!==label){
   stamp=label
   scene=build(w,h,wide,H,times[preferences.time]??slot/240)
  }
  frame(g,scene,elapsed)
 }
 function still(){return preferences.motion==='stop'||(preferences.motion==='system'&&media.matches)}
 function pause(){
  clearTimeout(timer);cancelAnimationFrame(raf);previous=null
 }
 function loop(){
  if(document.hidden)return
  const now=performance.now()
  if(previous!==null&&!still())elapsed+=Math.min(.2,(now-previous)/1000)
  previous=now
  refresh()
  if(still()){
   if(preferences.time==='auto')timer=setTimeout(loop,15000-Date.now()%15000+20)
   return
  }
  timer=setTimeout(()=>{raf=requestAnimationFrame(loop)},48)
 }
 function resize(){
  const box=canvas.getBoundingClientRect()
  if(!box.width||!box.height)return
  const scale=Math.max(1.75,box.width/640,box.height/720)
  const newW=Math.max(1,Math.round(box.width/scale)),newH=Math.max(1,Math.round(box.height/scale))
  const landscape=box.width>=830
  if(newW!==w||newH!==h||wide!==landscape){
   wide=landscape;canvas.width=w=newW;canvas.height=h=newH
   H=Math.max(1,Math.round(wide?h*.67:Math.max(h*.30,Math.min(h*.52,(box.height-389)*.84/scale))))
   scene=null
  }
 }
 function resume(){pause();resize();if(w&&h)loop()}
 function configure(field,value){
  if(field==='time'&&Object.hasOwn(times,value))preferences.time=value
  else if(field==='motion'&&modes.includes(value))preferences.motion=value
  else return
  try{localStorage.setItem('llmc.sky.v1',JSON.stringify(preferences))}catch{}
  resume()
 }
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume())
 window.addEventListener('pagehide',pause)
 window.addEventListener('pageshow',resume)
 window.addEventListener('resize',resume)
 media.addEventListener('change',resume)
 resume()
 return {preferences,configure}
})()
