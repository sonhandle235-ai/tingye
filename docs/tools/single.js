// The learning workspace remains a top-level document on the same file path,
// so browser storage, keyboard controls, file pickers and microphone keep working.
(() => {
  const query=new URLSearchParams(location.search)
  const study=query.get('view')==='learn'||['book','shelf','mode','import'].some(key=>query.has(key))||/^#[ABCD]$/.test(location.hash)
  const learner=document.getElementById('workspace-view')
  const welcome=document.getElementById('welcome-view')
  const selected=study?learner:welcome
  document.documentElement.dataset.view=study?'learn':'home'
  if(study)document.title='听页 · 我的资料'
  // Activate only the chosen view. Its scripts are from the two bundled templates,
  // and must pass the build-time content security policy before execution.
  const scripts=[...selected.content.querySelectorAll('script')]
  scripts.forEach(el=>el.remove())
  document.body.append(selected.content)
  const frame=document.getElementById('app')
  if(frame){
    frame.srcdoc='<!doctype html><html lang="zh-CN" data-preview="true"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>听页 · 在线体验</title></head><body>'+learner.innerHTML+'</body></html>'
  }
  welcome.remove()
  learner.remove()
  for(const source of scripts){
    const script=document.createElement('script')
    script.textContent=source.textContent
    document.body.append(script)
  }
})()
