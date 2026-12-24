const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const bar=$('#bar'),hamb=$('#hamb'),nav=$('#nav'),stage=$('.stage'),frame=$('#app')
const video=$('video'),film=$('#film'),speech=$('#speech')
function menu(open){
  nav.classList.toggle('open',open)
  hamb.setAttribute('aria-expanded',open)
  hamb.setAttribute('aria-label',open?'关闭导航':'展开导航')
  updateNav()
}
hamb.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!hamb.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const panels=all('[data-nav]')
panels.forEach(panel=>{
  const anchor=document.createElement('a')
  anchor.href='#'+panel.id
  anchor.setAttribute('aria-label',panel.dataset.nav)
  $('#rail').append(anchor)
})
const anchors=all('nav a,#rail a')
function updateNav(){
  bar.classList.toggle('solid',scrollY>20||nav.classList.contains('open'))
  const current=panels.filter(p=>p.getBoundingClientRect().top<innerHeight*.34).pop()||panels[0]
  anchors.forEach(a=>a.classList.toggle('current',a.hash==='#'+current.id))
  stage.classList.toggle('active',stage.getBoundingClientRect().top<170)
}
addEventListener('scroll',updateNav,{passive:true})
addEventListener('resize',updateNav)
updateNav()
const tell=action=>frame.contentWindow.postMessage({type:'ty-control',action},'*')
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||e.data?.type!=='ty-preview')return
 if(e.data.action==='play'){speech.pause();video.pause()}
})
all('[data-mode]').forEach(el=>el.onclick=()=>{
 speech.pause()
 stage.scrollIntoView({block:'start'})
 tell(Number(el.dataset.mode))
})
$('[data-video]').onclick=()=>{
 tell('pause');speech.pause()
 film.showModal()
 video.play().catch(()=>{})
}
$('#close').onclick=()=>film.close()
film.onclick=e=>{if(e.target===film)film.close()}
film.onclose=()=>video.pause()
const steps=[
 ['listen','手机逐句精听界面','Can we plant<br>a peach tree?','我们能种桃树吗？','试试精听',0],
 ['write','手机逐句听写界面','Can we plant<br>a _____ tree?','听一遍，补全这句话。','开始听写',1],
 ['translate','手机中译英界面','我们能种<br>桃树吗？','试着用英文说出来。','试试互译',2],
 ['grammar','基础语法 Unit 1 练习','I am, you are,<br>she is.','练练 am、is 和 are。','做语法题',4]
]
const items=all('.steps button')
function updateScreen() {
 const index=items.findIndex(item=>item.getAttribute('aria-pressed')==='true')
 const [name,alt]=steps[Math.max(index,0)]
 const suffix=document.documentElement.dataset.look==='A' ? '-night' : ''
 $('#screen').src='site/assets/'+name+suffix+'.jpg'
 $('#screen').alt=alt
}
document.addEventListener('tingye-theme',updateScreen)
updateScreen()
items.forEach((el,i)=>el.onclick=()=>{
 items.forEach(b=>b.setAttribute('aria-pressed',b===el))
 const [,,sample,hint,label,mode]=steps[i]
 const action=$('#stepAction')
 updateScreen()
 $('#sample').innerHTML=sample
 $('#hint').textContent=hint
 action.firstChild.textContent=label+' '
 action.dataset.mode=mode
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.mobilePreview').animate([{opacity:.65,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:300})
})
const peaks=[31, 85, 56, 77, 51, 45, 44, 46, 48, 51, 79, 56, 47, 41, 67, 78, 65, 81, 70, 63, 53, 65, 68, 50, 40, 45, 59, 74, 61, 55, 67, 65, 67, 71, 61, 53, 46, 58, 97, 68, 46, 59, 65, 32, 29, 42, 63, 57, 33, 30, 54, 56, 44, 24, 17]
const trace=peaks.map(height=>{
 const line=document.createElement('i')
 line.style.height=height+'%'
 $('#wave').append(line);return line
})
const utterances=all('.conversation p')
function progress(){
 const time=speech.currentTime,duration=speech.duration||16
 $('#elapsed').textContent='0:'+String(Math.round(duration-time)).padStart(2,'0')
 trace.forEach((line,i)=>line.classList.toggle('on',time/duration>i/trace.length))
 utterances.forEach((p,i)=>p.classList.toggle('active',!speech.paused&&i===(time<3.7?0:time<7.2?1:2)))
 $('#hear use').setAttribute('href',speech.paused?'#play':'#pause')
 $('#hear').setAttribute('aria-label',speech.paused?'播放口语实录':'暂停口语实录')
}
$('#hear').onclick=()=>{
 if(!speech.paused)return speech.pause()
 tell('pause')
 speech.play().catch(()=>show('录音未能播放，请检查本地音频文件'))
}
;['timeupdate','play','pause','loadedmetadata'].forEach(event=>speech.addEventListener(event,progress))
speech.onended=()=>{speech.currentTime=0;progress()}
let timeout
function show(msg){
 clearTimeout(timeout)
 $('#toast').textContent=msg
 $('#toast').classList.add('show')
 timeout=setTimeout(()=>$('#toast').classList.remove('show'),2300)
}
all('[data-copy]').forEach(btn=>btn.onclick=async()=>{
 const value=document.getElementById(btn.dataset.copy).textContent
 try{await navigator.clipboard.writeText(value);show('指令已复制，可粘贴到 AI 助手')}
 catch{const box=$('#copyBox');box.showModal();$('textarea').value=value;$('textarea').select()}
})
