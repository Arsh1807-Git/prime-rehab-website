export function init(){
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
 const ac=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:ac.signal})
 const hi=document.documentElement.lang==='hi', t=(a,b)=>hi?b:a
 const menu=open=>{$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
 const scroll=()=>{$('header').classList.toggle('scrolled',scrollY>8)
 }
 on(window,'scroll',scroll);scroll()
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{rootMargin:'0px 0px 20px'})
 all('.title,.grid,.journey').forEach(el=>io.observe(el))
 all('.grid').forEach(g=>Array.from(g.children).forEach((el,i)=>el.style.setProperty('--wait',i%3*90+'ms')))
 const dialog=$('#booking'),form=$('form'),f=form.elements,status=$('[role=status]')
 const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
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
 if(el.matches('[data-book]')){
 if(!form.dataset.sending){form.hidden=false;form.style.display='';status.textContent='';f.date.min=today();f.service.value=el.dataset.book;f.visit.value=f.service.value==='home'?'home':'clinic'}
 dialog.showModal();dialog.scrollTop=0}
 })
 on(f.service,'change',()=>{if(f.service.value==='home')f.visit.value='home'})
 on(f.visit,'change',()=>{if(f.visit.value==='clinic'&&f.service.value==='home')f.service.value=''})
 on(form,'submit',async e=>{
 e.preventDefault();const btn=form.querySelector('button')
 if(btn.disabled||form.dataset.sending)return
 const data=Object.fromEntries(new FormData(form))
 if(Date.parse(data.date+'T'+data.time+':00+05:30')<=Date.now()){status.textContent=t('Select a future time.','भविष्य का समय चुनें।');status.scrollIntoView();return}
 btn.disabled=true;form.dataset.sending='yes';status.textContent=t('Sending…','भेज रहे हैं…')
 try{const res=await fetch('/api/appointments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)})
 if(!res.ok)throw Error(String(res.status))
 form.reset();form.style.display='none';status.textContent=t('Request received. Please wait for the clinic to confirm your appointment.','अनुरोध मिला। क्लिनिक से पुष्टि की प्रतीक्षा करें।')
 }catch(err){status.textContent=err.message==='409'?t('A request already exists for this number and time.','इस नंबर और समय के लिए अनुरोध मौजूद है।'):t('Unable to verify submission. Check your details or contact the clinic.','अनुरोध की पुष्टि नहीं हुई। जानकारी जाँचें या संपर्क करें।')}
 finally{btn.disabled=false;delete form.dataset.sending;status.scrollIntoView({block:'nearest'})}
 })
 return ()=>{ac.abort();io.disconnect()}
}
