const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url'),path=require('node:path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
 const errors=[]
 try{
 const p=await b.newPage()
 p.setDefaultTimeout(4500)
 p.on('pageerror',e=>errors.push(e.message))
 const url=pathToFileURL(path.resolve('Prime-Rehab-Preview.html')).href
 for(const width of [320,390,768,1024,1120,1440]){
 await p.setViewportSize({width,height:850})
 await p.goto(url)
 await p.waitForSelector('.hero')
 for(let i=0;i<2;i++){
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width+' '+i)
 if(width<1101){await p.click('.menu');await p.waitForSelector('nav.open')}
 assert.equal(await p.locator('nav a').count(),7)
 await p.click('.lang')
 await p.waitForSelector(i?'html[lang=en]':'html[lang=hi]')
 }
 console.log('width',width)
 }
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.reload()
 await p.click('.actions a')
 await p.click('#treatments .treatment')
 await p.waitForSelector('.detail')
 await p.click('.detail button')
 assert.equal(await p.inputValue('[name=service]'),'orthopaedic')
 await p.keyboard.press('Escape')
 await p.click('.more')
 await p.click('nav a:nth-child(5)')
 await p.click('#visits button')
 assert.equal(await p.inputValue('[name=visit]'),'home')
 assert.equal(await p.locator('form button').isDisabled(),true)
 assert.equal(await p.evaluate(()=>document.querySelector('form').checkValidity()),false)
 await p.keyboard.press('Escape')
 await p.click('nav a:nth-child(3)')
 await p.waitForSelector('.zones')
 for(let i=0;i<10;i++){await p.click('.zones [data-zone="'+i+'"]');assert.equal(await p.locator('.related:visible').count(),1)}
 await p.click('nav a:nth-child(6)')
 await p.click('.gallery')
 await p.waitForSelector('#light[open] img')
 await p.keyboard.press('Escape')
 await p.click('nav a:first-child')
 await p.waitForSelector('.faq')
 for(const q of await p.locator('.qa button').all()){await q.click();assert.equal(await q.getAttribute('aria-expanded'),'true');await q.click()}
 assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.intro')).animationName),'none')
 const selectors=['.hero','#about','#treatments','#doctor','#visits','#gallery','#contact']
 for(const width of [390,1440]){
 await p.setViewportSize({width,height:840})
 for(let h=0;h<2;h++){
 for(const index of [1,2,3,4,5,6,0]){
 if(width<1101)await p.click('.menu')
 await p.locator('nav a').nth(index).click()
 await p.waitForSelector(selectors[index])
 assert.equal(await p.locator('main h1').count(),1)
 assert.equal(await p.locator('nav a.active').count(),1)
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+index+' '+h)
 if(index===6){
 assert.equal(await p.getAttribute('#contact .phone','href'),'tel:+918052446256')
 assert.equal((await p.innerText('#contact .phone')).trim(),'+91 80524 46256')
 if(process.env.CAPTURE&&!h)await p.screenshot({path:'.work/contact'+width+'.png'})
 }
 }
 assert.equal(await p.locator('.faq .qa').count(),8)
 for(const q of await p.locator('.faq .qa').all()){
 await q.locator('button').click()
 const lines=await q.locator('p').evaluate(el=>Math.round(el.offsetHeight/parseFloat(getComputedStyle(el).lineHeight)))
 if(lines>3)console.log('wrap',width,h,lines,await q.locator('button').innerText())
 await q.locator('button').click()
 }
 await p.click('.lang')
 await p.waitForSelector(h?'html[lang=en]':'html[lang=hi]')
 }
 }
 assert.deepEqual(errors,[])
 console.log('Interaction tests passed')
 }finally{console.log(errors);await b.close()}
})()
