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
  steps.push(['记录结果与自检',d.n===2?'先不看答案，试着解释两件事。谁的权限变了？要让最小的文件排第一，该去掉哪个字母？':d.tasks[0].lite,'','','','']);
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
  return relatedTopics(d).map(id=>{
    const label=ARTICLES[id]?.title||shortNames[id]||kmap()[id].text.split(/[：·（]/)[0].trim();
    return btn('knowDetail',esc(label)+icon('right'),'','keyword','data-kid="'+id+'" data-from="lesson"');
  }).join('');
}
function modeText(value){
  return [...value].map(digit=>['r','w','x'].map((c,i)=>digit&(4>>i)?c:'-').join('')).join('');
}
function modeWidget(){
  const groups=['属主','属组','其他'];
  return `<div class="permissions">
    <h4>试一试 · 从 644 变成 755</h4>
    <p>勾选三组的执行位，观察每个数字怎样变化。这里只做演示。</p>
    <div class="presets">${['600','640','644','700','750','755'].map(code=>btn('modePreset',code,code,'btn','aria-pressed="'+(code==='644')+'"')).join('')}</div>
    <table><thead><tr><th>身份</th><th>读 4</th><th>写 2</th><th>执行 1</th><th>合计</th></tr></thead>
    <tbody>${groups.map((group,i)=>`<tr><th scope="row">${group}</th>${['读','写','执行'].map((name,j)=>
      `<td><label><input type="checkbox" aria-label="${group}${name}" value="${4>>j}" ${'644'[i]&(4>>j)?'checked':''}></label></td>`).join('')}<td>${'644'[i]}</td></tr>`).join('')}</tbody></table>
    <output aria-live="polite">644　${modeText('644')}</output></div>`;
}
function updateMode(widget,preset){
  const code=Array.from(widget.querySelectorAll('tbody tr'),(row,i)=>{
    let n=0;
    for(const input of row.querySelectorAll('input')){
      if(preset) input.checked=!!(Number(preset[i]) & Number(input.value));
      if(input.checked) n+=Number(input.value);
    }
    row.lastElementChild.textContent=n;
    return n;
  }).join('');
  for(const b of widget.querySelectorAll('.presets button')) b.setAttribute('aria-pressed',String(b.dataset.id===code));
  widget.querySelector('output').textContent=code+'　'+modeText(code);
}
document.addEventListener('change',e=>{
  if(e.target.matches('.permissions input')) updateMode(e.target.closest('.permissions'));
});
function referenceTable([head,...rows]){
  return '<table class="reference"><thead><tr>'+head.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function articleBody(book){
  return '<article class="bookBody"><div class="sections">'+book.sections.map((s,i)=>btn('chapterJump',esc(s.h),i,'sectionLink')).join('')+'</div>'+
    book.sections.map((s,i)=>`<section>
      <h3 tabindex="-1"><span>${pad(i+1)}</span>${esc(s.h)}</h3>
      <p>${esc(s.p)}</p>
      ${s.rows?referenceTable(s.rows):''}
      ${s.caption?'<p class="codeCaption">'+esc(s.caption)+'</p>':''}
      ${s.code?'<pre class="cmd">'+esc(s.code)+'</pre>':''}
      ${s.note?'<p class="asideNote">'+esc(s.note)+'</p>':''}
      ${s.widget==='mode'?modeWidget():''}
    </section>`).join('')+
    '<section><h3>换个场景想一想</h3><p>'+esc(book.ask)+'</p><details class="readingNotes"><summary>看推理过程</summary><p>'+esc(book.answer)+'</p></details></section></article>';
}
function openArticle(id,fromLesson){
  const book=ARTICLES[id],mark=masteryKey(id);
  const days=TOPIC_DAYS[id];
  const ref=REFERENCE_LINKS[id];
  $('#shKicker').textContent=fromLesson?($('#view-special').classList.contains('on')?'岗位进阶 · 先修知识':reading().id+' · 随课知识'):(INTRO_IDS.includes(id)?'知识手册 · 入门专题':'知识手册 · 进阶专题');
  $('#shTitle').textContent=book.title;
  $('#shSub').textContent=book.intro;
  $('#shBody').innerHTML=articleBody(book)+
    (ref?'<a class="external" href="'+ref[1]+'" target="_blank" rel="noopener noreferrer">'+esc(ref[0])+' ↗</a>':'')+
    (days.length?'<div class="relatedDays"><h3>对应课程</h3>'+days.map(d=>btn('gotoDay',d.id+' · '+esc(d.theme),d.id,'sectionLink')).join('')+'</div>':'');
  $('#shFoot').innerHTML=btn('closeStudy',fromLesson?($('#view-special').classList.contains('on')?'返回进阶':'返回本课'):'返回手册','','btn pro')+
    btn('toggleKnown',state.known[mark]?'取消「已掌握」':'标记为「已掌握」','','btn ghost','data-k="'+mark+'"')+
    btn('bookTop','回目录','','quiet');
  revealStudy();
  document.body.style.overflow='hidden';
}
function primaryPractice(d){
  const prefer={D10:'M1-1',D11:'M3-6',D18:'M5-4',D21:'M7-1',D38:'M0-8',D66:'M0-8',D67:'M0-8',D70:'M1-1',D92:'M3-6'};
  return FIELD_NOTES[prefer[d.id]||relatedTopics(d).find(id=>FIELD_NOTES[id])];
}
function independentPractice(d){
  if(!INDEPENDENT_PRACTICE[d.id])return '';
  return `<div class="independent"><h3>合上讲解，自己试一次</h3>
    <p>${esc(INDEPENDENT_PRACTICE[d.id])}</p>
    <details class="readingNotes">
      <summary>做完再对照岗位要求</summary>
      <p>${esc(primaryPractice(d).standard)}</p>
      <p class="detail">把本次操作、观察到的证据和还未验证的部分分开写。模拟或手算的数据要注明来源。</p>
      ${knowledgeLinks(d)}
    </details></div>`;
}
function libraryEntry(){
  return '<div class="libraryEntry">'+btn('shelf','入门 11 篇','intro','readingLink')+
    btn('shelf','全部 59 篇 '+icon('arrow'),'all','readingLink')+'</div>';
}
function referenceIndex(id){
  return JSON.stringify(ARTICLES[id]||[KNOW_DETAIL[id],COMPARISONS[id]]).toLowerCase();
}
function snippetPanel(lang,text,first=true){
  return `<div class="snippet"><div class="snippetTop"><span>${esc(lang)}</span>
    ${btn('softWrap','换行','','copy wrapCode','aria-pressed="false"')}
    ${btn('copy',icon('copy')+' 复制','','copy')}</div>
    <pre ${first?'id="command"':''}><code>${esc(text)}</code></pre></div>`;
}
function topicCode(text,t){
  return t.lines?text.split('\n').slice(...t.lines).join('\n'):text;
}
function topicNotes(t){
  return '<dl class="terms">'+t.parts.map(([key,value])=>
    '<div><dt><code>'+esc(key)+'</code></dt><dd>'+esc(value)+'</dd></div>'
  ).join('')+'</dl>';
}
function topicOutput(t){
  return !t.output?'':'<pre class="terminal"><span>对照输出</span>\n'+esc(t.output)+'</pre><p class="detail">'+esc(t.caption)+'</p>';
}
function sortLab(){
  return `<div class="sortLab">
    <h3>换一个参数，谁排第一？</h3>
    <p class="detail">用 a 和 b 的示例数据演示。点选参数看结果，不会运行终端命令。</p>
    <div class="choices" role="group" aria-label="选择排序方式">${['-rn','-n','-r'].map(flag=>
      btn('sortDemo','sort '+flag,flag,'btn','aria-pressed="'+(flag==='-rn')+'"')).join('')}</div>
    <div aria-live="polite" class="sortResult">${sortResult('-rn')}</div>
  </div>`;
}
function sortResult(flag){
  const reasons={
    '-rn':'先比较数值，再反转方向。13 大于 5，所以 b 在第一行。',
    '-n':'按数值从小到大排。5 小于 13，所以 a 在第一行。',
    '-r':'只反转文本顺序。这里按字符比较，5 的首位是 5，13 的首位是 1。因为 5 大于 1，所以 5 反而排在 13 前。换回 -rn 试试。'
  };
  const rows=['5 /tmp/tmp.X/a','13 /tmp/tmp.X/b'];
  if(flag.includes('n')) rows.sort((a,b)=>parseInt(a,10)-parseInt(b,10));
  else rows.sort();
  if(flag.includes('r')) rows.reverse();
  return '<pre>'+rows.join('\n')+'</pre><p>'+reasons[flag]+'</p>';
}
function lessonCode(d,i,lang,text){
  if(!text) return '';
  const topics=Object.entries(GUIDES[d.id]||{}).filter(([,t])=>t.step===i);
  if(!topics.length){
    const parts=STEP_HINTS[d.n+(i===0?'.0':'')];
    return snippetPanel(lang,text)+(parts?'<details class="readingNotes" open><summary>逐项读懂示例</summary>'+topicNotes({parts})+'</details>':'');
  }
  return topics.map(([key,t],j)=>`
    <section class="walk">
      ${topics.length>1?'<h3>'+esc(t.title)+'</h3>':''}
      <p class="detail">${esc(t.lead)}</p>
      ${snippetPanel(lang,topicCode(text,t),j===0)}
      <details class="readingNotes" open><summary>逐项读懂命令</summary>${topicNotes(t)}</details>
      ${topicOutput(t)}
      ${d.id==='D2' && key==='order'?sortLab():''}
    </section>`).join('');
}
function topicReview(d,t){
  const text=lesson(d).steps[t.step][3];
  return '<p>'+esc(t.lead)+'</p><pre class="cmd">'+esc(topicCode(text,t))+'</pre>'+topicNotes(t)+topicOutput(t);
}
function quizReview(d,it){
  const t=GUIDES[d.id]?.[it.guide];
  if(!t){
    const topic=primaryPractice(d);
    if(!topic)return '';
    return '<details class="readingNotes recap"><summary>回看专题 · '+esc(topic.title)+'</summary><p>'+esc(topic.mechanism)+'</p><p>'+esc(topic.example)+'</p></details>';
  }
  return '<details class="readingNotes recap"><summary>回看第 '+(t.step+1)+' 步 · '+esc(t.title)+'</summary>'+topicReview(d,t)+'</details>';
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
        <div class="refs"><h3>${icon('book')} 随课知识</h3>${knowledgeLinks(d)}${libraryEntry()}
        ${ext?'<a class="external" target="_blank" rel="noopener noreferrer" href="'+ext[1]+'">'+ext[0]+' ↗</a>':''}</div>
        <div class="onmobile">${libraryEntry()}<details><summary>随课知识</summary>${knowledgeLinks(d)}${ext?'<a class="external" href="'+ext[1]+'" target="_blank" rel="noopener noreferrer">'+ext[0]+' ↗</a>':''}</details></div>
      </aside>
      <article class="sheet">
        <div class="stepCount">STEP ${pad(i+1)} <i>/</i> 03</div>
        <h2>${esc(title)}</h2>
        <p class="explain">${esc(body)}</p>
        ${example?'<div class="example"><b>'+esc(example.h)+'</b><p>'+rich(example.p)+'</p></div>':''}
        ${lessonCode(d,i,lang,snippet)}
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
      <details><summary>本周选做与收尾</summary><p>${esc(d.tasks[0].pro)}</p>
      ${['交接日志','同步有改动的仓库','写下明天第一步'].map((x,j)=>{let key=['log','push','todo'][j];return btn('wrap',(state.wrap[dayKey()]?.[key]?'✓ ':'○ ')+x,'','btn','data-k="'+key+'"')}).join(' ')}
      </details>
      <div class="between">
        ${selectedDay&&unfinished?.id!==id?btn('home','返回今日学习','','quiet'):btn('skipToday','今天休息，保留进度','','quiet')}
        ${btn('tab','课程目录 '+icon('right'),'','quiet','data-tab="map"')}
      </div>
    </div>`;
  target.querySelectorAll('.snippet').forEach(panel=>{
    const block=panel.querySelector('pre');
    panel.querySelector('.wrapCode').hidden=block.scrollWidth<=block.clientWidth&&$('#view-today').classList.contains('on');
  });
  if(editing&&$('#entry')){$('#entry').focus({preventScroll:true});$('#entry').setSelectionRange(...caret)}
}
function recordPanel(d,goal){
  const s=daySignal(d), k=d.id, note=state.lessonNotes[k]||'';
  return `<div class="expect"><h3>${icon('target')} 完成标准</h3><p>${esc(goal)}</p></div>
    ${GUIDES[k]?'<p class="detail">先用自己的话记下观察，再做小测。每道题都可以展开对应的命令和解释，已选的答案会保留。</p>':''}
    ${CORE_BRIDGES[k]?'<details class="readingNotes"><summary>岗位进阶 · 本次练习顺手保留的证据</summary><p>'+esc(CORE_BRIDGES[k])+'</p>'+specialLink()+'</details>':''}
    ${independentPractice(d)}
    <p class="output">记录位置　<code>${esc(d.deliver)}</code></p>
    <label for="entry">随课笔记 <small id="saved">${note?'已保存':'选填'}</small></label>
    <textarea rows="5" data-id="${k}" id="entry" placeholder="${d.n===1?'发行版与内核：\n可用内存：\nGPU 与退出码：\n还需要确认：':d.n===2?'600 和 644 的两行输出有什么不同？\n管道左边每行有哪两列？\n为什么 -rn 让 b 排第一？去掉 r 呢？':'我实际做了什么？看到了什么？还有哪里不明白？'}">${esc(note)}</textarea>
    <p class="detail">保存在学习进度里，不会改写项目文件。私密材料请另存。</p>
    <div class="toolrow">${btn('study',s.qPass?'复习小测 · 已通过':'做个小测 · 选做',k)}${btn('sample','查看记录示例',k)}${btn('blocked','记下问题')}</div>
    <p class="detail">${dayDone(k)?'已记录完成。':s.committed?'已匹配提交。':'做好实际练习后即可完成本课。'} ${s.qScore>=0?'小测最高 '+s.qScore+'/'+s.qTotal:''}</p>`;
}
function readerAction(act,el){
  const id=el.dataset.id;
  if(act==='specialOpen')openSpecial(id||'');
  else if(act==='shelf') showShelf(id);
  else if(act==='modePreset') updateMode(el.closest('.permissions'),id);
  else if(act==='chapterJump'){
    const head=$('#shBody').querySelectorAll('.bookBody h3')[Number(id)];
    head.focus({preventScroll:true});
    head.scrollIntoView({block:'start'});
  }else if(act==='bookTop'){
    $('#shBody').scrollTop=0;
    $('.sectionLink').focus({preventScroll:true});
  }
  else if(act==='sortDemo'){
    const panel=el.closest('.sortLab');
    panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    panel.querySelector('.sortResult').innerHTML=sortResult(id);
  }else if(act==='home') {if(dayKey()>=SPECIAL_START)openSpecial('');else goDay(null)}
  else if(act==='readDay') goDay(id);
  else if(act==='step'){
    const d=reading();selectedDay=d.id;
    state.lessonSteps[d.id]=Number(id);
    save();renderToday();
    const top=$('.workspace').getBoundingClientRect().top;
    if(top<0||top>innerHeight*.48)window.scrollTo(0,window.scrollY+top-16);
  }else if(act==='softWrap'){
    const wrap=el.closest('.snippet').querySelector('pre').classList.toggle('soft');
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
  const block=el.closest('.snippet').querySelector('pre');
  const text=block.textContent;
  try{await navigator.clipboard.writeText(text)}
  catch{
    const selection=window.getSelection(),range=document.createRange();
    range.selectNodeContents(block);selection.removeAllRanges();selection.addRange(range);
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
  $('#mapBody').innerHTML='<div class="specialLaunch">主线之后 · 2027 年 4 月 19 日至 7 月 11 日 '+specialLink()+'</div>'+(BOSSES.map(b=>{
    const w=b.week,meta=WEEK_META[w], list=weekDays(w).filter(d=>{
      if(!q) return true;
      if(/^d?\d+$/i.test(q)) return d.n===Number(q.replace('d',''));
      const fields=[d.id,d.theme,d.deliver,d.tasks[0].lite,meta.title,...LESSONS[d.n-1]];
      return fields.join(' ').toLowerCase().includes(q);
    });
    if(!list.length)return '';
    const achieved=weekDays(w).filter(d=>dayDone(d.id)).length;
    return `<details id="week${w}" class="chapter" ${q||opened.has('week'+w)||(!opened.size&&w===(cur?.week||16))?'open':''}>
      <summary><strong>${pad(w)}</strong><b>${esc(meta.title)}</b><small>${meta.range}　·　${achieved}/7</small></summary>
      ${list.map(d=>btn('readDay',`<span>${dayDone(d.id)?'✓':'D'+d.n}</span><b>${esc(d.theme)}</b><small>${d.machine==='home'?'Y9000P':'无卡可学'}　 ${fmtMD(d.date)}</small>${icon('right')}`,d.id,'line '+(cur?.id===d.id?'here':''))).join('')}
      <div class="between gate"><span>本周验收　${esc(meta.goal)}</span>${btn('boss',state.bosses[b.id]?'已验收':'确认验收',b.id,'btn',!achieved||state.bosses[b.id]?'disabled':'')}</div>
    </details>`;
  }).join('')||'<p>未找到匹配的课程，试试天数或更短的词。</p>');
}
let shelf='all';
function showShelf(key){
  shelf=key;
  $('#findTerm').value='';
  switchTab('road');
}
function topicButton(id){
  const book=ARTICLES[id], key=masteryKey(id);
  return btn('knowDetail','<b>'+esc(book.title)+'</b>'+ (state.known[key]?'<small>已掌握</small>':'')+icon('right'),'','topicLink','data-kid="'+id+'"');
}
function jobPathList(){
  return specialLink()+'<p class="shelfNote">从目标岗位选一条练习路线。以下是作品自检建议，各岗位的实际要求以职位说明为准。</p>'+
    JOB_PATHS.map(([name,title,action,proof,ids])=>`<section class="jobPath">
      <div class="eyebrow">${esc(name)}</div><h2>${esc(title)}</h2>
      <p>${esc(action)}</p><p class="proof"><b>验收材料</b>　${esc(proof)}</p>
      <div class="topicGrid">${ids.map(topicButton).join('')}</div>
    </section>`).join('')+
    '<p class="shelfNote">岗位样例供对照，资历要求各有不同。<a target="_blank" rel="noopener noreferrer" href="https://jobs.ashbyhq.com/inferact/b127864f-5c71-4c96-90ce-cb20c57391a9/">Inferact 部署工程 ↗</a>　<a target="_blank" rel="noopener noreferrer" href="https://jobs.ashbyhq.com/collisionai/f753f3f6-a0ae-438f-86a9-25383778e779">Collision 推理性能 ↗</a></p>';
}
function renderRoadmap(){
  const q=$('#findTerm').value.toLowerCase().trim();
  document.querySelectorAll('#shelfTabs button').forEach(b=>b.setAttribute('aria-pressed',String(!q&&shelf===b.dataset.id)));
  const body=$('#roadBody');
  if(!q&&shelf==='jobs'){body.innerHTML=jobPathList();return}
  let matches=0;
  const groups=Object.entries(TRACKS).map(([key,[name,desc,ids]])=>{
    if(!q && shelf!=='all' && (shelf==='intro')!==(key==='intro'))return '';
    const found=ids.filter(id=>!q||[name,id,referenceIndex(id),...TOPIC_DAYS[id].map(d=>d.theme)].join(' ').toLowerCase().includes(q));
    if(!found.length)return '';
    matches+=found.length;
    return `<section class="shelfGroup"><h2>${esc(name)}<small>${found.length} 篇</small></h2>
      <p>${esc(desc)}</p><div class="topicGrid">${found.map(topicButton).join('')}</div></section>`;
  }).join('');
  body.innerHTML=(q?'<p class="shelfNote" role="status">全部专题中找到 '+matches+' 篇</p>':'')+
    (groups||'<p>没有匹配的专题。试试权限、缓存、并发或回滚。</p>');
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
