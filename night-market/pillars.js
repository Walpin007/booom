// UTC timestamps below represent wall clocks, independent of the device timezone.
export const stems='甲乙丙丁戊己庚辛壬癸', branches='子丑寅卯辰巳午未申酉戌亥', elements='목화토금수'
export const names=['시주','일주','월주','연주','세운','대운','월운']
export const ko=s=>[...s].map(c=>'갑을병정무기경신임계자축인묘진사오미신유술해'[(stems+branches).indexOf(c)]).join('')
export const hidden=b=>LunarUtil.ZHI_HIDE_GAN[b]
export const element=c=>stems.indexOf(branches.includes(c)?hidden(c)[0]:c)>>1
export const ten=(day,c)=>((element(c)-element(day)+5)%5)*2+((stems.indexOf(day)+stems.indexOf(c))%2)
const hour=3600000
function instant(ms){
 const d=new Date(ms)
 return Solar.fromYmdHms(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),d.getUTCHours(),d.getUTCMinutes(),0).getLunar()
}
function boundary(l,forward){
 const t=(forward?l.getNextJie():l.getPrevJie()).getSolar()
 return Date.UTC(t.getYear(),t.getMonth()-1,t.getDay(),t.getHour()+1,t.getMinute(),t.getSecond())
}
export function chart(y,m,d,h,n,minutes=0){
 const u=h==null,clock=Date.UTC(y,m-1,d,u?12:h,u?0:n),l=instant(clock-hour)
 const local=clock+(u?0:minutes)*60000,day=instant(local).getDayInGanZhi(),b=Math.floor((new Date(local).getUTCHours()+1)/2)%12
 const pillars=[u?'':stems[(stems.indexOf(day[0])*2+b)%10]+branches[b],day,l.getMonthInGanZhiExact(),l.getYearInGanZhiExact()]
 const prev=boundary(l,false),next=boundary(l,true)
 const border=[prev,next].some(t=>Math.floor(t/(24*hour))===Math.floor(clock/(24*hour)))
 return {pillars,prev,next,border,clock,local,u}
}
const pairs=[
 ['천간합','甲己 乙庚 丙辛 丁壬 戊癸',0],
 ['육합','子丑 寅亥 卯戌 辰酉 巳申 午未',1],
 ['충','子午 丑未 寅申 卯酉 辰戌 巳亥',1],
 ['형','子卯 辰辰 午午 酉酉 亥亥',1],
 ['파','子酉 丑辰 寅亥 卯午 巳申 未戌',1],
 ['해','子未 丑午 寅巳 卯辰 申亥 酉戌',1]]
export function links(list,target=-1){
 const found=[]
 list.forEach((v,i)=>{
 if(!v)return
 list.forEach((w,j)=>{
 if(!w||i>=j||target>=0&&i!==target&&j!==target)return
 for(const [type,items,k] of pairs){
 const match=items.split(' ').find(x=>x===v[k]+w[k]||x===w[k]+v[k])
 if(match)found.push({type,ids:[i,j],pair:match})
 }
 })
 })
 for(const [type,sets] of [['삼합',['申子辰','亥卯未','寅午戌','巳酉丑']],['삼형',['寅巳申','丑戌未']]]){
 for(const pair of sets){
 const ids=[...pair].map(c=>target>=0&&list[target]?.[1]===c?target:list.findIndex(v=>v[1]===c))
 if(!ids.includes(-1)&&(target<0||ids.includes(target)))found.push({type,ids,pair})
 }}
 return found
}
export function profile(p){
 const day=p[1][0],base=element(day),weights=[0,0,0,0,0],count=weights.slice()
 p.forEach((v,i)=>{
 if(!v)return
 for(const c of v)count[element(c)]++
 if(i!==1)weights[element(v[0])]+=10
 const hs=hidden(v[1])
 hs.forEach((c,j)=>weights[element(c)]+=[[],[10],[7,3],[6,3,1]][hs.length][j]*(i===2?2:1))
 })
 const total=weights.reduce((a,b)=>a+b),support=(weights[base]+weights[(base+4)%5])/total
 const strength=support<.4?0:support>.6?2:1
 const order=[0,1,2,3,4].sort((i,j)=>weights[j]-weights[i])
 const balance=(strength===0?[4,0]:strength===2?[1,2,3]:[]).map(k=>(base+k)%5).sort((i,j)=>weights[i]-weights[j])
 const month=hidden(p[2][1]),visible=month.find(c=>[p[0][0],p[2][0],p[3][0]].includes(c))
 return {base,day,weights,count,total,strength,support,order,balance,visible,pattern:ten(day,visible||month[0]),natal:links(p)}
}
export function cycles(data,sex){
 if(!sex||data.u)return null
 const p=data.pillars,forward=(stems.indexOf(p[3][0])%2===0)===(sex==='m')
 const gap=Math.abs((forward?data.next:data.prev)-data.clock)
 const months=Math.round(gap/(72*hour)*12)
 const date=new Date(data.clock),entries=[]
 for(let i=0;i<15;i++){
 const k=(forward?1:-1)*(i+1)
 const pair=stems[(stems.indexOf(p[2][0])+k+60)%10]+branches[(branches.indexOf(p[2][1])+k+60)%12]
 entries.push({pair,from:Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+months+i*120,1)})
 }
 return {months,forward,entries,at:ms=>entries.filter(v=>v.from<=ms).at(-1)?.pair||''}
}
export function periods(){
 return Array.from({length:12},(_,i)=>{
 const l=instant(Date.UTC(2027,i,15,11))
 return {from:boundary(l,false),until:boundary(l,true),year:l.getYearInGanZhiExact(),pair:l.getMonthInGanZhiExact(),term:['소한','입춘','경칩','청명','입하','망종','소서','입추','백로','한로','입동','대설'][i]}
 })
}
