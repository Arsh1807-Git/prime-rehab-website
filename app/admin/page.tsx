'use client'
import {useState,useMemo} from 'react'
import {createClient} from '@supabase/supabase-js'
import {CalendarDays,LogOut,RefreshCw} from 'lucide-react'
import {treatments} from '../../lib/data'
type Row={id:string,name:string,email:string|null,phone:string,preferred_at:string,visit:string,message:string|null,service:string,status:string}
const style='p-3 border border-emerald-800/20 rounded-xl bg-white'
const button='p-3 bg-emerald-800 text-white rounded-xl flex gap-2 items-center cursor-pointer disabled:opacity-50'
export default function Admin(){
 const client=useMemo(()=>process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,{auth:{persistSession:false,detectSessionInUrl:false}}):null,[])
 const [rows,setRows]=useState<Row[]|null>(null),[busy,setBusy]=useState(false),[notice,msg]=useState(''),[page,setPage]=useState(0)
 async function load(n:number,change?:{id:string,status:string},login?:FormData){
 setBusy(true);msg('')
 try{
 if(!client)throw Error()
 if(login){const {error}=await client.auth.signInWithPassword({email:String(login.get('email')),password:String(login.get('password'))});if(error)throw Error()}
 const session=(await client.auth.getSession()).data.session
 if(!session)throw Error()
 const headers={Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'}
 if(change){const result=await fetch('/api/admin',{method:'PATCH',headers,body:JSON.stringify(change)});if(!result.ok)throw Error()}
 const res=await fetch('/api/admin?page='+n,{headers,cache:'no-store'})
 if(!res.ok)throw Error()
 setRows(await res.json());setPage(n)
 }catch{setRows(null);msg('Access or update failed. Check your account and connection, then sign in again.')}
 finally{setBusy(false)}
 }
 return <main className="min-h-screen bg-stone-50 p-6 text-emerald-950"><div className="max-w-5xl mx-auto py-10">
 <a href="/">← Prime Rehab</a><h1 className="flex items-center gap-3 text-3xl font-semibold my-6"><CalendarDays/>Appointment requests</h1>
 <p role="status">{notice}</p>
 {!client?<p>Administration is not configured.</p>:!rows?<form className="grid gap-4 max-w-md" onSubmit={e=>{e.preventDefault();void load(0,undefined,new FormData(e.currentTarget))}}>
 <input className={style} required type="email" name="email" autoComplete="username" aria-label="Email" placeholder="Admin email"/>
 <input className={style} required type="password" name="password" autoComplete="current-password" aria-label="Password" placeholder="Password"/>
 <button className={button} disabled={busy}>Sign in</button></form>:<>
 <div className="flex flex-wrap gap-4 my-4"><button className={button} disabled={busy} onClick={()=>load(page)}><RefreshCw/>Refresh</button>
 <button className={button} disabled={busy} onClick={()=>{setRows(null);void client.auth.signOut()}}><LogOut/>Sign out</button></div>
 <p>All times are IST. Contact patients directly to confirm. Status changes do not send notifications.</p>
 {!rows.length&&<p>No requests on this page.</p>}
 {rows.map(r=><article key={r.id} className="my-4 rounded-2xl bg-white shadow-sm p-5 flex flex-wrap gap-4 justify-between items-center">
 <div className="break-all"><h2 className="text-lg font-semibold">{r.name} · {new Date(r.preferred_at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})}</h2>
 <a href={'tel:+'+r.phone}>+{r.phone}</a> {r.email}<p>{treatments.find(d=>d[0]===r.service)?.[1]} · {r.visit}</p><p>{r.message}</p></div>
 <select className={style} value={r.status} disabled={busy} aria-label={'Status for '+r.name} onChange={e=>load(page,{id:r.id,status:e.target.value})}>
 {['requested','confirmed','cancelled','completed'].map(s=><option key={s}>{s}</option>)}</select></article>)}
 <div className="flex gap-4"><button className={button} disabled={busy||page===0} onClick={()=>load(page-1)}>Previous</button><button className={button} disabled={busy||rows.length<30} onClick={()=>load(page+1)}>Next</button></div></>}
 </div></main>
}
