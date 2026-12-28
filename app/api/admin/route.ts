import {configured,db,json,payload} from '../../../lib/server'
async function handle(req:Request){
 if(!configured())return json(503)
 const auth=req.headers.get('authorization')||''
 if(!auth.startsWith('Bearer '))return json(401)
 const client=db()
 const {data:{user},error}=await client.auth.getUser(auth.slice(7))
 if(error||!user||!process.env.ADMIN_USER_IDS?.split(',').map(s=>s.trim()).includes(user.id))return json(403)
 if(req.method==='GET'){
 const page=Number(new URL(req.url).searchParams.get('page')||0)
 if(!Number.isSafeInteger(page)||page<0||page>100000)return json(400)
 const {data,error}=await client.from('appointments').select('id,name,email,phone,preferred_at,service,visit,message,status,created_at').order('created_at',{ascending:false}).range(page*30,page*30+29)
 return error?json(503):json(200,data)
 }
 const body=await payload(req).catch(()=>null)
 if(!body||typeof body.id!=='string'||!/^[a-f0-9-]{36}$/i.test(body.id)||!['requested','confirmed','cancelled','completed'].includes(body.status))return json(400)
 const result=await client.from('appointments').update({status:body.status}).eq('id',body.id).select('id').single()
 return result.error?json(409):json(200)
}
export async function GET(req:Request){try{return await handle(req)}catch{return json(503)}}
export const PATCH=GET
