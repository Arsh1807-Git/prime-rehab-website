export function init(){
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
 const ac=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:ac.signal})
 const menu=open=>{$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
 const scroll=()=>{$('header').classList.toggle('scrolled',scrollY>8)
 }
 on(window,'scroll',scroll);scroll()
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{rootMargin:'0px 0px 20px'})
 all('.title,.grid,.journey').forEach(el=>io.observe(el))
 all('.grid').forEach(g=>Array.from(g.children).forEach((el,i)=>el.style.setProperty('--wait',i%3*90+'ms')))
 function zone(id){all('[data-zone]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.zone===id));all('.related').forEach((el,i)=>el.hidden=i!==Number(id))}
 zone('0')
 on(document,'keydown',e=>{if(e.key==='Escape')menu(false)})
 on(document,'click',e=>{
 const el=e.target.closest('button,a')
 if(!e.target.closest('nav,.menu'))menu(false)
 if(!el)return
 if(el.matches('.menu'))menu(!$('nav').classList.contains('open'))
 if(el.matches('nav a'))menu(false)
 if(el.matches('.close'))el.closest('dialog').close()
 if(el.matches('.qa button')){const open=el.getAttribute('aria-expanded')==='true';el.setAttribute('aria-expanded',!open);el.nextElementSibling.inert=open}
 if(el.matches('[data-zone]'))zone(el.dataset.zone)
 if(el.matches('.gallery')){const img=$('#light img');img.src=el.dataset.src;img.alt=el.innerText;$('#light').showModal()}
 })
 return ()=>{ac.abort();io.disconnect()}
}
