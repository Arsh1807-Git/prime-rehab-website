import {notFound} from 'next/navigation'
import {clinic as c} from '../../lib/clinic'
import {treatments,hindi,pages,pageLabels} from '../../lib/data'
import {render} from '../../lib/render'
import {svg} from '../../lib/icons'
import {configured} from '../../lib/server'
import Client from './Client'
import {generated} from '../../lib/generated'
type Props={params:Promise<{path?:string[]}>}
export const dynamic='force-dynamic'
async function info({params}:Props){
 const path=(await params).path||[],hi=path[0]==='hi',parts=path.slice(hi?1:0)
 const item=(hi?hindi:treatments).find(a=>a[0]===parts[1])
 const page=parts.length===1?parts[0]:''
 if(!pages.includes(page))notFound()
 if(parts.length>1&&(parts.length!==2||parts[0]!=='treatments'||!item))notFound()
 const suffix=item?'/treatments/'+item[0]:page?'/'+page:''
 return {hi,page,slug:item?.[0]||'',suffix,title:(item?.[1]||(page?pageLabels[+hi][pages.indexOf(page)]:null)||(hi?'अयोध्या में फिजियोथेरेपी':'Physiotherapy Clinic in Ayodhya'))+' | Prime Rehab',url:c.site+(hi?'/hi':'')+suffix}
}
export async function generateMetadata(p:Props){
 const {title,url,suffix,hi}=await info(p)
 const description=hi?'सोहावल, अयोध्या में फिजियोथेरेपी और घर पर पुनर्वास सेवा।':'Physiotherapy in Sohawal, Ayodhya (Faizabad). Back pain care, sports and stroke rehabilitation, and home physiotherapy in Ayodhya.'
 return {title,description,robots:{index:c.reviewed,follow:c.reviewed},alternates:{canonical:url,languages:{en:c.site+suffix,hi:c.site+'/hi'+suffix}},openGraph:{title,description,url,images:[c.site+c.hero]}}
}
export default async function Page(p:Props){
 const {hi,slug,url,page}=await info(p)
 const schema={'@context':'https://schema.org','@type':'MedicalClinic',name:c.name,url,image:c.site+c.gallery[0][0],telephone:c.phone||undefined,address:{'@type':'PostalAddress',addressLocality:'Ayodhya',addressRegion:'Uttar Pradesh',addressCountry:'IN',streetAddress:c.addressVerified?c.address:undefined}}
 const icon=(key:string)=>generated[key]||svg(key)
 return <>{c.reviewed&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}<Client html={render(hi,slug,configured(),icon,page)}/></>
}
