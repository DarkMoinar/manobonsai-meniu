/* manobonsai-pradinis-sekimas-v1.js – naujo pagrindinio puslapio (V11) pagalbinis failas visoms trims parduotuvėms (manobonsai.lt / mojbonsai.pl / meinebonsai.de).
   Įkeliamas Header'yje su defer. Įprastiems lankytojams ir visiems kitiems puslapiams NIEKO nekeičia: jokių stilių, jokių puslapio pakeitimų, jokių užklausų
   (vienintelė išimtis – 3 p.: tik nuslinkimas iki straipsnio dalies, kai nuorodoje yra tas inkaras).
   1) PERŽIŪRA (tik pagrindiniame puslapyje, išlieka iki naršyklės skirtuko uždarymo; kol įsikelia – senų blokų ir juostos nerodo):
        ?pradinis=a2 – naujas puslapis su hero A2      ?pradinis=b – naujas puslapis su hero B      ?pradinis=0 – išjungti, vėl senas puslapis
      Peržiūroje GA4 įvykiai siunčiami su debug_mode (matosi GA4 DebugView).
   2) GA4 hp_block_purchase: jei pirkėjas per paskutines 7 d. spaudė naujo pagrindinio puslapio bloką, po užsakymo siunčiamas įvykis su to bloko pavadinimu.
      Veikia tik tiems, kurie spaudė naujo puslapio bloką (kitiems – nieko). Ecwid pirkimų sekimas nekeičiamas.
   4) A/B testui (kai bus paleistas): lankytojo hero variantas – GA4 naudotojo savybė visuose puslapiuose.
   3) Nuoroda į genėjimo schemą straipsnyje (…/Bonsu-formavimas…#kaip-geneti, …/formowanie-bonsai#przycinanie, …/bonsai-schneiden#schneiden): Ecwid straipsnį
      atvaizduoja vėliau, todėl naršyklė pati nenuslenka – nuslenkama iki tos dalies. Veikia tik su šiuo vienu inkaru; lankytojui pajudinus puslapį – sustoja.
   Versija 1.0.0 */
!function(){
'use strict';
var W=window,D=document;if(W.__mbhpTrack)return;W.__mbhpTrack=1;
var cs=D.currentScript,SRC=(cs&&cs.src)||'',BASE=SRC.replace(/[^\/?#]*(\?.*)?$/,''),host=location.hostname;
var C=/(^|\.)mojbonsai\.pl$/.test(host)?'pl':/(^|\.)meinebonsai\.de$/.test(host)?'de':'lt',FILE={lt:'manobonsai',pl:'mojbonsai',de:'meinebonsai'}[C];
function ss(k,v){try{if(v===undefined)return W.sessionStorage.getItem(k);if(v===null)W.sessionStorage.removeItem(k);else W.sessionStorage.setItem(k,v);}catch(e){}return null;}
function ls(k,v){try{if(v===undefined)return W.localStorage.getItem(k);if(v===null)W.localStorage.removeItem(k);else W.localStorage.setItem(k,v);}catch(e){}return null;}
/* ---- 1) peržiūra ---- */
var m=/[?&]pradinis=([a-z0-9]+)/i.exec(location.search)||(/[?&]hero=0(&|$)/.test(location.search)?[0,'0']:null);
if(m){var v=m[1].toLowerCase();if(v==='0'){ss('mbhp-test',null);if(ss('mbl-hero')==='a2'||ss('mbl-hero')==='b')ss('mbl-hero',null);}
 else if(v==='a2'||v==='b'){ss('mbhp-test','1');ss('mbl-hero',v);}}
function isHome(){var p=location.pathname.replace(/\/+$/,'');return p===''||p==='/index.html';}
/* peržiūroje: kol naujas puslapis ir hero neįsikėlė – senų blokų, viršutinės juostos ir senojo hero nerodome, kad niekas nemirgėtų ir nešokinėtų.
   Taikoma TIK peržiūroje (?pradinis=a2|b) ir TIK pagrindiniame puslapyje; po 15 s – bet kuriuo atveju atšaukiama.
   Jei mūsų failas neužsikrauna (ar nepavyksta gauti duomenų) – senas hero (mbhp-fh) ar seni blokai (mbhp-fb) parodomi iškart, nelaukiant 15 s. */
var HT={lt:'custom-code-CyzRQC',pl:'custom-code-rovSbg',de:'custom-code-qEFDtn'}[C],PRE_T=0;
function pre(){var H=D.documentElement,on=ss('mbhp-test')==='1'&&isHome();if(!H)return;
 if(on&&!D.getElementById('mbhp-pre-css')){var st=D.createElement('style');st.id='mbhp-pre-css';
  st.textContent='html.mbhp-nobar .ins-tile--announcement-bar{display:none!important}html.mbhp-pre:not(.mb2-on):not(.hb-on):not(.mbhp-fh) section.bz{visibility:hidden!important}html.mbhp-pre:not(.mbhp-test):not(.mbhp-fb) #tile-'+HT+' ~ [id^="tile-"]{visibility:hidden!important}';
  (D.head||H).appendChild(st);}
 if(on){H.classList.add('mbhp-pre');hideBar();clearTimeout(PRE_T);PRE_T=setTimeout(function(){var c=H.classList;if(!c.contains('mbhp-test')||!(c.contains('mb2-on')||c.contains('hb-on')))c.remove('mbhp-pre');},15000);}
 else{H.classList.remove('mbhp-pre');H.classList.remove('mbhp-nobar');}}
/* viršutinė juosta peržiūroje paslepiama sklandžiai (užslenka per 0,3 s), kad puslapis nešoktelėtų */
function hideBar(){var H=D.documentElement,b=D.querySelector('.ins-tile--announcement-bar'),h=b?b.offsetHeight:0;if(H.classList.contains('mbhp-nobar'))return;
 if(!h||!W.requestAnimationFrame||(W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){H.classList.add('mbhp-nobar');return;}
 b.style.overflow='hidden';b.style.transition='margin-top .32s cubic-bezier(.2,.7,.2,1)';W.requestAnimationFrame(function(){b.style.marginTop=(-h)+'px';});
 setTimeout(function(){H.classList.add('mbhp-nobar');b.style.marginTop='';b.style.transition='';b.style.overflow='';},380);}
function add(src,at,fail){var s=D.createElement('script');s.src=src;s.async=false;for(var k in at)s.setAttribute(k,at[k]);
 if(fail)s.onerror=function(){D.documentElement.classList.add(fail);};(D.head||D.documentElement).appendChild(s);}
var done=false;
function preview(){if(done||ss('mbhp-test')!=='1'||!isHome()||!BASE)return;done=true;var hv=ss('mbl-hero');
 if(hv==='a2'&&!W.__mb2Hero)add(BASE+'manobonsai-hero-a2-v1.js',{'data-assets':BASE+'hero-a2/'},'mbhp-fh');
 if(hv==='b'&&!W.__hbHero)add(BASE+'manobonsai-hero-b-v1.js',{'data-assets':BASE+'hero-b/'},'mbhp-fh');
 if(!W.__mbhpHome)add(BASE+FILE+'-pradinis-v1.js',{'data-assets':BASE+'pradinis/','data-css':BASE+'manobonsai-pradinis-v1.css'},'mbhp-fb');}
if(ss('mbhp-test')==='1'){pre();preview();W.addEventListener('popstate',function(){pre();preview();});var n0=0,t0=setInterval(function(){var E=W.Ecwid;if(E&&E.OnPageLoaded&&E.OnPageLoaded.add){clearInterval(t0);try{E.OnPageLoaded.add(function(){pre();preview();});}catch(e){}}else if(++n0>40)clearInterval(t0);},500);}
/* ---- 3) straipsnio dalis pagal nuorodą ---- */
!function(){var id={lt:'kaip-geneti',pl:'przycinanie',de:'schneiden'}[C],P0=location.pathname;if(location.hash!=='#'+id||isHome()||W.__mbAnchor)return;W.__mbAnchor=1;
 var a0=Date.now(),hit=0,stop=false;function quit(){stop=true;}
 ['wheel','touchmove','keydown','mousedown'].forEach(function(e){W.addEventListener(e,quit,{passive:true,once:true});});
 function off(){var o=0;try{D.elementsFromPoint(W.innerWidth/2,2).forEach(function(e){var p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky'){var b=e.getBoundingClientRect().bottom;if(b>o&&b<W.innerHeight/3)o=b;}});}catch(e){}return o;}
 (function go(){if(stop||location.pathname!==P0||location.hash!=='#'+id)return;var el=D.getElementById(id);
  if(el&&el.closest&&el.closest('#mb-straipsnis')){if(!hit)hit=Date.now();var y=el.getBoundingClientRect().top,o=off();if(Math.abs(y-o)>3)W.scrollTo(0,Math.max(0,y+W.pageYOffset-o));if(Date.now()-hit>4000)return;}
  if(Date.now()-a0<20000)setTimeout(go,200);})();}();
/* ---- 4) A/B testas: lankytojo hero variantas (A2 arba B) – GA4 naudotojo savybė hero_variant VISUOSE puslapiuose, kad prie jo būtų ir
   Ecwid įvykiai (prekės peržiūra, krepšelis, pirkimas). Veikia tik paleidus A/B testą ir tik lankytojams, kuriems variantas jau priskirtas pagrindiniame. */
!function(){var v=ls('mbHeroAB');if(v!=='A2'&&v!=='B')return;var n=0;
 (function w(){var d=W.dataLayer||[],ok=false;for(var i=0;i<d.length;i++){var a=d[i];if(a&&a[0]==='config'&&typeof a[1]==='string'&&a[1].indexOf('G-')===0){ok=true;break;}}
  if(typeof W.gtag==='function'&&ok){try{W.gtag('set','user_properties',{hero_variant:v});}catch(e){}}else if(n++<120)setTimeout(w,250);})();}();
/* ---- 2) pirkimas po paspaudimo naujame pagrindiniame puslapyje ---- */
var last=null;try{last=JSON.parse(ls('mbhp-last')||'null');}catch(e){}
if(!last||!last.t||Date.now()-last.t>7*864e5){if(last)ls('mbhp-last',null);return;}
var DBG=ss('mbhp-test')==='1'||ss('mbhp-dbg')==='1';
function gaIds(){var d=W.dataLayer||[],o=[];for(var i=0;i<d.length;i++){var a=d[i];if(a&&a[0]==='config'&&typeof a[1]==='string'&&a[1].indexOf('G-')===0&&o.indexOf(a[1])<0)o.push(a[1]);}return o;}
function ga(name,p){var n=0;(function w(){var ids=gaIds();if(typeof W.gtag==='function'&&ids.length){p.send_to=ids.length>1?ids:ids[0];try{W.gtag('event',name,p);}catch(e){}}else if(n++<120)setTimeout(w,250);})();}
function onOrder(o){var L=null;try{L=JSON.parse(ls('mbhp-last')||'null');}catch(e){}if(!L||!L.t||Date.now()-L.t>7*864e5||!o)return;
 var id=String(o.vendorOrderNumber||o.orderNumber||o.id||'');if(id&&ls('mbhp-sent')===id)return;
 var bought=false,iv=0;(o.items||[]).forEach(function(it){var pid=String((it.product&&it.product.id)||it.productId||'');if(L.i&&pid===String(L.i)){bought=true;iv+=(+it.price||+(it.product&&it.product.price)||0)*(+it.quantity||1);}});
 var p={block_id:L.b,block_state:L.s||'',element:L.e||'',item_id:L.i||'',item_bought:bought?'taip':'ne',item_value:Math.round(iv*100)/100,value:+o.total||0,currency:C==='pl'?'PLN':'EUR',transaction_id:id,
  days_since_click:Math.floor((Date.now()-L.t)/864e5),hp_version:'v11'};if(L.v)p.hero_variant=L.v;if(DBG)p.debug_mode=true;
 ga('hp_block_purchase',p);ls('mbhp-sent',id);ls('mbhp-last',null);}
function hook(){var E=W.Ecwid;if(E&&E.OnOrderPlaced&&E.OnOrderPlaced.add){try{E.OnOrderPlaced.add(onOrder);}catch(e){}return true;}return false;}
if(!hook()){var n=0,t=setInterval(function(){if(hook()||++n>60)clearInterval(t);},1000);}
}();
