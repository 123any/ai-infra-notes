// Reader and navigation. Course, examples and progress have independent storage.
let selectedDay = null, modalOrigin = null;
const pad = n=>String(n).padStart(2,'0');
const paths = {
 left:'M15 6l-6 6 6 6', right:'M9 6l6 6-6 6', arrow:'M4 12h16m-6-6 6 6-6 6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 pc:'M3 4h18v13H3zM9 21h6m-3-4v4',
 date:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
 copy:'M9 8h11v13H9zM5 16H3V3h11v2',
 check:'M5 12l5 5L20 7', target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 note:'M14 3H4v18h16V9zM14 3v6h6M8 13h8m-8 4h5', tip:'M8 16c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7H8m2 4h4'
};
function icon(name){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
function revealStudy(){
  if(!$('#study').classList.contains('on')) modalOrigin=document.activeElement;
  $('#study').classList.add('on');
  $('#shBody').scrollTop=0;
  $('#study .sh-close').focus({preventScroll:true});
  $('main').inert=true;
  $('header').inert=true;
}
const shortNames={'M0-10':'WSL 与 Ubuntu','M0-6':'Git 与工作副本','M0-5':'Shell 脚本','M0-1':'Linux 路径和权限','M0-4':'故障排查','M0-2':'进程与监听','M0-3':'地址与端口','M0-8':'异步与并发','M0-9':'HTTP 与 SSE','M2-3':'KV 显存估算','M4-1':'延迟与吞吐'};
const extra={
  1:['微软 WSL 安装指南','https://learn.microsoft.com/zh-cn/windows/wsl/install'],
  13:['Ollama 下载','https://ollama.com/download'],22:['PyTorch 安装','https://pytorch.org/get-started/locally/'],
  15:['Docker 安装','https://docs.docker.com/engine/install/ubuntu/'],20:['GPU 容器运行时','https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html'],
  25:['模型参数原文','https://huggingface.co/Qwen/Qwen3-4B-AWQ/blob/main/config.json'],
  34:['vLLM 安装','https://docs.vllm.ai/en/stable/getting_started/installation/gpu/'],
  48:['llama.cpp 服务说明','https://github.com/ggml-org/llama.cpp/tree/master/tools/server'],
  72:['Prometheus 下载','https://prometheus.io/download/'],73:['Grafana 安装','https://grafana.com/docs/grafana/latest/setup-grafana/installation/'],
  76:['vLLM 指标','https://docs.vllm.ai/en/stable/usage/metrics/'],78:['kind 快速入门','https://kind.sigs.k8s.io/docs/user/quick-start/'],
  92:['vLLM 源码','https://github.com/vllm-project/vllm']
};
function btn(act,label,id='',cls='btn',more=''){
  return `<button class="${cls}" data-act="${act}" data-id="${esc(id)}" ${more}>${label}</button>`;
}
function lesson(d){
  const r=LESSONS[d.n-1];
  const term=KNOW_DETAIL[dayKids(d)[0]];
  let intro,steps;
  if(r.length===13){
    intro=r[1];
    steps=[ [r[0],...r.slice(2,7)],r.slice(7) ];
  }else{
    const [why,setup,act,type,snippet,expect,fix]=r;
    intro=why;
    const sample=r.length===4?act.split('~'):null;
    const lang=sample?(sample.length===2?sample[0]:'练习示例'):type;
    const code=sample?sample.at(-1):snippet;
    const expected=sample?type:expect;
    const first=term.items[0];
    steps=[
      ['先弄懂这个概念',richPlain(term.what),'','',setup,'', first],
      [d.theme,sample?d.tasks[0].lite:act,lang,code,expected,fix||'',null]
    ];
  }
  steps.push(['记录结果与自检',d.tasks[0].lite,'','','','']);
  return {intro,steps};
}
function richPlain(s){return s.replaceAll('**','')}
function dayById(id){return DAYS.find(d=>d.id===id)}
function reading(){return dayById(selectedDay)||currentDay()||DAYS.at(-1)}
function goDay(id){
  if(id&&!dayById(id)) return;
  selectedDay=id||null;
  renderToday();
  switchTab('today');
}
function knowledgeLinks(d){
  return dayKids(d).map(id=>{
    const label=shortNames[id]||kmap()[id].text.split(/[：·（]/)[0].trim();
    return btn('knowDetail',esc(label)+icon('right'),'','keyword','data-kid="'+id+'"');
  }).join('');
}
function quickHelp(d,lang){
  const key=lang.toLowerCase();
  let q='', a='';
  if(d.n===1 && key==='powershell'){
    q='第一次用命令行？';
    a='PowerShell 是输入文字命令的窗口。看到 PS 开头的提示符就可以输入。wsl 是程序名，-l 表示列出系统，-v 要求显示状态和版本。点复制后在窗口按 Ctrl+V，再按 Enter。';
  }else if(key.includes('python')){
    const path=d.deliver.endsWith('.py')?d.deliver:'lab/demo.py';
    q='Python 代码放在哪里？';
    a='示例是 Python 源码，不能逐行粘贴到 Bash。打开 Ubuntu，用 cd ~/ai-infra-lab 进入实验仓库。用编辑器打开 '+path+'，按题目提示新建或追加，保留每层四个空格的缩进。可用 nano '+path+' 编辑，Ctrl+O 后回车保存，Ctrl+X 退出。'+(path.endsWith('app.py')||path.endsWith('gateway.py')?'这是服务文件，按本课的 uvicorn 命令运行。':'完整脚本可用 python3 '+path+' 运行。函数片段要与本课前面定义的变量和调用入口放在一起。');
  }else if(key.includes('bash')||key.includes('wsl')||key.includes('终端')){
    q='在哪个窗口执行？';
    a='打开 Windows 开始菜单里的 Ubuntu。看到 $ 提示符后可以输入命令，无需复制 $。'+(d.n>=7?'实验仓库根目录可用 cd ~/ai-infra-lab 进入，pwd 查看当前位置，ls 查看文件。':'如果一个窗口正在运行服务，保持它打开，再打开同一个 Ubuntu 执行检查。')+' 命令中的 # 开头是注释。遇到需要填写的路径和模型名，先按本机情况替换。';
  }else if(key==='yaml'||key==='dockerfile'||key.includes('jsonl')){
    q='怎么保存这个示例？';
    a='这是文件内容。先在 Ubuntu 中执行 cd ~/ai-infra-lab，再用文本编辑器打开 '+d.deliver+'。粘贴时保留换行和缩进，不要在文件名后面加 .txt。用 nano 编辑时，按 Ctrl+O 后回车保存，Ctrl+X 退出。';
  }
  return q?'<details class="trouble help"><summary>'+icon('book')+esc(q)+'</summary><p>'+esc(a)+'</p></details>':'';
}
function renderToday(){
  const d=reading(), n=d.n, id=d.id, done=dayDone(id);
  const {intro,steps}=lesson(d), i=Math.max(0,Math.min(2,Number(state.lessonSteps[id])||0));
  const [title,body,lang,snippet,expected,tip,example]=steps[i];
  const stepName=n===1?['找到 Linux 环境','运行自检脚本','记录结果与自检']:steps.map(x=>x[0]);
  const weekday=(d.machine==='home'?'家用 Y9000P':'工作电脑 · 无需 GPU');
  const primary=n===1?'盘点你的学习环境':d.theme;
  const ext=extra[n];
  const next=btn('readDay','下一课 '+icon('right'),'D'+(n+1),'quiet',n===112?'disabled':'');
  const unfinished=currentDay();
  const target=$('#reader');
  $('#syncBanner').innerHTML=SYNC.pending?'<div class="notice">本地仓库里有更新的进度。'+btn('pullState','查看并载入')+btn('ignorePull','暂不载入')+'</div>':'';
  const active=document.activeElement;
  const editing=active?.id==='entry'&&active.dataset.id===id;
  const caret=editing?[active.selectionStart,active.selectionEnd]:null;
  target.innerHTML=`
    <div class="lessonHead">
      <div class="folio${n>99?' three':''}">${pad(n)}</div>
      <div class="heading">
        <div class="eyebrow">第 ${d.week} 周 <span>/</span> ${esc(WEEK_META[d.week].title)} ${done?'<b class="doneText">已完成</b>':''}</div>
        <h1>${esc(primary)}</h1>
        <p>${esc(intro)}</p>
        <div class="facts">
          <span>${icon('date')}${fmtMD(d.date).replace('/',' 月 ')} 日　${d.wd}</span>
          <span>${icon('clock')}${Math.round(d.hours*60)} 分钟</span>
          <span>${icon('pc')}${weekday}</span>
        </div>
      </div>
      <div class="turn">
        ${btn('readDay',icon('left'),'D'+(n-1),'round','aria-label="上一课" '+(n===1?'disabled':''))}
        <span>${pad(n)} <i>/</i> 112</span>
        ${btn('readDay',icon('right'),'D'+(n+1),'round','aria-label="下一课" '+(n===112?'disabled':''))}
      </div>
    </div>
    <div class="workspace">
      <aside>
        <h2>本课步骤</h2>
        <div class="rail">${stepName.map((x,j)=>btn('step','<span>'+(done||i>j?icon('check'):j+1)+'</span><b>'+esc(x)+'</b>',j,'railStep '+(j===i?'chosen ':'')+(j<i||done?'passed':''),j===i?'aria-current="step"':'')).join('')}</div>
        <div class="refs"><h3>${icon('book')} 随课知识</h3>${knowledgeLinks(d)}
        ${ext?'<a class="external" target="_blank" rel="noopener noreferrer" href="'+ext[1]+'">'+ext[0]+' ↗</a>':''}</div>
      </aside>
      <article class="sheet">
        <div class="stepCount">STEP ${pad(i+1)} <i>/</i> 03</div>
        <h2>${esc(title)}</h2>
        <p class="explain">${esc(body)}</p>
        ${n===1&&i===1?'<div class="example"><b>读懂这几行命令</b><p>git -C 指定要查看的代码目录。if 检查 Linux 副本中有没有自检脚本，如果没有就读取 D 盘的副本。最后的 echo 打印退出码。整段可以一次复制执行。</p></div>':''}
        ${example?'<div class="example"><b>'+esc(example.h)+'</b><p>'+rich(example.p)+'</p></div>':''}
        ${snippet?`<div class="snippet"><div class="snippetTop"><span>${esc(lang)}</span>${btn('softWrap','换行','','copy wrapCode','aria-pressed="false"')}${btn('copy',icon('copy')+' 复制','','copy')}</div><pre id="command"><code>${esc(snippet)}</code></pre></div>`:''}
        ${expected?`<div class="expect"><h3>${icon('check')} ${example?'动手前的准备':n>42?'如何验证':'你会看到什么'}</h3><p>${esc(expected)}</p></div>`:''}
        ${n===1&&i===0?'<pre class="terminal"><span>示例输出</span>\n  NAME              STATE           VERSION\n* Ubuntu-24.04      Stopped         2</pre><p class="detail">这里的 24.04 是 Ubuntu 版本，最右边的 2 才是 WSL 版本。记下 NAME 这一列，下一步要用。</p>':''}
        ${quickHelp(d,lang)}
        ${tip?`<details class="trouble"><summary>${icon('tip')}${n===1&&i===0?'没有找到 Ubuntu？':'结果不一样，怎么排查？'}</summary><p>${esc(tip)}</p></details>`:''}
        ${i===2?recordPanel(d,steps[1][4]):''}
        <div class="stepFoot">
          ${i?btn('step',icon('left')+' 上一步',i-1,'quiet'):btn('blocked',icon('note')+' 记下问题','','quiet')}
          ${i<2?btn('step','下一步 '+icon('arrow'),i+1,'btn primary'):done?(n<112?next:btn('tab','查看学习记录','','btn primary','data-tab="review"')):btn('finishP0',icon('check')+' 完成本课',id,'btn primary')}
        </div>
      </article>
    </div>
    <div class="below">
      <details class="onmobile"><summary>随课知识</summary>${knowledgeLinks(d)}${ext?'<a class="external" href="'+ext[1]+'" target="_blank" rel="noopener noreferrer">'+ext[0]+' ↗</a>':''}</details>
      <details><summary>本周选做与收尾</summary><p>${esc(d.tasks[0].pro)}</p>
      ${['交接日志','同步有改动的仓库','写下明天第一步'].map((x,j)=>{let key=['log','push','todo'][j];return btn('wrap',(state.wrap[dayKey()]?.[key]?'✓ ':'○ ')+x,'','btn','data-k="'+key+'"')}).join(' ')}
      </details>
      <div class="between">
        ${selectedDay&&unfinished?.id!==id?btn('home','返回今日学习','','quiet'):btn('skipToday','今天休息，保留进度','','quiet')}
        ${btn('tab','课程目录 '+icon('right'),'','quiet','data-tab="map"')}
      </div>
    </div>`;
  if(snippet){
    const block=$('#command');
    $('.wrapCode').hidden=block.scrollWidth<=block.clientWidth&&$('#view-today').classList.contains('on');
  }
  if(editing&&$('#entry')){$('#entry').focus({preventScroll:true});$('#entry').setSelectionRange(...caret)}
}
function recordPanel(d,goal){
  const s=daySignal(d), k=d.id, note=state.lessonNotes[k]||'';
  return `<div class="expect"><h3>${icon('target')} 完成标准</h3><p>${esc(goal)}</p></div>
    <p class="output">记录位置　<code>${esc(d.deliver)}</code></p>
    <label for="entry">随课笔记 <small id="saved">${note?'已保存':'选填'}</small></label>
    <textarea rows="5" data-id="${k}" id="entry" placeholder="${d.n===1?'发行版与内核：\n可用内存：\nGPU 与退出码：\n还需要确认：':'我实际做了什么？看到了什么？还有哪里不明白？'}">${esc(note)}</textarea>
    <p class="detail">保存在学习进度里，不会改写项目文件。私密材料请另存。</p>
    <div class="toolrow">${btn('study',s.qPass?'复习小测 · 已通过':'做个小测 · 选做',k)}${btn('sample','查看记录示例',k)}${btn('blocked','记下问题')}</div>
    <p class="detail">${dayDone(k)?'已记录完成。':s.committed?'已匹配提交。':'做好实际练习后即可完成本课。'} ${s.qScore>=0?'小测最高 '+s.qScore+'/'+s.qTotal:''}</p>`;
}
function readerAction(act,el){
  const id=el.dataset.id;
  if(act==='home') goDay(null);
  else if(act==='readDay') goDay(id);
  else if(act==='step'){
    const d=reading();selectedDay=d.id;
    state.lessonSteps[d.id]=Number(id);
    save();renderToday();
    const top=$('.workspace').getBoundingClientRect().top;
    if(top<0||top>innerHeight*.48)window.scrollTo(0,window.scrollY+top-16);
  }else if(act==='softWrap'){
    const wrap=$('#command').classList.toggle('soft');
    el.setAttribute('aria-pressed',String(wrap));
    el.textContent=wrap?'取消换行':'换行';
  }else if(act==='copy')copySnippet(el);
  else if(act==='locate'){
    $('#findDay').value='';renderMap();
    const item=$('#week'+(currentDay()?.week||16));
    item.open=true;item.scrollIntoView({block:'start'});
  }else return false;
  return true;
}
async function copySnippet(el){
  const text=$('#command').textContent;
  try{await navigator.clipboard.writeText(text)}
  catch{
    const selection=window.getSelection(),range=document.createRange();
    range.selectNodeContents($('#command'));selection.removeAllRanges();selection.addRange(range);
    if(!document.execCommand('copy')){toast('已选中，请按 Ctrl+C 复制');return}
    selection.removeAllRanges();
  }
  el.textContent='已复制';setTimeout(()=>el.innerHTML=icon('copy')+' 复制',1400);
}
function renderMap(){
  const cur=currentDay(), q=$('#findDay').value.toLowerCase().trim();
  const opened=new Set(Array.from($('#mapBody').querySelectorAll('details[open]'),x=>x.id));
  $('#progressLine').textContent='16 周　·　已完成 '+clearedDays()+' / 112 天　·　'+bossCount()+' 次周验收';
  $('#totalbar').style.width=clearedDays()/112*100+'%';
  $('#mapBody').innerHTML=BOSSES.map(b=>{
    const w=b.week,meta=WEEK_META[w], list=weekDays(w).filter(d=>/^d?\d+$/i.test(q)?d.n===Number(q.replace('d','')):[d.id,d.theme,d.deliver,d.tasks[0].lite,meta.title].join(' ').toLowerCase().includes(q));
    if(!list.length)return '';
    const achieved=weekDays(w).filter(d=>dayDone(d.id)).length;
    return `<details id="week${w}" class="chapter" ${q||opened.has('week'+w)||(!opened.size&&w===(cur?.week||16))?'open':''}>
      <summary><strong>${pad(w)}</strong><b>${esc(meta.title)}</b><small>${meta.range}　·　${achieved}/7</small></summary>
      ${list.map(d=>btn('readDay',`<span>${dayDone(d.id)?'✓':'D'+d.n}</span><b>${esc(d.theme)}</b><small>${d.machine==='home'?'Y9000P':'无卡可学'}　 ${fmtMD(d.date)}</small>${icon('right')}`,d.id,'line '+(cur?.id===d.id?'here':''))).join('')}
      <div class="between gate"><span>本周验收　${esc(meta.goal)}</span>${btn('boss',state.bosses[b.id]?'已验收':'确认验收',b.id,'btn',!achieved||state.bosses[b.id]?'disabled':'')}</div>
    </details>`;
  }).join('')||'<p>未找到匹配的课程，试试天数或更短的词。</p>';
}
function renderRoadmap(){
  const q=$('#findTerm').value.toLowerCase().trim();
  const opened=new Set(Array.from($('#roadBody').querySelectorAll('details[open]'),x=>x.id));
  $('#roadBody').innerHTML=ROADMAP.map(st=>{
    const list=st.know.map(([level,title],i)=>{
      const kid=st.code+'-'+(i+1);
      const known=state.known[st.code+':'+i];
      if(![title,shortNames[kid],kid,KNOW_DETAIL[kid].what,st.name].join(' ').toLowerCase().includes(q)) return '';
      return btn('knowDetail','<span>'+kid+'</span><b>'+esc(title)+'</b><small>'+(known?'已掌握':level==='must'?'核心':'选读')+'</small>'+icon('right'),'','line','data-kid="'+kid+'"');
    }).join('');
    if(!list)return '';
    return `<details class="chapter" id="${st.id}" ${q||opened.has(st.id)||(!opened.size&&reading().week>=Math.ceil(st.days[0]/7)&&reading().week<=st.days[1]/7)?'open':''}><summary><strong>${st.code}</strong><b>${esc(st.name)}</b><small>${st.weeks}　·　${st.hours}</small></summary><p>${esc(st.goal)}</p>${list}</details>`;
  }).join('')||'<p>没有找到这个词，试试其他写法。</p>';
}
function renderJournal(){
  $('#balance').textContent='可用金币　'+state.coins;
  $('#journal').innerHTML=DAYS.filter(d=>state.lessonNotes[d.id]).reverse().map(d=>btn('readDay','<span>'+d.id+'</span><b>'+esc(d.theme)+'</b><small>'+esc(state.lessonNotes[d.id].slice(0,34))+'</small>'+icon('right'),d.id,'line')).join('')||'<p class="sub">在每课最后一步写下笔记，就能在这里回看。</p>';
}
document.addEventListener('input',e=>{
  if(e.target.id==='findDay')renderMap();
  if(e.target.id==='findTerm')renderRoadmap();
  if(e.target.matches('#view-review textarea'))e.target.dataset.draft='true';
  if(e.target.id==='entry'){
    state.lessonNotes[e.target.dataset.id]=e.target.value;
    $('#saved').textContent=save()?'已保存':'请导出备份';
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if($('#study').classList.contains('on'))closeStudy();
    $('#extras').open=false;
  }
});
document.addEventListener('click',e=>{
  if(!$('#extras').contains(e.target))$('#extras').open=false;
});
