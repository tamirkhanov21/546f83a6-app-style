/* Чемпион мира по шашлыкам — витрина v2. Статика, без сервера. */
(function(){
'use strict';
/* ===== НАСТРОЙКИ (заменить перед запуском) ===== */
var CONFIG={
  WA:'79000000000',            // ЗАГЛУШКА: номер WhatsApp для заказов, уточнить у Карине
  TG:'username_zakazov',       // ЗАГЛУШКА: Telegram-аккаунт для заказов, уточнить у Карине
  PICKUP_OFF:0.10,             // предложение: самовывоз −10%
  FIRST_OFF:0.10, FIRST_MIN:1000 // как на текущем сайте: −10% на первый заказ от 1 000 ₽
};
/* Зоны доставки — предложение, уточнить у Карине. 500 ₽ в Мытищах — как на текущем сайте. */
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
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PROP='<em class="prop">предложение</em>';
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

/* ===== Акции ===== */
var PROMOS=[
 ['−10%','Первый заказ','Скидка 10% на первый заказ от 1 000 ₽. Без регистрации — отметьте галочку в корзине.',''],
 ['−10%','Именинникам','Скидка 10% за 3 дня до и 3 дня после дня рождения, при заказе от 2 000 ₽. Покажите документ курьеру.',PROP],
 ['−10%','Самовывоз','Заберите заказ сами с ул. Белобородова — минус 10% от суммы.',PROP],
 ['1 990 ₽','Сет недели','На этой неделе «Ужин на двоих» за 1 990 ₽ вместо 2 290 ₽. Каждую неделю — новый сет.',PROP],
 ['450 ₽','Обед в будни','Пн–Пт с 11 до 16: шаурма с курицей и фри + Coca-Cola 0,5 л за 450 ₽.',PROP],
 ['6-й','Кубок чемпиона','Каждый 6-й заказ от 1 500 ₽ — шашлык из куриного бедра 0,5 кг в подарок. Считаем по номеру телефона.',PROP],
 ['0 ₽','Доставка','Бесплатно от 3 000 ₽ по Мытищам, от 4 000–8 000 ₽ в других зонах. Цены и время — в разделе «Доставка».',PROP]
];
var nb=function(t){return t.replace(/(\d) (\d)/g,'$1\u00a0$2').replace(/ ₽/g,'\u00a0₽').replace(/ (кг|л)\b/g,'\u00a0$1')};
var nb=function(t){return t.replace(/(\d) (\d)/g,'$1\u00a0$2').replace(/ ₽/g,'\u00a0₽').replace(/ (кг|л)(?=[ .,]|$)/g,'\u00a0$1')};
$('#promoList').innerHTML=PROMOS.map(function(p,i){return '<div class="promo"><div class="pct'+(i%2?' alt':'')+(p[0].length>4?' long':'')+'">'+nb(p[0])+'</div><div><h3>'+p[1]+'</h3><p>'+nb(p[2])+'</p>'+(p[3]?'<div class="em-row">'+p[3]+'</div>':'')+'</div></div>'}).join('');


/* ===== Истории и вес ===== */
var ST=window.STORIES||{};
var ST_LABEL='история — черновик, подтвердить у Карине или заменить её реальной';
function stOf(id){return ST[id]||null}
function dispName(id,fb){var s=stOf(id);return (s&&s.alias)?s.alias:fb}
function teaserHtml(id){
  var s=stOf(id);if(!s)return '';
  return '<div class="st"><p class="st-t">'+esc(s.teaser)+'</p><button type="button" class="st-more" data-story="'+id+'">Читать историю</button> <em class="prop">история — черновик</em></div>';
}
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
  return '<div class="wsel"><button type="button" class="wbtn" data-wstep="-0.5" aria-label="Меньше">−</button><select class="wdd" data-w aria-label="Вес">'+opts+'</select><button type="button" class="wbtn" data-wstep="0.5" aria-label="Больше">+</button></div><div class="meta">шаг 0,5 кг · до 10 кг · цена за сырой вес</div>';
}

/* ===== Сеты и комбо ===== */
function offerCard(s){
  var imgs=(SETIMG[s.id]||[]).map(function(k){return '<img src="'+IMG[k]+'" alt="" loading="lazy" width="320" height="320">'}).join('');
  var wk=s.id===WEEK.id, price=s.price;
  var lines=s.lines.map(function(l){return '<li><span>'+esc(l.t)+(l.q>1&&!/× /.test(l.t)&&!/ [0-9,]+ кг$/.test(l.t)?' × '+l.q:'')+'</span><span>'+rub(l.sum)+'</span></li>'}).join('');
  var title=dispName(s.id,s.name);
  return '<article class="card"><div class="cimg"><div class="collage">'+imgs+'</div>'+(s.tag?'<span class="tag">'+esc(s.tag)+'</span>':'')+'</div>'+
   '<div class="card-b"><div class="who">'+esc(s.who)+(s.meat?' · мяса '+String(s.meat).replace('.',',')+' кг (сырой вес)':'')+'</div><h3>'+esc(title)+'</h3>'+
   (title!==s.name?'<div class="orig">В меню: '+esc(s.name)+'</div>':'')+teaserHtml(s.id)+
   '<ul class="comp'+(s.lines.length>5?' short':'')+'">'+lines+'</ul>'+(s.lines.length>5?'<button class="more" data-more>Весь состав ('+s.lines.length+')</button>':'')+
   '<div class="pr-row"><div class="pr"><div class="old">по меню '+rub(s.full)+'</div><div class="now">'+rub(price)+'</div><div class="save">выгода '+rub(s.full-price)+'</div>'+PROP+'</div>'+
   '<button class="add" data-set="'+s.id+'">В корзину</button></div></div></article>';
}
$('#setList').innerHTML=D.sets.map(offerCard).join('');
$('#comboList').innerHTML=D.combos.map(offerCard).join('');
document.addEventListener('click',function(e){var b=e.target.closest('[data-more]');if(!b)return;var ul=b.previousElementSibling;ul.classList.toggle('open');b.textContent=ul.classList.contains('open')?'Свернуть':'Весь состав ('+ul.children.length+')'});

/* ===== Меню ===== */
var byCat={};D.items.forEach(function(i){(byCat[i.cat]=byCat[i.cat]||[]).push(i)});
var cats=D.cats.filter(function(c){return byCat[c.id]});
$('#catChips').innerHTML=cats.map(function(c){return '<a href="#cat-'+c.id+'">'+esc(c.t)+'</a>'}).join('');
var SUB={meat:'Цена за сырой вес. Готовый шашлык весит примерно на треть меньше.',bird:'Цена за сырой вес.',fish:'Цена за сырой вес.',raw:'Сырое мясо в нашем маринаде — для дачи и пикника.',kombo:'Наборы с действующего меню.'};
$('#menuList').innerHTML=cats.map(function(c){
 return '<div class="cat" id="cat-'+c.id+'"><h3>'+esc(c.t)+'</h3>'+(SUB[c.id]?'<p class="sub">'+SUB[c.id]+'</p>':'')+'<div class="grid">'+byCat[c.id].map(function(i){
  var kg=isKg(i), title=dispName(i.id,i.name);
  var ctrl=kg?weightHtml(i):(i.v.length>1?'<div class="vars">'+i.v.map(function(x,k){return '<button data-v="'+k+'"'+(k===0?' class="on"':'')+'>'+esc(x[0])+'</button>'}).join('')+'</div>':'<div class="meta">'+esc(i.v[0][0])+'</div>');
  var price=kg?priceAt(i,defKg(i)):i.v[0][1];
  return '<div class="item'+(kg?' kg':'')+'" data-id="'+i.id+'"'+(kg?' data-kg="'+defKg(i)+'"':'')+'><div class="ph'+(i.img?'':' none')+'">'+(i.img?'<img src="'+i.img+'" alt="'+esc(title)+'" loading="lazy" width="480" height="480">':'Фото будет')+'</div><div class="item-b"><h4>'+esc(title)+'</h4>'+(title!==i.name?'<div class="orig">В меню: '+esc(i.name)+'</div>':'')+teaserHtml(i.id)+ctrl+'<div class="row"><span class="p">'+rub(price)+'</span><button class="plus" aria-label="Добавить">+</button></div></div></div>';
 }).join('')+'</div></div>';
}).join('');
var ITEMS={};D.items.forEach(function(i){ITEMS[i.id]=i});
function setKg(card,kg){var it=ITEMS[card.dataset.id];kg=Math.round(kg*10)/10;if(kg<0.5)kg=0.5;if(kg>10)kg=10;card.dataset.kg=String(kg);var sel=$('[data-w]',card);if(sel)sel.value=String(kg);$('.p',card).textContent=rub(priceAt(it,kg))}
$('#menuList').addEventListener('click',function(e){
 if(e.target.closest('[data-story]'))return;
 var card=e.target.closest('.item');if(!card)return;var it=ITEMS[card.dataset.id];
 var st=e.target.closest('[data-wstep]');
 if(st){e.preventDefault();setKg(card,(+card.dataset.kg||defKg(it))+(+st.dataset.wstep));return}
 var vb=e.target.closest('[data-v]');
 if(vb){$$('[data-v]',card).forEach(function(b){b.classList.toggle('on',b===vb)});$('.p',card).textContent=rub(it.v[+vb.dataset.v][1]);return}
 if(e.target.closest('.plus')){
   var name=dispName(it.id,it.name);
   if(isKg(it)){var kg=+card.dataset.kg||defKg(it);add({key:it.id+'|kg:'+kg,name:name,sub:fmtKg(kg)+(name!==it.name?' · '+it.name:''),price:priceAt(it,kg),img:it.img})}
   else{var on=$('[data-v].on',card),k=on?+on.dataset.v:0;add({key:it.id+'|'+k,name:name,sub:it.v[k][0]+(name!==it.name?' · '+it.name:''),price:it.v[k][1],img:it.img})}
 }
});
$('#menuList').addEventListener('change',function(e){var sel=e.target.closest('[data-w]');if(!sel)return;var card=sel.closest('.item');setKg(card,+sel.value)});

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

/* ===== Корзина ===== */
var cart=[];try{cart=JSON.parse(localStorage.getItem('cms_cart')||'[]')}catch(e){}
var mode='delivery';
function save(){try{localStorage.setItem('cms_cart',JSON.stringify(cart))}catch(e){}}
function add(x){var f=cart.filter(function(c){return c.key===x.key})[0];if(f)f.q++;else{x.q=1;cart.push(x)}save();render();toast('Добавлено: '+x.name)}
document.addEventListener('click',function(e){var b=e.target.closest('[data-set]');if(!b)return;var s=D.sets.concat(D.combos).filter(function(s){return s.id===b.dataset.set})[0];if(!s)return;
 var price=s.price;add({key:s.id,name:dispName(s.id,s.name),sub:s.who,price:price,img:IMG[(SETIMG[s.id]||[])[0]]||''});b.classList.add('in');b.textContent='Ещё один';if($('#story').classList.contains('show')){closeStory();$('#sheetBg').classList.remove('show')}});
function sums(){var sub=cart.reduce(function(a,c){return a+c.price*c.q},0);var first=$('[name=first]').checked&&sub>=CONFIG.FIRST_MIN;
 var off=0,why='';if(mode==='pickup'){off=CONFIG.PICKUP_OFF;why='Самовывоз −10%'}if(first&&CONFIG.FIRST_OFF>off){off=CONFIG.FIRST_OFF;why='Первый заказ −10%'}
 var disc=Math.round(sub*off),pay=sub-disc,z=zone(),del=0,delLabel='',hint='',need=0,ask=false;
 if(mode==='delivery'&&sub>0){
   if(z.ask){ask=true;del=0;delLabel='Доставка — уточним по адресу'}
   else if(pay>=z.free){del=0;delLabel='Доставка ('+z.short+')'}
   else{del=z.fee;delLabel='Доставка ('+z.short+')';hint='До бесплатной доставки в этой зоне: '+rub(z.free-pay)+'. '+z.time+'.'}
   if(z.min&&pay<z.min) need=z.min;
 }
 return {sub:sub,disc:disc,why:why,del:del,delLabel:delLabel,hint:hint,need:need,ask:ask,z:z,total:sub-disc+del}}
function render(){var n=cart.reduce(function(a,c){return a+c.q},0),s=sums();
 $('#cartSum').textContent=rub(s.sub);var cc=$('#cartCount');cc.textContent=n||'';if(n)cc.removeAttribute('data-z');else cc.setAttribute('data-z','');
 $('#barSum').textContent=rub(s.total);$('#bar').classList.toggle('show',n>0&&!$('#cart').classList.contains('show'));
 $('#cartItems').innerHTML=n?cart.map(function(c,i){return '<div class="ci">'+(c.img?'<img src="'+c.img+'" alt="">':'')+'<div class="n">'+esc(c.name)+'<small>'+esc(c.sub)+' · '+rub(c.price)+'</small></div><div class="qty"><button data-q="-1" data-i="'+i+'" aria-label="Меньше">−</button><span>'+c.q+'</span><button data-q="1" data-i="'+i+'" aria-label="Больше">+</button></div><div class="s">'+rub(c.price*c.q)+'</div></div>'}).join(''):'<div class="empty">Корзина пока пустая</div>';
 var t='<div><span>Блюда</span><span>'+rub(s.sub)+'</span></div>';
 if(s.disc)t+='<div><span>'+s.why+'</span><span>−'+rub(s.disc)+'</span></div>';
 if(mode==='delivery'){
   var dv=s.ask?'уточним':(s.sub?(s.del?rub(s.del):'бесплатно'):'—');
   t+='<div><span>'+(s.delLabel||'Доставка')+'</span><span>'+dv+'</span></div>';
   if(s.hint)t+='<span class="hint">'+s.hint+'</span>';
   if(s.need)t+='<span class="hint warn">Минимум заказа в этой зоне: '+rub(s.need)+'. Добавьте ещё '+rub(s.need-(s.sub-s.disc))+'.</span>';
   t+='<span class="hint">Цены зон — предложение, уточнить у Карине.</span>';
 }
 t+='<div class="t"><span>Итого</span><span>'+(s.ask&&s.sub?rub(s.total)+' + доставка':'')+(s.ask&&s.sub?'':rub(s.total))+'</span></div>';$('#totals').innerHTML=t;
}
$('#cartItems').addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(!b)return;var c=cart[+b.dataset.i];c.q+=+b.dataset.q;if(c.q<=0)cart.splice(+b.dataset.i,1);save();render()});
$('#modeSeg').addEventListener('click',function(e){var b=e.target.closest('[data-mode]');if(!b)return;mode=b.dataset.mode;$$('#modeSeg button').forEach(function(x){x.classList.toggle('on',x===b)});$('#orderForm').classList.toggle('hide-d',mode==='pickup');render()});
$('[name=first]').addEventListener('change',render);
function closeStory(){var sh=$('#story');if(!sh)return;sh.classList.remove('show');sh.setAttribute('aria-hidden','true')}
function openCart(){closeStory();$('#cart').classList.add('show');$('#cart').setAttribute('aria-hidden','false');$('#sheetBg').classList.add('show');$('#bar').classList.remove('show')}
function closeCart(){$('#cart').classList.remove('show');$('#cart').setAttribute('aria-hidden','true');if(!$('#story').classList.contains('show'))$('#sheetBg').classList.remove('show');render()}
function closeAll(){closeCart();closeStory();$('#sheetBg').classList.remove('show')}
function openStory(id){
  var s=stOf(id);if(!s)return;var it=ITEMS[id];var pack=D.sets.concat(D.combos).filter(function(x){return x.id===id})[0];
  var name=dispName(id,(it&&it.name)||(pack&&pack.name)||'');
  var img=(it&&it.img)||(pack&&(IMG[(SETIMG[id]||[])[0]]||''))||'';
  closeCart();
  $('#storyTitle').textContent=name;
  $('#storyBody').innerHTML=(img?'<img class="st-photo" src="'+img+'" alt="">':'')+(it&&s.alias?'<p class="st-orig">В меню: '+esc(it.name)+'</p>':'')+'<p class="st-full">'+esc(s.story)+'</p><p><em class="prop">'+ST_LABEL+'</em></p>'+(it?'<button class="btn btn-red w100" data-add-from-story="'+id+'">В корзину</button>':pack?'<button class="btn btn-red w100" data-set="'+id+'">В корзину</button>':'');
  $('#story').classList.add('show');$('#story').setAttribute('aria-hidden','false');$('#sheetBg').classList.add('show');
}
document.addEventListener('click',function(e){var b=e.target.closest('[data-story]');if(b){e.preventDefault();openStory(b.dataset.story);return}
 var a=e.target.closest('[data-add-from-story]');if(!a)return;var it=ITEMS[a.dataset.addFromStory];if(!it)return;
 var name=dispName(it.id,it.name);
 if(isKg(it)){var kg=defKg(it);add({key:it.id+'|kg:'+kg,name:name,sub:fmtKg(kg),price:priceAt(it,kg),img:it.img})}
 else add({key:it.id+'|0',name:name,sub:it.v[0][0],price:it.v[0][1],img:it.img});
 closeAll();openCart();
});
$('#cartBtn').addEventListener('click',openCart);$('#barBtn').addEventListener('click',openCart);
$('#sheetBg').addEventListener('click',closeAll);$('[data-close]').addEventListener('click',closeCart);
var cs=$('[data-close-story]');if(cs)cs.addEventListener('click',function(){closeStory();$('#sheetBg').classList.remove('show')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
function orderText(){var f=$('#orderForm'),s=sums(),L=['Заказ с сайта «Чемпион мира по шашлыкам»',''];
 cart.forEach(function(c){L.push('• '+c.name+' ('+c.sub+') × '+c.q+' = '+rub(c.price*c.q))});
 L.push('');if(s.disc)L.push(s.why+': −'+rub(s.disc));
 if(mode==='pickup')L.push('Самовывоз: Мытищи, ул. Белобородова, вл. 2Б');
 else{
   L.push('Зона: '+s.z.name);
   L.push(s.ask?'Доставка: уточнить по адресу':'Доставка: '+(s.del?rub(s.del):'бесплатно')+', ориентир '+s.z.time);
 }
 L.push('Итого: '+(s.ask?rub(s.total)+' + доставка':rub(s.total)),'','Имя: '+f.name.value,'Телефон: '+f.phone.value);
 if(mode==='delivery')L.push('Адрес: '+f.addr.value);if(f.time.value)L.push('Когда: '+f.time.value);if(f.comment.value)L.push('Комментарий: '+f.comment.value);
 return L.join('\n')}
function waUrl(t){return 'https://wa.me/'+CONFIG.WA+'?text='+encodeURIComponent(t)}
function tgUrl(t){return 'https://t.me/'+CONFIG.TG+'?text='+encodeURIComponent(t)}
function openLink(u){window.open(u,'_blank','noopener')}
function valid(){var f=$('#orderForm');if(!cart.length){toast('Добавьте блюда в корзину');return false}
 if(!f.name.value.trim()||f.phone.value.replace(/\D/g,'').length<10){toast('Укажите имя и телефон');return false}
 if(mode==='delivery'&&!f.addr.value.trim()){toast('Укажите адрес доставки');return false}
 var s=sums();if(mode==='delivery'&&s.need){toast('В этой зоне минимум заказа '+rub(s.need));return false}return true}
$('#orderForm').addEventListener('submit',function(e){e.preventDefault();if(valid())openLink(waUrl(orderText()))});
$('#sendTg').addEventListener('click',function(){if(!valid())return;var t=orderText();try{navigator.clipboard.writeText(t)}catch(e){}toast('Текст заказа скопирован — вставьте его в чат');openLink(tgUrl(t))});
$('#waLink').href=waUrl('Здравствуйте! Хочу сделать заказ.');$('#tgLink').href='https://t.me/'+CONFIG.TG;
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},1800)}

/* ===== Подсветка вкладок ===== */
var tabs=$$('#tabs a'),secs=tabs.map(function(a){return $(a.getAttribute('href'))});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var i=secs.indexOf(x.target);tabs.forEach(function(a,k){a.classList.toggle('on',k===i)});var a=tabs[i];a&&a.scrollIntoView&&a.parentNode.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})}})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){s&&io.observe(s)})}

(function(){var sel=$('#zoneSel');if(sel){sel.innerHTML=ZONES.map(function(z){return '<option value="'+z.id+'"'+(z.id===zoneId?' selected':'')+'>'+z.short+(z.ask?'':' — '+z.fee+' ₽')+'</option>'}).join('');sel.addEventListener('change',function(){zoneId=sel.value;render()})}})();

render();
})();
