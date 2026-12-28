const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
 try{
 const p=await b.newPage()
 p.setDefaultTimeout(4000)
 const {render}=await import('../lib/render.ts'),{svg}=await import('../lib/icons.ts')
 let responses=[503,409,201],calls=0
 await p.route('**/*',async r=>{
 const path=new URL(r.request().url()).pathname
 if(path==='/api/appointments'){
 calls++
 const next=responses.shift()
 assert.equal(r.request().postDataJSON().visit,'home')
 await new Promise(resolve=>setTimeout(resolve,100))
 return r.fulfill({status:next,json:{}})
 }
 if(path==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><html lang="en"><meta charset="utf-8"><link rel="stylesheet" href="/site.css"><body id="top">'+render(false,'',true,svg,'home-visits')+'<script type="module">import {init} from "/interact.js";init()</script></body></html>'})
 return r.fulfill({path:'public'+path})
 })
 await p.goto('http://localhost:4173/')
 await p.click('#visits button')
 await p.fill('[name=name]','Demo Test')
 await p.fill('[name=phone]','9000000000')
 await p.fill('[name=time]','14:30')
 await p.fill('[name=date]','2020-01-01')
 await p.check('[name=consent]')
 await p.click('form button')
 assert.equal(calls,0)
 await p.fill('[name=date]','2099-10-10')
 for(const message of ['Unable','already exists','Request received']){
 await p.evaluate(()=>{const form=document.querySelector('form');form.requestSubmit();form.requestSubmit()})
 await p.locator('[role=status]').filter({hasText:message}).waitFor()
 }
 assert.equal(calls,3)
 console.log('Simulated booking responses, past dates and double submissions passed')
 }finally{await b.close()}
})()
