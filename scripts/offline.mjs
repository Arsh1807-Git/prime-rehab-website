import {readFileSync,writeFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
const read=p=>readFileSync(p,'utf8')
const code=['lib/clinic.ts','lib/data.ts','lib/icons.ts','lib/render.ts','public/interact.js'].map(file=>stripTypeScriptTypes(read(file).replace(/^import .*$/gm,'').replaceAll('export ','').replaceAll('process.env.SITE_URL','""').replaceAll('process.env.PUBLISH_REVIEWED','"false"'))).join('\n')
const photos=Object.fromEntries(['logo.png','doctor.webp','entrance.webp','clinic.webp','therapy.webp','home.webp'].map(name=>['/'+name,'data:image/'+name.split('.')[1]+';base64,'+readFileSync('public/'+name).toString('base64')]))
writeFileSync('Prime-Rehab-Preview.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prime Rehab • Offline preview</title><style>${read('public/site.css')}</style><body id="top"><div id="site"></div><script type="module">
${code}
const c=clinic, photos=${JSON.stringify(photos)}
let cleanup
function display(){
 const [path,anchor]=decodeURIComponent(location.hash.slice(1)||'/').split('#')
 const hi=path==='/hi'||path.startsWith('/hi/')
 const key=path.split('/').filter(Boolean)[hi?1:0]||''
 const page=pages.includes(key)?key:''
 document.title=pageLabels[+hi][pages.indexOf(page)]+' | Prime Rehab'
 document.documentElement.lang=hi?'hi':'en'
 if(cleanup)cleanup()
 const site=document.getElementById('site')
 site.innerHTML=render(hi,path.includes('treatments/')?path.split('/').pop():'',false,svg,page).replace(/(src|data-src)="(\\/[^"]+)"/g,(m,k,v)=>photos[v]?k+'="'+photos[v]+'"':m).replaceAll("url('/logo.png')","url('"+photos['/logo.png']+"')")
 site.querySelectorAll('a').forEach(a=>{let href=a.getAttribute('href');if(href.startsWith('/')||href.startsWith('#'))a.setAttribute('href','#'+encodeURIComponent(href.startsWith('#')?path+href:href))})
 cleanup=init()
 scrollTo({top:0,behavior:'instant'})
 if(anchor)document.getElementById(anchor)?.scrollIntoView({behavior:'instant'})
}
window.addEventListener('hashchange',display)
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||!a.hash)return
 const [path,anchor]=decodeURIComponent(a.hash.slice(1)).split('#')
 const current=decodeURIComponent(location.hash.slice(1)||'/').split('#')[0]
 if(path===current){e.preventDefault();document.getElementById(anchor||'top')?.scrollIntoView()}
})
display()
</script></body></html>`)
