// Миссии: игрок выбирает строку кода, она выполняется в Python, результат виден на экране
// opts: [что делает строка, код, верно?, пояснение]. solo — шаги не зависят от прошлых. post печатает результат после @@
const MISSIONS=(X=>{
const esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const cards=(el,a,one)=>{el.innerHTML=`<div class="tiles${one?' one':''}">${a.map(([t,s,m,k])=>`<div class="tile ${k||''}"><b>${esc(t)}</b>${s?`<span>${esc(s)}</span>`:''}${m?`<em>${esc(m)}</em>`:''}</div>`).join('')}</div>`};
const LOG=[['anna','10.0.0.5',0],['admin','203.0.113.9',0],['root','203.0.113.9',0],['anna','10.0.0.5',1],['admin','203.0.113.9',0],['oleg','10.0.0.8',1],['test','203.0.113.9',0],['admin','203.0.113.9',1]];
const LOGPY=X`import json
from collections import Counter
log = [${LOG.map(l=>`("${l[0]}", "${l[1]}", ${l[2]?'True':'False'})`).join(', ')}]   # кто, откуда, вошёл ли
`;
const logs=(el,d)=>cards(el,LOG.map(([u,ip,ok])=>{const h=d&&d.ips&&d.ips.includes(ip),bad=ip==='203.0.113.9';return[`${u} с адреса ${ip}`,ok?'вошёл':'неверный пароль',d&&d.ips?(h?'Заблокирован':'Пропущен'):'',d&&d.ips?(h?(bad?'ok':'bad'):bad?'bad':''):'']}));
const LET=[['bank','Ваш банк <info@mybank.example>','Выписка готова','https://mybank.example/docs',0],['fake','Ваш банк <help@mybank-safe.test>','СРОЧНО! Счёт закроют','https://mybank.example.safe.test/',1],['mom','Мама <mama@mail.example>','Купи хлеб','',0],['boss','Директор <boss@ceo-mail.test>','Оплати этот счёт сейчас и никому не говори','https://pay.test/',1]];
const LETPY=X`import json
from urllib.parse import urlparse
letters = [${LET.map(l=>`{"from": "${l[1]}", "text": "${l[2]}", "link": "${l[3]}"}`).join(',\n           ')}]
friends = {"mybank.example", "mail.example"}
`;
const lets=(el,d)=>cards(el,LET.map(([,f,t,u,bad],i)=>[f,t+(u?'. Ссылка: '+u:''),d?(d.v[i]===null?'':typeof d.v[i]==='string'?'Имя: '+d.v[i]:d.v[i]?'В карантин':'Во входящие'):'',d&&typeof d.v[i]!=='string'&&d.v[i]!==null?(!!d.v[i]===!!bad?'ok':'bad'):d&&d.good?(d.good[i]?'ok':'bad'):'']),1);
const SHOP=X`import sqlite3, json
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, phone TEXT)")
db.executemany("INSERT INTO users VALUES (?,?)", [("anna", "555-01"), ("oleg", "555-02"), ("kate", "555-03")])
def tryit(name):
    try:
        return [list(r) for r in find(name)]
    except Exception as e:
        return "ошибка"
`;
const shop=(el,d)=>cards(el,[['Покупатель ищет: anna','Должен увидеть только себя',d?'Ответ: '+(Array.isArray(d.a)?d.a.map(r=>r.join(' ')).join(', ')||'пусто':d.a):'',d?(Array.isArray(d.a)&&d.a.length===1?'ok':'bad'):''],["Злодей ищет: ' OR '1'='1",'Не должен увидеть ничего',d?'Ответ: '+(Array.isArray(d.b)?d.b.map(r=>r.join(' ')).join(', ')||'пусто':d.b):'',d?(Array.isArray(d.b)&&!d.b.length?'ok':'bad'):'']],1);
const SHOPOUT=X`print('@@' + json.dumps({'a': tryit("anna"), 'b': tryit("' OR '1'='1")}, ensure_ascii=False))`;
const VPY=X`import hashlib, os, json, time
people = {"anna": "kot2020", "oleg": "kot2020", "kate": "x9!Lampa-reka"}
`;
const vault=(el,d)=>cards(el,[['anna','Пароль: kot2020'],['oleg','Пароль: kot2020'],['kate','Пароль: x9!Lampa-reka']].map(([n,s])=>[n,s,d?'В базе: '+d.v[n]:'',d?(d.bad.includes(n)?'bad':'ok'):'']),1);
const FILES=[['отчёт.txt','текст'],['фото.png','картинка'],['план.txt.locked','???'],['письмо.txt','текст'],['база.db.locked','???']];
const RPY=X`import json, math, os
from collections import Counter
def entropy(b):
    return -sum(c/len(b) * math.log2(c/len(b)) for c in Counter(b).values())
text = ("Обычный текст отчёта. " * 60).encode()
files = {"отчёт.txt": text, "фото.png": b"\x89PNG" + os.urandom(3000), "план.txt.locked": os.urandom(3000),
         "письмо.txt": text[:900], "база.db.locked": os.urandom(3000)}
`;
const ran=(el,d)=>cards(el,FILES.map(([n,k],i)=>[n,d?`Беспорядок: ${d.e[i]} из 8`:'',d?(d.f[i]?'Зашифрован':'Целый'):'',d?(!!d.f[i]===(i===2||i===4)?'ok':'bad'):'']));
const COP=[['Копия 1','понедельник 18:00, диск в сейфе','проверена'],['Копия 2','пятница 18:00, диск в сейфе','проверена'],['Копия 3','суббота 18:00, всегда подключённый диск','не проверена']];
const cop=(el,d)=>cards(el,[['Заражение','пятница 18:40','','hot'],...COP.map(([n,s,m],i)=>[n,s+', '+m,d&&d.i===i?'Восстанавливаем из неё':'',d&&d.i===i?(i===1?'ok':'bad'):''])],1);
const act=(el,d)=>cards(el,[['Заражённый компьютер',d?(d.net?'Сеть подключена: вирус идёт дальше':'Сеть отключена: вирус заперт'):'Файлы закрываются прямо сейчас','',d?(d.net?'bad':'ok'):''],['Улики в памяти',d?(d.mem?'Сохранились':'Исчезли'):'Помогут найти, откуда пришёл вирус','',d?(d.mem?'ok':'bad'):'']],1);
const DEV=[['Ноутбук Анны','10.0.0.5'],['Принтер','10.0.0.9'],['Неизвестное','10.0.0.66'],['Сервер','10.0.0.2']];
const NPY=X`import json
seen  = {"10.0.0.5": "aa:11", "10.0.0.9": "bb:22", "10.0.0.66": "ee:99", "10.0.0.2": "cc:33"}   # адрес: номер устройства
known = {"aa:11": "Ноутбук Анны", "bb:22": "Принтер", "cc:33": "Сервер"}
ports = {"10.0.0.2": {22, 443, 3306, 23}}
plan  = {"10.0.0.2": {22, 443}}
`;
const devs=(el,d)=>cards(el,DEV.map(([n,ip],i)=>{const h=d&&d.s.includes(ip);return[n,ip,d?(h?'Чужой':'Свой'):'',d?(h===(i===2)?'ok':'bad'):'']}));
const prt=(el,d)=>cards(el,[[22,'удалённое управление, по плану'],[443,'сайт, по плану'],[3306,'база данных, не по плану'],[23,'старый Telnet, не по плану']].map(([p,s],i)=>{const o=d&&d.o.includes(p);return['Порт '+p,s,d?(o?'Открыт':'Закрыт'):'Открыт',d?(o===(i<2)?'ok':'bad'):'']}));
return[
{id:'login',t:'Кто ломится в ворота',les:'logs',d:'Найдите в журнале взломщика и закройте ему вход.',goal:'Ночью кто-то подбирал пароли. Журнал перед вами. Соберите программу, которая найдёт взломщика и не тронет своих.',steps:[
 {q:'Что посчитать в первую очередь?',pre:()=>LOGPY,view:(e,d)=>d?cards(e,Object.entries(d.c).map(([k,v])=>[k,'сколько раз: '+v,'',d.ok?(v>2?'bad':''):'hot'])):logs(e),post:X`print('@@' + json.dumps({'c': dict(bad), 'ok': all('.' in k for k in bad) and len(bad) == 2}))`,opts:[
  ['Все входы подряд','bad = Counter(ip for user, ip, ok in log)',0,'Сюда попали и обычные удачные входы. Нам нужны только ошибки.'],
  ['Ошибки пароля с каждого адреса','bad = Counter(ip for user, ip, ok in log if not ok)',1,'Один адрес ошибся четыре раза, а Анна всего один раз опечаталась.'],
  ['Ошибки для каждого имени','bad = Counter(user for user, ip, ok in log if not ok)',0,'Взломщик пробует разные имена, поэтому счёт размазался. Адрес у него один.']]},
 {q:'Кого заблокировать?',pre:()=>LOGPY,view:logs,post:X`print('@@' + json.dumps({'ips': list(block)}))`,opts:[
  ['Всех, кто ошибся хотя бы раз','block = [ip for ip, n in bad.items() if n >= 1]',0,'Анна опечаталась один раз и осталась без работы. Слишком строго.'],
  ['Тех, кто ошибся три раза и больше','block = [ip for ip, n in bad.items() if n >= 3]',1,'Взломщик заперт, свои работают.'],
  ['Тех, кто ошибся десять раз и больше','block = [ip for ip, n in bad.items() if n >= 10]',0,'Взломщику хватило четырёх попыток. Слишком мягко.']]},
 {q:'Взломщик всё-таки вошёл под именем admin! Что делать сейчас?',pre:()=>LOGPY,view:(e,d)=>cards(e,[['Старый пароль admin',d?(d.pw?'Больше не подходит':'Взломщик его знает'):'Взломщик его знает','',d?(d.pw?'ok':'bad'):''],['Открытый вход взломщика',d?(d.s?'Закрыт':'Он всё ещё внутри'):'Он внутри прямо сейчас','',d?(d.s?'ok':'bad'):'']],1),post:X`print('@@' + json.dumps({'pw': new_password, 's': close_sessions}))`,opts:[
  ['Только сменить пароль','new_password, close_sessions = True, False',0,'Пароль новый, но взломщик уже внутри, и его не попросили выйти.'],
  ['Сменить пароль и закрыть все открытые входы','new_password, close_sessions = True, True',1,'Так и надо: выгнать и не пустить снова. А потом добавить второй фактор.'],
  ['Только закрыть открытые входы','new_password, close_sessions = False, True',0,'Он войдёт снова: старый пароль ему известен.']]}]},
{id:'phish',t:'Письмо от «банка»',les:'phishing',d:'Научите почту отличать банк от мошенника.',goal:'В ящик пришли четыре письма. Два из них хотят вас обмануть. Напишите фильтр.',steps:[
 {q:'Имени отправителя верить нельзя. Что проверить?',pre:()=>LETPY,view:lets,post:X`v = [check(l["from"]) for l in letters]
print('@@' + json.dumps({'v': v, 'good': ['.' in x and '@' not in x for x in v]}, ensure_ascii=False))`,opts:[
  ['Имя перед адресом','def check(f): return f.split(" <")[0]',0,'«Ваш банк» может написать кто угодно. Настоящее и поддельное выглядят одинаково.'],
  ['То, что после знака @','def check(f): return f.split("@")[1].strip(">")',1,'Теперь видно: mybank.example — банк, а mybank-safe.test — нет.'],
  ['Первую букву','def check(f): return f[0]',0,'По букве ничего не понять.']]},
 {q:'Какие письма отправить в карантин?',pre:()=>LETPY,view:lets,post:X`print('@@' + json.dumps({'v': [bool(spam(l)) for l in letters]}))`,opts:[
  ['Те, где есть слово «срочно»','def spam(l): return "срочно" in l["text"].lower()',0,'Поддельный «директор» обошёлся без этого слова и прошёл. Слова мошенник выбирает сам, нужен признак надёжнее.'],
  ['Те, что пришли от незнакомых сайтов','def spam(l): return check(l["from"]) not in friends',1,'Оба мошенника в карантине, банк и мама на месте.'],
  ['Те, где есть ссылка','def spam(l): return l["link"] != ""',0,'Настоящее письмо банка тоже попало в карантин.']]},
 {q:'Ссылка: https://mybank.example.safe.test/ Как узнать, чей это сайт?',pre:()=>LETPY,view:(e,d)=>cards(e,[['https://mybank.example.safe.test/','Подделка',d?(d.r[1]?'Пропущена':'Остановлена'):'',d?(d.r[1]?'bad':'ok'):''],['https://mybank.example/docs','Настоящий банк',d?(d.r[0]?'Пропущена':'Остановлена'):'',d?(d.r[0]?'ok':'bad'):'']],1),post:X`print('@@' + json.dumps({'r': [bool(ours(l["link"])) for l in letters[:2]]}))`,opts:[
  ['Поискать в ссылке слово mybank.example','def ours(url): return "mybank.example" in url',0,'Это слово есть и в подделке: мошенник на это и рассчитывал.'],
  ['Проверить, что ссылка начинается с https','def ours(url): return url.startswith("https")',0,'У мошенников тоже есть замочек.'],
  ['Взять имя сайта целиком и сравнить','def ours(url): return urlparse(url).hostname == "mybank.example"',1,'Имя должно совпасть полностью. Теперь подделка не пройдёт.']]}]},
{id:'shop',t:'Дыра в магазине',solo:1,les:'sqli',d:'Закройте пролом, через который утекают телефоны.',goal:'Злодей ввёл в строку поиска хитрый текст и получил телефоны всех покупателей. Найдите безопасный поиск.',steps:[
 {q:'Как искать покупателя в базе?',pre:()=>SHOP,view:shop,post:SHOPOUT,opts:[
  ['Склеить команду с текстом покупателя',X`def find(name): return db.execute("SELECT * FROM users WHERE name = '" + name + "'")`,0,'Вот она, дыра. База приняла текст злодея за часть команды и выдала всех.'],
  ['Передать текст отдельно от команды',X`def find(name): return db.execute("SELECT * FROM users WHERE name = ?", (name,))`,1,'База точно знает, где команда, а где просто текст. Хитрость превратилась в странное имя.'],
  ['Выдать всех, пусть сам найдёт',X`def find(name): return db.execute("SELECT * FROM users")`,0,'Теперь и взламывать ничего не нужно.']]},
 {q:'Какие права дать программе магазина в базе?',pre:()=>'import json\n',view:(e,d)=>cards(e,[['Найти товар','Нужно для работы',d?(d.r.includes('читать')?'Работает':'Не работает'):'',d?(d.r.includes('читать')?'ok':'bad'):''],['Удалить всю базу','Нужно только злодею',d?(d.r.includes('удалять')?'Возможно!':'Невозможно'):'',d?(d.r.includes('удалять')?'bad':'ok'):'']],1),post:X`print('@@' + json.dumps({'r': rights}, ensure_ascii=False))`,opts:[
  ['Все права, чтобы ничего не ломалось','rights = ["читать", "писать", "удалять", "создавать"]',0,'Если найдут ещё одну дыру, злодей удалит всё.'],
  ['Никаких','rights = []',0,'Безопасно, но магазин закрыт.'],
  ['Только те, что нужны для работы','rights = ["читать"]',1,'Это правило наименьших привилегий: даже после взлома ущерб будет мал.']]},
 {q:'Покупатель оставил отзыв с кодом внутри. Как его показать?',pre:()=>X`import html, json
review = '<img src=x onerror="steal()">'
`,view:(e,d)=>cards(e,[['Отзыв на странице',d&&!d.o?'(пусто)':'<img src=x onerror="steal()">',d?(d.run?'Код злодея запустился':d.o?'Показан как простой текст':'Отзыв пропал'):'',d?(d.run||!d.o?'bad':'ok'):'']],1),post:X`print('@@' + json.dumps({'o': page, 'run': '<img' in page}, ensure_ascii=False))`,opts:[
  ['Вставить как есть','page = review',0,'Браузер каждого читателя выполнит чужой код.'],
  ['Удалить слово script','page = review.replace("script", "")',0,'Слова script здесь и не было. Опасных способов десятки.'],
  ['Обезвредить знаки < и >','page = html.escape(review)',1,'Читатели увидят текст, а браузер не примет его за код.']]}]},
{id:'vault',t:'Сейф для паролей',solo:1,les:'passwords',d:'Сохраните пароли так, чтобы вор ушёл ни с чем.',goal:'Рано или поздно базу украдут. Сделайте так, чтобы вору она не пригодилась.',steps:[
 {q:'Что записать в базу вместо пароля?',pre:()=>VPY,view:vault,post:X`v = {n: str(store(p))[:22] for n, p in people.items()}
print('@@' + json.dumps({'v': v, 'bad': [n for n, p in people.items() if back(v[n], p)]}, ensure_ascii=False))`,opts:[
  ['Сам пароль',X`def store(p): return p
def back(v, p): return v == p`,0,'Вор прочитает всё сразу.'],
  ['Пароль в Base64',X`import base64
def store(p): return base64.b64encode(p.encode()).decode()
def back(v, p): return True`,0,'Выглядит загадочно, но раскодирует кто угодно: ключа здесь нет.'],
  ['Отпечаток пароля',X`def store(p): return hashlib.sha256(p.encode()).hexdigest()
def back(v, p): return False`,1,'Из отпечатка пароль не вернуть. Но посмотрите: у Анны и Олега отпечатки одинаковые. Исправим.']]},
 {q:'У Анны и Олега отпечатки совпали, и вор это видит. Что добавить?',pre:()=>VPY,view:vault,post:X`v = {n: store(p)[:22] for n, p in people.items()}
print('@@' + json.dumps({'v': v, 'bad': [n for n in v if list(v.values()).count(v[n]) > 1]}))`,opts:[
  ['Одно секретное слово для всех','def store(p): return hashlib.sha256(("секрет" + p).encode()).hexdigest()',0,'Отпечатки изменились, но у Анны и Олега снова одинаковые.'],
  ['Каждому свои случайные байты — соль','def store(p): return hashlib.sha256(os.urandom(16) + p.encode()).hexdigest()',1,'Пароли одинаковые, а отпечатки разные. Соль хранят рядом, она не секрет.'],
  ['Восклицательный знак','def store(p): return hashlib.sha256((p + "!").encode()).hexdigest()',0,'Добавка одна на всех, поэтому совпадение осталось.']]},
 {q:'Вор проверяет миллиарды отпечатков в секунду. Как его замедлить?',pre:()=>VPY,view:(e,d)=>cards(e,[['Одна проверка пароля',d?`${d.ms} мс`:'?',d?'Вы этого не заметите':'',d?'ok':''],['Перебор миллиона паролей',d?d.t:'?','',d?(d.slow?'ok':'bad'):'']],1),post:X`t = time.perf_counter(); slow(b"kot2020"); ms = (time.perf_counter() - t) * 1000
h = ms * 1e6 / 3.6e6
print('@@' + json.dumps({'ms': round(ms, 3), 't': f"{h:.0f} часов" if h >= 1 else f"{ms * 1000:.0f} секунд", 'slow': ms > 5}, ensure_ascii=False))`,opts:[
  ['Взять SHA-256 один раз','def slow(p): return hashlib.sha256(p).digest()',0,'Слишком быстро: миллион паролей проверят, пока вы пьёте чай.'],
  ['Повторить вычисление 200 000 раз','def slow(p): return hashlib.pbkdf2_hmac("sha256", p, b"salt", 200_000)',1,'Вам незаметно, а вору — дни и годы. Это функция PBKDF2, она для этого и создана.'],
  ['Взять старый MD5','def slow(p): return hashlib.md5(p).digest()',0,'MD5 ещё быстрее и давно сломан.']]}]},
{id:'ransom',t:'Вирус-вымогатель',solo:1,les:'incident',d:'Остановите шифровальщика и верните файлы.',goal:'На экране записка: «Ваши файлы закрыты, платите». Часы тикают. Спасите файлы.',steps:[
 {q:'Первое действие на заражённом компьютере?',pre:()=>'import json\n',view:act,post:X`print('@@' + json.dumps({'net': net, 'mem': mem}))`,opts:[
  ['Выдернуть питание','net, mem = False, False',0,'Вирус остановлен, но улики из памяти исчезли, а в них мог быть и ключ. Есть способ лучше.'],
  ['Отключить сеть, питание оставить','net, mem = False, True',1,'Соседние компьютеры спасены, улики целы.'],
  ['Заплатить и ждать','net, mem = True, True',0,'Пока вы ждёте, вирус идёт дальше. А ключ могут и не прислать.']]},
 {q:'Как программе найти зашифрованные файлы?',pre:()=>RPY,view:ran,post:X`names = list(files)
print('@@' + json.dumps({'e': [round(entropy(files[n]), 1) for n in names], 'f': [bool(locked(n, files[n])) for n in names]}))`,opts:[
  ['По беспорядку внутри','def locked(name, data): return entropy(data) > 7.5',0,'Почти! Но фото тоже сжато и выглядит беспорядочно. Нужен ещё один признак.'],
  ['Беспорядок И незнакомое начало файла','def locked(name, data): return entropy(data) > 7.5 and not data.startswith(b"\\x89PNG")',1,'Фото начинается с PNG, значит оно целое. Два признака вместе надёжнее одного.'],
  ['По размеру','def locked(name, data): return len(data) > 2000',0,'Большой файл — не значит испорченный.']]},
 {q:'Из какой копии восстановить файлы?',pre:()=>'import json\n',view:cop,post:X`print('@@' + json.dumps({'i': copy - 1}))`,opts:[
  ['Из самой свежей','copy = 3',0,'Она сделана после заражения и всё время была подключена. Скорее всего, там тоже вирус.'],
  ['Из самой старой','copy = 1',0,'Она чистая, но пропадёт целая неделя работы.'],
  ['Из последней чистой до заражения','copy = 2',1,'Чистая, проверенная и свежая. Файлы вернулись, платить не пришлось!']]}]},
{id:'net',t:'Чужой в сети',solo:1,les:'net-ports',d:'Найдите незнакомое устройство и закройте лишние двери.',goal:'Интернет в офисе стал медленным. Кажется, в сети кто-то лишний.',steps:[
 {q:'Как найти чужое устройство?',pre:()=>NPY,view:devs,post:X`print('@@' + json.dumps({'s': strange}))`,opts:[
  ['Взять устройства, которых нет в нашем списке','strange = [ip for ip, mac in seen.items() if mac not in known]',1,'Нашёлся 10.0.0.66. Список своих устройств — первое, что нужно любой защите.'],
  ['Взять все устройства','strange = list(seen)',0,'Мы отключили бы и сервер, и принтер.'],
  ['Взять те, что есть в списке','strange = [ip for ip, mac in seen.items() if mac in known]',0,'Наоборот: это свои.']]},
 {q:'На сервере открыто четыре двери. Какие оставить?',pre:()=>NPY,view:prt,post:X`print('@@' + json.dumps({'o': sorted(keep)}))`,opts:[
  ['Все, вдруг пригодятся','keep = ports["10.0.0.2"]',0,'Каждая лишняя дверь — ещё один путь для взломщика.'],
  ['Только те, что есть в плане','keep = ports["10.0.0.2"] & plan["10.0.0.2"]',1,'Знак & оставляет общее. База и старый Telnet закрыты, сайт работает.'],
  ['Никаких','keep = set()',0,'Безопасно, но сайт больше не открывается.']]},
 {q:'Гостям нужен интернет. Куда их пустить?',pre:()=>'import json\n',view:(e,d)=>cards(e,[['Гость','Хочет интернет',d?(d.g?'Доволен':'Без интернета'):'',d?(d.g?'ok':'bad'):''],['Сервер с документами','Не для гостей',d?(d.s?'Гость его видит!':'Гость его не видит'):'',d?(d.s?'bad':'ok'):'']],1),post:X`print('@@' + json.dumps({'g': bool(guest), 's': 'office' in guest}))`,opts:[
  ['В общую сеть офиса','guest = {"internet", "office"}',0,'Вирус с телефона гостя сразу увидит сервер.'],
  ['Никуда','guest = set()',0,'Гость попросит пароль у сотрудника, и тот его даст.'],
  ['В отдельную гостевую сеть','guest = {"internet"}',1,'Интернет есть, а до сервера не дотянуться. Это и есть сегментация.']]}]}];
})(String.raw);
