// Each frame is drawn once at the map's native density. Foot contact is (0,0).
const frames=new Map()
const silk=[
 ['#831838','#e63a49','#ff9582'],['#212362','#4152ae','#8bbcff'],
 ['#06475e','#139986','#78eed0'],['#9e421e','#f99529','#ffe37d'],
 ['#a03761','#f47795','#ffcfb7'],['#73403d','#dfad79','#fff3ce'],
 ['#4a235c','#884aaa','#e3a2ff'],['#354334','#79954f','#d9e786']]
const ink='#1a122e',gold='#ffce64',white='#fff3d6',skin='#ffce9f'
const items={0:'light',1:'book',2:'bag',4:'fan',5:'wheel',6:'scroll',7:'bag',8:'light',9:'bag',10:'light',11:'book',12:'wheel',13:'fan',31:'scroll',32:'fan',34:'bag',35:'light',60:'light',61:'fan',62:'bag',63:'scroll'}
export function sprite(id,style,dye,walk,pose,t){
 const clock=t+id*.371,blink=clock%3.7<.14
 const phase=walk?Math.floor(clock*(style==='child'?13:10))%8:
 pose==='bow'?0:Math.floor(clock*(pose?6:1.2))%4
 const key=[id,walk?'step':pose,phase,+blink].join('/')
 if(frames.has(key))return frames.get(key)
 const sheet=document.createElement('canvas')
 sheet.width=104;sheet.height=100
 const c=sheet.getContext('2d')
 c.scale(2,2);c.translate(26,47)
 c.lineJoin=c.lineCap='round'
 function paint(fill,edge,w){
  if(fill){c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
 }
 function oval(x,y,a,b,f,e=null,w=1){
  c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);paint(f,e,w)
 }
 function shape(f,...points){
  c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.closePath();paint(f,ink,1)
 }
 function line(e,w,...points){
  c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  paint(null,e,w)
 }
 function shade(x,r,[dark,mid,light]){
  const g=c.createLinearGradient(x-r,0,x+r,0)
  ;[dark,mid,light,mid].forEach((v,i)=>g.addColorStop([0,.38,.77,1][i],v))
  return g
 }
 function blossom(x,y,r){
  for(let k=0;k<5;k++)oval(x+Math.cos(k*1.257)*r,y+Math.sin(k*1.257)*r,r*.75,r*.75,'#ff5060','#8c1938',.4)
  oval(x,y,r*.67,r*.67,'#fff590')
 }
 const child=style==='child',skirt=style==='lady'||style==='bun'||id===12
 const old=style==='elder',hat=style==='gat',winter=style==='fur'||id===60
 const trim=silk[dye],coat=silk[skirt?[5,2,4,1,3,0,4,5][dye]:dye]
 const hair=old?['#423556','#8d819c','#f8e5cc']:[
 [ink,'#332039','#754052'],['#100d24','#22203e','#525482'],['#1f1028','#462136','#9a5046']][id%3]
 const swing=walk?Math.sin(phase*Math.PI/4):0,beat=[0,1,0,-1][phase%4]
 const bow=pose==='bow',talk=pose==='talk',wave=pose==='wave'
 const lift=walk?Math.abs(swing)*.95:bow?-1:beat*.26
 // Alternating planted heel and raised heel. Trousers bend independently.
 for(const side of [1,-1]){
  const x=side*(3.1+swing*3.4),y=walk?-Math.max(0,side*Math.cos(phase*Math.PI/4))*2.2:0
  line(ink,5,side*3,-8,x,y-2)
  line(white,3.3,side*3,-8,x,y-2)
  oval(x+.8,y-1.4,3.45,1.65,ink)
  line('#af8c91',.85,x+.6,y-2,x+2.7,y-2.4)
 }
 c.translate(0,-lift)
 const hem=skirt?10:7.3
 const fabric=shade(0,hem,trim)
 shape(fabric,-5,-16,5,-16,hem,-6,hem-1,-4,2,-3,-hem,-4,-hem,-6)
 for(const k of [-1,0,1])line(trim[0],.9,k*3,-13,k*5-swing,-5.4)
 line(gold,.8,-hem+1,-5.8,1,-5,hem-1,-5.6)
 if(skirt)for(let j=-1;j<=1;j++)oval(j*5+1,-7.2,.8,.8,white)
 c.translate(bow?1:0,0)
 function arm(side){
  const back=side<0
  let x=side*7.5+side*swing*2.8,y=-11+Math.abs(swing)
  if(!back&&wave){x=12+beat*2;y=-24+beat}
  if(!back&&talk){x=12;y=-17+beat*1.6}
  if(bow&&!(back&&items[id])){x=side*2+3;y=-12}
  if(back&&items[id]&&!bow){x=-8+swing*1.6;y=-13+beat*.6}
  line(ink,7.6,side*4,-19,x,y)
  line(coat[1],5.6,side*4,-19,x,y)
  line(coat[2],1.2,side*4+1,-19,x+1,y)
  line(white,5.9,x*.9,y*.8-3.8,x,y)
  if(back){
   c.save();c.translate(x,y);c.rotate(swing*.15)
   switch(items[id]){
    case 'light':{
     line(ink,1,-1,0,-5,3,-8,0)
     const glow=c.createRadialGradient(-6,5,1,-6,5,10)
     glow.addColorStop(0,'#ffcd6799');glow.addColorStop(1,'#ff720000')
     oval(-6,5,10,10,glow)
     line('#be2b3b',1.5,-6,8,-6,11)
     oval(-6,5,4,4.4,'#ff4232',ink)
     oval(-6,5,2.4,4,'#ffad36');oval(-6,5,1.2,3.3,'#fff49b')
     for(const v of [1,9])line(ink,1.6,-8,v,-4,v)
     break}
    case 'wheel':
     line(ink,1.5,1,3,-5,-10);c.translate(-5,-10);c.rotate(phase*Math.PI/8)
     for(const color of ['#ff5261',gold,'#36cbb6',white]){
      shape(color,0,0,-4,-4,1,-5);c.rotate(Math.PI/2)
     }
     oval(0,0,1,1,gold);break
    case 'bag':
     oval(-3,3,4.2,4.5,shade(-3,4,silk[(dye+3)%8]),ink)
     line(gold,1.4,-5,0,-1,0);blossom(-3,3,1.1);break
    case 'fan':
     shape(white,0,1,-9,-4,-7,-8,-3,-10,0,-9)
     for(const k of [2,4,6])line('#ba683e',.7,0,0,-k,-8+k*.45)
     blossom(-5,-6,1);break
    case 'scroll':case 'book':
     shape(items[id]==='book'?'#304884':white,-7,-5,-2,-7,2,3,-3,5)
     line(gold,1.4,-5,0,-1,-2);line('#d44939',1,-3,-1,-2,2)
   }
   c.restore()
  }
  oval(x,y,2,2.2,skin,ink,.85)
 }
 arm(1)
 shape(shade(0,7,coat),-6,-20,5,-20,7,-13,1,-11,-7,-12)
 line(white,1.8,-4,-20,2,-15,5,-19)
 line(trim[0],2,-5,-13,5,-13)
 line(gold,1.1,2,-14,4,-9);oval(2,-14,1.5,1.2,'#fb5448',ink,.5)
 arm(-1)
 // Head and hair follow the neck, while the shoes stay on the paving.
 c.translate(bow?4:.6,-26+(bow?3:0)+(talk?beat*.55:0))
 c.rotate(bow?.34:wave?-.09:swing*.035)
 const locks=shade(0,10,hair)
 if(style==='bun'||old||style==='boy'){
  oval(-4,-8,4.6,4.4,locks,ink)
  line(gold,1.4,-8,-6,-1,-7)
 }
 if(style==='lady'){oval(-8,0,5,6,locks,ink);line(gold,1.3,-14,-3,-6,-1)}
 oval(0,-1,10,9.4,locks,ink,1.3)
 oval(1.8,1,8.4,7.6,shade(1,8,['#d27562','#ffc18b','#ffe3b6']),ink,.9)
 oval(-6.5,2.2,1.9,2.3,skin,ink,.75)
 for(const x of [0,7]){
  oval(x-1,4,1.9,1,'#f48b79')
  if(blink||bow||wave)line(ink,1.2,x-1,2,x,1.2,x+1,2)
  else{oval(x,1.5,1.28,2.05,ink);oval(x+.3,.65,.47,.63,white)}
  line(hair[1],.85,x-1.5,-1.6,x+.6,-1.9)
 }
 if(talk||wave)oval(3.7,4.7,1.45,beat===1?.55:1.4,'#912d40',ink,.5)
 else line('#9b453c',.85,2.5,4.5,3.6,5.1,4.8,4.6)
 if(old){
  shape(white,-2,6,3,7,8,6,6,10,2,12)
  line(white,2,-1,5,3,4,7,5)
 }
 shape(locks,-9,1,-9,-5,-5,-9,2,-10,8,-7,10,-2,6,-3,4,-5,1,-2,-4,-1,-5,3,-6,0)
 line(hair[2],1.1,-7,-4,-4,-6,0,-7)
 if(hat){
  shape('#201a36',-8,-8,-6,-17,4,-17,6,-8)
  line('#645779',1.4,-5,-15,-5,-10)
  oval(-1,-8,14.5,2.35,'#27213e',ink,1.3)
  line('#797694',.9,-13,-8,-6,-8.8,10,-8.6)
  for(let i=0;i<6;i++)oval(-7+i*.4,-4+i*2.1,.82,.82,i%2?gold:trim[2])
 }else if(winter||child){
  oval(-1,-7,9,5.5,shade(0,10,trim),ink)
  oval(-2,-12,2.7,2.4,white,ink)
  line(ink,5.4,-8,1,-8,-4,-3,-6,7,-6)
  line(winter?white:trim[2],3.9,-8,1,-8,-4,-3,-6,7,-6)
  blossom(-8,-2,1.6)
 }else if(skirt){
  line(gold,1,-8,0,-9,6);oval(-9,6,1,1.4,trim[2])
  blossom(-8,-2,2);blossom(-5,-4,1.15)
 }else if(!old){
  line(trim[1],2.6,-9,-3,1,-5,8,-5);oval(3,-5,1.3,1.3,gold)
 }
 frames.set(key,sheet)
 return sheet
}
