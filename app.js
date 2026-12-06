/* Чемпион мира по шашлыкам — витрина v2. Статика, без сервера. */
(function(){
'use strict';
var REVIEW=/(?:^|[?&])review=1(?:&|$)/.test(location.search);
function legalHref(href){return REVIEW && href.indexOf('legal/')===0 ? href+(href.indexOf('?')>=0?'&':'?')+'review=1' : href}
if(REVIEW){
  var revMount=document.createElement('div');
  revMount.innerHTML='<div class="revbar" id="revbar"><div class="revbar-in"><b>Версия для Каринэ</b><span>Здесь видно, что уже готово, а что нужно одобрить.</span><button type="button" class="btn-rev" id="revOpen">Что одобрить</button><a class="rev-guest" href="./">Как увидит гость</a></div></div>'+
  '<aside class="sheet" id="revSheet" aria-hidden="true"><div class="sheet-h"><h2>Что согласовать с Каринэ</h2><button class="x" data-close-rev aria-label="Закрыть">✕</button></div><div class="rev-body">'+
  '<p class="rev-lead">Это служебная версия сайта. Обычный гость эти пометки не видит. На странице всё неподтверждённое отмечено значком «на одобрение».</p>'+
  '<h3>Уже готово</h3><ul>'+
  '<li>Фото блюд и цены из действующего меню (вес 0,5 / 1 / 1,5 кг — как сейчас).</li>'+
  '<li>Логотип — тот же зарегистрированный знак, без перерисовки.</li>'+
  '<li>Адрес кухни: Мытищи, ул. Белобородова, вл. 2Б.</li>'+
  '<li>Телефоны и почта с текущего сайта — проверьте, что они рабочие.</li>'+
  '<li>Оценка 4,3★ и 269 отзывов карточки «Гюх-бар» на Яндекс Картах.</li>'+
  '<li>Скидка −10% на первый заказ от 2 000 ₽.</li>'+
  '<li>Бейджи с текущего сайта: «Хит» у долмы, «Веган» у постной долмы, «на 4 / 6 персон» у комбо Цыпа, XL и XXL.</li>'+
  '<li>Заказ без регистрации, выбор веса, сеты, банкет и корзина с доставкой до оплаты.</li>'+
  '</ul><h3>Нужно ваше «да» или данные</h3><ol>'+
  '<li>Юрлицо: ООО «ГЮХ» или уже ИП? Реквизиты и адрес в Пирогово.</li>'+
  '<li>Тексты оферты, пользовательского соглашения, политики и согласия на ПД — сейчас заглушки.</li>'+
  '<li>Часы работы и текст «приём заказов не позднее 21:30».</li>'+
  '<li>Зоны доставки: цена, минимум и время (это предложение).</li>'+
  '<li>Сеты, комбо и банкет: составы и цены, посчитанные из меню.</li>'+
  '<li>Акции, кроме первой скидки −10%: именинникам, самовывоз −10%, сет недели, обед в будни, «Кубок чемпиона», промокод ПОДПИСКА −5%.</li>'+
  '<li>Истории блюд и вторые имена вроде «Хинкали Софии» — 79 черновиков.</li>'+
  '<li>Бейджи «Хит / Выбор дня / Новинка / Острое», которые мы расставили без данных продаж.</li>'+
  '<li>WhatsApp для заказов: +7 926 946-50-86. Telegram — бот @Champion_shashlyk_bot.</li>'+
  '<li>Группа ВКонтакте: vk.ru/chempion_shashlyk. Канала MAX пока нет.</li>'+
  '<li>Приложения: ссылка RuStore с текущего сайта — подтвердить; App Store, Google Play и AppGallery — прислать, если они живые.</li>'+
  '<li>Онлайн-оплата картой и СБП — нужен доступ к банку. Пока в заказе: наличные или карта курьеру.</li>'+
  '<li>Можно ли показывать отзывы с текущего сайта (имена и даты).</li>'+
  '</ol></div></aside>';
  while(revMount.firstChild) document.body.insertBefore(revMount.firstChild, document.body.firstChild);
  document.body.classList.add('review');
  var RK={p:'предложение',c:'уточнить',pk:' — предложение, уточнить у Каринэ',rv:'с текущего сайта — подтвердить у Каринэ',soc:'ссылки — заглушки, уточнить у Каринэ',soc2:'ссылки на VK, Telegram и MAX — заглушки',wa:'номера WhatsApp и Telegram для заказов — заглушки',sl:'ссылки — заглушки',n:'на одобрение',ap:'ссылки приложений — подтвердить',lg:'страницы-заглушки, подготовить текст',ip:'уточнить у Каринэ: ООО или ИП',pay:'нужен доступ / на одобрение',code:'промокод ПОДПИСКА −5% от 1 500 ₽ — предложение',gift:'пороги и подарки — заглушка, утвердить у Каринэ'};
  var ROK={faq1:' Все цифры — предложение, их подтвердит Каринэ.',faq2:'Это предложение, ',pay:'Онлайн-оплата и СБП — после подключения банка. ',apps:'Ссылки App Store, Google Play и AppGallery добавим, когда подтвердим, что они живые.'};
  document.querySelectorAll('[data-rk]').forEach(function(el){var v=RK[el.getAttribute('data-rk')];if(v)el.textContent=v});
  document.querySelectorAll('[data-rok]').forEach(function(el){var v=ROK[el.getAttribute('data-rok')];if(v)el.textContent=v});
  var rb=document.getElementById('revbar');
  var syncRevH=function(){if(rb)document.documentElement.style.setProperty('--revh',rb.offsetHeight+'px')};
  syncRevH();window.addEventListener('resize',syncRevH);
}

/* ===== НАСТРОЙКИ (заменить перед запуском) ===== */
var CONFIG={
  WA:'79269465086',            // WhatsApp для заказов (Каринэ)
  TG:'Champion_shashlyk_bot', // Telegram-бот для заказов
  ORDER_API:'https://xn----7sbc2a2amqc.xn--p1ai/api/shashlik/order',
  PICKUP_OFF:0.10,             // предложение: самовывоз −10%
  FIRST_OFF:0.10, FIRST_MIN:2000 // −10% на первый заказ, если сумма блюд от 2 000 ₽
};
/* ===== ПОДАРКИ К ЗАКАЗУ — ЗАГЛУШКА, утвердить у Каринэ =====
   from — порог по сумме блюд (до скидок и доставки), ₽
   items — блюда из меню (часть id после «__» в data.js); выгода считается по ценам меню
   stack:false — гость получает подарок самого высокого достигнутого порога */
var GIFTS={
  stack:false,
  list:[
    {from:2000, title:'Соус шашлычный',   items:['sous-shashlyichnyiy']},
    {from:3500, title:'Лаваш и соленья',  items:['lavash','solenya']},
    {from:5000, title:'Овощи гриль, 1 кг', items:['ovoschi-gril']}
  ]
};
/* Зоны доставки — предложение, уточнить у Каринэ. 500 ₽ в Мытищах — как на текущем сайте. */
var ZONES=[
  {id:'myt',name:'Мытищи',short:'Мытищи (до ~6 км)',fee:500,free:3000,min:0,time:'60–90 мин'},
  {id:'near',name:'Королёв, Пирогово, Лесные Поляны',short:'Ближние города',fee:700,free:4000,min:2000,time:'70–100 мин'},
  {id:'towns',name:'Пушкино, Ивантеевка, Щёлково',short:'Соседние города',fee:800,free:4500,min:2500,time:'80–110 мин'},
  {id:'far',name:'Долгопрудный, Лобня, Москва у МКАД (север и СВАО)',short:'Дальние города и Москва у МКАД',fee:1000,free:5000,min:3000,time:'90–120 мин'},
  {id:'msk',name:'Москва дальше, внутри МКАД',short:'Москва дальше (внутри МКАД)',fee:1300,free:8000,min:4000,time:'90–150 мин'},
  {id:'ask',name:'Другой адрес (Химки, Балашиха, Реутов и дальше)',short:'Другой адрес — уточним',fee:0,free:0,min:0,time:'по договорённости',ask:true}
];
var zoneId='myt';
function zone(){return ZONES.filter(function(z){return z.id===zoneId})[0]||ZONES[0]}
var D=window.DATA, $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var rub=function(n){return Math.round(n).toLocaleString('ru-RU').replace(/,/g,' ')+' ₽'};
function firstMinRub(){return rub(CONFIG.FIRST_MIN)}
function paintFirstMin(){
  $$('.offer, .hx-offer').forEach(function(el){el.innerHTML='<b>−10%</b> на первый заказ от&nbsp;'+firstMinRub()});
  $$('[data-first-min]').forEach(function(el){el.textContent=firstMinRub()});
}
paintFirstMin();
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PROP=REVIEW?'<em class="prop">предложение</em>':'';
var IMG={}; D.items.forEach(function(i){IMG[i.id]=i.img});
var SETIMG={
 'c-champ':['shashlyik__shashlyik-iz-svininyi-sheykalopatka','ovoschi-na-mangale__kartofel-na-mangale','napitki__limonad-natakhtari-tarkhun'],
 'c-chick':['shashlyik-iz-ptitsyi__shashlyik-iz-kurinogo-bedra','ovoschi-na-mangale__kartofel-na-mangale','sous__sous-chesnochnyiy'],
 'c-lula':['shashlyik__lyulya-kebab-iz-baraninyi','ovoschi-na-mangale__kartofel-na-mangale-s-salom','sous__lepeshka'],
 'c-fish':['ryiba-na-mangale__forel','ovoschi-na-mangale__gribyi-na-mangale','sous__sous-chesnochnyiy'],
 'c-shaurma':['shaurma__shaurma-s-kuritsey-i-fri','napitki__kokakola','sous__sous-chesnochnyiy'],
 's-2':['shashlyik__shashlyik-iz-svininyi-sheykalopatka','shashlyik-iz-ptitsyi__shashlyik-iz-kurinogo-bedra','ovoschi-na-mangale__gribyi-na-mangale'],
 's-4':['shashlyik-iz-ptitsyi__shashlyik-iz-kurinogo-bedra','shashlyik__lyulya-kebab-iz-baraninyi','ovoschi-na-mangale__ovoschi-gril'],
 's-kavkaz':['goryachie-blyuda__khinkali-5-sht','goryachie-blyuda__dolma','salatyi-i-zakuski__syir-chanakh'],
 's-halal':['shashlyik__shashlyik-iz-baraninyi-myakot','shashlyik__lyulya-kebab-iz-baraninyi','ovoschi-na-mangale__ovoschi-gril'],
 's-8':['shashlyik__shashlyik-iz-baraninyi-koreyka','shashlyik__shashlyik-iz-svininyi-sheykalopatka','salatyi-i-zakuski__salat-ovoschnoy'],
 's-12':['shashlyik__shashlyik-iz-svininyi-sheykalopatka','shashlyik-iz-ptitsyi__shashlyik-iz-kurinyikh-kryilyishek','salatyi-i-zakuski__solenya']
};
var WEEK={id:'s-2',price:1990}; // сет недели: предложение

/* ===== Акции (баннеры) ===== */
var nb=function(t){return t.replace(/(\d) (\d)/g,'$1\u00a0$2').replace(/ ₽/g,'\u00a0₽').replace(/ (кг|л)(?=[ .,]|$)/g,'\u00a0$1')};
var PROMOS=[
 ['−10%','Первый заказ','от '+firstMinRub()+', без регистрации','Скидка 10% на первый заказ от '+firstMinRub()+'. Без регистрации — отметьте галочку в корзине.',''],
 ['−10%','Именинникам','3 дня до и после праздника','Скидка 10% за 3 дня до и 3 дня после дня рождения, при заказе от 2 000 ₽. Покажите документ курьеру.',PROP],
 ['−10%','Самовывоз','ул. Белобородова, Мытищи','Заберите заказ сами с ул. Белобородова — минус 10% от суммы.',PROP],
 ['1 990 ₽','Сет недели','«Ужин на двоих»','На этой неделе «Ужин на двоих» за 1 990 ₽ вместо 2 290 ₽. Каждую неделю — новый сет.',PROP],
 ['450 ₽','Обед в будни','шаурма + фри + кола, пн–пт 11–16','Пн–Пт с 11 до 16: шаурма с курицей и фри + Coca-Cola 0,5 л за 450 ₽.',PROP],
 ['6-й','Кубок чемпиона','каждый 6-й заказ — подарок','Каждый 6-й заказ от 1 500 ₽ — шашлык из куриного бедра 0,5 кг в подарок. Считаем по номеру телефона.',PROP],
 ['0 ₽','Доставка','бесплатно от 3 000 ₽ в Мытищах','Бесплатно от 3 000 ₽ по Мытищам, от 4 000–8 000 ₽ в других зонах. Цены и время — в разделе «Доставка».',PROP]
];
$('#promoList').innerHTML=PROMOS.map(function(p,i){return '<button type="button" class="pb pb'+(i%4)+'" data-promo="'+i+'"><b>'+nb(p[0])+'</b><span><strong>'+p[1]+'</strong><small>'+nb(p[2])+'</small></span>'+(p[4]?'<em class="prop mini">предл.</em>':'')+'</button>'}).join('');

/* ===== Истории и вес ===== */
var ST=window.STORIES||{};
var ST_LABEL='история — черновик, подтвердить у Каринэ или заменить её реальной';
function stOf(id){return ST[id]||null}
function dispName(id,fb){var s=stOf(id);return (s&&s.alias)?s.alias:fb}
function parseKg(label){var m=String(label).replace(',','.').match(/([\d.]+)\s*кг/i);return m?Math.round(parseFloat(m[1])*10)/10:null}
function kgMap(it){var m={};it.v.forEach(function(x){var k=parseKg(x[0]);if(k)m[String(k)]=x[1]});return m}
function isKg(it){return Object.keys(kgMap(it)).length>0}
function perKg(it){var m=kgMap(it);if(m['1'])return m['1'];var ks=Object.keys(m).map(Number);if(!ks.length)return 0;ks.sort(function(a,b){return b-a});return m[String(ks[0])]/ks[0]}
function priceAt(it,kg){var m=kgMap(it),k=String(kg);if(m[k]!=null)return m[k];return Math.round(perKg(it)*kg/10)*10}
function fmtKg(kg){return String(kg).replace('.',',')+' кг'}
function kgList(){var a=[];for(var i=5;i<=100;i+=5)a.push(i/10);return a}
function defKg(it){var m=kgMap(it);return m['0.5']!=null?0.5:(m['1']!=null?1:Number(Object.keys(m)[0]||1))}
function weightHtml(it){
  var cur=defKg(it);
  var opts=kgList().map(function(k){return '<option value="'+k+'"'+(k===cur?' selected':'')+'>'+fmtKg(k)+'</option>'}).join('');
  return '<div class="wsel"><button type="button" class="wbtn" data-wstep="-0.5" aria-label="Меньше">−</button><select class="wdd" data-w aria-label="Вес">'+opts+'</select><button type="button" class="wbtn" data-wstep="0.5" aria-label="Больше">+</button></div>';
}
var ITEMS={};D.items.forEach(function(i){ITEMS[i.id]=i});
var SFX={};D.items.forEach(function(i){SFX[i.id.split('__')[1]]=i});
var PACKS={};D.sets.concat(D.combos).forEach(function(p){PACKS[p.id]=p});

/* ===== Бейджи: [текст, цвет, предположение?] — «предположение» = пунктир в режиме черновика ===== */
var BDG={
 'dolma':[['Хит','hit',0]],
 'postnaya-dolma':[['Веган','veg',0]],
 'khinkali-5-sht':[['Хит','hit',1]],
 'shashlyik-iz-svininyi-sheykalopatka':[['Хит','hit',1]],
 'lyulya-kebab-iz-baraninyi':[['Хит','hit',1]],
 'shashlyik-iz-kurinogo-bedra':[['Хит','hit',1]],
 'shaurma-s-kuritsey':[['🐔 Курица','chicken',0]],
 'shaurma-s-kuritsey-i-fri':[['Хит','hit',1],['🐔 Курица','chicken',0],['+ фри','fri',0]],
 'shaurma-s-lyulya':[['🥩 Люля','lula',0]],
 'shaurma-s-lyulya-i-fri':[['🥩 Люля','lula',0],['+ фри','fri',0]],
 'shaurma-so-svininoy':[['🐷 Свинина','pork',0]],
 'shaurma-so-svininoy-i-fri':[['🐷 Свинина','pork',0],['+ фри','fri',0]],
 'plov-tashkentskiy':[['Выбор дня','day',1]],
 'kharcho':[['Острое','hot',1]],
 'sous-shashlyichnyiy':[['Острое','hot',1]],
 'c-lula':[['Новинка','new',1]],'c-fish':[['Новинка','new',1]]
};
function packPrice(s){return s.id===WEEK.id?WEEK.price:s.price}
function packOld(s){return s.id===WEEK.id?s.price:s.full}
var PERS={'kombo-tsyipa':'на 4 персоны','kombo-xl':'на 4 персоны','kombo-xxl':'на 6 персон'};
function personsOf(who){
  var m=String(who).match(/(\d+)(?:[–-](\d+))?/);if(!m)return '';var n=m[2]?m[1]+'–'+m[2]:m[1],last=+(m[2]||m[1]);
  return 'на '+n+(last===1?' персону':(last<5&&!m[2]?' персоны':(last<5?' персоны':' персон')));
}
function badgesFor(id,pack){
  var out=[];var key=pack?id:(ITEMS[id]?id.split('__')[1]:id);
  if(pack&&pack.tag)out.push([pack.tag,id===WEEK.id?'day':(pack.tag==='Хит'?'hit':'tag'),1]);
  (BDG[key]||[]).forEach(function(b){if(!out.some(function(o){return o[0]===b[0]}))out.push(b)});
  var pe=pack?personsOf(pack.who):PERS[key];if(pe)out.push([pe,'pers',pack?1:0]);
  return out.slice(0,3);
}
function bdgHtml(list){return list.length?'<div class="bdgs">'+list.map(function(b){return '<span class="bdg b-'+b[1]+(b[2]?' q':'')+'">'+esc(b[0])+'</span>'}).join('')+'</div>':''}

/* ===== Карточка (одна для блюд, сетов и комбо) ===== */
var CART_ICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5.2 4l.6 3H21l-2 8H7.4L4.3 2H1v2h3.3z"/></svg>';
function plusBtn(title){return '<button class="plus" type="button" aria-label="Добавить '+esc(title)+'">'+CART_ICO+'</button>'}
function stLink(id,label){return stOf(id)?'<button type="button" class="st-link" data-open="'+id+'" data-focus="story">'+label+' <i class="dr">черновик</i></button>':''}
function itemCard(it){
  var kg=isKg(it), title=dispName(it.id,it.name);
  var wtline=kg?'<div class="wt">'+fmtKg(defKg(it))+'</div>':'';
  var ctl=kg?weightHtml(it):(it.v.length>1?'<select class="wdd wide" data-vsel aria-label="Объём">'+it.v.map(function(x,k){return '<option value="'+k+'">'+esc(x[0])+'</option>'}).join('')+'</select>':'<div class="wt">'+esc(it.v[0][0])+'</div>');
  var price=kg?priceAt(it,defKg(it)):it.v[0][1];
  return '<div class="item'+(kg?' kg':'')+'" data-id="'+it.id+'"'+(kg?' data-kg="'+defKg(it)+'"':'')+'><div class="ph'+(it.img?'':' none')+'" data-open="'+it.id+'">'+(it.img?'<img src="'+it.img+'" alt="'+esc(title)+'" loading="lazy" width="320" height="240">':'Фото будет')+bdgHtml(badgesFor(it.id))+'</div><div class="item-b"><h4 data-open="'+it.id+'">'+esc(title)+'</h4>'+(title!==it.name?'<div class="orig">'+esc(it.name)+'</div>':'')+wtline+ctl+'<div class="row"><span class="p">'+rub(price)+'</span>'+plusBtn(title)+'</div>'+stLink(it.id,'история')+'</div></div>';
}
function packCard(s){
  var title=dispName(s.id,s.name), im=IMG[(SETIMG[s.id]||[])[0]]||'';
  var wt=s.who+(s.meat?' · мяса '+String(s.meat).replace('.',',')+' кг':'');
  return '<div class="item pack" data-id="'+s.id+'" data-pack="1"><div class="ph" data-open="'+s.id+'"><img src="'+im+'" alt="'+esc(title)+'" loading="lazy" width="320" height="240">'+bdgHtml(badgesFor(s.id,s))+'</div><div class="item-b"><h4 data-open="'+s.id+'">'+esc(title)+'</h4><div class="wt">'+esc(wt)+'</div><div class="row"><span class="p"><span class="pl">'+(packOld(s)>packPrice(s)?'<s>'+rub(packOld(s))+'</s>':'')+'<em class="prop mini">предл.</em></span>'+rub(packPrice(s))+'</span>'+plusBtn(title)+'</div><button type="button" class="st-link" data-open="'+s.id+'">состав'+(stOf(s.id)?' и история <i class="dr">черновик</i>':'')+'</button></div></div>';
}

/* ===== Витрина ===== */
var byCat={};D.items.forEach(function(i){(byCat[i.cat]=byCat[i.cat]||[]).push(i)});
var HITS=['s-2','shashlyik-iz-svininyi-sheykalopatka','lyulya-kebab-iz-baraninyi','khinkali-5-sht','s-4','shashlyik-iz-kurinogo-bedra','dolma','shaurma-s-kuritsey-i-fri'];
$('#hitList').innerHTML=HITS.map(function(k){return PACKS[k]?packCard(PACKS[k]):itemCard(SFX[k])}).join('');
$('#setList').innerHTML=D.sets.map(packCard).join('')+(byCat.kombo||[]).map(itemCard).join('');
$('#comboList').innerHTML=D.combos.map(packCard).join('');
var GROUPS=[
 ['cat-meat','Шашлык из мяса',['meat'],'Цена за сырой вес — готовый шашлык весит примерно на треть меньше.'],
 ['cat-bird','Птица на мангале',['bird'],'Цена за сырой вес.'],
 ['cat-fish','Рыба на мангале',['fish'],'Цена за сырой вес.'],
 ['cat-kitchen','Кавказская кухня и супы',['hot','soups'],''],
 ['cat-shaurma','Шаурма',['shaurma'],''],
 ['cat-sides','Гарниры и салаты',['garnish','salads'],''],
 ['cat-drinks','Хлеб, соусы, напитки',['bread','drinks'],''],
 ['cat-raw','Маринованное мясо — жарите сами',['raw'],'Сырое мясо в нашем маринаде — для дачи и пикника.']
];
$('#menuList').innerHTML=GROUPS.map(function(g){
 var arr=[];g[2].forEach(function(c){arr=arr.concat(byCat[c]||[])});
 return '<div class="cat blk" id="'+g[0]+'"><h2>'+g[1]+(g[3]?' <small>'+g[3]+'</small>':'')+'</h2><div class="grid">'+arr.map(itemCard).join('')+'</div></div>';
}).join('');

function setKg(card,kg){var it=ITEMS[card.dataset.id];kg=Math.round(kg*10)/10;if(kg<0.5)kg=0.5;if(kg>10)kg=10;card.dataset.kg=String(kg);var sel=$('[data-w]',card);if(sel)sel.value=String(kg);$('.p',card).textContent=rub(priceAt(it,kg));var wt=$('.wt',card);if(wt)wt.textContent=fmtKg(kg)}
function cardState(card){ // что сейчас выбрано в карточке блюда
  var it=ITEMS[card.dataset.id];
  if(isKg(it)){var kg=+card.dataset.kg||defKg(it);return {key:it.id+'|kg:'+kg,sub:fmtKg(kg),price:priceAt(it,kg)}}
  var vs=$('[data-vsel]',card),k=vs?+vs.value:0;return {key:it.id+'|'+k,sub:it.v[k][0],price:it.v[k][1]}
}
function addItem(it,st,btn,q){
  var name=dispName(it.id,it.name);
  add({key:st.key,name:name,sub:st.sub+(name!==it.name?' · '+it.name:''),price:st.price,img:it.img},q);
  tick(btn);
}
function addPack(s,btn,q){add({key:s.id,name:dispName(s.id,s.name),sub:s.who,price:packPrice(s),img:IMG[(SETIMG[s.id]||[])[0]]||''},q);tick(btn)}
function tick(b){if(!b)return;b.classList.add('ok');b.innerHTML='✓';setTimeout(function(){b.classList.remove('ok');b.innerHTML=CART_ICO},700)}
document.addEventListener('click',function(e){
 var t=e.target;
 var po=t.closest('[data-promo]');if(po){var p=PROMOS[+po.dataset.promo];openInfo(p[1],'<p class="st-full">'+nb(p[3])+'</p>'+(p[4]?'<p>'+PROP_FULL+'</p>':'')+'<button class="btn btn-red w100" data-go="#hits">Выбрать блюда</button>');return}
 var go=t.closest('[data-go]');if(go){closeAll();var el=$(go.dataset.go);if(el)el.scrollIntoView();return}
 var op=t.closest('[data-open]');
 var card=t.closest('.item');
 if(card&&!op){
  var st=t.closest('[data-wstep]');
  if(st){e.preventDefault();var it0=ITEMS[card.dataset.id];setKg(card,(+card.dataset.kg||defKg(it0))+(+st.dataset.wstep));return}
  if(t.closest('.plus')){if(card.dataset.pack)addPack(PACKS[card.dataset.id],t.closest('.plus'));else addItem(ITEMS[card.dataset.id],cardState(card),t.closest('.plus'));return}
 }
 if(op){e.preventDefault();openPop(op.dataset.open,op.dataset.focus);return}
 var a=t.closest('[data-add-id]');if(a){var id=a.dataset.addId;
   if(PACKS[id])addPack(PACKS[id]);else{var c=$('.item[data-id="'+id+'"]');var it=ITEMS[id];addItem(it,c?cardState(c):(isKg(it)?{key:id+'|kg:'+defKg(it),sub:fmtKg(defKg(it)),price:priceAt(it,defKg(it))}:{key:id+'|0',sub:it.v[0][0],price:it.v[0][1]}))}
   closeAll();return}
});
document.addEventListener('change',function(e){
 var sel=e.target.closest('[data-w]');if(sel){setKg(sel.closest('.item'),+sel.value);return}
 var vs=e.target.closest('[data-vsel]');if(vs){var card=vs.closest('.item'),it=ITEMS[card.dataset.id];$('.p',card).textContent=rub(it.v[+vs.value][1])}
});
var PROP_FULL=REVIEW?'<em class="prop">предложение, согласовать с Каринэ</em>':'';

/* ===== Банкет ===== */
$('#bqList').innerHTML=D.banquet.map(function(b){
 return '<div class="bqc"><h3>Банкет '+esc(b.name)+'</h3><div class="m">'+esc(b.meat)+'</div><p>'+esc(b.menu)+'</p><div class="tiers">'+b.tiers.map(function(t){return '<div><small>'+(t.to>500?'от '+t.frm:t.frm+'–'+t.to)+' гостей</small><b>'+rub(t.price)+'</b></div>'}).join('')+'</div><div class="from">цена за гостя · по меню было бы '+rub(b.base)+' '+PROP+'</div></div>';
}).join('');
var bqSel=1;
$('#bqSeg').innerHTML=D.banquet.map(function(b,i){return '<button type="button" data-b="'+i+'"'+(i===bqSel?' class="on"':'')+'>'+esc(b.name.replace(/[«»]/g,''))+'</button>'}).join('');
function calc(){var g=+$('#guests').value,b=D.banquet[bqSel],t=b.tiers.filter(function(t){return g>=t.frm&&g<=t.to})[0];
 $('#gOut').textContent=g+(g>=100?'+':'');$('#perG').textContent=rub(t.price);$('#totG').textContent=rub(t.price*g);
 $('#calcNote').innerHTML='Меню «'+b.name.replace(/[«»]/g,'')+'» на '+g+' гостей. Предварительный расчёт, точную сумму и состав подтвердит администратор. '+PROP;
 return {g:g,b:b,t:t}}
$('#guests').addEventListener('input',calc);
$('#bqSeg').addEventListener('click',function(e){var b=e.target.closest('[data-b]');if(!b)return;bqSel=+b.dataset.b;$$('#bqSeg button').forEach(function(x){x.classList.toggle('on',x===b)});calc()});
calc();
$('#bqSend').addEventListener('click',function(){var r=calc();openLink(waUrl('Здравствуйте! Хочу заказать банкет.\nМеню: '+r.b.name+'\nГостей: '+r.g+'\nПредварительно: '+rub(r.t.price)+' × '+r.g+' = '+rub(r.t.price*r.g)+'\nДата и время: \nАдрес / самовывоз: '))});

/* ===== Соцсети (заглушки) ===== */
var SOC=[['ВКонтакте','VK','https://vk.ru/chempion_shashlyk'],['Telegram','Telegram','https://t.me/Champion_shashlyk_bot']];
$$('[data-soc-list]').forEach(function(box){box.innerHTML=SOC.map(function(s){return '<a href="'+s[2]+'" class="soc" target="_blank" rel="noopener">'+s[1]+'</a>'}).join('')});
$('#socBtn').addEventListener('click',function(){var p=$('#socPop');p.hidden=!p.hidden;if(!p.hidden)p.style.top=Math.round($('#top').getBoundingClientRect().bottom+6)+'px';this.setAttribute('aria-expanded',String(!p.hidden))});
window.addEventListener('scroll',function(){var p=$('#socPop');if(!p.hidden){p.hidden=true;$('#socBtn').setAttribute('aria-expanded','false')}},{passive:true});
document.addEventListener('click',function(e){var p=$('#socPop');if(!p.hidden&&!e.target.closest('#socPop')&&!e.target.closest('#socBtn')){p.hidden=true;$('#socBtn').setAttribute('aria-expanded','false')}});

/* ===== Корзина ===== */
var cart=[];try{cart=JSON.parse(localStorage.getItem('cms_cart')||'[]')}catch(e){}
var mode='delivery',codeOk=false;
var CODE={name:'ПОДПИСКА',off:0.05,min:1500};
function save(){try{localStorage.setItem('cms_cart',JSON.stringify(cart))}catch(e){}}
function add(x,q){q=q||1;var f=cart.filter(function(c){return c.key===x.key})[0];if(f)f.q+=q;else{x.q=q;cart.push(x)}save();render();giftToast(x.name+(x.sub?' · '+String(x.sub).split(' · ')[0]:'')+(q>1?' × '+q:''))}
/* ===== Подарки: расчёт ===== */
function giftVal(g){return g.items.reduce(function(a,k){var it=SFX[k];return a+(it?it.v[0][1]:0)},0)}
function giftState(sub){var L=GIFTS.list.slice().sort(function(a,b){return a.from-b.from});
  var got=L.filter(function(g){return sub>=g.from}),next=L.filter(function(g){return sub<g.from})[0]||null;
  if(!GIFTS.stack&&got.length)got=[got[got.length-1]];
  return {got:got,next:next,left:next?next.from-sub:0,top:L[L.length-1],save:got.reduce(function(a,g){return a+giftVal(g)},0)}}
function giftSub(){return cart.reduce(function(a,c){return a+c.price*c.q},0)}
function giftToast(name){var g=giftState(giftSub()),line;
  if(g.next&&g.got.length)line='<span class="ok">Подарок ваш: '+esc(g.got[0].title.toLowerCase())+'!</span><span>Ещё '+rub(g.left)+' — и будет '+esc(g.next.title.toLowerCase())+'</span>';
  else if(g.next)line='<span>Осталось '+rub(g.left)+' до подарка: '+esc(g.next.title.toLowerCase())+'</span>';
  else line='<span class="ok">Подарок ваш: '+esc(g.got.map(function(x){return x.title.toLowerCase()}).join(', '))+'! Выгода '+rub(g.save)+'</span>';
  toastHtml('<b>Добавлено: '+esc(name)+'</b>'+line,3200)}
function giftBoxHtml(sub,compact){var g=giftState(sub),L=GIFTS.list,max=g.top.from;
  var pct=Math.min(100,sub/max*100);
  var h='<div class="gp"><div class="gp-bar"><u style="width:'+pct+'%"></u>'+L.map(function(x){return '<i class="'+(sub>=x.from?'on':'')+'" style="left:'+(x.from/max*100)+'%"></i>'}).join('')+'</div>';
  h+='<div class="gp-t">';
  if(g.got.length)h+='<b class="ok">В подарок: '+esc(g.got.map(function(x){return x.title}).join(', '))+' · выгода '+rub(g.save)+'</b>';
  if(g.next)h+='<span>'+(sub?'Ещё ':'Закажите от ')+rub(sub?g.left:g.next.from)+(sub?' до подарка: ':' — подарок: ')+esc(g.next.title.toLowerCase())+'</span>';
  else if(sub)h+='<span>Максимальный подарок — ваш</span>';
  return h+'</div></div>'}
function giftLines(){var g=giftState(giftSub());return g.got}
function sums(){var sub=cart.reduce(function(a,c){return a+c.price*c.q},0);var first=$('[name=first]').checked&&sub>=CONFIG.FIRST_MIN;
 var code=codeOk&&sub>=CODE.min;
 var off=0,why='';if(mode==='pickup'){off=CONFIG.PICKUP_OFF;why='Самовывоз −10%'}
 if(first&&CONFIG.FIRST_OFF>off){off=CONFIG.FIRST_OFF;why='Скидка −10% на первый заказ (сумма блюд от '+firstMinRub()+')'}
 if(code&&CODE.off>off){off=CODE.off;why='Промокод '+CODE.name+' −5%'}
 var disc=Math.round(sub*off),pay=sub-disc,z=zone(),del=0,delLabel='',hint='',need=0,ask=false;
 if(mode==='delivery'&&sub>0){
   if(z.ask){ask=true;del=0;delLabel='Доставка — уточним по адресу'}
   else if(pay>=z.free){del=0;delLabel='Доставка ('+z.short+')'}
   else{del=z.fee;delLabel='Доставка ('+z.short+')';hint='До бесплатной доставки в этой зоне: '+rub(z.free-pay)+'. '+z.time+'.'}
   if(z.min&&pay<z.min) need=z.min;
 }
 return {sub:sub,disc:disc,why:why,del:del,delLabel:delLabel,hint:hint,need:need,ask:ask,z:z,pay:pay,total:sub-disc+del}}
var UP=['sous-shashlyichnyiy','lavash','kokakola','sous-chesnochnyiy','lepeshka','limonad-natakhtari-tarkhun'];
function renderUpsell(){
 var box=$('#upsell');if(!cart.length){box.hidden=true;box.innerHTML='';return}
 var list=UP.filter(function(k){var it=SFX[k];return it&&!cart.some(function(c){return c.key.indexOf(it.id+'|')===0})}).slice(0,4);
 if(!list.length){box.hidden=true;box.innerHTML='';return}
 box.hidden=false;
 box.innerHTML='<b>Добавьте к заказу</b><div class="up-row">'+list.map(function(k){var it=SFX[k];return '<button type="button" class="up" data-up="'+k+'">'+(it.img?'<img src="'+it.img+'" alt="" width="40" height="40">':'')+'<span>'+esc(dispName(it.id,it.name))+'<small>'+esc(it.v[0][0])+' · '+rub(it.v[0][1])+'</small></span><i>+</i></button>'}).join('')+'</div>';
}
function zoneLine(){var z=zone();
 if(z.ask)return 'Стоимость и время назовём по адресу.';
 return 'Доставка '+rub(z.fee)+' · бесплатно от '+rub(z.free)+' · '+z.time+(z.min?' · минимум '+rub(z.min):'')+(REVIEW?' <em class="prop mini">предл.</em>':'')}
function render(){var n=cart.reduce(function(a,c){return a+c.q},0),s=sums();
 $('#cartSum').textContent=rub(s.sub);var cc=$('#cartCount');cc.textContent=n||'';if(n)cc.removeAttribute('data-z');else cc.setAttribute('data-z','');
 var nc=$('#navCount'),nl=$('#navLab');
 if(nc){nc.textContent=n||'';if(n)nc.removeAttribute('data-z');else nc.setAttribute('data-z','')}
 if(nl)nl.textContent=n?rub(s.sub):'Корзина';
 if($('#navCart'))$('#navCart').classList.toggle('has',n>0);

 $('#barSum').textContent=rub(s.sub-s.disc);$('#barCnt').textContent=n?n+' поз. · ':'';
 var h='',pct=0;
 if(n){
  if(mode==='pickup')h='Самовывоз: Мытищи, ул. Белобородова, вл. 2Б';
  else if(s.ask)h='Доставку по этому адресу посчитаем при подтверждении';
  else if(s.need){h='Минимум в зоне — '+rub(s.need)+', добавьте ещё '+rub(s.need-s.pay);pct=Math.min(100,s.pay/s.need*100)}
  else if(s.del===0){h='✓ Доставка бесплатно';pct=100}
  else{h='До бесплатной доставки — '+rub(s.z.free-s.pay)+' (сейчас '+rub(s.del)+')';pct=Math.min(100,s.pay/s.z.free*100)}
 }
 $('#barHint').innerHTML='<span>'+h+'</span><u style="width:'+pct+'%"></u>';
 $('#bar').classList.toggle('show',n>0&&!$('#cart').classList.contains('show'));
 $('#cartItems').innerHTML=n?cart.map(function(c,i){var minusLab=c.q===1?'Удалить позицию':'Меньше';
  return '<div class="ci">'+(c.img?'<img src="'+c.img+'" alt="">':'')+'<div class="n">'+esc(c.name)+'<small>'+esc(c.sub)+' · '+rub(c.price)+'</small></div><div class="s">'+rub(c.price*c.q)+'</div><div class="ci-act"><div class="qty"><button type="button" data-q="-1" data-i="'+i+'" aria-label="'+minusLab+'">−</button><span>'+c.q+'</span><button type="button" data-q="1" data-i="'+i+'" aria-label="Больше">+</button></div><button type="button" class="rm" data-rm="'+i+'" aria-label="Удалить '+esc(c.name)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 3h5.6l.8 1.5H19v2H5V4.5h3.4L9.2 3zM7 8h10v12.5c0 .8-.7 1.5-1.5 1.5h-7C7.7 22 7 21.3 7 20.5V8zm3 2.5V19h1.5V10.5H10zm3.5 0V19H15V10.5h-1.5z"/></svg><span>Удалить</span></button></div></div>'}).join(''):'<div class="empty">Корзина пока пустая. Добавьте блюда из меню.</div>';
 renderUpsell();
 var gb=$('#giftBox');if(gb){gb.hidden=!n;gb.innerHTML=n?'<div class="gb-h"><b>Подарки к заказу</b>'+(REVIEW?' <em class="prop mini">заглушка</em>':'')+'</div>'+giftBoxHtml(s.sub)+giftLines().map(function(g){return '<div class="ci gift-ci">'+(SFX[g.items[0]]&&SFX[g.items[0]].img?'<img src="'+SFX[g.items[0]].img+'" alt="">':'')+'<div class="n">'+esc(g.title)+'<small>подарок к заказу от '+rub(g.from)+'</small></div><div class="s"><s>'+rub(giftVal(g))+'</s> 0 ₽</div></div>'}).join(''):''}
 var gpr=$('#giftProg');if(gpr)gpr.innerHTML=giftBoxHtml(s.sub);
 var t='<div><span>Блюда</span><span>'+rub(s.sub)+'</span></div>';
 if(s.disc)t+='<div><span>'+s.why+'</span><span>−'+rub(s.disc)+'</span></div>';
 if(s.sub>0&&s.sub<CONFIG.FIRST_MIN)t+='<span class="hint">Скидка −10% на первый заказ — от '+rub(CONFIG.FIRST_MIN)+', осталось '+rub(CONFIG.FIRST_MIN-s.sub)+'</span>';
 if(mode==='delivery'){
   var dv=s.ask?'уточним':(s.sub?(s.del?rub(s.del):'бесплатно'):'—');
   t+='<div><span>'+(s.delLabel||'Доставка')+'</span><span>'+dv+'</span></div>';
   if(s.hint)t+='<span class="hint">'+s.hint+'</span>';
   if(s.need)t+='<span class="hint warn">Минимум заказа в этой зоне: '+rub(s.need)+'. Добавьте ещё '+rub(s.need-s.pay)+'.</span>';
   if(REVIEW)t+='<span class="hint">Цены зон — предложение, уточнить у Каринэ.</span>';
 }
 t+='<div class="t"><span>Итого</span><span>'+(s.ask&&s.sub?rub(s.total)+' + доставка':'')+(s.ask&&s.sub?'':rub(s.total))+'</span></div>';$('#totals').innerHTML=t;
 $('#zoneInfo').innerHTML=zoneLine();
}
$('#cartItems').addEventListener('click',function(e){
  var rm=e.target.closest('[data-rm]');
  if(rm){cart.splice(+rm.dataset.rm,1);save();render();return}
  var b=e.target.closest('[data-q]');if(!b)return;var c=cart[+b.dataset.i];c.q+=+b.dataset.q;if(c.q<=0)cart.splice(+b.dataset.i,1);save();render()});
$('#upsell').addEventListener('click',function(e){var b=e.target.closest('[data-up]');if(!b)return;var it=SFX[b.dataset.up];add({key:it.id+'|0',name:dispName(it.id,it.name),sub:it.v[0][0],price:it.v[0][1],img:it.img})});
$('#modeSeg').addEventListener('click',function(e){var b=e.target.closest('[data-mode]');if(!b)return;mode=b.dataset.mode;$$('#modeSeg button').forEach(function(x){x.classList.toggle('on',x===b)});$('#orderForm').classList.toggle('hide-d',mode==='pickup');render()});
$('[name=first]').addEventListener('change',render);
function applyCode(){var v=$('#codeIn').value.trim().toUpperCase(),m=$('#codeMsg');
 if(!v){codeOk=false;m.innerHTML='';render();return}
 if(v===CODE.name){codeOk=true;var sub=sums().sub;m.innerHTML=(sub>=CODE.min?'Промокод применён: −5%. ':'Промокод ПОДПИСКА действует от '+rub(CODE.min)+'. ')+PROP}
 else{codeOk=false;m.textContent='Такого промокода нет'}
 render()}
$('#codeBtn').addEventListener('click',applyCode);
$('#codeIn').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();applyCode()}});

/* ===== Окна ===== */
function openSheet(id){$(id).classList.add('show');$(id).setAttribute('aria-hidden','false');$('#sheetBg').classList.add('show');$('#bar').classList.remove('show')}
function closeStory(){var sh=$('#story');sh.classList.remove('show');sh.setAttribute('aria-hidden','true')}
function openCart(){closeStory();openSheet('#cart');syncAppNav()}
function closeCart(){$('#cart').classList.remove('show');$('#cart').setAttribute('aria-hidden','true');if(!$('#story').classList.contains('show'))$('#sheetBg').classList.remove('show');render()}
function closeAll(){closeCart();closeStory();$('#sheetBg').classList.remove('show');render()}
function openInfo(title,html){$('#storyTitle').textContent=title;$('#storyBody').innerHTML=html;$('#story').scrollTop=0;openSheet('#story')}
function openDetail(id,focus){
  var it=ITEMS[id],pack=PACKS[id],s=stOf(id);if(!it&&!pack)return;
  var name=dispName(id,(it&&it.name)||pack.name);
  var imgs=it?(it.img?[it.img]:[]):(SETIMG[id]||[]).map(function(k){return IMG[k]}).filter(Boolean);
  var h=imgs.length?'<div class="st-ph'+(imgs.length>1?' multi':'')+'">'+imgs.map(function(u){return '<img src="'+u+'" alt="">'}).join('')+'</div>':'';
  h+=bdgHtml(badgesFor(id,pack||null));
  if(it){
    if(s&&s.alias)h+='<p class="st-orig">В меню: '+esc(it.name)+'</p>';
    h+='<p class="st-meta">'+(isKg(it)?'цена за сырой вес · от '+rub(priceAt(it,0.5))+' за 0,5 кг':esc(it.v.map(function(x){return x[0]+' — '+rub(x[1])}).join(' · ')))+'</p>';
    if(it.desc)h+='<p class="st-desc">'+esc(it.desc)+'</p>';
  }else{
    h+='<p class="st-meta">'+esc(pack.who)+(pack.meat?' · мяса '+String(pack.meat).replace('.',',')+' кг (сырой вес)':'')+'</p>';
    h+='<ul class="comp">'+pack.lines.map(function(l){return '<li><span>'+esc(l.t)+(l.q>1&&!/× /.test(l.t)&&!/ [0-9,]+ кг$/.test(l.t)?' × '+l.q:'')+'</span><span>'+rub(l.sum)+'</span></li>'}).join('')+'</ul>';
    h+='<p class="st-pr">'+(packOld(pack)>packPrice(pack)?'<s>'+(id===WEEK.id?'обычно ':'по меню ')+rub(packOld(pack))+'</s> ':'')+'<b>'+rub(packPrice(pack))+'</b>'+(packOld(pack)>packPrice(pack)?' <span class="save">выгода '+rub(packOld(pack)-packPrice(pack))+'</span>':'')+'</p><p>'+PROP_FULL+'</p>';
  }
  if(s)h+='<div id="stSec"><h3 class="st-h">История</h3><p class="st-full">'+esc(s.story)+'</p>'+(REVIEW?'<p><em class="prop">'+ST_LABEL+'</em></p>':'')+'</div>';
  h+='<button class="btn btn-red w100" data-add-id="'+id+'">В корзину</button>';
  openInfo(name,h);
  if(focus==='story'){var el=$('#stSec');if(el)setTimeout(function(){$('#story').scrollTop=el.offsetTop-60},30)}
}
$('#sheetBg').addEventListener('click',closeAll);$('[data-close]').addEventListener('click',closeCart);
$('[data-close-story]').addEventListener('click',function(){closeStory();if(!$('#cart').classList.contains('show'))$('#sheetBg').classList.remove('show');render()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!$('#pop').hidden)closePop();else closeAll()}});
$('#cartBtn').addEventListener('click',openCart);$('#barBtn').addEventListener('click',openCart);

/* ===== Отправка заказа ===== */
function orderText(orderNo){var f=$('#orderForm'),s=sums(),L=[(orderNo?('Заказ №'+orderNo+' с сайта «Чемпион мира по шашлыкам»'):'Заказ с сайта «Чемпион мира по шашлыкам»'),''];
 cart.forEach(function(c){L.push('• '+c.name+' ('+c.sub+') × '+c.q+' = '+rub(c.price*c.q))});
 var gl=giftLines();gl.forEach(function(g){L.push('Подарок к заказу: '+g.title+' (по меню '+rub(giftVal(g))+', в подарок)')});
 L.push('');if(s.disc)L.push(s.why+': −'+rub(s.disc));
 if(mode==='pickup')L.push('Самовывоз: Мытищи, ул. Белобородова, вл. 2Б');
 else{L.push('Зона: '+s.z.name);L.push(s.ask?'Доставка: уточнить по адресу':'Доставка: '+(s.del?rub(s.del):'бесплатно')+', ориентир '+s.z.time)}
 var payMap={cash:'наличными курьеру',card:'картой курьеру',online:'картой онлайн или СБП'};
 var pay=(f.pay&&f.pay.value)||'cash';
 L.push('Итого: '+(s.ask?rub(s.total)+' + доставка':rub(s.total)));
 L.push('Оплата: '+(payMap[pay]||pay),'','Имя: '+f.name.value,'Телефон: '+f.phone.value);
 if(mode==='delivery')L.push('Адрес: '+f.addr.value);if(f.time.value)L.push('Когда: '+f.time.value);if(f.comment.value)L.push('Комментарий: '+f.comment.value);
 return L.join('\n')}
function waUrl(t){return 'https://wa.me/'+CONFIG.WA+'?text='+encodeURIComponent(t)}
function tgUrl(t){return 'https://t.me/'+CONFIG.TG+(CONFIG.TG.charAt(0)=='+'?'':'?text='+encodeURIComponent(t))}
function openLink(u){window.open(u,'_blank','noopener')}
function valid(){var f=$('#orderForm');if(!cart.length){toast('Добавьте блюда в корзину');return false}
 if(!f.name.value.trim()||f.phone.value.replace(/\D/g,'').length<10){toast('Укажите имя и телефон');return false}
 if(mode==='delivery'&&!f.addr.value.trim()){toast('Укажите адрес доставки');return false}
 var s=sums();if(mode==='delivery'&&s.need){toast('В этой зоне минимум заказа '+rub(s.need));return false}return true}
function showThanks(via){var b=$('#thanks');
 b.innerHTML='<b>Заказ открыт в '+via+'</b><p>Нажмите «Отправить» в чате — администратор подтвердит время и перезвонит.</p><p class="th-sub">Хотите −5% на следующий заказ? Подпишитесь на нас и введите промокод <b>'+CODE.name+'</b>. '+PROP+'</p><div class="soc-links">'+SOC.map(function(s){return '<a href="'+s[2]+'" class="soc" target="_blank" rel="noopener">'+s[1]+'</a>'}).join('')+'</div><button type="button" class="th-clear" id="thClear">Очистить корзину</button>';
 b.hidden=false;$('#cart').scrollTop=0;
 $('#thClear').addEventListener('click',function(){cart=[];save();b.hidden=true;render()})}
$('#orderForm').addEventListener('submit',function(e){e.preventDefault();if(valid()){openLink(waUrl(orderText()));showThanks('WhatsApp')}});
$('#sendTg').addEventListener('click',function(){if(!valid())return;var t=orderText();try{navigator.clipboard.writeText(t)}catch(e){}toast('Текст заказа скопирован — вставьте его в чат');openLink(tgUrl(t));showThanks('Telegram')});
$('#waLink').href=waUrl('Здравствуйте! Хочу сделать заказ.');$('#tgLink').href='https://t.me/'+CONFIG.TG;
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.remove('rich');t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},1800)}
function toastHtml(h,ms){var t=$('#toast');t.innerHTML=h;t.classList.add('rich','show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},ms||2600)}

/* ===== Вкладки: подсветка текущего раздела ===== */
var tabs=$$('#tabs a'),secs=tabs.map(function(a){return $(a.getAttribute('href'))}),curTab=-1,tick2=false;
function syncTabs(){tick2=false;var y=128,idx=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=y)idx=i});
 if(window.scrollY<200){idx=-1}
 if(idx!==curTab){curTab=idx;tabs.forEach(function(a,k){a.classList.toggle('on',k===idx)});
 var a=tabs[idx];if(a){var nav=$('#tabs');nav.scrollTo({left:a.offsetLeft-16,behavior:'smooth'})}}
 syncAppNav()}
function syncAppNav(){
  var nav=$('#appnav');if(!nav)return;
  var cartOpen=$('#cart')&&$('#cart').classList.contains('show');
  var cur='home';
  if(cartOpen)cur='cart';
  else{
    var info=$('#info'), gifts=$('#gifts'), tabs0=$('#find'), y=150;
    if(info&&info.getBoundingClientRect().top<=y)cur='ship';
    else if(tabs0&&tabs0.getBoundingClientRect().top<=y+20)cur='menu';
    else if(gifts&&gifts.getBoundingClientRect().top<=y+60)cur='promo';
    else cur='home';
  }
  nav.querySelectorAll('[data-nav]').forEach(function(el){el.classList.toggle('on',el.getAttribute('data-nav')===cur)});
}
window.addEventListener('scroll',function(){if(!tick2){tick2=true;requestAnimationFrame(syncTabs)}},{passive:true});
(function(){
  var nav=$('#appnav');if(!nav)return;
  nav.addEventListener('click',function(e){
    var el=e.target.closest('[data-nav]');if(!el)return;
    var k=el.getAttribute('data-nav');
    if(k==='cart'){e.preventDefault();openCart();syncAppNav();return}
    if(k==='home'){e.preventDefault();closeAll();window.scrollTo({top:0,behavior:'smooth'});syncAppNav();return}
    if(k==='ship'){e.preventDefault();var d=$('#delivery');if(d)d.open=true;var t=$('#info');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});syncAppNav();return}
    if(k==='promo'||k==='menu'){e.preventDefault();var href=el.getAttribute('href');var t=href&&$(href);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});syncAppNav()}
  });
})();
/* ссылки на сворачиваемые блоки открывают их */
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;var el=$(a.getAttribute('href'));if(el&&el.tagName==='DETAILS')el.open=true});

/* ===== Зона доставки: выбор в шапке и в корзине синхронны ===== */
(function(){var opts=ZONES.map(function(z){return '<option value="'+z.id+'">'+z.short+(z.ask?'':' — '+z.fee+' ₽')+'</option>'}).join('');
 ['#zoneSel','#zoneHero'].forEach(function(id){var sel=$(id);sel.innerHTML=opts;sel.value=zoneId;sel.addEventListener('change',function(){zoneId=sel.value;$('#zoneSel').value=zoneId;$('#zoneHero').value=zoneId;render()})})})();


/* ===== Режим для Каринэ, поиск, сохранённый адрес ===== */
(function(){
  var openRev=function(){var sh=$('#revSheet');if(!sh)return;closeStory();closeCart();sh.classList.add('show');sh.setAttribute('aria-hidden','false');$('#sheetBg').classList.add('show')};
  var closeRev=function(){var sh=$('#revSheet');if(!sh)return;sh.classList.remove('show');sh.setAttribute('aria-hidden','true');if(!$('#cart').classList.contains('show')&&!$('#story').classList.contains('show'))$('#sheetBg').classList.remove('show')};
  if($('#revOpen'))$('#revOpen').addEventListener('click',openRev);
  var cr=$('[data-close-rev]');if(cr)cr.addEventListener('click',closeRev);
  var _closeAll=closeAll;
  closeAll=function(){_closeAll();closeRev()};
  if(REVIEW){document.querySelectorAll('a[href^="legal/"]').forEach(function(a){a.href=legalHref(a.getAttribute('href'))})}
})();

/* сохраненные имя, телефон, адрес, оплата — без регистрации */
(function(){
  var KEY='cms_guest',f=$('#orderForm');if(!f)return;
  try{var g=JSON.parse(localStorage.getItem(KEY)||'{}');
    if(g.name)f.name.value=g.name;if(g.phone)f.phone.value=g.phone;if(g.addr)f.addr.value=g.addr;
    if(g.time)f.time.value=g.time;
    if(g.pay){var r=f.querySelector('[name=pay][value="'+g.pay+'"]');if(r&&!r.disabled)r.checked=true}
  }catch(e){}
  function saveGuest(){try{localStorage.setItem(KEY,JSON.stringify({name:f.name.value,phone:f.phone.value,addr:f.addr.value,time:f.time.value,pay:(f.pay&&f.pay.value)||'cash'}))}catch(e){}}
  f.addEventListener('change',saveGuest);f.addEventListener('blur',saveGuest,true);
})();

/* поиск по меню, сетам и комбо */
(function(){
  var inp=$('#q'),box=$('#qRes');if(!inp||!box)return;
  function all(){
    var a=[];
    D.items.forEach(function(it){a.push({id:it.id,name:dispName(it.id,it.name),sub:it.name,img:it.img||'',pack:0})});
    D.sets.concat(D.combos).forEach(function(s){a.push({id:s.id,name:dispName(s.id,s.name),sub:s.who,img:IMG[(SETIMG[s.id]||[])[0]]||'',pack:1})});
    return a;
  }
  var CATALOG=null;
  function go(id){
    box.hidden=true;inp.blur();
    var el=document.querySelector('.item[data-id="'+id+'"]')||document.getElementById(id);
    if(el){el.scrollIntoView({block:'center'});el.classList.add('hit-on');setTimeout(function(){el.classList.remove('hit-on')},1600)}
  }
  function run(){
    var q=inp.value.trim().toLowerCase().replace(/ё/g,'е');
    if(q.length<2){box.hidden=true;box.innerHTML='';return}
    if(!CATALOG)CATALOG=all();
    var hits=CATALOG.filter(function(x){return (x.name+' '+x.sub).toLowerCase().replace(/ё/g,'е').indexOf(q)>=0}).slice(0,8);
    if(!hits.length){box.hidden=false;box.innerHTML='<div class="empty">Ничего не нашли. Попробуйте «шейка», «хинкали» или «сет».</div>';return}
    box.hidden=false;
    box.innerHTML=hits.map(function(x){return '<button type="button" data-go-item="'+x.id+'">'+(x.img?'<img src="'+x.img+'" alt="">':'')+'<span><strong>'+esc(x.name)+'</strong><small>'+esc(x.sub)+'</small></span></button>'}).join('');
  }
  inp.addEventListener('input',run);
  inp.addEventListener('keydown',function(e){if(e.key==='Escape'){inp.value='';run()}});
  box.addEventListener('click',function(e){var b=e.target.closest('[data-go-item]');if(b)go(b.dataset.goItem)});
  document.addEventListener('click',function(e){if(!e.target.closest('#find')){box.hidden=true}});
})();

/* ===== Подарки: блок под первым экраном ===== */
(function(){var box=$('#giftList');if(!box)return;
  box.innerHTML=GIFTS.list.map(function(g){var its=g.items.map(function(k){return SFX[k]}).filter(Boolean);
    return '<div class="gift"><span class="g-from">от '+rub(g.from)+'</span><div class="g-ph">'+its.map(function(it){return it.img?'<img src="'+it.img+'" alt="" loading="lazy">':''}).join('')+'</div><b>'+esc(g.title)+'</b><span class="g-save">в подарок · выгода '+rub(giftVal(g))+'</span>'+(REVIEW?'<em class="prop mini">заглушка</em>':'')+'</div>'}).join('');
  var pr=document.createElement('div');pr.id='giftProg';pr.className='gift-prog';box.parentNode.insertBefore(pr,box.nextSibling);
})();

/* ===== Плитки разделов «от N ₽» ===== */
(function(){var box=$('#catTiles');if(!box)return;
  var SHORT={'cat-meat':'Шашлык','cat-bird':'Птица','cat-fish':'Рыба','cat-kitchen':'Кавказская кухня','cat-shaurma':'Шаурма','cat-sides':'Гарниры и салаты','cat-drinks':'Хлеб, соусы, напитки','cat-raw':'Маринованное мясо'};
  var PIC={'cat-meat':'shashlyik-iz-svininyi-sheykalopatka','cat-bird':'shashlyik-iz-kurinogo-bedra','cat-fish':'forel','cat-kitchen':'khinkali-5-sht','cat-shaurma':'shaurma-s-kuritsey-i-fri','cat-sides':'kartofel-na-mangale','cat-drinks':'limonad-natakhtari-tarkhun'};
  function low(it){return isKg(it)?priceAt(it,defKg(it)):Math.min.apply(null,it.v.map(function(x){return x[1]}))}
  var T=[['sets','Сеты на компанию',IMG[(SETIMG['s-4']||[])[0]],Math.min.apply(null,D.sets.map(packPrice))],
         ['combos','Комбо на одного',IMG[(SETIMG['c-champ']||[])[0]],Math.min.apply(null,D.combos.map(packPrice))]];
  GROUPS.forEach(function(g){var arr=[];g[2].forEach(function(c){arr=arr.concat(byCat[c]||[])});if(!arr.length)return;
    var pic=(SFX[PIC[g[0]]]&&SFX[PIC[g[0]]].img)||((arr.filter(function(i){return i.img})[0])||{}).img||'';
    T.push([g[0],SHORT[g[0]]||g[1],pic,Math.min.apply(null,arr.map(low))])});
  box.innerHTML=T.map(function(t){return '<a class="tile" href="#'+t[0]+'">'+(t[2]?'<img src="'+t[2]+'" alt="" loading="lazy">':'<i></i>')+'<span><b>'+esc(t[1])+'</b><small>от '+rub(t[3])+'</small></span></a>'}).join('');
})();

/* ===== Карточка блюда во всплывающем окне со своей ссылкой #p/<id> ===== */
var POP={id:null,kg:0,vi:0,q:1,pushed:false,focus:''};
var WITH=['sous-shashlyichnyiy','sous-chesnochnyiy','lavash','lepeshka','kokakola','limonad-natakhtari-tarkhun','akva-minerale-bez-gaza','limonad-natakhtari-grusha'];
function popImgs(id){var it=ITEMS[id];return it?(it.img?[it.img]:[]):(SETIMG[id]||[]).map(function(k){return IMG[k]}).filter(Boolean)}
function popPrice(){var it=ITEMS[POP.id];if(it)return isKg(it)?priceAt(it,POP.kg):it.v[POP.vi][1];return packPrice(PACKS[POP.id])}
function popSync(){var p=$('#popP');if(p)p.textContent=rub(popPrice()*POP.q);var q=$('#popQ');if(q)q.textContent=POP.q;
  var sel=$('#pop [data-pw]');if(sel)sel.value=String(POP.kg);
  $$('#pop [data-pwk]').forEach(function(b){b.classList.toggle('on',+b.dataset.pwk===POP.kg)});
  $$('#pop [data-pvi]').forEach(function(b){b.classList.toggle('on',+b.dataset.pvi===POP.vi)});
  var u=$('#popUnit');if(u){var it=ITEMS[POP.id];u.textContent=(it?(isKg(it)?fmtKg(POP.kg):it.v[POP.vi][0]):PACKS[POP.id].who)+(POP.q>1?' × '+POP.q:'')}}
function renderPop(id){
  var it=ITEMS[id],pk=PACKS[id];if(!it&&!pk)return false;
  POP.id=id;POP.q=1;POP.vi=0;POP.kg=it&&isKg(it)?defKg(it):0;
  var card=$('#menuList .item[data-id="'+id+'"]')||$('.item[data-id="'+id+'"]');
  if(card&&it&&isKg(it)&&card.dataset.kg)POP.kg=+card.dataset.kg;
  if(card&&it&&!isKg(it)){var vs=$('[data-vsel]',card);if(vs)POP.vi=+vs.value}
  var name=dispName(id,(it||pk).name),imgs=popImgs(id),st=stOf(id);
  var h='<div class="pop-grid"><div class="pop-ph'+(imgs.length?'':' none')+'">'+(imgs.length?'<img id="popImg" src="'+imgs[0]+'" alt="'+esc(name)+'">':'<span>Фото будет</span>')+bdgHtml(badgesFor(id,pk||null))+'</div>'+
    (imgs.length>1?'<div class="pop-th">'+imgs.map(function(u,i){return '<button type="button" data-pth="'+i+'"'+(i?'':' class="on"')+' aria-label="Фото '+(i+1)+'"><img src="'+u+'" alt=""></button>'}).join('')+'</div>':'')+
    '<div class="pop-b"><h2 id="popTitle">'+esc(name)+'</h2>';
  if(it&&name!==it.name)h+='<p class="pop-orig">В меню: '+esc(it.name)+'</p>';
  if(it){
    if(isKg(it)){
      h+='<p class="pop-meta"><b>Цена за сырой вес</b> · готовый шашлык весит примерно на треть меньше</p>';
      h+='<div class="pop-lab">Вес</div><div class="pw-chips">'+[0.5,1,1.5,2,3].map(function(k){return '<button type="button" data-pwk="'+k+'">'+fmtKg(k)+'</button>'}).join('')+'</div>';
      h+='<div class="wsel pw"><button type="button" class="wbtn" data-pws="-0.5" aria-label="Меньше">−</button><select class="wdd" data-pw aria-label="Вес">'+kgList().map(function(k){return '<option value="'+k+'">'+fmtKg(k)+'</option>'}).join('')+'</select><button type="button" class="wbtn" data-pws="0.5" aria-label="Больше">+</button></div>';
    }else if(it.v.length>1){
      h+='<div class="pop-lab">Выберите</div><div class="pw-chips">'+it.v.map(function(x,k){return '<button type="button" data-pvi="'+k+'">'+esc(x[0])+' · '+rub(x[1])+'</button>'}).join('')+'</div>';
    }
    if(it.desc)h+='<p class="pop-desc">'+esc(it.desc)+'</p>';
  }else{
    h+='<p class="pop-meta">'+esc(pk.who)+(pk.meat?' · мяса '+String(pk.meat).replace('.',',')+' кг (сырой вес)':'')+'</p>';
    h+='<ul class="comp">'+pk.lines.map(function(l){return '<li><span>'+esc(l.t)+(l.q>1&&!/× /.test(l.t)&&!/ [0-9,]+ кг$/.test(l.t)?' × '+l.q:'')+'</span><span>'+rub(l.sum)+'</span></li>'}).join('')+'</ul>';
    if(packOld(pk)>packPrice(pk))h+='<p class="pop-old"><s>'+(id===WEEK.id?'обычно ':'по меню ')+rub(packOld(pk))+'</s> <span class="save">выгода '+rub(packOld(pk)-packPrice(pk))+'</span>'+(REVIEW?' <em class="prop mini">предл.</em>':'')+'</p>';
  }
  h+='<div class="pop-buy"><div class="pop-sum"><b id="popP"></b><small id="popUnit"></small></div><div class="qty"><button type="button" data-pq="-1" aria-label="Меньше">−</button><span id="popQ">1</span><button type="button" data-pq="1" aria-label="Больше">+</button></div><button type="button" class="btn btn-red pop-add" id="popAdd">'+CART_ICO+' В корзину</button></div>';
  if(st)h+='<details class="pop-st" id="popSt"'+(POP.focus==='story'?' open':'')+'><summary>История блюда</summary><p>'+esc(st.story)+'</p>'+(REVIEW?'<p><em class="prop">'+ST_LABEL+'</em></p>':'')+'</details>';
  h+='</div></div>';
  var w=WITH.map(function(k){return SFX[k]}).filter(function(x){return x&&x.id!==id}).slice(0,7);
  h+='<div class="pop-with"><h3>К шашлыку берут</h3><div class="with">'+w.map(function(x){return '<div class="w-it">'+(x.img?'<img src="'+x.img+'" alt="" loading="lazy">':'')+'<b>'+esc(dispName(x.id,x.name))+'</b><small>'+esc(x.v[0][0])+'</small><div class="w-row"><span>'+rub(x.v[0][1])+'</span><button type="button" class="plus" data-wadd="'+x.id+'" aria-label="Добавить '+esc(x.name)+'">'+CART_ICO+'</button></div></div>'}).join('')+'</div></div>';
  $('#popIn').innerHTML=h;popSync();
  $('#pop').hidden=false;$('#popBg').hidden=false;document.documentElement.classList.add('pop-open');
  $('#pop').scrollTop=0;$('#popIn').scrollTop=0;
  if(POP.focus==='story'){var se=$('#popSt');if(se)setTimeout(function(){se.scrollIntoView({block:'start'})},40)}
  return true}
function hidePop(){var p=$('#pop');if(!p||p.hidden)return;p.hidden=true;$('#popBg').hidden=true;document.documentElement.classList.remove('pop-open');POP.pushed=false;POP.id=null}
function openPop(id,focus){if(!ITEMS[id]&&!PACKS[id])return;POP.focus=focus||'';var h='#p/'+id;
  if(location.hash===h){renderPop(id);return}
  POP.pushed=true;location.hash=h}
function closePop(){if(POP.pushed){POP.pushed=false;history.back();setTimeout(hidePop,350)}else{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}hidePop()}}
function route(){var m=location.hash.match(/^#p\/(.+)$/);if(m){var ok=renderPop(decodeURIComponent(m[1]));if(!ok)hidePop()}else hidePop()}
window.addEventListener('hashchange',route);
$('#popX').addEventListener('click',closePop);$('#popBg').addEventListener('click',closePop);
$('#pop').addEventListener('click',function(e){var t=e.target,it=ITEMS[POP.id],b;
  if((b=t.closest('[data-pwk]'))){POP.kg=+b.dataset.pwk;popSync();return}
  if((b=t.closest('[data-pws]'))){POP.kg=Math.min(10,Math.max(0.5,Math.round((POP.kg+(+b.dataset.pws))*10)/10));popSync();return}
  if((b=t.closest('[data-pvi]'))){POP.vi=+b.dataset.pvi;popSync();return}
  if((b=t.closest('[data-pq]'))){POP.q=Math.max(1,Math.min(20,POP.q+(+b.dataset.pq)));popSync();return}
  if((b=t.closest('[data-pth]'))){var u=popImgs(POP.id)[+b.dataset.pth];if(u)$('#popImg').src=u;$$('#pop [data-pth]').forEach(function(x){x.classList.toggle('on',x===b)});return}
  if((b=t.closest('[data-wadd]'))){var w=ITEMS[b.dataset.wadd];add({key:w.id+'|0',name:dispName(w.id,w.name),sub:w.v[0][0],price:w.v[0][1],img:w.img});tick(b);return}
  if(t.closest('#popAdd')){var btn=t.closest('#popAdd');
    if(it){var st=isKg(it)?{key:it.id+'|kg:'+POP.kg,sub:fmtKg(POP.kg),price:priceAt(it,POP.kg)}:{key:it.id+'|'+POP.vi,sub:it.v[POP.vi][0],price:it.v[POP.vi][1]};addItem(it,st,null,POP.q)}
    else addPack(PACKS[POP.id],null,POP.q);
    btn.classList.add('ok');btn.innerHTML='✓ Добавлено';setTimeout(function(){btn.classList.remove('ok');btn.innerHTML=CART_ICO+' В корзину'},900);return}
});
$('#pop').addEventListener('change',function(e){var sel=e.target.closest('[data-pw]');if(sel){POP.kg=+sel.value;popSync()}});
route();


/* ===== Оформление заказа через бота (включается, только если задан CONFIG.ORDER_API) ===== */
(function(){
  var API=CONFIG.ORDER_API,f=$('#orderForm');if(!API||!f)return;
  var hp=document.createElement('input');hp.type='text';hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');
  hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';f.appendChild(hp);
  var wa=f.querySelector('[data-via=wa]');if(!wa)return;
  var btn=document.createElement('button');btn.type='submit';btn.id='sendOrder';btn.className='btn btn-red w100';btn.textContent='Оформить заказ';
  wa.parentNode.insertBefore(btn,wa);
  var alt=document.createElement('p');alt.className='fine';alt.textContent='Или отправьте заказ сами:';alt.style.margin='10px 0 6px';wa.parentNode.insertBefore(alt,wa);
  var busy=false,cid='',lastNo='';
  function uid(){try{return crypto.randomUUID()}catch(e){return 'c'+Date.now()+Math.random().toString(36).slice(2,10)}}
  function payload(){var s=sums(),g=function(n){return f[n]?f[n].value:''};
    var d={client_id:cid,website:hp.value,mode:mode,zone:s.z.name,why:s.why,disc:s.disc,del:s.del,total:s.total,ask:!!s.ask,
      pay:(f.pay&&f.pay.value)||'cash',name:g('name'),phone:g('phone'),addr:mode==='delivery'?g('addr'):'',time:g('time'),comment:g('comment'),
      items:cart.map(function(c){return {name:c.name,sub:c.sub||'',q:c.q,price:c.price}})};
    if(lastNo)d.order=lastNo;return d}
  function soc(){return '<p class="th-sub">Хотите −5% на следующий заказ? Подпишитесь на нас и введите промокод <b>'+CODE.name+'</b>. '+PROP+'</p><div class="soc-links">'+SOC.map(function(s){return '<a href="'+s[2]+'" class="soc" target="_blank" rel="noopener">'+s[1]+'</a>'}).join('')+'</div>'}
  function ok(d){var b=$('#thanks');
    b.innerHTML='<b>Заказ №'+d.order+' принят</b><p>Администратор перезвонит для подтверждения.</p>'+
      (d.bot?'<p><a href="https://t.me/'+d.bot+'?start=o_'+d.ref+'" target="_blank" rel="noopener">Получать статус заказа в Telegram</a></p>':'')+soc();
    b.hidden=false;cart=[];save();render();cid='';lastNo='';$('#cart').scrollTop=0}
  function fallback(no){var t=orderText(no);
    var b=$('#thanks');
    b.innerHTML='<b>Не получилось отправить заказ напрямую</b><p>Отправьте его в WhatsApp или Telegram — текст заказа уже готов.</p>'+
      '<p><a class="btn btn-wa w100" href="'+waUrl(t)+'" target="_blank" rel="noopener">Отправить в WhatsApp</a></p>'+
      '<p><a class="btn btn-tg w100" href="'+tgUrl(t)+'" target="_blank" rel="noopener" id="fbTg">Отправить в Telegram</a></p>';
    b.hidden=false;$('#cart').scrollTop=0;
    var fb=$('#fbTg');if(fb)fb.addEventListener('click',function(){try{navigator.clipboard.writeText(t)}catch(e){}toast('Текст заказа скопирован — вставьте его в чат')});
    try{window.open(waUrl(t),'_blank','noopener')}catch(e){}}
  function send(){
    if(busy||!valid())return;busy=true;btn.disabled=true;btn.textContent='Отправляем…';if(!cid)cid=uid();
    var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},25000),no='';
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload()),signal:ac?ac.signal:undefined})
      .then(function(r){return r.json().catch(function(){return {}}).then(function(d){return {st:r.status,d:d}})})
      .then(function(x){no=(x.d&&x.d.order)||lastNo||'';if(no)lastNo=no;if(x.st===200&&x.d.ok&&x.d.delivered)ok(x.d);else fallback(no)})
      .catch(function(){fallback(no)})
      .then(function(){clearTimeout(tm);busy=false;btn.disabled=false;btn.textContent='Оформить заказ'});
  }
  /* Enter в форме и кнопка «Оформить заказ» не должны уходить в WhatsApp-обработчик: перехватываем в фазе захвата */
  document.addEventListener('submit',function(e){
    if(e.target!==f)return;var sb=e.submitter;
    if(!sb||sb.id==='sendOrder'){e.preventDefault();e.stopImmediatePropagation();send()}
  },true);
  var fine=f.querySelector('#payBox .fine');if(fine&&!/онлайн/i.test(fine.textContent))fine.textContent='Заказ уходит администратору в Telegram, оплата — при получении. Если не получится, откроем WhatsApp.';
})();

render();
})();