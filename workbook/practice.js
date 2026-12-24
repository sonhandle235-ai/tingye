// 一课一练。大题和小题编号均沿用原书，存储与语法练习分开。
function renderWorkbook(group, lessonIndex, range, storage = localStorage) {
  const get = id => document.getElementById(id)
  const pane = get('workbook')
  const parts = get('wbParts')
  const viewer = get('wbViewer')
  const lesson = lessonIndex * 2 + 1
  const [firstPage, lastPage] = group.pages
  const [sheetWidth,sheetHeight] = group.size
  const prefix = 'practice:1:' + lesson + ':'
  const records = []
  const roman = ['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ']
  const title = '第 ' + range + ' 课 · 一课一练'
  let submitted = false
  let page = firstPage
  let reviewIndex = 0
  let keyView = false

  function make(parent, tag, css, text) {
    const el = document.createElement(tag)
    if (css) el.className = css
    if (text != null) el.textContent = text
    parent.append(el)
    return el
  }

  function showPage(number, answers = false) {
    keyView = answers
    page = number
    const img = get('wbPage')
    const name = answers ? '第 ' + range + ' 课 · 参考答案' : '原书第 ' + page + ' 页'
    get('wbPageTitle').textContent = img.alt = name
    img.src = answers ? 'workbook/keys/' + lesson + '.png' : 'workbook/pages/' + page + '.png'
    img.classList.remove('wb-zoomed')
    get('wbZoom').textContent = '放大'
    get('wbPaging').hidden = answers
    get('wbPageCount').textContent = (page-firstPage+1) + ' / ' + (lastPage-firstPage+1)
    get('wbPrev').disabled = page === firstPage
    get('wbNext').disabled = page === lastPage
    if (!viewer.open) viewer.showModal()
    img.parentElement.scrollTop = img.parentElement.scrollLeft = 0
  }
  get('wbOriginal').onclick = () => showPage(firstPage)
  get('wbKey').onclick = () => showPage(firstPage,true)
  get('wbPrev').onclick = () => showPage(page-1)
  get('wbNext').onclick = () => showPage(page+1)
  get('wbZoom').onclick = event => {
    event.currentTarget.textContent = get('wbPage').classList.toggle('wb-zoomed') ? '适应宽度' : '放大'
  }
  get('wbClose').onclick = () => viewer.close()
  viewer.onkeydown = event => {
    if (keyView || get('wbPage').classList.contains('wb-zoomed')) return
    if (event.key === 'ArrowLeft' && page > firstPage) showPage(page-1)
    if (event.key === 'ArrowRight' && page < lastPage) showPage(page+1)
  }

  // A single monochrome sheet per lesson keeps even the offline version lightweight.
  function scan(parent, crop, name, pageNumber) {
    const [top,width,height] = crop
    const button = make(parent,'button','wb-scan')
    button.setAttribute('aria-label',name + '，查看原题')
    button.title = '查看原题'
    button.style.setProperty('--width',width * .59 + 'px')
    button.style.setProperty('--aspect',width + ' / ' + height)
    button.style.setProperty('--scale',sheetWidth / width * 100 + '%')
    button.style.setProperty('--top',top / (sheetHeight-height) * 100 + '%')
    button.onclick = () => showPage(pageNumber)
  }

  function normalize(text) {
    return text.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
      .replace(/[‐‑–—]/g,'-').replace(/[.,!?;:"，。！？、/]+/g,' ').replace(/\s+/g,' ').trim()
  }

  function progress() {
    const done = records.filter(r => r.value.trim()).length
    let text = '已答 ' + done + ' / ' + records.length
    if (submitted) {
      const ok = records.filter(r => r.mark === 'ok').length
      text = '正确 ' + ok + '　待核对 ' + (done-ok) + '　未答 ' + (records.length-done)
      get('wbReview').hidden = ok === records.length
      get('wbReview').textContent = done === ok ? '查看未答题' : done === records.length ? '查看待核对项' : '逐题核对'
    }
    get('wbProgress').textContent = text
    get('wbTrack').firstElementChild.style.width = 100 * done / records.length + '%'
    get('wbResults').hidden = !submitted
    get('wbSubmit').textContent = get('wbCheck').textContent = submitted ? '重新批改' : '提交批改'
    pane.style.setProperty('--wb-offset',(get('wbToolbar').offsetHeight + 14) + 'px')
  }

  function clearMarks() {
    submitted = false
    for (const r of records) {
      r.mark = ''
      delete r.row.dataset.mark
      r.feedback.textContent = ''
      r.feedback.hidden = true
      r.control.removeAttribute('aria-invalid')
    }
  }

  function field(part, sectionIndex, index, row) {
    const number = index+1
    const gap = part.kind === 'D'
    const id = (sectionIndex+1) + '-' + number
    const name = '一课一练 第 ' + (sectionIndex+1) + ' 大题 第 ' + number + (gap ? ' 空' : ' 题')
    const key = prefix + id
    const alternatives = part.answers[index].split('~')
    const r = { id, name, alternatives, row, value:storage.getItem(key) || '', mark:'' }
    records.push(r)
    function change(value) {
      r.value = value
      if (value) storage.setItem(key,value)
      else storage.removeItem(key)
      if (submitted) clearMarks()
      progress()
    }
    if (part.kind === 'C') {
      const choices = make(row,'div','wb-choices')
      choices.setAttribute('role','group')
      const letters = part.prompts ? 'ABCDEFGH'.slice(0,part.answers.length) : 'ABCD'
      for (const letter of letters) {
        const button = make(choices,'button','',letter)
        button.setAttribute('aria-pressed',String(r.value===letter))
        button.onclick = () => {
          change(r.value === letter ? '' : letter)
          for (const other of choices.children) other.setAttribute('aria-pressed',String(other.textContent===r.value))
        }
      }
      r.control = choices
    } else {
      if (gap) make(row,'small','',number)
      const multiline = part.kind === 'S' || alternatives[0].length > 35
      const input = make(row,multiline ? 'textarea' : 'input')
      if (multiline) input.rows = 2
      input.value = r.value
      input.autocomplete = 'off'
      input.spellcheck = false
      input.setAttribute('autocapitalize','off')
      if (!gap) input.placeholder = part.title === '翻译句子' ? '写出英文译文' : '填写答案'
      input.oninput = () => change(input.value)
      input.onkeydown = event => {
        if (event.key !== 'Enter' || event.isComposing || event.shiftKey) return
        event.preventDefault()
        const next = records[records.indexOf(r)+1]?.control
        if (next) (next.querySelector('button') || next).focus()
        else get('wbCheck').focus()
      }
      r.control = input
    }
    r.control.setAttribute('aria-label',name)
    r.control.dataset.question = id
    r.feedback = make(row,'output')
    r.feedback.id = 'wb-feedback-' + id
    r.feedback.hidden = true
    r.control.setAttribute('aria-describedby',r.feedback.id)
    r.grade = () => {
      const answered = !!r.value.trim()
      const valid = answered && alternatives.some(a => normalize(a) === normalize(r.value))
      r.mark = valid ? 'ok' : !answered ? 'empty' : part.kind === 'S' ? 'review' : 'check'
      row.dataset.mark = r.feedback.dataset.mark = r.mark
      if (r.mark === 'check') r.control.setAttribute('aria-invalid','true')
      const status = valid ? '✓ 正确' : !answered ? '未作答' : '待核对'
      const reference = alternatives.join(' 或 ')
      if (gap) r.feedback.textContent = valid ? '✓' : (answered ? '参考 ' : '未答 · ') + reference
      else r.feedback.textContent = valid ? status : status + ' · 参考答案 ' + reference
      r.feedback.hidden = false
    }
  }

  function passage(block, part, sectionIndex) {
    const text = make(block,'div','wb-passage')
    let index = 0
    for (const line of part.dialog.split('\n')) {
      const p = make(text,'p')
      line.split('_').forEach((fragment,i) => {
        if (i) field(part,sectionIndex,index++,make(p,'span','wb-gap'))
        p.append(fragment)
      })
    }
  }

  function grade() {
    for (const r of records) r.grade()
    submitted = true
    reviewIndex = 0
    progress()
  }
  get('wbSubmit').onclick = grade
  get('wbCheck').onclick = () => {
    grade()
    pane.scrollTop = 0
    pane.scrollIntoView({block:'nearest'})
  }
  get('wbReview').onclick = () => {
    const review = records.filter(r => r.mark !== 'ok')
    if (!review.length) return
    const r = review[reviewIndex++ % review.length]
    r.row.scrollIntoView({block:'center'})
    const target = r.control.querySelector('[aria-pressed=true]') || r.control.querySelector('button') || r.control
    target.focus({preventScroll:true})
  }
  get('wbDownload').onclick = () => {
    try {
      saveWorkbookRecord(title,get('wbProgress').textContent,records,group)
      get('wbDownload').textContent = '下载答题记录'
    } catch {
      get('wbDownload').textContent = '下载失败，点击重试'
    }
  }
  get('wbDownload').textContent = '下载答题记录'
  get('wbTitle').textContent = title
  get('wbFinish').textContent = lessonIndex+1 < workbookBook1.length ? '下一组练习 →' : '返回课文'
  parts.replaceChildren()
  const sheet = new URL('workbook/questions/' + lesson + '.png',document.baseURI)
  parts.style.setProperty('--sheet','url("' + sheet.href + '")')
  group.parts.forEach((part,j) => {
    const block = make(parts,'div','wb-part')
    const heading = make(block,'h3')
    make(heading,'span','wb-roman',roman[j])
    heading.append(part.title)
    if (part.hint) make(block,'div','wb-hint',part.hint)
    if (part.dialog) return passage(block,part,j)
    if (part.figure) scan(block,part.figure,part.title,part.pages[0])
    part.answers.forEach((answer,i) => {
      const full = part.kind === 'C' || part.kind === 'S' || answer.length > 35 || part.crops?.[i][1] > 820
      const row = make(block,'div',full ? 'wb-item wb-wide' : 'wb-item')
      if (part.crops) scan(row,part.crops[i],part.title + ' 第 ' + (i+1) + ' 题',part.pages[i])
      else make(row,'span','wb-prompt',(i+1) + '. ' + part.prompts[i])
      field(part,j,i,row)
    })
  })
  progress()
  pane.scrollTop = 0
}

// Render the full record as a PNG, including text scrolled out of the answer fields.
function saveWorkbookRecord(title,summary,records,group) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const lines = []
  let y = 56
  function write(text,size,color) {
    const font = size + 'px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif'
    ctx.font = font
    let line = ''
    for (const c of text.replace(/\s+/g,' ')) {
      if (ctx.measureText(line+c).width > 1100) {
        lines.push({line,font,color,y})
        y += size + 11
        line = ''
      }
      line += c
    }
    lines.push({line,font,color,y})
    y += size + 11
  }
  write(title,33,'#17362f')
  write(new Date().toLocaleString('zh-CN') + '　' + summary,22,'#55645e')
  let i = 0
  group.parts.forEach((part,j) => {
    y += 24
    write((j+1) + '. ' + part.title,25,'#155442')
    for (const answer of part.answers) {
      const r = records[i++]
      const ok = r.mark === 'ok'
      write(r.id + '　' + (r.value.trim() || '未作答') + (ok ? '　✓' : ''),22,ok ? '#13714e' : '#202638')
      if (!ok) write('参考答案　' + r.alternatives.join(' 或 '),20,'#984422')
    }
  })
  canvas.width = 1200
  canvas.height = y + 24
  ctx.fillStyle = 'white'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  for (const l of lines) {
    ctx.font = l.font
    ctx.fillStyle = l.color
    ctx.fillText(l.line,48,l.y)
  }
  const link = document.createElement('a')
  link.download = title + '-' + new Date().toLocaleDateString('sv-SE') + '.png'
  link.href = canvas.toDataURL('image/png')
  if (link.href === 'data:,') throw new Error('Image size exceeded')
  link.click()
}
