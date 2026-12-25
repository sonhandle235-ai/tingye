// Keep the lesson DOM alive, and only allocate a WebGL canvas while playing.
(() => {
  const link = document.querySelector('[data-racing]')
  if (!link || link.hidden || !window.HTMLDialogElement) return
  const target = location.protocol === 'file:' ? '*' : location.origin
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    document.querySelectorAll('audio, video').forEach(media => media.pause())
    document.querySelector('#app')?.contentWindow.postMessage({type:'ty-control', action:'pause'}, target)

    const dialog = document.createElement('dialog')
    dialog.id = 'racing'
    dialog.setAttribute('aria-label', '单词飞车')
    dialog.innerHTML = '<div class="loading" role="status">正在加载单词飞车…<button type="button">返回</button></div>'
    const loading = dialog.querySelector('.loading')
    loading.querySelector('button').onclick = () => dialog.close()
    const frame = document.createElement('iframe')
    frame.id = 'racingFrame'
    frame.title = '听页 · 单词飞车'
    frame.allowFullscreen = true
    frame.src = link.href
    function receive(e) {
      if (e.source !== frame.contentWindow || (target !== '*' && e.origin !== target)) return
      if (e.data?.type === 'tingye-ready') {
        loading.remove()
        frame.focus({preventScroll:true})
      }
      if (e.data?.type === 'tingye-racing-exit') dialog.close()
    }
    window.addEventListener('message', receive)
    // Escape is handled by the game (pause, dismiss its panel, or exit the lobby).
    dialog.oncancel = e => { if (!loading.isConnected) e.preventDefault() }
    dialog.onclose = () => {
      window.removeEventListener('message', receive)
      dialog.remove()
      link.focus({preventScroll:true})
    }
    document.body.append(dialog)
    dialog.showModal()
    dialog.prepend(frame)
  })
})()
