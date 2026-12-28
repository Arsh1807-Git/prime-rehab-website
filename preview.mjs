import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {render} from './lib/render.ts'
import {svg} from './lib/icons.ts'
import {treatments,pages} from './lib/data.ts'
const port=Number(process.env.PORT||4173)
createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file=/^\/([a-z0-9-]+)\.(png|webp|css|js)$/.exec(path)
 if(file){try{const data=readFileSync('public'+path);res.setHeader('Content-Type',({css:'text/css',js:'text/javascript'})[file[2]]||'image/'+file[2]);return res.end(data)}catch{}}
 const parts=path.split('/').filter(Boolean)
 const hi=parts[0]==='hi'
 if(hi)parts.shift()
 const page=parts[0]||'',slug=parts[1]||''
 if(parts.length>2||!pages.includes(page)||slug&&(page!=='treatments'||!treatments.some(t=>t[0]===slug))){res.writeHead(404);return res.end('Unavailable in offline preview')}
 res.setHeader('Content-Type','text/html;charset=utf-8')
 res.end(`<!doctype html><html lang="${hi?'hi':'en'}"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prime Rehab · Preview</title><link rel="stylesheet" href="/site.css"><body id="top">${render(hi,slug,false,svg,page)}<script type="module">import {init} from '/interact.js';init()</script></body></html>`)
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
