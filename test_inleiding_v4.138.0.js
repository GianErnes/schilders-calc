const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
function fn(name){const i=src.indexOf('\nfunction '+name+'(');if(i<0)throw new Error('ontbreekt: '+name);let j=src.indexOf('{',i),d=0,k=j;for(;k<src.length;k++){if(src[k]=='{')d++;else if(src[k]=='}'){d--;if(!d)break;}}return src.slice(i,k+1);}
function cst(name){const m=src.match(new RegExp('\\nconst '+name+' = [^\\n]*'));if(!m)throw new Error('ontbreekt: '+name);return m[0].replace('const ','var ');}
let code='var data={offerteTeksten:[]}; var SAM="Voorgevel: Kozijnen\\nWij schuren het houtwerk."; function _wkcTekst(){return SAM;} function _offVulVelden(t){return String(t==null?"":t).replace("{klant}","Jansen");}\n';
const heeft=src.indexOf('\nfunction _wkcMetInleiding(')>=0;
['OFF_VARIANT_CALC'].concat(heeft?['WKC_INLEIDING_NAAM','WKC_INLEIDING_VAST']:[]).forEach(n=>code+=cst(n)+'\n');
['_wkcIsBlok','_wkcSchoon','_offBlokTekst','_wkcTekstenVan'].concat(heeft?['_wkcInleiding','_wkcBlokSchoon','_wkcIsInleidingBlok','_wkcMetInleiding']:[]).forEach(n=>code+=fn(n)+'\n');
if(!heeft) code+='function _wkcMetInleiding(c,b){return b;} function _wkcIsInleidingBlok(){return false;} function _wkcInleiding(){return "";}\n';
eval(code);
let ok=0,fout=0;function t(n,c){if(c)ok++;else{fout++;console.log('FOUT:',n);}}
const VAST='Hieronder leest u per onderdeel welke werkzaamheden in onze prijs zijn opgenomen.';
const CALC={variantId:OFF_VARIANT_CALC};
const lees=(code,bl)=>_wkcMetInleiding(code,bl).map(b=>_offVulVelden(_offBlokTekst(b))).filter(s=>s.trim());
// zonder bibliotheektekst: vaste zin
let r=lees('werkzaamheden',[CALC]);
t('1 vaste zin boven blok', r.length===2&&r[0]===VAST&&r[1]===SAM);
// bibliotheektekst volgt
data.offerteTeksten=[{id:'a1',sectie:'werkzaamheden',naam:'Inleiding bij Uit de calculatie',inhoud:'Dit zit in onze prijs voor {klant}:'},{id:'b2',sectie:'werkzaamheden',naam:'Buitenschilderwerk',inhoud:'Wij schilderen buiten.'},{id:'c3',sectie:'planning',naam:'Inleiding bij Uit de calculatie',inhoud:'FOUT'}];
r=lees('werkzaamheden',[CALC]);
t('2 bibliotheekzin, velden gevuld', r.length===2&&r[0]==='Dit zit in onze prijs voor Jansen:');
// naam met andere hoofdletters/spaties
data.offerteTeksten[0].naam='  inleiding bij  uit de Calculatie ';
t('3 naam ongevoelig voor hoofdletters en spaties', lees('werkzaamheden',[CALC])[0]==='Dit zit in onze prijs voor Jansen:');
data.offerteTeksten[0].naam='Inleiding bij Uit de calculatie';
// lege bibliotheektekst = uit
data.offerteTeksten[0].inhoud='  ';
r=lees('werkzaamheden',[CALC]); t('4 lege tekst: geen zin', r.length===1&&r[0]===SAM);
data.offerteTeksten[0].inhoud=null; t('4b null: geen zin', lees('werkzaamheden',[CALC]).length===1);
data.offerteTeksten[0].inhoud=VAST;
// hernoemd: terugval op vaste zin
data.offerteTeksten[0].naam='Intro'; data.offerteTeksten[0].inhoud='Andere zin.';
t('5 hernoemd: vaste zin', lees('werkzaamheden',[CALC])[0]===VAST);
data.offerteTeksten[0].naam='Inleiding bij Uit de calculatie'; data.offerteTeksten[0].inhoud=VAST;
// al aanwezig als bibliotheekblok erboven: niet dubbel
r=lees('werkzaamheden',[{variantId:'a1'},CALC]); t('6 bibliotheekblok erboven: niet dubbel', r.length===2&&r.filter(x=>x===VAST).length===1);
// getypt met extra spaties / in langere tekst
r=lees('werkzaamheden',[{variantId:null,tekst:'Geachte klant.\nHieronder leest u  per onderdeel welke werkzaamheden in onze prijs zijn opgenomen. '},CALC]); t('7 getypt in eigen tekst: niet dubbel', r.length===2);
// in de met de hand aangepaste calc-tekst zelf
r=lees('werkzaamheden',[{variantId:OFF_VARIANT_CALC,tekst:VAST+'\n\nVoorgevel\nWij schuren.',basis:SAM}]); t('8 staat in aangepaste tekst: niet dubbel', r.length===1);
// aangepaste calc-tekst zonder zin: wel
r=lees('werkzaamheden',[{variantId:OFF_VARIANT_CALC,tekst:'Voorgevel\nWij schuren.',basis:SAM}]); t('9 aangepaste tekst zonder zin: zin erboven', r.length===2&&r[0]===VAST);
// ander blok erboven en eronder: zin direct boven calc
r=lees('werkzaamheden',[{variantId:'b2'},CALC,{variantId:null,tekst:'Slot.'}]); t('10 plaats direct boven het blok', r.join('|')===['Wij schilderen buiten.',VAST,SAM,'Slot.'].join('|'));
// geen calc-blok
r=lees('werkzaamheden',[{variantId:'b2'}]); t('11 geen blok uit calculatie: niets', r.length===1);
// calc levert niets
const S0=SAM; SAM=''; r=lees('werkzaamheden',[CALC]); t('12 blok zonder tekst: geen zin', r.length===0); SAM=S0;
// andere sectie
r=lees('planning',[CALC]); t('13 andere sectie: niets', r.length===1);
// opslag niet gemuteerd
const bl=[CALC]; _wkcMetInleiding('werkzaamheden',bl); t('14 opgeslagen blokken ongewijzigd', bl.length===1&&bl[0]===CALC);
// virtueel blok is geen calc-blok: documentbouwer maakt er gewone alinea van
const mb=_wkcMetInleiding('werkzaamheden',[CALC]); const wk=_wkcTekstenVan({code:'werkzaamheden'},mb);
t('15 zin is gewone alinea, blok houdt vette kopjes', heeft? (wk.length===1&&wk[0]===SAM&&wk.indexOf(VAST)<0&&!_wkcIsBlok(mb[0])) : false);
// fouten: lijst ongewijzigd terug
t('16 geen lijst: ongewijzigd', _wkcMetInleiding('werkzaamheden',null)===null);
const kapot=[CALC,null]; let g; try{g=_wkcMetInleiding('werkzaamheden',kapot);}catch(e){g='gooi';} t('17 kapot blok: geen crash', Array.isArray(g));
// inleidingblok herkennen (voor de melding "andere teksten")
t('18 inleidingblok herkend', _wkcIsInleidingBlok({variantId:'a1'})&&_wkcIsInleidingBlok({variantId:null,tekst:' '+VAST+' '})&&!_wkcIsInleidingBlok({variantId:'b2'})&&!_wkcIsInleidingBlok(CALC)&&!_wkcIsInleidingBlok(null));
// aanroepplekken in het bestand
t('19 vijf aanroepen', (src.match(/_wkcMetInleiding\(/g)||[]).length===6);
t('20 melding andere telt inleiding niet', src.indexOf('!_wkcIsBlok(b) && !_wkcIsInleidingBlok(b) &&')>=0);
console.log(process.argv[2], 'goed',ok,'fout',fout);
