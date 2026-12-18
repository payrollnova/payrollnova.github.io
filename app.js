const $=s=>document.querySelector(s),form=$('form'),result=$('#result')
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
