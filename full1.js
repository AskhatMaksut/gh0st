// Полные уроки: сети, Linux, Windows, криптография. Часть: [id, название, уроки курса, теория, код, разбор, ошибки, вопросы, задание]
window.KURS={};
const K=(id,name,h,p,parts,end)=>{KURS[id]={name,h,p,parts:parts.map(([id,t,les,a,code,b,err,quiz,task])=>({id,t,les,a,b,err,quiz,code:code.trim(),task:task&&{q:task[0],start:task[1].trim(),check:task[2].trim(),sol:task[3].trim()}})),end}};
{const X=String.raw;
K('knet','Сети','Как данные едут по сети и где их защищают','Пять тем: из чего состоит пакет, зачем делить сеть на части, как защитить почту и имена, как писать правила экрана и как пережить наплыв запросов.',[
['packet','Из чего состоит пакет',['net-ports','sniff'],X`<p>Данные в сети едут кусками, <b>пакетами</b>. Пакет похож на письмо в нескольких конвертах. Внешний конверт несёт данные до соседа по сети, следующий — до нужного компьютера, последний — до нужной программы.</p>
<div class="tb"><table><tr><th>Слой</th><th>Что на конверте</th><th>Пример</th></tr><tr><td>Ethernet</td><td>MAC-адрес соседа</td><td>02:42:ac:11:00:02</td></tr><tr><td>IP</td><td>адрес компьютера</td><td>192.168.1.10</td></tr><tr><td>TCP или UDP</td><td>порт программы</td><td>443</td></tr><tr><td>Приложение</td><td>само сообщение</td><td>GET / HTTP/1.1</td></tr></table></div>
<p>На каждом конверте поля лежат на <b>строго заданных местах</b>. Например, байты 12–15 заголовка IP — это адрес отправителя. Поэтому любой, кто видит пакет, может его прочитать. Wireshark делает ровно это.</p>
<h3>Что видно, если сообщение зашифровано</h3><p>HTTPS прячет только содержимое. Адреса, порты, время и размер видны всем по дороге. По ним защитник находит подозрительное, а любопытный узнаёт, какие сайты вы открываете.</p>
<p>Адрес отправителя пишет сам отправитель. Проверить его по одному пакету нельзя, поэтому <b>IP-адрес не доказывает личность</b>.</p>`,
X`import struct, ipaddress

# заголовок IP (20 байт) и начало TCP, как их видит Wireshark
raw = bytes.fromhex("450000340001000040060000c0a8010a5db8d822" "c35001bb00000001000000005002ffff00000000")

ver_len, _, total, _, _, ttl, proto, _, src, dst = struct.unpack("!BBHHHBBH4s4s", raw[:20])
print("версия IP:", ver_len >> 4, " длина:", total, " TTL:", ttl)
print("протокол:", {6: "TCP", 17: "UDP", 1: "ICMP"}[proto])
print(ipaddress.ip_address(src), "->", ipaddress.ip_address(dst))

sport, dport = struct.unpack("!HH", raw[20:24])
flags = raw[33]
names = [n for bit, n in ((1, "FIN"), (2, "SYN"), (4, "RST"), (16, "ACK")) if flags & bit]
print("порты:", sport, "->", dport, " флаги:", names)`,
X`<p><code>struct.unpack</code> режет байты по описанию: B — один байт, H — два, 4s — четыре байта подряд. Знак <code>!</code> означает сетевой порядок: старший байт первым.</p><p>Флаг SYN без ACK — это просьба начать разговор. Много SYN на разные порты с одного адреса похоже на сканирование.</p><p>TTL уменьшается на каждом маршрутизаторе. По нему примерно видно, сколько шагов прошёл пакет.</p>`,
['Считать, что HTTPS прячет и то, с каким сайтом вы связались.','Доверять адресу отправителя как паспорту.','Забывать про порядок байт: 01 bb — это 443, а не 47873.'],
[['Что не скрывает HTTPS?',['Пароль в форме','Адрес сервера','Текст страницы'],1,'Адрес нужен маршрутизаторам, иначе пакет не дойдёт.'],['Пакет только с флагом SYN — это',['просьба о соединении','конец разговора','ошибка'],0,'С SYN начинается рукопожатие TCP.']],
[X`Напишите <code>ports(raw)</code>: для пакета с заголовком IP ровно 20 байт верните пару (порт отправителя, порт получателя).`,
X`import struct

def ports(raw):
    return (0, 0)

print(ports(bytes(20) + bytes.fromhex("c35001bb")))`,
X`assert ports(bytes(20) + bytes.fromhex("c35001bb")) == (50000, 443), "Порты лежат сразу после 20 байт: два числа по 2 байта"
assert ports(bytes(20) + bytes.fromhex("00351f90") + b"xx") == (53, 8080), "Берите ровно 4 байта после заголовка"`,
X`import struct

def ports(raw):
    return struct.unpack("!HH", raw[20:24])

print(ports(bytes(20) + bytes.fromhex("c35001bb")))`]],
['segment','Делим сеть на части',['net-ip','net-firewall'],X`<p>В плоской сети все видят всех: взломали принтер — добрались до бухгалтерии. <b>Сегментация</b> делит сеть на отсеки, как корабль на переборки. Пробоина в одном не топит остальные.</p>
<h3>Как делят</h3><ul><li><b>Подсети и VLAN</b>: сотрудники, серверы, гости, камеры — отдельно.</li><li><b>Правила между ними</b>: по умолчанию запрещено, открыто только нужное.</li><li><b>DMZ</b>: отсек для того, что видно из интернета. Веб-сервер там, база — глубже.</li><li><b>Zero trust</b>: даже внутри сети каждый запрос проверяют, место само по себе прав не даёт.</li></ul>
<h3>Маска подсети</h3><p><code>10.0.20.0/24</code>: первые 24 бита — номер сети, остальные 8 — номер устройства. Всего 256 адресов, из них два служебных, для устройств остаётся 254. Каждый лишний бит маски делит сеть пополам.</p>
<p>Хороший вопрос для проверки: «Если взломают этот компьютер, куда с него можно попасть?» Если ответ «куда угодно», сегментации нет.</p>`,
X`import ipaddress as ip

net = ip.ip_network("10.0.0.0/16")
zones = dict(zip(["сотрудники", "серверы", "база", "гости", "камеры"], net.subnets(new_prefix=24)))
for name, n in zones.items():
    print(f"{name:11} {n}  устройств: {n.num_addresses - 2}")

allow = {("сотрудники", "серверы", 443), ("серверы", "база", 5432)}

def zone(addr):
    return next(n for n, z in zones.items() if ip.ip_address(addr) in z)

def can(src, dst, port):
    return (zone(src), zone(dst), port) in allow

for a, b, p in [("10.0.0.7", "10.0.1.5", 443), ("10.0.0.7", "10.0.2.9", 5432),
                ("10.0.4.3", "10.0.1.5", 443), ("10.0.1.5", "10.0.2.9", 5432)]:
    print(f"{zone(a):11} -> {zone(b):8} :{p}  {'можно' if can(a, b, p) else 'ЗАПРЕЩЕНО'}")`,
X`<p>Сотрудник открывает сайт, но к базе напрямую не попадает: туда ходит только сервер. Камера не достаёт ни до чего, хотя её взламывают чаще всего.</p><p>Обратите внимание: список <code>allow</code> хранит разрешения, а не запреты. Забытая строка здесь значит «не работает», а не «открыто всем». Это безопасная ошибка.</p>`,
['Держать гостевой Wi-Fi в одной сети с рабочими компьютерами.','Писать запреты вместо разрешений: про что-нибудь забудете.','Делить сеть и тут же разрешать всё между частями.'],
[['Сколько устройств помещается в /24?',['254','256','24'],0,'Из 256 адресов два служебных: номер сети и общий.'],['Где должна стоять база сайта?',['Рядом с сайтом в DMZ','В отдельном закрытом отсеке','В гостевой сети'],1,'К базе пускают только сервер приложения.']],
[X`Напишите <code>reach(start, links)</code>. <code>links</code> — список разрешённых пар «откуда, куда». Верните множество всех отсеков, куда взломщик дойдёт из <code>start</code> <b>по цепочке</b>, без самого <code>start</code>.`,
X`def reach(start, links):
    return {b for a, b in links if a == start}

print(reach("гости", [("гости", "принтер"), ("принтер", "офис")]))`,
X`assert reach("a", [("a", "b"), ("b", "c"), ("d", "a")]) == {"b", "c"}, "Нужна вся цепочка: из a в b, а оттуда в c"
assert reach("a", [("a", "b"), ("b", "a")]) == {"b"}, "Круг не должен зациклить программу, сам start не считаем"
assert reach("x", [("a", "b")]) == set(), "Из x дорог нет"`,
X`def reach(start, links):
    seen, todo = {start}, [start]
    while todo:
        here = todo.pop()
        for a, b in links:
            if a == here and b not in seen:
                seen.add(b)
                todo.append(b)
    return seen - {start}

print(reach("гости", [("гости", "принтер"), ("принтер", "офис")]))`]],
['mail','DNS и почта: чтобы не притворялись вами',['net-dns','phishing'],X`<p>В обычном письме поле «От кого» можно написать любое. Чтобы чужие не слали письма от вашего имени, владелец домена кладёт в DNS три записи.</p>
<div class="tb"><table><tr><th>Запись</th><th>На какой вопрос отвечает</th></tr><tr><td>SPF</td><td>С каких серверов можно слать почту этого домена?</td></tr><tr><td>DKIM</td><td>Подписано ли письмо ключом домена и не меняли ли его?</td></tr><tr><td>DMARC</td><td>Что делать, если проверки не прошли, и куда слать отчёты?</td></tr></table></div>
<p>DMARC требует ещё и <b>совпадения</b>: домен, прошедший SPF или DKIM, должен быть тем же, что человек видит в поле «От». Иначе мошенник пройдёт SPF своего домена и покажет ваш.</p>
<h3>Три режима DMARC</h3><p><code>p=none</code> — только наблюдать, <code>p=quarantine</code> — в спам, <code>p=reject</code> — не принимать. Начинают с none, читают отчёты, находят забытые рассылки и усиливают.</p>
<h3>Опасности самого DNS</h3><p>Обычный ответ DNS никем не подписан. DNSSEC добавляет подпись, DoH и DoT прячут запросы от посторонних. Ещё одна беда — <b>забытая запись</b>: поддомен указывает на удалённый облачный сервис, и его имя может занять чужой человек.</p>`,
X`dns = {
    "shop.example": {"spf": {"203.0.113.10", "203.0.113.11"}, "dmarc": "reject"},
    "evil.example": {"spf": {"198.51.100.66"}, "dmarc": "none"},
    "old.example": {"spf": set(), "dmarc": "none"},
}

def check(mail):
    d = dns[mail["from"]]
    spf = mail["ip"] in dns[mail["envelope"]]["spf"] and mail["envelope"] == mail["from"]
    dkim = mail.get("dkim") == mail["from"]
    if spf or dkim:
        return "принять"
    return {"reject": "отклонить", "quarantine": "в спам", "none": "принять, записать в отчёт"}[d["dmarc"]]

mails = [
    {"from": "shop.example", "envelope": "shop.example", "ip": "203.0.113.10"},
    {"from": "shop.example", "envelope": "evil.example", "ip": "198.51.100.66"},
    {"from": "shop.example", "envelope": "news.example", "ip": "192.0.2.5", "dkim": "shop.example"},
    {"from": "old.example", "envelope": "evil.example", "ip": "198.51.100.66"},
]
dns["news.example"] = {"spf": {"192.0.2.5"}, "dmarc": "none"}
for m in mails:
    print(f"От {m['from']:13} с {m['ip']:14} -> {check(m)}")`,
X`<p>Второе письмо прошло SPF, но для чужого домена evil.example. Человек увидел бы shop.example, поэтому DMARC его отклоняет.</p><p>Третье отправила служба рассылок. Её адреса нет в SPF магазина, зато есть подпись DKIM магазина, и этого хватает.</p><p>У old.example стоит <code>p=none</code>, и подделка доходит. Даже домену, с которого почту не шлют, нужны записи: пустой SPF и reject.</p>`,
['Поставить p=none и забыть: подделки продолжают доходить.','Сразу включить p=reject и потерять свои же рассылки.','Считать, что письмо с пройденными SPF и DKIM честное: мошенник настроит их для своего домена.'],
[['Письмо прошло SPF чужого домена, а в «От» стоит ваш. DMARC',['пропустит','увидит несовпадение','не проверяет это'],1,'Домены обязаны совпасть.'],['С какого режима начинают?',['none','reject','Без записи'],0,'Сначала смотрят отчёты, потом усиливают.']],
[X`Напишите <code>policy(txt)</code>: из строки DMARC вроде <code>"v=DMARC1; p=reject; rua=mailto:a@b"</code> верните значение <code>p</code>. Если это не DMARC или <code>p</code> нет, верните <code>None</code>.`,
X`def policy(txt):
    return None

print(policy("v=DMARC1; p=reject; rua=mailto:a@b"))`,
X`assert policy("v=DMARC1; p=reject; rua=mailto:a@b") == "reject"
assert policy("v=DMARC1;p=none") == "none", "Пробела после точки с запятой может не быть"
assert policy("v=DMARC1; sp=reject; p=quarantine") == "quarantine", "sp — это правило для поддоменов, а не p"
assert policy("v=spf1 -all") is None, "Это SPF, а не DMARC"
assert policy("v=DMARC1; rua=mailto:a@b") is None, "p не указан"`,
X`def policy(txt):
    tags = dict(x.strip().split("=", 1) for x in txt.split(";") if "=" in x)
    if tags.get("v") != "DMARC1":
        return None
    return tags.get("p")

print(policy("v=DMARC1; p=reject; rua=mailto:a@b"))`]],
['rules','Правила экрана и поиск вторжений',['net-firewall'],X`<p><b>Межсетевой экран</b> читает правила сверху вниз и берёт первое подходящее. В самом низу всегда стоит «запретить всё остальное».</p>
<h3>Из-за чего правила перестают работать</h3><ul><li><b>Затенение</b>: широкое правило сверху перекрывает точное снизу, и нижнее никогда не сработает.</li><li><b>«Временное» разрешение</b>, которое живёт три года.</li><li><b>any → any</b>, добавленное, «чтобы заработало».</li></ul>
<p>Поэтому у каждого правила пишут, зачем оно, кто просил и до какого числа.</p>
<h3>Исходящие соединения тоже важны</h3><p>Почти любой вирус звонит хозяину <b>изнутри</b>. Сервер базы не должен сам ходить в интернет. Запрет исходящих ломает атаку даже после взлома.</p>
<h3>IDS и IPS</h3><p>IDS смотрит на трафик и поднимает тревогу, IPS ещё и блокирует. Ищут двумя способами: по <b>приметам</b> известных атак и по <b>отклонению</b> от обычного. Первый точен, но слеп к новому, второй видит новое, но чаще ошибается.</p>`,
X`import ipaddress as ip

rules = [
    ("разрешить", "10.0.0.0/8", 443, "сайт для сотрудников"),
    ("запретить", "10.0.4.0/24", 443, "камерам сайт не нужен"),
    ("разрешить", "10.0.9.5/32", 22, "вход администратора"),
    ("запретить", "0.0.0.0/0", None, "всё остальное"),
]

def decide(src, port):
    for n, (act, net, p, why) in enumerate(rules, 1):
        if ip.ip_address(src) in ip.ip_network(net) and p in (None, port):
            return f"{act} (правило {n}: {why})"

for src, port in [("10.0.1.7", 443), ("10.0.4.20", 443), ("10.0.9.5", 22), ("10.0.1.7", 22)]:
    print(f"{src:10} :{port:<4} {decide(src, port)}")

print()
for i, (_, net, p, why) in enumerate(rules):
    for j in range(i):
        big = ip.ip_network(rules[j][1])
        if ip.ip_network(net).subnet_of(big) and rules[j][2] in (None, p):
            print(f"Правило {i + 1} «{why}» никогда не сработает: его перекрыло правило {j + 1}")`,
X`<p>Камера 10.0.4.20 получила доступ, хотя запрет написан. Правило 1 шире и стоит выше, до правила 2 дело не доходит. Проверка в конце нашла ошибку сама. Лечение простое: поменять их местами.</p><p>Такой скрипт полезно запускать при каждом изменении правил.</p>`,
['Ставить точное правило ниже широкого.','Следить только за входящими соединениями.','Включить IPS на блокировку без проверки: он остановит и честных людей.'],
[['Какое правило применит экран?',['Самое строгое','Первое подходящее','Последнее'],1,'Дальше первого совпадения он не читает.'],['Зачем запрещать исходящие с сервера базы?',['Экономить трафик','Взломанный сервер не свяжется с хозяином вируса','Чтобы база тратила меньше трафика и отвечала быстрее'],1,'Без связи атака часто останавливается.']],
[X`Экран получает список событий «адрес, порт» по порядку. Напишите <code>scanners(events, limit)</code>: верните множество адресов, которые постучались <b>больше чем в</b> <code>limit</code> разных портов.`,
X`def scanners(events, limit):
    return set()

print(scanners([("a", 1), ("a", 2), ("a", 3), ("b", 80)], 2))`,
X`assert scanners([("a", 1), ("a", 2), ("a", 3), ("b", 80)], 2) == {"a"}
assert scanners([("b", 80)] * 50, 2) == set(), "Пятьдесят раз в один порт — это не сканирование портов"
assert scanners([("a", 1), ("a", 2)], 2) == set(), "Нужно строго больше limit"`,
X`def scanners(events, limit):
    seen = {}
    for src, port in events:
        seen.setdefault(src, set()).add(port)
    return {src for src, p in seen.items() if len(p) > limit}

print(scanners([("a", 1), ("a", 2), ("a", 3), ("b", 80)], 2))`]],
['ddos','DDoS: пережить наплыв',['net-ports'],X`<p><b>DoS</b> — это когда сервис завалили работой и честные люди ждут. <b>DDoS</b> — то же самое, но с тысяч чужих заражённых устройств сразу. Данные при этом обычно не крадут, цель — чтобы сайт лежал.</p>
<div class="tb"><table><tr><th>Вид</th><th>Что кончается</th><th>Что помогает</th></tr><tr><td>Объёмная</td><td>ширина канала</td><td>защита у провайдера, CDN</td></tr><tr><td>На протокол, SYN flood</td><td>таблица соединений</td><td>SYN cookies, экран</td></tr><tr><td>На приложение</td><td>процессор, база</td><td>лимиты, кэш, проверка на робота</td></tr></table></div>
<p>Первую атаку на своём сервере не отбить: канал забит раньше, чем пакеты дойдут до вас. Поэтому договорённость с провайдером или CDN нужна <b>заранее</b>.</p>
<h3>Ограничение частоты</h3><p>Самый простой приём для сайта — ведро жетонов. У каждого клиента ведро, жетоны капают с постоянной скоростью. Запрос забирает жетон, нет жетона — ответ 429 «слишком часто». Короткий всплеск пройдёт, долгий поток — нет.</p>
<p>Дорогие действия (поиск, вход, отчёт) ограничивают строже дешёвых.</p>`,
X`class Bucket:
    def __init__(self, rate, size):
        self.rate, self.size = rate, size
        self.tokens, self.last = size, 0.0

    def allow(self, now):
        self.tokens = min(self.size, self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False

people = {"человек": [i * 1.5 for i in range(20)],       # запрос раз в 1.5 секунды
          "робот": [i * 0.05 for i in range(600)]}       # 20 запросов в секунду
for who, times in people.items():
    b = Bucket(rate=2, size=10)
    ok = sum(b.allow(t) for t in times)
    print(f"{who:8} отправил {len(times):3}, пропущено {ok:3}, отказов {len(times) - ok}")`,
X`<p>Человек лимита не заметил. Робот за 30 секунд прислал 600 запросов, а прошло около 70: десять из полного ведра и по два в секунду.</p><p>Против тысяч адресов одного такого лимита мало: каждый по отдельности ведёт себя прилично. Тогда считают ещё и общую нагрузку, отдают готовые страницы из кэша и включают защиту провайдера.</p>`,
['Искать провайдера защиты уже во время атаки.','Блокировать по одному адресу всех за общим выходом: за ним бывает целый офис.','Забыть про настоящий адрес сервера: он виден в старых записях DNS, и атака идёт мимо CDN.'],
[['Канал забит полностью. Что поможет?',['Правило на своём сервере','Защита у провайдера или CDN','Перезагрузка'],1,'Лишнее нужно отсечь до вашего канала.'],['Код ответа «слишком часто»',['404','429','500'],1,'429 Too Many Requests.']],
[X`Напишите <code>limited(times, n, window)</code>: по списку времён запросов верните список из <code>True</code> (пропустить) и <code>False</code>. Правило: за последние <code>window</code> секунд пропущено меньше <code>n</code> запросов. Отказы не считаются. Запрос, который был ровно <code>window</code> секунд назад, уже не мешает.`,
X`def limited(times, n, window):
    return [True for t in times]

print(limited([0, 1, 2, 10], 2, 10))`,
X`assert limited([0, 1, 2, 10], 2, 10) == [True, True, False, True], "В момент 10 запрос из 0 уже вышел из окна"
assert limited([0, 0, 0], 5, 1) == [True] * 3
assert limited([0, 1, 2, 3], 1, 3) == [True, False, False, True], "Отказы не должны продлевать запрет"`,
X`def limited(times, n, window):
    passed, out = [], []
    for t in times:
        recent = [p for p in passed if t - p < window]
        ok = len(recent) < n
        if ok:
            passed.append(t)
        out.append(ok)
    return out

print(limited([0, 1, 2, 10], 2, 10))`]]
],X`<h2>Проверьте свою сеть</h2><ul><li>Гости, камеры и рабочие компьютеры в разных сетях.</li><li>Из интернета открыто только то, что вы можете назвать и объяснить.</li><li>У домена есть SPF, DKIM и DMARC, и режим не none.</li><li>Серверам запрещены лишние исходящие соединения.</li><li>Есть план на случай DDoS и телефон провайдера.</li></ul><p>Команды и порты собраны в <a href="#cheat-net">шпаргалке по сетям</a>. Дальше: <a href="#klin">полный урок по Linux</a>.</p>`);

K('klin','Linux-сервер','Сервер, который трудно взломать','Пять тем о том, как защитник смотрит на Linux: права, вход по SSH, журналы, места, где прячется взломщик, и контроль изменений.',[
['perm','Права: кто что может',['perms','lx-special'],X`<p>У каждого файла есть <b>хозяин</b>, <b>группа</b> и все остальные. Каждому из трёх записано, можно ли читать (r, 4), менять (w, 2) и запускать (x, 1). Числа складывают: 6 — читать и менять, 5 — читать и запускать.</p>
<div class="tb"><table><tr><th>Права</th><th>Числом</th><th>Для чего</th></tr><tr><td>-rw-------</td><td>600</td><td>ключи, пароли</td></tr><tr><td>-rw-r--r--</td><td>644</td><td>обычные файлы</td></tr><tr><td>-rwxr-xr-x</td><td>755</td><td>программы, папки</td></tr><tr><td>-rwxrwxrwx</td><td>777</td><td>почти всегда ошибка</td></tr></table></div>
<p>Для папки x значит «войти», а w — «создавать и удалять внутри». Поэтому файл только для чтения всё равно удалят, если папка открыта на запись.</p>
<h3>Особые биты</h3><ul><li><b>SUID</b> (4000): программа работает с правами хозяина файла. Хозяин root — значит, с правами root. Нужен единицам, например <code>passwd</code>.</li><li><b>SGID</b> (2000): то же для группы.</li><li><b>Sticky</b> (1000): в общей папке удалить можно только своё. Так устроен <code>/tmp</code>.</li></ul>
<p>Лишний SUID — самая частая дорога от обычного пользователя к root.</p>`,
X`import stat

files = {
    "/usr/bin/passwd": 0o104755, "/home/anna/.ssh/id_ed25519": 0o100644, "/etc/shadow": 0o100640,
    "/var/www/config.php": 0o100666, "/opt/backup.sh": 0o100777, "/usr/local/bin/find2": 0o104755, "/tmp": 0o041777,
}
known_suid = {"/usr/bin/passwd", "/usr/bin/sudo"}

for path, mode in files.items():
    notes = []
    if stat.S_ISREG(mode) and mode & stat.S_IWOTH:
        notes.append("менять может кто угодно")
    if mode & stat.S_ISUID and path not in known_suid:
        notes.append("неизвестный SUID")
    if "/.ssh/id_" in path and mode & 0o077:
        notes.append("закрытый ключ виден другим")
    print(f"{stat.filemode(mode)} {stat.S_IMODE(mode):04o} {path:28} {'; '.join(notes) or 'хорошо'}")`,
X`<p>Скрипт нашёл четыре беды. Самая тихая — <code>/opt/backup.sh</code> с правами 777. Если его по расписанию запускает root, любой пользователь допишет туда свою строчку и получит root.</p><p>На настоящем сервере SUID-файлы ищут командой <code>find / -perm -4000 -type f</code>, а открытые на запись — <code>find / -perm -0002 -type f</code>.</p>`,
['Лечить любую ошибку доступа командой chmod 777.','Проверять права файла и забывать про права папки.','Запускать от root скрипт, который могут менять другие.'],
[['Права 640 значат:',['хозяин rw, группа r, остальные ничего','хозяин rwx, группа rw, остальные только r','хозяин rwx, группа r'],0,'6 = 4+2, 4 = чтение, 0 = ничего.'],['Чем опасен SUID root?',['Программу сможет удалить или изменить любой человек','Программа работает с правами root у любого','Файл нельзя удалить'],1,'Ошибка в такой программе сразу даёт root.']],
[X`Напишите <code>octal(text)</code>: переведите запись вроде <code>"rwxr-x---"</code> в число-строку <code>"750"</code>.`,
X`def octal(text):
    return "000"

print(octal("rwxr-x---"))`,
X`assert octal("rwxr-x---") == "750"
assert octal("rw-r--r--") == "644"
assert octal("---------") == "000"
assert octal("--x-w-r--") == "124", "x = 1, w = 2, r = 4"`,
X`def octal(text):
    val = {"r": 4, "w": 2, "x": 1, "-": 0}
    return "".join(str(sum(val[c] for c in text[i:i + 3])) for i in (0, 3, 6))

print(octal("rwxr-x---"))`]],
['ssh','Вход по SSH без сюрпризов',['lx-ssh','lx-hard'],X`<p>SSH — дверь к серверу. В неё стучат роботы со всего мира, уже в первые минуты после запуска. Правильная дверь открывается ключом, а не паролем.</p>
<h3>Как работает ключ</h3><p>У вас закрытый ключ, на сервере — открытый. Сервер даёт случайное задание, вы подписываете его закрытым ключом. Сам ключ по сети не едет, поэтому украсть его из трафика нельзя.</p>
<h3>Что настроить в sshd_config</h3><div class="tb"><table><tr><th>Строка</th><th>Зачем</th></tr><tr><td>PasswordAuthentication no</td><td>нет паролей — нечего подбирать</td></tr><tr><td>PermitRootLogin no</td><td>видно, кто именно вошёл</td></tr><tr><td>AllowUsers anna oleg</td><td>остальным нельзя вовсе</td></tr><tr><td>MaxAuthTries 3</td><td>меньше попыток за раз</td></tr></table></div>
<p>Перед перезапуском проверьте настройку командой <code>sshd -t</code> и <b>не закрывайте старое окно</b>, пока не вошли в новом. Иначе запрёте сами себя.</p>
<p>Другой порт уменьшает шум в журнале, но защитой не считается: его найдут сканированием.</p>
<h3>Закрытый ключ</h3><p>Храните его с паролем и правами 600. Уволился человек — удалите его строку из <code>authorized_keys</code> на всех серверах.</p>`,
X`config = """
Port 22
PermitRootLogin yes
#PasswordAuthentication no
PubkeyAuthentication yes
MaxAuthTries 6
X11Forwarding yes
PasswordAuthentication yes
PasswordAuthentication no
"""
best = {"permitrootlogin": "no", "passwordauthentication": "no", "x11forwarding": "no", "pubkeyauthentication": "yes"}

real = {}
for line in config.splitlines():
    line = line.strip()
    if line and not line.startswith("#"):
        key, value = line.split(None, 1)
        real.setdefault(key.lower(), value.lower())      # sshd берёт первое значение

for key, want in best.items():
    now = real.get(key, "не задано")
    print(f"{'хорошо ' if now == want else 'ИСПРАВИТЬ'} {key}: сейчас {now}, нужно {want}")
if int(real.get("maxauthtries", 6)) > 3:
    print("ИСПРАВИТЬ maxauthtries: сейчас", real["maxauthtries"], "нужно 3 или меньше")`,
X`<p>В файле есть строка <code>PasswordAuthentication no</code>, и глазами кажется, что пароли выключены. Но sshd берёт <b>первое</b> значение, а выше стоит yes. Поэтому проверяют не файл, а итог: <code>sshd -T</code> печатает настройки, которые действуют на самом деле.</p>`,
['Закрыть единственное окно до проверки нового входа.','Считать смену порта защитой.','Скопировать закрытый ключ на сервер: там должен лежать только открытый.'],
[['Что лежит на сервере?',['Закрытый ключ','Открытый ключ','Оба'],1,'Закрытый никогда не покидает ваш компьютер.'],['Какая команда покажет действующие настройки?',['cat sshd_config','sshd -T','ssh -v'],1,'Она учитывает порядок и подключённые файлы.']],
[X`Напишите <code>who(keys, left)</code>. <code>keys</code> — текст файла authorized_keys, где в конце каждой строки стоит имя вида <code>anna@laptop</code>. <code>left</code> — множество уволенных. Верните список строк, которые нужно <b>оставить</b>, без пустых и без комментариев.`,
X`def who(keys, left):
    return keys.splitlines()

print(who("ssh-ed25519 AAA anna@laptop\nssh-ed25519 BBB ivan@pc", {"ivan"}))`,
X`t = "# ключи\nssh-ed25519 AAA anna@laptop\n\nssh-ed25519 BBB ivan@pc\nssh-rsa CCC ivanna@pc"
assert who(t, {"ivan"}) == ["ssh-ed25519 AAA anna@laptop", "ssh-rsa CCC ivanna@pc"], "ivan и ivanna — разные люди; пустые строки и # убрать"
assert who(t, set()) == [l for l in t.split("\n") if l.startswith("ssh")]`,
X`def who(keys, left):
    out = []
    for line in keys.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        user = line.split()[-1].split("@")[0]
        if user not in left:
            out.append(line)
    return out

print(who("ssh-ed25519 AAA anna@laptop\nssh-ed25519 BBB ivan@pc", {"ivan"}))`]],
['logs','Читаем журналы',['logs','lx-text','lx-hunt'],X`<p>Журнал — это видеокамера сервера. Каждая строка отвечает на вопросы: когда, кто, откуда, что сделал и чем кончилось.</p>
<div class="tb"><table><tr><th>Где</th><th>Что там</th></tr><tr><td>/var/log/auth.log или secure</td><td>входы, sudo</td></tr><tr><td>/var/log/nginx/access.log</td><td>запросы к сайту</td></tr><tr><td>journalctl -u ssh</td><td>журнал одной службы</td></tr><tr><td>last, lastb</td><td>удачные и неудачные входы</td></tr></table></div>
<h3>На что смотреть</h3><ul><li>Много неудач, а потом <b>удача</b> с того же адреса — подбор сработал.</li><li>Вход в непривычное время или из новой страны.</li><li><code>sudo</code> от того, кто им обычно не пользуется.</li><li>Дыра во времени: журнал молчит там, где раньше шёл поток.</li></ul>
<p>Взломщик с правами root сотрёт следы. Поэтому журналы сразу копируют на <b>другой сервер</b>, куда с этого можно только добавлять.</p>
<p>И следите за часами: если время на серверах разное, событие по порядку не собрать. Для этого есть NTP.</p>`,
X`import re
from collections import Counter

log = """Dec 24 03:10:01 web sshd[811]: Failed password for root from 198.51.100.7 port 4001 ssh2
Dec 24 03:10:03 web sshd[811]: Failed password for root from 198.51.100.7 port 4002 ssh2
Dec 24 03:10:04 web sshd[812]: Failed password for invalid user admin from 198.51.100.7 port 4003 ssh2
Dec 24 03:10:09 web sshd[813]: Accepted password for oleg from 198.51.100.7 port 4004 ssh2
Dec 24 09:00:12 web sshd[900]: Failed password for anna from 10.0.0.5 port 5001 ssh2
Dec 24 09:00:20 web sshd[900]: Accepted publickey for anna from 10.0.0.5 port 5001 ssh2
Dec 24 09:05:00 web sudo:     oleg : TTY=pts/0 ; USER=root ; COMMAND=/usr/bin/cat /etc/shadow"""

pat = re.compile(r"^(\w+ +\d+ [\d:]+) .*(Failed|Accepted) (\w+) for (?:invalid user )?(\S+) from (\S+)")
fails = Counter()
for line in log.splitlines():
    m = pat.search(line)
    if not m:
        if "COMMAND=" in line and "/etc/shadow" in line:
            print("ТРЕВОГА: чтение хешей паролей ->", line.split("sudo:")[1].split(":")[0].strip())
        continue
    when, result, how, user, ip = m.groups()
    if result == "Failed":
        fails[ip] += 1
    elif fails[ip] >= 3:
        print(f"ТРЕВОГА: {when} вошёл {user} с {ip} после {fails[ip]} неудач, способ: {how}")
    else:
        print(f"обычный вход: {when} {user} с {ip}, способ: {how}")`,
X`<p>Анна ошиблась один раз и вошла ключом — это жизнь. Олег вошёл <b>паролем</b> в три часа ночи с адреса, который только что подбирал чужие имена. А в девять утра от имени Олега прочитали файл с хешами паролей. Вместе это уже взлом.</p><p>Каждая строка по отдельности скучна. Историю рассказывает их порядок.</p>`,
['Смотреть только на неудачные входы: взлом — это удачный.','Хранить журналы лишь на самом сервере.','Записывать в журнал пароли и токены.'],
[['Что тревожнее?',['100 неудачных входов с разных адресов за день','3 неудачных и удачный с того же адреса','1 неудачный'],1,'Подбор, который удался, уже внутри.'],['Зачем слать журналы на другой сервер?',['Чтобы экономить место','Взломщик не сможет их стереть','Так быстрее'],1,'Там у него нет прав.']],
[X`Журнал сайта: строки вида <code>"IP код адрес"</code>. Напишите <code>probing(lines, n)</code>: верните список адресов IP по алфавиту, у которых <code>n</code> или больше ответов 404 на <b>разные</b> страницы. Так ищут забытые файлы.`,
X`def probing(lines, n):
    return []

print(probing(["1.1.1.1 404 /admin", "1.1.1.1 404 /.env", "2.2.2.2 200 /"], 2))`,
X`assert probing(["1.1.1.1 404 /admin", "1.1.1.1 404 /.env", "2.2.2.2 200 /"], 2) == ["1.1.1.1"]
assert probing(["3.3.3.3 404 /a"] * 5, 2) == [], "Одна и та же битая ссылка — не поиск"
assert probing(["b 404 /1", "b 404 /2", "a 404 /1", "a 404 /2"], 2) == ["a", "b"], "По алфавиту"`,
X`def probing(lines, n):
    pages = {}
    for line in lines:
        ip, code, page = line.split()
        if code == "404":
            pages.setdefault(ip, set()).add(page)
    return sorted(ip for ip, p in pages.items() if len(p) >= n)

print(probing(["1.1.1.1 404 /admin", "1.1.1.1 404 /.env", "2.2.2.2 200 /"], 2))`]],
['persist','Где прячется взломщик',['lx-cron','lx-hunt','lx-proc'],X`<p>Взломщику мало войти один раз. Он хочет вернуться после перезагрузки и смены пароля. Это называется <b>закрепление</b>. Мест для этого немного, и все их можно проверить.</p>
<div class="tb"><table><tr><th>Место</th><th>Как посмотреть</th></tr><tr><td>Расписание cron</td><td>crontab -l, /etc/cron.d, /var/spool/cron</td></tr><tr><td>Службы systemd</td><td>systemctl list-unit-files --state=enabled</td></tr><tr><td>Таймеры</td><td>systemctl list-timers</td></tr><tr><td>Ключи SSH</td><td>~/.ssh/authorized_keys у всех</td></tr><tr><td>Настройки оболочки</td><td>~/.bashrc, /etc/profile.d</td></tr><tr><td>Новые пользователи</td><td>/etc/passwd, особенно с UID 0</td></tr></table></div>
<h3>Приметы чужого</h3><ul><li>запуск из <code>/tmp</code>, <code>/dev/shm</code> или папки с точкой в начале;</li><li>скачал и сразу выполнил: <code>curl … | sh</code>;</li><li>команда спрятана в base64;</li><li>имя почти как у системного: <code>kworkerd</code>, <code>systemd-udpate</code>.</li></ul>
<p>Лучше всего помогает <b>образец</b>: список того, что было на чистом сервере. Тогда чужое видно по разнице.</p>`,
X`import re

baseline = {"/usr/sbin/logrotate /etc/logrotate.conf", "/opt/backup.sh"}
cron = [
    ("root", "0 3 * * *", "/usr/sbin/logrotate /etc/logrotate.conf"),
    ("root", "0 4 * * *", "/opt/backup.sh"),
    ("www-data", "*/5 * * * *", "/dev/shm/.x/kworkerd"),
    ("oleg", "@reboot", "echo Y3VybCBldmls | base64 -d | sh"),
    ("anna", "0 9 * * 1", "/home/anna/report.sh"),
]
signs = {r"^/(tmp|dev/shm|var/tmp)/": "запуск из временной папки", r"/\.\w": "скрытая папка",
         r"base64 (-d|--decode)": "спрятанная команда", r"(curl|wget).*\|\s*(ba)?sh": "скачать и выполнить"}

for user, when, cmd in cron:
    if cmd in baseline:
        continue
    found = [why for rx, why in signs.items() if re.search(rx, cmd)]
    level = "ТРЕВОГА" if found else "проверить"
    print(f"{level}: {user}, {when}: {cmd}\n    {', '.join(found) or 'новое задание, примет нет'}")

passwd = ["root:x:0:0", "anna:x:1000:1000", "sync2:x:0:0"]
print("С правами root:", [l.split(":")[0] for l in passwd if l.split(":")[2] == "0"])`,
X`<p>Задание Анны, скорее всего, честное, но в образце его нет, поэтому спросите её. А <code>sync2</code> — второй пользователь с номером 0. Для Linux он и есть root, как бы его ни звали.</p><p>Нашли чужое — не удаляйте сразу. Сначала скопируйте для расследования и поищите остальное: закладок обычно несколько.</p>`,
['Удалить одну закладку и успокоиться.','Проверять cron только у root.','Не иметь образца чистой системы.'],
[['Пользователь с UID 0 и именем backup — это',['обычный пользователь','ещё один root','гость'],1,'Права даёт номер, а не имя.'],['Нашли закладку. Первый шаг?',['Сразу удалить её и перезагрузить сервер','Сохранить копию и искать остальные','Перезагрузить'],1,'Иначе пропадут следы.']],
[X`Напишите <code>diff(old, new)</code>. Оба — словари «служба: команда». Верните словарь с тремя <b>отсортированными</b> списками имён: <code>"new"</code>, <code>"gone"</code>, <code>"changed"</code>.`,
X`def diff(old, new):
    return {"new": [], "gone": [], "changed": []}

print(diff({"ssh": "a", "web": "b"}, {"ssh": "a", "web": "c", "x": "d"}))`,
X`assert diff({"ssh": "a", "web": "b"}, {"ssh": "a", "web": "c", "x": "d"}) == {"new": ["x"], "gone": [], "changed": ["web"]}
assert diff({"a": 1, "b": 2}, {}) == {"new": [], "gone": ["a", "b"], "changed": []}`,
X`def diff(old, new):
    return {
        "new": sorted(new.keys() - old.keys()),
        "gone": sorted(old.keys() - new.keys()),
        "changed": sorted(k for k in old.keys() & new.keys() if old[k] != new[k]),
    }

print(diff({"ssh": "a", "web": "b"}, {"ssh": "a", "web": "c", "x": "d"}))`]],
['integrity','Контроль изменений',['hash','lx-hard','lx-pkg'],X`<p>Как узнать, что программу <code>ls</code> не подменили? Снять <b>отпечатки</b> всех важных файлов на чистой системе и потом сверять. Меняется хотя бы один байт — меняется весь хеш.</p>
<h3>Готовые средства</h3><ul><li><b>AIDE</b>, <b>Tripwire</b> — хранят отпечатки и сообщают о различиях;</li><li><code>dpkg -V</code>, <code>rpm -Va</code> — сверяют программы с тем, что было в пакете;</li><li><b>auditd</b> — записывает, кто и когда трогал файл.</li></ul>
<h3>Где хранить отпечатки</h3><p>Не на том же сервере в открытом виде: взломщик подменит файл и пересчитает хеш. Держите список на другой машине или подпишите ключом, которого на сервере нет.</p>
<h3>Обновления тоже меняют файлы</h3><p>Поэтому порядок такой: проверили, обновили, сняли новые отпечатки. Иначе после каждого обновления придёт сотня тревог, и их перестанут читать.</p>
<p>Следить за всем подряд не нужно. Хватит программ, настроек в <code>/etc</code>, ключей и файлов сайта. Журналы меняются постоянно, их исключают.</p>`,
X`import hashlib, hmac, json

def snap(files):
    return {p: hashlib.sha256(data).hexdigest() for p, data in files.items()}

def sign(s, key):
    return hmac.new(key, json.dumps(s, sort_keys=True).encode(), "sha256").hexdigest()

key = b"klyuch-hranitsya-na-drugoy-mashine"
clean = {"/bin/ls": b"ELF nastoyashchiy ls", "/etc/passwd": b"root:x:0:0", "/var/www/index.php": b"<?php echo 1;"}
base = snap(clean)
mark = sign(base, key)

now = dict(clean)
now["/bin/ls"] = b"ELF nastoyashchiy lS"            # один изменённый знак
now["/var/www/up.php"] = b"<?php /* chuzhoy fayl */"

print("Список отпечатков цел:", hmac.compare_digest(mark, sign(base, key)))
cur = snap(now)
for p in sorted(base.keys() | cur.keys()):
    if base.get(p) != cur.get(p):
        state = "новый" if p not in base else "пропал" if p not in cur else "изменён"
        print(f"{state:8} {p}")

base["/bin/ls"] = cur["/bin/ls"]                     # взломщик подправил сам список
print("После подмены списка:", hmac.compare_digest(mark, sign(base, key)))`,
X`<p>Изменилась одна буква, и отпечаток стал другим. Новый файл в папке сайта — частый признак взлома: так оставляют чёрный ход.</p><p>Последняя строка показывает, зачем нужна подпись. Взломщик исправил список, но ключа у него нет, и подмена видна.</p>`,
['Хранить список отпечатков рядом с файлами без подписи.','Следить за журналами и временными файлами и утонуть в тревогах.','Снять образец с уже взломанной системы.'],
[['Когда снимать отпечатки?',['Сразу после взлома, чтобы увидеть, что изменилось','На чистой системе и после обновлений','Раз в год'],1,'Образец должен быть заведомо хорошим.'],['Зачем подпись списку?',['Чтобы он был короче','Чтобы заметить подмену самого списка','Чтобы список нельзя было прочитать чужим'],1,'Без неё взломщик просто пересчитает хеши.']],
[X`Напишите <code>verify(text, files)</code>. <code>text</code> — вывод <code>sha256sum</code>: строки «хеш, два пробела, имя». <code>files</code> — словарь «имя: байты». Верните список имён, у которых хеш <b>не совпал</b> или файла нет, в порядке строк.`,
X`import hashlib

def verify(text, files):
    return []

print(verify(hashlib.sha256(b"1").hexdigest() + "  a.txt", {"a.txt": b"2"}))`,
X`h = lambda b: hashlib.sha256(b).hexdigest()
assert verify(h(b"1") + "  a.txt", {"a.txt": b"2"}) == ["a.txt"]
assert verify(h(b"1") + "  a.txt\n" + h(b"2") + "  moy fayl.txt\n", {"a.txt": b"1", "moy fayl.txt": b"2"}) == [], "В имени файла бывает пробел"
assert verify(h(b"1") + "  net.txt", {}) == ["net.txt"], "Файла нет — тоже беда"`,
X`import hashlib

def verify(text, files):
    bad = []
    for line in text.splitlines():
        want, name = line.split("  ", 1)
        if name not in files or hashlib.sha256(files[name]).hexdigest() != want:
            bad.append(name)
    return bad

print(verify(hashlib.sha256(b"1").hexdigest() + "  a.txt", {"a.txt": b"2"}))`]]
],X`<h2>Проверьте свой сервер</h2><ul><li>Вход только по ключу, root по SSH не входит.</li><li>Обновления безопасности ставятся сами.</li><li>Нет файлов, которые может менять кто угодно, и незнакомых SUID.</li><li>Журналы уходят на другую машину.</li><li>Есть образец чистой системы: службы, задания, отпечатки.</li><li>Резервная копия проверена восстановлением.</li></ul><p>Команды — в <a href="#cheat-lin">шпаргалке по Linux</a>, практика — в <a href="#shell">учебном Linux</a> и на <a href="#boxes">машинах</a>.</p>`);

K('kwin','Windows и домен','Как защищают сеть на Windows','Четыре темы: журнал событий, кто кого запустил, как устроен вход в домен и как найти короткую дорогу к администратору раньше взломщика.',[
['events','Журнал событий Windows',['windows'],X`<p>Windows записывает всё важное в журнал событий. У каждого вида события свой номер, и десяток из них стоит помнить.</p>
<div class="tb"><table><tr><th>Номер</th><th>Что случилось</th><th>Когда тревога</th></tr><tr><td>4624 / 4625</td><td>вход удался / нет</td><td>много 4625, потом 4624</td></tr><tr><td>4672</td><td>вход с особыми правами</td><td>неожиданный человек</td></tr><tr><td>4688</td><td>запуск программы</td><td>странный родитель</td></tr><tr><td>4720, 4732</td><td>новый пользователь, добавлен в группу</td><td>без заявки</td></tr><tr><td>4698</td><td>новое задание по расписанию</td><td>запуск из папки пользователя</td></tr><tr><td>7045</td><td>новая служба</td><td>случайное имя</td></tr><tr><td>1102</td><td>журнал очищен</td><td>почти всегда</td></tr></table></div>
<h3>Тип входа</h3><p>У события 4624 есть поле «тип»: 2 — человек за клавиатурой, 3 — по сети, 5 — служба, 10 — удалённый рабочий стол. Служебная запись с типом 10 — плохой знак: служба за столом не сидит.</p>
<p>Запуск программ (4688) по умолчанию не записывается: его включают в политике аудита вместе с командной строкой. Подробнее пишет бесплатный <b>Sysmon</b> от Microsoft.</p>`,
X`events = [
    {"t": "02:11", "id": 4625, "user": "svc_backup", "ip": "10.0.0.44"},
    {"t": "02:11", "id": 4625, "user": "svc_backup", "ip": "10.0.0.44"},
    {"t": "02:12", "id": 4624, "user": "svc_backup", "ip": "10.0.0.44", "type": 10},
    {"t": "02:13", "id": 4720, "user": "svc_backup", "new": "helpdesk2"},
    {"t": "02:13", "id": 4732, "user": "svc_backup", "new": "helpdesk2", "group": "Administrators"},
    {"t": "02:20", "id": 1102, "user": "helpdesk2"},
    {"t": "09:01", "id": 4624, "user": "anna", "ip": "10.0.0.12", "type": 2},
]
kinds = {2: "за клавиатурой", 3: "по сети", 5: "служба", 10: "удалённый стол"}
score = 0
for e in events:
    note = ""
    if e["id"] == 4624 and e["user"].startswith("svc_") and e["type"] in (2, 10):
        note, pts = f"служебная запись вошла как человек: {kinds[e['type']]}", 40
    elif e["id"] == 4732 and e["group"] == "Administrators":
        note, pts = f"{e['new']} стал администратором", 40
    elif e["id"] == 4720:
        note, pts = f"создан пользователь {e['new']}", 15
    elif e["id"] == 1102:
        note, pts = "журнал очищен", 50
    if note:
        score += pts
        print(f"{e['t']} {e['user']:11} +{pts}: {note}")
print("Всего баллов:", score, "->", "поднять дежурного" if score >= 80 else "посмотреть утром")`,
X`<p>Одно создание пользователя — обычная работа. Но создание, права администратора и очистка журнала за девять минут ночью — это цепочка атаки. Баллы помогают не будить людей из-за каждой мелочи.</p><p>Очистка журнала не прячет саму очистку: событие 1102 остаётся первым в новом журнале. А копия на другом сервере сохранит всё.</p>`,
['Не включить запись запуска программ и узнать об этом во время расследования.','Считать вход службы через удалённый стол нормой.','Оставить маленький размер журнала: он перезапишется за час.'],
[['Событие 4625 — это',['неудачный вход','новая служба','очистка журнала'],0,'4624 — удачный, 4625 — нет.'],['Тип входа 10 у служебной записи',['норма','подозрительно','ошибка журнала'],1,'Служба не пользуется удалённым столом.']],
[X`Напишите <code>quick_admin(events, minutes)</code>. События — кортежи <code>(минута, номер, имя)</code>. Верните отсортированный список имён, которых создали (4720) и сделали администратором (4732) <b>не позже чем через</b> <code>minutes</code> минут.`,
X`def quick_admin(events, minutes):
    return []

print(quick_admin([(1, 4720, "x"), (3, 4732, "x")], 10))`,
X`assert quick_admin([(1, 4720, "x"), (3, 4732, "x")], 10) == ["x"]
assert quick_admin([(1, 4720, "x"), (30, 4732, "x")], 10) == [], "Прошло больше десяти минут"
assert quick_admin([(3, 4732, "y")], 10) == [], "y не создавали"
assert quick_admin([(0, 4720, "b"), (0, 4720, "a"), (10, 4732, "a"), (10, 4732, "b")], 10) == ["a", "b"]`,
X`def quick_admin(events, minutes):
    born, out = {}, set()
    for t, eid, name in events:
        if eid == 4720:
            born[name] = t
        elif eid == 4732 and name in born and t - born[name] <= minutes:
            out.add(name)
    return sorted(out)

print(quick_admin([(1, 4720, "x"), (3, 4732, "x")], 10))`]],
['tree','Кто кого запустил',['windows','malware'],X`<p>Взломщики любят программы, которые уже есть в Windows: <code>powershell</code>, <code>mshta</code>, <code>rundll32</code>, <code>certutil</code>. Антивирус им доверяет, ведь их сделал Microsoft. Поэтому важно не <b>что</b> запущено, а <b>кем</b> и <b>с какими словами</b>.</p>
<h3>Дерево процессов</h3><p>У каждой программы есть родитель. Обычное дерево скучное: проводник запускает браузер, браузер — свои вкладки. Word, который запускает PowerShell, — уже история.</p>
<div class="tb"><table><tr><th>Родитель</th><th>Ребёнок</th><th>Что это может быть</th></tr><tr><td>winword.exe</td><td>powershell.exe</td><td>макрос из письма</td></tr><tr><td>w3wp.exe (сайт)</td><td>cmd.exe</td><td>взломанный сайт</td></tr><tr><td>explorer.exe</td><td>svсhost.exe</td><td>подделка: настоящего запускает services.exe</td></tr></table></div>
<h3>Чем закрывают</h3><ul><li>макросы из интернета запрещены (в новых версиях Office так по умолчанию);</li><li>правила <b>ASR</b>: Office не создаёт дочерних программ;</li><li><b>AppLocker</b> или <b>WDAC</b>: запускается только разрешённое;</li><li><b>EDR</b>: программа, которая следит за деревом и может отрезать компьютер от сети.</li></ul>`,
X`procs = {  # номер: (родитель, имя, командная строка)
    4: (0, "services.exe", ""), 10: (4, "svchost.exe", "-k netsvcs"), 20: (0, "explorer.exe", ""),
    31: (20, "winword.exe", "schet.docm"), 32: (31, "powershell.exe", "-nop -w hidden -enc SQBFAFgA"),
    33: (32, "rundll32.exe", "C:\\Users\\anna\\AppData\\x.dll,Start"), 41: (20, "svchost.exe", ""), 50: (20, "chrome.exe", ""),
}
office = {"winword.exe", "excel.exe", "outlook.exe"}
shells = {"powershell.exe", "cmd.exe", "mshta.exe", "wscript.exe", "rundll32.exe"}

def path(pid):
    out = []
    while pid in procs:
        out.append(procs[pid][1])
        pid = procs[pid][0]
    return " > ".join(reversed(out))

for pid, (parent, name, cmd) in procs.items():
    p = procs.get(parent, (0, ""))[1]
    why = []
    if p in office and name in shells: why.append("документ запустил командную строку")
    if name == "svchost.exe" and p != "services.exe": why.append("поддельный svchost: не тот родитель")
    if "-enc" in cmd: why.append("команда спрятана")
    if name == "rundll32.exe" and "\\users\\" in cmd.lower(): why.append("библиотека из папки пользователя")
    if why:
        print(f"{pid}: {path(pid)}\n    {'; '.join(why)}")`,
X`<p>Настоящий <code>svchost.exe</code> всегда рождается от <code>services.exe</code>. Имя подделать легко, родителя — труднее.</p><p>Полный путь дерева сразу показывает начало: открыли документ «счёт». Значит, ищем письмо и всех, кто его получил.</p>`,
['Искать только неизвестные программы: атака идёт руками знакомых.','Смотреть на имя и не смотреть на родителя и папку.','Разрешить макросы всем из-за одного отдела.'],
[['Кто обычно запускает svchost.exe?',['explorer.exe','services.exe','winword.exe'],1,'Другой родитель — повод проверить.'],['Зачем взломщику certutil и rundll32?',['Они быстрее и не оставляют записей в журнале','Они уже есть в системе и им доверяют','Их нельзя удалить'],1,'Этот приём называют living off the land.']],
[X`Напишите <code>children(procs, pid)</code>. <code>procs</code> — словарь «номер: родитель». Верните отсортированный список <b>всех</b> потомков <code>pid</code>: детей, внуков и дальше. Их нужно остановить вместе.`,
X`def children(procs, pid):
    return sorted(p for p, parent in procs.items() if parent == pid)

print(children({1: 0, 2: 1, 3: 2}, 1))`,
X`assert children({1: 0, 2: 1, 3: 2}, 1) == [2, 3], "Внуки тоже нужны"
assert children({1: 0, 2: 1, 3: 2, 9: 0, 7: 3}, 2) == [3, 7]
assert children({1: 0}, 1) == []`,
X`def children(procs, pid):
    out = []
    for p, parent in procs.items():
        if parent == pid:
            out += [p] + children(procs, p)
    return sorted(out)

print(children({1: 0, 2: 1, 3: 2}, 1))`]],
['kerberos','Вход в домен: Kerberos',['ad','authn'],X`<p>В организации сотни компьютеров, а пароль у человека один. Проверяет его главный сервер — <b>контроллер домена</b>. Обычно это делается через Kerberos, и работает он как парк аттракционов.</p><ol><li>На входе вы один раз доказываете, кто вы, и получаете <b>браслет</b> (TGT).</li><li>По браслету в кассе берёте <b>билет</b> на нужную карусель (билет службы).</li><li>Карусель проверяет билет своим ключом и пароля не спрашивает.</li></ol>
<h3>Где это ломают</h3><div class="tb"><table><tr><th>Слабое место</th><th>В чём беда</th><th>Защита</th></tr><tr><td>Пароль службы</td><td>билет зашифрован ключом из пароля службы; слабый пароль подберут на своём компьютере</td><td>пароли от 25 знаков, управляемые записи gMSA</td></tr><tr><td>Запись krbtgt</td><td>её ключом подписаны все браслеты</td><td>менять дважды после взлома</td></tr><tr><td>Старый NTLM</td><td>хеш пароля можно использовать вместо пароля</td><td>отключать NTLM, группа Protected Users</td></tr></table></div>
<p>Билеты живут недолго, обычно до десяти часов, и требуют одинакового времени: расхождение больше пяти минут — отказ.</p>
<p>Ниже игрушечная модель. Настоящий Kerberos сложнее, но мысль та же.</p>`,
X`import hmac, json

keys = {"krbtgt": b"klyuch-domena", "files": b"klyuch-faylovogo-servera"}
users = {"anna": "parol-anny"}

def seal(data, key):
    body = json.dumps(data, sort_keys=True)
    return body, hmac.new(key, body.encode(), "sha256").hexdigest()

def opened(ticket, key, now):
    body, mac = ticket
    if not hmac.compare_digest(mac, hmac.new(key, body.encode(), "sha256").hexdigest()):
        return None, "подпись не сошлась"
    data = json.loads(body)
    return (data, "ok") if now < data["until"] else (None, "билет просрочен")

def login(user, password, now):
    return seal({"user": user, "until": now + 600}, keys["krbtgt"]) if users.get(user) == password else None

def service_ticket(tgt, service, now):
    data, why = opened(tgt, keys["krbtgt"], now)
    return seal({"user": data["user"], "until": now + 600}, keys[service]) if data else why

tgt = login("anna", "parol-anny", 0)
ticket = service_ticket(tgt, "files", 5)
print("Файловый сервер:", opened(ticket, keys["files"], 10))
print("Через 11 часов:", opened(ticket, keys["files"], 660))
forged = (ticket[0].replace("anna", "admin"), ticket[1])
print("Подделка:", opened(forged, keys["files"], 10))
gold = seal({"user": "admin", "until": 10**9}, keys["krbtgt"])
print("Украли ключ krbtgt:", opened(gold, keys["krbtgt"], 10))`,
X`<p>Время здесь в минутах. Подделать имя в билете нельзя: подпись не сойдётся. Но тот, кто украл ключ <code>krbtgt</code>, сам печатает браслеты на любое имя и любой срок. Это называют <b>золотым билетом</b>.</p><p>Поэтому контроллер домена охраняют строже всего, а после взлома меняют ключ krbtgt два раза: домен помнит и прошлый.</p>`,
['Давать службам короткие пароли, которые «никто не вводит».','Сменить krbtgt один раз и решить, что золотые билеты погасли.','Входить под администратором домена на обычный компьютер: там останется след, который украдут.'],
[['Что доказывает билет службы?',['Что пароль верный прямо сейчас','Что контроллер домена подтвердил человека','Что на компьютере человека нет вирусов и закладок'],1,'Служба сверяет подпись своим ключом.'],['Почему пароль служебной записи должен быть длинным?',['Короткий пароль служба не примет: так требует Windows','Билет можно подбирать у себя без ограничений','Так требует Windows'],1,'Попытки никто не увидит и не остановит.']],
[X`Напишите <code>weak(accounts)</code>. Каждая запись — словарь с полями <code>name</code>, <code>service</code> (да/нет), <code>length</code> (длина пароля), <code>age</code> (дней с последней смены). Верните имена <b>служебных</b> записей, где пароль короче 25 знаков <b>или</b> старше 365 дней.`,
X`def weak(accounts):
    return []

print(weak([{"name": "svc_sql", "service": True, "length": 9, "age": 2000}]))`,
X`A = [{"name": "svc_sql", "service": True, "length": 9, "age": 20}, {"name": "svc_ok", "service": True, "length": 30, "age": 100},
     {"name": "anna", "service": False, "length": 8, "age": 900}, {"name": "svc_old", "service": True, "length": 40, "age": 366}]
assert weak(A) == ["svc_sql", "svc_old"], "Короткий или старый, и только служебные"
assert weak([]) == []`,
X`def weak(accounts):
    return [a["name"] for a in accounts
            if a["service"] and (a["length"] < 25 or a["age"] > 365)]

print(weak([{"name": "svc_sql", "service": True, "length": 9, "age": 2000}]))`]],
['paths','Дороги к администратору',['ad','authz'],X`<p>Взломщик в домене думает не списками, а <b>картой</b>. Анна входит в группу поддержки, поддержка управляет компьютером, на нём работал администратор. Три скучных факта складываются в дорогу к полной власти.</p>
<p>Защитник может нарисовать ту же карту первым. Для этого есть бесплатные программы: <b>BloodHound</b>, <b>PingCastle</b>, <b>Purple Knight</b>. Запускать их можно только в своём домене или с письменного разрешения.</p>
<h3>Чем рвут дороги</h3><ul><li><b>Уровни доступа</b>: администратор домена входит только на контроллеры, администратор серверов — только на серверы, поддержка — только на рабочие места.</li><li><b>LAPS</b>: у каждого компьютера свой пароль местного администратора.</li><li><b>Права на время</b>: выдали на час и забрали.</li><li><b>Чистка групп</b>: группы в группах прячут лишних людей.</li></ul>
<p>Одно убранное ребро часто рвёт сразу десятки дорог. Поэтому ищут не всех «слишком сильных», а <b>узкие места</b>.</p>`,
X`from collections import deque

graph = {
    "anna": ["Поддержка"], "oleg": ["Бухгалтерия"], "ira": ["Поддержка"],
    "Поддержка": ["PC-17", "PC-20"], "Бухгалтерия": ["PC-31"],
    "PC-17": ["adm_petr"], "PC-20": [], "PC-31": [],
    "adm_petr": ["Администраторы домена"],
}

def road(start, goal, cut=None):
    todo, prev = deque([start]), {start: None}
    while todo:
        x = todo.popleft()
        if x == goal:
            out = []
            while x: out.append(x); x = prev[x]
            return out[::-1]
        for y in graph.get(x, []):
            if y not in prev and (x, y) != cut:
                prev[y] = x
                todo.append(y)

goal = "Администраторы домена"
people = ["anna", "oleg", "ira"]
for p in people:
    r = road(p, goal)
    print(f"{p}: {' > '.join(r) if r else 'дороги нет'}")

print("\nЧто даст один запрет:")
for a in graph:
    for b in graph[a]:
        left = sum(bool(road(p, goal, (a, b))) for p in people)
        print(f"  убрать {a} > {b}: дорог останется {left}")`,
X`<p>Анна и Ира доходят до администратора домена, хотя прав у них никто не давал. Виновато одно ребро: Пётр вошёл под своей сильной записью на обычный компьютер PC-17.</p><p>Обучать Анну и Иру бесполезно. Запретите сильным записям входить на рабочие места, и обе дороги исчезнут.</p>`,
['Смотреть только на прямой состав группы администраторов.','Один пароль местного администратора на всех компьютерах.','Запускать BloodHound в чужой сети «просто посмотреть»: это уже нарушение.'],
[['Что лучше всего рвёт дороги?',['Длинные инструкции','Запрет сильным записям входить на обычные компьютеры','Антивирус с самыми свежими базами на каждом компьютере'],1,'Тогда на рабочем месте нечего украсть.'],['Зачем LAPS?',['Ускоряет вход','Делает пароль местного администратора своим на каждом компьютере','Ставит один сложный пароль администратора на все компьютеры сразу'],1,'Взлом одного не открывает остальные.']],
[X`Группы бывают внутри групп. Напишите <code>members(groups, name)</code>: верните множество всех <b>людей</b> группы с учётом вложенных. <code>groups</code> — словарь «группа: список участников». Кто есть в ключах — группа, остальные — люди. Бывают круги.`,
X`def members(groups, name):
    return set(groups[name])

print(members({"Админы": ["petr", "ИТ"], "ИТ": ["anna"]}, "Админы"))`,
X`assert members({"Админы": ["petr", "ИТ"], "ИТ": ["anna"]}, "Админы") == {"petr", "anna"}, "Раскройте вложенную группу, сама она не человек"
assert members({"A": ["B", "x"], "B": ["A", "y"]}, "A") == {"x", "y"}, "Группы ссылаются друг на друга: запоминайте пройденные"
assert members({"A": []}, "A") == set()`,
X`def members(groups, name):
    people, seen, todo = set(), set(), [name]
    while todo:
        x = todo.pop()
        if x in seen:
            continue
        seen.add(x)
        if x in groups:
            todo += groups[x]
        else:
            people.add(x)
    return people

print(members({"Админы": ["petr", "ИТ"], "ИТ": ["anna"]}, "Админы"))`]]
],X`<h2>Первые шаги в домене</h2><ul><li>Включить запись запуска программ и увеличить журнал.</li><li>Поставить LAPS и убрать общий пароль администратора.</li><li>Запретить администраторам домена вход на рабочие места.</li><li>Найти служебные записи со старыми паролями.</li><li>Проверить, кто на самом деле входит в сильные группы.</li></ul><p>Номера событий и команды — в <a href="#cheat-win">шпаргалке по Windows</a>. Дальше: <a href="#kcry">полный урок по криптографии</a>.</p>`);

K('kcry','Криптография','Шифры, подписи и ключи без магии','Пять тем: случайность, режимы шифрования, проверка целостности, обмен ключом при всех и хранение паролей.',[
['random','Случайность: с неё всё начинается',['sym','py-bytes'],X`<p>Ключ — это просто большое случайное число. Если его можно угадать, самый сильный шифр не поможет.</p>
<h3>Сколько случайности хватит</h3><p>Каждый бит удваивает число вариантов. 128 бит — это 340 ундециллионов вариантов, перебрать их нельзя. А шесть цифр из СМС — всего миллион, поэтому код живёт минуту и даёт три попытки.</p>
<h3>Два вида случайности</h3><ul><li><code>random</code> в Python — для игр и опытов. Знаешь начало — знаешь всё остальное.</li><li><code>secrets</code> — для ключей, токенов, ссылок сброса пароля. Берёт случайность у системы.</li></ul>
<p>Время, номер пользователя, имя — не случайность. Ссылка сброса пароля, построенная из времени, угадывается за секунды.</p>
<p><b>Энтропия</b> измеряет, сколько вариантов пришлось бы перебрать. Слово из словаря в 10 000 слов — около 13 бит, хоть букв в нём и десять. Пять случайных слов — уже около 65 бит.</p>`,
X`import random, secrets, math

# сайт сделал ссылку сброса из времени: так делать нельзя
moment = 1766600123
random.seed(moment)
token = "%08x" % random.getrandbits(32)
print("Ссылка сброса:", token)

for guess in range(moment - 600, moment + 600):        # известно время с точностью до 10 минут
    random.seed(guess)
    if "%08x" % random.getrandbits(32) == token:
        print("Угадали, попыток понадобилось:", guess - (moment - 600) + 1)
        break

print("Правильный токен, длина:", len(secrets.token_urlsafe(32)))
for name, options in {"код из СМС": 10**6, "слово из словаря": 10**4, "8 случайных букв и цифр": 62**8,
                      "5 случайных слов": 7776**5, "ключ AES-128": 2**128}.items():
    print(f"{name:26} {math.log2(options):6.1f} бит")`,
X`<p>Токен выглядит случайным, но зависит от одного числа — времени. 1200 вариантов проверяются мгновенно.</p><p>Восемь случайных знаков дают 48 бит. Для входа на сайт с ограничением попыток это хорошо, а против украденного хеша — слабо. Поэтому длина решает.</p>`,
['Делать ключи и токены модулем random.','Считать токен случайным, потому что он непонятно выглядит.','Мерить силу пароля числом букв, а не числом вариантов.'],
[['Чем делать ссылку сброса пароля?',['random.randint','secrets.token_urlsafe','Временем входа'],1,'secrets берёт случайность, которую нельзя предсказать.'],['Плюс один бит к ключу — это вариантов',['на один больше','вдвое больше','в десять раз больше'],1,'Каждый бит удваивает перебор.']],
[X`Напишите <code>bits(length, alphabet)</code>: сколько бит в случайном пароле такой длины из алфавита такого размера. Округлите до одного знака.`,
X`import math

def bits(length, alphabet):
    return 0

print(bits(12, 62))`,
X`assert bits(12, 62) == 71.5, "Длина умножить на log2(размер алфавита)"
assert bits(4, 10) == 13.3
assert bits(1, 2) == 1.0`,
X`import math

def bits(length, alphabet):
    return round(length * math.log2(alphabet), 1)

print(bits(12, 62))`]],
['modes','Один шифр, разные режимы',['sym'],X`<p>AES шифрует кусочек ровно в 16 байт. Как шифровать длинное, решает <b>режим</b>. От него зависит, спрячется ли секрет.</p>
<div class="tb"><table><tr><th>Режим</th><th>Как работает</th><th>Брать?</th></tr><tr><td>ECB</td><td>каждый блок отдельно</td><td>никогда: одинаковые блоки видны</td></tr><tr><td>CBC</td><td>блок смешан с прошлым</td><td>только вместе с проверкой целостности</td></tr><tr><td>CTR</td><td>шифр делает поток, поток смешивают с текстом</td><td>только с проверкой целостности</td></tr><tr><td>GCM</td><td>CTR и метка подлинности</td><td>да, выбор по умолчанию</td></tr></table></div>
<h3>Nonce — число на один раз</h3><p>Для GCM к каждому сообщению нужен свой <b>nonce</b>. Он не секретный, но повторять его с тем же ключом нельзя. Два сообщения с одним nonce выдают разницу между собой, а в GCM ещё и позволяют подделывать метки.</p>
<h3>Метка подлинности</h3><p>Зашифровано — не значит не изменено. Без метки можно перевернуть бит в шифре, и «перевести 100» станет другим числом. GCM такое заметит и откажется расшифровывать.</p><p>В своём коде берите готовое: AES-GCM или ChaCha20-Poly1305 из проверенной библиотеки.</p>`,
X`from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.exceptions import InvalidTag
import os

key = bytes(range(16))
text = b"zarplata: 100000" * 3                       # три одинаковых блока

ecb = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
c = ecb.update(text)
print("ECB:", [c[i:i + 16].hex()[:8] for i in range(0, 48, 16)], "<- повтор виден")

gcm = AESGCM(key)
nonce = os.urandom(12)
g = gcm.encrypt(nonce, text, None)
blocks = [g[i:i + 16] for i in range(0, 48, 16)]
print("GCM: одинаковых блоков нет:", len(set(blocks)) == 3, " метка добавила байт:", len(g) - len(text))

bad = bytearray(g)
bad[11] ^= 1                                          # меняем один бит в сумме
try:
    gcm.decrypt(nonce, bytes(bad), None)
except InvalidTag:
    print("GCM: подмена замечена, расшифровки не будет")

a, b = gcm.encrypt(nonce, b"da, soglasen", None), gcm.encrypt(nonce, b"net, ne budu", None)
xor = bytes(x ^ y for x, y in zip(a[:12], b[:12]))
print("Один nonce дважды выдаёт разницу:", xor == bytes(x ^ y for x, y in zip(b"da, soglasen", b"net, ne budu")))`,
X`<p>В ECB три одинаковых куска дали три одинаковых шифра. Ключ не угадан, а узор уже известен.</p><p>Последняя строка важнее всего: при повторе nonce ключ вычёркивается сам, и остаётся разница двух текстов. Знаешь один — узнаешь и другой.</p>`,
['Брать ECB, потому что он первый в списке примеров.','Повторять nonce или начинать счётчик заново после перезапуска.','Шифровать без метки подлинности.'],
[['Почему нельзя ECB?',['Он медленный: на больших файлах работает часами','Одинаковые куски текста дают одинаковый шифр','Ключ короткий'],1,'Рисунок данных остаётся виден.'],['Nonce в GCM должен быть',['секретным, как и сам ключ шифрования','неповторимым для этого ключа','длинным как ключ'],1,'Его передают открыто, но используют один раз.']],
[X`Напишите <code>looks_ecb(data)</code>: верните <code>True</code>, если среди полных блоков по 16 байт есть одинаковые.`,
X`def looks_ecb(data):
    return False

print(looks_ecb(b"A" * 32))`,
X`assert looks_ecb(b"A" * 32) is True
assert looks_ecb(bytes(range(64))) is False
assert looks_ecb(b"A" * 17) is False, "Второй блок неполный"
assert looks_ecb(b"x" + b"A" * 31) is False, "Блоки идут от начала: первый начинается с x"`,
X`def looks_ecb(data):
    n = len(data) // 16
    blocks = [data[i * 16:i * 16 + 16] for i in range(n)]
    return len(set(blocks)) < n

print(looks_ecb(b"A" * 32))`]],
['mac','Целостность: хеш, HMAC, подпись',['hash','asym'],X`<p>Три похожих средства отвечают на разные вопросы.</p>
<div class="tb"><table><tr><th>Средство</th><th>Кто может сделать</th><th>Что доказывает</th></tr><tr><td>Хеш</td><td>кто угодно</td><td>данные не испортились случайно</td></tr><tr><td>HMAC</td><td>кто знает общий ключ</td><td>сообщение от своего и не изменено</td></tr><tr><td>Подпись</td><td>только хозяин закрытого ключа</td><td>автора видят все, он не сможет отказаться</td></tr></table></div>
<p>Хеш рядом с файлом на том же сайте не спасёт от взломщика: он подменит и файл, и хеш. Подпись спасёт: ключа у него нет.</p>
<h3>Сравнивать нужно правильно</h3><p>Обычное <code>==</code> останавливается на первом различии, и по времени ответа метку можно подобрать знак за знаком. Для секретов есть <code>hmac.compare_digest</code>: время не зависит от того, где различие.</p>
<h3>Не изобретайте склейку</h3><p><code>sha256(ключ + текст)</code> выглядит разумно, но к такому хешу можно дописать продолжение, не зная ключа. HMAC устроен так, что этот приём не работает.</p>
<p>Ещё одна тонкость — <b>повтор</b>. Подписанное «переведи 100» можно прислать второй раз. Поэтому внутрь подписи кладут время или номер.</p>`,
X`import hashlib, hmac
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.exceptions import InvalidSignature

msg, fake = b"perevesti 100 anne", b"perevesti 900 olegu"

print("Хеш подделки сделает любой:", hashlib.sha256(fake).hexdigest()[:16])

key = b"obshchiy-sekret-32-bayta-dliny!!"
tag = hmac.new(key, msg, "sha256").digest()
print("HMAC, своё сообщение:", hmac.compare_digest(tag, hmac.new(key, msg, "sha256").digest()))
print("HMAC, подделка:", hmac.compare_digest(tag, hmac.new(key, fake, "sha256").digest()))

private = Ed25519PrivateKey.generate()
public = private.public_key()                       # его можно раздать всем
sig = private.sign(msg)
for m in (msg, fake):
    try:
        public.verify(sig, m)
        print("Подпись верна:", m.decode())
    except InvalidSignature:
        print("Подпись НЕ подходит:", m.decode())

seen = set()
for number in (1, 2, 2):                            # защита от повтора
    print("номер", number, "принят" if number not in seen else "ПОВТОР, отказ")
    seen.add(number)`,
X`<p>С HMAC обе стороны знают один ключ, поэтому третий человек не рассудит, кто из них написал сообщение. С подписью рассудит: закрытый ключ только у одного.</p><p>Подпись отвечает «кто» и «не изменено», но не «впервые». Для этого и нужен номер.</p>`,
['Считать хеш защитой от подмены.','Сравнивать метки через ==.','Подписывать без времени или номера и получать повторы.'],
[['Сервис присылает вам уведомления, ключ у вас общий. Что берут?',['Простой хеш','HMAC','Шифр Цезаря'],1,'Так устроены подписи веб-хуков.'],['Чем проверить, что программу выпустил её автор?',['Хешем с того же сайта','Электронной подписью','Размером файла'],1,'Закрытый ключ есть только у автора.']],
[X`Проверьте веб-хук. Напишите <code>valid(key, t, body, sign, now)</code>. Верная метка — HMAC-SHA256 (hex) от строки <code>f"{t}.{body}"</code>. Верните <code>True</code>, только если метка верна <b>и</b> сообщению не больше 300 секунд.`,
X`import hmac

def valid(key, t, body, sign, now):
    return True

print(valid("k", 100, "hi", "0" * 64, 120))`,
X`good = hmac.new(b"k", b"100.hi", "sha256").hexdigest()
assert valid("k", 100, "hi", good, 120) is True, "Метка верна, прошло 20 секунд"
assert valid("k", 100, "hi", "0" * 64, 120) is False, "Метка чужая"
assert valid("k", 100, "hi", good, 401) is False, "Прошла 301 секунда: старое сообщение"
assert valid("k", 100, "hi", good, 400) is True, "Ровно 300 секунд ещё можно"
assert valid("k", 200, "hi", good, 210) is False, "Время входит в подпись"`,
X`import hmac

def valid(key, t, body, sign, now):
    want = hmac.new(key.encode(), f"{t}.{body}".encode(), "sha256").hexdigest()
    return hmac.compare_digest(want, sign) and now - t <= 300

print(valid("k", 100, "hi", "0" * 64, 120))`]],
['dh','Общий ключ на глазах у всех',['asym','tls'],X`<p>Как договориться о секрете, если всё слышат? В 1976 году придумали <b>обмен Диффи — Хеллмана</b>. Представьте краски: общая жёлтая известна всем. Каждый подмешивает свою тайную и передаёт смесь. Потом добавляет свою тайную в чужую смесь, и у обоих выходит один цвет. Разделить смесь обратно никто не умеет.</p>
<h3>Числами</h3><p>Все знают <code>p</code> и <code>g</code>. Анна загадала <code>a</code> и отправила <code>g^a mod p</code>, Олег — <code>g^b mod p</code>. Каждый возводит чужое число в свою степень: выходит <code>g^(ab) mod p</code>. Чтобы узнать <code>a</code> по <code>g^a mod p</code>, нужен перебор, который на больших числах невозможен.</p>
<h3>Слабость: человек посередине</h3><p>Сам обмен не говорит, с кем вы обменялись. Злой посредник сделает два обмена: с Анной и с Олегом. Поэтому в HTTPS сервер <b>подписывает</b> своё число, а подпись проверяют по сертификату.</p>
<h3>Прямая секретность</h3><p>Для каждого соединения числа новые, и потом их стирают. Украли ключ сервера через год — старые записи разговоров он не откроет.</p>
<h3>Квантовые компьютеры</h3><p>Большой квантовый компьютер сломал бы этот обмен. Поэтому уже сейчас к нему добавляют устойчивый способ ML-KEM: записанное сегодня не должны прочитать через десять лет.</p>`,
X`import hashlib

p, g = 2087, 5                       # для примера: настоящее p длиной 2048 бит
a, b = 1234, 777                     # тайные числа
A, B = pow(g, a, p), pow(g, b, p)    # это слышат все
print("По сети прошло:", A, B)
print("Анна посчитала:", pow(B, a, p), " Олег посчитал:", pow(A, b, p))

steps = next(x for x in range(p) if pow(g, x, p) == A)
print("Перебор на маленьком p нашёл показатель:", steps, " подходит:", pow(B, steps, p) == pow(B, a, p))

m = 99                               # злой посредник подменил числа
M = pow(g, m, p)
key_anna, key_oleg = pow(M, a, p), pow(M, b, p)
print("С посредником ключи Анны и Олега разные:", key_anna != key_oleg)
print("Посредник знает оба:", (pow(A, m, p), pow(B, m, p)) == (key_anna, key_oleg))

mark = lambda k: hashlib.sha256(str(k).encode()).hexdigest()[:8]
print("Код безопасности у Анны и Олега:", mark(key_anna), mark(key_oleg))`,
X`<p>На маленьком числе перебор занял мгновение. На настоящем — больше времени, чем живёт Вселенная.</p><p>Последняя строка объясняет «код безопасности» в мессенджерах. Если сверить его голосом и он совпал, посредника нет.</p>`,
['Думать, что зашифрованное соединение само доказывает, с кем вы говорите.','Нажимать «всё равно продолжить» при ошибке сертификата: возможно, это и есть посредник.','Придумывать свой обмен ключами.'],
[['Что защищает от посредника?',['Длинный ключ','Подпись и сертификат','Быстрый интернет'],1,'Нужно знать, чьё это число.'],['Прямая секретность значит:',['украденный позже ключ не откроет старые разговоры','никто по дороге не видит, с каким сайтом вы говорите','ключ вечный'],0,'Ключи соединений временные.']],
[X`Напишите <code>shared(g, p, secret, received)</code>: верните пару «что отправить» и «общий ключ».`,
X`def shared(g, p, secret, received):
    return (0, 0)

print(shared(5, 23, 6, 19))`,
X`assert shared(5, 23, 6, 19) == (8, 2), "Отправить g в степени secret, ключ — received в степени secret, всё по модулю p"
s1 = shared(5, 2087, 100, pow(5, 200, 2087)); s2 = shared(5, 2087, 200, s1[0])
assert s1[1] == s2[1], "У обеих сторон ключ должен совпасть"`,
X`def shared(g, p, secret, received):
    return pow(g, secret, p), pow(received, secret, p)

print(shared(5, 23, 6, 19))`]],
['pass','Хранение паролей',['passwords'],X`<p>Сайт не должен знать ваш пароль. Он хранит отпечаток и сверяет. Вопрос в том, что будет, когда базу украдут.</p>
<h3>Три правила</h3><ol><li><b>Медленный хеш.</b> SHA-256 видеокарта считает миллиардами в секунду. Argon2id, scrypt и bcrypt нарочно медленные и требуют памяти.</li><li><b>Соль.</b> Своё случайное число у каждого пользователя. Одинаковые пароли дают разные отпечатки, и готовые таблицы бесполезны. Соль не секретна.</li><li><b>Перец.</b> Общий секрет, который лежит не в базе, а отдельно. Украли только базу — перебирать нечего.</li></ol>
<h3>Сколько медленно</h3><p>Подбирают так, чтобы вход занимал 0.1–0.5 секунды. Человек не заметит, а перебор станет в миллион раз дороже. Со временем число повторов растят и пересчитывают отпечаток при следующем входе.</p>
<h3>Какие правила для людей</h3><p>Современные рекомендации NIST: длина важнее сложности, менять по календарю не нужно, проверять по спискам утёкших паролей — нужно. И второй фактор.</p>`,
X`import hashlib, os, hmac, time

def make(password, rounds=200_000):
    salt = os.urandom(16)
    h = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, rounds)
    return "$".join(["pbkdf2", str(rounds), salt.hex(), h.hex()])

def check(password, stored):
    _, rounds, salt, h = stored.split("$")
    new = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), int(rounds))
    return hmac.compare_digest(new.hex(), h)

a, b = make("kotik"), make("kotik")
print("Одинаковый пароль, отпечатки разные:", a != b)
print("Верный:", check("kotik", a), " Неверный:", check("kotyk", a))

def cost(f, n):
    t = time.perf_counter()
    for _ in range(n): f()
    return (time.perf_counter() - t) / n

fast = cost(lambda: hashlib.sha256(b"kotik").digest(), 20000)
slow = cost(lambda: make("kotik"), 2)
print("Медленный хеш дороже быстрого больше чем в 10 000 раз:", slow / fast > 10000)

for name, per_sec in {"SHA-256, видеокарта": 10**10, "медленный хеш": 10**4}.items():
    print(f"{name:21} 8 строчных букв: {26**8 / per_sec / 86400:10.4f} суток")`,
X`<p>В строке хранится всё нужное для проверки: способ, число повторов, соль, отпечаток. Поэтому настройку можно усилить, не сломав старые записи.</p><p>Последние строки — оценка для выдуманных, но похожих на правду скоростей. Разница в миллион раз. Но слабый пароль и медленный хеш лишь задержит: восемь букв падают за месяцы, а слово из словаря — сразу.</p>`,
['Хранить пароль зашифрованным: ключ украдут вместе с базой.','Одна соль на всех.','Заставлять менять пароль каждый месяц: получится Osen2026, Zima2026.'],
[['Зачем соль?',['Прячет пароль от сайта','Одинаковые пароли дают разные отпечатки','Отпечаток становится короче, и вход быстрее'],1,'Каждую запись придётся перебирать отдельно.'],['Что взять для паролей?',['MD5','SHA-256','Argon2id'],2,'Он медленный и требует памяти.']],
[X`Напишите <code>old(stored, need)</code>: по строке вида <code>способ$повторы$соль$хеш</code> верните <code>True</code>, если запись нужно обновить: способ не <code>pbkdf2</code> или повторов меньше <code>need</code>. Записи без знаков <code>$</code> — древний MD5, их тоже обновить.`,
X`def old(stored, need):
    return False

print(old("pbkdf2$1000$aa$bb", 200000))`,
X`assert old("pbkdf2$1000$aa$bb", 200000) is True
assert old("pbkdf2$200000$aa$bb", 200000) is False
assert old("sha1$900000$aa$bb", 200000) is True, "Способ устарел"
assert old("5f4dcc3b5aa765d61d8327deb882cf99", 200000) is True, "Старая запись без частей"`,
X`def old(stored, need):
    parts = stored.split("$")
    if len(parts) != 4 or parts[0] != "pbkdf2":
        return True
    return int(parts[1]) < need

print(old("pbkdf2$1000$aa$bb", 200000))`]]
],X`<h2>Что выбрать</h2><div class="tb"><table><tr><th>Задача</th><th>Берите</th></tr><tr><td>зашифровать данные</td><td>AES-GCM или ChaCha20-Poly1305</td></tr><tr><td>проверить сообщение от своего</td><td>HMAC-SHA256</td></tr><tr><td>подписать для всех</td><td>Ed25519</td></tr><tr><td>обменяться ключом</td><td>X25519, с ML-KEM для будущего</td></tr><tr><td>хранить пароли</td><td>Argon2id</td></tr><tr><td>случайный токен</td><td>secrets, от 128 бит</td></tr><tr><td>соединение</td><td>TLS 1.3</td></tr></table></div><p>Свой шифр не придумывайте. Подробности в <a href="#cheat-cry">шпаргалке по криптографии</a>.</p>`);
}
