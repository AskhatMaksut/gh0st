// Дополнительные полные уроки
{const X=String.raw;LESSONS.push(
{id:'sqlmap-basics',t:'sqlmap: полный базовый разбор',goal:'Научитесь находить и эксплуатировать SQL-инъекции с помощью sqlmap в разрешённой среде.',
s:'sqlmap автоматизирует поиск и эксплуатацию SQL-инъекций. Он мощный, поэтому использовать только там, где есть разрешение.',
body:X`<p>Базовое использование:</p>
<ul>
<li><code>sqlmap -u "http://target/page?id=1" --batch</code> — проверить параметр.</li>
<li><code>--dbs</code> — список баз.</li>
<li><code>-D dbname --tables</code> — таблицы.</li>
<li><code>-D dbname -T users --dump</code> — выгрузить данные.</li>
<li><code>--cookie="session=..."</code> — если нужна авторизация.</li>
<li><code>--data="user=a&pass=b"</code> — для POST.</li>
<li><code>--level=3 --risk=2</code> — глубже (осторожнее).</li>
</ul>
<p>Можно дать запрос из Burp: <code>sqlmap -r request.txt</code>.</p>
<p>Всегда --batch в автоматизации и только на своих/разрешённых целях.</p>`,
dig:X`<p>Полезные опции: --technique=BEUST, --tamper для обхода WAF, --os-shell (очень осторожно и только в лабе), --threads.</p>`,
err:['Запускать на чужих сайтах.','Сразу --os-shell.','Не сохранять вывод.','Игнорировать rate limit.'],
sum:['-u или -r для старта.','--dbs → --tables → --dump.','Только с разрешением.'],
ex:{q:'Пример.',code:X`sqlmap -u "http://lab/item?id=1" --batch --dbs`},
task:{q:'Команда для дампа таблицы.',
start:X`def dump_cmd():
    return ""`,
check:X`assert "--dump" in dump_cmd()`,
sol:X`def dump_cmd():
    return "sqlmap -u URL -D db -T users --dump --batch"`},
quiz:[['sqlmap для чего?',['XSS','SQL-инъекции','Скан портов'],1,''],['Как дать POST-запрос?',['Нельзя','--data или -r','Только GET'],1,'']],
hw:'В учебной лаборатории (DVWA, PortSwigger, локальная) попробуйте sqlmap на заведомо уязвимом параметре.',
ref:[['sqlmap','Автоматизация SQL-инъекций.'],['--dump','Выгрузка данных.'],['-r','Запрос из файла.']]}
,
{id:'windows-privesc-basics',t:'Повышение привилегий в Windows: базовый разбор',goal:'Основные места, которые проверяют после получения обычного пользователя Windows.',
s:'На Windows тоже есть стандартный набор проверок перед поиском эксплойтов.',
body:X`<p>Что смотреть:</p>
<ul>
<li><code>whoami /priv</code> — привилегии (SeImpersonate, SeDebug и т.д.).</li>
<li>Службы с слабыми правами на бинарник или папку.</li>
<li>Всегда запускаемые задачи (schtasks) с правами SYSTEM.</li>
<li>Неправильные ACL на файлы и реестр.</li>
<li>Сохранённые пароли (cmdkey /list, файлы, реестр).</li>
<li>Уязвимые драйверы и отсутствующие патчи.</li>
<li>Токены и potato-атаки при SeImpersonate.</li>
</ul>
<p>Помощники: winPEAS, PowerUp, Seatbelt, Watson.</p>`,
dig:X`<p>Часто: служба с Unquoted Service Path, слабые права на папку службы, SeImpersonate → JuicyPotato/PrintSpoofer, пароль в конфиге.</p>`,
err:['Сразу эксплойты.','Не смотреть whoami /priv.','Не проверять службы.'],
sum:['whoami /priv первым.','Службы и задачи — частые векторы.','winPEAS помогает.'],
ex:{q:'Проверки.',code:X`whoami /priv
sc query
schtasks /query /fo LIST /v`},
task:{q:'Список проверок.',
start:X`def win_checks():
    return []`,
check:X`assert len(win_checks()) >= 2`,
sol:X`def win_checks():
    return ["whoami /priv", "services", "scheduled tasks"]`},
quiz:[['Что даёт SeImpersonate?',['Ничего','Возможность potato-атак до SYSTEM','Доступ к диску'],1,''],['Unquoted Service Path опасен когда?',['Всегда','Есть пробелы и слабые права на папку','Никогда'],1,'']],
hw:'В учебной Windows-машине выполните whoami /priv и посмотрите службы.',
ref:[['SeImpersonate','Привилегия, ведущая к SYSTEM через potato.'],['winPEAS','Скрипт поиска векторов.'],['Unquoted Path','Путь службы без кавычек.']]}
,
{id:'post-exploit-basics',t:'Пост-эксплуатация: что делать после доступа',goal:'Поймёте основные действия после получения shell: разведка, закрепление, сбор, движение.',
s:'Shell — не конец. Дальше нужно понять, где вы, что можно взять и как двигаться, не ломая всё.',
body:X`<p>Базовый порядок:</p>
<ol>
<li>Кто я и где: id / whoami, hostname, ip a / ipconfig.</li>
<li>Что вокруг: пользователи, сеть, процессы, история.</li>
<li>Интересные файлы: конфиги, ключи, пароли, документы.</li>
<li>Повышение привилегий (если нужно).</li>
<li>Сбор доказательств (аккуратно).</li>
<li>Движение по сети (pivoting) при необходимости.</li>
<li>Закрепление — только если разрешено и нужно для теста.</li>
</ol>
<p>Всё записывать. Не уничтожать данные.</p>`,
dig:X`<p>Инструменты: linpeas/winPEAS, BloodHound, chisel/ligolo для туннелей, Impacket для lateral.</p>`,
err:['Сразу всё ломать.','Не записывать команды.','Закрепляться без нужды.','Качать огромные объёмы данных.'],
sum:['Сначала разведка локальная.','Потом привилегии и движение.','Документировать каждый шаг.'],
ex:{q:'Первые команды.',code:X`whoami
id
ip a || ipconfig
hostname`},
task:{q:'Первые действия.',
start:X`def first():
    return []`,
check:X`assert len(first()) >= 3`,
sol:X`def first():
    return ["whoami", "network info", "users and processes"]`},
quiz:[['Что делать сразу после shell?',['Удалить логи','Узнать кто и где','Сразу брут'],1,''],['Pivoting — это?',['Повышение прав','Движение через скомпрометированный хост','Шифрование'],1,'']],
hw:'После получения доступа в лабе выполните базовую разведку и запишите 5 найденных фактов.',
ref:[['Post-exploitation','Действия после доступа.'],['Pivoting','Использование хоста как плацдарма.'],['Persistence','Закрепление (только по необходимости).']]}
);
}