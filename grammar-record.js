// Render the full submission, including answers longer than the input viewport.
function captureSubmission(title, summary, questions) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const lines = []
  let y = 42
  function write(text, color, size, gap = 0) {
    y += gap
    const font = size + 'px "PingFang SC", sans-serif'
    ctx.font = font
    let line = ''
    for (const char of text) {
      if (ctx.measureText(line + char).width > 1110) {
        lines.push({line, color, font, y})
        y += size + 10
        line = ''
      }
      line += char
    }
    lines.push({line, color, font, y})
    y += size + 10
  }
  const now = new Date()
  write(title, '#163f34', 30)
  write(now.toLocaleString('zh-CN') + '　' + summary, '#45675e', 21)
  for (const node of questions.querySelectorAll('h3, .grammarText, li')) {
    if (node.matches('h3')) {
      write(node.textContent, '#155442', 26, 22)
    } else if (node.matches('li')) {
      const answer = Array.from(node.childNodes, child => {
        if (child.nodeName === 'INPUT') return '【' + (child.value.trim() || '未填') + '】'
        return child.nodeType === Node.TEXT_NODE ? child.textContent : ''
      }).join('')
      write(node.value + '. ' + answer, '#203930', 22, 12)
      const result = node.querySelector('output')
      const [status, reference, explanation] = result.textContent.split('\n')
      write(status, getComputedStyle(result).color, 20)
      if (reference) write(reference, '#155442', 21)
      if (explanation) write(explanation, '#475b69', 19)
    } else {
      write(node.textContent, '#52635c', 19)
    }
  }
  canvas.width = 1200
  canvas.height = y + 24
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  for (const entry of lines) {
    ctx.font = entry.font
    ctx.fillStyle = entry.color
    ctx.fillText(entry.line, 40, entry.y)
  }
  const url = canvas.toDataURL('image/png')
  if (url === 'data:,') throw new Error('Image size exceeded')
  const link = document.createElement('a')
  link.href = url
  link.download = title.replaceAll(' ', '') + '-' + now.toLocaleDateString('sv-SE') +
    '-' + now.toTimeString().slice(0,8).replaceAll(':','') + '.png'
  link.textContent = '下载本次截图'
  $('#recordLink').replaceChildren(link)
  link.click()
}
