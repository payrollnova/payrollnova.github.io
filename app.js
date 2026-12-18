const publicForm='https://forms.zohopublic.ca/infopayro1/form/PayrollNovaClientInquiry/formperma/7iP4LGYlV-9lXMTZmRiDkZiZ2DGn7rFtXrvx2SfjeKQ'
const $=s=>document.querySelector(s)
function calendar(){
 const d=new Date($('#start').value+'T12:00:00'),box=$('#dates')
 box.replaceChildren()
 if(!$('#start').value||!$('#start').validity.valid)return
 while(d.getFullYear()===2027){
 const el=document.createElement('span')
 el.textContent=d.toLocaleDateString(document.documentElement.lang,{month:'short',day:'numeric'})
 box.append(el)
 d.setDate(d.getDate()+($('#freq').selectedIndex?7:14))
 }}
$('#start').onchange=$('#freq').onchange=calendar
calendar()
const language=document.documentElement.lang.split('-')[0]
const url=publicForm
const labels={
fr:['Demande de services de paie','Ouvrir le formulaire dans un nouvel onglet','Zoho Forms traite votre demande. Ne transmettez aucune donnée sur vos employés.'],
en:['Payroll inquiry','Open the form in a new tab','Zoho Forms processes your request. Do not include employee information.'],
zh:['薪资服务询价','在新窗口打开表单','本表单由 Zoho Forms 处理。请勿提交员工个人信息。']
}
function mount(src){
 const u=new URL(src)
 if(u.protocol!=='https:'||!/^forms(?:[a-z0-9-]*)\.zohopublic\.(com|ca|eu|in|com\.au|jp|sa)$/.test(u.hostname)||!u.pathname.includes('/formperma/')||u.username||u.password||u.port)throw Error('Invalid form URL')
 const [title,open,notice]=labels[language]
 const box=document.createElement('div'),frame=document.createElement('iframe'),link=document.createElement('a'),note=document.createElement('p')
 box.style.minWidth='0'
 frame.src=u.href
 frame.title=title
 frame.loading='lazy'
 frame.style.cssText='width:100%;height:980px;background:white;border:0;border-radius:6px'
 link.href=u.href
 link.textContent=open+' ↗'
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.className='line'
 note.textContent=notice
 box.append(note,link,frame)
 $('#quote form').replaceWith(box)
}
function fallback(){
const form=$('form'),result=$('#result')
document.querySelectorAll('[data-opt]').forEach(a=>a.onclick=()=>{
form.querySelectorAll('select')[2].selectedIndex=+a.dataset.opt
result.hidden=true})
form.oninput=()=>result.hidden=true
form.onsubmit=e=>{
e.preventDefault()
const body=Array.from(new FormData(form),pair=>pair.join(' : ')).join('\r\n')
$('textarea').value=body
$('#mail').href='mailto:info@payrollnova.ca?subject='+encodeURIComponent('PayrollNova | '+form.querySelectorAll('select')[2].value)+'&body='+encodeURIComponent(body)
result.hidden=false
result.scrollIntoView({block:'nearest'})
}

}

if(language==='en'){
 mount(url)
 document.querySelectorAll('[data-opt]').forEach(a=>{
   if(a.dataset.opt!=='6')a.textContent='Inquire about this service ↗'
 })
}else{
 fallback()
 const fr=language==='fr'
 const box=document.createElement('div')
 box.className='wide'
 const link=document.createElement('a')
 link.className='btn'
 link.href=url
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.textContent=fr?'Ouvrir le formulaire en anglais ↗':'打开英文在线询价表 ↗'
 const note=document.createElement('div')
 note.style.cssText='margin-top:12px;padding-bottom:16px;border-bottom:1px solid #ccd4da;line-height:1.65'
 note.textContent=fr?'Envoyez votre demande directement via Zoho Forms. Pour nous écrire en français, préparez votre courriel ci-dessous puis envoyez-le depuis votre messagerie.':'通过 Zoho 在线提交，无需打开邮箱。如希望用中文咨询，可在下方生成邮件，并在自己的邮箱中确认发送。'
 box.append(link,note)
 const formNode=$('form')
 box.style.cssText='background:white;color:#102e48;padding:22px;border-radius:6px;margin-bottom:16px'
 const wrap=document.createElement('div')
 formNode.replaceWith(wrap)
 wrap.append(box,formNode)
}
