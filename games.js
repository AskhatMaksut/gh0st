// Быстрые игры без кода. play(box, level, api) рисует игру и возвращает функцию остановки. box.dev нужен проверкам
const GAMES=(()=>{
const el=h=>{const t=document.createElement('div');t.innerHTML=h;return t.firstElementChild},shuffle=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const{r,p,c,N,B,W,R}=ART;
// 1. Фишинг: [от кого, адрес, текст, ссылка, обман?, почему]
const PH=[[
['Банк','info@mybank.example','Выписка за март готова.','mybank.example/docs',0,'Адрес и ссылка банка настоящие, никто не торопит.'],
['Банк','help@mybank-card.test','Карта закрыта! Введите пин-код за 10 минут.','mybank-card.test',1,'Чужой адрес, спешка и просьба назвать пин-код.'],
['Мама','mama@mail.example','Купи хлеба по дороге.','',0,'Обычная просьба без ссылок.'],
['Лотерея','win@prize.test','Вы выиграли машину! Оплатите доставку.','prize.test/pay',1,'Выигрыш, за который надо платить, — обман.'],
['Школа','info@school.example','Собрание в четверг в 18:00.','',0,'Ничего не просят и не пугают.'],
['Доставка','post@parcel-pay.test','Посылка застряла. Доплатите 99 рублей картой.','parcel-pay.test',1,'Маленькая доплата нужна, чтобы украсть номер карты.']],[
['Mybank','support@mybank.example.test','Обновите данные, чтобы не потерять доступ.','mybank.example.test/login',1,'Главное имя здесь example.test, а не mybank.example.'],
['Mybank','news@mybank.example','Новые отделения в вашем городе.','www.mybank.example/map',0,'Имя перед косой чертой: mybank.example. Всё верно.'],
['Директор','boss@gmaii.test','Я на встрече. Срочно купи подарочные карты и пришли коды.','',1,'Чужая почта, срочность и подарочные карты — любимый приём.'],
['Анна из отдела','anna@fort.example','Отчёт положила в нашу общую папку.','docs.fort.example/report',0,'Коллега, рабочий адрес, рабочая папка.'],
['Служба почты','admin@rnail.example','Ящик переполнен, войдите снова.','rnail.example/login',1,'Присмотритесь: rnail, а не mail. Буквы r и n похожи на m.'],
['Магазин','orders@shop.example','Ваш заказ 1001 отправлен.','shop.example/orders/1001',0,'Адрес и ссылка одного и того же магазина.']],[
['Служба безопасности','sec@fort.example','Мы никогда не просим пароль. Прочитайте памятку.','fort.example/memo',0,'Ничего не требуют, адрес свой.'],
['Fort IT','it@fort-example.test','Пройдите проверку: нажмите Win+R и вставьте строку с сайта.','fort-example.test',1,'Просят самому запустить команду. Так ставят вирусы.'],
['Mybank','info@mybank.example','Подозрительный вход. Проверьте.','mybank.example@evil.test',1,'Всё до знака @ — обманка. Настоящий сайт: evil.test.'],
['Поставщик','sales@parts.example','У нас сменился счёт. Платите по новому.','',1,'Письмо может прийти и со взломанной почты. Смену счёта проверяют звонком.'],
['Календарь','noreply@fort.example','Встреча перенесена на 15:00.','cal.fort.example/m/77',0,'Поддомен своей компании.'],
['Друг','oleg@mail.example','Ха-ха, это ты на видео?','video-you.test/play',1,'Даже от друга: его могли взломать. Спросите его лично.']]];
function phish(box,lv,api){
 const Q=shuffle(PH[lv-1]),SEC=[0,25,18,15][lv];let i=0,life=2,t0=0,raf=0,wait=true,noT=matchMedia('(prefers-reduced-motion:reduce)').matches;
 box.innerHTML=`<div class="letter" id="g-l"><p class="big">Письма уже несут. Готовы?</p></div><div class="row" id="g-pre"><button class="main" id="g-start">Начать</button><button id="g-calm" aria-pressed="${noT}">${noT?'Время не ограничено':'Играть без времени'}</button></div><div class="row" id="g-play" hidden><button id="g-ok">Настоящее</button><button class="main" id="g-bad">Обман</button></div><div class="row" id="g-n" hidden><button class="main" id="g-next">Дальше</button></div>`;
 const $=x=>box.querySelector('#'+x),hud=()=>api.hud(`Письмо <b>${Math.min(i+1,Q.length)}</b> из ${Q.length} · Можно ошибиться ещё: <b>${life}</b>`);hud();
 const tick=()=>{if(wait||noT)return;const k=1-(performance.now()-t0)/SEC/1000;$('g-l').querySelector('i').style.transform=`scaleX(${Math.max(0,k)})`;if(k<=0)return answer(null);raf=requestAnimationFrame(tick)};
 const next=()=>{if(i>=Q.length)return api.end(true,'Главные приметы: чужой адрес, спешка, просьба о деньгах или коде.');wait=false;const[a,b,t,l]=Q[i];const L=$('g-l');L.innerHTML='<i></i><p><b></b> <span></span></p><p class="big"></p><p></p>';if(noT)L.firstChild.hidden=true;const P=L.querySelectorAll('p');P[0].firstChild.textContent=a;P[0].lastChild.textContent='<'+b+'>';P[1].textContent=t;P[2].textContent=l?'Ссылка ведёт на: '+l:'Ссылок нет';$('g-play').hidden=false;$('g-n').hidden=true;t0=performance.now();api.say('');hud();tick()};
 const answer=v=>{if(wait)return;wait=true;cancelAnimationFrame(raf);const q=Q[i],ok=v===!!q[4];i++;$('g-play').hidden=true;if(!ok)life--;api.sound(ok?'done':'no');
  if(life<0)return api.end(false,'Ошибок слишком много. '+q[5]);api.say((ok?'Верно. ':v===null?'Время вышло. ':'Ошибка. ')+q[5]);$('g-n').hidden=false;$('g-next').textContent=i<Q.length?'Дальше':'Узнать итог';hud()};
 $('g-ok').onclick=()=>answer(false);$('g-bad').onclick=()=>answer(true);$('g-next').onclick=next;$('g-start').onclick=()=>{$('g-pre').hidden=true;next()};
 $('g-calm').onclick=()=>{noT=!noT;$('g-calm').setAttribute('aria-pressed',noT);$('g-calm').textContent=noT?'Время не ограничено':'Играть без времени'};
 box.dev={truth:()=>wait?null:!!Q[i][4]};return()=>{wait=true;cancelAnimationFrame(raf)}}
// 2. Найди дыры в комнате: рисованные предметы, [рисунок, название, пояснение, опасно?]
const desk=r(0,300,900,150,'#0c5f2c')+r(0,300,900,12,'#0a5226');
const pc=(x,txt,f)=>r(x,120,210,140,N,'rx="10"')+r(x+12,132,186,112,f,'rx="4"')+r(x+92,258,26,34,N)+r(x+55,288,100,14,N,'rx="5"')+txt;
const note=(x,y,t,k='#e6ff5c')=>r(x,y,96,74,k)+`<text x="${x+48}" y="${y+32}" text-anchor="middle" font-size="19" font-weight="700" fill="${N}">${t[0]}</text><text x="${x+48}" y="${y+56}" text-anchor="middle" font-size="19" font-weight="700" fill="${N}">${t[1]}</text>`;
const tx=(x,y,t,z=20,f=N)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${f}">${t}</text>`;
const plant=x=>r(x,240,54,60,R,'rx="5"')+c(x+27,214,34,'#17a34a')+c(x+8,232,20,B)+c(x+48,230,20,'#5fe38c');
const cup=(x,y=262)=>r(x,y,40,40,'#d8ffe1','rx="5"')+c(x+44,y+20,11,'none','stroke="#d8ffe1" stroke-width="6"');
const usb=(x,y=320)=>r(x,y,74,30,N,'rx="5"')+r(x+74,y+6,22,18,'#a6eebb')+tx(x+37,y+21,'USB',16,'#d8ffe1');
const phone=(x,y,t,f)=>r(x,y,74,120,N,'rx="10"')+r(x+7,y+12,60,92,f)+tx(x+37,y+66,t,16);
const door=(x,open)=>r(x,60,130,240,'#0a5226')+(open?r(x+10,70,110,230,N)+p(`M${x+10} 70l50 26v220l-50-16z`,'#8dffb0'):r(x+10,70,110,230,'#8dffb0')+c(x+104,190,8,N));
const paper=(x,y,t)=>r(x,y,110,70,'#d8ffe1','rx="3" transform="rotate(-4 '+x+' '+y+')"')+tx(x+55,y+30,t[0],17)+tx(x+55,y+52,t[1],17);
const SC=[
{t:'Офис',f:'#178a42',a:[
 [pc(330,tx(435,190,'База клиентов',21),'#7dffa8'),'Экран без присмотра','Компьютер открыт, а человека нет. Уходя, нажимайте Win + L.',1],
 [note(560,140,['Пароль:','kot123']),'Листок с паролем','Пароль на листке увидит любой гость. Его место в менеджере паролей.',1],
 [door(20,1),'Открытая дверь','В кабинет может войти кто угодно. Дверь с компьютерами закрывают.',1],
 [cup(250),'Чашка чая','Просто чай. Опасна только для клавиатуры.',0],[plant(810),'Цветок','Цветок никому не угрожает.',0]]},
{t:'Дом',f:'#1f9d4d',a:[
 [usb(110),'Найденная флешка','Незнакомую флешку не вставляют: на ней может быть вирус.',1],
 [r(600,226,150,76,N,'rx="10"')+`<path d="M620 226V150M730 226V150" stroke="${N}" stroke-width="9"/>`+tx(675,258,'Роутер',19,'#d8ffe1')+tx(675,286,'admin / admin',17,'#8dffb0'),'Роутер с заводским паролем','Пароль admin знают все. Смените его в первый день.',1],
 [phone(470,180,'1234','#7dffa8'),'Телефон с кодом 1234','Самый частый код в мире. Поставьте шесть случайных цифр и отпечаток.',1],
 [r(210,110,170,190,N,'rx="8"')+r(222,122,146,120,'#d8ffe1')+tx(295,168,'Обновить',21)+tx(295,196,'позже? 94 дня',18),'Отложенное обновление','Обновления закрывают известные дыры. 94 дня — это 94 дня открытых ворот.',1],
 [plant(20),'Цветок','Поливать надо, защищать не надо.',0],[cup(400,300),'Чашка','Обычная чашка.',0],[r(790,130,84,170,'#d8ffe1','rx="6"')+[0,1,2,3].map(i=>r(800+i*17,150,12,130,[R,B,W,N][i])).join(''),'Книги','Книги безопасны и полезны.',0]]},
{t:'Кафе',f:'#1f9d4d',a:[
 [r(330,30,250,64,N,'rx="8"')+tx(455,58,'Wi-Fi: Free_Cafe',21,'#d8ffe1')+tx(455,82,'без пароля',17,'#8dffb0'),'Открытый Wi-Fi','Такую сеть легко подделать. Для банка включите мобильный интернет.',1],
 [pc(300,tx(405,180,'mybank.example.test',16)+tx(405,206,'Введите пин-код',18),'#d8ffe1'),'Поддельный сайт банка','Главное имя здесь example.test. И банк не спрашивает пин-код.',1],
 [phone(590,174,'4821','#1f9d4d'),'Код на экране телефона','Код из SMS виден соседям. Скройте текст уведомлений на закрытом экране.',1],
 [r(700,300,120,78,N,'rx="8"')+r(700,318,120,16,'#5fe38c')+tx(760,364,'5555 1234',19,'#d8ffe1'),'Банковская карта на столе','Номер карты можно сфотографировать за секунду.',1],
 [paper(60,316,['Паспорт','копия']),'Копия паспорта','Документы без присмотра — подарок мошеннику.',1],
 [cup(210,300),'Кофе','Кофе как кофе.',0],[plant(20),'Цветок','Растение вне подозрений.',0],[r(760,60,110,130,'#d8ffe1','rx="6"')+tx(815,100,'Меню',23)+tx(815,130,'Чай, суп',17)+tx(815,154,'Пирог',17),'Меню','Просто меню.',0]]}];
function holes(box,lv,api){
 const S=SC[lv-1],need=S.a.filter(x=>x[3]).length;let got=0,miss=1,over=false;
 box.innerHTML=`<div class="scene"><svg viewBox="0 0 900 450" role="group" aria-label="${S.t}">${r(0,0,900,450,S.f)}${desk}${S.a.map((x,i)=>`<g data-i="${i}" role="button" tabindex="0" aria-label="${x[1]}">${x[0]}</g>`).join('')}</svg></div>`;
 const hud=()=>api.hud(`Найдено: <b>${got}</b> из ${need} · Можно ошибиться ещё: <b>${miss}</b>`);hud();
 const hit=g=>{if(over||!g||g.classList.contains('got'))return;const x=S.a[+g.dataset.i];g.classList.add('got');const b=g.getBBox();
  if(x[3]){got++;api.sound('done');api.say(x[1]+'. '+x[2]);g.insertAdjacentHTML('beforeend',`<rect x="${b.x-7}" y="${b.y-7}" width="${b.width+14}" height="${b.height+14}" rx="12" fill="none" stroke="${R}" stroke-width="7"/>`)}
  else{miss--;api.sound('no');api.say('Здесь всё в порядке. '+x[2]);g.style.opacity=.45}hud();
  if(got===need){over=true;api.end(true,x[1]+'. '+x[2]+' Все опасности найдены.')}else if(miss<0){over=true;api.end(false,'Слишком много ложных тревог. Ищите то, чем может воспользоваться чужой.')}};
 box.onclick=e=>hit(e.target.closest('[data-i]'));box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('[data-i]');if(g){e.preventDefault();hit(g)}}};
 box.dev={bad:S.a.map((x,i)=>x[3]?i:-1).filter(i=>i>=0),good:S.a.map((x,i)=>x[3]?-1:i).filter(i=>i>=0)};return()=>{box.onclick=box.onkeydown=null}}
// 3. Шифр Цезаря
const AL='АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',sh=(t,k)=>[...t].map(q=>AL.includes(q)?AL[(AL.indexOf(q)+k+64)%32]:q).join('');
const CZ=[['ВОРОТА НА ЗАПАДЕ ОТКРЫТЫ','ЗАВТРА ПРИДЁТ КОРОЛЬ','КЛЮЧ ПОД СТАРЫМ КАМНЕМ'].map(x=>x.replace(/Ё/g,'Е')),['НОЧЬЮ ЖДИТЕ ТРИ ЛОДКИ','СТРАЖА СПИТ НА БАШНЕ','ПАРОЛЬ СМЕНИЛИ УТРОМ'],['ШПИОН СРЕДИ ПОВАРОВ','МОСТ ПОДНИМУТ В ПОЛНОЧЬ','ЗОЛОТО УВЕЗЛИ НА СЕВЕР']];
function caesar(box,lv,api){
 const Q=shuffle(CZ[lv-1]).slice(0,lv===3?2:3);let i=0,k=0,key=0,tries=[0,99,6,3][lv],over=false,tx='';
 box.innerHTML=`<p class="cipher" id="g-t"></p><div class="row"><button id="g-l">Назад на букву</button><button id="g-r">Вперёд на букву</button><button class="main" id="g-go">Прочитал!</button></div>${lv===3?'<p id="g-tip"></p>':''}`;
 const $=x=>box.querySelector('#'+x),draw=()=>{$('g-t').textContent=sh(tx,k);api.hud(`Послание <b>${Math.min(i+1,Q.length)}</b> из ${Q.length} · Поворот: <b>${(k+32)%32}</b>${lv>1?` · Проверок осталось: <b>${tries}</b>`:''}`)};
 const load=()=>{key=lv===1?2+Math.floor(Math.random()*4):5+Math.floor(Math.random()*22);tx=sh(Q[i],-key);k=0;if(lv===3){const f=[...tx.replace(/ /g,'')].reduce((o,q)=>(o[q]=(o[q]||0)+1,o),{}),top=Object.entries(f).sort((a,b)=>b[1]-a[1]).slice(0,2).map(q=>q[0]);$('g-tip').textContent=`Подсказка разведки: чаще всего в шифре стоят ${top.join(' и ')}. В русском языке самая частая буква — О, затем Е и А.`}draw()};load();
 const go=d=>{if(over)return;k=(k+d+32)%32;api.sound('tick');draw()};$('g-l').onclick=()=>go(-1);$('g-r').onclick=()=>go(1);
 $('g-go').onclick=()=>{if(over)return;if(k===key){const s=Q[i];i++;if(i===Q.length){over=true;return api.end(true,`«${s}». Вариантов всего 32, поэтому такой шифр давно не защищает.`)}api.sound('ok');api.say(`Прочитано: «${s}». Следующее послание.`);load()}else{tries--;api.sound('no');if(lv>1&&tries<=0){over=true;return api.end(false,'Проверки закончились. Нажимайте «Прочитал!», только когда все слова понятны.')}api.say('Пока бессмыслица. Крутите дальше, пока не появятся слова.');draw()}};
 box.dev={left:()=>(key-k+32)%32};return()=>{}}
// 4. Стражник у ворот: правила и гости
const WL=[
 {r:['Пустить всех к сайту (порт 443).','Остальным отказать.'],q:[['Гость','443',1],['Гость','22',0],['Гость','3306',0],['Анна из офиса','443',1],['Гость','23',0]]},
 {r:['Адрес 203.0.113.9 — враг, не пускать никуда.','Офис (10.0.0.…) пускать к управлению, порт 22.','Всех пускать к сайту, порт 443.','Остальным отказать.'],q:[['203.0.113.9','443',0],['10.0.0.5','22',1],['8.8.4.4','22',0],['8.8.4.4','443',1],['10.0.0.7','3306',0],['203.0.113.9','22',0]]},
 {r:['Гостевой Wi-Fi (10.0.66.…) не пускать к управлению, порт 22.','Офис (10.0.…) пускать к управлению, порт 22.','Сервер сайта 10.0.1.2 пускать к базе, порт 5432.','Всех пускать к сайту, порт 443.','Остальным отказать.'],q:[['10.0.66.8','22',0],['10.0.5.8','22',1],['10.0.1.2','5432',1],['10.0.5.8','5432',0],['10.0.66.8','443',1],['198.51.100.4','5432',0],['198.51.100.4','443',1]]}];
const PN={443:'сайт',22:'управление',3306:'база данных',5432:'база данных',23:'старый Telnet'};
function wall(box,lv,api){
 const L=WL[lv-1],Q=shuffle(L.q);let i=0,life=1,over=false;
 box.innerHTML=`<ol class="rules">${L.r.map(x=>`<li>${x}</li>`).join('')}</ol><div class="letter" style="min-height:0"><p class="big" id="g-q"></p><p id="g-p"></p></div><div class="row"><button class="main" id="g-in">Пустить</button><button id="g-out">Отказать</button></div>`;
 const $=x=>box.querySelector('#'+x),draw=()=>{api.hud(`Гость <b>${Math.min(i+1,Q.length)}</b> из ${Q.length} · Можно ошибиться ещё: <b>${life}</b>`);if(i<Q.length){$('g-q').textContent='Стучится: '+Q[i][0];$('g-p').textContent=`Просит порт ${Q[i][1]}, ${PN[Q[i][1]]}`}};draw();
 const ans=v=>{if(over)return;const q=Q[i],ok=v===!!q[2];i++;api.sound(ok?'done':'no');if(!ok)life--;const why=`${q[0]}, порт ${q[1]}: ${q[2]?'пустить':'отказать'}.`;
  if(life<0){over=true;return api.end(false,why+' Читайте правила сверху вниз: решает первое подходящее.')}if(i===Q.length){over=true;draw();return api.end(true,'Вы работали как межсетевой экран: первое подходящее правило решает, остальным отказ.')}api.say((ok?'Верно. ':'Ошибка. ')+why);draw()};
 $('g-in').onclick=()=>ans(true);$('g-out').onclick=()=>ans(false);box.dev={truth:()=>over?null:!!Q[i][2]};return()=>{}}
// 5. Щит под удар
const SH=[[
['Вор узнал ваш пароль от почты.',['Второй фактор входа','Новые обои на экране','Быстрый интернет'],'Без кода с телефона один пароль ему не поможет.'],
['Диск с фотографиями сломался.',['Резервная копия','Антивирус','Длинный пароль'],'Только копия вернёт файлы.'],
['Звонят «из банка» и просят код из SMS.',['Положить трубку и позвонить самому','Назвать только половину кода','Попросить перезвонить'],'Звоните по номеру с карты, а не по тому, что продиктуют.'],
['Украли ноутбук.',['Шифрование диска','Яркая наклейка','Тёмная тема'],'Зашифрованный диск вор не прочитает.']],[
['Робот пробует тысячи паролей на вашем сайте.',['Ограничить число попыток','Поменять цвет кнопки','Добавить рекламу'],'После нескольких ошибок вход закрывается на время.'],
['Сосед в кафе слушает общий Wi-Fi.',['HTTPS','Громкость потише','Новый логин'],'Он увидит только шифртекст.'],
['Программист ушёл из компании.',['Закрыть его доступы в тот же день','Подождать месяц','Удалить его фото'],'Забытые учётные записи — частая дорога внутрь.'],
['Файл на сайте кто-то подменил.',['Сравнить отпечатки SHA-256','Посмотреть размер окна','Перезагрузить браузер'],'Отпечаток изменится даже от одной буквы.'],
['Украли базу с паролями сайта.',['Медленный хеш с солью','Base64','Длинные имена'],'Каждый пароль придётся перебирать отдельно и очень долго.']],[
['В строку поиска ввели \' OR \'1\'=\'1.',['Параметры запроса','Удалить поиск','Запретить кавычки на клавиатуре'],'Данные идут отдельно от команды, и хитрость не срабатывает.'],
['В комментарии спрятали <script>.',['Экранирование при выводе','Более крупный шрифт','Второй пароль'],'Браузер покажет текст, а не выполнит его.'],
['Вирус с камеры наблюдения ползёт к бухгалтерии.',['Разделить сеть на части','Купить камеру подороже','Выключить свет'],'Из отдельной сети до бухгалтерии не дотянуться.'],
['Взломщик стёр журналы на сервере.',['Копия журналов на другом сервере','Большой диск','Режим «не беспокоить»'],'Удалённую копию он не достанет.'],
['Чужая страница отправила форму от вашего имени.',['SameSite у cookie и токен в форме','Закладка в браузере','Длинный адрес'],'Подставной запрос придёт без cookie и без токена.'],
['Бот-помощник прочитал письмо с тайным приказом.',['Не давать боту опасных прав','Вежливо попросить не слушаться','Дать ему имя'],'Уговоры можно обойти, а отсутствие прав — нет.']]];
function shield(box,lv,api){
 const Q=shuffle(SH[lv-1]);let i=0,hp=[0,2,2,2][lv],wait=false,o=[];
 box.innerHTML='<div class="letter" style="min-height:0"><p class="big" id="g-q"></p></div><div class="opts" id="g-o"></div><div class="row"><button class="main" id="g-next" hidden>Дальше</button></div>';
 const $=x=>box.querySelector('#'+x),hud=()=>api.hud(`Удар <b>${Math.min(i+1,Q.length)}</b> из ${Q.length} · Стены выдержат ошибок: <b>${hp-1}</b>`);
 const next=()=>{if(i>=Q.length)return api.end(true,'Система устояла. На каждый удар нужен свой щит.');wait=false;o=shuffle(Q[i][1]);$('g-q').textContent=Q[i][0];$('g-o').innerHTML='';o.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>pick(b,t);$('g-o').append(b)});$('g-next').hidden=true;api.say('');hud()};
 const pick=(b,t)=>{if(wait)return;wait=true;const q=Q[i],ok=t===q[1][0];i++;[...$('g-o').children].forEach(x=>{x.disabled=true;if(x.textContent===q[1][0])x.className='yes';else if(x===b)x.className='bad'});if(!ok)hp--;api.sound(ok?'done':'no');if(hp<=0)return api.end(false,'Стена пробита. '+q[2]);api.say((ok?'Щит выдержал. ':'Мимо. ')+q[2]);$('g-next').hidden=false;$('g-next').textContent=i<Q.length?'Следующий удар':'Узнать итог';hud()};
 $('g-next').onclick=next;next();box.dev={truth:()=>wait?-1:o.indexOf(Q[i][1][0])};return()=>{}}
return[
{id:'holes',t:'Найди опасности',les:'personal',d:'Осмотрите комнату и отметьте всё, чем воспользуется вор.',rule:['Посмотрите на картинку.','Нажимайте на то, что опасно оставлять так.','На обычные вещи не нажимайте.'],play:holes},
{id:'phish',t:'Обман или нет',les:'phishing',d:'Разберите почту: настоящее письмо или ловушка.',rule:['Прочитайте письмо и посмотрите на адрес.','Нажмите «Настоящее» или «Обман».','Успейте, пока полоска не закончилась. Можно играть и без времени.'],play:phish},
{id:'shield',t:'Подбери щит',les:'intro',d:'На сервер летит удар. Чем закрыться?',rule:['Прочитайте, что случилось.','Выберите защиту, которая помогает именно от этого.','Одну ошибку стены выдержат.'],play:shield},
{id:'wall',t:'Стражник у ворот',les:'net-firewall',d:'Пускайте гостей строго по правилам.',rule:['Читайте правила сверху вниз.','Первое подходящее правило решает.','Нажмите «Пустить» или «Отказать».'],play:wall},
{id:'caesar',t:'Прочитай шифр',les:'sym',d:'Крутите буквы, пока не появится смысл.',rule:['Вместо каждой буквы стоит другая, сдвинутая по алфавиту.','Нажимайте «Вперёд» или «Назад», пока не увидите слова.','Поняли послание — нажмите «Прочитал!».'],play:caesar}];
})();
