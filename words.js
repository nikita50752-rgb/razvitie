// База слов для «Роста». Формат строки: english|перевод
// id карточки = код колоды + ':' + английское слово, поэтому слова можно дописывать — прогресс не теряется.
window.ROST_DECKS = [
// БАЗА: 1000 самых частых слов английского по порядку частоты (ступени по 250). Это ядро языка — оно покрывает большую часть обычных текстов и речи.
{id:'core', name:'База: 1000 самых частых слов', em:'⭐', core:true, words:`
the|артикль (определённый): этот, тот самый
be|быть, являться
to|к, в; частица «чтобы» (to go — идти)
of|из, о; передаёт родительный падеж (a cup of tea — чашка чая)
and|и
a|артикль (неопределённый): какой-то, один
in|в, внутри
that|тот, что, который
have|иметь
I|я
it|оно, это
for|для, за
not|не
on|на
with|с
he|он
as|как, в качестве
you|ты, вы
do|делать
at|в, у, на (место, время)
this|этот, это
but|но
his|его
by|у, около; кем-то (written by — написано кем)
from|из, от
they|они
we|мы
say|сказать, говорить
her|её
she|она
or|или
an|артикль «a» перед гласным звуком
will|будет (будущее время)
my|мой
one|один
all|все, весь
would|бы (would like — хотел бы)
there|там; there is — есть, имеется
their|их
what|что, какой
so|так, поэтому
up|вверх
out|наружу, вне
if|если
about|о, про; около
who|кто
get|получать, становиться
which|который
go|идти, ехать
me|меня, мне
when|когда
make|делать, создавать
can|мочь, уметь
like|нравиться; как, похожий
time|время; раз
no|нет; никакой
just|просто, только что
him|его, ему
know|знать
take|брать
people|люди
into|в (внутрь)
year|год
your|твой, ваш
good|хороший
some|несколько, немного
could|мог бы
them|их, им
see|видеть
other|другой
than|чем (bigger than — больше чем)
then|тогда, потом
now|сейчас
look|смотреть, выглядеть
only|только
come|приходить
its|его, её (о предмете)
over|над; через; закончено
think|думать
also|также
back|назад; спина
after|после
use|использовать
two|два
how|как
our|наш
work|работать; работа
first|первый; сначала
well|хорошо; ну
way|путь, способ
even|даже
new|новый
want|хотеть
because|потому что
any|любой, какой-нибудь
these|эти
give|давать
day|день
most|больше всего, большинство
us|нас, нам
is|есть, является (форма be)
was|был (прошедшее от be)
are|есть, являются (форма be)
has|имеет (форма have)
had|имел (прошедшее от have)
did|делал (прошедшее от do)
said|сказал
made|сделал, сделанный
went|пошёл (прошедшее от go)
got|получил (прошедшее от get)
very|очень
need|нуждаться, нужно
should|следует, должен (совет)
must|должен, обязан
may|может (возможно); можно
might|может быть, возможно
here|здесь, сюда
where|где, куда
why|почему
much|много (неисчисл.)
many|много (исчисл.)
more|больше, ещё
same|тот же самый
own|собственный
too|тоже; слишком
still|всё ещё
never|никогда
always|всегда
again|снова
both|оба
each|каждый
every|каждый, всякий
something|что-то
nothing|ничего
everything|всё
someone|кто-то
anything|что-нибудь
thing|вещь
man|мужчина, человек
woman|женщина
child|ребёнок
life|жизнь
world|мир
hand|рука (кисть)
part|часть
place|место
case|случай
week|неделя
point|точка; смысл
number|число, номер
group|группа
problem|проблема
fact|факт
find|находить
tell|рассказывать, сказать (кому-то)
ask|спрашивать, просить
feel|чувствовать
try|пытаться, пробовать
leave|уходить, оставлять
call|звонить; называть
put|класть
mean|значить, иметь в виду
keep|держать, продолжать
let|позволять; давай (let's)
begin|начинать
seem|казаться
help|помогать; помощь
talk|разговаривать
turn|поворачивать; очередь
start|начинать
show|показывать
hear|слышать
play|играть
run|бежать; запускать
move|двигать(ся), переезжать
live|жить
believe|верить
hold|держать
bring|приносить
happen|случаться
write|писать
provide|обеспечивать
sit|сидеть
stand|стоять
lose|терять, проигрывать
pay|платить
meet|встречать
include|включать
continue|продолжать
set|устанавливать; набор
learn|учить, узнавать
change|менять; изменение
lead|вести, руководить
understand|понимать
watch|смотреть, следить; часы
follow|следовать
stop|останавливать(ся)
create|создавать
speak|говорить
read|читать
allow|разрешать
add|добавлять
spend|тратить, проводить (время)
grow|расти
open|открывать; открытый
walk|гулять, идти пешком
win|побеждать
offer|предлагать
remember|помнить
love|любить; любовь
consider|рассматривать, считать
appear|появляться
buy|покупать
wait|ждать
serve|служить, подавать
die|умирать
send|отправлять
expect|ожидать
build|строить
stay|оставаться
fall|падать
cut|резать
reach|достигать
kill|убивать
remain|оставаться
suggest|предлагать (идею)
raise|поднимать
pass|проходить, сдавать
sell|продавать
require|требовать
report|отчёт; сообщать
decide|решать
pull|тянуть
long|длинный, долгий
great|великий, отличный
little|маленький, немного
old|старый
big|большой
high|высокий
different|разный, другой
small|маленький
large|крупный
next|следующий
early|ранний, рано
young|молодой
important|важный
few|мало, несколько
public|общественный, публичный
bad|плохой
able|способный (be able to — мочь)
last|последний; длиться
right|правильный; правый; право
left|левый; ушёл
sure|уверенный
free|свободный, бесплатный
true|правдивый, верный
full|полный
special|особый
easy|лёгкий, простой
clear|ясный
real|настоящий
best|лучший
better|лучше
whole|целый
possible|возможный
hard|трудный; усердно
short|короткий
low|низкий
late|поздний, поздно
general|общий
local|местный
major|главный
human|человеческий; человек
personal|личный
only|единственный; только
national|национальный
social|социальный
political|политический
economic|экономический
strong|сильный
whether|ли (I don't know whether — не знаю, ли)
while|пока, в то время как
under|под
around|вокруг, около
through|через, сквозь
during|во время
without|без
against|против
before|до, перед
between|между
since|с (какого-то времени); так как
until|до (каких-то пор)
among|среди
across|через, поперёк
behind|позади
toward|по направлению к
upon|на, по
off|выключено; прочь
down|вниз
however|однако
though|хотя
almost|почти
enough|достаточно
quite|вполне, довольно
rather|скорее, довольно
already|уже
yet|ещё (в отриц.); уже (в вопросе)
often|часто
together|вместе
later|позже
probably|вероятно
perhaps|возможно, может быть
actually|на самом деле
really|действительно, правда
maybe|может быть
ever|когда-либо
else|ещё, другой (something else)
far|далеко
less|меньше
least|наименьший
however|однако
government|правительство
company|компания
system|система
program|программа
question|вопрос
government|правительство
school|школа
country|страна
state|государство; состояние
family|семья
student|студент
home|дом (родной); домой
water|вода
room|комната
mother|мать
father|отец
area|область, район
money|деньги
story|история, рассказ
month|месяц
lot|много (a lot of)
book|книга
eye|глаз
job|работа, должность
word|слово
business|бизнес, дело
issue|вопрос, проблема
side|сторона
kind|вид, тип; добрый
head|голова; глава
house|дом (здание)
service|служба, услуга
friend|друг
power|сила, власть, мощность
hour|час
game|игра
line|линия, строка
end|конец; заканчивать
member|член, участник
law|закон
car|машина
city|город
community|сообщество
name|имя, название
president|президент
team|команда
minute|минута
idea|идея
kid|ребёнок (разг.)
body|тело
information|информация
nothing|ничто
back|назад
parent|родитель
face|лицо
others|другие
level|уровень
office|офис
door|дверь
health|здоровье
person|человек, личность
art|искусство
war|война
history|история (наука)
party|вечеринка; партия
result|результат
morning|утро
reason|причина
research|исследование
girl|девушка, девочка
guy|парень
moment|момент
air|воздух
teacher|учитель
force|сила
education|образование
foot|ступня, фут
boy|мальчик
age|возраст
policy|политика, правила
music|музыка
market|рынок
sense|смысл, чувство
nation|нация
plan|план
college|колледж
interest|интерес
death|смерть
experience|опыт
effect|эффект
class|класс, занятие
control|контроль
care|забота; заботиться
field|поле, область
development|развитие
role|роль
effort|усилие
rate|темп, ставка
heart|сердце
drug|лекарство; наркотик
show|шоу; показывать
leader|лидер
light|свет; лёгкий
voice|голос
wife|жена
police|полиция
mind|разум; возражать
price|цена
process|процесс
action|действие
road|дорога
food|еда
paper|бумага; статья
space|пространство, космос
ground|земля, почва
form|форма; бланк
event|событие
official|официальный; чиновник
matter|дело; иметь значение
center|центр
couple|пара
site|сайт; место
project|проект
activity|деятельность
star|звезда
table|стол; таблица
need|потребность
court|суд; корт
American|американец; американский
oil|нефть, масло
situation|ситуация
cost|стоимость; стоить
industry|промышленность
figure|фигура; цифра
street|улица
image|изображение
phone|телефон
data|данные
picture|картинка, фото
practice|практика
piece|кусок, часть
land|земля, суша
product|продукт
doctor|врач
wall|стена
patient|пациент; терпеливый
worker|рабочий
news|новости
test|тест, проверка
movie|фильм
north|север
love|любовь
support|поддержка
technology|технология
step|шаг
baby|малыш
computer|компьютер
type|тип; печатать
attention|внимание
film|фильм
tree|дерево
source|источник
organization|организация
hair|волосы
window|окно
evidence|доказательство
population|население
site|место
camera|камера
energy|энергия
deal|сделка; иметь дело
practice|практика
period|период
summer|лето
order|порядок; заказ
television|телевидение
truth|правда
quality|качество
role|роль
amount|количество
model|модель
language|язык
security|безопасность
trade|торговля
election|выборы
inside|внутри
note|заметка
skill|навык
goal|цель
answer|ответ; отвечать
choice|выбор
building|здание
fire|огонь, пожар
character|характер, персонаж
size|размер
memory|память
rule|правило
risk|риск
material|материал
knowledge|знания
pressure|давление
value|ценность, значение
opportunity|возможность
condition|условие, состояние
difference|разница
term|термин; срок
property|собственность, свойство
unit|единица
response|ответ, реакция
step|шаг
tax|налог
stage|этап, сцена
season|сезон
bank|банк
resource|ресурс
class|класс
choose|выбирать
explain|объяснять
develop|развивать
carry|нести
receive|получать
agree|соглашаться
support|поддерживать
hit|ударять
produce|производить
eat|есть (пищу)
cover|покрывать
catch|ловить
draw|рисовать, чертить
describe|описывать
enter|входить
increase|увеличивать
discuss|обсуждать
prepare|готовить(ся)
return|возвращаться
improve|улучшать
apply|применять, подавать заявку
compare|сравнивать
contain|содержать
fill|заполнять
finish|заканчивать
protect|защищать
check|проверять
plan|планировать
manage|справляться, управлять
mention|упоминать
form|образовывать
join|присоединяться
reduce|сокращать
establish|устанавливать, основывать
identify|определять
fight|драться, бороться
miss|скучать; пропускать
throw|бросать
drive|водить
break|ломать; перерыв
travel|путешествовать
hope|надеяться
forget|забывать
answer|отвечать
sleep|спать
drink|пить
teach|учить (кого-то)
choose|выбирать
fly|летать
sing|петь
listen|слушать
close|закрывать; близкий
save|сохранять, спасать
share|делиться
wear|носить (одежду)
wish|желать
worry|волноваться
smile|улыбаться
cook|готовить еду
clean|чистый; убирать
count|считать
fix|чинить
test|проверять
answer|ответ
easy|лёгкий
true|верный
ready|готовый
able|способный
wrong|неправильный
happy|счастливый
sad|грустный
fine|хороший; штраф
nice|приятный
beautiful|красивый
hot|горячий
cold|холодный
warm|тёплый
cool|прохладный; классный
fast|быстрый
slow|медленный
heavy|тяжёлый
light|лёгкий; светлый
dark|тёмный
bright|яркий
quiet|тихий
loud|громкий
rich|богатый
poor|бедный
safe|безопасный
dangerous|опасный
simple|простой
difficult|трудный
cheap|дешёвый
expensive|дорогой
clean|чистый
dirty|грязный
busy|занятый
tired|усталый
hungry|голодный
sick|больной
alone|один, в одиночестве
famous|знаменитый
popular|популярный
modern|современный
similar|похожий
main|главный
common|общий, распространённый
certain|определённый, уверенный
recent|недавний
current|текущий
final|финальный
natural|естественный
available|доступный
necessary|необходимый
likely|вероятный
interesting|интересный
useful|полезный
correct|правильный
exactly|точно
especially|особенно
usually|обычно
finally|наконец
suddenly|внезапно
quickly|быстро
slowly|медленно
easily|легко
recently|недавно
nearly|почти
simply|просто
certainly|конечно, несомненно
indeed|действительно
instead|вместо
anyway|в любом случае
once|однажды; один раз
twice|дважды
today|сегодня
tomorrow|завтра
yesterday|вчера
tonight|сегодня вечером
soon|скоро
ago|назад (two days ago)
above|над, выше
below|ниже
near|около, рядом
inside|внутри
outside|снаружи
everyone|все (люди)
nobody|никто
somebody|кто-то
everywhere|везде
somewhere|где-то
nowhere|нигде
anyone|кто-нибудь, любой
whose|чей
whom|кого, кому
myself|себя (я сам)
yourself|себя (ты сам)
himself|себя (он сам)
itself|себя (оно само)
themselves|себя (они сами)
those|те
such|такой
another|другой, ещё один
several|несколько
half|половина
three|три
four|четыре
five|пять
six|шесть
seven|семь
eight|восемь
nine|девять
ten|десять
hundred|сто
thousand|тысяча
million|миллион
second|второй; секунда
third|третий
Monday|понедельник
Friday|пятница
Sunday|воскресенье
weekend|выходные
night|ночь
evening|вечер
afternoon|день (после полудня)
spring|весна
winter|зима
autumn|осень
sun|солнце
rain|дождь
snow|снег
weather|погода
sea|море
river|река
mountain|гора
island|остров
forest|лес
animal|животное
dog|собака
cat|кошка
bird|птица
fish|рыба
horse|лошадь
flower|цветок
garden|сад
village|деревня
town|городок
station|станция, вокзал
airport|аэропорт
hospital|больница
hotel|гостиница
restaurant|ресторан
shop|магазин
store|магазин; хранить
church|церковь
bridge|мост
train|поезд
bus|автобус
plane|самолёт
ship|корабль
bike|велосипед
ticket|билет
map|карта
trip|поездка
holiday|праздник, отпуск
birthday|день рождения
gift|подарок
party|вечеринка
dinner|ужин
breakfast|завтрак
lunch|обед
bread|хлеб
meat|мясо
milk|молоко
coffee|кофе
tea|чай
egg|яйцо
apple|яблоко
sugar|сахар
salt|соль
cup|чашка
glass|стакан; стекло
plate|тарелка
kitchen|кухня
bed|кровать
chair|стул
clothes|одежда
shirt|рубашка
shoes|обувь
dress|платье
bag|сумка
box|коробка
key|ключ
letter|письмо; буква
message|сообщение
email|электронная почта
internet|интернет
video|видео
song|песня
photo|фото
color|цвет
black|чёрный
white|белый
red|красный
blue|синий
green|зелёный
brother|брат
sister|сестра
son|сын
daughter|дочь
husband|муж
uncle|дядя
aunt|тётя
neighbor|сосед
boss|начальник
partner|партнёр
guest|гость
enemy|враг
king|король
hero|герой
god|бог
soul|душа
dream|мечта, сон
fear|страх
pain|боль
peace|мир (покой)
freedom|свобода
future|будущее
past|прошлое
present|настоящее; подарок
chance|шанс
luck|удача
success|успех
mistake|ошибка
advice|совет
help|помощь
question|вопрос
example|пример
lesson|урок
exam|экзамен
homework|домашнее задание
university|университет
science|наука
math|математика
fun|веселье
joke|шутка
become|становиться
feel like|хотеть (I feel like sleeping)
look for|искать
find out|выяснять
pick|выбирать; подбирать
push|толкать
touch|трогать
fit|подходить (по размеру)
fail|провалиться
deal|справляться
rise|подниматься
drop|ронять; капля
lie|лежать; лгать
lay|класть
sound|звучать; звук
smell|пахнуть; запах
taste|пробовать на вкус; вкус
fear|бояться
hate|ненавидеть
prefer|предпочитать
enjoy|наслаждаться
laugh|смеяться
cry|плакать
shout|кричать
argue|спорить
complain|жаловаться
explain|объяснять
promise|обещать
invite|приглашать
visit|посещать
borrow|брать взаймы
lend|давать взаймы
owe|быть должным
earn|зарабатывать
cost|стоить
afford|позволить себе
rent|арендовать; аренда
order|заказывать
deliver|доставлять
arrive|прибывать
leave for|уезжать в
return|вернуться
repeat|повторять
practise|практиковаться
study|учиться, изучать
remember to|не забыть (сделать)
forget about|забыть о
guess|угадывать
imagine|представлять
notice|замечать
realize|осознавать
recognize|узнавать
wonder|интересоваться, задаваться вопросом
doubt|сомневаться
trust|доверять
respect|уважать
accept|принимать
refuse|отказываться
avoid|избегать
prevent|предотвращать
solve|решать (задачу)
measure|измерять
design|проектировать
connect|соединять
install|устанавливать
download|скачивать
print|печатать
type|печатать (на клавиатуре)
search|искать
delete|удалять
press|нажимать
switch on|включать
switch off|выключать
lock|запирать
hide|прятать
seek|искать
steal|красть
attack|атаковать
defend|защищать
destroy|разрушать
burn|гореть, жечь
shoot|стрелять
jump|прыгать
swim|плавать
climb|взбираться
ride|ехать верхом / на велосипеде
dance|танцевать
draw|рисовать
paint|красить, писать картину
shake|трясти
wash|мыть
dry|сушить; сухой
wet|мокрый
fresh|свежий
sweet|сладкий
bitter|горький
soft|мягкий
hard-working|трудолюбивый
smart|умный
stupid|глупый
kind|добрый
honest|честный
brave|смелый
lazy|ленивый
polite|вежливый
rude|грубый
calm|спокойный
angry|злой
afraid|испуганный
proud|гордый
glad|рад
sorry|жаль; извините
lucky|удачливый
strange|странный
normal|нормальный
perfect|идеальный
terrible|ужасный
awful|ужасный
wonderful|чудесный
amazing|удивительный
excellent|отличный
huge|огромный
tiny|крошечный
wide|широкий
narrow|узкий
deep|глубокий
thin|тонкий
thick|толстый
round|круглый
square|квадратный; площадь
empty|пустой
quiet|тихий
noisy|шумный
open-minded|открытый (к новому)
foreign|иностранный
international|международный
private|частный, личный
total|общий, полный
equal|равный
average|средний
basic|основной, базовый
complex|сложный
global|глобальный
digital|цифровой
physical|физический
mental|умственный
serious|серьёзный
positive|положительный
negative|отрицательный
effective|эффективный
successful|успешный
professional|профессиональный
technical|технический
scientific|научный
practical|практический
direct|прямой
exact|точный
whole|весь
entire|целый
own|свой
various|разнообразный
key|ключевой
sign|знак; подписывать
symbol|символ
list|список
page|страница
chapter|глава
text|текст
article|статья
title|название, заголовок
author|автор
reader|читатель
library|библиотека
subject|предмет, тема
topic|тема
task|задача
exercise|упражнение
skill|навык
ability|способность
talent|талант
habit|привычка
goal|цель
progress|прогресс
mistake|ошибка
solution|решение
method|метод
tool|инструмент
machine|машина, станок
engine|двигатель
device|устройство
screen|экран
button|кнопка
file|файл
folder|папка
website|сайт
account|аккаунт, счёт
password|пароль
price|цена
discount|скидка
salary|зарплата
budget|бюджет
bill|счёт (к оплате)
card|карта
cash|наличные
coin|монета
wallet|кошелёк
`},
// Самые нужные фразы для разговора и переписки
{id:'phrases', name:'Фразы на каждый день', em:'💬', words:`
How are you?|Как дела?
I'm fine, thanks.|Хорошо, спасибо.
Nice to meet you.|Приятно познакомиться.
What's your name?|Как тебя зовут?
My name is…|Меня зовут…
Where are you from?|Откуда ты?
I'm from Kazakhstan.|Я из Казахстана.
I don't understand.|Я не понимаю.
Could you repeat, please?|Повторите, пожалуйста.
Speak more slowly, please.|Говорите помедленнее, пожалуйста.
What does it mean?|Что это значит?
How do you say … in English?|Как сказать … по-английски?
Can you help me?|Можешь помочь?
Excuse me.|Извините (привлечь внимание).
Sorry, my mistake.|Извините, моя ошибка.
No problem.|Без проблем.
You're welcome.|Пожалуйста (в ответ на спасибо).
Thank you very much.|Большое спасибо.
See you later.|Увидимся.
Have a nice day!|Хорошего дня!
Good luck!|Удачи!
What time is it?|Который час?
How much is it?|Сколько это стоит?
Where is the toilet?|Где туалет?
I would like…|Я бы хотел…
Can I have the bill, please?|Можно счёт, пожалуйста?
I'm looking for…|Я ищу…
How can I get to…?|Как добраться до…?
Is it far from here?|Это далеко отсюда?
Turn left / right.|Поверните налево / направо.
Go straight.|Идите прямо.
I agree.|Я согласен.
I don't think so.|Я так не думаю.
In my opinion…|По-моему…
That's a good idea.|Хорошая идея.
Let's do it.|Давай сделаем это.
I'm not sure.|Я не уверен.
It depends.|Зависит от обстоятельств.
Never mind.|Неважно, ничего страшного.
What happened?|Что случилось?
What do you do?|Чем ты занимаешься?
I'm a student.|Я студент.
I study engineering.|Я учусь на инженера.
What are you doing?|Что ты делаешь?
I'm busy right now.|Я сейчас занят.
Call me back, please.|Перезвони мне, пожалуйста.
I'll text you.|Я тебе напишу.
Let me think.|Дай подумать.
Just a moment.|Минутку.
Hurry up!|Поторопись!
Take care!|Береги себя!
I miss you.|Я скучаю по тебе.
I'm hungry.|Я голоден.
I'm tired.|Я устал.
I feel sick.|Мне плохо.
I need a doctor.|Мне нужен врач.
Can I pay by card?|Можно оплатить картой?
Do you speak Russian?|Вы говорите по-русски?
What's the weather like?|Какая погода?
It's raining.|Идёт дождь.
I have a question.|У меня вопрос.
Can I ask you something?|Можно тебя спросить?
What do you mean?|Что ты имеешь в виду?
Exactly!|Именно!
Of course.|Конечно.
That's right.|Верно.
It doesn't matter.|Это не важно.
I'm on my way.|Я уже еду / иду.
I'm running late.|Я опаздываю.
What's up?|Как дела? / Что нового?
Not bad.|Неплохо.
Same here.|У меня так же.
How was your day?|Как прошёл день?
I'm looking forward to it.|Жду с нетерпением.
I've got to go.|Мне пора идти.
Make yourself at home.|Чувствуй себя как дома.
It's up to you.|Решать тебе.
Keep in touch.|Будем на связи.
Congratulations!|Поздравляю!
Happy birthday!|С днём рождения!
Well done!|Отлично сделано!
Don't worry.|Не волнуйся.
Calm down.|Успокойся.
Be careful!|Будь осторожен!
Watch out!|Осторожно!
I can't wait.|Не могу дождаться.
What should I do?|Что мне делать?
Could you send me the file?|Можешь прислать файл?
The deadline is Friday.|Срок сдачи — пятница.
I'll do it tomorrow.|Я сделаю это завтра.
It works!|Работает!
It doesn't work.|Не работает.
Let me check.|Дай проверю.
`},
{id:'a1', name:'Основа 1 (A1)', em:'🟢', words:`
I|я
you|ты, вы
he|он
she|она
we|мы
they|они
be|быть
have|иметь
do|делать
say|сказать
go|идти, ехать
get|получать
make|делать, создавать
know|знать
think|думать
take|брать
see|видеть
come|приходить
want|хотеть
look|смотреть
use|использовать
find|находить
give|давать
tell|рассказывать, сообщать
work|работать; работа
call|звонить; называть
try|пытаться, пробовать
ask|спрашивать, просить
need|нуждаться
feel|чувствовать
leave|уходить, оставлять
put|класть
mean|значить
keep|хранить, продолжать
let|позволять
begin|начинать
help|помогать
talk|разговаривать
turn|поворачивать
start|начинать
show|показывать
hear|слышать
play|играть
run|бегать
move|двигать(ся)
live|жить
believe|верить
bring|приносить
write|писать
sit|сидеть
stand|стоять
lose|терять, проигрывать
pay|платить
meet|встречать
learn|учить, узнавать
change|менять; перемена
understand|понимать
watch|смотреть, наблюдать
follow|следовать
stop|останавливать(ся)
read|читать
open|открывать
close|закрывать
buy|покупать
sell|продавать
eat|есть (пищу)
drink|пить
sleep|спать
wait|ждать
speak|говорить
walk|гулять, идти пешком
win|побеждать
love|любить; любовь
like|нравиться
remember|помнить
forget|забывать
send|отправлять
build|строить
stay|оставаться
fall|падать
cut|резать
reach|достигать, дотягиваться
kill|убивать
time|время, раз
year|год
people|люди
way|путь, способ
day|день
man|мужчина, человек
woman|женщина
child|ребёнок
world|мир
life|жизнь
hand|рука (кисть)
part|часть
place|место
week|неделя
case|случай
point|точка, смысл
number|число, номер
group|группа
problem|проблема
fact|факт
question|вопрос
answer|ответ
home|дом (родной)
house|дом (здание)
room|комната
water|вода
money|деньги
book|книга
word|слово
name|имя, название
city|город
country|страна
friend|друг
family|семья
school|школа
student|студент
teacher|учитель
car|машина
food|еда
door|дверь
window|окно
table|стол
chair|стул
phone|телефон
morning|утро
evening|вечер
night|ночь
today|сегодня
tomorrow|завтра
yesterday|вчера
now|сейчас
always|всегда
never|никогда
often|часто
sometimes|иногда
again|снова
already|уже
still|всё ещё
soon|скоро
here|здесь
there|там
good|хороший
bad|плохой
new|новый
old|старый
big|большой
small|маленький
long|длинный, долгий
short|короткий
high|высокий
low|низкий
young|молодой
right|правильный; правый
wrong|неправильный
easy|лёгкий, простой
hard|трудный; твёрдый
early|ранний, рано
late|поздний, поздно
fast|быстрый
slow|медленный
hot|горячий, жаркий
cold|холодный
happy|счастливый
sad|грустный
beautiful|красивый
important|важный
different|разный, другой
same|тот же самый
free|свободный, бесплатный
full|полный
empty|пустой
true|верный, правдивый
ready|готовый
busy|занятый
tired|усталый
hungry|голодный
black|чёрный
white|белый
red|красный
green|зелёный
blue|синий
yellow|жёлтый
one|один
two|два
three|три
ten|десять
hundred|сто
thousand|тысяча
first|первый
last|последний
next|следующий
every|каждый
all|все, весь
some|некоторые, немного
many|много (исчисл.)
much|много (неисчисл.)
few|мало, немного
more|больше
most|больше всего
very|очень
also|также
only|только
because|потому что
but|но
or|или
if|если
when|когда
where|где, куда
why|почему
how|как
what|что
who|кто
which|который
with|с
without|без
before|до, перед
after|после
between|между
under|под
near|рядом, около
far|далеко
weather|погода
rain|дождь
snow|снег
sun|солнце
tree|дерево
animal|животное
dog|собака
cat|кошка
body|тело
head|голова
eye|глаз
face|лицо
heart|сердце
health|здоровье
doctor|врач
shop|магазин
street|улица
job|работа, должность
idea|идея
story|история, рассказ
music|музыка
game|игра
sport|спорт
party|вечеринка
holiday|праздник, каникулы
birthday|день рождения
price|цена
cheap|дешёвый
expensive|дорогой
`},
{id:'a2', name:'Основа 2 (A2)', em:'🔵', words:`
achieve|достигать
advice|совет
afraid|испуганный
agree|соглашаться
allow|разрешать
almost|почти
alone|один, в одиночестве
although|хотя
amazing|удивительный
amount|количество
angry|злой, сердитый
appear|появляться
arrive|прибывать
attention|внимание
available|доступный
avoid|избегать
borrow|брать взаймы
lend|давать взаймы
boring|скучный
brave|смелый
break|ломать; перерыв
bright|яркий
careful|осторожный
carry|нести
catch|ловить
celebrate|праздновать
choose|выбирать
clean|чистый; убирать
clear|ясный, понятный
climb|взбираться
comfortable|удобный
compare|сравнивать
complete|завершать; полный
condition|условие, состояние
contain|содержать
continue|продолжать
control|контролировать
cook|готовить еду
correct|правильный; исправлять
cost|стоить; стоимость
count|считать
cover|покрывать; обложка
create|создавать
cross|пересекать
dangerous|опасный
dark|тёмный
decide|решать
deep|глубокий
describe|описывать
destroy|разрушать
develop|развивать
die|умирать
difficult|трудный
direction|направление
discover|открывать, обнаруживать
discuss|обсуждать
dream|мечта; мечтать
drive|водить машину
during|во время
each|каждый
either|любой из двух; тоже (в отриц.)
enjoy|наслаждаться
enough|достаточно
enter|входить
environment|окружающая среда
especially|особенно
even|даже
event|событие
exactly|точно
example|пример
excellent|отличный
excited|взволнованный
exercise|упражнение
expect|ожидать
explain|объяснять
famous|знаменитый
fear|страх
fill|наполнять
finally|наконец
finish|заканчивать
fix|чинить
floor|пол, этаж
foreign|иностранный
forward|вперёд
future|будущее
grow|расти
guess|догадываться
habit|привычка
happen|случаться
hate|ненавидеть
healthy|здоровый
heavy|тяжёлый
hide|прятать
hope|надеяться; надежда
however|однако
hurt|ранить, болеть
imagine|представлять
improve|улучшать
include|включать
information|информация
instead|вместо
interesting|интересный
invite|приглашать
join|присоединяться
journey|путешествие, поездка
kind|добрый; вид, тип
knowledge|знания
language|язык
laugh|смеяться
lazy|ленивый
lie|лгать; лежать
light|свет; лёгкий
lucky|удачливый
manage|справляться, управлять
mark|оценка, отметка
matter|иметь значение
maybe|может быть
memory|память
mind|разум; возражать
mistake|ошибка
modern|современный
nature|природа
necessary|необходимый
nervous|нервный
noise|шум
notice|замечать
offer|предлагать
opinion|мнение
order|порядок; заказывать
own|собственный; владеть
pass|проходить, сдавать
patient|терпеливый; пациент
perfect|идеальный
personal|личный
plan|план; планировать
pleasure|удовольствие
polite|вежливый
popular|популярный
possible|возможный
practice|практика
prefer|предпочитать
prepare|готовить(ся)
present|подарок; настоящее
prevent|предотвращать
probably|вероятно
promise|обещать
protect|защищать
proud|гордый
quick|быстрый
quiet|тихий
rather|скорее, довольно
real|настоящий
reason|причина
receive|получать
recognize|узнавать
recommend|рекомендовать
relax|расслабляться
remain|оставаться
repeat|повторять
reply|отвечать
rest|отдых; остаток
return|возвращаться
rich|богатый
rule|правило
safe|безопасный
save|спасать, экономить, сохранять
search|искать; поиск
serious|серьёзный
share|делиться
silent|молчаливый
simple|простой
skill|навык
smell|запах; пахнуть
smile|улыбка
spend|тратить
strange|странный
strong|сильный
succeed|преуспевать
success|успех
suddenly|внезапно
suggest|предлагать (идею)
support|поддерживать
sure|уверенный
surprise|сюрприз, удивление
taste|вкус
teach|учить (кого-то)
thin|тонкий, худой
thick|толстый
throw|бросать
together|вместе
trip|поездка
trouble|беда, неприятность
trust|доверять
useful|полезный
usually|обычно
visit|посещать
voice|голос
wake up|просыпаться
weak|слабый
wide|широкий
wish|желать
worry|волноваться
worth|стоящий
`},
{id:'b1', name:'Средний (B1)', em:'🟣', words:`
ability|способность
absolutely|абсолютно
access|доступ
accident|авария, несчастный случай
according to|согласно
account|счёт, аккаунт
accurate|точный
admit|признавать
advantage|преимущество
affect|влиять
afford|позволить себе (по деньгам)
aim|цель; целиться
announce|объявлять
anxious|тревожный
apparently|по-видимому
approach|подход; приближаться
approve|одобрять
argue|спорить
arrange|устраивать, договариваться
attempt|попытка
attitude|отношение
audience|аудитория, зрители
aware|осведомлённый
balance|баланс, равновесие
behaviour|поведение
benefit|польза, выгода
beyond|за пределами
blame|винить
budget|бюджет
burden|бремя
capable|способный
career|карьера
cause|причина; вызывать
challenge|вызов, трудная задача
character|характер, персонаж
claim|утверждать; претензия
committee|комиссия
community|сообщество
competition|соревнование, конкуренция
complain|жаловаться
concentrate|сосредоточиться
concern|беспокойство; касаться
conclusion|вывод
confident|уверенный
confirm|подтверждать
confuse|путать
consequence|последствие
consider|рассматривать, считать
constant|постоянный
convince|убеждать
cooperate|сотрудничать
crowd|толпа
curious|любопытный
current|текущий
customer|клиент
deal with|иметь дело с
debt|долг
decrease|уменьшаться
defend|защищать
definitely|определённо
delay|задержка
demand|требование, спрос
deny|отрицать
deserve|заслуживать
despite|несмотря на
determine|определять
device|устройство
dramatic|резкий, драматичный
earn|зарабатывать
effect|эффект
effective|эффективный
effort|усилие
encourage|поощрять, вдохновлять
engage|вовлекать
ensure|обеспечивать
entire|целый
equal|равный
essential|существенный
estimate|оценивать
eventually|в конце концов
evidence|доказательство
exist|существовать
expand|расширять
experience|опыт
expert|эксперт
extend|продлевать
extremely|крайне
failure|неудача
familiar|знакомый
feature|особенность
figure out|разобраться
focus|фокус; сосредоточиться
force|сила; заставлять
former|бывший
frankly|откровенно
generous|щедрый
genuine|подлинный
goal|цель
gradually|постепенно
guarantee|гарантия
handle|справляться
honest|честный
identify|определять, опознавать
ignore|игнорировать
immediately|немедленно
impact|влияние
impressive|впечатляющий
income|доход
increase|увеличивать(ся)
independent|независимый
influence|влияние
initial|начальный
insist|настаивать
inspire|вдохновлять
intend|намереваться
investigate|расследовать
involve|вовлекать
issue|вопрос, проблема
lack|нехватка
likely|вероятный
limit|предел; ограничивать
maintain|поддерживать
major|главный
measure|измерять; мера
mention|упоминать
method|метод
minor|незначительный
motivation|мотивация
negotiate|вести переговоры
nevertheless|тем не менее
obvious|очевидный
occur|происходить
opportunity|возможность
option|вариант
otherwise|иначе
overcome|преодолевать
particular|особый
patience|терпение
perform|выполнять, выступать
permanent|постоянный
persuade|убеждать
point of view|точка зрения
policy|политика, правила
positive|положительный
potential|потенциал
pressure|давление
previous|предыдущий
priority|приоритет
process|процесс
productive|продуктивный
profit|прибыль
progress|прогресс
properly|как следует
purpose|цель, назначение
pursue|преследовать (цель)
quality|качество
quantity|количество
range|диапазон
rapid|быстрый
rarely|редко
react|реагировать
realize|осознавать
recent|недавний
reduce|сокращать
refuse|отказываться
regret|сожалеть
reject|отвергать
relationship|отношения
release|выпускать
rely on|полагаться на
remarkable|замечательный
require|требовать
research|исследование
resource|ресурс
respond|отвечать, реагировать
responsibility|ответственность
result|результат
reveal|раскрывать
reward|награда
risk|риск
schedule|расписание
significant|значительный
similar|похожий
solve|решать (задачу)
source|источник
specific|конкретный
statement|заявление
straightforward|простой, прямой
strategy|стратегия
struggle|бороться; борьба
sufficient|достаточный
suitable|подходящий
survive|выживать
target|цель, мишень
temporary|временный
tend to|иметь склонность
therefore|поэтому
threat|угроза
tough|жёсткий, трудный
track|отслеживать; трек
tremendous|огромный
typical|типичный
unless|если не
valuable|ценный
various|различный
whereas|тогда как
willing|готовый (охотно)
worth it|того стоит
`},
{id:'tech', name:'Инженерия', em:'⚙️', words:`
engineer|инженер
drawing|чертёж
measurement|измерение
tolerance|допуск
accuracy|точность
tool|инструмент
design|конструкция; проектировать
surface|поверхность
thread|резьба
bolt|болт
nut|гайка
screw|винт, шуруп
washer|шайба
shaft|вал
bearing|подшипник
gear|шестерня
spring|пружина
bracket|кронштейн
hole|отверстие
groove|паз, канавка
chamfer|фаска
fillet|скругление
depth|глубина
width|ширина
length|длина
height|высота
thickness|толщина
diameter|диаметр
radius|радиус
scale|масштаб
section|сечение
cross-section|поперечное сечение
view|вид
front view|вид спереди
top view|вид сверху
side view|вид сбоку
assembly|сборка
part|деталь
component|компонент
material|материал
steel|сталь
iron|железо, чугун
copper|медь
aluminium|алюминий
alloy|сплав
plastic|пластик
wood|дерево (материал)
glass|стекло
rubber|резина
wire|провод
circuit|электрическая цепь
current|ток
voltage|напряжение
resistance|сопротивление
resistor|резистор
capacitor|конденсатор
power|мощность
battery|батарея, аккумулятор
switch|переключатель
sensor|датчик
signal|сигнал
input|вход
output|выход
ground|земля, заземление
load|нагрузка
force|сила
weight|вес
mass|масса
pressure|давление
temperature|температура
speed|скорость
velocity|скорость (вектор)
acceleration|ускорение
friction|трение
energy|энергия
heat|тепло
frequency|частота
wave|волна
motion|движение
torque|крутящий момент
stress|механическое напряжение
strain|деформация
fatigue|усталость (материала)
reliable|надёжный
efficient|эффективный
durable|прочный, долговечный
lightweight|лёгкий (по весу)
maintain|обслуживать
repair|ремонтировать
failure|отказ, поломка
safety|безопасность
requirement|требование
specification|технические условия
standard|стандарт
prototype|прототип
manufacture|производить
machine|станок, машина
lathe|токарный станок
drill|сверло; сверлить
mill|фрезеровать; фреза
weld|сваривать
cast|отливать
bend|гнуть
assemble|собирать
calculate|вычислять
estimate|оценивать
average|средний
ratio|соотношение
rate|темп, скорость
increase|увеличивать
decrease|уменьшать
experiment|эксперимент
evidence|доказательство
laboratory|лаборатория
equipment|оборудование
instrument|прибор
gauge|измерительный прибор, калибр
ruler|линейка
caliper|штангенциркуль
pipe|труба
valve|клапан
pump|насос
engine|двигатель
motor|электродвигатель
fuel|топливо
exhaust|выхлоп
brake|тормоз
wheel|колесо
axis|ось
angle|угол
slope|наклон
straight|прямой
parallel|параллельный
perpendicular|перпендикулярный
`},
{id:'it', name:'IT и компьютеры', em:'💻', words:`
software|программное обеспечение
hardware|аппаратное обеспечение
computer|компьютер
keyboard|клавиатура
screen|экран
file|файл
folder|папка
data|данные
database|база данных
network|сеть
server|сервер
browser|браузер
website|сайт
link|ссылка
download|скачивать
upload|загружать (на сервер)
install|устанавливать
update|обновлять; обновление
delete|удалять
save|сохранять
copy|копировать
paste|вставлять
search|поиск
password|пароль
account|учётная запись
log in|войти
log out|выйти
user|пользователь
interface|интерфейс
feature|функция (продукта)
bug|ошибка в программе
debug|отлаживать
code|код
program|программа
programming|программирование
language|язык
variable|переменная
function|функция
loop|цикл
condition|условие
array|массив
string|строка
integer|целое число
value|значение
output|вывод
input|ввод
compile|компилировать
run|запускать
execute|выполнять
algorithm|алгоритм
flowchart|блок-схема
memory|память
storage|хранилище
processor|процессор
device|устройство
app|приложение
version|версия
release|выпуск, релиз
backup|резервная копия
security|безопасность
encrypt|шифровать
virus|вирус
cloud|облако
online|в сети
offline|не в сети
wireless|беспроводной
connect|подключать
settings|настройки
notification|уведомление
error|ошибка
crash|сбой; падать (о программе)
restart|перезапускать
repository|репозиторий
commit|коммит; фиксировать
artificial intelligence|искусственный интеллект
machine learning|машинное обучение
`},
{id:'phr', name:'Фразовые глаголы', em:'🔗', words:`
give up|сдаваться, бросать
look for|искать
look after|присматривать за
look forward to|с нетерпением ждать
find out|выяснять
turn on|включать
turn off|выключать
turn down|отклонять; убавлять
set up|настраивать, основывать
pick up|подбирать; забирать
put off|откладывать
put on|надевать
take off|снимать; взлетать
get up|вставать
get on|садиться (в транспорт); ладить
get over|преодолеть, оправиться
go on|продолжать(ся)
carry on|продолжать
come back|возвращаться
come up with|придумать
break down|ломаться
run out of|заканчиваться (о запасе)
fill in|заполнять (форму)
work out|тренироваться; решать
check in|регистрироваться
check out|выписываться; проверить
hang out|тусоваться
calm down|успокаиваться
cheer up|подбадривать
show up|появляться
point out|указывать
keep up with|не отставать от
catch up|догонять
make up|выдумывать; мириться
give back|возвращать
hold on|подождать; держаться
look up|искать (в словаре)
set off|отправляться в путь
bring up|воспитывать; поднимать тему
call off|отменять
deal with|разбираться с
end up|в итоге оказаться
figure out|понять, разобраться
grow up|взрослеть
let down|подводить
sort out|улаживать
take up|начать заниматься
throw away|выбрасывать
try on|примерять
wake up|просыпаться
`},
{id:'uni', name:'Учёба', em:'🎓', words:`
university|университет
lecture|лекция
lecturer|лектор
seminar|семинар
assignment|задание
homework|домашнее задание
deadline|крайний срок
exam|экзамен
test|тест, контрольная
grade|оценка
credit|зачёт; кредит
semester|семестр
course|курс
subject|предмет
schedule|расписание
timetable|расписание занятий
report|отчёт, доклад
essay|эссе
research paper|научная статья
thesis|диплом, диссертация
abstract|аннотация
summary|краткое изложение
notes|конспект
library|библиотека
textbook|учебник
dictionary|словарь
term|термин; семестр
definition|определение
formula|формула
equation|уравнение
calculation|расчёт
graph|график
diagram|схема, диаграмма
table|таблица
solution|решение
mistake|ошибка
attempt|попытка
pass|сдать
fail|провалить
retake|пересдача
attend|посещать
absent|отсутствующий
group|группа
classmate|одногруппник
professor|профессор
supervisor|научный руководитель
department|кафедра
faculty|факультет
scholarship|стипендия
dormitory|общежитие
`}
];
