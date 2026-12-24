// Only the landing page's embedded player accepts demonstration controls.
if (isPreview && parent !== window) {
  menu.setAttribute('aria-label', '展开或收起课程目录')
  menu.title = '展开或收起课程目录'
  const target = location.protocol === 'file:' ? '*' : location.origin
  addEventListener('message', event => {
    if (event.source !== parent || event.data?.type !== 'ty-control') return
    if (target !== '*' && event.origin !== target) return
    const action = event.data.action
    if (action === 'pause') return audio.pause()
    if (![0,1,2,3,4,5].includes(action)) return
    if (shelf.open) shelf.close()
    if (book !== books[1]) openBook('1')
    if (mode !== 0) modes[0].click()
    if (current !== 0) openLesson(0, false)
    modes[action].click()
    if (action === 0) {
      scriptBox.classList.remove('hide', 'noChinese')
      $('#hide').textContent = '隐藏原文'
      $('#toggleChinese').textContent = '隐藏翻译'
      jump(18.33)
      start()
    }
    if (action === 1) promptLine(6)
  })
  audio.addEventListener('play', () => parent.postMessage({type:'ty-preview', action:'play'}, target))
}
