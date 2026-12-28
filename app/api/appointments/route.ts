import {validate} from '../../../lib/validate'
import {configured,db,json,payload} from '../../../lib/server'
export async function POST(req:Request){
 if(!configured())return json(503)
 const record=validate(await payload(req).catch(()=>null))
 if(!record)return json(400)
 try{
 const {error}=await db().from('appointments').insert(record)
 if(error)return json(error.code==='23505'?409:error.code==='P0001'?429:503)
 return json(201,{status:'requested'})
 }catch{return json(503)}
}
