const assert=require('node:assert/strict')
;(async()=>{
 const {render}=await import('../lib/render.ts')
 const {svg}=await import('../lib/icons.ts')
 const {pages,treatments}=await import('../lib/data.ts')
 for(const hi of [false,true]){
  for(const [page,slug] of [...pages.map(p=>[p,'']),...treatments.map(([id])=>['treatments',id])]){
   const html=render(hi,slug,true,svg,page)
   assert.doesNotMatch(html,/<form|id="booking"/)
   const links=[...html.matchAll(/<a [^>]*data-book="([^"]*)" href="([^"]+)"/g)]
   assert.ok(links.length>=2)
   for(const [,id,href] of links){
    const url=new URL(href)
    assert.equal(url.origin+url.pathname,'https://wa.me/918052446256')
    const text=url.searchParams.get('text')
    assert.ok(text.startsWith(hi?'नमस्ते':'Hello'))
    if(id==='home'||page==='home-visits')assert.match(text,/home visit|घर पर/)
   }
  }
 }
 console.log('Verified bilingual WhatsApp links on all 40 pages')
})()
