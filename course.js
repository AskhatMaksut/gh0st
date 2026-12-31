// Маршруты, прогресс, запуск Python и проверка заданий
{
const $=i=>document.getElementById(i),KEY='cyber-course';
let S={done:{},task:{},code:{},quiz:{},ch:{},peek:{},gm:{},ms:{},last:''};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const right=(l,i)=>S.quiz[l.id+i]===l.quiz[i][2];

// Python в отдельном потоке: страница не зависает, выполнение можно остановить
// Python лежит в папке py/ сайта, запасной вариант — официальный сервер Pyodide
const BASES=[new URL('py/',document.baseURI).href,'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'];
const WORKER=`const BASES=${JSON.stringify(BASES)};
// Считаем скачанное: видно, что загрузка идёт, а если данные не приходят 45 секунд, сообщаем об этом
const net=self.fetch.bind(self);let got=0,shown=0,label='';
self.fetch=async(u,o)=>{const r=await net(u,o);if(!r.ok||!r.body)return r;const rd=r.body.getReader();
 return new Response(new ReadableStream({async pull(c){const t=setTimeout(()=>send('stall'),45000);try{const{done,value}=await rd.read();if(done)return c.close();got+=value.length;if(label&&got-shown>4e5){shown=got;send('s',label+' '+Math.round(got/1e6)+' МБ…')}c.enqueue(value)}finally{clearTimeout(t)}}}),{status:r.status,headers:r.headers})};
const step=m=>{label=m;send('s',m+'…')};
let py;const PICS="import sys,io,base64\\ndef _p():\\n if 'matplotlib.pyplot' not in sys.modules: return []\\n import matplotlib.pyplot as plt\\n r=[]\\n for n in plt.get_fignums():\\n  b=io.BytesIO(); plt.figure(n).savefig(b,format='png',dpi=110,bbox_inches='tight'); r.append(base64.b64encode(b.getvalue()).decode())\\n return r\\n_p()";const send=(t,v)=>postMessage({t,v});
const boot=async()=>{if(py)return;step('Загружаю Python');
 let base='';for(const b of BASES)try{const t=new AbortController,k=setTimeout(()=>t.abort(),20000);await(await net(b+'pyodide-lock.json',{signal:t.signal})).json();clearTimeout(k);importScripts(b+'pyodide.js');base=b;break}catch{}
 if(!base)throw Error('Python недоступен');
 py=await loadPyodide({indexURL:base,env:{HOME:'/home/pyodide',MPLBACKEND:'AGG'}});py.setStdout({batched:x=>send('o',x+'\\n')});py.setStderr({batched:()=>{}});step('Загружаю криптографию');await py.loadPackage('hashlib',{messageCallback:()=>{},errorCallback:()=>{}})};
const packs=c=>py.loadPackagesFromImports(c,{messageCallback:()=>{},errorCallback:()=>{}});
// Прогрев: пока человек читает, готовим Python и импортируем библиотеки урока
const warm=async(code,mods)=>{try{await boot();step('Загружаю библиотеки');await packs(code);for(const m of mods)try{py.runPython('import '+m)}catch{}send('w',1)}catch{send('w',0)}};
// Задачи идут строго по очереди: запуск дождётся конца прогрева
let q=Promise.resolve();onmessage=({data:d})=>{q=q.then(()=>d.mods?warm(d.code,d.mods):exec(d))};
const exec=async({code,check})=>{try{
 await boot();
 step('Загружаю библиотеки');await packs(code);if(check)await packs(check);label='';
 send('s','Выполняю…');py.runPython("import sys\\nif 'matplotlib.pyplot' in sys.modules: sys.modules['matplotlib.pyplot'].close('all')");const ns=py.globals.get('dict')();ns.set('__name__','__main__');
 try{await py.runPythonAsync(code,{globals:ns})}catch(e){return send('e',e.message)}
 const pics=py.runPython(PICS).toJs();pics.forEach(p=>send('img',p));
 if(!check)return send('d');
 try{await py.runPythonAsync(check,{globals:ns});send('ok')}catch(e){send('no',e.message)}
}catch(e){send('x',String(e&&e.message||e))}}`;
let worker=null,busy=null,cur=null,stage='',need='';
const short=m=>{const a=m.trim().split('\n'),n=[...m.matchAll(/File "<exec>", line (\d+)/g)].pop();return a[a.length-1].replace(/^AssertionError: /,'')+(n&&!/AssertionError/.test(a[a.length-1])?`\n(строка ${n[1]})`:'')};
const kill=()=>{worker&&worker.terminate();worker=null;stage=''};
const ready=t=>{const e=$('pyst');if(e)e.textContent=t};
function start(){
 if(worker)return true;
 try{worker=new Worker(URL.createObjectURL(new Blob([WORKER],{type:'text/javascript'})))}catch{return false}
 const lost=worker.onerror=()=>{if(cur)cur({t:'x'});else kill();ready('Python загрузится при запуске кода.')};
 worker.onmessage=({data:d})=>{
  if(d.t==='w'){stage='';if(d.v)ready('Python готов: код запускается сразу.');else{if(!cur)kill();ready('Python загрузится при запуске кода.')}return}
  if(d.t==='stall')return lost();
  if(d.t==='s'){stage=cur?'':d.v;if(!cur)ready(d.v+' Можно читать дальше.')}
  if(cur)cur(d)};
 return true;
}
// Готовит Python к уроку заранее. При экономии трафика ждём нажатия кнопки
function prepare(){
 if(!need||navigator.connection&&navigator.connection.saveData)return;
 if(!start())return;
 ready('Готовлю Python, можно читать дальше…');
 worker.postMessage({code:need,mods:[...new Set([...need.matchAll(/^\s*(?:from|import)\s+([\w.]+)/gm)].map(m=>m[1]))]});
}
function run(code,check,out,done){
 if(busy)busy('Остановлено: запущен другой код.');
 if(!start())return done('x');
 out.hidden=false;out.className='out';out.innerHTML='<div class="tx"></div><div class="msg"></div>';
 const tx=out.firstChild,msg=out.lastChild;msg.textContent=stage||'Запускаю…';let text='',pics=0;
 const finish=(m,kind)=>{busy=cur=null;if(kind!=='x'&&kind!=='stop')ready('Python готов: код запускается сразу.');tx.textContent=text.trimEnd();msg.textContent=m||(text||pics?'':'Код выполнен, но ничего не напечатал.');if(kind==='ok')out.classList.add('good');done(kind)};
 busy=m=>{kill();finish(m,'stop');prepare()};
 const fail=()=>{kill();finish('Не удалось загрузить Python: нет сети или загрузка запрещена в этом окне. Скопируйте код и запустите его в обычном Python.','x')};
 cur=({t,v})=>{if(t==='s')msg.textContent=v;else if(t==='o'){text+=v;tx.textContent=text}else if(t==='img'){pics++;const im=new Image;im.alt='График, построенный кодом';im.src='data:image/png;base64,'+v;out.append(im)}
  else if(t==='d')finish('','d');else if(t==='e')finish('Ошибка: '+short(v),'e');else if(t==='ok')finish('Верно! Задание решено.','ok');else if(t==='no')finish('Пока не так. '+short(v),'no');else if(t==='x')fail()};
 worker.postMessage({code,check});
}
window.courseRun=run;
const sound=k=>dispatchEvent(new CustomEvent('course:sound',{detail:k}));
// Справочник: строка = [код, пояснение, результат?], исходные данные = ['!', код]
const item=r=>r[0]==='!'?`<pre class="set">${esc(r[1])}</pre>`:`<div class="it"><code>${esc(r[0])}</code>${r[2]?`<pre>${esc(r[2])}</pre>`:''}<p>${esc(r[1])}</p></div>`;
const refs=id=>REF[id].map(([n,a])=>`<h3>${n}</h3>${a.map(item).join('')}`).join('');

const editor=(id,code,btn)=>`<textarea id="${id}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" rows="${code.split('\n').length+1}" aria-label="Код на Python">${esc(code)}</textarea>
<div class="row"><button class="main" id="${id}-run">${btn}</button><button id="${id}-reset">Вернуть исходный код</button></div><pre class="out" id="${id}-out" aria-live="polite" hidden></pre>`;
function wire(id,key,orig,check,label,after){
 const a=$(id),b=$(id+'-run'),out=$(id+'-out');
 a.oninput=()=>{S.code[key]=a.value;save()};
 a.onkeydown=e=>{if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();a.setRangeText('    ',a.selectionStart,a.selectionEnd,'end');a.oninput()}else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();b.click()}else if(e.key==='Escape')b.focus()};
 $(id+'-reset').onclick=()=>{a.value=orig;delete S.code[key];save()};
 b.onclick=()=>{if(b.dataset.on){busy&&busy('Остановлено.');return}run(a.value,check,out,k=>{delete b.dataset.on;b.textContent=label;sound({ok:'ok',d:'done',no:'no',e:'no',x:'no'}[k]);after&&after(k)});if(busy){b.dataset.on=1;b.textContent='Остановить';sound('run')}};
}
function tabs(bar,nav,names,panels,onshow){
 const show=(i,jump)=>{
  names.forEach((_,k)=>{bar.children[k].setAttribute('aria-pressed',k===i);panels().forEach(p=>{if(+p.dataset.t===k)p.hidden=k!==i})});
  const last=i===names.length-1;nav.querySelector('.tb1').innerHTML=(i?`<button data-go="${i-1}">Назад: ${names[i-1]}</button>`:'<span></span>')+(last?'':`<button class="main" data-go="${i+1}">Дальше: ${names[i+1]}</button>`);
  nav.querySelector('.tb1').hidden=last;nav.querySelector('.tb2').hidden=!last;
  if(onshow)onshow(i);if(jump)bar.scrollIntoView({behavior:'instant',block:'start'})};
 bar.innerHTML=names.map((t,i)=>`<button data-go="${i}">${t}</button>`).join('');
 bar.onclick=nav.onclick=e=>{const b=e.target.closest('[data-go]');if(b)show(+b.dataset.go,true)};show(0);
}
function lesson(n){
 const l=LESSONS[n],next=LESSONS[n+1],prev=LESSONS[n-1];S.last=l.id;save();
 $('lh').innerHTML=`<p style="font-size:16px">Урок ${n+1} из ${LESSONS.length} · ${LEVELS[MODULES[l.m].level-1][0]} · ${MODULES[l.m].name}</p><h1>${l.t}</h1><p>${l.goal}</p><div class="tabs" id="ltabs" role="group" aria-label="Части урока"></div>`;
 $('lb').innerHTML=`<div class="text" data-t="0">${window.lessonVideos?lessonVideos(l.id):''}<div class="simple"><b>Простыми словами</b>${l.s}</div>${l.body}</div><div class="text" data-t="1"><h2>Разбор по шагам</h2>${l.dig}<h2>Типичные ошибки</h2><ul>${l.err.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="sum"><h3>Конспект</h3><ul>${l.sum.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`;
 $('practice').innerHTML=`<div class="wide" data-t="2"><h2>Пример</h2><p>${l.ex.q}</p>${editor('ex',S.code[l.id+'-ex']||l.ex.code,'Запустить')}<small><span id="pyst" role="status"></span> Ctrl + Enter тоже запускает код.</small></div>
<div class="wide" data-t="2"><h2>Задание</h2><p>${l.task.q}</p>${editor('task',S.code[l.id+'-task']||l.task.start,'Проверить')}<details><summary style="cursor:pointer;min-height:44px;padding:10px 0">Показать решение</summary><pre>${esc(l.task.sol)}</pre></details>${(a=>a.length?`<p>Игры и бои по этой теме: ${a.map(c=>`<a href="#${c.h}">${c.t}</a>`).join(', ')}</p>`:'')([...MISSIONS.filter(m=>m.les===l.id).map(m=>({t:'миссия «'+m.t+'»',h:'mission-'+m.id})),...GAMES.filter(g=>g.les===l.id).map(g=>({t:'игра «'+g.t+'»',h:'game-'+g.id})),...CHALLENGES.filter(c=>c.les===l.id).map(c=>({t:c.t,h:'challenge-'+c.id}))])}</div>
<div class="wide refs" data-t="3"><h2>Справочник урока</h2><p>Слева код, команда или термин, рядом пояснение. Ярко-зелёным показан настоящий результат кода. В рамке исходные данные.</p>${refs(l.id)}</div>
<div class="wide" data-t="4"><h2>В жизни</h2><p>${l.hw}</p></div>
<div class="wide" data-t="4"><h2>Вопросы</h2><div id="quiz">${l.quiz.map((q,i)=>`<fieldset><legend>${q[0]}</legend>${[0,1,2].map(k=>(k+n+i*2)%3).map(j=>[q[1][j],j]).map(([a,j])=>`<label class="check"><input type="radio" name="q${i}" id="q-${l.id}-${i}-${j}"${S.quiz[l.id+i]===j?' checked':''}><span>${a}</span></label>`).join('')}<p class="why" aria-live="polite"></p></fieldset>`).join('')}</div></div>
<div class="wide" id="lnav"><div class="nav2 tb1"></div><div class="nav2 tb2">${prev?`<a class="btn" href="#lesson-${prev.id}">Назад: ${prev.t}</a>`:'<a class="btn" href="#program">К программе</a>'}<button class="main" id="fin">${next?'Завершить урок и дальше':'Завершить курс'}</button></div></div>`;
 const dm=[...$('demos').children].filter(x=>(l.demo||[]).includes(x.id));
 tabs($('ltabs'),$('lnav'),['Теория','Разбор','Код','Справочник','Вопросы'],()=>document.querySelectorAll('#lb [data-t],#practice [data-t]'),i=>{$('lb').hidden=i>1;dm.forEach(x=>x.hidden=i>0);$('practice').classList.toggle('thin',i<2)});
 need=[l.ex.code,l.task.start,l.task.sol].join('\n');setTimeout(()=>{if(S.last===l.id&&$('pyst'))prepare()},300);
 wire('ex',l.id+'-ex',l.ex.code,'','Запустить');
 wire('task',l.id+'-task',l.task.start,l.task.check,'Проверить',k=>{if(k==='ok'){S.task[l.id]=1;save()}});
 const mark=()=>[...$('quiz').children].forEach((f,i)=>{const c=S.quiz[l.id+i],q=l.quiz[i];f.querySelectorAll('label').forEach(x=>{const j=+x.firstChild.id.slice(-1);x.className='check'+(j===c?(j===q[2]?' right':' wrong'):'')});f.querySelector('.why').textContent=c==null?'':c===q[2]?'Верно. '+q[3]:'Неверно. Подумайте ещё и выберите другой вариант.'});mark();
 $('quiz').onchange=e=>{const[i,j]=e.target.id.split('-').slice(-2).map(Number);S.quiz[l.id+i]=j;save();mark();sound(j===l.quiz[i][2]?'ok':'no')};
 $('fin').onclick=()=>{S.done[l.id]=1;save();sound('level');location.hash=next?'lesson-'+next.id:'program'};
}
// Задачи: полные очки за своё решение, половина — если сначала открыли готовое
const pts=c=>S.ch[c.id]?CH_POINTS[c.lv]*(S.ch[c.id]===2?.5:1):0;
const GP=10,stars=g=>[1,2,3].filter(v=>S.gm[g.id+v]).length;
const score=()=>CHALLENGES.reduce((s,c)=>s+pts(c),0)+GAMES.reduce((s,g)=>s+GP*stars(g),0)+MISSIONS.reduce((s,m)=>s+(S.ms[m.id]||0),0);
const rank=p=>CH_RANKS.filter(x=>p>=x[0]).pop()[1];
// Силы врага: каждая решённая задача этого уровня снимает равную долю
const boss=v=>{const a=CHALLENGES.filter(c=>c.lv===v),hit=a.filter(c=>S.ch[c.id]).length,hp=(a.length-hit)*CH_POINTS[v],max=a.length*CH_POINTS[v];return{a,hit,hp,max,html:`<div class="boss b${v}${hp?'':' dead'}"><span class="face">${ART.foes[v]}</span><div><h3>${CH_NAMES[v]}</h3><div class="hp" role="img" aria-label="Силы врага: ${hp} из ${max}"><i style="width:${hp/max*100}%"></i></div><small>${hp?`Силы: ${hp} из ${max}`:'Враг побеждён'}</small></div></div>`}};
function board(){
 const p=score(),max=CHALLENGES.reduce((s,c)=>s+CH_POINTS[c.lv],0)+GAMES.length*3*GP+MISSIONS.length*30,all=GAMES.length*3+MISSIONS.length,won=GAMES.reduce((s,g)=>s+stars(g),0)+MISSIONS.filter(m=>S.ms[m.id]).length,n=CHALLENGES.filter(c=>S.ch[c.id]).length,up=CH_RANKS.find(x=>x[0]>p),left=CHALLENGES.filter(c=>!S.ch[c.id]);
 $('ch-list').innerHTML=`<div class="lev chs"><div class="trio"><div><span class="num">${p} из ${max}</span><small>очков</small></div><div><span class="num">${won+n} из ${all+CHALLENGES.length}</span><small>побед</small></div><div><span class="num">${rank(p)}</span><small>${up?`до звания «${up[1]}» ещё ${up[0]-p}`:'высшее звание'}</small></div></div></div>
<h2 class="chh">Миссии из жизни</h2><p>Начните отсюда. Соберите программу для настоящей задачи: выбирайте готовую строку кода и сразу смотрите, что она сделала. До 30 очков за миссию.</p>
<div class="games">${MISSIONS.map(m=>`<a href="#mission-${m.id}">${ART.covers['m-'+m.id]}<span><b>${m.t}</b>${m.d}</span><em>${S.ms[m.id]?`Выполнена: ${S.ms[m.id]} из 30`:'Не выполнена'}</em></a>`).join('')}</div>
<h2 class="chh">Быстрые игры</h2><p>На пару минут, без кода. В каждой три уровня по ${GP} очков.</p>
<div class="games">${GAMES.map(g=>`<a href="#game-${g.id}">${ART.covers[g.id]}<span><b>${g.t}</b>${g.d}</span><em>${stars(g)===3?'Пройдена':`Уровни: ${stars(g)} из 3`}</em></a>`).join('')}</div>
<h2 class="chh">Битва за сервер</h2><p>Самое сложное: здесь код пишете вы сами. Каждая решённая задача наносит врагу удар. Победите всех трёх.</p>
${left.length?`<div class="row" style="margin-top:16px"><a class="btn main" href="#challenge-${left[0].id}">${n?'Продолжить бой':'Вступить в бой'}</a><button id="ch-any">Случайный удар</button></div>`:'<p style="margin-top:16px">Все враги побеждены. Можно вернуться к любой задаче и придумать решение короче.</p>'}
${[1,2,3].map(v=>{const b=boss(v);return`<div class="mod">${b.html}<ol>${b.a.map(c=>`<li><a href="#challenge-${c.id}"><b>${CHALLENGES.indexOf(c)+1}</b><span><b>${c.t}</b>Удар: ${CH_POINTS[v]}. Тема: ${LESSONS.find(l=>l.id===c.les).t}</span><em>${S.ch[c.id]?`+${pts(c)}`:''}</em></a></li>`).join('')}</ol></div>`}).join('')}`;
 if($('ch-any'))$('ch-any').onclick=()=>{location.hash='challenge-'+left[Math.floor(Math.random()*left.length)].id};
}
let endGame=null;
function game(i,lv){
 const g=GAMES[i],les=LESSONS.find(l=>l.id===g.les);if(endGame)endGame();
 lv=lv||[1,2,3].find(v=>!S.gm[g.id+v])||1;
 $('ch-one').innerHTML=`<div class="wide gm"><p><a href="#challenges">Все игры</a></p><h1>${g.t}</h1><ol class="chq">${g.rule.map(x=>`<li>${x}</li>`).join('')}</ol>
<div class="row" role="group" aria-label="Уровень">${[1,2,3].map(v=>`<button class="lvb" data-v="${v}" aria-pressed="${v===lv}"${v>1&&!S.gm[g.id+(v-1)]&&!S.gm[g.id+v]?' disabled':''}>Уровень ${v}${S.gm[g.id+v]?' ✓':''}</button>`).join('')}</div>
<p id="g-hud"></p><div id="g-box"></div><p id="g-msg" role="status"></p><div class="row" id="g-end" hidden></div></div>
<div class="wide nav2"><a class="btn" href="#challenges">К списку игр</a><a class="btn" href="#lesson-${les.id}">Урок по теме: ${les.t}</a></div>`;
 document.querySelectorAll('.lvb').forEach(b=>b.onclick=()=>game(i,+b.dataset.v));
 const say=t=>{$('g-msg').className='';$('g-msg').textContent=t};
 endGame=g.play($('g-box'),lv,{hud:h=>$('g-hud').innerHTML=h,say,sound,end(ok,text){
  const was=rank(score()),fresh=ok&&!S.gm[g.id+lv];if(ok){S.gm[g.id+lv]=1;save()}
  $('g-msg').className=ok?'won':'lost';$('g-msg').textContent=(ok?`Победа!${fresh?` +${GP} очков.`:''} `:'Не в этот раз. ')+text;sound(rank(score())!==was||ok&&stars(g)===3&&fresh?'level':ok?'ok':'no');
  $('g-end').hidden=false;$('g-end').innerHTML=`${ok&&lv<3?`<button class="main" id="g-up">Уровень ${lv+1}</button>`:ok?`<a class="btn main" href="#${GAMES[i+1]?'game-'+GAMES[i+1].id:'challenges'}">${GAMES[i+1]?'Следующая игра: '+GAMES[i+1].t:'К битве за сервер'}</a>`:''}<button${ok?'':' class="main"'} id="g-again">Сыграть ещё раз</button>`;
  if($('g-up'))$('g-up').onclick=()=>game(i,lv+1);$('g-again').onclick=()=>game(i,lv);$('g-end').scrollIntoView({block:'nearest'});
  document.querySelectorAll('.lvb').forEach(b=>{const v=+b.dataset.v;b.disabled=v>1&&!S.gm[g.id+(v-1)]&&!S.gm[g.id+v];b.textContent=`Уровень ${v}${S.gm[g.id+v]?' ✓':''}`})}});
}
function challenge(i){
 const c=CHALLENGES[i],next=CHALLENGES[i+1],les=LESSONS.find(l=>l.id===c.les);let shown=0;
 $('ch-one').innerHTML=`<div class="wide"><p><a href="#challenges">Все задачи</a></p><div id="ch-boss">${boss(c.lv).html}</div><h1>${c.t}</h1><p>Задача ${i+1} из ${CHALLENGES.length} · сила удара ${CH_POINTS[c.lv]}</p><p class="chq">${c.q}</p>
${editor('ch',S.code['ch-'+c.id]||c.start,'Атаковать')}<small><span id="pyst" role="status"></span> Ctrl + Enter тоже проверяет код.</small>
<p id="ch-res" role="status"></p><div id="ch-hints"></div><div class="row"><button id="ch-hint">Подсказка</button><button id="ch-sol">Показать решение</button><a class="btn" href="#lesson-${les.id}">Урок по теме: ${les.t}</a></div><pre id="ch-code" hidden></pre></div>
<div class="wide nav2"><a class="btn" href="#challenges">К списку</a>${next?`<a class="btn" id="ch-next" href="#challenge-${next.id}">Дальше: ${next.t}</a>`:''}</div>`;
 const res=()=>{$('ch-res').textContent=S.ch[c.id]?`Решено: +${pts(c)} очков. Всего ${score()}, звание «${rank(score())}».`:S.peek[c.id]?`Решение открыто, поэтому за эту задачу дадут ${CH_POINTS[c.lv]/2} очков.`:'';if(next)$('ch-next').className='btn'+(S.ch[c.id]?' main':'')};res();
 $('ch-hint').onclick=()=>{$('ch-hints').insertAdjacentHTML('beforeend',`<p class="simple"><b>Подсказка ${shown+1}</b>${esc(c.hints[shown++])}</p>`);$('ch-hint').hidden=shown>=c.hints.length};
 // Первое нажатие предупреждает о потере очков, второе открывает решение
 const sol=$('ch-sol');sol.onclick=()=>{if(!S.ch[c.id]&&!S.peek[c.id]&&!sol.dataset.sure){sol.dataset.sure=1;sol.textContent=`Открыть: очков станет ${CH_POINTS[c.lv]/2}`;return}if(!S.ch[c.id]){S.peek[c.id]=1;save()}$('ch-code').textContent=c.sol;$('ch-code').hidden=false;sol.hidden=true;res()};
 need=[c.start,c.sol,c.check].join('\n');setTimeout(()=>{if($('ch-hint')&&location.hash==='#challenge-'+c.id)prepare()},300);
 wire('ch','ch-'+c.id,c.start,c.check,'Атаковать',k=>{const was=rank(score()),b=$('ch-boss');if(k!=='ok'){if(k==='no'||k==='e')$('ch-res').textContent='Враг отразил удар. Прочитайте сообщение выше и атакуйте снова.';return}
  const fresh=!S.ch[c.id];if(fresh){S.ch[c.id]=S.peek[c.id]?2:1;save()}res();
  if(fresh){const now=boss(c.lv),bar=b.querySelector('.hp i');b.firstChild.classList.add('struck');bar.style.width=now.hp/now.max*100+'%';b.querySelector('small').textContent=now.hp?`Удар −${CH_POINTS[c.lv]}! Силы: ${now.hp} из ${now.max}`:'Враг побеждён';if(!now.hp)b.firstChild.classList.add('dead');if(!now.hp||rank(score())!==was)sound('level')}});
}
// Миссия: шаг за шагом собираем программу из готовых строк
function mission(i,n=0,miss=0,code=[]){
 const M=MISSIONS[i],st=M.steps[n],all=M.steps.length,les=LESSONS.find(l=>l.id===M.les);
 $('ch-one').innerHTML=`<div class="wide gm"><p><a href="#challenges">Все миссии</a></p><h1>${M.t}</h1><p class="chq">${M.goal}</p><p class="stp">Шаг ${n+1} из ${all}</p><h2 class="ask">${st.q}</h2>
<div class="msn"><div id="ms-view"></div><div class="pickline">${st.opts.map((o,k)=>`<button data-k="${k}"><b>${o[0]}</b><code>${esc(o[1].trim())}</code></button>`).join('')}</div></div>
<p id="g-msg" role="status"></p><div class="row" id="g-end" hidden></div><small><span id="pyst" role="status"></span></small></div>
<div class="wide nav2"><a class="btn" href="#challenges">К списку</a><a class="btn" href="#lesson-${les.id}">Урок по теме: ${les.t}</a></div>`;
 const here=()=>location.hash==='#mission-'+M.id&&$('ms-view'),say=(t,c='')=>{$('g-msg').className=c;$('g-msg').textContent=t};
 // Выполняет настоящий код в Python и отдаёт разобранный результат
 const exec=(src,cb)=>{const out=document.createElement('pre'),btn=[...document.querySelectorAll('.pickline button')],off=btn.map(b=>b.disabled);btn.forEach(b=>b.disabled=true);sound('run');
  const tick=setInterval(()=>{const m=out.lastChild&&out.lastChild.textContent;if(m&&here())say(m)},200);say('Выполняю…');
  run(src,'',out,kind=>{clearInterval(tick);if(!here())return;btn.forEach((b,j)=>b.disabled=off[j]);const t=out.textContent.split('@@')[1];let d=null;if(kind==='d')try{d=JSON.parse(t)}catch{}if(!d){sound('no');return say(out.lastChild.textContent||'Код не выполнился. Попробуйте ещё раз.','lost')}cb(d)})};
 const forward=(txt,add)=>{
  const last=n+1===all,win=miss===0?30:miss<3?20:10;$('g-end').hidden=false;
  if(!last){say(txt,'won');sound('ok');$('g-end').innerHTML='<button class="main" id="g-up">Следующий шаг</button>';$('g-up').onclick=()=>{mission(i,n+1,miss,add);scrollTo({top:0,behavior:'instant'})}}
  else{const old=S.ms[M.id]||0;S.ms[M.id]=Math.max(old,win);save();say(`${txt} Миссия выполнена: ${win} очков из 30${miss?`, неудачных попыток: ${miss}`:', без единой ошибки'}.`,'won');sound('level');
   const next=MISSIONS[i+1];$('g-end').innerHTML=`<a class="btn main" href="#${next?'mission-'+next.id:'challenges'}">${next?'Следующая миссия: '+next.t:'К списку игр'}</a><button id="g-again">Пройти заново</button>`;$('g-again').onclick=()=>mission(i);
   $('g-end').insertAdjacentHTML('afterend',`<details><summary style="cursor:pointer;min-height:44px;padding:10px 0">Показать программу, которую вы собрали</summary><pre>${esc(add.join('\n\n'))}</pre></details>`)}
  $('g-end').scrollIntoView({block:'nearest'})};
 need=st.pre()+'\n'+(st.post||'');prepare();
 st.view($('ms-view'),null);
 document.querySelectorAll('.pickline button').forEach(b=>b.onclick=()=>{const o=st.opts[+b.dataset.k],line=[st.fix,o[1]+(st.tail||'')].filter(Boolean).join('\n'),prev=M.solo?[]:code;
  exec([st.pre(),...prev,line,st.post].join('\n'),d=>{st.view($('ms-view'),d);if(o[2]){document.querySelectorAll('.pickline button').forEach(x=>x.disabled=true);b.className='yes';forward('Верно! '+o[3],[...code,line])}else{miss++;b.disabled=true;b.className='bad';say('Не то. '+o[3]+' Попробуйте другую строку.','lost');sound('no')}})});
}
// Полные уроки. Адрес части: #набор-часть, например #kweb-xss. Список всех: #all.
const SETS={},ORDER=Object.keys(KURS);
for(const[k,T]of Object.entries(KURS))SETS[k]={...T,code:Object.fromEntries(T.parts.map(p=>[p.id,p])),out:K_OUT[k]};
let cur1='knet';
// Часть засчитана, когда верны оба вопроса и решено задание (если оно есть)
const fOk=(p,i)=>S.quiz[cur1+'-'+p.id+i]===p.quiz[i][2],fDone=p=>p.quiz.every((_,i)=>fOk(p,i))&&(!(SETS[cur1].code[p.id]||{}).task||!!S.task[cur1+'-'+p.id]);
const doneOf=k=>{const was=cur1;cur1=k;const n=SETS[k].parts.filter(p=>fDone(p)).length;cur1=was;return n};
function fullBar(){
 const T=SETS[cur1],n=T.parts.filter(fDone).length;
 if($('f-n')){$('f-n').textContent=`${n} из ${T.parts.length}`;$('f-bar').style.width=n/T.parts.length*100+'%'}
 T.parts.forEach(p=>{const d=fDone(p),a=$('ft-'+p.id),b=$('fs-'+p.id);if(a)a.textContent=d?'Пройдена':'';if(b)b.textContent=d?'Часть пройдена':''});
}
const fEnd=()=>'Что проверить у себя';
function allFull(){
 $('fullp').innerHTML=`<header class="band blue fh"><h1>Полные уроки по всем темам</h1><p>Восемь больших уроков от сетей до управления рисками. В каждой теме теория простыми словами, код с настоящим результатом, типичные ошибки, вопросы и задание с проверкой. Идите по порядку или начните с нужного.</p></header>
<section class="band"><ol class="allf">${ORDER.map(k=>{const T=SETS[k],n=doneOf(k);return `<li><a href="#${k}"><h2>${T.name.replace(/^Полный урок: (.)/,(_,c)=>c.toUpperCase())}</h2><p>${T.h}</p><small>${T.parts.length} тем, пройдено ${n}</small><div class="hp"><i style="width:${n/T.parts.length*100}%"></i></div></a></li>`}).join('')}</ol></section>`;
}
// Без номера части — обложка с содержанием, с номером — одна часть
function full(set,id){
 cur1=set;const T=SETS[set],P=T.parts,i=P.findIndex(p=>p.id===id),p=P[i],box=$('fullp');
 need='import sqlite3\nimport cryptography';
 if(id==='end'){box.innerHTML=`<header class="band blue fh fs"><p><a href="#${set}">${T.name}</a></p><h1>${fEnd(set)}</h1></header><section class="band"><div class="text">${T.end}</div></section>`;return}
 if(!p){
  const go=P.find(x=>!fDone(x))||P[0],began=P.some(fDone);
  box.innerHTML=`<header class="band blue fh"><p><a href="#all">Все полные уроки</a></p><h1>${T.h}</h1><p>${T.p}</p>
<div class="fprog"><span>Пройдено частей: <b id="f-n"></b></span><div class="hp"><i id="f-bar"></i></div></div><div class="row"><a class="btn main" href="#${set}-${go.id}">${began?'Продолжить':'Начать'}: ${go.t}</a></div></header>
<section class="band"><nav class="ftoc" aria-label="Содержание урока"><h2>Содержание</h2><ol>${P.map((x,k)=>`<li><a href="#${set}-${x.id}"><b>${k+1}</b><span>${x.t}</span><em id="ft-${x.id}"></em></a></li>`).join('')}<li><a href="#${set}-end"><b>+</b><span>${fEnd(set)}</span></a></li></ol></nav></section>`;
  fullBar();prepare();return;
 }
 const c=T.code[p.id],k=set+'-'+p.id,nxt=P[i+1],q=c?2:1;
 box.innerHTML=`<header class="band blue fh fs"><p><a href="#${set}">${T.name}</a> · Часть ${i+1} из ${P.length}</p><h1>${p.t}</h1><div class="tabs" id="ftabs" role="group" aria-label="Разделы части"></div></header>
<section class="band fpart"><div class="text" data-t="0">${p.a}${c||!p.b?'':p.b}</div>
${c?`<div data-t="1"><div class="wide">${editor('fc-'+p.id,S.code[k+'-ex']||c.code,'Запустить')}<small><span id="pyst" role="status"></span></small><div id="fr-${p.id}"><p class="flab">Что получается:</p><pre class="out fres"><div class="tx">${esc(T.out[p.id])}</div></pre></div></div><div class="text"><h2>Разбираем результат</h2>${p.b||''}</div></div>`:''}
<div data-t="${q}"><div class="text"><h2>Типичные ошибки</h2><ul>${p.err.map(x=>`<li>${x}</li>`).join('')}</ul></div>
${c&&c.task?`<div class="wide ftask"><h3>Задание</h3><p>${c.task.q}</p>${editor('fk-'+p.id,S.code[k+'-task']||c.task.start,'Проверить')}<details><summary>Показать решение</summary><pre>${esc(c.task.sol)}</pre></details></div>`:''}
<div class="wide fq"><h3>Проверьте себя</h3><div>${p.quiz.map((z,j)=>`<fieldset data-j="${j}"><legend>${z[0]}</legend>${[0,1,2].map(v=>(v+i+j*2)%3).map(v=>`<label class="check"><input type="radio" name="fq-${p.id}-${j}" value="${v}"${S.quiz[k+j]===v?' checked':''}><span>${z[1][v]}</span></label>`).join('')}<p class="why" aria-live="polite"></p></fieldset>`).join('')}</div>
<p class="fend"><b id="fs-${p.id}"></b> Подробнее в курсе: ${p.les.map(x=>`<a href="#lesson-${x}">${LESSONS.find(l=>l.id===x).t}</a>`).join(', ')}</p></div></div>
<div class="wide" id="fnav"><div class="nav2 tb1"></div><div class="nav2 tb2"><a class="btn" href="#${set}">К содержанию</a><a class="btn main" href="#${set}-${nxt?nxt.id:'end'}">Дальше: ${nxt?nxt.t:fEnd(set)}</a></div></div></section>`;
 tabs($('ftabs'),$('fnav'),c?['Теория','Код','Проверка']:['Теория','Проверка'],()=>box.querySelectorAll('[data-t]'));
 if(c){wire('fc-'+p.id,k+'-ex',c.code,'','Запустить');$(`fc-${p.id}-run`).addEventListener('click',()=>$('fr-'+p.id).hidden=true);
  if(c.task)wire('fk-'+p.id,k+'-task',c.task.start,c.task.check,'Проверить',x=>{if(x==='ok'){S.task[k]=1;save();fullBar()}})}
 const qb=box.querySelector('.fq'),mark=()=>qb.querySelectorAll('fieldset').forEach((f,j)=>{const v=S.quiz[k+j],z=p.quiz[j];f.querySelectorAll('label').forEach(x=>{const m=+x.firstChild.value;x.className='check'+(m===v?(m===z[2]?' right':' wrong'):'')});f.querySelector('.why').textContent=v==null?'':v===z[2]?'Верно. '+z[3]:'Неверно. Подумайте ещё и выберите другой вариант.'});mark();
 qb.onchange=e=>{const j=+e.target.closest('fieldset').dataset.j,v=+e.target.value;S.quiz[k+j]=v;save();mark();fullBar();sound(v===p.quiz[j][2]?'ok':'no')};
 fullBar();prepare();
}
function progress(){
 const N=LESSONS.length,d=LESSONS.filter(l=>S.done[l.id]).length,first=LESSONS.find(l=>!S.done[l.id]);
 $('nd').textContent=`${d} из ${N}`;$('nt').textContent=`${LESSONS.filter(l=>S.task[l.id]).length} из ${N}`;
 $('nq').textContent=`${LESSONS.reduce((s,l)=>s+l.quiz.filter((_,i)=>right(l,i)).length,0)} из ${LESSONS.reduce((s,l)=>s+l.quiz.length,0)}`;
 const cur=LESSONS.find(l=>l.id===S.last&&!S.done[l.id])||first||LESSONS[0],began=d||S.last;
 $('go').href=$('cont').href='#lesson-'+cur.id;$('go').textContent=!first?'Курс пройден, повторить':began?`Продолжить: урок ${LESSONS.indexOf(cur)+1}`:'Начать первый урок';$('cont').textContent=began?'Продолжить':'Начать';
 const was=[...document.querySelectorAll('.lvl')].map(d=>d.open);
 $('mods').innerHTML=LEVELS.map((v,z)=>{const L=LESSONS.filter(l=>MODULES[l.m].level===z+1);return `<details class="lvl" id="level-${z+1}"${was[z]?' open':''}><summary class="lev"><span class="num">${v[0]}</span><small>${L.length} уроков, пройдено ${L.filter(l=>S.done[l.id]).length}</small><p>${v[1]}</p></summary>${MODULES.map((m,k)=>m.level!==z+1?'':`<div class="mod"><h3>${m.name}<small>${(a=>`пройдено ${a.filter(l=>S.done[l.id]).length} из ${a.length}`)(LESSONS.filter(l=>l.m===k))}${m.full?` · <a href="#${m.full}">полный урок</a>`:''}</small></h3><ol>${LESSONS.map((l,i)=>l.m!==k?'':`<li><a href="#lesson-${l.id}"><b>${i+1}</b><span><b>${l.t}</b>${l.goal}</span><em>${S.done[l.id]?'Пройден':S.task[l.id]?'Задание решено':''}</em></a></li>`).join('')}</ol></div>`).join('')}</details>`}).join('');
}
let rN=15;
const more=(id,left,f)=>{const b=$(id);b.hidden=left<=0;b.textContent=`Показать ещё (осталось ${left})`;b.onclick=f};
const find=()=>{const q=$('rs').value.trim().toLowerCase(),W=q.split(/\s+/).map(w=>/^[а-яё]{5,}$/.test(w)?w.slice(0,Math.max(4,w.length-3)):w),N=rN;let n=0,o='';
 // Сначала ищем в самих записях, а если пусто — ещё и в названиях уроков
 for(const ttl of[0,1])if(!n)for(const l of LESSONS){if(!REF[l.id])continue;let h='';for(const[g,a]of REF[l.id])for(const r of a)if(r[0]!=='!'&&W.every(w=>(r[0]+' '+r[1]+' '+g+(ttl?' '+l.t:'')).toLowerCase().includes(w))&&n++<N)h+=item(r);if(h)o+=`<h3><a href="#lesson-${l.id}">${l.t}</a></h3>`+h}
 $('rl').innerHTML=(q?`<p>Найдено: ${n}${n>N?`, показаны первые ${N}`:''}</p>`:`<p>Всего записей: ${n}. Показаны первые ${N}, остальные найдёт поиск.</p>`)+(o||'<p>Ничего не нашлось. Попробуйте одно короткое слово.</p>');more('rmore',n-N,()=>{rN+=30;find()})};
$('rs').oninput=()=>{rN=15;find()};find();
function route(){
 if(busy)busy('');
 const h=location.hash.slice(1),n=LESSONS.findIndex(l=>'lesson-'+l.id===h),bk=bookIs(h),fu=h==='all'?h:Object.hasOwn(SETS,h.split('-')[0])?h.split('-')[0]:'',rf=h==='ref',vd=h==='video',cl=h==='challenges',ci=CHALLENGES.findIndex(c=>'challenge-'+c.id===h),gi=GAMES.findIndex(g=>'game-'+g.id===h),mi=MISSIONS.findIndex(m=>'mission-'+m.id===h),ai=ATTACKS.findIndex(a=>'attack-'+a.id===h),al=h==='attacks',sh=/^shell(-|$)/.test(h),bl=h==='boxes',bo=/^box-/.test(h),home=n<0&&!sh&&!bl&&!bo&&!al&&ai<0&&!bk&&!fu&&!rf&&!vd&&!cl&&ci<0&&gi<0&&mi<0;
 $('home').hidden=!home;$('bx-all').hidden=!bl;$('bx-one').hidden=!bo;if(bl)BX.board();if(bo)BX.open(h.slice(4));$('lesson').hidden=$('practice').hidden=n<0;$('fullp').hidden=!fu&&!bk;$('fullp').innerHTML='';$('refall').hidden=!rf;$('videos').hidden=!vd;$('chall').hidden=!cl;$('atks').hidden=!al;$('atk-one').hidden=ai<0;ATK.stop();if(al)ATK.list();if(ai>=0)ATK.open(ai);$('ch-one').hidden=ci<0&&gi<0&&mi<0;if(endGame){endGame();endGame=null}
 // Редактор и строка состояния Python должны быть на странице в одном экземпляре
 $('ch-one').innerHTML='';if(n<0)$('practice').innerHTML='';
 const demo=sh?['d-shell']:n<0?[]:LESSONS[n].demo||[];if(demo.includes('d-shell'))SH.open(sh?h.slice(6):LESSONS[n].id,sh);for(const s of $('demos').children)s.hidden=!demo.includes(s.id);
 if(n>=0)lesson(n);if(bk)bookPage(h,$('fullp'));if(fu==='all')allFull();else if(fu)full(fu,h.slice(fu.length+1));if(cl)board();if(ci>=0)challenge(ci);if(gi>=0)game(gi);if(mi>=0)mission(mi);progress();
 dispatchEvent(new Event('course:view'));
 if(h==='program')$('program').scrollIntoView();else scrollTo({top:0,behavior:'instant'});
}
// На узком экране вкладки спрятаны под кнопкой «Меню»
const menu=o=>{$('mb').parentNode.classList.toggle('open',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'Закрыть':'Меню'};
$('mb').onclick=()=>menu($('mb').getAttribute('aria-expanded')!=='true');
$('mb').parentNode.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('mb').getAttribute('aria-expanded')==='true'){menu(false);$('mb').focus()}});
addEventListener('hashchange',()=>{menu(false);route()});route();
}
