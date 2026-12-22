// ===== DOVANU KUPONAS (v3, 2026-12-22) =====
// NUSTATYMAI: "id" - dovanu kupono prekes ID; "cat" - senos kategorijos ID (ji atidaro kupona); "valid" - galiojimas, pvz. "12 men. nuo pirkimo" (tuscia - nerodoma)
window.MBK={"id": 880970102, "cat": 209923892, "url": "/products/karta-podarunkowa", "cur": "z\u0142", "main": [100, 150, 200, 300, 500, 1000], "valid": "bezterminowa", "brand": "MojBonsai.pl", "c1": "Karta", "c2": "podarunkowa", "cs": "Na drzewka bonsai i akcesoria<br>mojbonsai.pl", "home": ["Strona g\u0142\u00f3wna", "/"], "crumb": "Karta podarunkowa", "kick": "Cyfrowa \u00b7 e-mailem od razu", "sub": "Nie wiesz, kt\u00f3re drzewko wybra\u0107? Niech obdarowany wybierze sam. Karta obejmuje drzewka bonsai, doniczki i akcesoria.", "other": "Inna kwota", "show": ["Poka\u017c", "Ukryj"], "info": [["mail", "<b>Wysy\u0142amy e-mailem</b> zaraz po op\u0142aceniu"], ["gift", "<b>Prze\u015blij obdarowanemu</b> lub wydrukuj"], ["leaf", "<b>Na wszystkie produkty</b> \u2013 reszta zostaje na kolejne zakupy"], ["clock", "Wa\u017cno\u015b\u0107: <b>{v}</b>"]], "s1": ["Jak to dzia\u0142a", "Trzy kroki do ", "prezentu"], "steps": [["Wybierz kwot\u0119", "Wybierz jedn\u0105 z kwot \u2013 od najmniejszej po najwi\u0119ksz\u0105."], ["Odbierz kart\u0119 e-mailem", "Wiadomo\u015b\u0107 z kodem i linkiem do karty \u2013 mo\u017cesz j\u0105 przes\u0142a\u0107 dalej lub wydrukowa\u0107."], ["Obdarowany wybiera drzewko", "Przy p\u0142atno\u015bci wpisuje kod \u2013 kwota zostaje odj\u0119ta, a reszta czeka na kolejne zakupy."]], "s2": ["Co mo\u017cna wybra\u0107", "Za kart\u0119 \u2013 ", "dowolne drzewko", "Kilka przyk\u0142ad\u00f3w wed\u0142ug kwoty. Obdarowany wybiera spo\u015br\u00f3d wszystkich produkt\u00f3w w sklepie \u2013 drzewek, doniczek i akcesori\u00f3w."], "ex": [["https://d2j6dbq0eux0bg.cloudfront.net/images/86374512/products/869713270/6306569317.jpg", "Przyk\u0142ad \u00b7 do 100 z\u0142", "Ficus Bonsai P12", "88,00 z\u0142", "https://mojbonsai.pl/products/ficus-bonsai-p-12"], ["https://d2j6dbq0eux0bg.cloudfront.net/images/86374512/products/803540667/6379766099.jpg", "Przyk\u0142ad \u00b7 do 200 z\u0142", "Carmona Bonsai Drzewo herbaciane w kszta\u0142cie litery S P15 z kamieniem", "190,00 z\u0142", "https://mojbonsai.pl/products/carmona-bonsai-drzewo-herbaciane-w-ksztalcie-litery-s-p15-z-kamieniem-803540667"], ["https://d2j6dbq0eux0bg.cloudfront.net/images/86374512/products/879885708/6456530195.jpg", "Przyk\u0142ad \u00b7 do 500 z\u0142", "Kompletny zestaw drzewek bonsai ficus P20", "350,00 z\u0142", "https://mojbonsai.pl/products/kompletny-zestaw-drzewek-bonsai-ficus-p-20"]], "all": "https://mojbonsai.pl/products", "more3": ["I wiele innych", "Wszystkie drzewka bonsai, doniczki i akcesoria \u2013 obdarowany wybiera sam.", "Zobacz sklep"], "s3": ["Pytania", "Cz\u0119ste ", "pytania"], "faq": [["Jak obdarowany wykorzysta kart\u0119?", "Wybiera produkty na mojbonsai.pl i przy p\u0142atno\u015bci wpisuje kod z wiadomo\u015bci w polu na kupon lub kart\u0119 podarunkow\u0105. Je\u015bli zakupy kosztuj\u0105 mniej \u2013 reszta zostaje na kolejny raz."], ["Jak podarowa\u0107 kart\u0119?", "Po op\u0142aceniu otrzymasz e-mail z kodem i linkiem do karty. Mo\u017cesz przes\u0142a\u0107 go obdarowanemu albo wydrukowa\u0107 kart\u0119 i wr\u0119czy\u0107 osobi\u015bcie."], ["Jak d\u0142ugo karta jest wa\u017cna?", "Wa\u017cno\u015b\u0107 karty: {v}."], ["Czy mog\u0119 kupi\u0107 kilka kart?", "Tak \u2013 w koszyku mo\u017cesz zmieni\u0107 liczb\u0119 sztuk albo kupi\u0107 karty o r\u00f3\u017cnych kwotach."]], "dark": ["Nie wiesz, jak\u0105 kwot\u0119 wybra\u0107?", "Napisz \u2013 doradzimy"], "contact": "https://mojbonsai.pl/#tile-custom-code-oirVmz", "bar": ["Karta podarunkowa", "Kup"]};
// KODAS (nekeisti)
(function(){var d=document,K=window.MBK||{};if(!K.id&&!K.cat)return;
var q=function(s,r){return (r||d).querySelector(s)},qa=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var el=function(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
var num=function(v){var m=String(v).replace(/\s/g,'').match(/(\d+(?:[.,]\d+)?)/);return m?parseFloat(m[1].replace(',','.')):0};
var fmt=function(n){return (Math.round(n*100)%100?n.toFixed(2).replace('.',','):String(Math.round(n)))+'\u00a0'+K.cur};
var I={"mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1\"/><path d=\"M3 7l9 6 9-6\"/>", "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\"/><path d=\"M5 12v8h14v-8M12 8v12\"/><path d=\"M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z\"/>", "leaf": "<path d=\"M5 19c0-8 6-14 15-14 0 9-6 15-14 15\"/><path d=\"M5 19l7-7\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>"};
var sv=function(n,s){return '<svg width="'+(s||16)+'" height="'+(s||16)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>'};
var card=function(){return '<div class="mbk-card"><div class="mbk-in"><span class="mbk-ring"></span><div class="mbk-tp"><span class="mbk-jp">\u76c6\u683d</span><span class="mbk-lg">'+K.brand+'</span></div><div class="mbk-tt">'+K.c1+'<br><em>'+K.c2+'</em></div><div class="mbk-bt"><span class="mbk-sm">'+K.cs+'</span><span class="mbk-am"></span></div></div></div>'};
var secs=function(){var h='<section class="mbk-s"><p class="mbk-ch"><i>\u4e00</i>'+K.s1[0]+'</p><h2 class="mbk-h2">'+K.s1[1]+'<em>'+K.s1[2]+'</em></h2><ol class="mbk-steps">';
K.steps.forEach(function(s,i){h+='<li><b>0'+(i+1)+'</b><h3>'+s[0]+'</h3><p>'+s[1]+'</p></li>'});
h+='</ol></section><section class="mbk-s"><p class="mbk-ch"><i>\u4e8c</i>'+K.s2[0]+'</p><div class="mbk-hd"><h2 class="mbk-h2">'+K.s2[1]+'<em>'+K.s2[2]+'</em></h2><p class="mbk-lead">'+K.s2[3]+'</p></div><div class="mbk-ex">';
K.ex.forEach(function(x){h+='<a class="mbk-exc" href="'+x[4]+'"><span class="mbk-exi"><img src="'+x[0]+'" alt="'+x[2]+'" loading="lazy"></span><span class="mbk-tag">'+x[1]+'</span><span class="mbk-nm">'+x[2]+'</span><span class="mbk-pr">'+x[3]+'</span></a>'});
h+='<a class="mbk-exm" href="'+K.all+'"><b>'+K.more3[0]+'</b><span>'+K.more3[1]+'</span><u>'+K.more3[2]+' \u2192</u></a></div></section><section class="mbk-s"><p class="mbk-ch"><i>\u4e09</i>'+K.s3[0]+'</p><div class="mbk-fqw"><h2 class="mbk-h2">'+K.s3[1]+'<em>'+K.s3[2]+'</em></h2><div class="mbk-fq">';
K.faq.forEach(function(f,i){var a=f[1];if(a.indexOf('{v}')>-1)a=K.valid?a.replace('{v}',K.valid):'';if(a)h+='<details'+(i?'':' open')+'><summary>'+f[0]+'</summary><p>'+a+'</p></details>'});
return h+'</div></div><div class="mbk-dark"><b>'+K.dark[0]+'</b><a href="'+K.contact+'">'+K.dark[1]+'</a></div></section>'};
var bar,io;
function run(){
if(K.cat){var c=q('.ec-store__category-page--'+K.cat);if(c&&!c.getAttribute('data-mbk')){c.setAttribute('data-mbk','1');if(window.Ecwid&&Ecwid.openPage)Ecwid.openPage('product',{id:K.id});else location.replace(K.url);return}}
var r=K.id&&q('.ec-store.ec-store__product-page--'+K.id);
if(!r){if(bar){bar.remove();bar=null}return}
if(!q('#mbk-o')){var st=el('style');st.id='mbk-o';st.textContent='html body .mbk-gc .mbk-chips:not(.mbk-all) .form-control--radio.mbk-o{display:none!important}';d.head.appendChild(st)}
if(!q('#mbk-font')){var l=el('link');l.id='mbk-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@700&text=%E7%9B%86%E6%A0%BD%E4%B8%80%E4%BA%8C%E4%B8%89&display=swap';d.head.appendChild(l)}
var pd=q('.product-details',r),sb=pd&&q('.product-details__sidebar',pd);if(!sb)return;
r.classList.add('mbk-gc');
var top=q('.product-details__top',r);if(top&&!q('.mbk-crumbs',r))top.parentNode.insertBefore(el('div','mbk-crumbs','<a href="'+K.home[1]+'">'+K.home[0]+'</a><span>/</span>'+K.crumb),top);
var g=q('.product-details__gallery',pd);if(g&&!q('.mbk-card',g))g.insertBefore(el('div','mbk-cw',card()),g.firstChild);
var h1=q('.product-details__product-title',sb);if(h1&&!q('.mbk-kick',sb)){sb.insertBefore(el('p','mbk-kick',K.kick),h1);sb.insertBefore(el('p','mbk-sub',K.sub),h1.nextSibling)}
var op=q('.details-product-option',sb),box=op&&q('.product-details-module__content',op),its=box?qa('.form-control--radio',box):[];
if(its.length&&!box.classList.contains('mbk-chips')){box.classList.add('mbk-chips');var ex=[];
its.forEach(function(it){var inp=q('input',it),lb=q('label',it),v=num(inp&&inp.value);if(lb)lb.setAttribute('data-amt',fmt(v));
if(K.main&&K.main.length&&its.length>K.main.length&&K.main.indexOf(v)<0){it.classList.add('mbk-o');ex.push(fmt(v))}});
var vis=its.length-ex.length;box.style.setProperty('--mbk-cols',vis<=4?vis:3);
if(ex.length&&!q('.mbk-more',sb)){var t=el('p','mbk-more',K.other+': '+ex.join(' \u00b7 ')+' <button type="button">'+K.show[0]+'</button>');op.parentNode.insertBefore(t,op.nextSibling);
q('button',t).onclick=function(){var b=q('.mbk-chips',r);if(b){b.classList.toggle('mbk-all');this.textContent=K.show[b.classList.contains('mbk-all')?1:0]}}}}
var ch=q('.mbk-chips input:checked',sb),am=q('.mbk-am',pd);if(am){var a=ch?fmt(num(ch.value)):'';if(am.textContent!==a)am.textContent=a}
var pu=q('.details-product-purchase',sb);if(pu&&!q('.mbk-info',sb)){var rows='';K.info.forEach(function(x){var t=x[1];if(t.indexOf('{v}')>-1)t=K.valid?t.replace('{v}',K.valid):'';if(t)rows+='<div>'+sv(x[0])+'<span>'+t+'</span></div>'});sb.insertBefore(el('div','mbk-info',rows),pu.nextSibling)}
if(!q('.mbk-secs',r))pd.parentNode.insertBefore(el('div','mbk-secs',secs()),pd.nextSibling);
if(!bar){bar=el('div','mbk-bar','<div><b class="mbk-bp"></b><small>'+K.bar[0]+'</small></div><button type="button">'+K.bar[1]+' '+sv('arrow',15)+'</button>');d.body.appendChild(bar);
q('button',bar).onclick=function(){var b=q('.ec-store__product-page--'+K.id+' .details-product-purchase__add-to-bag button');if(b)b.click()}}
var pv=q('.details-product-price__value',sb),bp=q('.mbk-bp',bar);if(pv&&bp&&bp.textContent!==pv.textContent)bp.textContent=pv.textContent;
var ab=q('.details-product-purchase__add-to-bag',sb);if(ab&&window.IntersectionObserver&&ab!==bar._t){if(io)io.disconnect();bar._t=ab;io=new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)});io.observe(ab)}}
var to,nw='.ec-store.ec-store__product-page--'+K.id+':not(.mbk-gc)'+(K.cat?',.ec-store__category-page--'+K.cat+':not([data-mbk])':'');
new MutationObserver(function(){clearTimeout(to);if(K.id&&q(nw))run();else to=setTimeout(run,120)}).observe(d.body,{childList:true,subtree:true});
d.addEventListener('change',function(e){if(e.target.closest&&e.target.closest('.mbk-gc'))setTimeout(run,40)},true);run()})();
// SUMA IS NUORODOS: newsletterio mygtukai (utm_content=100) arba ?suma=100
(function(){var p=new URLSearchParams(location.search),s=p.get('suma')||(/giftcard/.test(p.get('utm_campaign')||'')?p.get('utm_content'):'');
if(!/^\d{2,4}$/.test(s||''))return;var n=0,ok=0,more=0,t;
var stop=function(){clearInterval(t)},num=function(x){var m=String(x).replace(/\s/g,'').match(/\d+(?:[.,]\d+)?/);return m?parseFloat(m[0].replace(',','.')):0};
var user=function(e){if(e.isTrusted&&e.target.closest&&e.target.closest('.details-product-option'))stop()};
document.addEventListener('pointerdown',user,true);document.addEventListener('keydown',user,true);
t=setInterval(function(){if(++n>100)return stop();
var r=document.querySelector('.ec-store__product-page--'+window.MBK.id),i=r?[].slice.call(r.querySelectorAll('.mbk-chips input[type=radio]')):[];if(!i.length)return;
var g=i.filter(function(x){return num(x.value)===+s})[0];if(!g)return stop();
if(g.checked){if(++ok>5)stop();return}ok=0;
if(!more&&g.closest('.mbk-o')){var b=r.querySelector('.mbk-more button');if(b){more=1;b.click()}}
g.click()},200)})();
