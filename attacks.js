// Учебные атаки. Цели вымышлены и целиком описаны в этом файле, сеть не используется
const ATTACKS=(()=>{
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(x,f,m)=>{const b=E('button',m?'main':'',x);b.onclick=f;return b};
const field=(l,v,f)=>{const a=E('label','f',l),i=E('input');i.type='text';i.autocomplete='off';i.spellcheck=false;i.autocapitalize='off';i.value=v;i.oninput=f||null;a.append(i);return[a,i]};
const chips=(a,f)=>{const d=E('div','chips');a.forEach(([t,v])=>d.append(btn(t,()=>f(v))));return d};
const line=(x,c)=>E('p',c||'',x);
// Маленький разборщик условия WHERE: показывает, что именно «поняла» база
const USERS=[{name:'admin',pass:'Gk7!vr2-Lm'},{name:'anna',pass:'kot-na-okne'}];
function where(src){const T=[];let i=0;while(i<src.length){const c=src[i];if(/\s/.test(c)){i++;continue}if(src.startsWith('--',i))break;
  if(c==="'"){let j=i+1,s='';for(;;){if(j>=src.length)throw 0;if(src[j]==="'"){if(src[j+1]==="'"){s+="'";j+=2;continue}break}s+=src[j++]}T.push({s});i=j+1;continue}
  const m=/^(\w+|[=()])/.exec(src.slice(i));if(!m)throw 0;T.push({w:m[1]});i+=m[1].length}
 let p=0;const kw=k=>T[p]&&T[p].w&&T[p].w.toUpperCase()===k&&++p;
 const val=()=>{const t=T[p++];if(!t)throw 0;if('s'in t)return()=>t.s;if(/^\d+$/.test(t.w))return()=>t.w;if(t.w==='name'||t.w==='pass')return r=>r[t.w];throw 0};
 const cmp=()=>{if(kw('(')){const e=or();if(!kw(')'))throw 0;return e}const a=val();if(!kw('='))return r=>/^[1-9]/.test(a(r));const b=val();return r=>a(r)===b(r)};
 const and=()=>{let a=cmp();while(kw('AND')){const x=a,y=cmp();a=r=>x(r)&&y(r)}return a},or=()=>{let a=and();while(kw('OR')){const x=a,y=and();a=r=>x(r)||y(r)}return a};
 const e=or();if(p<T.length)throw 0;return e}
return[
{id:'scan',t:'Офисная сеть',hole:'Забытая камера',les:'net-ports',tool:'сканер портов',goal:'Обойдите машины в сети и найдите ту, куда забыли поставить замок.',
 why:'На камере открыт старый вход Telnet, а пароль остался заводским: admin / admin. Такие списки известны всем.',fix:'Вход Telnet закрыт, пароль камеры сменён, а сама она живёт в отдельной сети.',safe:'Стучаться больше некуда: лишний порт закрыт.',
 run({T,C,log,win,block,fixed,later}){const H=[['Сайт','10.0.0.2',['443 сайт']],['Принтер','10.0.0.9',['631 печать']],['Камера','10.0.0.66',fixed?['443 сайт']:['443 сайт','23 Telnet']],['Бухгалтерия','10.0.0.12',[]]],got={},row=E('div','row');
  const D=E('div','tiles');H.forEach(h=>{const x=E('div','tile');x.append(E('b','',h[0]),E('span','',h[1]),h.o=E('em','','не проверено'));h.x=x;D.append(x)});T.append(D);
  C.append(line('Кого проверить?'),chips(H.map((h,i)=>[h[0],i]),i=>{const h=H[i];log('scan '+h[1]);later(()=>{h.o.textContent=h[2].length?'Открыто: '+h[2].join(', '):'Всё закрыто';log(h[2].length?h[2].map(p=>'  открыт порт '+p).join('\n'):'  открытых портов нет');
   if(i===2&&!got.a){got.a=1;h.x.classList.add(fixed?'ok':'bad');if(fixed)block();else{row.append(btn('Войти на камеру: admin / admin',()=>{log('telnet 10.0.0.66\n  login: admin\n  password: admin\n  добро пожаловать, admin');win()},1));log('  Telnet? Попробуем заводской пароль.')}}},500)}),row)}},
{id:'brute',t:'Почта Анны',hole:'Слабый пароль',les:'passwords',tool:'подбор по словарю',goal:'Анна родилась в девяностых и любит простые пароли. Выберите словарь, который откроет её почту.',
 why:'Пароль anna1998 состоит из имени и года. Программа не гадает, а быстро проверяет готовый список.',fix:'После пяти ошибок вход закрывается на 15 минут, а Анна поставила длинный случайный пароль и второй фактор.',safe:'Пять попыток, и дверь закрылась. С такой скоростью перебор займёт годы.',
 run({T,C,log,win,block,fixed,later}){const names=['ivan','oleg','kate','maria','anna','dasha'],L={top:['123456','password','qwerty','111111','iloveyou','admin','000000','abc123','dragon','monkey'],name:names.flatMap(n=>Array.from({length:31},(_,i)=>n+(1980+i))),pin:Array.from({length:10000},(_,i)=>String(i).padStart(4,'0'))},P='anna1998';
  const st=line('Пробуют войти: пока никто'),b=E('div','hp'),f=E('i');f.style.width='0%';b.append(f);T.append(line('Вход в почту: anna@post.lab'),b,st);let on=0;
  const go=k=>{if(on)return;on=1;const a=L[k];let i=0;log('brute anna@post.lab --words '+a.length);const step=()=>{for(let n=0;n<Math.ceil(a.length/45);n++){const w=a[i++];
    if(w===P&&!fixed){f.style.width='100%';st.textContent='Попытка '+i+': '+w+'. Вход выполнен!';log('НАЙДЕН ПАРОЛЬ: '+w+' (попытка '+i+')');on=0;return win()}
    if(fixed&&i===5){st.textContent='Вход закрыт на 15 минут';b.classList.add('o');f.style.width='100%';log('5 ошибок подряд. Сервер больше не отвечает.');on=0;return block()}
    if(i>=a.length){st.textContent='Словарь кончился, пароль не подошёл';log('Не найдено: '+a.length+' слов. Возьмите другой словарь.');on=0;return}}
   st.textContent='Попытка '+i+': '+a[i-1];f.style.width=i/a.length*100+'%';if(i%3===0)log('  '+a[i-1]+' нет');later(step,55)};step()};
  C.append(line('Какой словарь взять?'),chips([['Самые частые пароли','top'],['Имена с годами','name'],['Все коды из 4 цифр','pin']],go))}},
{id:'sqli',t:'Вход в интернет-магазин',hole:'SQL-инъекция',les:'sqli',tool:'поле ввода',goal:'Войдите в магазин, не зная пароля. Смотрите, как ваш текст попадает в команду для базы.',
 why:'Программа склеила команду с вашим текстом. Кавычка закрыла строку раньше времени, и остаток база прочитала как приказ.',fix:'Теперь текст передаётся отдельно от команды, через параметры.',safe:'База искала человека с таким странным именем и никого не нашла.',
 run({T,C,log,win,block,fixed}){const q=E('pre'),o=line('Вы не вошли','say'),[a,n]=field('Имя','anna',()=>d()),[b,p]=field('Пароль','123',()=>d());
  const d=()=>{q.textContent=fixed?"SELECT * FROM users\nWHERE name = ? AND pass = ?\n\nпараметры: ["+n.value+'] ['+p.value+']':"SELECT * FROM users\nWHERE name = '"+n.value+"' AND pass = '"+p.value+"'"};d();
  const go=()=>{let r=null,er=0;if(fixed)r=USERS.find(u=>u.name===n.value&&u.pass===p.value);else try{const f=where("name = '"+n.value+"' AND pass = '"+p.value+"'");r=USERS.find(f)}catch{er=1}
   const own=r&&r.name===n.value&&r.pass===p.value;o.className='say'+(r?' x':'');o.textContent=er?'Ошибка базы: команда сломана':r?'Здравствуйте, '+r.name+'!':'Неверное имя или пароль';log('login '+n.value+' / '+p.value+'\n  '+o.textContent);if(er)log('  Интересно: сайт споткнулся о кавычку. Значит, она попадает в команду.');if(r&&!own)win();else if(fixed&&/'/.test(n.value+p.value))block()};
  T.append(line('shop.lab, вход'),a,b,o,E('small','','Команда, которую получит база:'),q);
  C.append(line('Что ввести в имя?'),chips([['anna','anna'],["одна кавычка: '","'"],["' OR '1'='1' --","' OR '1'='1' --"],["admin' --","admin' --"]],v=>{n.value=v;d()}),btn('Войти',go,1),line('Можно менять текст в полях самому.'))}},
{id:'xss',t:'Гостевая книга',hole:'Чужой скрипт на странице',les:'xss',tool:'отзыв с начинкой',goal:'Оставьте отзыв, который выполнит ваш код в браузере Анны и украдёт её номерок входа.',
 why:'Сайт вставил отзыв прямо в страницу. Браузер Анны принял его за часть сайта и выполнил.',fix:'Знаки < и > в отзывах теперь обезвреживаются, а номерок входа скрыт от скриптов.',safe:'Анна увидела просто странный текст. Код не выполнился.',
 run({T,C,log,win,block,fixed}){const list=E('div','pad'),v=line('Браузер Анны: всё спокойно','say');list.style.padding=0;list.append(line('Олег: отличный магазин!','say'));T.append(line('shop.lab, отзывы'),list,v);const[a,i]=field('Ваш отзыв','Спасибо, всё пришло!');
  const go=()=>{const t=i.value,D=new DOMParser().parseFromString(t,'text/html'),bad=!!D.querySelector('script')||[...D.querySelectorAll('*')].some(e=>[...e.attributes].some(x=>/^on/i.test(x.name)||/^\s*javascript:/i.test(x.value)));
   log('post '+t);const m=line('Вы: '+(fixed?t:D.body.textContent||'(пусто на вид)'),'say');while(list.children.length>3)list.children[1].remove();list.append(m);
   if(bad&&!fixed){v.className='say x';v.textContent='Браузер Анны выполнил ваш код и отправил вам: session=7f3a-anna';log('ПОЛУЧЕНО: session=7f3a-anna');win()}else if(bad){v.textContent='Браузер Анны: показан обычный текст';log('  код не выполнился');block()}else log(D.body.children.length?'  оформление сработало! Значит, сайт вставляет ваш код как есть':'  обычный отзыв, ничего не случилось')};
  C.append(line('Чем начинить отзыв?'),chips([['Обычный текст','Спасибо, всё пришло!'],['Жирный шрифт','<b>СПАСИБО</b>'],['Скрипт','<script>send(cookie)</script>'],['Картинка с ловушкой','<img src=x onerror="send(cookie)">']],x=>i.value=x),a,btn('Отправить отзыв',go,1))}},
{id:'sniff',t:'Wi-Fi в кафе',hole:'Открытая связь',les:'tls',tool:'перехват',goal:'Включите прослушку и найдите сообщение, в котором Анна отправила пароль.',
 why:'Сайт работал по HTTP. Всё, что отправила Анна, летело по воздуху открытым текстом.',fix:'Сайт перешёл на HTTPS: теперь всё шифруется прямо в браузере Анны.',safe:'Сообщение поймано, но внутри шум. Без ключа его не прочитать.',
 run({T,C,log,win,block,fixed,later}){const M=[['Олег → погода','GET /weather?city=Almaty'],['Кафе → всем','Наша сеть: Free_Cafe'],['Анна → shop.lab','GET /cart'],['Анна → shop.lab','POST /login  name=anna&pass=kot-na-okne'],['Дима → музыка','GET /song/77'],['Анна → shop.lab','GET /logout']];
  const L=E('div','pk'),o=line('Эфир пуст: прослушка выключена','say');T.append(o,L);const hex=()=>Array.from({length:14},()=>Math.floor(Math.random()*256).toString(16).padStart(2,'0')).join(' ');let on=0;
  C.append(line('Поймайте сообщения, потом нажимайте на них, чтобы заглянуть внутрь.'),btn('Слушать эфир',()=>{if(on)return;on=1;log('sniff wlan0');o.textContent='Идёт прослушка…';M.forEach((m,i)=>later(()=>{L.append(btn((i+1)+'. '+m[0],()=>{const enc=fixed&&/^Анна/.test(m[0]);const x=enc?hex():m[1];o.textContent='Внутри: '+x;log('open '+(i+1)+'\n  '+x);if(i===3)fixed?block():win();else if(!enc)log('  пароля здесь нет')}));log('  поймано: '+m[0])},350*(i+1)))},1))}},
{id:'idor',t:'Личный кабинет магазина',hole:'Чужие заказы',les:'authz',tool:'адресная строка',goal:'Вы вошли как обычный покупатель. Ваш заказ 1041. Посмотрите чужой.',
 why:'Сайт проверил, что вы вошли, но не проверил, чей это заказ. Хватило поменять цифру.',fix:'Сервер теперь сравнивает владельца заказа с тем, кто его просит.',safe:'Номер подобран верно, но сервер ответил: это не ваше.',
 run({T,C,log,win,block,fixed}){const O={1039:'Олег: телескоп, ул. Лунная 4',1040:'Анна: корм для кота, ул. Садовая 8',1041:'Вы: клавиатура',1042:'Дима: гитара, пр. Мира 15'},A=E('div','addr'),i=E('input'),o=line(O[1041],'say');i.type='text';i.inputMode='numeric';i.value='1041';i.setAttribute('aria-label','Номер заказа');A.append(E('span','','shop.lab/order?id='),i);T.append(A,o);
  const go=()=>{const k=i.value.trim(),x=O[k];log('GET /order?id='+k);const mine=k==='1041',no=fixed&&x&&!mine;o.className='say'+(x&&!mine&&!fixed?' x':'');o.textContent=no?'403: это не ваш заказ':x||'404: такого заказа нет';log('  '+o.textContent);if(x&&!mine)no?block():win()};
  const s=d=>{i.value=(parseInt(i.value)||1041)+d};C.append(line('Поменяйте номер в адресе справа или кнопками.'),chips([['Номер меньше',-1],['Номер больше',1]],s),btn('Открыть страницу',go,1));i.onkeydown=e=>{if(e.key==='Enter')go()}}},
{id:'path',t:'Файловый сервер',hole:'Выход из папки',les:'files',tool:'имя файла',goal:'Сервер отдаёт картинки из одной папки. Выберитесь наружу и прочитайте секретные заметки.',
 why:'Две точки значат «папкой выше». Сервер приклеил ваш текст к пути и послушно вышел за дверь.',fix:'Сервер сначала вычисляет полный путь, а потом проверяет, что он внутри папки с картинками.',safe:'Путь ведёт наружу, и сервер отказал.',
 run({T,C,log,win,block,fixed}){const F={'/srv/pics/cat.jpg':'(картинка: кот на окне)','/srv/pics/dog.jpg':'(картинка: пёс)','/srv/notes.txt':'Секрет: код от сейфа 4-8-15','/etc/passwd':'root:x:0:0\nanna:x:1000:1000'},q=E('pre'),o=line('Файл не выбран','say');
  const res=v=>{const P=v.startsWith('/')?[]:['srv','pics'];v.split('/').forEach(x=>{if(x==='..')P.pop();else if(x&&x!=='.')P.push(x)});return'/'+P.join('/')};
  const[a,i]=field('Имя файла','cat.jpg',()=>d()),d=()=>q.textContent='/srv/pics/ + '+i.value+'\n= '+res(i.value);d();
  const go=()=>{const r=res(i.value),out=!r.startsWith('/srv/pics/');log('get '+i.value);if(out&&fixed){o.className='say';o.textContent='Отказ: файл вне папки';log('  отказ');return block()}const x=F[r];o.className='say'+(x&&out?' x':'');o.textContent=x||'Нет такого файла';log('  '+o.textContent);if(x&&out)win()};
  T.append(line('files.lab, картинки'),a,E('small','','Куда на самом деле пойдёт сервер:'),q,o);C.append(line('Какое имя попросить?'),chips([['cat.jpg','cat.jpg'],['../','../'],['../notes.txt','../notes.txt'],['../../etc/passwd','../../etc/passwd']],v=>{i.value=v;d()}),btn('Скачать',go,1))}},
{id:'ddos',t:'Сайт билетов',hole:'Нет защиты от наплыва',les:'net-firewall',tool:'модель толпы',goal:'Посмотрите на модели, сколько лишних запросов нужно, чтобы сайт перестал отвечать людям.',
 why:'Сервер отвечает всем по очереди и не отличает людей от роботов. Очередь забили роботы, а люди не дождались.',fix:'Перед сервером поставили фильтр: он ограничивает частые запросы и отсеивает роботов.',safe:'Фильтр отбросил почти всех роботов. Покупатели даже не заметили.',
 run({T,C,log,win,block,fixed}){const b=E('div','hp'),f=E('i'),o=line('Сайт работает, покупатели довольны','say'),x=line('Нагрузка: 10 %');f.style.width='10%';b.append(f);T.append(line('tickets.lab'),x,b,o);
  const l=E('label','f','Роботов: '),v=E('b','','1000'),r=E('input');r.type='range';r.min=0;r.max=50000;r.step=1000;r.value=1000;l.append(v,r);r.oninput=()=>v.textContent=(+r.value).toLocaleString('ru-RU');
  C.append(line('Каждый робот шлёт один запрос в секунду. Сервер успевает 20 000.'),l,btn('Пустить толпу',()=>{const n=+r.value,real=2000+(fixed?n*.03:n),p=Math.round(real/200);f.style.width=Math.min(100,p)+'%';b.classList.toggle('o',p>100);x.textContent='Нагрузка: '+p+' %';log('flood '+n+' роботов\n  нагрузка '+p+' %');if(p>100){const s=Math.round(1e4/p);o.className='say x';o.textContent='Сайт захлебнулся: дождались ответа только '+s+' из 100 покупателей';win()}else{o.className='say';o.textContent=p>70?'Сайт работает медленно, но держится':'Сайт работает, покупатели довольны';if(fixed&&n>=18000)block()}},1))}}];
})();
const ATK=(()=>{
const $=i=>document.getElementById(i),KEY='cyber-attacks';let S={},T=[];try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const put=(id,v)=>{if((S[id]||0)<v){S[id]=v;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}},snd=k=>dispatchEvent(new CustomEvent('course:sound',{detail:k})),stop=()=>{T.forEach(clearTimeout);T=[]};
const n=v=>ATTACKS.filter(a=>(S[a.id]||0)>=v).length;$('acnt').textContent=ATTACKS.length;
const list=()=>{$('a-sum').textContent=`Взломано: ${n(1)} из ${ATTACKS.length}. Защищено: ${n(2)} из ${ATTACKS.length}.`;$('a-list').innerHTML=ATTACKS.map((a,i)=>`<li><a href="#attack-${a.id}"><b>${i+1}</b><span><b>${a.t}</b></span><span>${a.hole}</span><em class="${['','h','f'][S[a.id]||0]}">${['Не тронута','Взломана','Защищена'][S[a.id]||0]}</em></a></li>`).join('')};
function open(i,fixed=false){stop();const a=ATTACKS[i],next=ATTACKS[i+1],les=LESSONS.find(l=>l.id===a.les);let done=false;
 $('atk-one').innerHTML=`<div class="wide gm"><p><a href="#attacks">Все цели</a></p><h1>${a.t}</h1><p class="chq">${fixed?'Дыра закрыта. '+a.fix+' Повторите ту же атаку и посмотрите, что изменилось.':a.goal}</p><div class="atk"><div class="win"><header>gh0st@lab: ${a.tool}</header><div class="pad" id="a-c"></div><pre id="a-log" role="log" tabindex="0" aria-label="Журнал атаки"></pre></div><div class="win"><header>Цель: ${a.t}</header><div class="pad" id="a-t"></div></div></div><div id="a-res" role="status"></div></div><div class="wide nav2"><a class="btn" href="#attacks">К списку целей</a><a class="btn" href="#lesson-${les.id}">Урок по теме: ${les.t}</a></div>`;
 const L=$('a-log'),log=t=>{L.textContent+=(L.textContent?'\n':'')+t;L.scrollTop=1e6};log('цель: '+a.t+(fixed?' (защищена)':''));
 const show=(c,h,t,b)=>{if(done)return;done=true;const R=$('a-res');R.className=c;R.innerHTML=`<h2>${h}</h2><p></p><div class="row"></div>`;R.children[1].textContent=t;R.lastChild.append(b);R.scrollIntoView({block:'nearest'})};
 const go=(t,f)=>{const b=document.createElement('button');b.className='main';b.textContent=t;b.onclick=f;return b};
 a.run({T:$('a-t'),C:$('a-c'),log,fixed,later:(f,ms)=>T.push(setTimeout(f,ms)),
  win(){if(!done)snd('ok');put(a.id,1);show('pwn','Взломано',a.why,go('Закрыть дыру и ударить снова',()=>{snd('run');open(i,true);scrollTo({top:0,behavior:'instant'})}))},
  block(){if(!done)snd('level');put(a.id,2);show('','Атака отбита',a.safe,go(next?'Следующая цель: '+next.t:'К списку целей',()=>location.hash=next?'attack-'+next.id:'attacks'))}})}
return{list,open:i=>open(i),stop}})();
