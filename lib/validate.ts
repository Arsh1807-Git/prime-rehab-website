import {treatments} from './data.ts'
export function validate(raw:unknown,now=Date.now()){
 if(!raw||typeof raw!=='object')return null
 const obj=raw as Record<string,unknown>
 const str=(key:string)=>typeof obj[key]==='string'?obj[key].trim():''
 const name=str('name'),phone=str('phone').replace(/^\+/,''),email=str('email'),service=str('service'),date=str('date'),time=str('time'),visit=str('visit'),message=str('message')
 if(name.length<2||name.length>90||!/^\d{10,15}$/.test(phone)||email.length>180||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||message.length>400)return null
 if(str('consent')!=='on'||!treatments.some(t=>t[0]===service)||!['clinic','home'].includes(visit)||(service==='home'&&visit!=='home'))return null
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return null
 const day=Date.parse(date+'T00:00:00Z'),slot=Date.parse(date+'T'+time+':00+05:30')
 if(!Number.isFinite(day)||new Date(day).toISOString().slice(0,10)!==date||!(slot>now))return null
 return {name,phone:phone.length===10?'91'+phone:phone,email:email||null,service,preferred_at:new Date(slot).toISOString(),visit,message:message||null,consent:true}
}
