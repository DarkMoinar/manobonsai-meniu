/* manobonsai-pradinis-v1.js – manobonsai.lt pagrindinis puslapis (V11), visi blokai po hero.
   Veikia TIK pagrindiniame puslapyje, TIK jei jame yra blokas <div id="mbhp-home"> (arba peržiūros režime ?pradinis=1).
   Kituose puslapiuose šis failas nieko nedaro. Visi stiliai – tik .mbhp viduje; pavadinimai mbhp-* (nesikerta su meniu, prekės puslapio ir kt. skriptais).
   Prekės, kiekiai ir kainos – iš Ecwid (viešas tik skaitymo raktas); sezonas, proga ir pristatymo data – pagal datą.
   GA4: hp_block_view, hp_block_click, view_item_list, select_item (+ hp_block_purchase – sekimo faile). Nė vienas nėra „Key event“.
   Peržiūros: ?pradinis=1 (įjungti peržiūrą svetainėje), ?pradinis=0 (išjungti), &data=2027-02-01, &sezonas=pavasaris, &proga=mama, &mbdebug=1 (GA4 DebugView + konsolė).
   Versija 1.0.0 */
!function(G){
'use strict';
var CFG={"c":"lt","store":"74343005","token":"public_74GhbZjipufN1m4pKpVzmnjcD2XbuWQg","tz":"Europe/Vilnius","cut":3,"free":40,"hol":["lt"],"cur":{"sym":"€","dec":",","th":" ","after":true},"mon":["sausio","vasario","kovo","balandžio","gegužės","birželio","liepos","rugpjūčio","rugsėjo","spalio","lapkričio","gruodžio"],"monNom":["Sausio","Vasario","Kovo","Balandžio","Gegužės","Birželio","Liepos","Rugpjūčio","Rugsėjo","Spalio","Lapkričio","Gruodžio"],"cat":{"trees":209702838,"kamb":146958653,"lauko":146955156,"prad":209701378,"jap":209702844,"zyd":209701379,"iki":209702845,"komp":137840252,"reik":132496300,"fik":160883533,"pus":160891046,"klev":209702841,"azal":209690457,"kad":null,"vis":null,"xmas":209702874,"blog":160894299,"idejos":166585529},"url":{"trees":"https://www.manobonsai.lt/products/Bonsai-medeliai-c209702838","kamb":"https://www.manobonsai.lt/products/Kambariniai-bonsai-c146958653","lauko":"https://www.manobonsai.lt/products/Lauko-bonsai-c146955156","prad":"https://www.manobonsai.lt/products/Pradedantiesiems-c209701378","jap":"https://www.manobonsai.lt/products/Is-Japonijos-c209702844","zyd":"https://www.manobonsai.lt/products/Zydintys-bonsai-c209701379","iki":"https://www.manobonsai.lt/products/Iki-50-EU-c209702845","komp":"https://www.manobonsai.lt/products/Bonsai-komplektai-c137840252","reik":"https://www.manobonsai.lt/products/Bonsai-Reikmenys-c132496300","fik":"https://www.manobonsai.lt/products/Fikusas-bonsai-c160883533","pus":"https://www.manobonsai.lt/products/Pusys-bonsai-c160891046","klev":"https://www.manobonsai.lt/products/Klevai-c209702841","azal":"https://www.manobonsai.lt/products/Azalijos-c209690457","xmas":"https://www.manobonsai.lt/products/Kaledines-dovanos-c209702874","blog":"https://www.manobonsai.lt/products/Patarimai-c160894299","idejos":"https://www.manobonsai.lt/products/Dovanu-idejos-c166585529","visi":"https://www.manobonsai.lt/products/Bonsai-medeliai-c209702838","pat":"https://www.manobonsai.lt/products/Patarimai-c160894299","kup":"https://www.manobonsai.lt/products/Dovanu-kuponas-p509880022","verslui":"https://www.manobonsai.lt/verslui","cart":"https://www.manobonsai.lt/cart","care":"https://www.manobonsai.lt/products/Bonsu-prieziura-c164837395","choose":"https://www.manobonsai.lt/products/Kaip-issirinkti-pirma-bonsai-c209701386","prune":"https://www.manobonsai.lt/products/Bonsu-formavimas-c164837470"},"cats":{"kamb":{"url":"https://www.manobonsai.lt/products/Kambariniai-bonsai-c146958653","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/146958653/6468638435.jpg"},"lauko":{"url":"https://www.manobonsai.lt/products/Lauko-bonsai-c146955156","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/146955156/6468638439.jpg"},"prad":{"url":"https://www.manobonsai.lt/products/Pradedantiesiems-c209701378","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209701378/6476254642.jpg"},"jap":{"url":"https://www.manobonsai.lt/products/Is-Japonijos-c209702844","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209702844/6476243691.jpg"},"zyd":{"url":"https://www.manobonsai.lt/products/Zydintys-bonsai-c209701379","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209701379/6476254664.jpg"},"iki":{"url":"https://www.manobonsai.lt/products/Iki-50-EU-c209702845","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209702845/6476294306.jpg"},"komp":{"url":"https://www.manobonsai.lt/products/Bonsai-komplektai-c137840252","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/137840252/6468685541.jpg"},"reik":{"url":"https://www.manobonsai.lt/products/Bonsai-Reikmenys-c132496300","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/132496300/6468685549.jpg"}},"blog":{"209702849":{"url":"https://www.manobonsai.lt/products/Lauko-bonsai-ziema-c209702849","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209702849/6476314900.jpg","img2":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209702849/6476314902.jpg","title":"Lauko bonsai žiemą","text":"Kur laikyti pušį, klevą ar kadagį, kaip apsaugoti šaknis nuo šalčio ir ko nedaryti, kad pavasarį medelis vėl sužaliuotų.","cat":"care","min":4},"209701386":{"url":"https://www.manobonsai.lt/products/Kaip-issirinkti-pirma-bonsai-c209701386","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209701386/6476294473.jpg","img2":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/209701386/6476294475.jpg","title":"Kaip išsirinkti pirmą bonsai","text":"Kambarinis ar lauko? Kokia rūšis tinka pradedančiajam, kiek kainuoja ir į ką atkreipti dėmesį perkant.","cat":"choice","min":5},"164837395":{"url":"https://www.manobonsai.lt/products/Bonsu-prieziura-c164837395","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/164837395/6468147720.jpg","img2":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/164837395/6468147722.jpg","title":"Bonsų priežiūra: viskas, ką reikia žinoti","text":"Kada laistyti, kur laikyti, kaip tręšti ir persodinti – aiškūs patarimai pradedantiesiems.","cat":"care","min":9},"164837644":{"url":"https://www.manobonsai.lt/products/Bonsu-persodinimas-c164837644","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/164837644/6468316340.jpg","img2":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/164837644/6468316342.jpg","title":"Bonsų persodinimas","text":"Kada persodinti bonsą, kaip dažnai tai daryti ir kiek šaknų galima nukirpti – žingsnis po žingsnio.","cat":"care","min":6},"164837470":{"url":"https://www.manobonsai.lt/products/Bonsu-formavimas-c164837470","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/164837470/6468339555.jpg","img2":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/164837470/6468339557.jpg","title":"Bonsų formavimas","text":"Genėjimas, formavimas viela ir pagrindiniai bonsai stiliai – ką ir kada daryti, kad medelis augtų gražus.","cat":"care","min":9},"166581533":{"url":"https://www.manobonsai.lt/products/Fikusas-ir-bonsas-meta-lapus-c166581533","img":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/166581533/6468339539.jpg","img2":"https://d2j6dbq0eux0bg.cloudfront.net/images/74343005/categories/166581533/6468339541.jpg","title":"Kodėl fikusas ar bonsas meta lapus?","text":"Šaltis, skersvėjai, sausas oras ar netinkamas laistymas – kaip rasti priežastį ir išgelbėti medelį.","cat":"help","min":10}},"art":{"ziema":209702849,"pavasaris":164837644,"vasara":164837470,"ruduo":166581533,"choose":209701386,"care":164837395},"blogN":null,"rev":[{"t":"Bijojau, kad vežant per kurjerį bonsai nenukentėtų, bet kai išpakavau – likau maloniai nustebinta, taip kruopščiai ir saugiai supakuotas augalas. Pristatymas greitas, bonsai nuostabus.","a":"Augustė Vabalienė"},{"t":"Dovanos reikėjo kitą dieną: susisiekiau išvakarėse el. paštu ir po 10 minučių gavau atsakymą, kad prekę išsiųs autobusu man patogiausiu metu. Ačiū!","a":"Marija K."},{"t":"Nemačiau taip saugiai supakuoto augalo. Labai greitas pristatymas, o bonsas labai gražus.","a":"Gražina S."},{"t":"Atkeliavo labai gražus medelis, o aptarnavimas buvo itin malonus. Tikrai rekomenduoju.","a":"Miglė R."},{"t":"Puikus aptarnavimas! Labai gerai ir saugiai supakuotas užsakymas. Sėkmės ir ačiū!","a":"Gerdas B."}],"occ":[["valentinas","d:1:14",35,2],["moterys","d:2:8",35,2],["mama","sun:4:1",35,3],["tetis","sun:5:1",35,2],["mokytojai","d:9:5",35,1],["kaledos","d:11:24",35,3]],"occPool":{"valentinas":[["zyd","komp"],"val"],"moterys":[["zyd"],null],"mama":[["azal","vis","zyd"],null],"tetis":[["pus","kad","komp"],null],"mokytojai":[["prad"],"mok"],"kaledos":[["xmas"],null],"babcia":[["prad","zyd"],"babcia"],"proga":[["komp","trees"],"proga"]},"occImg":{"proga":"occ-proga","valentinas":"occ-valentinas","moterys":"occ-kovo8","mama":"occ-mama","tetis":"occ-tetis","mokytojai":"occ-mokytojai","kaledos":"occ-kaledos","babcia":"occ-mama"},"cap":{"val":60,"proga":80,"mok":80},"pins":{"season":{"ziema":[[481996319,["c_bloom"],"n_ser"],[460892820,["c_mid"],"n_light"],[481434786,["c_easy"],"n_tough"],[879697503,["c_easy"],"n_rock"]],"pavasaris":[[823790864,["c_bloom"],"n_pink"],[785497958,["c_easy"],"n_berry"],[814760873,["c_bloom"],"n_wist"],[812530424,["c_jap"],"n_jp"]],"vasara":[[879691643,["c_easy"],"n_casc"],[822541172,["c_out"],"n_ginkgo"],[809079031,["c_jap"],"n_pine"],[639821538,["c_out"],"n_outt"]],"ruduo":[[769426375,["c_out"],"n_coral"],[837138338,["c_out"],"n_lace"],[818295285,["c_out"],"n_fire"],[690618769,["c_out"],"n_comp"]]},"occ":{"valentinas":[[823790864,["c_bloom"]],[881124302,["c_stand"]],[785497958,["c_redb"]],[870025549,["c_berry"]]],"moterys":[[823790864,["c_pinkf"]],[481996319,["c_bloom"]],[853623258,["c_berry"]],[814760873,["c_may"]]],"mama":[[812530424,["c_jap"]],[814760873,["c_may"]],[848233504,["c_bloom"]],[823790864,["c_bloom"]]],"tetis":[[879691643,["c_juni"]],[809079031,["c_pinec"]],[488989160,["c_tools2"]],[758790895,["c_tools"]]],"mokytojai":[[603371940,["c_easy"]],[792585253,["c_easy"]],[879697503,["c_rock"]],[515179290,["c_set"]]],"kaledos":[[881124302,["c_stand"]],[880909823,["c_two"]],[758790895,["c_tools"]],[688329293,["c_out"]]],"babcia":[[603371940,["c_easy"]],[481996319,["c_bloom"]],[879697503,["c_rock"]],[792585253,["c_easy"]]],"proga":[[881124302,["c_stand"]],[515179290,["c_set"]],[785497958,["c_redb"]],[870025549,["c_berry"]]]},"finder":[{"items":[[603371940,["c_easy"]],[792585253,["c_easy"]],[879697503,["c_rock"]],[481434786,["c_easy"]]],"gift":[[515179290,["c_set"]],[880909823,["c_two"]],[603371940,["c_easy"]],[879697503,["c_rock"]]]},{"items":[[481996319,["c_bloom"]],[460892820,["c_bloom"]],[879878916,["c_scent"]],[681910729,["c_small"]]],"gift":[[881124302,["c_stand"]],[481996319,["c_bloom"]],[460892820,["c_bloom"]],[879878916,["c_scent"]]]},{"items":[[460892820,["c_s"]],[879885585,["c_rock"]],[879691552,["c_s"]],[770437292,["c_mature"]]],"gift":[[488989160,["c_set"]],[460892820,["c_s"]],[879885585,["c_rock"]],[879691552,["c_s"]]]},{"items":[[603371940,["c_easy"]],[879697503,["c_rock"]],[770437292,["c_mature"]],[515179290,["c_set"]]],"gift":[[515179290,["c_set"]],[836571018,["c_set"]],[603371940,["c_easy"]],[879697503,["c_rock"]]]},{"items":[[879691643,["c_out"]],[822541172,["c_out"]],[785497958,["c_berry"]],[840595316,["c_out"]]],"gift":[[823790864,["c_bloom"]],[879691643,["c_out"]],[785497958,["c_berry"]],[822541172,["c_out"]]]},{"items":[[837138338,["c_out"]],[809079031,["c_jap"]],[812530424,["c_jap"]],[817390770,["c_jap"]]],"gift":[[769426375,["c_out"]],[837138338,["c_out"]],[809079031,["c_jap"]],[812530424,["c_jap"]]]}]},"finderPool":["prad","kamb","kamb","fik","lauko","jap"],"uq":[[878906426,"sc-pusis",[73,33],"u_pine","Pinus parviflora · P38"],[758068776,"sc-satsuki",[78,38],"u_sats","Rhododendron indicum · P35"],[878906198,"sc-bukas",[73,30],"u_fagus","Fagus crenata · P55"],[682156659,"sc-kozan",[72,44],"u_kozan","Rhododendron indicum · P55"],[826560031,"sc-guoba",[76,36],"u_cork","Ulmus parvifolia · P40"],[825042001,"sc-klevai",[67,34],"u_desh","Acer palmatum · P38"]],"extra":[488989160,515179290,758790895,823790864,879691552,879878916],"nl":"6b100da4ff4f6c9041ffee94","heroTile":"custom-code-CyzRQC","hide":["announcement-bar","category-products","categories","products"],"hideCode":["Hs3TTj","zvzTEw","CwMXfp","k7F5mB","2AjD5M","Mehxwa","VBgsUw"],"anchor":{"choose":"kaip-isirinkti","price":"bonsai-kaina","prune":"kaip-geneti"},"fonts":"https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@500&text=%E4%B8%80%E4%B8%83%E4%B8%89%E4%B9%9D%E4%BA%8C%E4%BA%94%E4%BC%9A%E4%BF%A1%E5%85%AB%E5%85%AD%E5%86%AC%E5%8D%81%E5%95%8F%E5%9B%9B%E5%A4%8F%E5%AD%A3%E5%BE%97%E6%96%B0%E6%98%A5%E6%9C%9F%E7%82%B9%E7%89%A9%E7%8F%8D%E7%9F%A5%E7%A7%8B%E8%B4%88%E9%81%B8&display=swap","t":{"lab":{"season":"Šio sezono rekomendacijos","finder":"Pagalba renkantis","occ":"Artėjanti proga","gifts":"Dovanos","uq":"Vienetiniai medžiai","new":"Naujienos","trust":"Pasitikėjimas","sale":"Akcijos","blog":"Patarimai","faq":"Klausimai"},"trees":["medelis","medeliai","medelių"],"days":["d.","d.","d."],"prom":[["truck","Nemokamas pristatymas","užsakymams nuo {free}","nuo {free}"],["clock","Gausite iki {d}","užsakius šiandien","užsakius šiandien"],["box","Kruopščiai supakuota","medelis atkeliauja saugus","atkeliauja saugus"],["bus","Reikia skubiai?","autobusu per 24 val.","autobusu per 24 val."]],"gap":["Iki nemokamo pristatymo","liko {x}"],"got":["Pristatymas jums – nemokamas","krepšelyje – {x}"],"cs_t":"Ko ieškote?","cs_all":"Visi {n} {trees}","cs_all1":"Visi medeliai ({n})","cs_sub":"{n} · nuo {p}","cs_cnt":"{n} {trees}","cs":{"kamb":"Kambariniai","lauko":"Lauko","prad":"Pradedantiesiems","jap":"Iš Japonijos","zyd":"Žydintys","iki":"Iki 50 €","komp":"Komplektai","reik":"Reikmenys"},"cs_reik":"vazonai, įrankiai","season":{"ziema":["Žiemai – <em>kambariniai medeliai</em>","Keturi medeliai, kuriems žiema – ne kliūtis. Ši atranka pasikeičia pati kartu su sezonu.","Visi kambariniai ({n})"],"pavasaris":["Pavasarį – <em>žydintys medeliai</em>","Azalijos, visterijos ir kauleniai pražysta – medeliai, kurie kasmet džiugina žiedais.","Visi žydintys ({n})"],"vasara":["Vasarai – <em>lauko medeliai</em>","Pušys, kadagiai ir ginkmedžiai mėgsta saulę ir gryną orą – terasa ar sodas jiems geriausia vieta.","Visi lauko ({n})"],"ruduo":["Rudeniui – <em>spalvoti klevai</em>","Japoniški klevai nusidažo raudonai ir auksiniai – ruduo jų gražiausias metas.","Visi klevai ({n})"]},"fnd":["Nežinote, kurį rinktis? <em>Padėsime.</em>","Trys klausimai – ir iškart matysite, kurie medeliai tiks būtent jums."],"fq":[["Kur stovės medelis?",["Ant palangės","Toliau nuo lango","Lauke"]],["Kiek dėmesio skirsite?",["Kuo mažiau","Vidutiniškai","Mėgstu formuoti"]],["Kam perkate?",["Sau","Dovanai"]]],"fk":["Jums tinka","Dovanai tinka"],"fgift":"Nežinote, ar tiks? Dovanų kuponas – iškart el. paštu","kup":"Dovanų kuponas el. paštu","fp":[["Atlaidūs kambariniai medeliai","Visi pradedantiesiems",["Atleidžia vieną kitą laistymo klaidą","Mėgsta šviesią palangę ir žaliuoja visus metus","Laistyti, kai žemė pradžiūsta – ir viskas"]],["Medeliai šviesiai palangei","Visi kambariniai",["Šviesi palangė – jiems geriausia vieta","Reikia šiek tiek daugiau dėmesio nei fikusui","Serisa ir arbatmedis atsilygina žiedais"]],["Kambariniai medeliai formuoti","Visi kambariniai",["Gerai auga po genėjimo ir formavimo viela","Kasmet vis gražesni – formą kuriate patys","Formavimo gidas – mūsų patarimuose"]],["Ištvermingiausi – fikusai","Visi fikusai",["Pakenčia mažiau šviesos nei kiti bonsai","Lengva prižiūrėti – tinka ir pradedančiajam","Arčiau lango augs dar geriau, žiemą padės augalų lempa"]],["Ištvermingi lauko medeliai","Visi lauko",["Žiemoja lauke – jiems reikia tikros žiemos","Ištvermingi ir nereiklūs","Vasarą svarbiausia – reguliarus laistymas"]],["Japoniški klevai, pušys ir azalijos","Visi iš Japonijos",["Kolekcininkų mėgstami medžiai","Formuojami genint ir viela – darbas, kuris džiugina","Kiekvieną sezoną – vis kitoks vaizdas"]]],"occ":{"proga":[["Bet kuriai progai","GIMTADIENIS · ĮKURTUVĖS"],"Gyva dovana – <em>bet kuriai progai</em>","Gimtadieniui, įkurtuvėms ar tiesiog padėkoti – medelis auga metų metus ir kasdien primena, kas jį padovanojo.","Bonsai medelis, supakuotas dovanai, su raktu"],"valentinas":[["Vasario 14","VALENTINO DIENA"],"Valentino dienai – <em>gyva dovana</em>","Gėlės nuvysta po savaitės, o bonsai auga metų metus ir kasdien primena, kas jį padovanojo.","Bonsai medelis, supakuotas dovanai"],"moterys":[["Kovo 8","MOTERŲ DIENA"],"Kovo 8-ajai – <em>žydinti dovana</em>","Vietoj puokštės, kuri nuvys po savaitės, – medelis, kuris žydės kiekvieną pavasarį.","Žydinti azalija su tulpėmis"],"mama":[["{d}","MOTINOS DIENA"],"Mamai – <em>dovana, kuri auga</em>","Žydinti azalija ar visterija pražys kasmet ir kaskart primins, kad pagalvojote apie ją.","Žydinti azalija su alyvų šakele"],"tetis":[["{d}","TĖVO DIENA"],"Tėčiui – <em>medis ir įrankiai</em>","Pušis, kadagys ar komplektas su žirklutėmis – dovana tam, kuris mėgsta kurti savo rankomis.","Kadagys su žirklutėmis ir užrašų knygele"],"mokytojai":[["Spalio 5","MOKYTOJŲ DIENA"],"Mokytojui – <em>ačiū, kuris auga</em>","Nedidelis medelis ant palangės – padėka, kuri žaliuos visus mokslo metus ir dar ilgiau.","Fikusas su knygomis ir rudens lapais"],"kaledos":[["Gruodžio 24","KŪČIOS"],"Kalėdoms – <em>gyva dovana</em>","Po eglute – medelis, kuris augs dar daugelį Kalėdų ir kasmet primins šią šventę.","Kadagys su žvake ir dovanų dėžute"]},"when":"<i>liko {n} {days}</i> kurjeriu pristatome per 1–3 darbo dienas","when_pl":"Kurjeriu pristatome per 1–3 darbo dienas · dovanų kuponas – iškart el. paštu","late":"Nespėsite su siuntimu? Dovanų kuponą atsiųsime el. paštu iškart.","occ_cta":["Visos dovanų idėjos","Dovanų kuponas el. paštu"],"uq":["Patiko nuotrauka? <em>Medis – parduotuvėje</em>","Kiekvienas šių medžių – vienintelis. Paspauskite taškelį nuotraukoje arba pasirinkite kitą medį žemiau.","Kiekvienas – vienintelis. Paspauskite taškelį arba rinkitės žemiau."],"icj":"Ičigo ičie – vienas kartas, vienas susitikimas","hko":"Vienetinis","uq_prev":"Ankstesnis medis","uq_next":"Kitas medis","uq_dot":"{nm} – žiūrėti medį","uq_see":"Žiūrėti medį","uq_show":"Rodyti: {nm}","uq_alt":"{nm} – scena","uq_note":"Scenos sukurtos pagal tikras šių medžių nuotraukas – jas rasite prekės puslapyje.","uqn":{"u_pine":["Japoniška baltoji pušis","Baltoji pušis"],"u_sats":["Japoniška Satsuki azalija","Satsuki azalija"],"u_fagus":["Japoniškas bukas","Japoniškas bukas"],"u_kozan":["Satsuki azalija „Kozan“","Azalija „Kozan“"],"u_cork":["Japoniška guoba „Cork bark“","Guoba „Cork bark“"],"u_desh":["Japoniškų klevų miškas „Deshojo“","Klevų miškas „Deshojo“"]},"new":["Ką tik <em>atkeliavo</em>","Naujausi medeliai mūsų parduotuvėje. Ši juosta atsinaujina pati, kai tik įkeliame naujų."],"all_trees":"Visi bonsai medeliai","b_new":"Nauja","trust":"Nuo užsakymo <em>iki palangės</em>","steps":[["cart","Užsakote","Internetu, bet kuriuo paros metu."],["box","Supakuojame","Kruopščiai – kad medelis atkeliautų saugus."],["truck","1–3 darbo dienos","DPD kurjeriu Lietuvoje, Latvijoje ir Estijoje. Nuo {free} – nemokamai."],["chat","Patariame toliau","Klauskite telefonu ar el. paštu – padėsime prižiūrėti."]],"dlvn":"Reikia skubiai? <b>Siunčiame autobusu – per 24 val.</b>","rv":"Ką sako <em>mūsų pirkėjai</em>","rv_n":["{a}–{b} iš {n}","{a} iš {n}"],"rv_prev":"Ankstesnis atsiliepimas","rv_next":"Kitas atsiliepimas","sale":["Dabar – <em>palankesnėmis kainomis</em>","Kai kurių medelių kainos šiuo metu sumažintos – proga įsigyti brandesnį medį palankiau."],"b_sale":"Išpardavimas","blog":["Kad medelis augtų <em>ilgai ir gražiai</em>","Trumpi, aiškūs gidai iš mūsų tinklaraščio – nuo pirmo medelio išsirinkimo iki žiemojimo.","Visi patarimai ({n})"],"b_season":"Šį sezoną","bmeta":"· {m} min. skaitymo","read":"Skaityti","bcat":{"care":"Priežiūra","choice":"Pasirinkimas","help":"Pagalba"},"faq":["Dažniausi <em>klausimai</em>","Trumpi atsakymai į tai, ko mūsų klausiate dažniausiai."],"faq_more":"Daugiau klausimų ({n})","faqs":[["Koks bonsai tinka pradedančiajam?","<p>Lengviausi – fikusas ir kiniška guoba: auga kambaryje ir atleidžia vieną kitą klaidą. Visi lengvai prižiūrimi medeliai ir gidas „Kaip išsirinkti pirmąjį medelį“ – vienoje vietoje.</p><p><a class=\"more\" data-e=\"nuoroda\" href=\"{u:prad}\">Medeliai pradedantiesiems {arr}</a></p>"],["Kambarinis ar lauko bonsai?","<p>Kambariniai – tropiniai medeliai, kurie žaliuoja namuose visus metus. Lauko bonsai (klevai, pušys, kadagiai) gyvena lauke ir jiems reikia tikros žiemos.</p>"],["Kiek kainuoja bonsai?","<p>Mūsų parduotuvėje – nuo {min} iki {max}. Kaina priklauso nuo rūšies, dydžio ir amžiaus: jauni medeliai kainuoja kelias dešimtis eurų, o brandūs kolekciniai medžiai – tūkstančius.</p>{ranges}<p><a class=\"more\" data-e=\"nuoroda\" href=\"{u:visi}\">Visi bonsai medeliai {arr}</a></p>"],["Kaip prižiūrėti, kad augtų ilgai?","<p>Svarbiausia – laistymas, šviesa, tręšimas ir žiemojimas. Visos taisyklės surinktos viename gide.</p><p><a class=\"more\" data-e=\"nuoroda\" href=\"{u:care}\">Priežiūros gidas {arr}</a></p>"],["Per kiek laiko pristatote?","<p>DPD kurjeriu per 1–3 darbo dienas Lietuvoje, Latvijoje ir Estijoje; užsakymams nuo {free} – nemokamai. Reikia skubiai? Siunčiame autobusu – per 24 val.</p>"],["Nežinau, kurį medelį padovanoti. Ką daryti?","<p>Padovanokite dovanų kuponą: atsiunčiame el. paštu iškart, sumos – nuo 19 € iki 500 €, galioja 2 metus.</p><p><a class=\"more\" data-e=\"nuoroda\" href=\"{u:kup}\">Dovanų kuponas {arr}</a></p>"]],"ranges":{"t":"Populiariausių rūšių kainos:","fik":"Fikusai","pus":"Pušys","klev":"Klevai","azal":"Azalijos"},"end":["Dar ieškote?","{n} bonsai {trees} – <em>vienoje vietoje</em>","Nuo fikuso ant palangės už {min} iki kolekcinių medžių. Kruopščiai supakuojame ir pristatome per 1–3 darbo dienas.","Peržiūrėti visus medelius"],"nl":["Naujienlaiškis","Gaukite <em>−10 %</em> pirmam užsakymui","Kartą per mėnesį – ką daryti su medeliu šį sezoną ir naujienos iš mūsų parduotuvės. Atsisakyti galite bet kada.","Gauti −10 %"],"notes":{"n_ser":"Žydi smulkiais baltais žiedeliais","n_light":"Mėgsta šviesią palangę","n_tough":"Tvirta ir dėkinga","n_rock":"Su dekoratyvia uola","n_pink":"Rožiniai žiedai gegužę","n_berry":"Žydi, o rudenį – raudonos uogos","n_wist":"Žiedų kekės gegužę","n_jp":"Užaugintas Japonijoje","n_casc":"Šakos krenta kaskada","n_ginkgo":"Ginkmedis – gyva fosilija","n_pine":"Japoniška baltoji pušis","n_outt":"Tvirtas lauko medelis","n_coral":"Koralo spalvos šakos žiemą","n_lace":"Nėriniuoti lapai","n_fire":"Ugningai raudoni lapai pavasarį","n_comp":"Kompaktiškas, smulkūs lapai"},"chips":{"c_bloom":"Žydi","c_mid":"Vidutinė priežiūra","c_easy":"Lengva priežiūra","c_jap":"Iš Japonijos","c_out":"Lauko","c_in":"Kambarinis","c_stand":"Su stovu","c_redb":"Raudonos uogos","c_berry":"Uogos","c_pinkf":"Rožiniai žiedai","c_may":"Žydi gegužę","c_juni":"Kadagys","c_pinec":"Pušis","c_tools2":"Su įrankiais","c_tools":"Įrankiai","c_rock":"Su uola","c_set":"Komplektas","c_two":"Du medeliai","c_scent":"Kvapnūs lapai","c_small":"Smulkūs lapai","c_s":"S forma","c_mature":"Brandus"},"cart":"Į krepšelį","f0":{"užsakymams nuo {free}":"visiems užsakymams","nuo {free}":"visiems užsakymams","DPD kurjeriu Lietuvoje, Latvijoje ir Estijoje. Nuo {free} – nemokamai.":"DPD kurjeriu Lietuvoje, Latvijoje ir Estijoje – nemokamai.","<p>DPD kurjeriu per 1–3 darbo dienas Lietuvoje, Latvijoje ir Estijoje; užsakymams nuo {free} – nemokamai. Reikia skubiai? Siunčiame autobusu – per 24 val.</p>":"<p>DPD kurjeriu per 1–3 darbo dienas Lietuvoje, Latvijoje ir Estijoje – nemokamai. Reikia skubiai? Siunčiame autobusu – per 24 val.</p>"}}},ICON={"truck":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 6h11v9H3zM14 9h4l3 3v3h-7z\"/><circle cx=\"7\" cy=\"17\" r=\"1.8\"/><circle cx=\"17\" cy=\"17\" r=\"1.8\"/></svg>","clock":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/></svg>","box":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3.5 8 12 4l8.5 4v8L12 20l-8.5-4z\"/><path d=\"M3.5 8 12 12l8.5-4M12 12v8\"/></svg>","bus":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"13\" rx=\"2.5\"/><path d=\"M4 11h16M8 17v2.5M16 17v2.5\"/><circle cx=\"8\" cy=\"14\" r=\".9\"/><circle cx=\"16\" cy=\"14\" r=\".9\"/></svg>","gift":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><rect x=\"3.5\" y=\"9\" width=\"17\" height=\"11\" rx=\"1.5\"/><path d=\"M2.5 9h19v-3h-19zM12 6v14M12 6c-2-3-6-3-6-.5S12 6 12 6zM12 6c2-3 6-3 6-.5S12 6 12 6z\"/></svg>","cart":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h10.2L20 7H6.3\"/><circle cx=\"9\" cy=\"19\" r=\"1.4\"/><circle cx=\"17\" cy=\"19\" r=\"1.4\"/></svg>","chat":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 9h8M8 12h5\"/></svg>","arr":"<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg>"},VER='1.0.0';
var T=CFG.t,C=CFG.c,CAT=CFG.cat;
/* ------------------------------------------------------------ pagalbinės */
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function tpl(s,v){return String(s).replace(/\{([a-z0-9_]+)\}/gi,function(m,k){return v&&v[k]!=null?v[k]:m;});}
function hash(s){var h=5381,i=s.length;while(i)h=(h*33)^s.charCodeAt(--i);return(h>>>0).toString(36);}
function plf(n){n=Math.abs(n);if(C==='lt')return n%10===1&&n%100!==11?0:(n%10>=2&&(n%100<10||n%100>=20))?1:2;if(C==='pl')return n===1?0:(n%10>=2&&n%10<=4&&(n%100<12||n%100>14))?1:2;return n===1?0:1;}
function plw(n,forms){return forms[plf(n)];}
function price(v){v=+v;if(!(v>0))return'';var r=Math.round(v*100),i=Math.floor(r/100),c=r%100,s=String(i),o='';
 if(i>=1000){while(s.length>3){o=CFG.cur.th+s.slice(-3)+o;s=s.slice(0,-3);}s=s+o;}
 return s+(c?CFG.cur.dec+(c<10?'0':'')+c:'')+'\u00a0'+CFG.cur.sym;}
function pct(n){return C==='pl'?'−'+n+'%':'−'+n+'\u00a0%';}
var ARR=ICON.arr;
/* ------------------------------------------------------------ datos (parduotuvės laiko juosta) */
var U=function(y,m,d){return Date.UTC(y,m,d);},DAY=864e5;
function partsOf(d){var o={};try{new Intl.DateTimeFormat('en-GB',{timeZone:CFG.tz,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d).forEach(function(x){o[x.type]=+x.value;});}catch(e){}
 if(!o.year)return{y:d.getFullYear(),m:d.getMonth(),d:d.getDate()};return{y:o.year,m:o.month-1,d:o.day};}
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*mm+114)/31),da=((h+l-7*mm+114)%31)+1;return U(y,mo-1,da);}
function nthSun(y,m,n){var f=new Date(U(y,m,1)).getUTCDay();return U(y,m,1+((7-f)%7)+(n-1)*7);}
var HOLC={};
function hols(y){if(HOLC[y])return HOLC[y];var e=easter(y),o={},add=function(t){o[t]=1;},fx=function(l){l.forEach(function(x){add(U(y,x[0],x[1]));});};
 CFG.hol.forEach(function(c){
  if(c==='lt'){fx([[0,1],[1,16],[2,11],[4,1],[5,24],[6,6],[7,15],[10,1],[10,2],[11,24],[11,25],[11,26]]);add(e);add(e+DAY);}
  if(c==='pl'){fx([[0,1],[0,6],[4,1],[4,3],[7,15],[10,1],[10,11],[11,24],[11,25],[11,26]]);add(e);add(e+DAY);add(e+60*DAY);}
  if(c==='de'){fx([[0,1],[4,1],[9,3],[11,25],[11,26]]);add(e-2*DAY);add(e+DAY);add(e+39*DAY);add(e+50*DAY);}});
 (CFG.pause||[]).forEach(function(p){for(var t=p[0];t<=p[1];t+=DAY)add(t);});
 return HOLC[y]=o;}
function work(t){var w=new Date(t).getUTCDay();return w!==0&&w!==6&&!hols(new Date(t).getUTCFullYear())[t];}
function addWork(t,n){while(n>0){t+=DAY;if(work(t))n--;}return t;}
function subWork(t,n){while(n>0){t-=DAY;if(work(t))n--;}return t;}
function fmtD(t){var d=new Date(t),m=d.getUTCMonth(),n=d.getUTCDate(),M=CFG.mon;return C==='lt'?M[m]+'\u00a0'+n+'\u00a0d.':C==='pl'?n+'\u00a0'+M[m]:n+'.\u00a0'+M[m];}
function fmtTag(t){var d=new Date(t),m=d.getUTCMonth(),n=d.getUTCDate(),M=CFG.monNom;return C==='lt'?M[m]+' '+n:C==='pl'?n+' '+CFG.mon[m]:n+'. '+CFG.mon[m];}
function occDate(rule,y){var r=rule.split(':');if(r[0]==='d')return U(y,+r[1],+r[2]);if(r[0]==='sun')return nthSun(y,+r[1],+r[2]);if(r[0]==='easter')return easter(y)+(+r[1])*DAY;return 0;}
function season(S){if(S.Q.sezonas&&T.season[S.Q.sezonas])return S.Q.sezonas;var m=S.m;return m===11||m<2?'ziema':m<5?'pavasaris':m<8?'vasara':'ruduo';}
function occasion(S){var today=S.today,best=null;
 if(S.Q.proga){if(S.Q.proga==='proga'||!T.occ[S.Q.proga])return{key:'proga'};
  for(var j=0;j<CFG.occ.length;j++)if(CFG.occ[j][0]===S.Q.proga){var tt=occDate(CFG.occ[j][1],S.y);if(tt<today)tt=occDate(CFG.occ[j][1],S.y+1);best={key:S.Q.proga,t:tt};}}
 else{var all=[];for(var yy=S.y-1;yy<=S.y+1;yy++)CFG.occ.forEach(function(o){all.push({key:o[0],t:occDate(o[1],yy),win:o[2]*DAY,w:o[3]});});
  /* mažiau svarbi proga, kurios diena patenka į svarbesnės progos laikotarpį, nerodoma visai (pvz., Vatertag per Muttertag) */
  all.forEach(function(o){if(today<=o.t&&today>=o.t-o.win&&!all.some(function(p){return p.w>o.w&&o.t>=p.t-p.win&&o.t<=p.t;})){
   if(!best||o.w>best.w||(o.w===best.w&&o.t<best.t))best=o;}});}
 if(!best)return{key:'proga'};
 var last=subWork(best.t,S.cut);return{key:best.key,t:best.t,days:Math.round((best.t-today)/DAY),late:today>last};}
/* ------------------------------------------------------------ duomenys */
function norm(a,tree){var w=+a.compareToPrice||0,p=+a.price||0;
 return{id:a.id,n:a.name||'',p:p,w:w>p?w:0,u:a.url||'',i:a.thumbnailUrl||a.hdThumbnailUrl||'',I:a.hdThumbnailUrl||a.thumbnailUrl||'',c:a.categoryIds||[],t:a.createTimestamp||0,
  q:a.unlimited?999:(+a.quantity||0),tree:!!tree};}
function index(R){var X={byId:{},all:[],trees:[],sets:[]};
 function put(list,tree,into){(list||[]).forEach(function(a){if(!a||!(a.price>0))return;if(X.byId[a.id]){if(tree)X.byId[a.id].tree=true;return;}
  var p=norm(a,tree);if(!(p.q>0))return;X.byId[p.id]=p;X.all.push(p);if(into)into.push(p);});}
 put(R.trees,true,X.trees);put(R.sets,false,X.sets);put(R.extra,false,null);
 X.sets=X.all.filter(function(p){return p.c.indexOf(CAT.komp)>=0;});
 X.total=X.trees.length;X.blogN=R.blogN||CFG.blogN;return X;}
function inCat(p,k){if(k==='trees')return p.tree;var id=CAT[k];return!!id&&p.c.indexOf(id)>=0;}
var RULES=[['komp','c_set'],['zyd','c_bloom'],['prad','c_easy'],['jap','c_jap'],['lauko','c_out'],['kamb','c_in']],RULES_NEW=[['kamb','c_in'],['lauko','c_out']];
function autoChips(p,rules){for(var i=0;i<rules.length;i++)if(inCat(p,rules[i][0]))return[rules[i][1]];return[];}
function pick(X,n,pins,pool,cap,used,rules,tag){var out=[];
 (pins||[]).forEach(function(x){if(out.length>=n)return;var p=X.byId[x[0]];if(!p||used[p.id])return;out.push({p:p,ch:x[1]||[],note:x[2]||''});used[p.id]=1;});
 if(out.length<n)X.all.forEach(function(p){if(out.length>=n||used[p.id])return;if(!pool(p))return;if(cap&&p.p>cap)return;out.push({p:p,ch:autoChips(p,rules||RULES),note:''});used[p.id]=1;});
 return out;}
function poolOf(keys,noSets){return function(p){if(noSets&&inCat(p,'komp'))return false;for(var i=0;i<keys.length;i++)if(inCat(p,keys[i]))return true;return false;};}
function stat(X,k){var n=0,min=0,max=0,src=k==='komp'?X.sets:X.trees;src.forEach(function(p){if(k!=='trees'&&!inCat(p,k))return;n++;if(!min||p.p<min)min=p.p;if(p.p>max)max=p.p;});return{n:n,min:min,max:max};}
function species(n){var m=/\(([^)]+)\)/.exec(n);return(m?m[1]:n.split(' ')[0]).toLowerCase().replace(/[^a-ząčęėįšųūžćłńóśźż]/g,'');}
/* ------------------------------------------------------------ dalys */
var KJ={season:'季',finder:'選',occ:'贈',gifts:'贈',uq:'珍',new:'新',trust:'信',sale:'得',blog:'知',faq:'問'},KANJI='一二三四五六七八九十';
function sh(k,center){return'<div class="sh'+(center?' c':'')+'"><span class="kj">'+KJ[k]+'</span><span class="ey">'+T.lab[k]+'</span></div>';}
function lnk(t,u,cls,e){return'<a class="lnk'+(cls?' '+cls:'')+'" draggable="false" data-e="'+(e||'nuoroda')+'" href="'+esc(u)+'">'+t+' '+ARR+'</a>';}
function hd(k,title,lead,right,center){var h=sh(k,center),body='<h2 class="h2">'+title+'</h2>'+(lead?'<p class="lead">'+lead+'</p>':'');
 if(right)return h+'<div class="rowh"><div>'+body+'</div>'+right+'</div>';if(center)return h+'<div class="hc">'+body+'</div>';return h+body;}
function sec(b,cls,inner,state,id){return'<section class="sx '+cls+'" data-b="'+b+'"'+(state?' data-s="'+esc(state)+'"':'')+(id?' id="'+id+'"':'')+'><div class="w">'+inner+'</div></section>';}
function img(p,sizes){return'<img src="'+esc(p.i)+'"'+(p.I&&p.I!==p.i?' srcset="'+esc(p.i)+' 400w, '+esc(p.I)+' 800w" sizes="'+(sizes||'(max-width:760px) 46vw, 270px')+'"':'')+' alt="" loading="lazy" decoding="async" draggable="false" width="400" height="400">';}
function card(x,pos,badge){var p=x.p,b='';
 if(badge)b='<i class="bd'+(p.w?' bd-r':'')+'">'+badge+'</i>';else if(p.w)b='<i class="bd bd-r">'+T.b_sale+'</i>';
 var ch=(x.ch||[]).map(function(k){return'<i>'+esc(T.chips[k]||k)+'</i>';}).join('');
 return'<a class="pc" draggable="false" data-e="preke" data-pid="'+p.id+'" data-pos="'+pos+'" href="'+esc(p.u)+'"><span class="pci">'+img(p)+b+'</span><span class="pcn">'+esc(p.n)+'</span>'
  +(x.note?'<span class="pcnote">'+esc(T.notes[x.note]||x.note)+'</span>':'')+(ch?'<span class="pcc">'+ch+'</span>':'')
  +'<span class="pcp">'+(p.w?'<s>'+price(p.w)+'</s>':'')+'<b>'+price(p.p)+'</b><em>'+T.cart+' '+ARR+'</em></span></a>';}
function row(list,cls,badgeFn,lid){return'<div class="g4 '+(cls||'mt')+' hsx hsp" data-l="'+lid+'">'+list.map(function(x,i){return card(x,i+1,badgeFn?badgeFn(x):'');}).join('')+'</div>';}
function u(k){return CFG.url[k]||CFG.url.visi;}
/* ------------------------------------------------------------ blokai */
function F(s){return(CFG.free>0||!T.f0||!(s in T.f0))?s:T.f0[s];}
function bProm(S){var cells=T.prom.map(function(c,i){var b=F(c[1]),s=F(c[2]),m=F(c[3]);
  if(i===0&&S.cart&&CFG.free>0&&T.gap){var gap=CFG.free-S.cart.sum;if(gap>0){b=T.gap[0];s=m=tpl(T.gap[1],{x:price(gap)});}else{b=T.got[0];s=m=tpl(T.got[1],{x:price(S.cart.sum)});}}
  var v={free:price(CFG.free),d:fmtD(S.dlv)};b=tpl(b,v);s=tpl(s,v);m=tpl(m,v);
  return'<div class="pr">'+ICON[c[0]]+'<div><b>'+b+'</b>'+(s===m?'<span>'+s+'</span>':'<span class="vD">'+s+'</span><span class="vM">'+m+'</span>')+'</div></div>';}).join('');
 return'<section class="prom prom2" data-b="pazadai"><div class="w prq">'+cells+'</div></section>';}
function bCats(S,X){var keys=['kamb','lauko','prad','jap','zyd','iki','komp','reik'];
 var cs=keys.map(function(k){var c=CFG.cats[k];if(!c)return'';var sub='',st=stat(X,k);
  if(k==='reik')sub=T.cs_reik;else if(k==='iki'){if(st.n)sub=tpl(T.cs_cnt,{n:st.n,trees:plw(st.n,T.trees)});}else if(st.n)sub=tpl(T.cs_sub,{n:st.n,p:price(st.min)});
  return'<a class="csc" data-e="kategorija" href="'+esc(c.url)+'"><span class="im"><img src="'+esc(c.img)+'" alt="" loading="lazy" decoding="async" width="400" height="400"></span><b>'+esc(T.cs[k])+'</b><span>'+sub+'</span></a>';}).join('');
 var n=X.total,all=(C==='lt'&&n%10===1&&n%100!==11)?T.cs_all1:T.cs_all;
 return'<section class="cst" data-b="kategorijos"><div class="w"><div class="csh"><span class="ey3">'+T.cs_t+'</span>'+lnk(tpl(all,{n:n,trees:plw(n,T.trees)}),u('visi'))+'</div><div class="csg hsx">'+cs+'</div></div></section>';}
function bSeason(S,X,used){var k=season(S),t=T.season[k],cat={ziema:'kamb',pavasaris:'zyd',vasara:'lauko',ruduo:'klev'}[k];
 var list=pick(X,4,CFG.pins.season[k],poolOf([cat],true),0,used);if(list.length<2)return'';
 var more=tpl(t[2],{n:stat(X,cat).n}),mu=CFG.url[cat];
 return sec('sezonas','paper plh szs','<span class="szk" lang="ja" aria-hidden="true">'+{ziema:'冬',pavasaris:'春',vasara:'夏',ruduo:'秋'}[k]+'</span>'
  +hd('season',t[0],t[1],lnk(more,mu,'vD'))+row(list,'','','hp_sezonas')+lnk(more,mu,'vM'),k);}
function fIndex(S){var fa=S.fa,fb=S.fb;return fa===2?(fb===2?5:4):(fa===1?3:fb);}
function finderRes(S,X){var p=fIndex(S),g=S.fc,pr=T.fp[p],pins=CFG.pins.finder[p][g?'gift':'items'],key=CFG.finderPool[p];
 var list=pick(X,4,pins,g?poolOf(['komp',key]):poolOf([key],true),0,{});
 var why=pr[2].slice(0,2).concat(g?[T.fgift]:pr[2].slice(2)),st=stat(X,key);
 var links=lnk(pr[1]+' ('+st.n+')',CFG.url[key])+(g?lnk(T.kup,CFG.url.kup,'','kuponas'):'');
 return'<div class="fres" data-r="'+p+'-'+g+'"><div class="frt"><span class="k2">'+T.fk[g]+'</span><h3>'+pr[0]+'</h3><ul class="fwhy">'+why.map(function(w){return'<li>'+w+'</li>';}).join('')
  +'</ul><div class="frl">'+links+'</div></div>'+row(list,'frp','','hp_parinkiklis')+'</div>';}
function bFinder(S,X){var st=[S.fa,S.fb,S.fc];
 var qs=T.fq.map(function(q,n){return'<div class="fq"><span class="fqn">'+(n+1)+'</span><h3>'+q[0]+'</h3><div class="opt">'
  +q[1].map(function(o,k){var on=st[n]===k;return'<button type="button" data-e="atsakymas" data-f="'+n+':'+k+'"'+(on?' class="on"':'')+' aria-pressed="'+on+'">'+o+'</button>';}).join('')+'</div></div>';}).join('');
 return sec('parinkiklis','ivory',hd('finder',T.fnd[0],T.fnd[1])+'<div class="fnd"><div class="fndq">'+qs+'</div><div class="fndr" aria-live="polite">'+finderRes(S,X)+'</div></div>','',CFG.anchor.choose);}
function bOcc(S,X,used){var o=occasion(S),k=o.key,t=T.occ[k]||T.occ.proga;if(!T.occ[k])k='proga';
 var pool=CFG.occPool[k]||[['komp','trees'],'proga'],cap=pool[1]?CFG.cap[pool[1]]:0;
 var list=pick(X,4,CFG.pins.occ[k],poolOf(pool[0]),cap,used);
 var tag0=k!=='proga'&&t[0][0]==='{d}'?fmtTag(o.t):t[0][0];
 var when=k==='proga'?'<span class="when pl">'+T.when_pl+'</span>':o.late?'<span class="when pl">'+T.late+'</span>':'<span class="when">'+tpl(T.when,{n:o.days,days:plw(o.days,T.days)})+'</span>';
 var ideas='<a class="btn" data-e="mygtukas" href="'+esc(CFG.url.idejos)+'">'+T.occ_cta[0]+' '+ARR+'</a>',gift=lnk(T.occ_cta[1],CFG.url.kup,'','kuponas');
 if(o.late)ideas='<a class="btn" data-e="kuponas" href="'+esc(CFG.url.kup)+'">'+T.occ_cta[1]+' '+ARR+'</a>',gift=lnk(T.occ_cta[0],CFG.url.idejos);
 var im=CFG.occImg[k]||CFG.occImg.proga;
 return sec('proga','sand','<div class="occx"><div class="im"><img src="'+A(im+'.webp')+'" srcset="'+A(im+'-m.webp')+' 720w, '+A(im+'.webp')+' 1200w" sizes="(max-width:760px) 92vw, 560px" alt="'+esc(t[3])+'" loading="lazy" decoding="async" width="1200" height="900">'
  +'<span class="tag"><b>'+tag0+'</b><span>'+t[0][1]+'</span></span></div><div class="ftx">'+sh(k!=='proga'?'occ':'gifts')+'<h2 class="h2">'+t[1]+'</h2>'+when
  +'<p class="lead">'+t[2]+'</p><div class="ctas">'+ideas+gift+'</div></div></div>'+(list.length?row(list,'mt occp','','hp_proga'):''),k+(o.late?'-velu':''));}
var CHEV={l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'};
function uqList(X){return CFG.uq.filter(function(x){return!!X.byId[x[0]];});}
var PRE={};function uqPre(L){if(!L||L.length<2)return;var n=L.length,k=((S.u%n)+n)%n;[k+1,k-1].forEach(function(i){var x=L[((i%n)+n)%n],key=x[1];if(PRE[key])return;PRE[key]=1;
 var im=new Image();im.decoding='async';im.sizes='(max-width:760px) 92vw, 1120px';im.srcset=A(x[1]+'-m.webp')+' 760w, '+A(x[1]+'.webp')+' 1400w';im.src=A(x[1]+'.webp');});}
function uqWatch(){var b=ROOT&&ROOT.querySelector('[data-b="vienetiniai"] .hot .hotim img');if(!b||b.__w||!X)return;b.__w=1;var go=function(){uqPre(uqList(X));};if(b.complete&&b.naturalWidth)go();else b.addEventListener('load',go,{once:true});}
function uqHot(S,X,L){var n=L.length,k=((S.u%n)+n)%n,x=L[k],p=X.byId[x[0]],nm=T.uqn[x[3]][0],f=x[2][0]/100,op=Math.min(1,Math.max(0,(1.875*f-.5)/.875)),dxm=Math.round((1.875*f-.875*op)*1000)/10;
 return'<div class="hot" data-k="'+k+'"><div class="hotim" style="--dx:'+x[2][0]+'%;--dy:'+x[2][1]+'%;--dxm:'+dxm+'%;--op:'+Math.round(op*1000)/10+'%">'
  +'<img src="'+A(x[1]+'.webp')+'" srcset="'+A(x[1]+'-m.webp')+' 760w, '+A(x[1]+'.webp')+' 1400w" sizes="(max-width:760px) 92vw, 1120px" alt="'+esc(tpl(T.uq_alt,{nm:nm}))+'" loading="lazy" decoding="async" width="1400" height="933">'
  +'<a class="dot" data-e="scena" data-pid="'+p.id+'" href="'+esc(p.u)+'" aria-label="'+esc(tpl(T.uq_dot,{nm:nm}))+'">+</a>'
  +(n>1?'<div class="uqnav"><button type="button" data-e="rodykle" data-u="-1" aria-label="'+esc(T.uq_prev)+'">'+CHEV.l+'</button><span>'+(k+1)+' / '+n+'</span><button type="button" data-e="rodykle" data-u="+1" aria-label="'+esc(T.uq_next)+'">'+CHEV.r+'</button></div>':'')
  +'</div><a class="hotc" data-e="preke" data-pid="'+p.id+'" data-pos="'+(k+1)+'" href="'+esc(p.u)+'"><span class="im">'+img(p,'(max-width:760px) 30vw, 200px')+'</span><span class="tx"><span class="hko"><i lang="ja">一点物</i>'+T.hko+'</span>'
  +'<h3>'+esc(nm)+'</h3><span class="lat">'+x[4]+'</span><span class="pr2">'+price(p.p)+'</span><span class="lnk">'+T.uq_see+' '+ARR+'</span></span></a></div>';}
function uqThumbs(S,L,X){var n=L.length,k=((S.u%n)+n)%n;return L.map(function(x,i){var p=X.byId[x[0]];
 return'<button type="button" class="uqt'+(i===k?' on':'')+'" data-e="miniatiura" data-u="'+i+'" aria-label="'+esc(tpl(T.uq_show,{nm:T.uqn[x[3]][0]}))+'"'+(i===k?' aria-current="true"':'')+'><span class="im">'+img(p,'172px')+'</span>'
  +'<span class="tx"><b>'+esc(T.uqn[x[3]][1])+'</b><span>'+price(p.p)+'</span></span></button>';}).join('');}
function bUnique(S,X,used){var L=uqList(X);if(!L.length)return'';L.forEach(function(x){used[x[0]]=1;});
 return sec('vienetiniai','paper uqs',hd('uq',T.uq[0],'<span class="vD">'+T.uq[1]+'</span><span class="vM">'+T.uq[2]+'</span>')
  +'<div class="icj"><span class="icjk" lang="ja">一期一会</span><span class="icjt">'+T.icj+'</span></div>'
  +'<div class="uqx" data-l="hp_vienetiniai" data-ids="'+L.map(function(x){return x[0];}).join(',')+'">'+uqHot(S,X,L)+(L.length>1?'<div class="uqtr hsx">'+uqThumbs(S,L,X)+'</div>':'')+'</div><p class="hotn">'+T.uq_note+'</p>','1');}
function bNew(S,X,used){var seen={},list=[];
 X.trees.slice().sort(function(a,b){return b.t-a.t;}).forEach(function(p){if(list.length>=4||used[p.id]||inCat(p,'komp'))return;var sp=species(p.n);if(seen[sp])return;seen[sp]=1;list.push({p:p,ch:autoChips(p,RULES_NEW)});});
 if(list.length<2)return'';list.forEach(function(x){used[x.p.id]=1;});
 return sec('naujienos','plh',hd('new',T.new[0],T.new[1],lnk(T.all_trees,u('visi'),'vD'))+row(list,'',function(){return T.b_new;},'hp_naujienos')+lnk(T.all_trees,u('visi'),'vM'),'');}
function bTrust(S){var steps=T.steps.map(function(s){return'<div class="dlvs"><span class="ic">'+ICON[s[0]]+'</span><h3>'+s[1]+'</h3><p>'+tpl(F(s[2]),{free:price(CFG.free)})+'</p></div>';}).join('');
 var R=CFG.rev,qs=R.map(function(r,i){return'<blockquote class="q'+(i>=3?' qh':'')+'"><p>'+esc(r.t)+'</p><footer>'+esc(r.a)+'<span>★★★★★</span></footer></blockquote>';}).join('');
 var nav=R.length>1?'<div class="rvwn"'+(R.length<=3?' style="display:none"':'')+'><button type="button" data-e="rodykle" data-q="-1" aria-label="'+esc(T.rv_prev)+'">'+CHEV.l+'</button><span>'+tpl(T.rv_n[0],{a:1,b:Math.min(3,R.length),n:R.length})+'</span><button type="button" data-e="rodykle" data-q="+1" aria-label="'+esc(T.rv_next)+'">'+CHEV.r+'</button></div>':'';
 return sec('pasitikejimas','sand',hd('trust',T.trust,null,null,true)+'<div class="dlv">'+steps+'</div>'+(T.dlvn?'<p class="dlvn">'+T.dlvn+'</p>':'')
  +'<div class="rvw'+(R.length<=3?' rv3':'')+'"><div class="rvwh"><h3>'+T.rv+'</h3>'+nav+'</div><div class="qs">'+qs+'</div></div>','');}
function bSale(S,X,used){var all=X.all.filter(function(p){return p.w>0;}),fresh=all.filter(function(p){return!used[p.id];}),list=fresh.concat(all.filter(function(p){return used[p.id];})).slice(0,4);
 if(!list.length)return'';list=list.map(function(p){used[p.id]=1;return{p:p,ch:[]};});
 return sec('akcijos','plh',hd('sale',T.sale[0],T.sale[1],lnk(T.all_trees,u('visi'),'vD'))+row(list,'',function(x){return pct(Math.round((x.p.w-x.p.p)/x.p.w*100));},'hp_akcijos')+lnk(T.all_trees,u('visi'),'vM'),'');}
function bBlog(S,X){var k=season(S),keys=[CFG.art[k],CFG.art.choose,CFG.art.care];
 var cs=keys.map(function(id,i){var a=CFG.blog[id];if(!a)return'';
  return'<div class="jrc"><a class="im" draggable="false" data-e="straipsnis" href="'+esc(a.url)+'"><img src="'+esc(a.img)+'"'+(a.img2?' srcset="'+esc(a.img)+' 400w, '+esc(a.img2)+' 800w" sizes="(max-width:760px) 80vw, 370px"':'')+' alt="" loading="lazy" decoding="async" draggable="false" width="800" height="450">'
   +(i===0?'<span class="sznb">'+T.b_season+'</span>':'')+'</a><span class="meta">'+T.bcat[a.cat]+' <span>'+tpl(T.bmeta,{m:a.min})+'</span></span><h3>'+esc(a.title)+'</h3><p>'+esc(a.text)+'</p>'+lnk(T.read,a.url,'','straipsnis')+'</div>';}).join('');
 var more=tpl(T.blog[2],{n:X.blogN});
 return sec('patarimai','paper plh',hd('blog',T.blog[0],T.blog[1],lnk(more,u('pat'),'vD'))+'<div class="jr hsx">'+cs+'</div>'+lnk(more,u('pat'),'vM'),k,CFG.anchor.prune);}
function ranges(X){var R=T.ranges,li='';['fik','pus','klev','azal'].forEach(function(k){var s=stat(X,k);if(s.n)li+='<li><span>'+R[k]+'</span><b>'+(s.n>1&&s.max>s.min?price(s.min).replace(/\u00a0\S+$/,'')+'–'+price(s.max):price(s.min))+'</b></li>';});
 return li?'<p class="fqt">'+R.t+'</p><ul class="fqp">'+li+'</ul>':'';}
function bFaq(S,X){var st=stat(X,'trees'),v={min:price(st.min),max:price(st.max),free:price(CFG.free),arr:ARR,ranges:ranges(X)};
 var it=T.faqs.map(function(f,k){var a=F(f[1]).replace(/\{u:([a-z]+)\}/g,function(m,x){return esc(u(x));});
  return'<details'+(k===2?' id="'+CFG.anchor.price+'"':'')+'><summary data-e="klausimas" data-k="'+(k+1)+'"><i>'+KANJI[k]+'</i>'+f[0]+'</summary><div class="ans">'+tpl(a,v)+'</div></details>';});
 if(it.length>4)it=it.slice(0,4).concat(['<details class="faqm" open><summary data-e="daugiau">'+tpl(T.faq_more,{n:it.length-4})+'</summary>'+it.slice(4).join('')+'</details>']);
 return sec('klausimai','sand plh',hd('faq',T.faq[0],T.faq[1])+'<div class="faq">'+it.join('')+'</div>','');}
function asanoha(){var s=56,h=s*Math.sqrt(3),H=h/2,L=[[[0,0],[s,0]],[[-s/2,H],[3*s/2,H]],[[0,h],[s,h]],[[0,0],[s/2,H]],[[s,0],[s/2,H]],[[s/2,H],[0,h]],[[s/2,H],[s,h]]];
 [[[0,0],[s,0],[s/2,H]],[[0,h],[s,h],[s/2,H]],[[0,0],[s/2,H],[-s/2,H]],[[s,0],[3*s/2,H],[s/2,H]],[[-s/2,H],[s/2,H],[0,h]],[[s/2,H],[3*s/2,H],[s,h]]].forEach(function(t){
  var c=[(t[0][0]+t[1][0]+t[2][0])/3,(t[0][1]+t[1][1]+t[2][1])/3];t.forEach(function(q){L.push([c,q]);});});
 var d=L.map(function(l){return'M'+l[0][0].toFixed(2)+' '+l[0][1].toFixed(2)+'L'+l[1][0].toFixed(2)+' '+l[1][1].toFixed(2);}).join('');
 return'<svg class="asa" aria-hidden="true" focusable="false"><defs><pattern id="mbhp-asa" width="'+s+'" height="'+h.toFixed(4)+'" patternUnits="userSpaceOnUse"><path d="'+d+'" fill="none" stroke="#c69a4f" stroke-opacity=".055" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#mbhp-asa)"/></svg>';}
function bEnd(S,X){var st=stat(X,'trees');
 var ch=['kamb','lauko','prad','jap','zyd','iki'].map(function(k){var c=CFG.cats[k],n=stat(X,k).n;return c&&n?'<a data-e="kategorija" href="'+esc(c.url)+'">'+esc(T.cs[k])+' <b>'+n+'</b></a>':'';}).join('');
 var nl=CFG.nl?'<div class="cnw"'+(T.nl[3]?' style="--nlb:\''+esc(T.nl[3]).replace(/'/g,'')+'\'"':'')+'><span class="ey2">'+T.nl[0]+'</span><h3>'+T.nl[1]+'</h3><p>'+T.nl[2]+'</p><div class="cnwf"><div id="omnisend-embedded-v2-'+CFG.nl+'"></div></div></div>':'';
 return'<section class="cta3'+(nl?'':' solo')+'" data-b="pabaiga">'+asanoha()+'<div class="w"><div class="ctx"><span class="ey2">'+T.end[0]+'</span><h2 class="h2">'+tpl(T.end[1],{n:st.n,trees:plw(st.n,T.trees)})+'</h2>'
  +'<p>'+tpl(F(T.end[2]),{min:price(st.min),free:price(CFG.free)})+'</p><div class="cchips">'+ch+'</div><a class="btn" data-e="mygtukas" href="'+esc(u('visi'))+'">'+T.end[3]+' '+ARR+'</a></div>'+nl+'</div></section>';}
/* ------------------------------------------------------------ visas puslapis */
var ASSETS='';function A(f){return ASSETS+f;}
function state(now,Q,extra){var p=partsOf(now),S={Q:Q||{},y:p.y,m:p.m,today:U(p.y,p.m,p.d),fa:0,fb:0,fc:0,u:0,cart:null,cut:CFG.cut};
 for(var k in extra)S[k]=extra[k];S.dlv=addWork(S.today,S.cut);return S;}
function blocks(S,X){var used={};var out=[['pazadai',bProm(S)],['kategorijos',bCats(S,X)],['sezonas',bSeason(S,X,used)],['parinkiklis',bFinder(S,X)],['proga',bOcc(S,X,used)],
 ['vienetiniai',bUnique(S,X,used)],['naujienos',bNew(S,X,used)],['pasitikejimas',bTrust(S)],['akcijos',bSale(S,X,used)],['patarimai',bBlog(S,X)],['klausimai',bFaq(S,X)],['pabaiga',bEnd(S,X)]];
 return out.filter(function(b){return!!b[1];}).map(function(b){return[b[0],b[1].replace(/^<section /,'<section data-h="'+hash(b[1])+'" ')];});}
function page(S,X){return blocks(S,X).map(function(b){return b[1];}).join('');}
var API={norm:norm,index:index,state:state,page:page,blocks:blocks,price:price,fmtD:fmtD,occasion:occasion,season:season,setAssets:function(a){ASSETS=a;},CFG:CFG};
if(typeof module!=='undefined'&&module.exports){module.exports=API;return;}
/* ============================================================ naršyklė */
var W=G,D=W.document;if(!D||W.__mbhpHome)return;W.__mbhpHome=1;
var H=D.documentElement,cs=D.currentScript,Q={};location.search.replace(/[?&]([^=&]+)=([^&]*)/g,function(m,k,v){try{Q[k]=decodeURIComponent(v.replace(/\+/g,' ')).toLowerCase();}catch(e){Q[k]=v;}});
function ss(k,v){try{if(v===undefined)return W.sessionStorage.getItem(k);if(v===null)W.sessionStorage.removeItem(k);else W.sessionStorage.setItem(k,v);}catch(e){}return null;}
function ls(k,v){try{if(v===undefined)return W.localStorage.getItem(k);if(v===null)W.localStorage.removeItem(k);else W.localStorage.setItem(k,v);}catch(e){}return null;}
if(Q.pradinis==='1'||Q.pradinis==='a2'||Q.pradinis==='b')ss('mbhp-test','1');else if(Q.pradinis==='0')ss('mbhp-test',null);
if(Q.mbdebug==='1')ss('mbhp-dbg','1');else if(Q.mbdebug==='0')ss('mbhp-dbg',null);
var TEST=ss('mbhp-test')==='1'||!!W.MBHP_FORCE,DBG=ss('mbhp-dbg')==='1'||(TEST&&!W.MBHP_FORCE);
var SRC=(cs&&cs.src)||'',BASE=(cs&&cs.getAttribute('data-assets'))||(W.MBHP_FORCE&&W.MBHP_FORCE.assets)||SRC.replace(/[^\/]*$/,'')+'pradinis/';
ASSETS=BASE.slice(-1)==='/'?BASE:BASE+'/';
var CSS_URL=(cs&&cs.getAttribute('data-css'))||(W.MBHP_FORCE&&W.MBHP_FORCE.css)||SRC.replace(/[^\/]*$/,'')+'manobonsai-pradinis-v1.css';
function isHome(){var p=location.pathname.replace(/\/+$/,'');return p===''||p==='/index.html';}
/* ---------- now (peržiūrai: ?data=2027-05-01) */
function now(){var d=new Date();if(Q.data&&/^\d{4}-\d{2}-\d{2}$/.test(Q.data)){var a=Q.data.split('-');d=new Date(Date.UTC(+a[0],+a[1]-1,+a[2],10));}return d;}
/* ---------- GA4 (per svetainės gtag; tik jei lankytojas sutiko – taip pat, kaip visas GA4) */
var LOG=W.__mbhpLog=[];
function gaIds(){var d=W.dataLayer||[],o=[];for(var i=0;i<d.length;i++){var a=d[i];if(a&&a[0]==='config'&&typeof a[1]==='string'&&a[1].indexOf('G-')===0&&o.indexOf(a[1])<0)o.push(a[1]);}return o;}
var GQ={ids:null,q:[],n:0};
function whenGa(){if(GQ.ids)return;var ids=gaIds();if(typeof W.gtag==='function'&&ids.length){GQ.ids=ids;var q=GQ.q;GQ.q=[];q.forEach(function(x){send(x[0],x[1]);});}else if(GQ.n++<120)setTimeout(whenGa,250);}
function heroV(){if(TEST){var h=ss('mbl-hero');return h==='a2'?'A2':h==='b'?'B':null;}var v=ls('mbHeroAB');return v==='A2'||v==='B'?v:null;}
function send(name,p){p.send_to=GQ.ids.length>1?GQ.ids:GQ.ids[0];try{W.gtag('event',name,p);}catch(e){}}
function ev(name,p){p=p||{};var v=heroV();if(v)p.hero_variant=v;p.hp_version='v11';if(DBG)p.debug_mode=true;
 LOG.push([name,JSON.parse(JSON.stringify(p))]);if(LOG.length>200)LOG.shift();if(DBG&&W.console)console.info('[mbhp]',name,p);
 if(GQ.ids)send(name,p);else{GQ.q.push([name,p]);whenGa();}}
var CUR=C==='pl'?'PLN':'EUR';
function itemsOf(el,X){var out=[];if(!X)return out;
 if(el.hasAttribute('data-ids'))return el.getAttribute('data-ids').split(',').map(function(id,i){var p=X.byId[id];return p?{item_id:String(p.id),item_name:p.n,price:p.p,index:i+1,quantity:1}:null;}).filter(Boolean);[].forEach.call(el.querySelectorAll('[data-pid]'),function(a){var p=X.byId[a.getAttribute('data-pid')];if(!p||a.offsetParent===null&&!a.closest('.uqx'))return;
 out.push({item_id:String(p.id),item_name:p.n,price:p.p,index:+a.getAttribute('data-pos')||out.length+1,quantity:1});});return out;}
/* ---------- duomenys iš Ecwid (viešas tik skaitymo raktas) */
var FIELDS='total,items(id,name,price,compareToPrice,url,thumbnailUrl,hdThumbnailUrl,categoryIds,createTimestamp,quantity,unlimited)';
function api(path,q){var url='https://app.ecwid.com/api/v3/'+CFG.store+'/'+path+'?token='+CFG.token+'&'+q;var ctl=W.AbortController?new AbortController():null,to=setTimeout(function(){if(ctl)ctl.abort();},9000);
 return fetch(url,ctl?{signal:ctl.signal}:{}).then(function(r){clearTimeout(to);if(!r.ok)throw new Error('api '+r.status);return r.json();});}
function getData(cb){var KEY='mbhp-data-'+C+'-'+VER,c=null;try{c=JSON.parse(ss(KEY)||'null');}catch(e){}
 if(c&&c.ts&&Date.now()-c.ts<6e5&&!Q.data)return cb(c.d);if(!W.fetch)return cb(null);
 var trees=[],R={},TP={};
 function page(off){return api('products','category='+CAT.trees+'&includeProductsFromSubcategories=true&inStock=true&enabled=true&sortBy=DEFINED_BY_STORE_OWNER&limit=100&offset='+off+'&responseFields='+encodeURIComponent(FIELDS))
  .then(function(j){TP[off]=j.items||[];return j.total||0;});}
 /* pirmi du medelių puslapiai (iki 200) – vienu metu, kiti (jei jų būtų) – po vieną */
 var trP=Promise.all([page(0),page(100)]).then(function(t){var tot=t[0],more=function(off){return off<tot&&off<500?page(off).then(function(){return more(off+100);}):0;};return more(200);})
  .then(function(){for(var o=0;o<500;o+=100)if(TP[o])trees=trees.concat(TP[o]);});
 Promise.all([trP,
  api('products','category='+CAT.komp+'&inStock=true&enabled=true&sortBy=DEFINED_BY_STORE_OWNER&limit=100&responseFields='+encodeURIComponent(FIELDS)).then(function(j){R.sets=j.items||[];}),
  CFG.extra.length?api('products','productId='+CFG.extra.join(',')+'&inStock=true&enabled=true&limit=100&responseFields='+encodeURIComponent(FIELDS)).then(function(j){R.extra=j.items||[];}):0,
  api('categories','parent='+CAT.blog+'&limit=1&responseFields=total').then(function(j){R.blogN=j.total;},function(){})
 ]).then(function(){R.trees=trees;if(!trees.length)throw new Error('no trees');ss(KEY,JSON.stringify({ts:Date.now(),d:R}));cb(R);}).catch(function(e){if(DBG&&W.console)console.warn('[mbhp] duomenys',e);cb(null);});}
/* ---------- akcijų failas (tas pats kaip hero): pristatymo dienos, nemokamo pristatymo riba, siuntimo pertrauka */
function promoFile(cb){if(Q.akcijos==='0'||!W.fetch)return cb();var dn=false,f=function(){if(!dn){dn=true;cb();}};setTimeout(f,2500);
 fetch(Q.akcijos||'https://raw.githubusercontent.com/DarkMoinar/manobonsai-meniu/main/hero-akcijos.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
  var c=j&&j[C];if(c){var pd=parseInt(c.pristatymas_dienomis,10);if(pd>=0&&pd<=30)CFG.cut=pd;var fn=+c.nemokamas_nuo;if(fn>=0&&fn<100000)CFG.free=fn;
   if(c.siuntimo_pertrauka&&c.siuntimo_pertrauka.nuo&&c.siuntimo_pertrauka.iki){var a=c.siuntimo_pertrauka.nuo.split('-'),b=c.siuntimo_pertrauka.iki.split('-');CFG.pause=[[U(+a[0],a[1]-1,+a[2]),U(+b[0],b[1]-1,+b[2])]];HOLC={};}}
  f();}).catch(f);}
/* ---------- krepšelis (tik skaitoma): kiek liko iki nemokamo pristatymo */
function cart(cb){var E=W.Ecwid;if(!(CFG.free>0)||!E||!E.Cart||!E.Cart.get)return cb(null);
 try{E.Cart.get(function(c){if(!c||!c.productsQuantity)return cb(null);var sum=0;(c.items||[]).forEach(function(it){sum+=(+(it.product&&it.product.price)||0)*(+it.quantity||0);});
  if(E.Cart.calculateTotal)E.Cart.calculateTotal(function(o){cb({sum:o&&o.subtotal>0?+o.subtotal:sum});});else cb({sum:sum});});}catch(e){cb(null);}}
/* ---------- piešimas į puslapį */
var ROOT=null,S=null,X=null,LOOK=[];
function ph(){return!!ROOT&&ROOT.getBoundingClientRect().width<=760;}
function hydrate(){if(!ROOT||!ROOT.isConnected||!X)return;var B=blocks(S,X),have={},kids=[].slice.call(ROOT.children);
 kids.forEach(function(el){var b=el.getAttribute('data-b');if(b)have[b]=el;});
 var prev=null;B.forEach(function(b){var name=b[0],h=/data-h="([^"]+)"/.exec(b[1])[1],el=have[name];delete have[name];
  if(el&&el.getAttribute('data-h')===h){prev=el;return;}
  var t=D.createElement('div');t.innerHTML=b[1];var nu=t.firstElementChild;
  if(name==='pabaiga'&&el){var old=el.querySelector('.cnwf'),slot=nu.querySelector('.cnwf');if(old&&slot)slot.parentNode.replaceChild(old,slot);}
  if(el)ROOT.replaceChild(nu,el);else if(prev&&prev.nextSibling)ROOT.insertBefore(nu,prev.nextSibling);else if(prev)ROOT.appendChild(nu);else ROOT.insertBefore(nu,ROOT.firstChild);
  prev=nu;});
 for(var k in have)if(have[k].parentNode===ROOT)ROOT.removeChild(have[k]);
 layout();observe();uqWatch();}
function layout(){if(!ROOT)return;var P=ph();
 var faq=ROOT.querySelector('[data-b="klausimai"]');if(faq&&faq.getAttribute('data-m')!==String(P)){faq.setAttribute('data-m',String(P));var m=faq.querySelector('.faqm'),f=faq.querySelector('.faq>details');
  if(m){if(P)m.removeAttribute('open');else m.setAttribute('open','');}}
 revs(0);openHash();}
function revs(step){var b=ROOT&&ROOT.querySelector('[data-b="pasitikejimas"]');if(!b)return;var qs=b.querySelectorAll('.q'),n=qs.length,per=ph()?1:3,P=Math.max(1,n-per+1);
 S.q=((S.q||0)+step+P)%P;[].forEach.call(qs,function(q,i){q.classList.toggle('qh',i<S.q||i>=S.q+per);});var box=b.querySelector('.qs');if(box)box.setAttribute('data-p',S.q);
 var sp=b.querySelector('.rvwn span'),nav=b.querySelector('.rvwn');if(sp)sp.textContent=per>1?tpl(T.rv_n[0],{a:S.q+1,b:Math.min(n,S.q+per),n:n}):tpl(T.rv_n[1],{a:S.q+1,n:n});
 if(nav)nav.style.display=n>per?'':'none';}
function openHash(){var h=(location.hash||'').slice(1);if(!h||!ROOT)return;
 /* genėjimo schema perkelta į straipsnį: senos nuorodos …/#kaip-geneti (footeris, /verslui) veda tiesiai į tą straipsnio dalį */
 if(h===CFG.anchor.prune&&CFG.url.prune&&isHome()){location.replace(CFG.url.prune+(location.search||'')+'#'+h);return;}
 var el=null;try{el=ROOT.querySelector('#'+h.replace(/[^a-z0-9_-]/gi,''));}catch(e){}
 if(el&&el.tagName==='DETAILS'&&!el.open){el.open=true;var m=el.closest('.faqm');if(m)m.open=true;}}
/* ---------- paspaudimai */
var LAST=null;
function blockOf(el){var b=el.closest('[data-b]');return b&&ROOT.contains(b)?b:null;}
function onClick(e){var t=e.target.closest('a,button,summary');if(!t||!ROOT.contains(t))return;var b=blockOf(t);if(!b)return;
 var name=b.getAttribute('data-b'),st=b.getAttribute('data-s')||'',el=t.getAttribute('data-e')||(t.tagName==='A'?'nuoroda':'mygtukas'),p={block_id:name,block_state:st,element:el};
 if(t.tagName==='A'){p.link_url=t.href;}
 var pid=t.getAttribute('data-pid');if(pid){p.item_id=pid;p.position=+t.getAttribute('data-pos')||0;}
 if(t.hasAttribute('data-f')){var f=t.getAttribute('data-f').split(':'),qi=+f[0],oi=+f[1];if(qi===0)S.fa=oi;else if(qi===1)S.fb=oi;else S.fc=oi;
  [].forEach.call(b.querySelectorAll('[data-f^="'+qi+':"]'),function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on));});
  p.answer=(qi+1)+':'+(oi+1);p.result=fIndex(S)+'-'+S.fc;
  if(X){var r=b.querySelector('.fndr'),fr=r.querySelector('.fres'),prev=fr&&fr.getAttribute('data-r');r.innerHTML=finderRes(S,X);if(p.result!==prev)watchList(r.querySelector('[data-l]'));}}
 if(t.hasAttribute('data-u')&&X){var v=t.getAttribute('data-u'),L=uqList(X);S.u=v==='-1'?S.u-1:v==='+1'?S.u+1:+v;var hot=b.querySelector('.hot'),tr=b.querySelector('.uqtr');
  var tmp=D.createElement('div');tmp.innerHTML=uqHot(S,X,L);var nh=tmp.firstElementChild,ni=nh.querySelector('.hotim img'),tok=b.__uqt=(b.__uqt||0)+1;if(tr)tr.innerHTML=uqThumbs(S,L,X);
  var k=((S.u%L.length)+L.length)%L.length;b.setAttribute('data-s',String(k+1));p.block_state=String(k+1);
  var arrow=v==='-1'||v==='+1',swap=function(){if(b.__uqt!==tok)return;var cur=b.querySelector('.hot');if(cur&&cur.parentNode)cur.parentNode.replaceChild(nh,cur);
   var fb=arrow?b.querySelector('[data-u="'+v+'"]'):b.querySelector('.uqt.on');if(fb)try{fb.focus({preventScroll:true});}catch(x){}uqPre(L);};
  if(ni){ni.loading='eager';}if(ni&&ni.decode&&!(ni.complete&&ni.naturalWidth)){var to=setTimeout(swap,650);ni.decode().then(function(){clearTimeout(to);swap();},function(){clearTimeout(to);swap();});}else swap();}
 if(t.hasAttribute('data-q')){revs(t.getAttribute('data-q')==='-1'?-1:1);p.position=S.q+1;}
 if(t.tagName==='SUMMARY'){var d=t.parentNode;if(name==='klausimai')b.__touched=true;if(d.open)return;p.position=+t.getAttribute('data-k')||0;}
 ev('hp_block_click',p);
 if(pid&&X&&X.byId[pid]){var pr=X.byId[pid],lid='hp_'+name;ev('select_item',{item_list_id:lid,item_list_name:'Pagrindinis: '+name,currency:CUR,items:[{item_id:String(pr.id),item_name:pr.n,price:pr.p,index:p.position||1,item_list_id:lid,item_list_name:'Pagrindinis: '+name,quantity:1}]});}
 if(t.tagName==='A'||pid){LAST={b:name,s:p.block_state,e:el,i:pid||'',t:Date.now(),v:heroV()||''};ls('mbhp-last',JSON.stringify(LAST));if(t.tagName==='A')ss('mbhp-y',Math.round(W.pageYOffset)+'|'+Date.now());}}
/* ---------- DUK: sklandus atidarymas ir uždarymas (aukštis + permatomumas); be animacijos, jei naršyklė jų nepalaiko arba naudotojas nenori judesio */
function faqAnim(e){var s=e.target&&e.target.closest?e.target.closest('summary'):null;if(!s||!ROOT||!ROOT.contains(s))return;var d=s.parentNode;
 if(!d||d.tagName!=='DETAILS'||!d.closest('[data-b="klausimai"]')||!d.animate)return;if(W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 e.preventDefault();if(d.__an){d.__an.cancel();d.__an=null;}var kids=[].filter.call(d.children,function(c){return c!==s;}),open=!d.open||d.classList.contains('is-closing');
 d.classList.remove('is-closing');var h0=d.offsetHeight,h1;
 if(open){d.open=true;h1=d.offsetHeight;}else{d.open=false;h1=d.offsetHeight;d.open=true;d.classList.add('is-closing');}
 d.style.overflow='hidden';var dur=open?340:260,ease='cubic-bezier(.2,.7,.2,1)';
 var an=d.animate([{height:h0+'px'},{height:h1+'px'}],{duration:dur,easing:ease});d.__an=an;
 kids.forEach(function(k){if(k.animate)k.animate(open?[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}]:[{opacity:1},{opacity:0}],{duration:dur,easing:ease});});
 an.onfinish=function(){d.__an=null;d.style.overflow='';if(!open){d.classList.remove('is-closing');d.open=false;}};
 an.oncancel=function(){d.style.overflow='';};setTimeout(function(){if(d.__an===an)try{an.finish();}catch(x){}},dur+150);}
/* ---------- matomumas: blokas ≥ pusės arba ≥ pusės ekrano bent 1 s; prekių juosta – taip pat */
var IO=null,SEEN={},LSEEN={};
function visible(en){var vh=W.innerHeight||D.documentElement.clientHeight;return en.isIntersecting&&(en.intersectionRatio>=.5||en.intersectionRect.height>=vh*.5);}
function observe(){if(!ROOT||!W.IntersectionObserver)return;if(!IO)IO=new IntersectionObserver(function(es){es.forEach(function(en){var el=en.target;
  if(visible(en)){if(!el.__t)el.__t=setTimeout(function(){el.__t=0;fire(el);},1000);}else if(el.__t){clearTimeout(el.__t);el.__t=0;}});},{threshold:[0,.25,.5,.75,1]});
 [].forEach.call(ROOT.querySelectorAll('[data-b],[data-l]'),function(el){if(!el.__o){el.__o=1;IO.observe(el);}});}
function fire(el){if(!ROOT||!ROOT.contains(el))return;if(el.hasAttribute('data-b')){var b=el.getAttribute('data-b');if(SEEN[b])return;SEEN[b]=1;ev('hp_block_view',{block_id:b,block_state:el.getAttribute('data-s')||''});}
 else{var key=el.getAttribute('data-l')+'|'+(el.closest('.fres')?el.closest('.fres').getAttribute('data-r'):'');if(LSEEN[key])return;LSEEN[key]=1;var bl=el.closest('[data-b]').getAttribute('data-b'),items=itemsOf(el,X);
  if(items.length)ev('view_item_list',{item_list_id:'hp_'+bl,item_list_name:'Pagrindinis: '+bl,currency:CUR,items:items});}}
function watchList(el){if(el&&IO&&!el.__o){el.__o=1;IO.observe(el);}}
/* ---------- įjungimas */
var MO=null,started=false;
function css(){if(D.getElementById('mbhp-css'))return;var l=D.createElement('link');l.id='mbhp-css';l.rel='stylesheet';l.href=CSS_URL;(D.head||H).appendChild(l);}
function fonts(){if(D.getElementById('mbhp-fonts')||!CFG.fonts)return;var l=D.createElement('link');l.id='mbhp-fonts';l.rel='stylesheet';l.href=CFG.fonts;(D.head||H).appendChild(l);}
function preview(R){if(!TEST||!isHome()||!R)return null;var host=D.getElementById('tile-'+CFG.heroTile)||(D.getElementById('mb2-hero')&&D.getElementById('mb2-hero').closest('[id^="tile-"]'));
 if(!host||!host.parentNode)return null;var st=D.getElementById('mbhp-test-css');
 if(!st){st=D.createElement('style');st.id='mbhp-test-css';st.textContent=CFG.hide.map(function(c){return'html.mbhp-test .ins-tile--'+c;}).concat(CFG.hideCode.map(function(c){return'html.mbhp-test #tile-custom-code-'+c;})).join(',')+'{display:none!important}';(D.head||H).appendChild(st);}
 H.classList.add('mbhp-test');var el=D.createElement('div');el.id='mbhp-home';el.className='mbhp';el.setAttribute('data-preview','1');host.parentNode.insertBefore(el,host.nextSibling);
 el.innerHTML=page(state(now(),Q,{}),index(R));
 return el;}
/* naujienlaiškis: esama Omnisend forma (įterpiama) rodoma mūsų kortelėje. Jei Omnisend ją jau nupiešė senajame bloke – perkeliama; jei piešia į mūsų vietą – paliekama. */
var NLT=0;function nlAdopt(){if(!CFG.nl||!ROOT)return true;var slot=ROOT.querySelector('.cnwf');if(!slot)return true;var id='omnisend-embedded-v2-'+CFG.nl,all=D.querySelectorAll('[id="'+id+'"]'),mine=null,other=null;
 for(var i=0;i<all.length;i++){if(slot.contains(all[i]))mine=all[i];else if(!ROOT.contains(all[i]))other=all[i];}
 if(mine&&mine.childElementCount)return true;if(other&&other.childElementCount){if(mine)mine.parentNode.removeChild(mine);slot.appendChild(other);return true;}
 if(!mine&&!other){var d=D.createElement('div');d.id=id;slot.appendChild(d);}return false;}
function nlWatch(){if(!CFG.nl||NLT)return;var n=0;NLT=setInterval(function(){if(nlAdopt()||++n>60){clearInterval(NLT);NLT=0;}},700);nlAdopt();}
var PV=0,PVR=null,POP=0,ONCE=0,PVF=0,PVT=0;
W.addEventListener('popstate',function(){POP=Date.now();});try{var NE=W.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(NE&&NE.type==='back_forward')POP=Date.now();}catch(e){}
function mount(){if(!isHome()){off();return false;}var r=D.getElementById('mbhp-home');
 if(!r){if(TEST){if(PVR)r=preview(PVR);else if(!PV&&PVF<2&&Date.now()>=PVT){PV=1;css();fonts();var pd=0,dd=0,R0=null,go=function(){if(!pd||!dd)return;var R=R0;PV=R?2:0;
   if(R){PVR=R;if(!D.getElementById('mbhp-home')){preview(R);mount();}}else{PVF++;PVT=Date.now()+2500;if(PVF<2)setTimeout(mount,2600);else H.classList.add('mbhp-fb');}};
  promoFile(function(){pd=1;go();});getData(function(R){R0=R;dd=1;go();});}}if(!r)return false;}
 H.classList.add('mbhp-on');if(r===ROOT&&r.__mbhp)return true;ROOT=r;r.__mbhp=1;css();fonts();SEEN={};LSEEN={};
 S=state(now(),Q,{q:0});X=null;
 r.addEventListener('click',onClick,true);r.addEventListener('click',faqAnim,false);
 r.addEventListener('toggle',function(e){var d=e.target;if(d&&d.tagName==='DETAILS'&&d.closest('[data-b="klausimai"]'))d.closest('[data-b]').__touched=true;},true);
 if(W.ResizeObserver){var ro=new ResizeObserver(function(){if(r.__w!==ph()){r.__w=ph();layout();}});ro.observe(r);}else W.addEventListener('resize',layout);
 if(!ONCE){ONCE=1;W.addEventListener('hashchange',openHash);}
 layout();observe();nlWatch();restoreY();
 promoFile(function(){S=state(now(),Q,{q:S.q,fa:S.fa,fb:S.fb,fc:S.fc,u:S.u,cart:S.cart});hydrate();
  getData(function(R){if(R){X=index(R);hydrate();}
   if(!X)return;cart(function(c){if(c){S.cart=c;hydrate();}});
   var E=W.Ecwid;if(!W.__mbhpCartHook&&E&&E.OnCartChanged&&E.OnCartChanged.add)try{E.OnCartChanged.add(function(){if(ROOT&&ROOT.isConnected)cart(function(c){S.cart=c;hydrate();});});W.__mbhpCartHook=1;}catch(x){}});});
 return true;}
function off(){H.classList.remove('mbhp-on');H.classList.remove('mbhp-test');}
/* grįžus mygtuku „atgal“ į pagrindinį – ten pat, kur buvo paspausta (Ecwid puslapį perpiešia, todėl naršyklės atkurta vieta būtų netiksli) */
function restoreY(){var v=ss('mbhp-y');if(!v)return;ss('mbhp-y',null);var a=v.split('|'),y=+a[0],t=+a[1];
 if(!(y>0)||Date.now()-t>18e5||!POP||Date.now()-POP>8000)return;
 var stop=false,first=0,n=0,quit=function(){stop=true;};['wheel','touchstart','keydown','mousedown'].forEach(function(e){W.addEventListener(e,quit,{passive:true,once:true});});
 (function go(){if(stop||!ROOT||!ROOT.isConnected)return;var max=D.documentElement.scrollHeight-W.innerHeight;
  if(max>=y-2){if(Math.abs(W.pageYOffset-y)>2)W.scrollTo(0,y);if(!first)first=Date.now();}
  if((!first||Date.now()-first<2500)&&++n<60)setTimeout(go,100);})();}
W.mbhpMount=mount;
MO=new MutationObserver(function(){if(MO.p)return;MO.p=1;(W.requestAnimationFrame||setTimeout)(function(){MO.p=0;if(ROOT&&!ROOT.isConnected){ROOT=null;off();}if(isHome()&&!ROOT)mount();else if(!isHome())off();});});
function start(){if(started)return;started=true;mount();MO.observe(H,{childList:true,subtree:true});}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
}(typeof window!=='undefined'?window:this);
