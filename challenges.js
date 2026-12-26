// Битва: [адрес, название, сложность 1–3, урок, условие, заготовка, проверка, подсказки, решение]
const CH_POINTS=[0,10,20,30],CH_NAMES=['','Спам-бот','Червь','Тень'],CH_RANKS=[[0,'Новичок'],[60,'Юзер'],[180,'Пентестер'],[360,'Белый хакер'],[600,'Призрак']];
const CHALLENGES=(X=>[
['strong','Крепкий пароль',1,'personal','Напишите <code>strong(p)</code>: <code>True</code>, если в пароле не меньше 12 символов и есть хотя бы одна буква и хотя бы одна цифра.',
X`def strong(p):
    return False

print(strong("vishnya2026kot"))`,
X`assert strong("vishnya2026kot") is True, "Этот пароль подходит: длинный, есть буквы и цифры"
assert strong("abc1") is False, "Слишком короткий"
assert strong("123456789012") is False, "Нет букв"
assert strong("abcdefghijkl") is False, "Нет цифр"`,
['any(c.isdigit() for c in p) скажет, есть ли цифра.','Соедините три условия словом and. Для букв есть c.isalpha().'],
X`def strong(p):
    return len(p) >= 12 and any(c.isdigit() for c in p) and any(c.isalpha() for c in p)

print(strong("vishnya2026kot"))`],
['noisy','Самый шумный адрес',1,'py-text','Дан список адресов, с которых стучались в ворота. Напишите <code>noisy(ips)</code>: верните адрес, который встречается чаще всех.',
X`def noisy(ips):
    return ""

print(noisy(["10.0.0.1", "203.0.113.9", "203.0.113.9"]))`,
X`assert noisy(["10.0.0.1", "203.0.113.9", "203.0.113.9"]) == "203.0.113.9", "Этот адрес встретился дважды"
assert noisy(["a"]) == "a", "Из одного адреса выбирать легко"
assert noisy(["a", "b", "b", "a", "a"]) == "a", "a встретился трижды"`,
['Посчитайте адреса словарём или Counter.','Counter(ips).most_common(1) вернёт список из одной пары.'],
X`from collections import Counter

def noisy(ips):
    return Counter(ips).most_common(1)[0][0]

print(noisy(["10.0.0.1", "203.0.113.9", "203.0.113.9"]))`],
['fake-link','Поддельная ссылка',1,'phishing','Напишите <code>is_ours(url)</code>: <code>True</code>, только если ссылка ведёт на <code>fort.example</code> или его поддомен.',
X`from urllib.parse import urlparse

def is_ours(url):
    return "fort.example" in url

print(is_ours("https://fort.example.evil.test/"))`,
X`assert is_ours("https://fort.example/login") is True, "Это наш сайт"
assert is_ours("https://mail.fort.example/") is True, "Поддомен тоже наш"
assert is_ours("https://fort.example.evil.test/") is False, "Главное имя здесь evil.test"
assert is_ours("https://notfort.example/") is False, "notfort.example — чужой сайт"
assert is_ours("https://evil.test/fort.example") is False, "Наше имя стоит в пути, а не в адресе"`,
['Достаньте имя: urlparse(url).hostname.','Имя равно fort.example или заканчивается на .fort.example — с точкой.'],
X`from urllib.parse import urlparse

def is_ours(url):
    h = urlparse(url).hostname or ""
    return h == "fort.example" or h.endswith(".fort.example")

print(is_ours("https://fort.example.evil.test/"))`],
['triple','Матрёшка Base64',1,'py-bytes','Спам-бот спрятал команду в Base64 несколько раз подряд. Напишите <code>unwrap(text, n)</code>: раскодируйте <code>n</code> раз и верните текст.',
X`import base64

def unwrap(text, n):
    return text

print(unwrap("VTBkcg==", 1))`,
X`import base64 as _b
_s = "напасть в полночь"
for _i in range(3): _s = _b.b64encode(_s.encode()).decode()
assert unwrap(_s, 3) == "напасть в полночь", "Раскодируйте ровно n раз"
assert unwrap("SGk=", 1) == "Hi", "SGk= — это Hi"
assert unwrap("Hi", 0) == "Hi", "Ноль раз — текст без изменений"`,
['Цикл for _ in range(n).','base64.b64decode(text) возвращает байты, поэтому добавьте .decode().'],
X`import base64

def unwrap(text, n):
    for _ in range(n):
        text = base64.b64decode(text).decode()
    return text

print(unwrap("VTBkcg==", 1))`],
['open-door','Лишние двери',1,'net-ports','Напишите <code>extra(found, plan)</code>. Оба словаря: сервер → список портов. Верните словарь: сервер → отсортированный список портов, которых нет в плане. Серверы без лишних портов не включайте.',
X`def extra(found, plan):
    return {}

print(extra({"web": [443, 23], "db": [22]}, {"web": [443], "db": [22]}))`,
X`assert extra({"web": [443, 23], "db": [22]}, {"web": [443], "db": [22]}) == {"web": [23]}, "Лишний только порт 23 у web"
assert extra({"new": [80, 22]}, {}) == {"new": [22, 80]}, "Сервера нет в плане: лишние все его порты"
assert extra({}, {"a": [1]}) == {}, "Ничего не найдено"`,
['set(found[s]) - set(plan.get(s, []))','Добавляйте в ответ, только если разность не пустая.'],
X`def extra(found, plan):
    out = {}
    for s, ports in found.items():
        e = sorted(set(ports) - set(plan.get(s, [])))
        if e:
            out[s] = e
    return out

print(extra({"web": [443, 23], "db": [22]}, {"web": [443], "db": [22]}))`],
['firewall','Собери ров',2,'net-firewall','Напишите <code>decide(rules, ip, port)</code>. Правило — тройка (действие, сеть, порт), порт <code>None</code> значит «любой». Верните действие первого подходящего правила, а если ни одно не подошло — <code>"запретить"</code>.',
X`import ipaddress

def decide(rules, ip, port):
    return "разрешить"

r = [("запретить", "10.0.66.0/24", None), ("разрешить", "10.0.0.0/8", 443)]
print(decide(r, "10.0.66.5", 443))`,
X`r = [("запретить", "10.0.66.0/24", None), ("разрешить", "10.0.0.0/8", 443)]
assert decide(r, "10.0.66.5", 443) == "запретить", "Первым подходит запрет"
assert decide(r, "10.0.1.5", 443) == "разрешить", "Второе правило разрешает"
assert decide(r, "10.0.1.5", 22) == "запретить", "Ни одно правило не подошло — запрет"
assert decide([], "1.1.1.1", 80) == "запретить", "Без правил всё запрещено"`,
['ipaddress.ip_address(ip) in ipaddress.ip_network(net)','Выйдите из цикла через return на первом совпадении.'],
X`import ipaddress

def decide(rules, ip, port):
    for action, net, p in rules:
        if ipaddress.ip_address(ip) in ipaddress.ip_network(net) and p in (None, port):
            return action
    return "запретить"

r = [("запретить", "10.0.66.0/24", None), ("разрешить", "10.0.0.0/8", 443)]
print(decide(r, "10.0.66.5", 443))`],
['integrity','Кто подменил файл',2,'hash','Напишите <code>changed(before, now)</code>. <code>before</code>: имя → SHA-256 в hex, <code>now</code>: имя → содержимое в байтах. Верните отсортированный список имён, которые изменились, появились или исчезли.',
X`import hashlib

def changed(before, now):
    return []

h = hashlib.sha256(b"ok").hexdigest()
print(changed({"a": h, "b": h}, {"a": b"ok", "b": b"virus"}))`,
X`import hashlib as _l
_h = lambda b: _l.sha256(b).hexdigest()
assert changed({"a": _h(b"ok"), "b": _h(b"ok")}, {"a": b"ok", "b": b"virus"}) == ["b"], "Изменился только b"
assert changed({"a": _h(b"1")}, {"z": b"1"}) == ["a", "z"], "a исчез, z появился"
assert changed({"a": _h(b"1")}, {"a": b"1"}) == [], "Ничего не менялось"`,
['Все имена: set(before) | set(now).','Для исчезнувшего файла now.get(name) вернёт None: проверьте это до хеширования.'],
X`import hashlib

def changed(before, now):
    out = []
    for name in set(before) | set(now):
        if name not in now or hashlib.sha256(now[name]).hexdigest() != before.get(name):
            out.append(name)
    return sorted(out)

h = hashlib.sha256(b"ok").hexdigest()
print(changed({"a": h, "b": h}, {"a": b"ok", "b": b"virus"}))`],
['xor','Замок червя',2,'sym','Червь зашифровал файл повторяющимся ключом: каждый байт сложен по XOR с очередным байтом ключа, ключ идёт по кругу. Напишите <code>xor(data, key)</code>.',
X`def xor(data, key):
    return data

print(xor(b"\x03\x00\x0f", b"key"))`,
X`assert xor(xor(b"hello fortress", b"key"), b"key") == b"hello fortress", "Двойное применение должно вернуть исходник"
assert xor(b"hello", b"key") != b"hello", "Данные должны измениться"
assert xor(b"AAAA", b"\x01\x02") == b"@C@C", "Ключ должен идти по кругу"
assert isinstance(xor(b"a", b"b"), bytes), "Верните bytes"`,
['Номер байта ключа: i % len(key).','bytes(b ^ key[i % len(key)] for i, b in enumerate(data))'],
X`def xor(data, key):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))

print(xor(b"\x03\x00\x0f", b"key"))`],
['sqli-fix','Заделай пролом',2,'sqli','Функция ищет товары, но в ней две дыры: в поиске и в сортировке. Исправьте <code>search(text, order)</code>. Сортировать можно только по <code>name</code> или <code>price</code>, при другом значении сортируйте по <code>name</code>.',
X`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE goods (name TEXT, price INT)")
db.execute("CREATE TABLE secrets (name TEXT, price INT)")
db.executemany("INSERT INTO goods VALUES (?,?)", [("щит", 50), ("меч", 90), ("мешок", 5)])
db.execute("INSERT INTO secrets VALUES ('КОД-777', 1)")

def search(text, order):
    q = f"SELECT name FROM goods WHERE name LIKE '%{text}%' ORDER BY {order}"
    return [r[0] for r in db.execute(q)]

print(search("ме", "price"))
print(search("' UNION SELECT name FROM secrets --", "name"))`,
X`assert search("ме", "price") == ["мешок", "меч"], "Поиск с сортировкой по цене должен работать"
assert search("ме", "name") == ["меч", "мешок"], "Сортировка по имени должна работать"
assert "КОД-777" not in search("' UNION SELECT name FROM secrets --", "name"), "Инъекция в поиске всё ещё выдаёт секрет"
assert search("ме", "price DESC") == ["меч", "мешок"], "Недопустимая сортировка должна замениться на name"`,
['Текст поиска — параметром: LIKE ?, значение f"%{text}%".','Имя столбца параметром не передать. Проверьте: if order not in ("name", "price").'],
X`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE goods (name TEXT, price INT)")
db.execute("CREATE TABLE secrets (name TEXT, price INT)")
db.executemany("INSERT INTO goods VALUES (?,?)", [("щит", 50), ("меч", 90), ("мешок", 5)])
db.execute("INSERT INTO secrets VALUES ('КОД-777', 1)")

def search(text, order):
    if order not in ("name", "price"):
        order = "name"
    q = f"SELECT name FROM goods WHERE name LIKE ? ORDER BY {order}"
    return [r[0] for r in db.execute(q, (f"%{text}%",))]

print(search("ме", "price"))
print(search("' UNION SELECT name FROM secrets --", "name"))`],
['path','Не выходи из библиотеки',2,'files','Напишите <code>safe(name)</code>: верните полный путь внутри <code>/srv/books</code> или <code>None</code>, если просьба ведёт наружу. Имя может быть закодировано: <code>%2e%2e%2f</code>.',
X`import posixpath
from urllib.parse import unquote
BASE = "/srv/books"

def safe(name):
    return BASE + "/" + name

print(safe("../secret/key"))`,
X`assert safe("a/b.txt") == "/srv/books/a/b.txt", "Обычная книга должна открываться"
assert safe("a/../b.txt") == "/srv/books/b.txt", "Точки внутри папки допустимы"
assert safe("../secret/key") is None, "Это выход наружу"
assert safe("%2e%2e%2fsecret") is None, "Сначала раскодируйте имя: unquote"
assert safe("../books2/x") is None, "books2 — другая папка, хотя начало похоже"
assert safe("/etc/passwd") is None, "Полный путь тоже ведёт наружу"`,
['full = posixpath.normpath(posixpath.join(BASE, unquote(name)))','Проверяйте full.startswith(BASE + "/") — с косой чертой.'],
X`import posixpath
from urllib.parse import unquote
BASE = "/srv/books"

def safe(name):
    full = posixpath.normpath(posixpath.join(BASE, unquote(name)))
    return full if full.startswith(BASE + "/") else None

print(safe("../secret/key"))`],
['totp','Одноразовый код',3,'authn','Напишите <code>totp(secret, now)</code> по стандарту: шаг 30 секунд, HMAC-SHA1, 6 цифр. И <code>check(secret, code, now)</code>, которая принимает код текущего, прошлого и следующего отрезка: часы могут немного врать.',
X`import hmac, hashlib, struct

def totp(secret, now):
    return "000000"

def check(secret, code, now):
    return False

print(totp(b"12345678901234567890", 59))  # 287082`,
X`_s = b"12345678901234567890"
assert totp(_s, 59) == "287082", "По стандарту для 59-й секунды код 287082"
assert totp(_s, 1111111109) == "081804", "Не теряйте нули слева: zfill(6)"
assert check(_s, "287082", 59) is True, "Код текущего отрезка"
assert check(_s, "287082", 85) is True, "Код прошлого отрезка ещё подходит"
assert check(_s, "287082", 25) is True, "Код следующего отрезка тоже подходит"
assert check(_s, "287082", 150) is False, "Старый код уже не подходит"`,
['Счётчик: struct.pack(">Q", now // 30).','Место: h[-1] & 15. Число: struct.unpack(">I", h[pos:pos+4])[0] & 0x7fffffff.','В check переберите сдвиги −30, 0 и 30 секунд.'],
X`import hmac, hashlib, struct

def totp(secret, now):
    h = hmac.new(secret, struct.pack(">Q", now // 30), hashlib.sha1).digest()
    pos = h[-1] & 15
    n = struct.unpack(">I", h[pos:pos+4])[0] & 0x7fffffff
    return str(n % 10**6).zfill(6)

def check(secret, code, now):
    return any(hmac.compare_digest(totp(secret, now + d), code) for d in (-30, 0, 30) if now + d >= 0)

print(totp(b"12345678901234567890", 59))  # 287082`],
['jwt','Поддельный пропуск',3,'authz','Напишите <code>read(token, key, now)</code> для токена JWT с HMAC-SHA256. Верните словарь данных, если подпись верна, в заголовке <code>alg</code> равен <code>HS256</code> и <code>exp</code> больше <code>now</code>. Иначе <code>None</code>. Функции <code>b64</code> и <code>unb</code> уже даны.',
X`import base64, hashlib, hmac, json
b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=").decode()
unb = lambda s: base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def read(token, key, now):
    head, body, sign = token.split(".")
    return json.loads(unb(body))

t = b64(b'{"alg":"none"}') + "." + b64(b'{"user":"admin","exp":999}') + "."
print(read(t, b"k", 1))`,
X`import base64 as _b, hashlib as _l, hmac as _h, json as _j
_e = lambda b: _b.urlsafe_b64encode(b).rstrip(b"=").decode()
def _mk(h, d, k):
    s = _e(_j.dumps(h).encode()) + "." + _e(_j.dumps(d).encode())
    return s + "." + _e(_h.new(k, s.encode(), _l.sha256).digest())
_d = {"user": "anna", "exp": 100}
_t = _mk({"alg": "HS256"}, _d, b"k")
assert read(_t, b"k", 50) == _d, "Верный токен должен читаться"
assert read(_t, b"other", 50) is None, "Чужой ключ — отказ"
assert read(_t, b"k", 100) is None, "Срок вышел: exp должен быть больше now"
_p = _t.split(".")
assert read(_p[0] + "." + _e(b'{"user":"admin","exp":100}') + "." + _p[2], b"k", 50) is None, "Данные подменили, подпись старая"
assert read(_mk({"alg": "none"}, _d, b"k"), b"k", 50) is None, "Алгоритм должен быть только HS256"
assert read(_e(b'{"alg":"none"}') + "." + _e(b'{"user":"admin","exp":100}') + ".", b"k", 50) is None, "Токен без подписи принимать нельзя"`,
['Подписывают строку head + "." + body.','good = b64(hmac.new(key, (head + "." + body).encode(), hashlib.sha256).digest())','Сначала подпись, потом alg, потом exp.'],
X`import base64, hashlib, hmac, json
b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=").decode()
unb = lambda s: base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def read(token, key, now):
    head, body, sign = token.split(".")
    good = b64(hmac.new(key, (head + "." + body).encode(), hashlib.sha256).digest())
    if not hmac.compare_digest(good, sign):
        return None
    if json.loads(unb(head)).get("alg") != "HS256":
        return None
    data = json.loads(unb(body))
    return data if data["exp"] > now else None

t = b64(b'{"alg":"none"}') + "." + b64(b'{"user":"admin","exp":999}') + "."
print(read(t, b"k", 1))`],
['spray','Тихое распыление',3,'siem','Тень пробует один пароль на многих именах, поэтому обычный счётчик молчит. Напишите <code>spray(events, users, window)</code>. Событие: (секунда, адрес, имя, удача), события идут по времени. Верните отсортированный список адресов, у которых за любые <code>window</code> секунд (включительно) были неудачи хотя бы на <code>users</code> <b>разных</b> именах.',
X`def spray(events, users, window):
    return []

e = [(0, "x", "anna", False), (20, "x", "bob", False), (40, "x", "kate", False)]
print(spray(e, 3, 60))`,
X`e = [(0,"x","anna",False),(20,"x","bob",False),(40,"x","kate",False),(41,"y","anna",False),(42,"y","anna",False),(43,"y","anna",False)]
assert spray(e, 3, 60) == ["x"], "x пробовал три разных имени, y — одно"
assert spray(e, 3, 30) == [], "За 30 секунд у x только два имени"
assert spray(e, 3, 40) == ["x"], "Ровно window секунд тоже считается"
assert spray([(0,"z","a",True),(1,"z","b",True)], 2, 60) == [], "Удачные входы не считаем"
assert spray([(0,"q","a",False),(1,"p","a",False),(2,"q","b",False),(3,"p","b",False)], 2, 9) == ["p","q"], "Отсортируйте адреса"`,
['Соберите для каждого адреса список пар (секунда, имя) только из неудач.','Для каждой неудачи посчитайте разные имена в промежутке от t до t + window.'],
X`from collections import defaultdict

def spray(events, users, window):
    bad = defaultdict(list)
    for t, ip, user, ok in events:
        if not ok:
            bad[ip].append((t, user))
    return sorted(ip for ip, a in bad.items()
                  if any(len({u for t2, u in a if t <= t2 <= t + window}) >= users for t, _ in a))

e = [(0, "x", "anna", False), (20, "x", "bob", False), (40, "x", "kate", False)]
print(spray(e, 3, 60))`],
['beacon','Шёпот по расписанию',3,'malware','Заражённый компьютер звонит хозяину через почти равные промежутки. Напишите <code>beacons(log, n, jitter)</code>. Запись: (секунда, куда). Верните отсортированный список мест, к которым обращались не меньше <code>n</code> раз и у которых самый длинный промежуток отличается от самого короткого не больше чем на <code>jitter</code> секунд.',
X`def beacons(log, n, jitter):
    return []

log = [(0, "evil"), (60, "evil"), (121, "evil"), (180, "evil"), (5, "news"), (9, "news"), (400, "news"), (401, "news")]
print(beacons(log, 4, 5))`,
X`log = [(0,"evil"),(60,"evil"),(121,"evil"),(180,"evil"),(5,"news"),(9,"news"),(400,"news"),(401,"news")]
assert beacons(log, 4, 5) == ["evil"], "evil звонит каждую минуту, news — как попало"
assert beacons(log[::-1], 4, 5) == ["evil"], "Записи могут идти не по порядку: отсортируйте"
assert beacons(log, 4, 1) == [], "Промежутки evil: 60, 61, 59. Разница 2"
assert beacons([(0,"a"),(10,"a")], 3, 5) == [], "Обращений меньше n"`,
['Соберите времена по каждому адресу и отсортируйте.','Промежутки: [b - a for a, b in zip(t, t[1:])].'],
X`from collections import defaultdict

def beacons(log, n, jitter):
    times = defaultdict(list)
    for t, host in log:
        times[host].append(t)
    out = []
    for host, t in times.items():
        t.sort()
        gaps = [b - a for a, b in zip(t, t[1:])]
        if len(t) >= n and gaps and max(gaps) - min(gaps) <= jitter:
            out.append(host)
    return sorted(out)

log = [(0, "evil"), (60, "evil"), (121, "evil"), (180, "evil"), (5, "news"), (9, "news"), (400, "news"), (401, "news")]
print(beacons(log, 4, 5))`],
['vigenere','Последний шифр Тени',3,'sym','Тень шифрует словом-ключом: каждая буква сдвигается на номер очередной буквы ключа (А — 0), ключ идёт по кругу, пробелы не меняются и ключ не двигают. Ключ — одно из слов списка. Напишите <code>crack(text, keys, word)</code>: верните расшифровку, в которой есть <code>word</code>.',
X`A = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ"

def crack(text, keys, word):
    return ""

print(crack("ДЯПА", ["НОЧЬ", "БАШНЯ"], "ВОРЫ"))`,
X`def _enc(t, k):
    o, i = "", 0
    for c in t:
        if c in A:
            o += A[(A.index(c) + A.index(k[i % len(k)])) % 32]; i += 1
        else:
            o += c
    return o
assert crack(_enc("НАПАСТЬ НА ВОРОТА", "НОЧЬ"), ["БАШНЯ", "НОЧЬ", "РОВ"], "ВОРОТА") == "НАПАСТЬ НА ВОРОТА", "Переберите ключи и сдвигайте буквы назад"
assert crack(_enc("КЛЮЧ ПОД КАМНЕМ", "РОВ"), ["НОЧЬ", "РОВ"], "КЛЮЧ") == "КЛЮЧ ПОД КАМНЕМ", "Пробел не должен двигать ключ"`,
['Заведите счётчик i, который растёт только на буквах.','Сдвиг назад: A[(A.index(c) - A.index(key[i % len(key)])) % 32].'],
X`A = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ"

def dec(text, key):
    out, i = "", 0
    for c in text:
        if c in A:
            out += A[(A.index(c) - A.index(key[i % len(key)])) % 32]
            i += 1
        else:
            out += c
    return out

def crack(text, keys, word):
    for key in keys:
        guess = dec(text, key)
        if word in guess:
            return guess

print(crack("ПОЗЪЙ", ["НОЧЬ", "БАШНЯ"], "ВОРЫ"))`]
].map(([id,t,lv,les,q,start,check,hints,sol])=>({id,t,lv,les,q,start,check,hints,sol})))(String.raw);
