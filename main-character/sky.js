// A pixel panorama in logical pixels. The river, hills and skyline adapt to the viewport.
function panorama(canvas, seed=23, card=false){
 const box=canvas.getBoundingClientRect()
 const w=canvas.width=Math.round(box.width/(card?1.8:Math.max(1.75,box.width/620)))
 const h=canvas.height=Math.round(box.height*w/box.width)
 const g=canvas.getContext('2d')
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const int=(a,b)=>Math.floor(a+rand()*(b-a+1))
 const rect=(x,y,u,v,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(u),Math.round(v))}
 function dot(x,y,r,c){for(let j=-r;j<=r;j++){let k=Math.floor(Math.sqrt(r*r-j*j));rect(x-k,y+j,k*2+1,1,c)}}
 const wide=box.width>=830&&!card
 const H=Math.round(card?h*.76:wide?h*.67:Math.max(h*.34,Math.min(h*.56,h-200)))
 const x0=Math.round(w*(wide?.24:.54)), sunY=Math.round(H*.68), R=Math.max(6,Math.round(Math.min(H*.13,w*.092)))
 const grad=g.createLinearGradient(0,0,0,H*1.12)
 const palettes=[['#101737','#35377c','#9169ad','#eb8d95','#ffbd80','#ffd491','#855e9d'],['#111d48','#244f8a','#638bc3','#a9c8de','#ffd1af','#fda58b','#574994'],['#1d183c','#533989','#af77b4','#e587b8','#ffc8ab','#fdaf8e','#6d477c']]
 const palette=palettes[card?seed%3:0]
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
 const towerX=Math.round(w*(wide?.105:.205)),peak=Math.floor(H*.63)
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
 if(card)return
 const rail=Math.round(wide?h*.827:Math.min(H+.09*h,h-179)),ink='#101431'
 rect(0,rail,w,5,ink);rect(0,rail,w,1,'#f09282')
 for(let i=3;i<w;i+=22)rect(i,rail+4,2,h-rail,ink)
 rect(0,rail+23,w,3,ink)
 const cx=Math.round(w*(wide?.28:.79))
 function cat(x,y){
  const rows=['.#.....#..','.##...##..','.#######..','#########.','#########.','.#######..','..#####...','..######..','..#######.','.########.','.#########','##########','##########','.########.']
  rows.forEach((row,j)=>[...row].forEach((p,i)=>{if(p==='#'){rect(x+i,y+j,1,1,ink);if(row[i-1]!=='#'&&j<11)rect(x+i,y+j,1,1,'#ffc18f')}}))
  for(let k=0;k<15;k++)rect(x+8+Math.round(Math.sin(k*.3)*2)+k*.48,y+12+k,2,2,ink)
 }
 cat(cx,rail-14)
 for(let side of [0,w]){
  for(let j=0;j<40;j++){
   const x=int(0,Math.max(12,w*.1)),y=rail+int(-12,34)+x*.34
   dot(side===0?x:w-x,Math.round(y),int(2,8),rand()<.3?'#21204a':ink)
  }
 }
 const shade=g.createLinearGradient(0,rail,0,h)
 shade.addColorStop(0,'#0b102000');shade.addColorStop(wide?.9:.45,'#0c1027f0');shade.addColorStop(1,'#080e22')
 rect(0,rail,w,h-rail,shade)
}
