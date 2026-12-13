'use strict'
const projects = [
  {
    id: 'nexus-void', name: 'NEXUS VOID', icon: 'game', duration: '00:35',
    category: ['منصة ألعاب', 'Gaming platform'],
    summary: ['ست ألعاب متصفح تجمعها مكتبة واحدة. يستكشف اللاعب خريطة المجرّة، ويبدأ جولة، ثم يحفظ نتيجته أو يتحدّى لاعبًا آخر في لعبة الذاكرة.', 'Six browser games share a single library. Explore the galaxy, save a high score or challenge a second player to a live memory duel.'],
    reel: ['من خريطة المجرّة إلى جولة في Cosmic Drift وحفظ النتيجة.', 'From the galaxy map to a round of Cosmic Drift and a saved score.'],
    shots: [
      ['01-home','الصفحة الرئيسية','Home screen'],['02-atlas','خريطة المجرّة التفاعلية','Interactive galaxy map'],
      ['03-store','متجر الألعاب','Game store'],['04-cosmic-drift','تفاصيل لعبة Cosmic Drift','Cosmic Drift details'],
      ['05-gameplay','جولة في الفضاء','A round of Cosmic Drift'],['06-library','مكتبة اللاعب','Player library'],
      ['07-arabic-store','المتجر بالعربية على شاشة هاتف','Arabic store at phone width']
    ]
  },
  {
    id: 'velora-commerce', name: 'VÉLORA Commerce', icon: 'bag', duration: '00:25',
    category: ['تجارة إلكترونية','E-commerce'],
    summary: ['متجر للأزياء والعطور بالعربية والإنجليزية. يتيح للمتسوّق تصفّح ٤٠ منتجًا، واختيار الحجم المناسب، ومراجعة تكلفة الشحن والضريبة قبل تأكيد الطلب التجريبي.', 'A fashion and fragrance store in Arabic and English. Browse 40 products, select a size and check shipping and tax before placing a simulated order.'],
    reel: ['البحث عن عطر واختيار حجم العبوة ومراجعة إجمالي السلّة.', 'Find a fragrance, select the bottle size and review the bag total.'],
    shots: [
      ['home','واجهة المتجر','Storefront'],['collection','مجموعة العطور','Fragrance collection'],['product','تفاصيل العطر وخيارات الحجم','Product details and sizes'],['bag','سلّة التسوّق وتكلفة الطلب','Shopping bag and totals'],['mobile-ar','المتجر على شاشة هاتف','Arabic mobile storefront']
    ]
  },
  {
    id:'novacare', name:'NovaCare', icon:'care', duration:'00:22',
    category:['رعاية صحية','Healthcare'],
    summary:['نظام مواعيد لعيادة افتراضية. يبحث المريض عن طبيب بحسب التخصّص، ويختار وقتًا متاحًا، ويتابع طلب الحجز بعد مراجعته من قِبل العيادة.', 'An appointment portal for a fictional clinic. Patients can find a doctor by specialty, choose an available time and follow the clinic’s response to their request.'],
    reel:['من البحث عن طبيب إلى اختيار موعد وعرضه بالعربية في الوضع الداكن.', 'Find a doctor and view available times in English and Arabic dark mode.'],
    shots:[
      ['home','واجهة المركز الطبي','Clinic home page'],['directory','دليل الأطباء','Doctor directory'],['profile','ملف الطبيبة وأوقات الدوام','Doctor profile and clinic hours'],['booking','المواعيد المتاحة','Available appointments'],['booking-ar','الحجز بالعربية في الوضع الداكن','Arabic booking in dark mode'],['mobile-ar','الصفحة الرئيسية على شاشة هاتف','Arabic mobile home page']
    ]
  },
  {
    id:'nexora-erp',name:'NEXORA ERP',icon:'chart',duration:'00:30',
    category:['إدارة الأعمال','Business management'],
    summary:['نظام لإدارة متاجر التجزئة يربط نقطة البيع بالمخزون والحسابات. يتيح تتبّع المبيعات والمرتجعات ومقارنة أداء الفروع عبر ثلاث شركات تجريبية.', 'A retail workspace linking point of sale, stock and finance. Follow purchases and returns across three fictional companies and compare branch performance.'],
    reel:['تبديل الفروع ومراجعة المخزون وإضافة المنتجات إلى نقطة البيع وقراءة التقارير المالية.', 'Switch branches, check stock, add items at the register and review financial reports.'],
    shots:[
      ['dashboard','نظرة عامة على أداء الشركة','Business dashboard'],['inventory','المنتجات وحركة المخزون','Products and inventory'],['point-of-sale','شاشة نقطة البيع','Point of sale'],['finance','لوحة التقارير المالية','Finance reports'],['mobile-ar','لوحة الأداء على شاشة هاتف','Arabic dashboard at phone width']
    ]
  }
]
const labels={
  author:['أحمد','Ahmed'],portfolio:['معرض الأعمال','Portfolio'],
  terms:['حقوق الاستخدام','Usage rights'],watch:['شاهد العرض','Watch demo'],
  projects:['جميع المشاريع','All projects'],reserved:['جميع الحقوق محفوظة','All rights reserved'],
  restriction:['يُمنع الاستخدام التجاري دون إذن كتابي مسبق من أحمد.','Commercial use requires prior written permission from Ahmed.'],
  legal1:['هذا المعرض مخصّص للمشاهدة والتعريف بالمشاريع. تعرض الصور والتسجيلات واجهات تعمل ببيانات تجريبية.','This portfolio presents working interfaces with demo data. The screenshots and videos are available for viewing.'],
  legal2:['جميع حقوق أحمد محفوظة في أعماله الأصلية. لا تمنح المشاهدة إذنًا بنسخ المواد المحمية أو إعادة توزيعها أو بيعها أو استخدامها تجاريًا. يتطلّب ذلك إذنًا كتابيًا مسبقًا من أحمد، إلا إذا أجازه القانون أو ترخيص مستقل.','Ahmed reserves all rights in his original work. Viewing this gallery confers no license to copy, redistribute, sell or use protected material commercially. These uses require Ahmed’s prior written permission unless permitted by law or a separate license.'],
  legal3:['تحتفظ الجهات الأخرى بحقوقها في الخطوط والصور والعناصر التابعة لها وفق تراخيصها الخاصة.','Third-party fonts, images and other assets remain subject to their respective rights and licenses.']
}
const el=id=>document.getElementById(id)
const root=document.documentElement
const viewer=el('lightbox'), player=el('player'), still=el('still'), large=el('large'), strip=el('filmstrip')
let lang=new URLSearchParams(location.search).get('lang')==='en'?1:0
let current=0, shot=0
const tr=(ar,en)=>lang?en:ar
const project=()=>projects[current]
const img=(p,n)=>'media/'+p.id+'/'+p.shots[n][0]+'.png'
const alt=(p,n)=>p.name+' · '+p.shots[n][lang+1]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function select(i,scroll=false){
  current=i
  const p=project()
  document.body.dataset.project=p.id
  el('badge').setAttribute('href','#'+p.icon)
  el('kind').textContent=p.category[lang]
  el('name').textContent=p.name
  el('summary').textContent=p.summary[lang]
  el('duration').textContent=p.duration
  el('duration').setAttribute('datetime','PT'+Number(p.duration.slice(-2))+'S')
  el('count').textContent=tr('الصور ('+p.shots.length+')','Photos ('+p.shots.length+')')
  el('cover').src=img(p,0)
  el('cover').alt=alt(p,0)
  el('index').textContent=String(current+1).padStart(2,'0')
  el('preview').setAttribute('aria-label',tr('تكبير صورة ','Enlarge screenshot of ')+p.name)
  for (const [j,btn] of Array.from(el('choices').children).entries())btn.setAttribute('aria-pressed',String(i===j))
  if(scroll){
    if(!reduce.matches)for(const item of [el('cover'),document.querySelector('.description')])item.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})
    if(document.querySelector('.stage').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
  }
}
function render(){
  root.lang=tr('ar','en')
  root.dir=tr('rtl','ltr')
  el('language').lastElementChild.textContent=tr('English','العربية')
  el('language').lastElementChild.lang=tr('en','ar')
  document.title=tr('أحمد — معرض الأعمال','Ahmed — Selected Work')
  document.querySelectorAll('[data-label]').forEach(node=>node.textContent=labels[node.dataset.label][lang])
  document.querySelectorAll('.dismiss').forEach(node=>node.setAttribute('aria-label',tr('إغلاق','Close')))
  el('terms').setAttribute('aria-label',labels.terms[lang])
  const tiles=projects.map((p,i)=>{
    const btn=document.createElement('button')
    btn.className='tile'
    btn.dataset.id=p.id
    btn.innerHTML='<span class="poster"><img alt=""></span><span class="title"><bdi dir="ltr"></bdi><svg aria-hidden="true"><use/></svg></span>'
    btn.querySelector('img').src=img(p,0)
    btn.querySelector('bdi').textContent=p.name
    btn.querySelector('use').setAttribute('href','#'+p.icon)
    btn.setAttribute('aria-label',p.name+' · '+p.category[lang])
    btn.onclick=()=>select(i,true)
    return btn
  })
  el('choices').replaceChildren(...tiles)
  select(current)
}
el('language').onclick=()=>{
  lang=1-lang
  const url=new URL(location.href)
  if(lang)url.searchParams.set('lang','en')
  else url.searchParams.delete('lang')
  history.replaceState(null,'',url)
  render()
}
function openViewer(mode){
  const p=project(), movie=mode==='video'
  el('viewer-title').textContent=p.name
  el('photo-info').hidden=still.hidden=el('enlarge').hidden=movie
  player.hidden=el('video-info').hidden=!movie
  if(movie){
    player.src='media/'+p.id+'/tour.mp4'
    player.poster=img(p,0)
    player.setAttribute('aria-label',p.reel[lang])
    el('video-info').textContent=p.reel[lang]
  } else {
    strip.replaceChildren(...p.shots.map((s,i)=>{
      const btn=document.createElement('button'), thumb=new Image()
      thumb.src=img(p,i)
      thumb.alt=alt(p,i)
      btn.append(thumb)
      btn.onclick=()=>chooseShot(i)
      return btn
    }))
    chooseShot(0)
  }
  viewer.showModal()
  viewer.querySelector('.dismiss').focus({preventScroll:true})
  if(movie)player.play().catch(()=>{})
}
function zoom(value){
  still.classList.toggle('zoomed',value)
  el('enlarge').querySelector('use').setAttribute('href',value?'#unzoom':'#zoom')
  el('enlarge').setAttribute('aria-label',value?tr('تصغير','Zoom out'):tr('تكبير','Zoom in'))
  still.scrollLeft=still.scrollTop=0
}
function chooseShot(next){
  const p=project()
  shot=(next+p.shots.length)%p.shots.length
  zoom(false)
  still.classList.toggle('portrait',shot===p.shots.length-1)
  large.src=img(p,shot)
  large.alt=alt(p,shot)
  el('caption').textContent=p.shots[shot][lang+1]
  el('position').textContent=(shot+1)+' / '+p.shots.length
  Array.from(strip.children).forEach((button,n)=>button.setAttribute('aria-pressed',String(n===shot)))
}
const toggleZoom=()=>zoom(!still.classList.contains('zoomed'))
el('enlarge').onclick=toggleZoom
still.onclick=toggleZoom
el('preview').onclick=el('pictures').onclick=()=>openViewer('photos')
el('watch').onclick=()=>openViewer('video')
el('terms').onclick=el('notice').onclick=()=>el('usage').showModal()
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.dismiss').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  })
})
viewer.addEventListener('close',()=>{
  if(player.hasAttribute('src')){
    player.pause()
    player.removeAttribute('src')
    player.removeAttribute('poster')
    player.load()
  }
  strip.replaceChildren()
})
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||el('usage').open||!['ArrowLeft','ArrowRight'].includes(e.key))return
  const delta=(e.key==='ArrowRight'?1:-1)*(lang?1:-1)
  if(viewer.open){
    if(still.hidden||still.classList.contains('zoomed'))return
    e.preventDefault()
    chooseShot(shot+delta)
    if(strip.contains(document.activeElement))strip.children[shot].focus()
  }else{
    e.preventDefault()
    select((current+delta+projects.length)%projects.length)
    if(el('choices').contains(document.activeElement))el('choices').children[current].focus()
  }
})
let start
still.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
still.addEventListener('touchend',e=>{
  if(!start||still.classList.contains('zoomed'))return
  const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.6)chooseShot(shot+(dx>0?1:-1)*(lang?-1:1))
  start=null
},{passive:true})
render()
