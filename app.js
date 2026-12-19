// PayrollNova V2.3
(() => {
const forms = {
  "en": "https://forms.zohopublic.ca/infopayro1/form/PayrollNovaClientInquiry/formperma/7iP4LGYlV-9lXMTZmRiDkZiZ2DGn7rFtXrvx2SfjeKQ",
  "fr": "https://forms.zohopublic.ca/infopayro1/form/PayrollNovaDemandedesoumission/formperma/XBHaWmpj3AcJOLl8PLirZJGB3EHXhi63vUBR-WYO2Fc",
  "zh": "https://forms.zohopublic.ca/infopayro1/form/PayrollNova/formperma/dYeE-iwWhdzy2P50sB3iUCVw4AxLq430O6pAeT693Jk"
}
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
const language=document.documentElement.lang.split('-')[0]
const url=forms[language]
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

if (url && $('#quote form')) {
  mount(url)
  const action = {en:'Inquire about this service ↗',fr:'Demander une soumission ↗',zh:'咨询这项服务 ↗'}
  document.querySelectorAll('[data-opt]').forEach(a=>{
    if(a.dataset.opt!=='6') a.textContent=action[language]
  })
}
if ($('#start') && $('#freq') && $('#dates')) {
  $('#start').onchange=$('#freq').onchange=calendar
  calendar()
}
})()
