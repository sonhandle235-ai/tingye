'use strict';
/* A single view for the two independent tracks. Only the host handles lesson storage. */
window.TingDrillView=function({study,main,esc,icon,notify,S,lesson,progress,saveProgress,switchTo,rememberUnit}){
  const D=TingDrills;
  const pad=n=>String(n).padStart(2,'0');
  const examples={'demo-picnic':1,'demo-boat':2,'demo-camp':3};
  const statusLabel={right:'正确',self:'自评通过',wrong:'再想想',blank:'未作答'};
  const inside=q=>study.querySelector(q);
  const number=(val,max,otherwise)=>Number.isInteger(val)&&val>0&&val<=max?val:otherwise;
  const localKey='practice.v1.';
  let mode,pack,unit,part,qs,state,variant,privateRows,recordKey,owner='',memory={},root;
  function store(){
    if(part){
      const current=progress();
      if(!current.work||typeof current.work!=='object')current.work={};
      current.work[part]=state;
      current.workPart=part;
      saveProgress();
    }else{
      memory[recordKey]=state;
      if(S.set(localKey+recordKey,state)===false)notify('本机空间不足，这次答题暂时只保留到离开页面。');
    }
  }
  function lastKey(){
    return localKey+'last.'+mode+(mode==='workbook'&&examples[owner]?'.'+owner:'');
  }
  function open(next,opts={}){
    mode=next;
    const source=lesson();
    if(owner!==source.id){owner=source.id;memory={}}
    privateRows=mode==='workbook'&&source.lines.length?D.eligible(source):[];
    const personal=opts.part||(mode==='workbook'&&!source.demo&&!opts.unit&&privateRows.length);
    const fallback=mode==='workbook'?(examples[source.id]||1):1;
    const last=memory[mode]||S.get(lastKey(),0);
    const pick=opts.unit||last||fallback;
    if(personal&&privateRows.length){
      loadPart(opts.part||progress().workPart||1);
    }else{
      loadUnit(number(pick,D.books[mode].length,fallback));
    }
    render(true);
  }
  function loadPart(num){
    part=number(+num,Math.ceil(privateRows.length/6),1);
    const title=lesson().title;
    pack={title,num:part,note:'根据本课原句和译文练习。可点题号旁的「看原句」核对。',related:[]};
    unit=0;variant=0;
    qs=D.personal(privateRows,part);
    state=D.restore(qs,progress().work?.[part]);
    if(progress().workPart!==part){progress().workPart=part;saveProgress()}
    rememberUnit(mode);
  }
  function loadUnit(n,form){
    part=0;unit=n;pack=D.books[mode][unit-1];
    const base=mode+'.'+unit;
    memory[mode]=unit;
    rememberUnit(mode,unit);
    S.set(lastKey(),unit);
    const chosen=form??S.get(localKey+'form.'+base,0);
    variant=Number.isInteger(chosen)&&chosen>=0&&chosen<D.forms.length?chosen:0;
    if(form!=null)S.set(localKey+'form.'+base,variant);
    recordKey=base+'.'+variant;
    qs=D.questions(mode,pack,variant);
    state=D.restore(qs,memory[recordKey]||S.get(localKey+recordKey,{}));
  }
  function where(){
    return part?'本课第 '+part+' 组':(mode==='grammar'?'语法专项':'一课一练')+' · '+pad(unit);
  }
  function jump(){
    const target=study.parentNode.querySelector('.studyHead');
    // Measure the unpinned study panel. The sticky tabs no longer reflect their page position.
    const pos=study.getBoundingClientRect().top-main.getBoundingClientRect().top+main.scrollTop
      -target.offsetHeight-parseFloat(getComputedStyle(study).marginTop);
    main.scrollTop=Math.max(0,pos);
  }
  function summary(res){
    return '答对 '+res.right+' 题'+(res.accepted?' · 自评通过 '+res.accepted+' 题':'')+' · 答错 '+res.wrong+' 题 · 未答 '+res.blank+' 题';
  }
  function menu(){
    const other=mode==='workbook'?'grammar':'workbook';
    const related=part?[]:mode==='workbook'?pack.related:D.books.workbook.filter(x=>x.related.includes(unit)).map(x=>x.num);
    const link=related.length?`<div class="related"><span>${mode==='workbook'?'对应语法':'情境应用'}</span>${related.map(n=>`<button type="button" data-related="${n}">${esc(D.books[other][n-1].title)}${icon('ChevronRight')}</button>`).join('')}</div>`:'';
    const count=Math.ceil(privateRows.length/6);
    const personal=count?`<optgroup label="从当前课文出题">${Array.from({length:count},(_,i)=>`<option value="p${i+1}" ${part===i+1?'selected':''}>本课 · 第 ${i+1} 组（${i*6+1}–${Math.min(privateRows.length,6*(i+1))}）</option>`).join('')}</optgroup>`:'';
    const all=D.books[mode],total=part?count:all.length,pos=part||unit;
    const options=all.map(x=>`<option value="${x.num}" ${x.num===unit?'selected':''}>${pad(x.num)}　${esc(x.title)}</option>`).join('');
    const label=part?'本课练习':D.rules[mode];
    return `<header class="drillIntro">
      <div class="drillTools">
        <div class="drillJump">
          <button type="button" class="square" aria-label="上一组" data-go="-1" ${pos<=1?'disabled':''}>${icon('ChevronLeft')}</button>
          <label>${icon(part?'BookOpenText':'ListMusic')}${label}　${pos} / ${total}${icon('ChevronDown')}
            <select aria-label="选择练习单元" id="drillUnit">${personal}<optgroup label="原创${D.rules[mode]}">${options}</optgroup></select>
          </label>
          <button type="button" class="square" aria-label="下一组" data-go="1" ${pos>=total?'disabled':''}>${icon('ChevronRight')}</button>
        </div>
        ${part?`<button type="button" class="link" data-builtin>原创题库${icon('ArrowRight')}</button>`:
          `<label class="formChoice">${icon('SlidersHorizontal')}${D.forms[variant]}${icon('ChevronDown')}<select id="drillForm" aria-label="练习题型">${D.forms.map((name,i)=>`<option value="${i}" ${variant===i?'selected':''}>${name}</option>`).join('')}</select></label>`}
      </div>
      <div class="drillTopic">
        <h2>${esc(pack.title)}</h2>
        <p>${esc(pack.note)}</p>
        ${link}
        ${mode==='workbook'&&!part&&privateRows.length?`<button type="button" class="useLesson" data-source>${icon('BookOpen')}用当前课文出题${icon('ArrowRight')}</button>`:''}
      </div>
    </header>`;
  }
  function passage(){
    return `<details class="readStory"><summary>读完整故事</summary><div lang="en">${pack.rows.filter(r=>!r.read).map(r=>esc(r.sentence)).join(' ')}</div></details>`;
  }
  function tiles(q,i){
    const chosen=state.answers[i];
    const token=(num,remove)=>`<button type="button" data-${remove?'remove':'take'}="${num}" aria-label="${remove?'移回':'选择'} ${esc(q.tiles[num])}" ${!remove&&chosen.includes(num)?'disabled':''}>${esc(q.tiles[num])}</button>`;
    return `<div class="placed" aria-live="polite">${chosen.length?chosen.map(num=>token(num,true)).join(''):'<span>按顺序点词，点已选词可撤回</span>'}</div><div class="available">${q.tiles.map((_,j)=>token(j,false)).join('')}</div>`;
  }
  function prompt(q,i,checked){
    if(q.kind==='read')return (checked?'':passage())+`<p class="dEnglish" lang="en">${esc(q.sentence)}</p>`;
    if(q.kind==='translate'||q.kind==='word'||q.kind==='order')return '';
    return `<p class="dEnglish" lang="en">${esc(q.before)}${q.kind==='fix'?`<del>${esc(q.wrong)}</del>`:'<span class="gap" aria-label="填空">　　</span>'}${esc(q.after)}</p>`;
  }
  function control(q,i){
    const val=state.answers[i];
    if(['choice','read'].includes(q.kind))return `<div class="dOptions" role="group" aria-label="第 ${i+1} 题选项">${q.choices.map((s,j)=>`<button type="button" data-option="${j}" aria-pressed="${s===val}"><b>${String.fromCharCode(65+j)}</b><span lang="en">${esc(s)}</span></button>`).join('')}</div>`;
    if(q.kind==='order')return `<div class="tileArea" lang="en">${tiles(q,i)}</div>`;
    const full=q.kind==='translate';
    const hint=full?q.sentence.split(/\s+/).length+' 个词，可对照参考译文自评':q.kind==='fix'?'只写改正后的部分':'填入相应的词或短语';
    const input=`id="dAnswer${i}" lang="en" aria-label="第 ${i+1} 题答案" spellcheck="false" autocomplete="off" autocapitalize="off" maxlength="600" placeholder="${hint}"`;
    return `<div class="dType">${full?`<textarea ${input} rows="2">${esc(val)}</textarea>`:`<input ${input} value="${esc(val)}">`}
      <details><summary>提示</summary><span lang="en">${esc(D.hint(q.answer))}</span></details></div>`;
  }
  function review(q,i,mark){
    const entry=D.valueOf(q,state.answers[i]);
    const answer=esc(q.read?q.key:q.sentence);
    const allow=q.kind==='translate'&&(mark==='wrong'||mark==='self');
    return `<div class="dFeedback">
      ${mark==='blank'?'':`<div><span>我的答案</span><b lang="en">${esc(entry)}</b></div>`}
      <div><span>${q.kind==='translate'?'参考译文':'参考答案'}</span><b lang="en">${!['order','translate','word','read'].includes(q.kind)?esc(q.before)+'<em>'+esc(q.key)+'</em>'+esc(q.after):answer}</b></div>
      ${q.reason?`<p class="dWhy"><strong>${q.read?'解题线索':'语法解析'}</strong> ${esc(q.reason)}</p>`:''}
      ${q.read?passage():''}
      ${allow?`<button type="button" class="link" data-self aria-pressed="${mark==='self'}">${icon('CheckCheck')}${mark==='self'?'撤销自评':'表达不同但意思正确，记为自评通过'}</button>`:''}
    </div>`;
  }
  function item(q,i,res){
    const mark=state.checked?res.marks[i]:'';
    return `<article class="dItem ${mark==="blank"?"unanswered":mark}" id="item${i}" data-row-num="${i}" aria-label="第 ${i+1} 题">
      <div class="dTop"><span>${pad(i+1)}</span>${q.label}
        ${part&&!mark?`<details class="original"><summary>看原句</summary><p lang="en">${esc(q.sentence)}</p></details>`:''}
        ${mark?`<b>${icon(['right','self'].includes(mark)?'CircleCheck':'CircleHelp')}${statusLabel[mark]}</b>`:''}
      </div>
      ${prompt(q,i,!!mark)}
      ${q.zh?`<p class="dCn ${['translate','order','word'].includes(q.kind)?'lead':''}">${esc(q.zh)}</p>`:''}
      ${state.checked?review(q,i,mark):control(q,i)}
    </article>`;
  }
  function progressBar(){
    const ids=active();
    const n=ids.filter(i=>D.markText(D.valueOf(qs[i],state.answers[i]))).length;
    const bar=inside('.dProgress');
    bar.innerHTML=`<span>${state.redo.length?'订正':'已答'} <b>${n}</b> / ${ids.length}</span><progress max="${ids.length}" value="${n}"></progress>`;
  }
  function active(){
    return !state.checked&&state.redo.length?state.redo:qs.map((_,i)=>i);
  }
  function resultHead(res){
    const all=res.blank+res.wrong===0;
    return `<section class="dResult" role="status">
      <div class="dScore" style="--score:${res.pct}%"><strong>${res.pct}</strong><small>分</small></div>
      <div><h3>${all?'这组全部完成了！':res.blank===qs.length?'这组还没作答':'看看哪些地方能再进步'}</h3>
      <p>${summary(res)}</p></div>
      <button type="button" class="soft" data-export>${icon('Download')}保存批改图</button>
    </section>`;
  }
  function footer(res){
    const checked=state.checked;
    const last=part?part*6>=privateRows.length:unit>=D.books[mode].length;
    return `<footer class="drillFoot">
      ${!checked?`<div class="dProgress"></div><small>可留空提交</small>
      <button type="button" class="primary" data-grade>${icon('CheckCheck')}提交批改</button>`:
      `<button type="button" class="link" data-reset>${icon('RotateCcw')}整组重做</button>
      ${!last?`<button type="button" class="${res.wrong+res.blank?'ghost':'primary'}" data-go="1">下一组${icon('ChevronRight')}</button>`:''}
      ${res.wrong+res.blank?`<button type="button" class="primary" data-retry>${res.wrong===0?'补做未答':res.blank?'错题和未答':'再练错题'} · ${res.wrong+res.blank}</button>`:''}`}
    </footer>`;
  }
  function render(scroll=false){
    const res=D.result(qs,state.answers,state.self);
    study.innerHTML=`<div class="drillArea">
      ${menu()}${state.checked?resultHead(res):''}
      ${state.redo.length?'<p class="dRetry">只显示需要订正的题，已答对的会保留。</p>':''}
      <div class="dList">${active().map(i=>item(qs[i],i,res)).join('')}</div>
      ${footer(res)}
    </div>`;
    root=inside('.drillArea');
    if(!state.checked)progressBar();
    inside('#drillUnit').onchange=e=>{
      const next=e.target.value;
      if(next.startsWith('p'))loadPart(+next.slice(1));else loadUnit(+next);
      render(true);inside('#drillUnit').focus({preventScroll:true});
    };
    if(inside('#drillForm'))inside('#drillForm').onchange=e=>{
      loadUnit(unit,+e.target.value);render(true);inside('#drillForm').focus({preventScroll:true});
    };
    root.onclick=click;
    root.oninput=e=>{
      if(!e.target.matches('input,textarea'))return;
      const i=+e.target.closest('article').dataset.rowNum;
      state.answers[i]=e.target.value;store();progressBar();
    };
    if(scroll)jump();
  }
  function click(e){
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const d=b.dataset;
    const row=b.closest('article'),i=row?+row.dataset.rowNum:-1,q=qs[i];
    if('related'in d){switchTo(mode==='grammar'?'workbook':'grammar',{unit:+d.related});return}
    if('builtin'in d){loadUnit(memory[mode]||1);render(true);return}
    if('source'in d){loadPart(progress().workPart||1);render(true);return}
    if('go'in d){
      if(part)loadPart(part+Number(d.go));else loadUnit(unit+Number(d.go));
      render(true);return;
    }
    if('grade'in d){
      state.checked=true;state.redo=[];store();render(true);return;
    }
    if('self'in d){
      state.self[i]=!state.self[i];
      store();render();inside('#item'+i+' [data-self]')?.focus({preventScroll:true});return;
    }
    if('export'in d){exportImage();return}
    if('reset'in d){state=D.restore(qs,null);store();render(true);return}
    if('retry'in d){state=D.retry(qs,state);store();render(true);return}
    if(!q||state.checked)return;
    if('option'in d){
      const text=q.choices[+d.option];
      state.answers[i]=state.answers[i]===text?'':text;
      for(const el of row.querySelectorAll('[data-option]'))el.setAttribute('aria-pressed',String(el===b&&!!state.answers[i]));
    }else if('take'in d||'remove'in d){
      const moves=state.answers[i];
      if('take'in d)moves.push(+d.take);
      else moves.splice(moves.indexOf(+d.remove),1);
      const box=row.querySelector('.tileArea');
      box.innerHTML=tiles(q,i);
      if(e.detail===0)(box.querySelector('.available button:enabled')||box.querySelector('.placed button'))?.focus({preventScroll:true});
    }else return;
    store();progressBar();
  }
  function exportImage(){
    try{
      const report=D.result(qs,state.answers,state.self);
      const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
      const title=where()+' · '+pack.title;
      const lines=[];
      let y=36;
      function write(text,colour='#312c4e',size=23,gap=4){
        const font=size+'px system-ui,"PingFang SC",sans-serif';
        ctx.font=font;y+=gap;
        let row='';
        const flush=()=>{y+=size+11;lines.push({row,colour,font,y});row=''};
        for(const c of [...String(text).slice(0,600)]){
          if(ctx.measureText(row+c).width>1040)flush();
          row+=c;
        }
        if(row)flush();
      }
      write('听页   /   '+title,'#5433be',31);
      write(report.pct+' 分    '+summary(report),'#353054',25,10);
      write(pack.note,'#62597d',21,8);
      for(const [i,q] of qs.entries()){
        const mark=report.marks[i];
        write(pad(i+1)+'   '+q.label+'    '+statusLabel[mark],['right','self'].includes(mark)?'#146b50':'#ad304a',22,22);
        if(q.kind==='read')write(q.sentence);
        if(q.kind==='fix')write(q.before+'【'+q.wrong+'】'+q.after);
        if(['choice','fill'].includes(q.kind))write(q.before+'____'+q.after);
        if(q.zh)write(q.zh,'#57526a',20);
        write('我的答案　'+(D.valueOf(q,state.answers[i])||'未答'));
        write('参考答案　'+(q.read?q.key:q.sentence),'#176350');
        if(q.reason)write((q.read?'解题线索　':'语法解析　')+q.reason,'#57526a',20);
      }
      write('听页   ·   '+new Date().toLocaleDateString('zh-CN'),'#62597d',19,25);
      canvas.width=1140;canvas.height=y+48;
      ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
      for(const t of lines){ctx.fillStyle=t.colour;ctx.font=t.font;ctx.fillText(t.row,50,t.y)}
      const a=document.createElement('a');
      a.download='听页-'+where().replaceAll(' ','')+'-批改.png';a.href=canvas.toDataURL('image/png');
      if(a.href==='data:,')throw Error();
      root.append(a);a.click();a.remove();
      notify('已生成批改图。请在浏览器下载记录中查看。');
    }catch{notify('图片生成失败，可以直接截屏保存批改结果。')}
  }
  return {open};
};
