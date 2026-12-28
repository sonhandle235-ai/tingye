// Keep the lesson DOM alive, and only allocate a WebGL canvas while playing.
(() => {
  const link = document.querySelector('[data-racing]')
  if (window.TingPreview || !link || link.hidden || !window.HTMLDialogElement) return
  const target = location.protocol === 'file:' ? '*' : location.origin
  const mobile = navigator.maxTouchPoints > 0 || matchMedia('(any-pointer: coarse)').matches
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    document.querySelectorAll('audio, video').forEach(media => media.pause())
    document.querySelector('#app')?.contentWindow.postMessage({type:'ty-control', action:'pause'}, target)

    const dialog = document.createElement('dialog')
    dialog.id = 'racing'
    dialog.setAttribute('aria-label', '单词飞车')
    dialog.innerHTML = '<div id="racingStage"><div class="loading" role="status">正在加载单词飞车…<button type="button">返回</button></div></div>'
    const stage = dialog.querySelector('#racingStage')
    const loading = dialog.querySelector('.loading')
    loading.querySelector('button').onclick = () => dialog.close()
    const frame = document.createElement('iframe')
    frame.id = 'racingFrame'
    frame.title = '听页 · 单词飞车'
    // Explicit self also works for local files in Chrome's embedded player.
    frame.allow = "autoplay; fullscreen; microphone 'self'"
    const lesson = link.lessonPack
    const url = new URL(link.href)
    if (lesson) url.searchParams.set('lesson','1')
    const embeddedGame = document.getElementById('offline-game')
    if (embeddedGame) {
      const bytes = Uint8Array.from(atob(embeddedGame.textContent), c=>c.charCodeAt(0))
      const text = new TextDecoder().decode(bytes)
      const from = document.getElementById('app') ? 'home' : 'learn'
      frame.srcdoc = text.replace('<html ', '<html data-from="'+from+'" '+(lesson?'data-practice="1" ':''))
    } else frame.src = url.href

    // Rotate the frame itself when native locking is unavailable (e.g. iPhone).
    // The browser maps pointer coordinates into its landscape viewport.
    function layout() {
      if (!mobile) return
      const w = stage.clientWidth, h = stage.clientHeight
      const turn = h > w
      frame.classList.toggle('sideways', turn)
      frame.style.width = (turn ? h : w) + 'px'
      frame.style.height = (turn ? w : h) + 'px'
    }
    const observer = new ResizeObserver(layout)
    let locked = false
    function unlock() {
      if (locked) screen.orientation?.unlock?.()
      locked = false
    }
    async function fullscreen(auto = false) {
      try {
        if (document.fullscreenElement === stage) {
          await document.exitFullscreen()
          return
        }
        if (!stage.requestFullscreen) throw Error()
        await stage.requestFullscreen({navigationUI:'hide'})
      } catch {
        if (auto) return
        frame.contentWindow?.postMessage({type:'tingye-fullscreen-unavailable'},target)
        return
      }
      if (!mobile || !dialog.open || !screen.orientation?.lock) return
      try {
        await screen.orientation.lock('landscape')
        locked = true
        if (!dialog.open || document.fullscreenElement !== stage) unlock()
      } catch { /* The rotated viewport still works without OS rotation permission. */ }
    }
    stage.onfullscreenchange = () => {
      if (document.fullscreenElement !== stage) unlock()
      layout()
    }
    function receive(e) {
      if (e.source !== frame.contentWindow || (target !== '*' && e.origin !== target)) return
      if (e.data?.type === 'tingye-ready') {
        if (lesson) frame.contentWindow.postMessage({type:'tingye-lesson-words',lesson},target)
        loading.remove()
        frame.focus({preventScroll:true})
      }
      if (e.data?.type === 'tingye-racing-fullscreen') fullscreen()
      if (e.data?.type === 'tingye-racing-exit') dialog.close()
    }
    window.addEventListener('message', receive)
    dialog.oncancel = e => { if (!loading.isConnected) e.preventDefault() }
    dialog.onclose = () => {
      window.removeEventListener('message', receive)
      observer.disconnect()
      unlock()
      if (document.fullscreenElement === stage) document.exitFullscreen().catch(()=>{})
      dialog.remove()
      const trigger=link.returnFocus||link
      delete link.returnFocus
      trigger.focus({preventScroll:true})
    }
    document.body.append(dialog)
    dialog.showModal()
    layout()
    observer.observe(stage)
    stage.prepend(frame)
    if (mobile && event.isTrusted && document.fullscreenEnabled) fullscreen(true)
  })
  // A phone opening the game URL directly also needs the rotatable host.
  if (location.hash === '#word-racing') {
    history.replaceState(null,'',location.pathname+location.search)
    link.click()
  }
})()
