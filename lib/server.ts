import {createClient} from '@supabase/supabase-js'
export function configured(){return !!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY&&process.env.ADMIN_USER_IDS&&process.env.PUBLISH_REVIEWED==='true')}
export function db(){
 return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
}
export function json(status:number,data:unknown={}){return Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})}
export async function payload(req:Request){
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>8192)return null
 const origin=req.headers.get('origin')
 if(origin&&origin!==(process.env.SITE_URL||new URL(req.url).origin))return null
 const reader=req.body?.getReader()
 if(!reader)return null
 const decoder=new TextDecoder()
 let bytes=0,out=''
 while(true){
 const {done,value}=await reader.read()
 if(done)break
 bytes+=value.length
 if(bytes>8192){await reader.cancel();return null}
 out+=decoder.decode(value,{stream:true})
 }
 return JSON.parse(out+decoder.decode())
}
