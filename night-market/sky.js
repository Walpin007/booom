function paint(){
const c=document.querySelector('canvas'),w=c.clientWidth,h=c.clientHeight,a=c.getContext('2d'),s=Math.min(devicePixelRatio,2)
c.width=w*s;c.height=h*s;a.scale(s,s)
let seed=28;const r=()=> (seed=seed*16807%2147483647)/2147483647
const mobile=w<=760,x=mobile?w/2:w/2-Math.min(.88*w,1160)*.25,y=mobile?263:Math.max(440,h*.55),R=mobile?42:Math.min(89,h*.1),water=y+R*1.55
function dot(x,y,r,color){a.fillStyle=color;a.beginPath();a.arc(x,y,r,0,7);a.fill()}
function line(x,y,X,Y,k,color){a.strokeStyle=color;a.lineWidth=k;a.beginPath();a.moveTo(x,y);a.lineTo(X,Y);a.stroke()}
let g=a.createRadialGradient(x,y,0,x,y,w*.66);g.addColorStop(0,'#668397');g.addColorStop(.32,'#234667');g.addColorStop(1,'#09152b');a.fillStyle=g;a.fillRect(0,0,w,h)
for(let j=0;j<w*.53;j++)dot(r()*w,r()*water,r()**3*1.5+.2,'rgba(255,233,186,'+r()+')')
a.shadowColor='#ffdc8d';a.shadowBlur=43;dot(x,y,R,'#ffe2a0');a.shadowBlur=0
for(let i=0;i<3500;i++){let q=r()*6.283,t=R*Math.sqrt(r());dot(x+Math.cos(q)*t,y+Math.sin(q)*t,r()*R*.045,'#fffae524')}
for(let i=0;i<24;i++){let X=x+(r()-.5)*R*6,Y=y+(r()-.23)*R*2;line(X,Y,X+r()*R,Y,r()*2,'#ffe9bc78')}
for(let j=0;j<4;j++){
let z=0,color=['#47627a','#324f6b','#1b3855','#102943'][j]
for(let i=0;i<w;i++){
z=z*.93+(r()-.5)*3
let t=(i-x)/R,f=water-R*(.15+(3-j)*.16+Math.min(2.2,Math.abs(t))*(.68+.23*Math.sin(t*3+j*2)+.11*Math.cos(t*8+j)+.04*Math.sin(t*24)))-z
a.fillStyle=color;a.fillRect(i,f,1.2,water-f+1)
if(j>1&&r()<.45)line(i,f,i,f-r()*R*.14,1,color)
}}
g=a.createLinearGradient(0,water,0,h);g.addColorStop(0,'#345472');g.addColorStop(1,'#071526');a.fillStyle=g;a.fillRect(0,water,w,h)
for(let i=0;i<3000;i++){let X=r()*w,Y=water+r()*(h-water);line(X,Y,X+r()*34,Y,r()*1.6,'#829aab24')}
for(let j=0;j<380;j++){let t=r(),X=x+(r()+r()-1)*R*(.38+t*1.2),Y=water+t*(h-water);line(X,Y,X+r()*R*.32,Y,r()*2,'rgba(255,212,134,'+r()*(1-t)+')')}
function pine(X,Y,L){
let col='#071828';line(X,Y,X,Y-L,L*.037,col)
for(let k=0;k<55;k++){let t=r(),D=(r()-.5)*L*(.09+.53*t),v=Y-L+t*L*.82
line(X,v,X+D,v+Math.abs(D)*.36,L*.014,col)
for(let j=0;j<18;j++){let p=r();dot(X+D*p,v+Math.abs(D)*p*.36-r()*L*.038,L*r()*.029,col)}}}
for(let i=0;i<w;i++){let low=water+R*(.63+Math.sin(i/w*14)*.16)-Math.max(0,1-i/x)*R*1.1
low+=R*1.7*Math.pow(Math.max(0,1-Math.abs(i-x)/(x*.59)),3);if(low<h){a.fillStyle='#071828';a.fillRect(i,low,1.1,h-low);if(r()<.15&&Math.abs(i-x)>x*.32)pine(i,low+5,R*(r()+.1)*(i<x*.74?1-i/x:.55))}}
pine(x*.18,water+20,R*3.25);pine(x*.34,water+22,R*2.12)
for(let i=0;i<w*h/7;i++)dot(r()*w,r()*h,.65,'#fff4cc0e')
}
let last=innerWidth;onresize=()=>{if(!document.querySelector("#house").hidden&&(innerWidth!==last||innerWidth>760)){paint();last=innerWidth}}
