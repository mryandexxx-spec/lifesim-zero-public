var Y0={fridge:["Холодильник",420,.94,.87],counter:["Разделочный стол",90,1,.85],sink:["Мойка",130,1,.85],stove:["Плита",310,.96,.85],microwave:["СВЧ на тумбе",230,1,.85],table:["Обеденный стол",170,1.65,1.02],chair:["Стул",45,.55,.55],bed:["Кровать",390,1.9,2.4],wardrobe:["Гардероб",220,1.55,.62],sofa:["Диван",350,2.32,1],armchair:["Кресло",155,.97,1],desk:["Письменный стол",120,1.45,.75],computer:["Компьютер со столом",570,1.45,.75],tv:["Телевизор",480,1.54,.48],shower:["Душ",290,1.03,1.03],toilet:["Унитаз",140,.63,.79],bath:["Ванна",460,1.8,.85],basin:["Умывальник",110,.85,.61],shelf:["Книги",150,1.26,.45],game:["Приставка",430,1.38,.55],piano:["Пианино",860,1.46,.75],guitar:["Гитара",180,.56,.45],easel:["Мольберт",135,.8,.68],gym:["Беговая дорожка",530,.93,1.6],rug:["Ковёр",100,2.7,1.9],plant:["Монстера",45,.46,.46],lamp:["Торшер",85,.42,.42],art:["Картина",95,1.15,.12],pool:["Бассейн",1850,3.8,2.7],tree:["Апельсин",85,1.1,1.1],bench:["Скамья",145,1.85,.61],flower:["Цветник",35,1.1,.52],stairs:["Лестница",620,1.05,2.4],light:["Настольная лампа",55,.55,.55],bin:["Корзина",30,.46,.46],mirror:["Зеркало",90,.64,.19],coffee:["Журнальный столик",105,1.16,.65]},Ht=Object.fromEntries(Object.entries(Y0).map(([n,[e,t,i,s]])=>[n,{name:e,price:t,w:i,d:s,quality:1}]));function Z0(n){let e=Ht[n.kind];return Math.abs(Math.sin(n.yaw))>.5?{w:e.d,d:e.w}:{w:e.w,d:e.d}}var ii=n=>({...Z0(n),x:n.x,z:n.z});function Ff(n,e=0){return[...n.walls.filter(t=>t.floor===e&&t.kind!=="door"),...n.items.filter(t=>t.floor===e&&!["art","rug"].includes(t.kind)||t.floor===e-1&&t.kind==="stairs").map(ii)]}function dr(){let n=[],e=[],t=(s,r,o,a=0,l=1)=>n.push({id:"i"+n.length,x:r,z:o,yaw:a*Math.PI/2,kind:s,floor:0,quality:l}),i=(s,r,o,a,l=[],c=[],u="#a0ccc0")=>{for(let d=0;d<o;d++)e.push({id:"w"+e.length,x:s+(a?0:d+.5),z:r+(a?d+.5:0),w:a?.14:1,d:a?1:.14,floor:0,kind:l.includes(d)?"door":c.includes(d)?"window":"wall",color:u})};return i(-5,-4,10,!1,[],[1,2,6,7],"#f4dfb9"),i(-5,4,10,!1,[6],[1,4,8]),i(-5,-4,8,!0,[],[2,3,6]),i(5,-4,8,!0,[],[1,4,5]),i(-5,0,4,!1,[],[],"#87b6c3"),i(-1,-4,4,!0,[3],[],"#ebb091"),i(-2,0,4,!0,[0],[],"#87b6c3"),t("bed",-3.02,-2.61,0,2),t("light",-4.34,-3.49),t("light",-1.68,-3.49),t("rug",-3,-1.62),t("plant",-4.6,-.46),t("fridge",-.34,-3.46),t("counter",.69,-3.46),t("sink",1.72,-3.46),t("counter",2.75,-3.46),t("stove",3.76,-3.46),t("bin",-2.37,3.54),t("table",2.15,-1.38),t("chair",.99,-1.38,1),t("chair",3.31,-1.38,-1),t("shower",-4.33,.68),t("basin",-3.12,.42),t("toilet",-4.42,2.16,1),t("bath",-3.8,3.41,2),t("sofa",-1.33,2,1,2),t("lamp",-1.48,3.55),t("rug",.16,2.18,1),t("coffee",.25,2.65,1),t("tv",2.49,2.05,-1),t("shelf",4.65,.21,-1),t("computer",4.5,2,-1),t("plant",4.48,3.55),t("wardrobe",4.56,-1.84,-1),{items:n,walls:e,floors:1,tiles:[]}}var pr="Солнечные холмы",po="Ратушная площадь",Is="Сады олив",mr="Жемчужный берег",j0=[["Вилла «Лаванда»","mansion",pr,-50,-50,13,9,7],["Дом «Глициния»","house",pr,-25,-50,10,8,6],["Обсерватория","lab",pr,0,-50,11,9,10],["Школа «Горизонт»","school",pr,25,-50,14,9,7],["Стадион «Старт»","stadium",pr,50,-50,15,12,2],["Усадьба «Кипарисы»","mansion",pr,-50,-25,14,9,8],["Парк фонтанов","park",Is,-25,-25,12,9,2],["Библиотека","library",po,0,-25,11,8,6],["Больница «Свет»","hospital",po,25,-25,14,9,10],["Бассейн «Волна»","pool",Is,50,-25,14,9,1],["Дом «Красные маки»","house",Is,-50,0,9,7,5],["Кофейня «Корица»","cafe",Is,-25,0,9,7,5],["Лавка у сада","shop",Is,25,0,10,7,5],["Спортклуб «Пульс»","gym",Is,50,0,11,8,6],["Сад скульптур","gallery",mr,-50,25,11,8,6],["Деловой центр","office",po,-25,25,12,9,13],["Ратуша","cityhall",po,0,25,12,9,10],["Участок полиции","police",po,25,25,10,7,6],["Дом «Мимоза»","house",Is,50,25,10,7,6],["Дом «Морская соль»","house",mr,-50,50,9,7,5],["Ресторан «Маяк»","restaurant",mr,-25,50,10,7,5],["Пляж «Жемчужина»","beach",mr,0,50,15,10,1],["Кинотеатр «Луч»","cinema",mr,25,50,12,8,7],["Клуб «Сирена»","club",mr,50,50,10,8,5]],J0=new Set(["park","beach","stadium"]),mt=j0.map(([n,e,t,i,s,r,o,a])=>{let l=s-1;return{id:e+"_"+i+"_"+s,name:n,kind:e,district:t,cx:i,cz:l,w:r,d:o,h:a,x:i,z:l+o/2+1.25,open:J0.has(e)}}),Yn=mt.filter(n=>!n.open).map(({cx:n,cz:e,w:t,d:i})=>({x:n,z:e,w:t,d:i}));Yn.push({x:-25,z:-26,w:4,d:4});var gr=[[-7.5,3.1,1.05,1],[-7.6,-2.62,1.2,0],[-5.7,-6.38,1.04,2],[-1.88,-6.65,1.12,3],[2.5,-6.67,1.18,1],[6.76,-5.7,1.13,0],[7.67,-2.11,.88,2]],Sa=[{x:-9,z:0,w:.17,d:16},{x:9,z:0,w:.17,d:16},{x:0,z:-8,w:18,d:.17},{x:-4.38,z:8,w:9.24,d:.17},{x:5.88,z:8,w:6.24,d:.17},{x:3.55,z:8.49,w:.54,d:.49},...gr.map(([n,e])=>({x:n,z:e,w:.55,d:.55}))];Yn.push(...Sa);var wa=[-37.5,-12.5,12.5,37.5],xr=[];for(let n of wa)for(let e=-50;e<=50;e+=25)xr.push({x:n-3,z:e-6,w:.32,d:.32},{x:e+6,z:n-3,w:.32,d:.32});Yn.push(...xr);for(let n of mt){let{kind:e,cx:t,cz:i}=n;n.trees=e==="beach"?[[-7,-4],[7,-2]]:[[-7.77,-6.4],[7.75,-6.5],[-7.68,5.7],[7.68,5.7]],["house","mansion","park"].includes(e)&&n.trees.push([3.9,-6.4],[-3.8,-6.4]),n.benches=[],["park","beach","hospital","gallery","school","library","gym","cinema"].includes(e)&&(n.benches=[[-4,7],[4,7]]);for(let[s,r]of n.trees)Yn.push({x:t+s,z:i+r,w:.45,d:.45});for(let[s,r]of n.benches)Yn.push({x:t+s,z:i+r,w:2,d:.55});if(["cafe","restaurant","club"].includes(e))for(let s of[-3.35,3.35])Yn.push({x:t+s,z:i+6,w:2.55,d:1.55});e==="mansion"&&Yn.push({x:t-4.1,z:i+7.26,w:4.76,d:2.11}),e==="shop"&&Yn.push({x:t-3.1,z:i+4.22,w:2.72,d:1.05})}var $0={park:[["picnic",-3.89,-3.161,2.127,1.88],["pergola",3.82,-3.845,3.8,2.86]],gallery:[["sculpture",-6.47,3.106,1.85,1.85],["sculpture",6.47,3.106,1.85,1.85]],school:[["rack",-4.1,5.325,2.383,.83]],hospital:[["ambulance",4.31,5.407,3.45,1.71]],police:[["patrol",-3.849,5.104,3.23,1.67]],office:[["sculpture",4.351,6.551,1.85,1.85],["rack",-4.1,6.168,2.383,.83]],library:[["rack",-6.54,1.95,2.383,.83]],stadium:[["tower",-6.8,-6.125,.39,.39],["tower",6.8,-6.125,.39,.39]],beach:Array.from({length:5},(n,e)=>["umbrella",(e-2)*2.759,e%2===0?1.91:-.731,1.85,2.34]),pool:[["loungers",0,-6.31,10.05,2.429]],house:[["post",1.73,6.383,.384,.484]],mansion:[["urn",-1.771,5.51,.722,.714],["urn",1.771,5.51,.722,.714]],cinema:[["tickets",-4.5,4.918,1.48,1.29]],restaurant:[["board",1.755,4.952,.811,.688]],cafe:[["board",-1.734,4.662,.811,.688]],shop:[["board",1.43,4.789,.811,.688]]};for(let n of mt){if(n.details=$0[n.kind]||[],n.kind==="house"||n.kind==="mansion")for(let e of[-1,1])Yn.push({x:n.cx+e*4.838,z:n.cz+8.76,w:6.62,d:.72});for(let[,e,t,i,s]of n.details)Yn.push({x:n.cx+e,z:n.cz+t,w:i,d:s})}var Ta={food:"Сытость",sleep:"Энергия",hygiene:"Гигиена",toilet:"Туалет",social:"Общение",fun:"Досуг",comfort:"Уют"},Lt={cooking:"Кулинария",logic:"Логика",code:"Программирование",charm:"Обаяние",art:"Творчество",fitness:"Спорт",garden:"Садоводство",repair:"Ремонт",music:"Музыка"},ss={friendly:"Душа компании",shy:"Тихоня",ambitious:"Амбициозность",lazy:"Ленивец",active:"Непоседа",artist:"Мечтатель",tidy:"Чистюля",romantic:"Романтик",kind:"Добряк",jealous:"Ревнивец"},Pn={career:"Достичь вершины карьеры",family:"Создать счастливую семью",mentor:"Вырастить отличника",wealth:"Накопить 50 000",master:"Освоить все навыки",star:"Прославиться",dynasty:"Встретить внуков"},st=(n,e=100)=>Math.min(e,Math.max(0,n)),ot=n=>n[Math.floor(Math.random()*n.length)],wt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Dt=(n,e)=>n.people.find(t=>t.id===e),Fe=(n,e)=>n.traits.includes(e),Ps=n=>Math.floor(n.minutes/60)%24,Ft=n=>Math.floor(n.minutes/1440);function qe(n,e,t=!1){let i=Math.floor(n.minutes);n.log[0]?.text!==e&&(n.log.unshift({at:i,text:e}),n.log.length>120&&n.log.pop()),t||(n.notice={at:i,text:e,n:(n.notice?.n||0)+1})}function Sn(n){let{food:e,sleep:t,hygiene:i,toilet:s,social:r,fun:o,comfort:a}=n.needs,l=(e+t+i+s+r+o+a)/7,c=Math.min(e,t,i,s,r,o,a);return Math.round(st(l*.8+c*.2+n.bonus))}function Zt(n,e,t){n.needs[e]=st(n.needs[e]+t)}function Tt(n,e,t,i=5,s){e.bonus=Math.max(-32,Math.min(32,e.bonus+i)),e.memories.unshift({at:Math.floor(n.minutes),text:t,change:i,other:s?.id}),e.memories.length>25&&e.memories.pop()}function di(n,e={}){let t={id:"p"+ ++n.serial,name:"Мира",gender:"f",age:25,family:!0,look:{},x:0,z:0,floor:0,yaw:.4,pose:"idle",queue:[],needs:{food:56,sleep:85,hygiene:78,toilet:77,social:65,fun:72,comfort:90},bonus:0,traits:["friendly","artist"],goal:"family",interest:"art",skills:Object.fromEntries(Object.keys(Lt).map(i=>[i,0])),memories:[],relations:{},parents:[],partner:null,generation:1,job:null,education:0,fame:0,pension:0,birthday:Ft(n),autoAt:n.minutes+35,spouse:null,babyAt:null,coParent:null,using:null,inside:null,elevation:null,...e};return xo(t,0),n.people.push(t),t}var fu={skin:1,face:0,eyes:0,nose:0,hair:1,hairColor:0,beard:0,body:0,top:0,bottom:0,shoes:0,accessory:1},Of={skin:2,face:2,eyes:2,nose:1,hair:5,hairColor:1,beard:1,body:1,top:1,bottom:1,shoes:1,accessory:0};function pi(n="f"){let e=[7,4,5,4,8,8,n==="m"?4:1,4,10,8,6,6];return Object.fromEntries(Object.keys(fu).map((t,i)=>[t,Math.floor(Math.random()*e[i])]))}function Ln(n,e){return n.relations[e.id]??={friendship:0,romance:0,trust:0,attachment:0,jealousy:0}}function mo(n){let e=Sn(n);return e>=85?"Восторг":e>=69?"Радость":e>=50?"Спокойствие":e>=32?"Тревога":"Уныние"}function go(n){return n.age<3?"Малыш":n.age<13?"Ребёнок":n.age<18?"Подросток":n.age<65?"Взрослый":"Пожилой"}var rs={f:["Мира","Ника","Яна","Ася","Ия","Соня","Лина","Майя","Таисия","Лада","Вера","Валя"],m:["Лев","Ваня","Даня","Артём","Фёдор","Матвей","Пётр","Илья","Роман","Юра","Максим","Саша"]};function xo(n,e){let{top:t,bottom:i,shoes:s,accessory:r}=n.look;n.outfits??=[{top:t,bottom:i,shoes:s,accessory:r},{top:5,bottom:3,shoes:2,accessory:0},{top:10,bottom:8,shoes:6,accessory:0}],n.outfits[e]={top:t,bottom:i,shoes:s,accessory:r},n.outfit=e}function _r(n,e){n.outfits?.[e]&&(n.look={...n.look,...n.outfits[e]},n.outfit=e)}var xu=new WeakMap;function xi(n){xu.delete(n);for(let e of n.people){e.floor>=n.floors&&(e.floor=n.floors-1);let t=e.queue[0];t&&t.remaining===void 0&&(t.stairs?.start&&(Object.assign(e,t.stairs.start),e.elevation=null),delete t.path,delete t.stairs),!e.using&&!e.inside&&Ca(n,e.floor)[_o(e.x,e.z)]&&Object.assign(e,jt(n,e,e.floor,4))}}var $e=512,gi=n=>st(Math.floor(4*n+256),$e-1),_o=(n,e)=>gi(n)+$e*gi(e),Hf=n=>({x:(n%$e-256)*.25+.125,z:((n>>9)-256)*.25+.125});function Ca(n,e){let t=xu.get(n);if(t||(t=[],xu.set(n,t)),t[e])return t[e];let i=new Uint8Array($e*$e);i.fill(1);let s=e?5:62;for(let a=gi(e?-4:-62);a<gi(e?4:57);a++)i.fill(0,gi(-s)+a*$e,gi(s)+a*$e);let r=a=>st(Math.floor(4*(a-.17)+255.5)+1,$e),o=a=>st(Math.ceil(4*(a+.17)+255.5),$e);for(let{x:a,z:l,w:c,d:u}of[...e?[]:Yn,...Ff(n,e)]){let d=r(a-c/2),h=o(a+c/2),f=o(l+u/2);for(let x=r(l-u/2);x<f;x++)i.fill(1,x*$e+d,x*$e+h)}return t[e]=i}function jt(n,e,t=0,i=2){let s=Ca(n,t),r,o=i;for(let a=gi(e.x-i);a<=gi(e.x+i);a++)for(let l=gi(e.z-i);l<=gi(e.z+i);l++){let c=a+l*$e;if(s[c])continue;let u=Hf(c),d=wt(u,e);d<o&&(r=u,o=d)}return r}function K0(n,e){let t=n.length;for(;t>0;){let i=t-1>>1;if(n[i].f<=e.f)break;n[t]=n[i],t=i}n[t]=e}function Q0(n){let e=n[0],t=n.pop();if(n.length){let i=0;for(;2*i+1<n.length;){let s=2*i+1;if(s+1<n.length&&n[s+1].f<n[s].f&&s++,n[s].f>=t.f)break;n[i]=n[s],i=s}n[i]=t}return e.n}var du=new Uint32Array($e*$e),pu=new Uint32Array($e*$e),Ea=new Float32Array($e*$e),Aa=new Int32Array($e*$e),e1=0,t1=[-1,1,-$e,$e,-$e-1,-$e+1,$e-1,$e+1],yr=n=>Math.abs(n.x)<9&&Math.abs(n.z)<8,kf={x:1.5,z:8.5};function n1(n,e,t,i,s){let r=t>0?$e:-$e;for(let o=0;o<i;o++,e+=t)if(n[e+t]||s&&(n[e+r]||n[e+t-r]))return!1;return!0}function Ls(n,e,t,i=1){let s=jt(n,t,e.floor,i);if(!s)return null;let r=Ca(n,e.floor),o=_o(e.x,e.z),a=_o(s.x,s.z);if(e.floor===0&&yr(e)!==yr(s)){let l=_o(kf.x,kf.z),c=gu(r,o,l,!yr(e)),u=gu(r,l,a,!yr(s));return c&&u?[...c,...u]:null}return gu(r,o,a,!e.floor&&!yr(e)&&!yr(s))}var Bf=new WeakMap,mi=80,_u=mi*mi,zf=n=>((n>>9)-216)*mi+n%$e-216,mu=new Int16Array(_u);function i1(n,e,t){if(n[e]||n[t])return!0;let i=Bf.get(n);if(!i){i=new Int16Array(_u);for(let o=0;o<mi;o++)for(let a=0;a<mi;a++)(a===0||o===0||a===mi-1||o===mi-1||n[(o+216)*$e+a+216])&&(i[o*mi+a]=-1);let s=[-1,1,-mi,mi],r=0;for(let o=0;o<_u;o++){if(i[o])continue;i[o]=++r;let a=1;mu[0]=o;for(let l=0;l<a;l++)for(let c of s){let u=mu[l]+c;i[u]||(i[u]=r,mu[a++]=u)}}Bf.set(n,i)}return i[zf(e)]===i[zf(t)]}function gu(n,e,t,i){if(!i&&!i1(n,e,t))return null;let s=Vf(n,e,t,i);return s||!i?s:Vf(n,e,t,!1)}function Vf(n,e,t,i){let s=[{n:e,f:0}],r=++e1;pu[e]=r,Ea[e]=0;let o=0;for(;s.length&&++o<2e4;){let a=Q0(s);if(a===t){let c=[],u=0;for(let d=a;d!==e;d=Aa[d])d-Aa[d]!==u&&c.push(Hf(d)),u=d-Aa[d];return c.reverse()}if(du[a]===r)continue;du[a]=r;let l=i&&(Math.abs(a%$e-t%$e)>10||Math.abs((a>>9)-(t>>9))>10)?4:1;for(let c of t1){let u=a+c*l;if(n[u]||du[u]===r)continue;let d=Math.abs(c)!==$e&&Math.abs(c)!==1;if(!n1(n,a,c,l,d))continue;let h=Ea[a]+(d?14:10)*l;if(pu[u]===r&&Ea[u]<=h)continue;Ea[u]=h,pu[u]=r,Aa[u]=a;let f=Math.abs(u%$e-t%$e),x=Math.abs((u>>9)-(t>>9));K0(s,{n:u,f:h+12*Math.max(f,x)+5*Math.min(f,x)})}}return null}function Ra(n,e,t){for(let i of n.walls){if(i.floor!==(e.floor||0)||i.kind==="door")continue;let s=i.w<i.d,r=s?(i.x-e.x)/(t.x-e.x):(i.z-e.z)/(t.z-e.z);if(!(r>0&&r<1))continue;let o=s?e.z+r*(t.z-e.z)-i.z:e.x+r*(t.x-e.x)-i.x;if(Math.abs(o)<(s?i.d:i.w)/2+.05)return!1}return!0}function Gf(n,e,t){let i=t.path[0];if(!i||i.detour)return;let s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<1.46)return;let a=s/o,l=r/o,c=Math.min(1.48,o-.6),u;for(let g of n.people){if(g===e||g.floor!==e.floor||g.inside||g.using||g.id===t.target.id)continue;let p=g.x-e.x,_=g.z-e.z;if(Math.abs(p)>1.65||Math.abs(_)>1.65)continue;let b=p*a+_*l,y=_*a-p*l;b>.39&&b<c&&Math.abs(y)<.43&&(c=b,u=y)}if(u===void 0)return;let d=Ca(n,e.floor);function h(g,p){let _=Math.ceil(wt(g,p)*12);for(let b=1;b<=_;b++)if(d[_o(g.x+(p.x-g.x)*b/_,g.z+(p.z-g.z)*b/_)])return!1;return!0}let f=(g,p)=>({x:e.x+a*g-l*p,z:e.z+l*g+a*p,detour:!0}),x=f(Math.min(o,c+1.12),0),m=u>.14?-1:1;for(let g of[m,-m]){let p=u+g*.63,_=f(c*.54,p),b=f(c+.36,p);if(!(!h(e,_)||!h(_,b)||!h(b,x))&&!n.people.some(y=>y!==e&&!y.inside&&y.floor===e.floor&&(wt(_,y)<.42||wt(b,y)<.42))){t.path.unshift(_,b,x);return}}}var yi=(n,e)=>n.items.find(t=>t.id===e);function _i(n,e=0,t=0){return{x:n.x+Math.sin(n.yaw)*e+Math.cos(n.yaw)*t,z:n.z+Math.cos(n.yaw)*e-Math.sin(n.yaw)*t,floor:n.floor}}function s1(n){return n.kind==="chair"||n.kind==="rug"?n:_i(n,Ht[n.kind].d/2+.38)}function Ee(n,e,t,i={},s=null,r={}){return{label:n,pose:e,duration:t,gain:i,skill:s,...r}}var Wf=["fridge","microwave","stove","computer","game","tv","gym","shower","sink","toilet","bath","basin"],Ds=[Ee("Приготовить обед","fridge",3,{},null,{recipe:"meal"}),Ee("Перекусить","fridge",2,{},null,{recipe:"snack"}),Ee("Заказать продукты · 45 ₽","idle",5,{},null,{order:6,cost:45})],r1=Ee("Отдохнуть","sit",35,{comfort:65,sleep:15,fun:18}),Xf=Ee("Почитать книгу","read",45,{fun:45,comfort:30},"logic"),Ia=[r1,Xf],o1=Ee("Потанцевать","dance",30,{fun:55,hygiene:-10},"fitness"),a1={fridge:Ds,counter:Ds,stove:Ds,microwave:Ds,table:Ds,bed:[Ee("Спать","sleep",360,{sleep:108,comfort:65}),Ee("Вздремнуть","sleep",90,{sleep:32,comfort:35})],chair:Ia,armchair:Ia,sofa:Ia,bench:Ia,shower:[Ee("Принять душ","shower",20,{hygiene:100,comfort:15})],toilet:[Ee("Сходить в туалет","toilet",10,{toilet:100})],bath:[Ee("Расслабиться в ванне","bath",40,{hygiene:100,comfort:65,fun:18})],sink:[Ee("Вымыть посуду","wash",10,{hygiene:12,comfort:15})],basin:[Ee("Умыться","wash",8,{hygiene:35})],shelf:[Xf],desk:[Ee("Решать задачи","readStand",50,{fun:15},"logic")],computer:[Ee("Программировать","computer",55,{fun:13},"code"),Ee("Поиграть","computer",35,{fun:65},"logic"),Ee("Написать друзьям","computer",20,{social:50},"charm")],wardrobe:[Ee("Сменить наряд","idle",3,{fun:10},null,{outfit:!0})],tv:[Ee("Смотреть кино","sit",65,{fun:60,comfort:25})],game:[Ee("Играть на приставке","sit",40,{fun:68})],piano:[Ee("Играть на пианино","play",45,{fun:38},"music")],guitar:[Ee("Заниматься гитарой","guitar",42,{fun:40},"music")],easel:[Ee("Написать картину","paint",55,{fun:35},"art")],gym:[Ee("Тренироваться","sport",30,{fun:30,hygiene:-25,sleep:-12},"fitness")],flower:[Ee("Полить","water",15,{fun:20},"garden")],rug:[o1],pool:[Ee("Поплавать","swim",38,{fun:48,hygiene:15},"fitness")],mirror:[Ee("Репетировать речь","talk",35,{fun:15},"charm")],tree:[Ee("Собрать апельсины","water",27,{fun:17},"garden",{harvest:!0})],bin:[Ee("Вынести мусор","clean",10,{comfort:22})],coffee:[Ee("Сделать перерыв","idle",15,{comfort:20})]};function qf(n,e,t){if(!t)return[];if(t.kind==="stairs"){let s=[];return t.floor<n.floors-1&&s.push(Ee("Подняться","idle",0,{},null,{toFloor:t.floor+1})),t.floor>0&&s.push(Ee("Спуститься","idle",0,{},null,{toFloor:t.floor-1})),s}if(e.age<12&&!t.broken&&["fridge","stove","microwave","counter","table"].includes(t.kind))return[Ds[1],Ds[2]];if(t.broken)return[Ee("Починить","repair",55,{fun:-5},"repair",{fix:!0}),Ee("Вызвать мастера · 60 ₽","idle",7,{},null,{fix:!0,cost:60})];if(t.kind==="plant")return[Ee("Полить","water",15,{fun:20},"garden")];let i=[...a1[t.kind]||[Ee("Полюбоваться","idle",10,{fun:14,comfort:15},"art")]];return t.kind==="fridge"&&e.skills.cooking>=2&&i.unshift(Ee("Фирменное блюдо","fridge",3,{},null,{recipe:"special"})),t.kind==="flower"&&e.skills.garden>=2&&i.push(Ee("Составить букет","water",24,{},"garden",{collect:"Букет"})),i}function Us(n,e,t){let i,s=1/0;for(let r of n.items){if(!t.includes(r.kind)||r.broken)continue;let o=n.people.some(l=>l!==e&&(l.using===r.id||l.queue.some(c=>c.target.id===r.id))),a=wt(r,e)+Math.abs(r.floor-e.floor)*10+t.indexOf(r.kind)*4+(o?8:0);a<s&&(s=a,i=r)}return i}function Yf(n,e,t){let i=yi(n,t.target.id),s=(r,...o)=>({...Ee(...o),target:{type:"item",id:r.id}});if(t.recipe){let r=(...f)=>f.includes(i?.kind)?i:Us(n,e,f),o=r("fridge"),a=r("counter"),l=r("stove","microwave"),c=r("table"),u=Us(n,c||e,["chair","sofa","armchair"]),d=Us(n,e,["sink","basin"]);if(!o)return"Сначала купите холодильник";if(n.food<=0)return"Нет продуктов. Закажите доставку у холодильника";let h=[s(o,"Достать продукты","fridge",3,{},null,{portion:!0})];return t.recipe!=="snack"&&(a&&h.push(s(a,"Нарезать овощи","cook",5,{},"cooking",{carry:!0})),l&&h.push(s(l,"Приготовить обед","stir",10,{},"cooking",{carry:!0}))),c&&u&&h.push(s(c,"Накрыть на стол","serve",3,{},null,{carry:!0,plate:!0})),h.push(s(u||o,"Поесть",u?"eat":"eatStand",15,{food:t.recipe==="special"?100:t.recipe==="meal"?82:36,fun:t.recipe==="special"?32:8},null,{carry:!0})),d&&h.push(s(d,"Вымыть посуду","wash",6,{hygiene:10,comfort:10},null,{carry:!0})),h}if(i&&!t.fix&&["tv","game","shelf"].includes(i.kind)){let r=Us(n,i,["sofa","armchair","chair"]);return r?[s(i,t.pose==="read"?"Выбрать книгу":"Включить экран",t.pose==="read"?"pick":"idle",3),{...t,target:{type:"item",id:r.id}}]:[{...t,pose:i.kind==="shelf"?"readStand":"idle"}]}return[t]}function Zf(n){let e=Ht[n.kind];return[s1(n),_i(n,0,e.w/2+.34),_i(n,0,-e.w/2-.34),_i(n,-e.d/2-.34)]}var l1={medicine:["Медицина","logic","hospital",7,15,[0,1,3,4,5],195,["Санитар","Фельдшер","Терапевт","Хирург","Главврач"],"Срочный вызов в родильное отделение"],software:["Разработка","code","office",10,17,[0,1,2,3,4],220,["Тестировщик","Разработчик","Инженер","Архитектор","Технический директор"],"Неожиданный сбой в день запуска"],business:["Бизнес","charm","office",9,17,[0,1,2,3,4],190,["Ассистент","Менеджер","Аналитик","Директор филиала","Партнёр"],"Инвестор просит презентацию нового продукта"],science:["Наука","logic","lab",12,19,[0,2,3,4,5],185,["Лаборант","Аспирант","Исследователь","Профессор","Академик"],"В телескоп замечена новая комета"],sport:["Спорт","fitness","stadium",8,14,[1,2,4,5,6],160,["Стажёр","Инструктор","Тренер","Чемпион","Легенда спорта"],"Дерби на городском стадионе"],art:["Искусство","art","gallery",11,17,[1,2,3,5,6],145,["Экскурсовод","Декоратор","Иллюстратор","Художник","Куратор биеннале"],"Заказ на роспись ратуши"],kitchen:["Кулинария","cooking","restaurant",15,22,[1,3,4,5,6],160,["Мойщик посуды","Помощник повара","Повар","Су-шеф","Шеф-повар"],"В зале тайный ресторанный критик"],teaching:["Образование","charm","school",8,14,[0,1,2,3,4],170,["Вожатый","Репетитор","Учитель","Завуч","Директор школы"],"Школьники готовят пьесу у моря"],police:["Полиция","fitness","police",13,21,[0,1,3,5,6],180,["Курсант","Патрульный","Инспектор","Следователь","Комиссар"],"В поиске потерявшегося щенка нужна помощь"],politics:["Политика","charm","cityhall",9,16,[0,1,2,3,4],210,["Волонтёр","Секретарь","Советник","Депутат","Мэр Лазурина"],"Публичные дебаты о будущем набережной"]},Rt=Object.fromEntries(Object.entries(l1).map(([n,e])=>{let[t,i,s,r,o,a,l,c,u]=e,d=c.map((h,f)=>({name:h,pay:Math.round(l*[1,1.55,2.4,3.8,6][f]),required:[0,1,3,6,9][f]}));return[n,{name:t,skill:i,place:s,start:r,end:o,days:a,levels:d,event:u}]})),jf={place:"school",start:8,end:13,days:[0,1,2,3,4],skill:"logic"},Pa=n=>n.age>=5&&n.age<18;function vi(n,e,t){if(e.age<18)return"Устроиться на работу можно с 18 лет";if(e.queue.some(s=>s.shift))return"Сначала завершите смену";if(t&&!Rt[t])return"Вакансия закрыта";if(t&&e.job?.id===t)return"Вы уже здесь работаете";let i=t?"Новая работа — "+Rt[t].name:"Уход с работы";e.job=t?{id:t,level:0,shifts:0,missed:0,performance:0,hired:n.minutes}:null,e.pension=0,e.family&&(Tt(n,e,i,t?8:-5),qe(n,e.name+" · "+i))}function yo(n,e){if(e.age<65)return"Пенсия с 65 лет";if(e.queue.some(t=>t.shift))return"Сначала завершите смену";if(e.pension)return"Пенсия уже назначена";e.pension=e.job?Math.round(Rt[e.job.id].levels[e.job.level].pay*.56):75,e.job=null,Tt(n,e,"Теперь можно посвятить время себе",12),e.family&&qe(n,e.name+" · Пенсия "+e.pension+" ₽ в день")}function vr(n,e){let t=e.job,i=Pa(e);if(!t&&!i||e.worked===Ft(n)||e.queue.some(u=>u.shift))return;let s=i?jf:Rt[t.id],r=Ft(n)*1440+s.start*60,o=Ft(n)*1440+s.end*60;if(!s.days.includes(Ft(n)%7)||n.minutes<r-110||n.minutes>o-60)return;let l={type:"place",id:mt.find(u=>u.kind===s.place).id};return{...Ee(i?"Идти в школу":"Идти на работу","idle",o-r,{sleep:-8,fun:-12,social:15},s.skill),target:l,shift:!0,student:i,start:r,end:o,inside:!0,run:!0,job:t?.id}}function Jf(n,e,t){let i=st((t.end-Math.max(t.start,t.arrival))/(t.end-t.start),1);if(e.worked=Ft(n),t.student){e.education=st(e.education+(5+Sn(e)*.09)*i),e.family&&qe(n,e.name+" · Занятия окончены, успеваемость "+Math.floor(e.education)+"%");return}let s=e.job;if(!s||s.id!==t.job)return;let r=Rt[s.id],o=r.levels[s.level],a=.5+Sn(e)/150+e.education/330+(Fe(e,"ambitious")?.25:0)-(Fe(e,"lazy")?.18:0),l=Math.random()<a*.22,c=l?Math.round(o.pay*.3):0,u=Math.round(o.pay*i)+c;s.shifts++,s.missed=0,s.performance=st(s.performance+Math.round(a*i*42));let d=r.levels[s.level+1];e.family?(n.money+=u,qe(n,e.name+" · "+(l?"Смена и премия":"Смена")+" +"+u+" ₽"),l&&Tt(n,e,"Премия за отличную работу",9)):e.cash+=u,d&&s.performance>=100&&e.skills[r.skill]>=d.required&&(s.level++,s.performance=0,e.fame=st(e.fame+6),e.family&&(Tt(n,e,"Повышение — "+d.name,17),qe(n,e.name+" · Повышение! "+d.name))),e.family&&!n.event&&Math.random()<.3&&(n.event={kind:"challenge",person:e.id,job:s.id,title:r.event,text:e.name+" может взять дополнительный проект. Это шанс отличиться, хотя сил понадобится много.",choices:["Взять проект","Предложить помощь коллегам","Отдохнуть"]})}function $f(n,e){e.pension&&e.family&&(n.money+=e.pension);let t=Ft(n)-1;if(e.worked===t)return;Pa(e)&&jf.days.includes(t%7)&&(e.education=st(e.education-4));let i=e.job;if(!i)return;let s=Rt[i.id];!s.days.includes(t%7)||i.hired>t*1440+s.start*60||(i.missed++,i.performance=st(i.performance-25),i.missed>=3?(e.job=null,e.family&&(Tt(n,e,"Увольнение за прогулы",-18),qe(n,e.name+" · Увольнение за три пропуска"))):e.family&&qe(n,e.name+" · Пропущена смена ("+i.missed+"/3)",!0))}var c1={cooking:["Торт на заказ","cook"],logic:["Шахматный турнир","idle"],code:["Сделать приложение","idle"],charm:["Провести эфир","talk"],art:["Нарисовать открытки","idle"],fitness:["Провести тренировку","sport"],garden:["Собрать букеты","water"],repair:["Починить радио","repair"],music:["Выступить во дворе","dance"]};function Kf(n){return n.age<13?[]:Object.entries(c1).filter(([e])=>n.skills[e]>=2).map(([e,[t,i]])=>{let s=35+20*Math.floor(n.skills[e]);return Ee(t+" · +"+s+" ₽",i,90,{sleep:-12,fun:12},e,{income:s,fame:4})})}function La(n,e,t,i){if(!Lt[e])return;let s=n.skills[e];if(n.skills[e]=st(s+t*(n.interest===e?1.4:1)*(.5+Sn(n)/125),10),Math.floor(s)<Math.floor(n.skills[e])&&n.family){let r=s<2&&n.skills[e]>=2?" · Открыта подработка":"";qe(i,n.name+" · "+Lt[e]+" "+Math.floor(n.skills[e])+r)}}function yu(n,e,t){let i=r=>{let o=new Set([r.id]);for(let a of o){let l=Dt(n,a)||n.ancestors.find(c=>c.id===a);if(l)for(let c of l.parents)o.add(c)}return o},s=i(e);return[...i(t)].some(r=>s.has(r))}function u1(n,e){let t=(n.interest===e.interest?3:0)+n.traits.filter(i=>Fe(e,i)).length*1.5;for(let[i,s]of[["shy","friendly"],["ambitious","lazy"],["active","lazy"],["jealous","romantic"]])(Fe(n,i)&&Fe(e,s)||Fe(e,i)&&Fe(n,s))&&(t-=1);return t+(Fe(n,"kind")?1:0)+(Fe(e,"kind")?1:0)}var Jt=(n,e,t="talk",i=14,s=0)=>Ee(e,t,i,{social:t==="argue"?-8:22,fun:t==="laugh"?20:4},"charm",{social:n,cost:s});function vo(n,e,t){if(!t||t===e)return[];let i=e.relations[t.id];if(!i)return[Jt("meet","Познакомиться","shake",8)];let s=[Jt("chat","Поговорить"),Jt("joke","Пошутить","laugh"),Jt("topic","Обсудить тему «"+Lt[t.interest]+"»")];return(i.conflict||i.friendship<0||i.jealousy>0||t.relations[e.id]?.jealousy>0||i.trust<15)&&s.unshift(Jt("peace","Помириться","shake")),i.friendship>=20&&s.push(Jt("hug","Обнять","hug",7)),e.age<6&&t.age>=18&&n.food>0&&s.unshift({...Jt("snack","Попросить перекус","eatStand",14),portion:!0,gain:{food:65,social:20}}),e.age>=18&&t.age<18&&(t.age<6&&n.food>0&&s.unshift({...Jt("feed","Накормить малыша","talk",14),portion:!0}),s.push(Jt("teach",t.age>=5?"Помочь с уроками":"Поиграть с малышом","laugh",32))),e.age>=18&&t.age>=18&&!yu(n,e,t)&&(i.friendship>=12&&s.push(Jt("flirt","Сделать комплимент","laugh")),i.romance>=15&&s.push(Jt("date","Свидание · 35 ₽","dance",50,35)),e.spouse===t.id?(!e.babyAt&&!t.babyAt&&n.people.filter(r=>r.family).length<8&&s.push(Jt("baby","Пополнить семью","hug",12)),s.push(Jt("divorce","Развестись","argue"))):!e.spouse&&!t.spouse&&i.romance>=60&&i.trust>=45&&s.push(Jt("marry","Сыграть свадьбу · 150 ₽","hug",40,150)),!t.family&&i.friendship>=60&&s.push(Jt("move","Предложить переехать","shake"))),e.age>=13&&t.age>=13&&s.push(Jt("gossip","Рассказать сплетню"),Jt("argue","Поспорить","argue")),n.inventory.Букет&&s.push(Jt("gift","Подарить букет","hug",10)),s}function $t(n,e,t,i=0,s=0,r=0){let o=Ln(n,e);return o.friendship=Math.max(-100,Math.min(100,o.friendship+Math.round(t))),o.trust=st(o.trust+Math.round(i)),o.romance=st(o.romance+Math.round(s)),o.attachment=st(o.attachment+Math.round(r)),o}function h1(n,e){e.family||(e.family=!0,n.money+=e.cash||0,e.cash=0,e.queue=[],e.using=null,e.inside=null,e.autoAt=n.minutes+25,qe(n,e.name+" теперь живёт с нами"))}function Qf(n,e,t){let i=Dt(n,e.spouse||e.partner);if(!i||i===t)return;let s=Fe(i,"jealous")?2:1,r=$t(i,e,-12*s,-16*s,-12*s);r.jealousy=st(r.jealousy+30*s),Tt(n,i,"Нарушенное обещание · "+e.name,-8*s,e),i.family&&qe(n,i.name+" ревнует")}function ed(n,e,t,i){if(!t)return;let s=i.social,r=Ln(e,t),o=Ln(t,e),a=t.memories.find(p=>p.other===e.id),l=(Sn(e)+Sn(t)-115)/22+u1(e,t)+(a?Math.sign(a.change):0),c=Math.round(l+e.skills.charm*.35),u=8+c,d=5,h=0,f=2,x="",m=0,g=e.family||t.family;if(Zt(t,"social",i.pose==="argue"?-12:20),s==="meet"&&(u=11+c,d=10,x="Первое знакомство",m=Fe(e,"friendly")?10:4),s==="joke"){let p=l>=-1||Fe(t,"friendly");u=p?13+c:-5,Zt(t,"fun",p?20:-8),p||(x="Неудачная шутка",m=-4)}if(s==="topic"&&(u+=t.interest===e.interest?9:3,t.skills[t.interest]=st(t.skills[t.interest]+.08,10),e.skills[t.interest]=st(e.skills[t.interest]+.05,10)),s==="gift"){if(!n.inventory.Букет)return;n.inventory.Букет--,u=16,d=12,x="Букет в подарок",m=9}if((s==="feed"||s==="snack")&&(s==="feed"&&Zt(t,"food",65),d=10,f=12,x="Забота о близких",m=8),s==="teach"&&(t.education=st(t.education+10),Zt(t,"fun",28),d=10,f=12,x="Время с семьёй",m=8),s==="gossip"){let p=Fe(t,"kind")||Math.random()<.25;u=p?-8:11,d=p?-15:-4,x=p?"Обидные слухи":"Секрет на двоих",m=p?-6:4}if((s==="argue"||s==="divorce")&&(r.conflict=o.conflict=!0,u=-22,d=-20,h=-22,f=-14,x="Ссора",m=-11,s==="divorce"&&(e.partner=t.partner=e.spouse=t.spouse=null,h=-100,f=-45,x="Развод",m=-20)),s==="peace"&&(r.conflict=o.conflict=!1,r.jealousy=st(r.jealousy-30),o.jealousy=st(o.jealousy-30),u=18,d=16,f=6,x="Снова в мире",m=9),s==="hug"&&(f=13,d=8,x="Тёплые объятия",m=7,e.partner===t.id&&(h=8)),(s==="flirt"||s==="date")&&(o.friendship<5||l<-3?(u=-3,d=-3,x="Без взаимности",m=-5):(Qf(n,e,t),Qf(n,t,e),h=(s==="date"?23:15)+c+(Fe(e,"romantic")?5:0),f=12,x=s==="date"?"Свидание":"Первая искра",m=9,!e.partner&&!t.partner&&r.romance+h>=40&&(e.partner=t.id,t.partner=e.id,x="Теперь пара"))),s==="move"||s==="marry"){if(!t.family&&n.people.filter(p=>p.family).length>=8)return qe(n,"Дома уже восемь человек");if(h1(n,t),s==="marry"){for(let[p,_]of[[e,t],[t,e]]){let b=Dt(n,p.partner);b&&b!==_&&(b.partner=null),p.partner=p.spouse=_.id}d=20,h=35,f=28,x="Свадьба",m=25}}s==="baby"&&!e.babyAt&&!t.babyAt&&e.spouse===t.id&&(e.babyAt=n.minutes+1440,e.coParent=t.id,x="Завтра в семье появится ребёнок",m=15,f=20),$t(e,t,u,d,h,f),$t(t,e,u+Math.round(l/2),d,h,f),r.last=o.last=Ft(n),x?(Tt(n,e,x+" · "+t.name,m,t),Tt(n,t,x+" · "+e.name,m,e),g&&qe(n,e.name+" и "+t.name+" · "+x)):g&&!i.auto&&qe(n,e.name+" и "+t.name+" · Дружба "+(u>=0?"+":"")+Math.round(u),!0)}var os=n=>n.people.filter(e=>e.family),vu=Object.keys(ss),td=(n,e)=>n.memories.find(t=>t.text.startsWith(e));function bu(n){let e=n.needs;return e.food<25?"Поесть горячего":e.sleep<24?"Хорошо выспаться":e.social<30&&!Fe(n,"shy")?"С кем-нибудь поговорить":td(n,"Ссора")&&n.memories[0]?.change<0?"Помириться":n.age<5?"Поиграть с родными":n.age<18?"Стать лучшим в классе":Fe(n,"ambitious")?n.job?"Заслужить повышение":"Найти дело по душе":Fe(n,"romantic")?"Сходить на свидание":Fe(n,"active")?"Потренироваться в парке":Fe(n,"lazy")?"Провести день на диване":Fe(n,"tidy")?"Навести порядок":Fe(n,"friendly")?"Завести нового друга":"Найти время на хобби «"+Lt[n.interest]+"»"}function Mu(n){return n.job?.missed?"Лишиться работы":td(n,"Утрата")?"Потерять близких":Fe(n,"jealous")||Fe(n,"romantic")?"Измена":Fe(n,"ambitious")?"Застрять на одной должности":Fe(n,"shy")?"Шумная толпа":Fe(n,"tidy")?"Беспорядок":Fe(n,"lazy")?"Переутомление":Fe(n,"friendly")?"Одиночество":"Забыть о мечте"}function f1(n,e){let t=Dt(n,e.spouse),i={career:e.job?.level===4,family:t&&Ln(e,t).attachment>=65&&n.people.some(s=>s.parents.includes(e.id)),mentor:n.people.some(s=>s.parents.includes(e.id)&&s.education>=90),wealth:n.money>=5e4,master:Object.values(e.skills).every(s=>s>=10),star:e.fame>=100,dynasty:e.generation>=3};for(let s of Object.keys(i)){if(!i[s]||n.achievements.includes(s))continue;n.achievements.push(s);let r=e.goal===s?1500:500;n.money+=r,Tt(n,e,"Мечта сбылась · "+Pn[s],28),qe(n,"Достижение! "+Pn[s]+" · +"+r+" ₽")}}function d1(n,e){let t=Dt(n,e.coParent)||n.ancestors.find(c=>c.id===e.coParent)||e;if(e.family&&os(n).length>=8)return e.babyAt+=1440,qe(n,"Пополнение отложено, пока дома восемь человек");let i=ot(["m","f"]),s=pi(i);for(let c of["skin","face","eyes","nose","body","hairColor","hair"])s[c]=ot([e.look,t.look])[c];s.beard=0;let r=ot(e.traits),o=ot([...t.traits,...vu].filter(c=>c!==r)),a=rs[i].filter(c=>!n.people.some(u=>u.family===e.family&&u.name===c)),l=di(n,{name:ot(a.length?a:rs[i]),gender:i,age:0,look:s,traits:[r,o],parents:[e.id,t.id],generation:1+Math.max(e.generation,t.generation),interest:ot([e.interest,t.interest]),goal:ot(Object.keys(Pn)),family:e.family,home:e.home,cash:0,...jt(n,e.family?{x:.45,z:1.75}:e,0,4)});for(let c of[e,t])$t(l,c,70,90,0,85),n.people.includes(c)&&($t(c,l,80,85,0,90),Tt(n,c,"В семье малыш · "+l.name,25,l));return e.family&&qe(n,"В семье пополнение! "+l.name+" · Поколение "+l.generation),e.babyAt=null,e.coParent=null,l}function p1(n,e){n.people=n.people.filter(x=>x!==e);let{id:t,name:i,gender:s,age:r,look:o,parents:a,generation:l,spouse:c,family:u,traits:d,interest:h}=e;n.ancestors.push({id:t,name:i,gender:s,age:r,look:o,parents:a,generation:l,spouse:c,family:u,traits:d,interest:h});for(let x of n.people)x.partner===t&&(x.partner=null),x.spouse===t&&(x.spouse=null),x.listening===t&&(x.listening=null,x.pose="idle"),(x.parents.includes(t)||x.relations[t]?.attachment>=40)&&Tt(n,x,"Утрата · "+i,-24,e);if(!u)return;let f=os(n).find(x=>x.parents.includes(t))||os(n)[0];f||(f=di(n,{name:ot(rs.f),age:20,look:pi(),...jt(n,{x:.3,z:.5})}),Tt(n,f,"Наследство по завещанию · "+i,12)),n.selected===t&&(n.selected=f.id),n.money+=250,qe(n,i+" · Светлая память. Наследство получает "+f.name)}function m1(n,e){if(!(Ft(n)<=e.birthday)){if(e.age++,e.age>=83&&Math.random()<.14||e.age>=90){p1(n,e);return}e.age===65&&(e.look.hairColor=5,e.family||yo(n,e)),(e.age===18||e.age===65||e.age%5===0||e.age<6)&&(Tt(n,e,"День рождения · "+e.age,13),e.family&&qe(n,e.name+" · День рождения! Возраст "+e.age))}}function g1(n){let e=n.people.filter(r=>!r.family&&r.age>=18&&r.age<65),t=n.people.filter(r=>!r.family).length;if(t>0&&(t<13||e.length<5&&t<18)){let r=ot(mt.filter(u=>u.kind==="house"||u.kind==="mansion")),o=ot(["m","f"]),a=ot(Object.keys(Rt)),l=rs[o].filter(u=>n.people.every(d=>d.name!==u)),c=di(n,{name:ot(l.length?l:rs[o]),gender:o,age:19+Math.floor(Math.random()*14),look:pi(o),family:!1,home:r.id,interest:Rt[a].skill,cash:450,traits:[ot(vu),ot(vu)],goal:ot(Object.keys(Pn)),...jt(n,r)});vi(n,c,a),qe(n,c.name+" · Новый житель района «"+r.district+"»",!0)}if(e.length<2)return;let i=ot(e),s=ot(e.filter(r=>r!==i));if((!i.job||Math.random()<.18)&&vi(n,i,ot(Object.keys(Rt))),!yu(n,i,s)&&!i.spouse&&!s.spouse){let r=$t(i,s,24,16,24,14);$t(s,i,24,16,24,14),r.romance>=40&&(i.spouse=i.partner=s.id,s.spouse=s.partner=i.id,s.home=i.home,qe(n,i.name+" и "+s.name+" устроили свадьбу у маяка",!0))}i.spouse&&!i.babyAt&&!Dt(n,i.spouse)?.babyAt&&e.length<18&&n.people.length<29&&Math.random()<.25&&(i.babyAt=n.minutes+1440,i.coParent=i.spouse)}function nd(n){let e=os(n),t=Math.round(12+e.length*6+n.items.length*1.1+(n.floors-1)*15);if(n.bills+=t,n.bills>t*3){n.bills+=Math.ceil(t*.15);for(let i of e)Tt(n,i,"Пеня за неоплаченные счета",-7)}qe(n,"Счета за дом · "+n.bills+" ₽",!0);for(let i of[...n.people]){$f(n,i),m1(n,i);for(let s of Object.values(i.relations))s.jealousy=st(s.jealousy-5),Ft(n)-(s.last||0)>4&&(s.friendship>0&&(s.friendship=Math.max(0,s.friendship-1)),s.attachment<30&&(s.romance=st(s.romance-2)))}if(g1(n),Ft(n)%7===6){for(let i of os(n))Tt(n,i,"Праздник морских огней",12);n.inventory.Букет=(n.inventory.Букет||0)+1,qe(n,"Праздник морских огней! Соседи прислали цветы")}}function id(n){if(n.event)return;let e=ot(os(n));if(!e)return;let t=Ft(n)%4;if(t===0)n.event={person:e.id,title:"Письмо из дома напротив",kind:"welcome",text:"За калиткой сосед с корзиной мандаринов. В гости можно позвать и весь переулок.",choices:["Позвать соседа","Вечер дома","Пикник во дворе · 65 ₽"]};else if(t===1&&e.age>=18){let i=ot(Object.keys(Rt).filter(s=>s!==e.job?.id));n.event={person:e.id,title:"Предложение о работе",kind:"offer",job:i,text:e.name+" получает предложение. "+Rt[i].name+" · "+Rt[i].levels[0].name+" · "+Rt[i].levels[0].pay+" ₽ за смену.",choices:["Принять предложение","Сохранить нынешний ритм"]}}else t===2?n.event={person:e.id,title:"Чья очередь убирать?",kind:"argument",text:"После завтрака кухня похожа на поле боя. Домочадцы спорят, кому мыть посуду.",choices:["Взяться вместе","Настоять на своём","Вызвать уборку · 50 ₽"]}:n.event={person:e.id,title:"Находка на берегу",kind:"luck",text:"В песке блестит старинная брошь. На обороте едва заметны чьи-то инициалы.",choices:["Отыскать владельца","Подарить музею","Оставить на память"]};qe(n,n.event.title)}function bo(n,e,t=1){let i=n.people.filter(s=>!s.family&&s.age>=18&&!s.inside&&!s.using&&!s.listening&&!s.terrace&&s.pose!=="swim"&&!s.queue[0]?.shift&&!s.queue[0]?.social);i.sort((s,r)=>(e.relations[r.id]?.friendship||0)-(e.relations[s.id]?.friendship||0));for(let[s,r]of i.slice(0,t).entries())r.queue=[],r.stroll=null,r.visit={x:.25+s*.95,z:5.5+Math.random(),floor:0},r.autoAt=n.minutes,$t(e,r,5,4),$t(r,e,5,4);i.length?qe(n,t>1?"Гости уже в пути":i[0].name+" заглянет на чай"):qe(n,"Соседи пока заняты")}function Su(n,e){let t=n.event;if(!t||!t.choices[e])return"Событие больше недоступно";let i=Dt(n,t.person)||os(n)[0],s=t.kind==="welcome"?65:t.kind==="argument"?50:0;if(e===2&&s>n.money)return"Недостаточно денег";e===2&&(n.money-=s);let r=t.choices[e],o=6;if(t.kind==="welcome")e!==1?bo(n,i,e===2?4:1):Zt(i,"comfort",35);else if(t.kind==="offer"&&e===0){let a=vi(n,i,t.job);if(a)return a;i.job.performance=35}else if(t.kind==="challenge")if(e===0){let a=Sn(i)>45&&Math.random()<.8;Zt(i,"sleep",-20),a?(n.money+=180,r="Успешный проект · +180 ₽",i.job?.id===t.job&&(i.job.performance=st(i.job.performance+35))):(r="Проект не удался",o=-8)}else e===1?La(i,"charm",.4,n):Zt(i,"sleep",20);else if(t.kind==="argument"){for(let a of os(n))a!==i&&$t(a,i,e===1?-15:10,e===1?-6:5),Zt(a,"comfort",e===1?-12:24);e===1&&(o=-6)}else if(t.kind==="luck")if(e===0){let a=Math.random()<.67?150:0;n.money+=a,r=a?"Благодарность соседей · +150 ₽":"Хозяина не удалось найти"}else e===1?i.fame=st(i.fame+12):n.inventory["Старинная брошь"]=(n.inventory["Старинная брошь"]||0)+1;Tt(n,i,r,o),qe(n,i.name+" · "+r),n.event=null}function sd(n,e){if(e.babyAt&&n.minutes>=e.babyAt&&d1(n,e),!!e.family&&(f1(n,e),Object.values(e.needs).some(t=>t<12)&&(e.bonus=Math.max(-27,e.bonus-2)),e.x**2+e.z**2<50)){let t=n.items.reduce((i,s)=>i+(s.floor===e.floor&&["art","plant","rug","flower","light"].includes(s.kind)?s.quality:0),0);t>0&&Zt(e,"comfort",Math.min(1.7,t*.08))}}function rd(n,e){!e||!Wf.includes(e.kind)||e.broken||(e.uses=(e.uses||0)+1,e.uses>=4&&Math.random()<.105/(e.quality||1)&&(e.broken=!0,e.uses=0,qe(n,"Поломка · "+Ht[e.kind].name+". Коснитесь предмета для ремонта")))}var ut=(n,e,t,i,s,r="idle",o={})=>Ee(n+(e?" · "+e+" ₽":""),r,t,i,s,{cost:e,...o}),x1=ut("Поплавать",0,40,{fun:48,hygiene:15,sleep:-12},"fitness","swim"),od=ut("В гости",0,65,{social:50,fun:25},"charm","talk",{visit:!0}),_1={mansion:[od],house:[od],cafe:[ut("Кофе с пирожным",16,27,{food:42,sleep:20,fun:15},"cooking","eat",{terrace:!0}),ut("Вечер поэзии",12,50,{social:48,fun:45},"art")],restaurant:[ut("Ужин у маяка",49,50,{food:100,fun:38,comfort:30},"cooking","eat",{terrace:!0})],cinema:[ut("Комедия",24,90,{fun:95,comfort:45},"art"),ut("Научное кино",24,90,{fun:55},"logic")],gym:[ut("Фитнес",18,60,{fun:45,hygiene:-20,sleep:-12},"fitness","sport")],stadium:[ut("Разминка",0,40,{fun:30,hygiene:-15},"fitness","sport"),ut("Игра в команде",0,70,{social:52,fun:44,hygiene:-23},"fitness","sport")],club:[ut("Танцы до упаду",25,78,{social:50,fun:78,hygiene:-10},"music","dance")],pool:[{...x1,cost:12,label:"Абонемент на сеанс · 12 ₽"}],gallery:[ut("Выставка акварели",14,44,{fun:45,comfort:12},"art")],park:[ut("Наблюдать за птицами",0,33,{comfort:25,fun:32},"garden"),ut("Рисовать с натуры",0,55,{fun:36},"art"),ut("Йога на траве",0,30,{fun:25,comfort:24},"fitness","sport")],beach:[ut("Загорать",0,36,{fun:32,comfort:35},null,"idle"),ut("Собирать ракушки",0,32,{fun:25},"art","idle",{collect:"Ракушка"})],library:[ut("Записаться в читальный зал",0,48,{fun:24},"logic"),ut("Изучить нотную грамоту",0,50,{fun:23},"music")],shop:[ut("Купить продукты на неделю",70,12,{},null,"idle",{order:12}),ut("Взять букет",20,8,{},null,"idle",{collect:"Букет"})],hospital:[ut("Осмотр врача",50,38,{sleep:32,hygiene:50,comfort:24},"logic","idle",{health:15})],cityhall:[ut("Собрание горожан",0,65,{social:52},"charm","idle",{fame:3})],police:[ut("Помочь в поисках щенка",0,65,{social:24},"logic","idle",{fame:3})],office:[ut("Семинар по разработке",38,70,{social:20},"code")],school:[ut("Открытый урок",0,50,{social:29},"logic","idle",{education:8})],lab:[ut("Лекция о космосе",25,56,{fun:38},"logic"),ut("Собрать телескоп",25,60,{fun:21},"repair")]};function wu(n,e,t){if(!t)return[];let i=(_1[t.kind]||[]).map(r=>({...r,inside:!t.open})),s=vr(n,e);return s?.target.id===t.id&&i.unshift(s),e.age>=18&&t.kind==="school"&&i.push(ut("Курсы по интересам",85,90,{fun:18},e.interest,"idle",{inside:!0,education:16,boost:.6})),i.push(Ee("Подойти ко входу","idle",0)),i}function ld(n,e){let t=[],i=vr(n,e);return i&&t.push(i),(Math.abs(e.x)>5||Math.abs(e.z)>4||e.floor>0)&&t.push({...Ee("Вернуться домой","idle",0),target:{type:"ground",x:.35,z:1.55,floor:0}}),n.bills>0&&t.push(Ee("Оплатить счета · "+n.bills+" ₽","idle",3,{},null,{bills:!0,cost:n.bills})),Pa(e)&&t.push(Ee("Сделать уроки","idle",40,{fun:-8},"logic",{education:9})),t.push(Ee("Заняться хобби · "+Lt[e.interest],"idle",42,{fun:24},e.interest),Ee("Танцевать","dance",30,{fun:50},"music"),Ee("Зарядка","sport",25,{fun:25,hygiene:-15},"fitness")),e.age>=13&&(t.push(Ee("Устроить вечеринку · 90 ₽","dance",70,{fun:78,social:70},"charm",{party:!0,cost:90}),Ee("Позвать соседа","talk",6,{},null,{invite:!0})),t.push(...Kf(e))),n.inventory.Ракушка>0&&t.push(Ee("Продать ракушку · +15 ₽","idle",4,{},null,{sell:"Ракушка",income:15})),n.inventory["Старинная брошь"]>0&&t.push(Ee("Продать брошь · +100 ₽","idle",8,{},null,{sell:"Старинная брошь",income:100})),t}function cd(n,e,t){if(t.collect&&(n.inventory[t.collect]=(n.inventory[t.collect]||0)+1,qe(n,"В сумке · "+t.collect)),t.health&&Tt(n,e,"Отличные результаты осмотра",t.health),t.education&&(e.education=st(e.education+t.education)),t.fame&&(e.fame=st(e.fame+t.fame)),t.income&&e.family&&(n.money+=t.income,qe(n,e.name+" · Доход +"+t.income+" ₽")),t.invite&&bo(n,e),t.party){Tt(n,e,"Вечеринка под открытым небом",Fe(e,"shy")?-7:15);for(let i of n.people)i!==e&&wt(i,e)<8&&($t(i,e,12,5,0,9),$t(e,i,12,5,0,9),Zt(i,"fun",38))}if(t.visit&&e.family){let i=n.people.find(s=>!s.family&&s.home===t.target.id);i&&($t(i,e,14,9,0,6),$t(e,i,14,9,0,6),Tt(n,e,"На чай к соседям · "+i.name,7,i),qe(n,e.name+" и "+i.name+" хорошо провели время"))}}var ad=mt.filter(n=>n.kind==="mansion"||n.kind==="house"),y1=[["Варя","f",22,-5.5,9.3,"art"],["Рома","m",25,5.5,9.5,"kitchen"],["Дарья","f",35,10.2,-4,"medicine"],["Глеб","m",40,-15.6,4,"science"],["Айша","f",31,-24,8,"sport"],["Артём","m",43,3.8,16,"teaching"],["Нина","f",66,-9.5,-1.5,null],["Егор","m",21,20,2,"software"],["Карина","f",28,-27,-14,"politics"],["Савелий","m",19,-41,-8,"police"],["Лана","f",33,28,8,"business"],["Марк","m",12,2,-18,null],["Юля","f",9,0,43,null],["Тимур","m",39,9,-18,"teaching"]];function ud(n){let e=Object.keys(ss);y1.forEach(([s,r,o,a,l,c],u)=>{let d=ad[u%ad.length],h=ot(e),f=di(n,{name:s,gender:r,age:o,look:pi(r),family:!1,home:d.id,cash:d.kind==="mansion"?3800:420,interest:c?Rt[c].skill:ot(Object.keys(Lt)),goal:ot(Object.keys(Pn)),traits:[h,ot(e.filter(x=>x!==h))],...jt(n,{x:a,z:l},0,3),autoAt:n.minutes+1+u*1.6,yaw:Math.random()*6});f.age<18&&(f.look.beard=0),f.age>=65&&(f.look.hairColor=5,f.pension=100),c&&vi(n,f,c)});let[,,t,i]=n.people;$t(t,i,47,37,31,43),$t(i,t,46,45,33,43);for(let[s,r,o,a]of[[0,8.75,9.25,0],[1,-9.25,9.65,5],[6,-9.5,8,1]]){let l=n.people[s+2];l.stroll={x:r,z:o},l.autoAt=n.minutes+a,l.yaw=Math.atan2(r-l.x,o-l.z)}}function hd(n){if(Ps(n)<7||Ps(n)>=22)return;let e=Math.random()<.5?1:-1,t={x:e*8.75,z:9.25},i=n.people.filter(r=>!r.family&&!r.inside&&!r.using&&!r.listening&&!r.visit&&!r.stroll&&r.age>8&&n.minutes-(r.lastStroll||-500)>180&&!r.queue[0]?.shift&&!r.queue[0]?.social);i.sort((r,o)=>wt(r,t)-wt(o,t));let s=i[0];s&&(s.stroll={x:-e*8.75,z:9.25},s.autoAt=n.minutes)}function Da(n,e,t,i){let s=wu(n,e,t);return{...i||s[0],target:{type:"place",id:t.id},cost:0,order:0,collect:null,harvest:!1,visit:!1}}function fd(n,e){if(e.visit){let l={type:"ground",...e.visit};return e.visit=null,{...Ee("Нанести визит","talk",72,{social:50,fun:26}),target:l,run:!0}}let t=Ps(n),i=e.needs;if(e.stroll&&t>=6&&t<22){let l={type:"ground",...e.stroll,floor:0};return e.stroll=null,e.lastStroll=n.minutes,{...Ee("Прогулка по аллее","idle",5,{fun:8,comfort:8}),target:l}}let s=mt.find(l=>l.id===e.home);if((t>=22||t<6||i.sleep<20)&&s){let l=t>=22?(30-t)*60:(6-t)*60;return Da(n,e,s,Ee("Отдых дома","idle",Math.max(165,l),{sleep:100,hygiene:90,toilet:90,comfort:95,food:55},null,{inside:!0}))}if(i.food<36)return Da(n,e,mt.find(l=>l.kind==="restaurant"));if(i.hygiene<25||i.toilet<30)return Da(n,e,s,Ee("Домашние дела","idle",45,{hygiene:92,toilet:92,comfort:60},null,{inside:!0}));let r=n.people.find(l=>l!==e&&!l.listening&&!l.inside&&!l.using&&!l.queue.length&&wt(e,l)<4&&e.floor===l.floor&&!l.family);if(r&&Math.random()<.54){let l=ot(vo(n,e,r).filter(c=>["meet","joke","chat","topic","flirt"].includes(c.social)));if(l)return{...l,target:{type:"person",id:r.id}}}let o=Fe(e,"active")?["stadium","park","gym","pool"]:Fe(e,"shy")?["library","beach","gallery"]:["cafe","shop","park","club","gallery","beach","gym","stadium"],a=ot(mt.filter(l=>o.includes(l.kind)&&wt(l,e)>4));return a&&Da(n,e,a)}function Ua(){let n={minutes:480,money:1450,food:8,bills:0,inventory:{},autonomy:1,serial:0,seq:0,people:[],ancestors:[],log:[],achievements:[],event:null,...dr()},e=di(n,{name:"Мира",look:{...fu},x:.25,z:1.3}),t=di(n,{name:"Лев",age:26,gender:"m",look:{...Of},x:1.5,z:2.4,yaw:-2.1,traits:["active","kind"],goal:"career",interest:"fitness"});for(let[i,s]of[[e,t],[t,e]])Object.assign(Ln(i,s),{friendship:65,romance:62,trust:65,attachment:55}),i.partner=s.id;return n.selected=e.id,ud(n),qe(n,"Новоселье в Лазурине!",!0),n}function xd(n,e="f"){let t=n.people.filter(i=>i.family).length;return t>=8?null:di(n,{name:ot(rs[e]),gender:e,look:pi(e),...jt(n,{x:.6,z:t*.45})})}function Na(n,e,t,i=!1){if(n.started||t&&(t===e||e.age<18||t.age<18||!e.family||!t.family||t.partner&&t.partner!==e.id))return!1;let s=Dt(n,e.partner);if(s&&(s.spouse=s.partner=null,Ln(e,s).romance=Ln(s,e).romance=0),e.partner=e.spouse=null,t)for(let[r,o]of[[e,t],[t,e]])r.partner=o.id,r.spouse=i?o.id:null,Object.assign(Ln(r,o),{friendship:65,romance:i?78:62,trust:65,attachment:i?70:55});return!0}function _d(n,e){if(!n.people.some(t=>t.family&&t!==e))return"В доме должен остаться хотя бы один житель";n.people=n.people.filter(t=>t!==e);for(let t of n.people)t.partner===e.id&&(t.partner=null),t.spouse===e.id&&(t.spouse=null),delete t.relations[e.id];n.selected===e.id&&(n.selected=n.people.find(t=>t.family).id)}var dd=Ee("Идти сюда","idle",0),Tu=n=>mt.find(e=>e.id===n);function Pi(n,e,t){let i=[],{type:s,id:r}=t;return s==="item"&&(i=qf(n,e,yi(n,r))),s==="ground"&&(i=[dd,{...dd,label:"Бежать сюда",run:!0}]),s==="place"&&(i=wu(n,e,Tu(r))),s==="person"&&r!==e.id&&(i=vo(n,e,Dt(n,r))),(s==="self"||s==="person"&&r===e.id)&&(i=ld(n,e)),i.map(o=>({target:t,...o}))}function yd(n,e){let t=e.queue[0];if(t?.stand&&(Object.assign(e,t.stand),n.people.some(i=>i!==e&&i.floor===e.floor&&wt(i,e)<.36))){let i=[.55,-.55].map(s=>jt(n,{x:e.x+s,z:e.z},e.floor,.45)).find(s=>s&&wt(s,e)>.39&&Ra(n,e,s));i&&Object.assign(e,i)}if(t?.stairs?.start&&Object.assign(e,t.stairs.start),e.elevation=null,e.terrace=null,t?.change!==void 0&&_r(e,t.change),t?.social){let i=Dt(n,t.target.id);i?.listening===e.id&&(i.listening=null,i.pose="idle",i.autoAt=n.minutes+10)}e.using=null,e.inside=null,e.pose="idle"}function as(n,e,t=0){let i=e.queue[t];i&&(e.queue[0].group===i.group&&yd(n,e),e.queue=e.queue.filter(s=>s.group!==i.group),e.autoAt=n.minutes+25)}function Eu(n,e,t){if(!t)return"Действие недоступно";if((t.cost||0)>n.money&&e.family)return"Недостаточно денег";if(t.social){let r=Dt(n,t.target.id);if(!r||r.inside||r.using||r.listening&&r.listening!==e.id)return"Собеседник сейчас занят";if(["move","marry"].includes(t.social)&&!r.family&&n.people.filter(o=>o.family).length>=8)return"Дома уже восемь человек"}let i=Yf(n,e,t);if(typeof i=="string")return i;if(!t.auto&&e.queue[0]?.auto&&!e.queue[0].shift&&as(n,e),i.length+e.queue.length>16)return"Очередь заполнена";let s=++n.seq;for(let r of i)e.queue.push({...r,auto:t.auto,group:s})}function Dn(n,e,t){e.family&&!e.queue[0]?.auto&&qe(n,e.name+" · "+t),as(n,e)}function v1(n,e,t){let i=Dt(n,t.target.id);if(!i||i.inside||i.using||i.listening&&i.listening!==e.id)return;if(!i.listening){if(i.queue[0]?.social||i.queue[0]?.remaining>0&&i.family&&!i.queue[0]?.auto)return;i.queue[0]?.auto&&!i.queue[0].shift&&as(n,i),i.listening=e.id,i.pose="idle"}let r=wt(e,i)>.01?Math.atan2(e.x-i.x,e.z-i.z):i.yaw,o=t.pose==="hug"?.48:1;for(let a of[0,.5,-.5,1,-1,1.57,-1.57,3.14]){let l=jt(n,_i({...i,yaw:r+a},o),i.floor,.35);if(l&&Ra(n,i,l))return{...l,floor:i.floor}}}function b1(n,e,t){let i=e.path[0],s=wt(n,i),r=t*(e.run?3.5:1.7);n.pose=e.run?"run":e.carry?"carry":"walk",s>.001&&(n.yaw=Math.atan2(i.x-n.x,i.z-n.z)),s<=r?(n.x=i.x,n.z=i.z,e.path.shift()):(n.x+=(i.x-n.x)*r/s,n.z+=(i.z-n.z)*r/s)}function M1(n,e,t){for(let i of Zf(t)){let s=jt(n,i,e.floor,.74);if(!s||!Ra(n,t,s))continue;let r=Ls(n,e,s,.2);if(r)return r}}function S1(n,e,t){let i=Tu(t.target.id);if(!i)return;if(t.pose==="swim")return{x:i.cx+4,z:i.cz+i.d/2+.5};if(!t.terrace)return i;let s=[];for(let r of[-1,1])for(let o of[-1,1]){let a=i.id+"/"+r+"/"+o;n.people.some(l=>l!==e&&l.queue[0]?.seat?.slot===a)||s.push({slot:a,x:i.cx+r*3.35+o*.853,z:i.cz+6,yaw:-o*Math.PI/2})}return t.seat=s.sort((r,o)=>wt(r,e)-wt(o,e))[0],t.seat?{x:t.seat.x,z:t.seat.z+1.04}:i}function w1(n,e,t){let i=t.target,s=i.type==="item"?yi(n,i.id):i.type==="place"?S1(n,e,t):i.type==="person"?v1(n,e,t):i.type==="self"?e:i;if(!s)return Dn(n,e,"Цель сейчас недоступна");let r=t.toFloor??s.floor??0;if(r!==e.floor){let o=e.floor+Math.sign(r-e.floor),a=n.items.find(f=>f.kind==="stairs"&&f.floor===Math.min(o,e.floor));if(!a||o<0||o>=n.floors)return Dn(n,e,"Нужна лестница");let l=o>e.floor?1:-1,c=_i(a,l*1.48),u=_i(a,-l*1.48),d=jt(n,c,e.floor,1.05),h=jt(n,u,o,1.05);if(!d||!h)return Dn(n,e,"Площадка лестницы занята");t.stairs={end:{...h,floor:o},yaw:a.yaw+(l>0?Math.PI:0),elapsed:0},t.path=Ls(n,e,d,.2)}else t.toFloor!==void 0||s===e?t.path=[]:i.type==="item"?t.path=M1(n,e,s):t.path=Ls(n,e,s,i.type==="person"?.25:1.5);return t.path?!0:Dn(n,e,"Нет прохода")}function T1(n,e,t,i){let s=n.people.filter(o=>o!==e&&o.using===i.id);if(s.length>=(i.kind==="bed"?2:1))return!1;if(e.using=i.id,e.yaw=Math.atan2(i.x-e.x,i.z-e.z),["bed","sofa","armchair","chair","bench","shower","toilet","bath","pool","gym","computer","piano"].includes(i.kind)&&!t.fix){t.stand={x:e.x,z:e.z};let o=i.kind==="computer"||i.kind==="piano",a=i.kind==="bed"?s.length?-s[0].queue[0].side:-.42:0;t.side=a;let l=i.kind==="sofa"||i.kind==="armchair";Object.assign(e,_i(i,o?.63:l?.22:0,a)),e.yaw=i.yaw+(o||i.kind==="gym"?Math.PI:0)}let r=(i.quality||1)-1;return t.duration/=1+.28*r+(t.fix?e.skills.repair*.1:0),Zt(e,"comfort",r*4),!0}function E1(n,e,t){let i=t.target.type==="item"?yi(n,t.target.id):null;if(t.bills&&(t.cost=n.bills),t.cost>n.money&&e.family)return Dn(n,e,"Недостаточно денег");if(t.portion&&n.food<1)return Dn(n,e,"Закончились продукты");if(t.sell&&!n.inventory[t.sell])return Dn(n,e,"Предмета уже нет");if(i?.broken&&!t.fix)return Dn(n,e,"Сначала нужен ремонт");if(t.social){let s=Dt(n,t.target.id);if(!s||s.listening!==e.id||wt(e,s)>1.65)return Dn(n,e,"Собеседник уже ушёл");if(!vo(n,e,s).some(r=>r.social===t.social))return Dn(n,e,"Отношения изменились");e.yaw=Math.atan2(s.x-e.x,s.z-e.z),s.yaw=e.yaw+Math.PI,s.pose=t.social==="feed"?"eatStand":t.social==="snack"?"talk":t.pose}if(t.shift){if(t.end<=n.minutes||e.worked===Ft(n))return Dn(n,e,"Смена уже закончилась");t.arrival=n.minutes,t.duration=t.end-n.minutes}if(t.inside&&(t.pose==="swim"?(t.stand={x:e.x,z:e.z},e.elevation=.28-.476):t.seat?(e.terrace=t.seat.slot,t.stand={x:e.x,z:e.z},e.x=t.seat.x,e.z=t.seat.z,e.yaw=t.seat.yaw):e.inside=t.target.id),i&&!T1(n,e,t,i))return Dn(n,e,"Уже занято");["sleep","sport","swim"].includes(t.pose)&&(t.change=e.outfit,_r(e,t.pose==="sleep"?2:1)),t.cost&&e.family&&(n.money-=t.cost),t.bills&&(n.bills=0),t.sell&&n.inventory[t.sell]--,t.portion&&n.food--,t.party&&bo(n,e,5),t.remaining=t.duration,e.pose=t.pose}function A1(n,e,t){if(t.order&&(n.food+=t.order,qe(n,"Доставлены продукты · "+t.order+" порций")),t.outfit&&_r(e,(e.outfit+1)%3),t.fix){let i=yi(n,t.target.id);i&&(i.broken=!1,i.uses=0)}else e.using&&rd(n,yi(n,e.using));t.harvest&&(n.food+=1+Math.floor(e.skills.garden*.4)),t.skill&&La(e,t.skill,(t.boost||0)+.05+Math.min(t.duration,160)*.005,n),t.social&&ed(n,e,Dt(n,t.target.id),t),(t.skill===e.interest||t.pose==="sport"&&Fe(e,"active")||t.pose==="clean"&&Fe(e,"tidy"))&&(Zt(e,"fun",8),e.bonus=Math.min(32,e.bonus+2)),t.shift&&Jf(n,e,t),cd(n,e,t),yd(n,e),e.queue.shift(),e.autoAt=n.minutes+(e.family?30:8+Math.random()*20)}function C1(n,e,t){let i=e.using?yi(n,e.using):Tu(t.target.id),s=1-t.remaining/t.duration,r=s*Math.PI*4,o=Math.cos(r)*(e.using?1.12:4);if(e.using)Object.assign(e,_i(i,0,o)),e.yaw=i.yaw+(Math.sin(r)<0?1:-1)*Math.PI/2;else{let a=Math.min(1,Math.max(0,(s-.18)/.64));e.x=i.cx+Math.cos(a*Math.PI*2)*4,e.z=i.cz+Math.max(0,1-Math.min(s,1-s)/.18)*(i.d/2-.65),e.yaw=s<.18?Math.PI:s>.82?0:a<.5?-Math.PI/2:Math.PI/2}}function R1(n,e,t){let i=e.queue[0];if(e.using&&!yi(n,e.using))return Dn(n,e,"Предмет убрали");if(!(!i.path&&!w1(n,e,i))){if(i.path.length)return(!i.checkAt||n.minutes>=i.checkAt)&&(Gf(n,e,i),i.checkAt=n.minutes+.36),b1(e,i,t);if(i.stairs){let s=i.stairs;s.start??={x:e.x,z:e.z,floor:e.floor};let{start:r,end:o}=s,a=Math.min(1,(s.elapsed+=t)/2.3);e.pose="walk",e.yaw=s.yaw,e.elevation=3*(r.floor+(o.floor-r.floor)*a),e.x=r.x+(o.x-r.x)*a,e.z=r.z+(o.z-r.z)*a,a>=1&&(Object.assign(e,o),e.elevation=null,delete i.path,delete i.stairs);return}if(i.remaining===void 0){let s=i.target.type==="item"&&yi(n,i.target.id);if(s&&s.kind!=="bed"&&n.people.some(r=>r!==e&&r.using===s.id)&&(i.waitUntil??=n.minutes+18,n.minutes<i.waitUntil)){e.pose="idle";return}if(E1(n,e,i),i!==e.queue[0])return}if(i.duration>0){let s=Math.min(t*3,i.remaining);for(let r in i.gain)Zt(e,r,i.gain[r]*s/i.duration);i.remaining-=s,i.pose==="swim"&&C1(n,e,i)}i.remaining<=0&&A1(n,e,i)}}var pd={food:.085,sleep:.064,hygiene:.059,toilet:.093,social:.049,fun:.05,comfort:.039};function I1(n,e){for(let t in pd){let i=1;t==="sleep"&&n.pose==="sleep"||(t==="social"&&(i=Fe(n,"friendly")?1.4:Fe(n,"shy")?.52:1),t==="hygiene"&&Fe(n,"tidy")&&(i=1.3),n.age<5&&(t==="sleep"||t==="food")&&(i=1.25),n.age>=65&&t==="sleep"&&(i=1.15),n.pose==="sleep"&&(i*=.4),Zt(n,t,-pd[t]*e*i))}n.bonus*=Math.exp(-e/320)}var md={food:["fridge"],sleep:["bed"],hygiene:["shower","bath","basin"],toilet:["toilet"],fun:["tv","shelf","computer"],social:["computer"],comfort:["sofa","armchair","bed"]};function gd(n,e){let t,i=-1/0;for(let s of n.people){if(s===e||s.using||s.inside||s.listening||s.queue.length||s.floor!==e.floor||wt(e,s)>10)continue;let r=e.relations[s.id],o=e.memories.find(l=>l.other===s.id)?.change||0,a=(r?.attachment||0)/4+(r?.trust||0)/5+o-wt(e,s);a>i&&(t=s,i=a)}if(t){let s=Pi(n,e,{type:"person",id:t.id}).filter(r=>["chat","joke","meet","hug","topic","peace","teach"].includes(r.social));return ot(s)}}function P1(n,e){let t=vr(n,e);if(t&&!e.visit&&!(Fe(e,"lazy")&&!Fe(e,"ambitious")&&e.needs.sleep<18))return t;if(!e.family)return fd(n,e);let i=Object.keys(e.needs).sort((o,a)=>e.needs[o]-e.needs[a]),s=Ps(n)>=22||Ps(n)<5;s&&e.needs.sleep<60&&i.unshift("sleep");for(let o of i){if(e.needs[o]>(o==="sleep"&&s?60:n.autonomy===1?32:55))continue;if(o==="food"&&e.age<6){let u=n.people.find(d=>d.family&&d.age>=18&&!d.queue.length&&!d.listening&&e.parents.includes(d.id));if(u){let d=Pi(n,e,{type:"person",id:u.id}).find(h=>h.social==="snack");if(d)return d}}if(o==="social"){let u=gd(n,e);if(u)return u}let a=Us(n,e,md[o]);if(!a){let u=n.items.find(d=>md[o].includes(d.kind)&&d.broken);if(u)return Pi(n,e,{type:"item",id:u.id})[0];continue}let l=Pi(n,e,{type:"item",id:a.id}),c=o==="food"&&!n.food?l.find(u=>u.order):o==="social"?l[2]:l[0];if(c)return c}if(n.autonomy===1||s)return;if(n.bills>0&&n.money>n.bills+200&&e.age>=18&&!n.people.some(o=>o.queue[0]?.bills))return Pi(n,e,{type:"self"}).find(o=>o.bills);if(Fe(e,"friendly")&&!Fe(e,"shy")&&Math.random()<.54){let o=gd(n,e);if(o)return o}if(Fe(e,"ambitious")&&e.job)return{...Ee("Повысить квалификацию","idle",50,{},Rt[e.job.id].skill),target:{type:"self"}};if(Fe(e,"lazy")||Fe(e,"tidy")){let o=Us(n,e,[Fe(e,"lazy")?"sofa":"sink"]);if(o)return Pi(n,e,{type:"item",id:o.id})[0]}return Pi(n,e,{type:"self"}).find(o=>o.education||o.skill===(Fe(e,"active")?"fitness":e.interest))}function vd(n,e){let t=Math.floor(n.minutes);n.minutes+=e*3;let i=Math.floor(n.minutes);if(i!==t){i%1440===0&&nd(n),i%1440===660&&id(n),i%45===0&&hd(n);for(let s of n.people)I1(s,i-t),i%15===0&&sd(n,s)}for(let s of n.people)if(!s.listening){if(s.queue.length)R1(n,s,e);else if((!s.family||n.autonomy)&&n.minutes>=s.autoAt){s.autoAt=n.minutes+15+Math.random()*10;let r=P1(n,s);r&&Eu(n,s,{...r,auto:!0})}}}var tp=0,hh=1,np=2;var fh=1,Ll=2,Mi=3,ki=0,vn=1,Si=2,Zi=0,Bi=1,Zo=2,dh=3,ph=4,ip=5,gs=100,sp=101,rp=102,op=103,ap=104,lp=200,cp=201,up=202,hp=203,rl=204,ol=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,_p=212,yp=213,vp=214,Dl=0,Xr=1,Ul=2,zs=3,Nl=4,Fl=5,Ol=6,kl=7,Bl=0,bp=1,Mp=2,ji=0,Sp=1,wp=2,Tp=3,Ep=4,Ap=5,Cp=6,Rp=7,th="attached",Ip="detached",mh=300,js=301,Js=302,zl=303,Vl=304,jo=306,al=1e3,ms=1001,ll=1002,tn=1003,Pp=1004;var Jo=1005;var gn=1006,Hl=1007;var Ms=1008;var li=1009,gh=1010,xh=1011,qr=1012,Gl=1013,Ss=1014,Jn=1015,Yr=1016,Wl=1017,Xl=1018,Zr=1020,_h=35902,yh=35899,vh=1021,bh=1022,Bn=1023,Nr=1026,jr=1027,ql=1028,Yl=1029,Mh=1030,Zl=1031;var jl=1033,$o=33776,Ko=33777,Qo=33778,ea=33779,Jl=35840,$l=35841,Kl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,yc=36495,vc=36283,bc=36284,Mc=36285,Sc=36286;var Po=2300,cl=2301,sl=2302,nh=2400,ih=2401,sh=2402;var Lp=3200,Dp=3201;var Sh=0,Up=1,Ji="",Ut="srgb",Vs="srgb-linear",Lo="linear",ht="srgb";var Bs=7680;var rh=519,Np=512,Fp=513,Op=514,wh=515,kp=516,Bp=517,zp=518,Vp=519,oh=35044;var Th="300 es",ai=2e3,Do=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Au=Math.PI/180,ul=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function D1(n,e){return(n%e+e)%e}function Cu(n,e,t){return(1-t)*n+t*e}function Mo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],x=r[o+2],m=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=x,e[t+3]=m;return}if(d!==m||l!==h||c!==f||u!==x){let g=1-a,p=l*h+c*f+u*x+d*m,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,p*_);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let y=a*_;if(l=l*g+h*y,c=c*g+f*y,u=u*g+x*y,d=d*g+m*y,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*d+l*f-c*h,e[t+1]=l*x+u*h+c*d-a*f,e[t+2]=c*x+u*f+a*h-l*d,e[t+3]=u*x-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"YXZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"ZXY":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"ZYX":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"YZX":this._x=h*u*d+c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d-h*f*x;break;case"XZY":this._x=h*u*d-c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d+h*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ru=new U,bd=new nn,Ve=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],x=i[8],m=s[0],g=s[3],p=s[6],_=s[1],b=s[4],y=s[7],T=s[2],S=s[5],E=s[8];return r[0]=o*m+a*_+l*T,r[3]=o*g+a*b+l*S,r[6]=o*p+a*y+l*E,r[1]=c*m+u*_+d*T,r[4]=c*g+u*b+d*S,r[7]=c*p+u*y+d*E,r[2]=h*m+f*_+x*T,r[5]=h*g+f*b+x*S,r[8]=h*p+f*y+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,x=t*d+i*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=d*m,e[1]=(s*c-u*i)*m,e[2]=(a*i-s*o)*m,e[3]=h*m,e[4]=(u*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=f*m,e[7]=(i*l-c*t)*m,e[8]=(o*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Iu=new Ve;function Eh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hp(){let n=Uo("canvas");return n.style.display="block",n}var Md={};function Fr(n){n in Md||(Md[n]=!0,console.warn(n))}function Gp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Sd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U1(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:e,whitePoint:i,transfer:Lo,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var tt=U1();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Uo("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Uo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N1=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pu(s[o].image)):r.push(Pu(s[o]))}else r=Pu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F1=0,Lu=new U,xn=class n extends zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ms,s=ms,r=gn,o=Ms,a=Bn,l=li,c=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Jr(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case al:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case al:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=mh;xn.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],x=l[9],m=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(p+1)/2,S=(u+h)/4,E=(d+m)/4,C=(x+g)/4;return b>y&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=E/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=E/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-x)*(g-x)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(d-m)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new xn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends fl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},No=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Oa.subVectors(this.max,So),Mr.subVectors(e.a,So),Sr.subVectors(e.b,So),wr.subVectors(e.c,So),ls.subVectors(Sr,Mr),cs.subVectors(wr,Sr),Ns.subVectors(Mr,wr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ns.z,Ns.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ns.z,0,-Ns.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ns.y,Ns.x,0];return!Du(t,Mr,Sr,wr,Oa)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,Mr,Sr,wr,Oa))?!1:(ka.crossVectors(ls,cs),t=[ka.x,ka.y,ka.z],Du(t,Mr,Sr,wr,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],si=new U,Fa=new _n,Mr=new U,Sr=new U,wr=new U,ls=new U,cs=new U,Ns=new U,So=new U,Oa=new U,ka=new U,Fs=new U;function Du(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var O1=new _n,wo=new U,Uu=new U,yn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):O1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Uu)),this.expandByPoint(wo.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new U,Nu=new U,Ba=new U,us=new U,Fu=new U,za=new U,Ou=new U,Vi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nu.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),us.copy(this.origin).sub(Nu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=us.dot(this.direction),l=-us.dot(Ba),c=us.lengthSq(),u=Math.abs(1-o*o),d,h,f,x;if(u>0)if(d=o*l-a,h=o*a-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nu).addScaledVector(Ba,h),f}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){Fu.subVectors(t,e),za.subVectors(i,e),Ou.crossVectors(Fu,za);let o=this.direction.dot(Ou),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);let l=a*this.direction.dot(za.crossVectors(us,za));if(l<0)return null;let c=a*this.direction.dot(Fu.cross(us));if(c<0||l+c>o)return null;let u=-a*us.dot(Ou);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class n{constructor(e,t,i,s,r,o,a,l,c,u,d,h,f,x,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,f,x,m,g)}set(e,t,i,s,r,o,a,l,c,u,d,h,f,x,m,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=x,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,x=a*u,m=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=h-m*c,t[9]=-a*l,t[2]=m-h*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,x=c*u,m=c*d;t[0]=h+m*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=m+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,x=c*u,m=c*d;t[0]=h-m*a,t[4]=-o*d,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,x=a*u,m=a*d;t[0]=l*u,t[4]=x*c-f,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,x=a*l,m=a*c;t[0]=l*u,t[4]=m-h*d,t[8]=x*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+x,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*l,f=o*c,x=a*l,m=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k1,e,B1)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),hs.crossVectors(i,Un),hs.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),hs.crossVectors(i,Un)),hs.normalize(),Va.crossVectors(Un,hs),s[0]=hs.x,s[4]=Va.x,s[8]=Un.x,s[1]=hs.y,s[5]=Va.y,s[9]=Un.y,s[2]=hs.z,s[6]=Va.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],x=i[2],m=i[6],g=i[10],p=i[14],_=i[3],b=i[7],y=i[11],T=i[15],S=s[0],E=s[4],C=s[8],w=s[12],M=s[1],R=s[5],L=s[9],k=s[13],V=s[2],W=s[6],N=s[10],z=s[14],O=s[3],Z=s[7],ee=s[11],ce=s[15];return r[0]=o*S+a*M+l*V+c*O,r[4]=o*E+a*R+l*W+c*Z,r[8]=o*C+a*L+l*N+c*ee,r[12]=o*w+a*k+l*z+c*ce,r[1]=u*S+d*M+h*V+f*O,r[5]=u*E+d*R+h*W+f*Z,r[9]=u*C+d*L+h*N+f*ee,r[13]=u*w+d*k+h*z+f*ce,r[2]=x*S+m*M+g*V+p*O,r[6]=x*E+m*R+g*W+p*Z,r[10]=x*C+m*L+g*N+p*ee,r[14]=x*w+m*k+g*z+p*ce,r[3]=_*S+b*M+y*V+T*O,r[7]=_*E+b*R+y*W+T*Z,r[11]=_*C+b*L+y*N+T*ee,r[15]=_*w+b*k+y*z+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],x=e[3],m=e[7],g=e[11],p=e[15];return x*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*f-i*l*f)+m*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+g*(+t*c*d-t*a*f-r*o*d+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],x=e[12],m=e[13],g=e[14],p=e[15],_=d*g*c-m*h*c+m*l*f-a*g*f-d*l*p+a*h*p,b=x*h*c-u*g*c-x*l*f+o*g*f+u*l*p-o*h*p,y=u*m*c-x*d*c+x*a*f-o*m*f-u*a*p+o*d*p,T=x*d*l-u*m*l-x*a*h+o*m*h+u*a*g-o*d*g,S=t*_+i*b+s*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(m*h*r-d*g*r-m*s*f+i*g*f+d*s*p-i*h*p)*E,e[2]=(a*g*r-m*l*r+m*s*c-i*g*c-a*s*p+i*l*p)*E,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*f-i*l*f)*E,e[4]=b*E,e[5]=(u*g*r-x*h*r+x*s*f-t*g*f-u*s*p+t*h*p)*E,e[6]=(x*l*r-o*g*r-x*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*f+t*l*f)*E,e[8]=y*E,e[9]=(x*d*r-u*m*r-x*i*f+t*m*f+u*i*p-t*d*p)*E,e[10]=(o*m*r-x*a*r+x*i*c-t*m*c-o*i*p+t*a*p)*E,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*f-t*a*f)*E,e[12]=T*E,e[13]=(u*m*s-x*d*s+x*i*h-t*m*h-u*i*g+t*d*g)*E,e[14]=(x*a*s-o*m*s-x*i*l+t*m*l+o*i*g-t*a*g)*E,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,x=r*d,m=o*u,g=o*d,p=a*d,_=l*c,b=l*u,y=l*d,T=i.x,S=i.y,E=i.z;return s[0]=(1-(m+p))*T,s[1]=(f+y)*T,s[2]=(x-b)*T,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(h+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(x+b)*E,s[9]=(g-_)*E,s[10]=(1-(h+m))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let c=1/r,u=1/o,d=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ai,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),x,m;if(l)x=r/(o-r),m=o*r/(o-r);else if(a===ai)x=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Do)x=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ai,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),x,m;if(l)x=1/(o-r),m=o/(o-r);else if(a===ai)x=-2/(o-r),m=-(o+r)/(o-r);else if(a===Do)x=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new U,ri=new Xe,k1=new U(0,0,0),B1=new U(1,1,1),hs=new U,Va=new U,Un=new U,Td=new Xe,Ed=new nn,sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z1=0,Ad=new U,Er=new nn,Ui=new Xe,Ha=new U,To=new U,V1=new U,H1=new nn,Cd=new U(1,0,0),Rd=new U(0,1,0),Id=new U(0,0,1),Pd={type:"added"},G1={type:"removed"},Ar={type:"childadded",child:null},ku={type:"childremoved",child:null},It=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new sn,i=new nn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ve}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(To,Ha,this.up):Ui.lookAt(Ha,To,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Ui),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G1),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,V1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,H1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};It.DEFAULT_UP=new U(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new U,Ni=new U,Bu=new U,Fi=new U,Cr=new U,Rr=new U,Ld=new U,zu=new U,Vu=new U,Hu=new U,Gu=new rt,Wu=new rt,Xu=new rt,ps=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Ni.subVectors(i,t),Bu.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Ni),l=oi.dot(Bu),c=Ni.dot(Ni),u=Ni.dot(Bu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Gu.setScalar(0),Wu.setScalar(0),Xu.setScalar(0),Gu.fromBufferAttribute(e,t),Wu.fromBufferAttribute(e,i),Xu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gu,r.x),o.addScaledVector(Wu,r.y),o.addScaledVector(Xu,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Ni.subVectors(e,t),oi.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,i),Rr.subVectors(r,i),zu.subVectors(e,i);let l=Cr.dot(zu),c=Rr.dot(zu);if(l<=0&&c<=0)return t.copy(i);Vu.subVectors(e,s);let u=Cr.dot(Vu),d=Rr.dot(Vu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Cr,o);Hu.subVectors(e,r);let f=Cr.dot(Hu),x=Rr.dot(Hu);if(x>=0&&f<=x)return t.copy(r);let m=f*c-l*x;if(m<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Rr,a);let g=u*x-f*d;if(g<=0&&d-u>=0&&f-x>=0)return Ld.subVectors(r,s),a=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(Ld,a);let p=1/(g+m+h);return o=m*p,a=h*p,t.copy(i).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function qu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=D1(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=qu(o,r,e+1/3),this.g=qu(o,r,e),this.b=qu(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=Wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return tt.workingToColorSpace(an.copy(this),e),Math.round(Ke(an.r*255,0,255))*65536+Math.round(Ke(an.g*255,0,255))*256+Math.round(Ke(an.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ut){tt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Ga);let i=Cu(fs.h,Ga.h,t),s=Cu(fs.s,Ga.s,t),r=Cu(fs.l,Ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Re;Re.NAMES=Wp;var W1=0,Hi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Bi,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},En=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new U,Wa=new Ze,X1=0,Et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mo(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mo(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mo(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oh&&(e.usage=this.usage),e}};var xs=class extends Et{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Gi=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fo=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},q1=0,Zn=new Xe,Yu=new It,Ir=new U,Nn=new _n,Eo=new _n,Kt=new U,bt=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?Fo:Gi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Nn.min,Eo.min),Nn.expandByPoint(Kt),Kt.addVectors(Nn.max,Eo.max),Nn.expandByPoint(Kt)):(Nn.expandByPoint(Eo.min),Nn.expandByPoint(Eo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(Ir.fromBufferAttribute(e,c),Kt.add(Ir)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;let c=new U,u=new U,d=new U,h=new Ze,f=new Ze,x=new Ze,m=new U,g=new U;function p(C,w,M){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),h.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,M),u.sub(c),d.sub(c),f.sub(h),x.sub(h);let R=1/(f.x*x.y-x.x*f.y);isFinite(R)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(R),a[C].add(m),a[w].add(m),a[M].add(m),l[C].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){let M=_[C],R=M.start,L=M.count;for(let k=R,V=R+L;k<V;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new U,y=new U,T=new U,S=new U;function E(C){T.fromBufferAttribute(s,C),S.copy(T);let w=a[C];b.copy(w),b.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(S,w);let R=y.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,R)}for(let C=0,w=_.length;C<w;++C){let M=_[C],R=M.start,L=M.count;for(let k=R,V=R+L;k<V;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let h=0,f=e.count;h<f;h+=3){let x=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,x=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let p=0;p<u;p++)h[x++]=c[f++]}return new Et(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new Xe,Os=new Vi,Xa=new yn,Ud=new U,qa=new U,Ya=new U,Za=new U,Zu=new U,ja=new U,Nd=new U,Ja=new U,ft=class extends It{constructor(e=new bt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Zu.fromBufferAttribute(d,e),o?ja.addScaledVector(Zu,u):ja.addScaledVector(Zu.sub(t),u))}t.add(ja)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Xa.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Xa,Ud)===null||Os.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,m=h.length;x<m;x++){let g=h[x],p=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=b;y<T;y+=3){let S=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=$a(this,p,e,i,c,u,d,S,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=x,p=m;g<p;g+=3){let _=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=$a(this,o,e,i,c,u,d,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,m=h.length;x<m;x++){let g=h[x],p=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=b;y<T;y+=3){let S=y,E=y+1,C=y+2;s=$a(this,p,e,i,c,u,d,S,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=x,p=m;g<p;g+=3){let _=g,b=g+1,y=g+2;s=$a(this,o,e,i,c,u,d,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Y1(n,e,t,i,s,r,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ki,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:n}}function $a(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,Za);let u=Y1(n,e,t,i,qa,Ya,Za,Nd);if(u){let d=new U;ps.getBarycoord(Nd,qa,Ya,Za,d),s&&(u.uv=ps.getInterpolatedAttribute(s,a,l,c,d,new Ze)),r&&(u.uv1=ps.getInterpolatedAttribute(r,a,l,c,d,new Ze)),o&&(u.normal=ps.getInterpolatedAttribute(o,a,l,c,d,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new U,materialIndex:0};ps.getNormal(qa,Ya,Za,h.normal),u.face=h,u.barycoord=d}return u}var An=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function x(m,g,p,_,b,y,T,S,E,C,w){let M=y/E,R=T/C,L=y/2,k=T/2,V=S/2,W=E+1,N=C+1,z=0,O=0,Z=new U;for(let ee=0;ee<N;ee++){let ce=ee*R-k;for(let j=0;j<W;j++){let ie=j*M-L;Z[m]=ie*_,Z[g]=ce*b,Z[p]=V,c.push(Z.x,Z.y,Z.z),Z[m]=0,Z[g]=0,Z[p]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(j/E),d.push(1-ee/C),z+=1}}for(let ee=0;ee<C;ee++)for(let ce=0;ce<E;ce++){let j=h+ce+W*ee,ie=h+ce+W*(ee+1),xe=h+(ce+1)+W*(ee+1),ue=h+(ce+1)+W*ee;l.push(j,ie,ue),l.push(ie,xe,ue),O+=6}a.addGroup(f,O,w),f+=O,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function Z1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ah(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Xp={clone:$s,merge:cn},j1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Oo=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new U,Fd=new Ze,Od=new Ze,mn=class extends Oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Od),t.subVectors(Od,Fd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Au*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Lr=1,pl=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Pr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new mn(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new mn(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new mn(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let l=new mn(Pr,Lr,e,t);l.layers=this.layers,this.add(l);let c=new mn(Pr,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Do)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ko=class extends xn{constructor(e=[],t=js,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Ms&&(t.minFilter=gn),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Nt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},$1={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,i),p=this._getHandJoint(c,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&h>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Hs=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var kd=new U,Bd=new rt,zd=new rt,K1=new U,Vd=new Xe,Ka=new U,ju=new yn,Hd=new Xe,Ju=new Vi,Bo=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ka),this.boundingSphere.expandByPoint(Ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(s),e.ray.intersectsSphere(ju)!==!1&&(Hd.copy(s).invert(),Ju.copy(e.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&Ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,e),zd.fromBufferAttribute(s.attributes.skinWeight,e),kd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=zd.getComponent(r);if(o!==0){let a=Bd.getComponent(r);Vd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(K1.copy(kd).applyMatrix4(Vd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends xn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=tn,u=tn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new Xe,Q1=new Xe,zo=class n{constructor(e=[],t=[]){this.uuid=Jr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Q1;Gd.multiplyMatrices(a,t[r]),Gd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wi(t,e,e,Bn,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zr),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Vr=class extends Et{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Xe,Wd=new Xe,Qa=[],Xd=new _n,eg=new Xe,Ao=new ft,Co=new yn,Xi=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Xd.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Co.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Wd.multiplyMatrices(i,Dr),Ao.matrixWorld=Wd,Ao.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,ql,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$u=new U,tg=new U,ng=new Ve,jn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$u.subVectors(i,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($u),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ng.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new yn,ig=new Ze(.5,.5),el=new U,_s=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],x=r[8],m=r[9],g=r[10],p=r[11],_=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,p-x,T-_).normalize(),s[1].setComponents(c+o,f+u,p+x,T+_).normalize(),s[2].setComponents(c+a,f+d,p+m,T+b).normalize(),s[3].setComponents(c-a,f-d,p-m,T-b).normalize(),i)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,f-h,p-g,T-y).normalize();else if(s[4].setComponents(c-l,f-h,p-g,T-y).normalize(),t===ai)s[5].setComponents(c+l,f+h,p+g,T+y).normalize();else if(t===Do)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=ig.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new U,xl=new U,qd=new Xe,Ro=new Vi,tl=new yn,Ku=new U,Yd=new U,_l=class extends It{constructor(e=new bt,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)gl.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;qd.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let m=f,g=x-1;m<g;m+=c){let p=u.getX(m),_=u.getX(m+1),b=nl(this,e,Ro,l,p,_,m);b&&t.push(b)}if(this.isLineLoop){let m=u.getX(x-1),g=u.getX(f),p=nl(this,e,Ro,l,m,g,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let m=f,g=x-1;m<g;m+=c){let p=nl(this,e,Ro,l,m,m+1,m);p&&t.push(p)}if(this.isLineLoop){let m=nl(this,e,Ro,l,x-1,f,x-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(gl.fromBufferAttribute(a,s),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,xl,Ku,Yd)>i)return;Ku.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ku);if(!(c<e.near||c>e.far))return{distance:c,point:Yd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Zd=new U,jd=new U,Hr=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Zd.fromBufferAttribute(t,s),jd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zd.distanceTo(jd);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends xn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xs=class extends xn{constructor(e,t,i=Ss,s,r,o,a=tn,l=tn,c,u=Nr,d=1){if(u!==Nr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vo=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var On=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],x=0,m=[],g=i/2,p=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function _(){let y=new U,T=new U,S=0,E=(t-e)/i;for(let C=0;C<=r;C++){let w=[],M=C/r,R=M*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,V=k*l+a,W=Math.sin(V),N=Math.cos(V);T.x=R*W,T.y=-M*i+g,T.z=R*N,d.push(T.x,T.y,T.z),y.set(W,E,N).normalize(),h.push(y.x,y.y,y.z),f.push(k,1-M),w.push(x++)}m.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let M=m[w][C],R=m[w+1][C],L=m[w+1][C+1],k=m[w][C+1];(e>0||w!==0)&&(u.push(M,R,k),S+=3),(t>0||w!==r-1)&&(u.push(R,L,k),S+=3)}c.addGroup(p,S,0),p+=S}function b(y){let T=x,S=new Ze,E=new U,C=0,w=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,g*M,0),h.push(0,M,0),f.push(.5,.5),x++;let R=x;for(let L=0;L<=s;L++){let V=L/s*l+a,W=Math.cos(V),N=Math.sin(V);E.x=w*N,E.y=g*M,E.z=w*W,d.push(E.x,E.y,E.z),h.push(0,M,0),S.x=W*.5+.5,S.y=N*.5*M+.5,f.push(S.x,S.y),x++}for(let L=0;L<s;L++){let k=T+L,V=R+L;y===!0?u.push(V,V+1,k):u.push(V+1,V,k),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new U,y=new U,T=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],y),f(t[S+2],T),l(b,y,T,_)}function l(_,b,y,T){let S=T+1,E=[];for(let C=0;C<=S;C++){E[C]=[];let w=_.clone().lerp(y,C/S),M=b.clone().lerp(y,C/S),R=S-C;for(let L=0;L<=R;L++)L===0&&C===S?E[C][L]=w:E[C][L]=w.clone().lerp(M,L/R)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let M=Math.floor(w/2);w%2===0?(h(E[C][M+1]),h(E[C+1][M]),h(E[C][M])):(h(E[C][M+1]),h(E[C+1][M+1]),h(E[C+1][M]))}}function c(_){let b=new U;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let _=new U;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=g(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(y,1-T)}x(),d()}function d(){for(let _=0;_<o.length;_+=6){let b=o[_+0],y=o[_+2],T=o[_+4],S=Math.max(b,y,T),E=Math.min(b,y,T);S>.9&&E<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function x(){let _=new U,b=new U,y=new U,T=new U,S=new Ze,E=new Ze,C=new Ze;for(let w=0,M=0;w<r.length;w+=9,M+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(_).add(b).add(y).divideScalar(3);let R=g(T);m(S,M+0,_,R),m(E,M+2,b,R),m(C,M+4,y,R)}}function m(_,b,y,T){T<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Gr=class n extends Ho{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Go=class n extends Ho{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ln=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],x=[],m=[],g=[];for(let p=0;p<u;p++){let _=p*h-o;for(let b=0;b<c;b++){let y=b*d-r;x.push(y,-_,0),m.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let b=_+c*p,y=_+c*(p+1),T=_+1+c*(p+1),S=_+1+c*p;f.push(b,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new U,h=new U,f=[],x=[],m=[],g=[];for(let p=0;p<=i;p++){let _=[],b=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;d.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),x.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),g.push(S+y,1-b),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let b=u[p][_+1],y=u[p][_],T=u[p+1][_],S=u[p+1][_+1];(p!==0||o>0)&&f.push(b,y,S),(p!==i-1||l<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ys=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new U,d=new U,h=new U;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let m=x/s*r,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(m),d.y=(e+t*Math.cos(g))*Math.sin(m),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let m=(s+1)*f+x-1,g=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,_=(s+1)*f+x;o.push(m,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bi=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=e,a=2*t-i;break;case sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,l=2*i-t;break;case sh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),m=x*x,g=m*x,p=-h*g+2*h*m-h*x,_=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*x+1,b=(-1-f)*g+(1.5+f)*m+.5*x,y=f*g-f*m;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+_*o[c+T]+b*o[l+T]+y*o[d+T];return r}},Ml=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Sl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&sg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let x=0;x!==i;++x){let m=t[d+x];if(m!==t[h+x]||m!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=cl;var vs=class extends kn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Po;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};wl.prototype.ValueTypeName="color";var Tl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Tl.prototype.ValueTypeName="number";var El=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wo=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends kn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Po;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Al.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qp=new Cl,Rl=class{constructor(e){this.manager=e!==void 0?e:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qi=class extends Wr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qu=new Xe,Jd=new U,$d=new U,Il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),Qu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kd=new Xe,Io=new U,eh=new U,ah=class extends Il{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),i.position.copy(Io),eh.copy(i.position),eh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(eh),i.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),Kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd,i.coordinateSystem,i.reversedDepth)}},Xo=class extends Wr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yi=class extends Oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Il{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ch="\\[\\]\\.:\\/",rg=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",og="[^"+Ch.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",Rh),lg=/(WCOD+)?/.source.replace("WCOD",og),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),hg=new RegExp("^"+ag+lg+cg+ug+"$"),fg=["material","materials","bones","map"],ch=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=ch;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cM=new Float32Array(1);var Qd=new Xe,qo=class{constructor(e,t,i=0,s=1/0){this.ray=new Vi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,i=[]){return uh(e,this,i,t),i.sort(ep),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)uh(e[s],this,i,t);return i.sort(ep),i}};function ep(n,e){return n.distance-e.distance}function uh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)uh(r[o],e,t,!0)}}var Yo=class extends Hr{constructor(e=10,t=10,i=4473924,s=8947848){i=new Re(i),s=new Re(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,f=0,x=-a;h<=t;h++,x+=o){l.push(-a,0,x,a,0,x),l.push(x,0,-a,x,0,a);let m=h===r?i:s;m.toArray(c,f),f+=3,m.toArray(c,f),f+=3,m.toArray(c,f),f+=3,m.toArray(c,f),f+=3}let u=new bt;u.setAttribute("position",new at(l,3)),u.setAttribute("color",new at(c,3));let d=new Gs({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ih(n,e,t,i){let s=dg(i);switch(t){case vh:return n*e;case ql:return n*e/s.components*s.byteLength;case Yl:return n*e/s.components*s.byteLength;case Mh:return n*e*2/s.components*s.byteLength;case Zl:return n*e*2/s.components*s.byteLength;case bh:return n*e*3/s.components*s.byteLength;case Bn:return n*e*4/s.components*s.byteLength;case jl:return n*e*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:case Ql:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case Kl:return Math.max(n,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xc:case _c:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(n){switch(n){case li:case gh:return{byteLength:1,components:1};case qr:case xh:case Yr:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Ss:case Gl:case Jn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vg(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,x)=>f.start-x.start);let h=0;for(let f=1;f<d.length;f++){let x=d[h],m=d[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,d[h]=m)}d.length=h+1;for(let f=0,x=d.length;f<x;f++){let m=d[f];n.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ng=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ix=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,A_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,R_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,V_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,X_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,K_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:bg,alphahash_pars_fragment:Mg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Cg,batching_pars_vertex:Rg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Lg,bsdfs:Dg,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Bg,color_fragment:zg,color_pars_fragment:Vg,color_pars_vertex:Hg,color_vertex:Gg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:jg,emissivemap_pars_fragment:Jg,colorspace_fragment:$g,colorspace_pars_fragment:Kg,envmap_fragment:Qg,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ox,fog_pars_fragment:ax,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:hx,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:vx,lights_fragment_maps:bx,lights_fragment_end:Mx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ex,map_fragment:Ax,map_pars_fragment:Cx,map_particle_fragment:Rx,map_particle_pars_fragment:Ix,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Ux,morphnormal_vertex:Nx,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:kx,normal_fragment_maps:Bx,normal_pars_fragment:zx,normal_pars_vertex:Vx,normal_vertex:Hx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:Zx,packing:jx,premultiplied_alpha_fragment:Jx,project_vertex:$x,dithering_fragment:Kx,dithering_pars_fragment:Qx,roughnessmap_fragment:e_,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:r_,skinbase_vertex:o_,skinning_pars_vertex:a_,skinning_vertex:l_,skinnormal_vertex:c_,specularmap_fragment:u_,specularmap_pars_fragment:h_,tonemapping_fragment:f_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:x_,uv_vertex:__,worldpos_vertex:y_,background_vert:v_,background_frag:b_,backgroundCube_vert:M_,backgroundCube_frag:S_,cube_vert:w_,cube_frag:T_,depth_vert:E_,depth_frag:A_,distanceRGBA_vert:C_,distanceRGBA_frag:R_,equirect_vert:I_,equirect_frag:P_,linedashed_vert:L_,linedashed_frag:D_,meshbasic_vert:U_,meshbasic_frag:N_,meshlambert_vert:F_,meshlambert_frag:O_,meshmatcap_vert:k_,meshmatcap_frag:B_,meshnormal_vert:z_,meshnormal_frag:V_,meshphong_vert:H_,meshphong_frag:G_,meshphysical_vert:W_,meshphysical_frag:X_,meshtoon_vert:q_,meshtoon_frag:Y_,points_vert:Z_,points_frag:j_,shadow_vert:J_,shadow_frag:$_,sprite_vert:K_,sprite_frag:Q_},be={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},wi={basic:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:cn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:cn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:cn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:cn([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:cn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:cn([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:cn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:cn([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:cn([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:cn([be.lights,be.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wi.physical={uniforms:cn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var wc={r:0,b:0,g:0},Ks=new sn,ey=new Xe;function ty(n,e,t,i,s,r,o){let a=new Re(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function x(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function m(b){let y=!1,T=x(b);T===null?p(a,l):T&&T.isColor&&(p(T,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,y){let T=x(y);T&&(T.isCubeTexture||T.mapping===jo)?(u===void 0&&(u=new ft(new An(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:$s(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ks.copy(y.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(Ks)),u.material.toneMapped=tt.getTransfer(T.colorSpace)!==ht,(d!==T||h!==T.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ft(new ln(2,2),new Fn({name:"BackgroundMaterial",uniforms:$s(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=tt.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(wc,Ah(n)),i.buffers.color.setClear(wc.r,wc.g,wc.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:m,addToRenderList:g,dispose:_}}function ny(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(M,R,L,k,V){let W=!1,N=d(k,L,R);r!==N&&(r=N,c(r.object)),W=f(M,k,L,V),W&&x(M,k,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(M,R,L,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,R,L){let k=L.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let W=V[R.id];W===void 0&&(W={},V[R.id]=W);let N=W[k];return N===void 0&&(N=h(l()),W[k]=N),N}function h(M){let R=[],L=[],k=[];for(let V=0;V<t;V++)R[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,R,L,k){let V=r.attributes,W=R.attributes,N=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let ee=V[O],ce=W[O];if(ce===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ee===void 0||ee.attribute!==ce||ce&&ee.data!==ce.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function x(M,R,L,k){let V={},W=R.attributes,N=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let ee=W[O];ee===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));let ce={};ce.attribute=ee,ee&&ee.data&&(ce.data=ee.data),V[O]=ce,N++}r.attributes=V,r.attributesNum=N,r.index=k}function m(){let M=r.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){let L=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;L[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),V[M]!==R&&(n.vertexAttribDivisor(M,R),V[M]=R)}function _(){let M=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==M[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function b(M,R,L,k,V,W,N){N===!0?n.vertexAttribIPointer(M,R,L,V,W):n.vertexAttribPointer(M,R,L,k,V,W)}function y(M,R,L,k){m();let V=k.attributes,W=L.getAttributes(),N=R.defaultAttributeValues;for(let z in W){let O=W[z];if(O.location>=0){let Z=V[z];if(Z===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let ee=Z.normalized,ce=Z.itemSize,j=e.get(Z);if(j===void 0)continue;let ie=j.buffer,xe=j.type,ue=j.bytesPerElement,Y=xe===n.INT||xe===n.UNSIGNED_INT||Z.gpuType===Gl;if(Z.isInterleavedBufferAttribute){let K=Z.data,re=K.stride,ae=Z.offset;if(K.isInstancedInterleavedBuffer){for(let Q=0;Q<O.locationSize;Q++)p(O.location+Q,K.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<O.locationSize;Q++)g(O.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Q=0;Q<O.locationSize;Q++)b(O.location+Q,ce/O.locationSize,xe,ee,re*ue,(ae+ce/O.locationSize*Q)*ue,Y)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,Z.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<O.locationSize;K++)g(O.location+K);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let K=0;K<O.locationSize;K++)b(O.location+K,ce/O.locationSize,xe,ee,ce*ue,ce/O.locationSize*K*ue,Y)}}else if(N!==void 0){let ee=N[z];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(O.location,ee);break;case 3:n.vertexAttrib3fv(O.location,ee);break;case 4:n.vertexAttrib4fv(O.location,ee);break;default:n.vertexAttrib1fv(O.location,ee)}}}}_()}function T(){C();for(let M in i){let R=i[M];for(let L in R){let k=R[L];for(let V in k)u(k[V].object),delete k[V];delete R[L]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let L in R){let k=R[L];for(let V in k)u(k[V].object),delete k[V];delete R[L]}delete i[M.id]}function E(M){for(let R in i){let L=i[R];if(L[M.id]===void 0)continue;let k=L[M.id];for(let V in k)u(k[V].object),delete k[V];delete L[M.id]}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function iy(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],u[x],h[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m]*h[m];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Bn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==li&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Jn&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function ry(n){let e=this,t=null,i=0,s=!1,r=!1,o=new jn,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,b=_*4,y=p.clippingState||null;l.value=y,y=u(x,h,b,f);for(let T=0;T!==b;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,x){let m=d!==null?d.length:0,g=null;if(m!==0){if(g=l.value,x!==!0||g===null){let p=f+m*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==m;++b,y+=4)o.copy(d[b]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function oy(n){let e=new WeakMap;function t(o,a){return a===zl?o.mapping=js:a===Vl&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===Vl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Kr=4,Yp=[.125,.215,.35,.446,.526,.582],tr=20,Ph=new Yi,Zp=new Re,Lh=null,Dh=0,Uh=0,Nh=!1,er=(1+Math.sqrt(5))/2,$r=1/er,jp=[new U(-er,$r,0),new U(er,$r,0),new U(-$r,0,er),new U($r,0,er),new U(0,er,-$r),new U(0,er,$r),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ay=new U,Ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ay}=r;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Dh,Uh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,Tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Yr,format:Bn,colorSpace:Vs,depthBuffer:!1},s=Jp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ly(r)),this._blurMaterial=cy(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,i,s,r){let l=new mn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Zp),d.toneMapping=ji,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let m=new En({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new ft(new An,m),p=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,p=!0):(m.color.copy(Zp),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let T=this._cubeSize;Tc(s,y*T,b>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===js||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Tc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ph)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jp[(s-r-1)%jp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ft(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*tr-1),m=r/x,g=isFinite(r)?1+Math.floor(u*m):tr;g>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${tr}`);let p=[],_=0;for(let E=0;E<tr;++E){let C=E/m,w=Math.exp(-C*C/2);p.push(w),E===0?_+=w:E<g&&(_+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:b}=this;h.dTheta.value=x,h.mipInt.value=b-i;let y=this._sizeLods[s],T=3*y*(s>b-Kr?s-b+Kr:0),S=4*(this._cubeSize-y);Tc(t,T,S,3*y,2*y),l.setRenderTarget(t),l.render(d,Ph)}};function ly(n){let e=[],t=[],i=[],s=n,r=n-Kr+1+Yp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Kr?l=Yp[o-n+Kr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,x=6,m=3,g=2,p=1,_=new Float32Array(m*x*f),b=new Float32Array(g*x*f),y=new Float32Array(p*x*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,C=S>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(w,m*x*S),b.set(h,g*x*S);let M=[S,S,S,S,S,S];y.set(M,p*x*S)}let T=new bt;T.setAttribute("position",new Et(_,m)),T.setAttribute("uv",new Et(b,g)),T.setAttribute("faceIndex",new Et(y,p)),e.push(T),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jp(n,e,t){let i=new Tn(n,e,t);return i.texture.mapping=jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cy(n,e,t){let i=new Float32Array(tr),s=new U(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function $p(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Kp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function uy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===zl||l===Vl,u=l===js||l===Js;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ac(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Ac(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function hy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fy(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,x=d.attributes.position,m=0;if(f!==null){let _=f.array;m=f.version;for(let b=0,y=_.length;b<y;b+=3){let T=_[b+0],S=_[b+1],E=_[b+2];h.push(T,S,S,E,E,T)}}else if(x!==void 0){let _=x.array;m=x.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let T=b+0,S=b+1,E=b+2;h.push(T,S,S,E,E,T)}}else return;let g=new(Eh(h)?Fo:Gi)(h,1);g.version=m;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function dy(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,h*o,x),t.update(f,i,x))}function u(h,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,x);let g=0;for(let p=0;p<x;p++)g+=f[p];t.update(g,i,1)}function d(h,f,x,m){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,m,0,x);let p=0;for(let _=0;_<x;_++)p+=f[_]*m[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function my(n,e,t){let i=new WeakMap,s=new rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),x===!0&&(b=2),m===!0&&(b=3);let y=a.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*d),E=new No(S,y,T,d);E.type=Jn,E.needsUpdate=!0;let C=b*4;for(let M=0;M<d;M++){let R=g[M],L=p[M],k=_[M],V=y*T*4*M;for(let W=0;W<R.count;W++){let N=W*C;f===!0&&(s.fromBufferAttribute(R,W),S[V+N+0]=s.x,S[V+N+1]=s.y,S[V+N+2]=s.z,S[V+N+3]=0),x===!0&&(s.fromBufferAttribute(L,W),S[V+N+4]=s.x,S[V+N+5]=s.y,S[V+N+6]=s.z,S[V+N+7]=0),m===!0&&(s.fromBufferAttribute(k,W),S[V+N+8]=s.x,S[V+N+9]=s.y,S[V+N+10]=s.z,S[V+N+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:E,size:new Ze(y,T)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function gy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xm=new xn,Qp=new Xs(1,1),_m=new No,ym=new dl,vm=new ko,em=[],tm=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rc(n,e){let t=tm[e];t===void 0&&(t=new Int32Array(e),tm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function by(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),Wt(t,i)}}function My(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),Wt(t,i)}}function Sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),Wt(t,i)}}function wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function Cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Ly(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=wh,r=Qp):r=xm,t.setTexture2D(e||r,s)}function Dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ym,s)}function Uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vm,s)}function Ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_m,s)}function Fy(n){switch(n){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return vy;case 35674:return by;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ey;case 35669:case 35673:return Ay;case 5125:return Cy;case 36294:return Ry;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Oy(n,e){n.uniform1fv(this.addr,e)}function ky(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function By(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function zy(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function Vy(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hy(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gy(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wy(n,e){n.uniform1iv(this.addr,e)}function Xy(n,e){n.uniform2iv(this.addr,e)}function qy(n,e){n.uniform3iv(this.addr,e)}function Yy(n,e){n.uniform4iv(this.addr,e)}function Zy(n,e){n.uniform1uiv(this.addr,e)}function jy(n,e){n.uniform2uiv(this.addr,e)}function Jy(n,e){n.uniform3uiv(this.addr,e)}function $y(n,e){n.uniform4uiv(this.addr,e)}function Ky(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xm,r[o])}function Qy(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ym,r[o])}function ev(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vm,r[o])}function tv(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_m,r[o])}function nv(n){switch(n){case 5126:return Oy;case 35664:return ky;case 35665:return By;case 35666:return zy;case 35674:return Vy;case 35675:return Hy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return jy;case 36295:return Jy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fy(t.type)}},kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nv(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function rm(n,e){n.seq.push(e),n.map[e.id]=e}function iv(n,e,t){let i=n.name,s=i.length;for(Fh.lastIndex=0;;){let r=Fh.exec(i),o=Fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rm(t,c===void 0?new Oh(a,n,e):new kh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Bh(a),rm(t,d)),t=d}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);iv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function om(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sv=37297,rv=0;function ov(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var am=new Ve;function av(n){tt._getMatrix(am,tt.workingColorSpace,n);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Lo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ov(n.getShaderSource(e),a)}else return r}function lv(n,e){let t=av(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cv(n,e){let t;switch(e){case Sp:t="Linear";break;case wp:t="Reinhard";break;case Tp:t="Cineon";break;case Ep:t="ACESFilmic";break;case Cp:t="AgX";break;case Rp:t="Neutral";break;case Ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new U;function uv(){tt.getLuminanceCoefficients(Ec);let n=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function fv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ta(n){return n!==""}function cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function um(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(n){return n.replace(pv,gv)}var mv=new Map;function gv(n,e){let t=Ye[e];if(t===void 0){let i=mv.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(xv,_v)}function _v(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function vv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Js:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function Mv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case Mp:e="ENVMAP_BLENDING_ADD";break}return e}function Sv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=yv(t),c=vv(t),u=bv(t),d=Mv(t),h=Sv(t),f=hv(t),x=fv(r),m=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ta).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(g=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ji?cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,lv("linearToOutputTexel",t.outputColorSpace),uv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=zh(o),o=cm(o,t),o=um(o,t),a=zh(a),a=cm(a,t),a=um(a,t),o=hm(o),a=hm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+o,y=_+p+a,T=om(s,s.VERTEX_SHADER,b),S=om(s,s.FRAGMENT_SHADER,y);s.attachShader(m,T),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(S)||"",W=L.trim(),N=k.trim(),z=V.trim(),O=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,S);else{let ee=lm(s,T,"vertex"),ce=lm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+ee+`
`+ce)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||z==="")&&(Z=!1);Z&&(R.diagnostics={runnable:O,programLog:W,vertexShader:{log:N,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(S),C=new Qr(s,m),w=dv(s,m)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,sv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=S,this}var Tv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hh(e),t.set(e,i)),i}},Hh=class{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}};function Ev(n,e,t,i,s,r,o){let a=new kr,l=new Vh,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,R,L,k){let V=L.fog,W=k.geometry,N=w.isMeshStandardMaterial?L.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||N),O=z&&z.mapping===jo?z.image.height:null,Z=x[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ce=ee!==void 0?ee.length:0,j=0;W.morphAttributes.position!==void 0&&(j=1),W.morphAttributes.normal!==void 0&&(j=2),W.morphAttributes.color!==void 0&&(j=3);let ie,xe,ue,Y;if(Z){let ct=wi[Z];ie=ct.vertexShader,xe=ct.fragmentShader}else ie=w.vertexShader,xe=w.fragmentShader,l.update(w),ue=l.getVertexShaderID(w),Y=l.getFragmentShaderID(w);let K=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),ae=k.isInstancedMesh===!0,Q=k.isBatchedMesh===!0,ne=!!w.map,We=!!w.matcap,D=!!z,nt=!!w.aoMap,Ie=!!w.lightMap,Se=!!w.bumpMap,he=!!w.normalMap,Je=!!w.displacementMap,we=!!w.emissiveMap,Be=!!w.metalnessMap,Pt=!!w.roughnessMap,gt=w.anisotropy>0,I=w.clearcoat>0,v=w.dispersion>0,P=w.iridescence>0,F=w.sheen>0,X=w.transmission>0,H=gt&&!!w.anisotropyMap,se=I&&!!w.clearcoatMap,te=I&&!!w.clearcoatNormalMap,ge=I&&!!w.clearcoatRoughnessMap,fe=P&&!!w.iridescenceMap,le=P&&!!w.iridescenceThicknessMap,_e=F&&!!w.sheenColorMap,De=F&&!!w.sheenRoughnessMap,Le=!!w.specularMap,ve=!!w.specularColorMap,He=!!w.specularIntensityMap,B=X&&!!w.transmissionMap,me=X&&!!w.thicknessMap,ye=!!w.gradientMap,Ae=!!w.alphaMap,de=w.alphaTest>0,oe=!!w.alphaHash,Pe=!!w.extensions,Ge=ji;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let xt={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:ie,fragmentShader:xe,defines:w.defines,customVertexShaderID:ue,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Q,batchingColor:Q&&k._colorsTexture!==null,instancing:ae,instancingColor:ae&&k.instanceColor!==null,instancingMorph:ae&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vs,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:We,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:O,aoMap:nt,lightMap:Ie,bumpMap:Se,normalMap:he,displacementMap:h&&Je,emissiveMap:we,normalMapObjectSpace:he&&w.normalMapType===Up,normalMapTangentSpace:he&&w.normalMapType===Sh,metalnessMap:Be,roughnessMap:Pt,anisotropy:gt,anisotropyMap:H,clearcoat:I,clearcoatMap:se,clearcoatNormalMap:te,clearcoatRoughnessMap:ge,dispersion:v,iridescence:P,iridescenceMap:fe,iridescenceThicknessMap:le,sheen:F,sheenColorMap:_e,sheenRoughnessMap:De,specularMap:Le,specularColorMap:ve,specularIntensityMap:He,transmission:X,transmissionMap:B,thicknessMap:me,gradientMap:ye,opaque:w.transparent===!1&&w.blending===Bi&&w.alphaToCoverage===!1,alphaMap:Ae,alphaTest:de,alphaHash:oe,combine:w.combine,mapUv:ne&&m(w.map.channel),aoMapUv:nt&&m(w.aoMap.channel),lightMapUv:Ie&&m(w.lightMap.channel),bumpMapUv:Se&&m(w.bumpMap.channel),normalMapUv:he&&m(w.normalMap.channel),displacementMapUv:Je&&m(w.displacementMap.channel),emissiveMapUv:we&&m(w.emissiveMap.channel),metalnessMapUv:Be&&m(w.metalnessMap.channel),roughnessMapUv:Pt&&m(w.roughnessMap.channel),anisotropyMapUv:H&&m(w.anisotropyMap.channel),clearcoatMapUv:se&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(w.sheenRoughnessMap.channel),specularMapUv:Le&&m(w.specularMap.channel),specularColorMapUv:ve&&m(w.specularColorMap.channel),specularIntensityMapUv:He&&m(w.specularIntensityMap.channel),transmissionMapUv:B&&m(w.transmissionMap.channel),thicknessMapUv:me&&m(w.thicknessMap.channel),alphaMapUv:Ae&&m(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(he||gt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(ne||Ae),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&tt.getTransfer(w.map.colorSpace)===ht,decodeVideoTextureEmissive:we&&w.emissiveMap.isVideoTexture===!0&&tt.getTransfer(w.emissiveMap.colorSpace)===ht,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Si,flipSided:w.side===vn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&w.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(M,w),b(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=x[w.type],R;if(M){let L=wi[M];R=Xp.clone(L.uniforms)}else R=w.uniforms;return R}function T(w,M){let R;for(let L=0,k=u.length;L<k;L++){let V=u[L];if(V.cacheKey===M){R=V,++R.usedTimes;break}}return R===void 0&&(R=new wv(n,M,w,r),u.push(R)),R}function S(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function E(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:C}}function Av(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,f,x,m,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=m,p.group=g),e++,p}function a(d,h,f,x,m,g){let p=o(d,h,f,x,m,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,x,m,g){let p=o(d,h,f,x,m,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||Cv),i.length>1&&i.sort(h||dm),s.length>1&&s.sort(h||dm)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Rv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new pm,n.set(i,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Iv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Re};break;case"SpotLight":t={position:new U,direction:new U,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Pv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Lv=0;function Dv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Uv(n){let e=new Iv,t=Pv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Xe,o=new Xe;function a(c){let u=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,x=0,m=0,g=0,p=0,_=0,b=0,y=0,T=0,S=0,E=0;c.sort(Dv);for(let w=0,M=c.length;w<M;w++){let R=c[w],L=R.color,k=R.intensity,V=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*k,d+=L.g*k,h+=L.b*k;else if(R.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(R.sh.coefficients[N],k);E++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,O=t.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=R.shadow.matrix,_++}i.directional[f]=N,f++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(L).multiplyScalar(k),N.distance=V,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,i.spot[m]=N;let z=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,z.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[m]=z.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[m]=O,i.spotShadowMap[m]=W,y++}m++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(L).multiplyScalar(k),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=N,g++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let z=R.shadow,O=t.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=R.shadow.matrix,b++}i.point[x]=N,x++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(k),N.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=N,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==m||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=m,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,C.directionalLength=f,C.pointLength=x,C.spotLength=m,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=E,i.version=Lv++)}function l(c,u){let d=0,h=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let b=c[p];if(b.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function mm(n){let e=new Uv(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Nv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mm(n),e.set(s,[a])):r>=o.length?(a=new mm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kv(n,e,t){let i=new _s,s=new Ze,r=new Ze,o=new rt,a=new yl({depthPacking:Dp}),l=new vl,c={},u=t.maxTextureSize,d={[ki]:vn,[vn]:ki,[Si]:Si},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new bt;x.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ft(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(S,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Zi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==Mi&&this.type===Mi,V=p===Mi&&this.type!==Mi;for(let W=0,N=S.length;W<N;W++){let z=S[W],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();if(s.multiply(Z),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y)),O.map===null||k===!0||V===!0){let ce=this.type!==Mi?{minFilter:tn,magFilter:tn}:{};O.map!==null&&O.map.dispose(),O.map=new Tn(s.x,s.y,ce),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ee=O.getViewportCount();for(let ce=0;ce<ee;ce++){let j=O.getViewport(ce);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(o),O.updateMatrices(z,ce),i=O.getFrustum(),y(E,C,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Mi&&_(O,C),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,R)};function _(S,E){let C=e.update(m);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tn(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,C,h,m,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,C,f,m,null)}function b(S,E,C,w){let M=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=M.uuid,k=E.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let W=V[k];W===void 0&&(W=M.clone(),V[k]=W,E.addEventListener("dispose",T)),M=W}if(M.visible=E.visible,M.wireframe=E.wireframe,w===Mi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=C}return M}function y(S,E,C,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let k=e.update(S),V=S.material;if(Array.isArray(V)){let W=k.groups;for(let N=0,z=W.length;N<z;N++){let O=W[N],Z=V[O.materialIndex];if(Z&&Z.visible){let ee=b(S,Z,w,M);S.onBeforeShadow(n,S,E,C,k,ee,O),n.renderBufferDirect(C,null,k,ee,S,O),S.onAfterShadow(n,S,E,C,k,ee,O)}}}else if(V.visible){let W=b(S,V,w,M);S.onBeforeShadow(n,S,E,C,k,W,null),n.renderBufferDirect(C,null,k,W,S,null),S.onAfterShadow(n,S,E,C,k,W,null)}}let L=S.children;for(let k=0,V=L.length;k<V;k++)y(L[k],E,C,w,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let w=c[C],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Bv={[Dl]:Xr,[Ul]:Ol,[Nl]:kl,[zs]:Fl,[Xr]:Dl,[Ol]:Ul,[kl]:Nl,[Fl]:zs};function zv(n,e){function t(){let B=!1,me=new rt,ye=null,Ae=new rt(0,0,0,0);return{setMask:function(de){ye!==de&&!B&&(n.colorMask(de,de,de,de),ye=de)},setLocked:function(de){B=de},setClear:function(de,oe,Pe,Ge,xt){xt===!0&&(de*=Ge,oe*=Ge,Pe*=Ge),me.set(de,oe,Pe,Ge),Ae.equals(me)===!1&&(n.clearColor(de,oe,Pe,Ge),Ae.copy(me))},reset:function(){B=!1,ye=null,Ae.set(-1,0,0,0)}}}function i(){let B=!1,me=!1,ye=null,Ae=null,de=null;return{setReversed:function(oe){if(me!==oe){let Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),me=oe;let Ge=de;de=null,this.setClear(Ge)}},getReversed:function(){return me},setTest:function(oe){oe?K(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(oe){ye!==oe&&!B&&(n.depthMask(oe),ye=oe)},setFunc:function(oe){if(me&&(oe=Bv[oe]),Ae!==oe){switch(oe){case Dl:n.depthFunc(n.NEVER);break;case Xr:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=oe}},setLocked:function(oe){B=oe},setClear:function(oe){de!==oe&&(me&&(oe=1-oe),n.clearDepth(oe),de=oe)},reset:function(){B=!1,ye=null,Ae=null,de=null,me=!1}}}function s(){let B=!1,me=null,ye=null,Ae=null,de=null,oe=null,Pe=null,Ge=null,xt=null;return{setTest:function(ct){B||(ct?K(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(ct){me!==ct&&!B&&(n.stencilMask(ct),me=ct)},setFunc:function(ct,Ii,fi){(ye!==ct||Ae!==Ii||de!==fi)&&(n.stencilFunc(ct,Ii,fi),ye=ct,Ae=Ii,de=fi)},setOp:function(ct,Ii,fi){(oe!==ct||Pe!==Ii||Ge!==fi)&&(n.stencilOp(ct,Ii,fi),oe=ct,Pe=Ii,Ge=fi)},setLocked:function(ct){B=ct},setClear:function(ct){xt!==ct&&(n.clearStencil(ct),xt=ct)},reset:function(){B=!1,me=null,ye=null,Ae=null,de=null,oe=null,Pe=null,Ge=null,xt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],x=null,m=!1,g=null,p=null,_=null,b=null,y=null,T=null,S=null,E=new Re(0,0,0),C=0,w=!1,M=null,R=null,L=null,k=null,V=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=z>=2);let Z=null,ee={},ce=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),ie=new rt().fromArray(ce),xe=new rt().fromArray(j);function ue(B,me,ye,Ae){let de=new Uint8Array(4),oe=n.createTexture();n.bindTexture(B,oe),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ye;Pe++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(me+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return oe}let Y={};Y[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(zs),Se(!1),he(hh),K(n.CULL_FACE),nt(Zi);function K(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function re(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ae(B,me){return d[B]!==me?(n.bindFramebuffer(B,me),d[B]=me,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=me),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Q(B,me){let ye=f,Ae=!1;if(B){ye=h.get(me),ye===void 0&&(ye=[],h.set(me,ye));let de=B.textures;if(ye.length!==de.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Pe=de.length;oe<Pe;oe++)ye[oe]=n.COLOR_ATTACHMENT0+oe;ye.length=de.length,Ae=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ye)}function ne(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let We={[gs]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[rp]:n.FUNC_REVERSE_SUBTRACT};We[op]=n.MIN,We[ap]=n.MAX;let D={[lp]:n.ZERO,[cp]:n.ONE,[up]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[gp]:n.SRC_ALPHA_SATURATE,[pp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[mp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[xp]:n.CONSTANT_COLOR,[_p]:n.ONE_MINUS_CONSTANT_COLOR,[yp]:n.CONSTANT_ALPHA,[vp]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(B,me,ye,Ae,de,oe,Pe,Ge,xt,ct){if(B===Zi){m===!0&&(re(n.BLEND),m=!1);return}if(m===!1&&(K(n.BLEND),m=!0),B!==ip){if(B!==g||ct!==w){if((p!==gs||y!==gs)&&(n.blendEquation(n.FUNC_ADD),p=gs,y=gs),ct)switch(B){case Bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.ONE,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,b=null,T=null,S=null,E.set(0,0,0),C=0,g=B,w=ct}return}de=de||me,oe=oe||ye,Pe=Pe||Ae,(me!==p||de!==y)&&(n.blendEquationSeparate(We[me],We[de]),p=me,y=de),(ye!==_||Ae!==b||oe!==T||Pe!==S)&&(n.blendFuncSeparate(D[ye],D[Ae],D[oe],D[Pe]),_=ye,b=Ae,T=oe,S=Pe),(Ge.equals(E)===!1||xt!==C)&&(n.blendColor(Ge.r,Ge.g,Ge.b,xt),E.copy(Ge),C=xt),g=B,w=!1}function Ie(B,me){B.side===Si?re(n.CULL_FACE):K(n.CULL_FACE);let ye=B.side===vn;me&&(ye=!ye),Se(ye),B.blending===Bi&&B.transparent===!1?nt(Zi):nt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function he(B){B!==tp?(K(n.CULL_FACE),B!==R&&(B===hh?n.cullFace(n.BACK):B===np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),R=B}function Je(B){B!==L&&(N&&n.lineWidth(B),L=B)}function we(B,me,ye){B?(K(n.POLYGON_OFFSET_FILL),(k!==me||V!==ye)&&(n.polygonOffset(me,ye),k=me,V=ye)):re(n.POLYGON_OFFSET_FILL)}function Be(B){B?K(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function Pt(B){B===void 0&&(B=n.TEXTURE0+W-1),Z!==B&&(n.activeTexture(B),Z=B)}function gt(B,me,ye){ye===void 0&&(Z===null?ye=n.TEXTURE0+W-1:ye=Z);let Ae=ee[ye];Ae===void 0&&(Ae={type:void 0,texture:void 0},ee[ye]=Ae),(Ae.type!==B||Ae.texture!==me)&&(Z!==ye&&(n.activeTexture(ye),Z=ye),n.bindTexture(B,me||Y[B]),Ae.type=B,Ae.texture=me)}function I(){let B=ee[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function F(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(B){ie.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function De(B){xe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function Le(B,me){let ye=c.get(me);ye===void 0&&(ye=new WeakMap,c.set(me,ye));let Ae=ye.get(B);Ae===void 0&&(Ae=n.getUniformBlockIndex(me,B.name),ye.set(B,Ae))}function ve(B,me){let Ae=c.get(me).get(B);l.get(me)!==Ae&&(n.uniformBlockBinding(me,Ae,B.__bindingPointIndex),l.set(me,Ae))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,ee={},d={},h=new WeakMap,f=[],x=null,m=!1,g=null,p=null,_=null,b=null,y=null,T=null,S=null,E=new Re(0,0,0),C=0,w=!1,M=null,R=null,L=null,k=null,V=null,ie.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:re,bindFramebuffer:ae,drawBuffers:Q,useProgram:ne,setBlending:nt,setMaterial:Ie,setFlipSided:Se,setCullFace:he,setLineWidth:Je,setPolygonOffset:we,setScissorTest:Be,activeTexture:Pt,bindTexture:gt,unbindTexture:I,compressedTexImage2D:v,compressedTexImage3D:P,texImage2D:fe,texImage3D:le,updateUBOMapping:Le,uniformBlockBinding:ve,texStorage2D:te,texStorage3D:ge,texSubImage2D:F,texSubImage3D:X,compressedTexSubImage2D:H,compressedTexSubImage3D:se,scissor:_e,viewport:De,reset:He}}function Vv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,v){return f?new OffscreenCanvas(I,v):Uo("canvas")}function m(I,v,P){let F=1,X=gt(I);if((X.width>P||X.height>P)&&(F=P/Math.max(X.width,X.height)),F<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let H=Math.floor(F*X.width),se=Math.floor(F*X.height);d===void 0&&(d=x(H,se));let te=v?x(H,se):d;return te.width=H,te.height=se,te.getContext("2d").drawImage(I,0,0,H,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+H+"x"+se+")."),te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,v,P,F,X=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let H=v;if(v===n.RED&&(P===n.FLOAT&&(H=n.R32F),P===n.HALF_FLOAT&&(H=n.R16F),P===n.UNSIGNED_BYTE&&(H=n.R8)),v===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(H=n.R8UI),P===n.UNSIGNED_SHORT&&(H=n.R16UI),P===n.UNSIGNED_INT&&(H=n.R32UI),P===n.BYTE&&(H=n.R8I),P===n.SHORT&&(H=n.R16I),P===n.INT&&(H=n.R32I)),v===n.RG&&(P===n.FLOAT&&(H=n.RG32F),P===n.HALF_FLOAT&&(H=n.RG16F),P===n.UNSIGNED_BYTE&&(H=n.RG8)),v===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(H=n.RG8UI),P===n.UNSIGNED_SHORT&&(H=n.RG16UI),P===n.UNSIGNED_INT&&(H=n.RG32UI),P===n.BYTE&&(H=n.RG8I),P===n.SHORT&&(H=n.RG16I),P===n.INT&&(H=n.RG32I)),v===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(H=n.RGB8UI),P===n.UNSIGNED_SHORT&&(H=n.RGB16UI),P===n.UNSIGNED_INT&&(H=n.RGB32UI),P===n.BYTE&&(H=n.RGB8I),P===n.SHORT&&(H=n.RGB16I),P===n.INT&&(H=n.RGB32I)),v===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),P===n.UNSIGNED_INT&&(H=n.RGBA32UI),P===n.BYTE&&(H=n.RGBA8I),P===n.SHORT&&(H=n.RGBA16I),P===n.INT&&(H=n.RGBA32I)),v===n.RGB&&(P===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),v===n.RGBA){let se=X?Lo:tt.getTransfer(F);P===n.FLOAT&&(H=n.RGBA32F),P===n.HALF_FLOAT&&(H=n.RGBA16F),P===n.UNSIGNED_BYTE&&(H=se===ht?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(I,v){let P;return I?v===null||v===Ss||v===Zr?P=n.DEPTH24_STENCIL8:v===Jn?P=n.DEPTH32F_STENCIL8:v===qr&&(P=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ss||v===Zr?P=n.DEPTH_COMPONENT24:v===Jn?P=n.DEPTH_COMPONENT32F:v===qr&&(P=n.DEPTH_COMPONENT16),P}function T(I,v){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function S(I){let v=I.target;v.removeEventListener("dispose",S),C(v),v.isVideoTexture&&u.delete(v)}function E(I){let v=I.target;v.removeEventListener("dispose",E),M(v)}function C(I){let v=i.get(I);if(v.__webglInit===void 0)return;let P=I.source,F=h.get(P);if(F){let X=F[v.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(I),Object.keys(F).length===0&&h.delete(P)}i.remove(I)}function w(I){let v=i.get(I);n.deleteTexture(v.__webglTexture);let P=I.source,F=h.get(P);delete F[v.__cacheKey],o.memory.textures--}function M(I){let v=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(v.__webglFramebuffer[F]))for(let X=0;X<v.__webglFramebuffer[F].length;X++)n.deleteFramebuffer(v.__webglFramebuffer[F][X]);else n.deleteFramebuffer(v.__webglFramebuffer[F]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[F])}else{if(Array.isArray(v.__webglFramebuffer))for(let F=0;F<v.__webglFramebuffer.length;F++)n.deleteFramebuffer(v.__webglFramebuffer[F]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let F=0;F<v.__webglColorRenderbuffer.length;F++)v.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[F]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let P=I.textures;for(let F=0,X=P.length;F<X;F++){let H=i.get(P[F]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(P[F])}i.remove(I)}let R=0;function L(){R=0}function k(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function V(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function W(I,v){let P=i.get(I);if(I.isVideoTexture&&Be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&P.__version!==I.version){let F=I.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(P,I,v);return}}else I.isExternalTexture&&(P.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+v)}function N(I,v){let P=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&P.__version!==I.version){Y(P,I,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+v)}function z(I,v){let P=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&P.__version!==I.version){Y(P,I,v);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+v)}function O(I,v){let P=i.get(I);if(I.version>0&&P.__version!==I.version){K(P,I,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+v)}let Z={[al]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},ee={[tn]:n.NEAREST,[Pp]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},ce={[Np]:n.NEVER,[Vp]:n.ALWAYS,[Fp]:n.LESS,[wh]:n.LEQUAL,[Op]:n.EQUAL,[zp]:n.GEQUAL,[kp]:n.GREATER,[Bp]:n.NOTEQUAL};function j(I,v){if(v.type===Jn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===gn||v.magFilter===Hl||v.magFilter===Jo||v.magFilter===Ms||v.minFilter===gn||v.minFilter===Hl||v.minFilter===Jo||v.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Z[v.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Z[v.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Z[v.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ee[v.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ee[v.minFilter]),v.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==Jo&&v.minFilter!==Ms||v.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ie(I,v){let P=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",S));let F=v.source,X=h.get(F);X===void 0&&(X={},h.set(F,X));let H=V(v);if(H!==I.__cacheKey){X[H]===void 0&&(X[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,P=!0),X[H].usedTimes++;let se=X[I.__cacheKey];se!==void 0&&(X[I.__cacheKey].usedTimes--,se.usedTimes===0&&w(v)),I.__cacheKey=H,I.__webglTexture=X[H].texture}return P}function xe(I,v,P){return Math.floor(Math.floor(I/P)/v)}function ue(I,v,P,F){let H=I.updateRanges;if(H.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,P,F,v.data);else{H.sort((le,_e)=>le.start-_e.start);let se=0;for(let le=1;le<H.length;le++){let _e=H[se],De=H[le],Le=_e.start+_e.count,ve=xe(De.start,v.width,4),He=xe(_e.start,v.width,4);De.start<=Le+1&&ve===He&&xe(De.start+De.count-1,v.width,4)===ve?_e.count=Math.max(_e.count,De.start+De.count-_e.start):(++se,H[se]=De)}H.length=se+1;let te=n.getParameter(n.UNPACK_ROW_LENGTH),ge=n.getParameter(n.UNPACK_SKIP_PIXELS),fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let le=0,_e=H.length;le<_e;le++){let De=H[le],Le=Math.floor(De.start/4),ve=Math.ceil(De.count/4),He=Le%v.width,B=Math.floor(Le/v.width),me=ve,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,He,B,me,ye,P,F,v.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,te),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Y(I,v,P){let F=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(F=n.TEXTURE_3D);let X=ie(I,v),H=v.source;t.bindTexture(F,I.__webglTexture,n.TEXTURE0+P);let se=i.get(H);if(H.version!==se.__version||X===!0){t.activeTexture(n.TEXTURE0+P);let te=tt.getPrimaries(tt.workingColorSpace),ge=v.colorSpace===Ji?null:tt.getPrimaries(v.colorSpace),fe=v.colorSpace===Ji||te===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let le=m(v.image,!1,s.maxTextureSize);le=Pt(v,le);let _e=r.convert(v.format,v.colorSpace),De=r.convert(v.type),Le=b(v.internalFormat,_e,De,v.colorSpace,v.isVideoTexture);j(F,v);let ve,He=v.mipmaps,B=v.isVideoTexture!==!0,me=se.__version===void 0||X===!0,ye=H.dataReady,Ae=T(v,le);if(v.isDepthTexture)Le=y(v.format===jr,v.type),me&&(B?t.texStorage2D(n.TEXTURE_2D,1,Le,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Le,le.width,le.height,0,_e,De,null));else if(v.isDataTexture)if(He.length>0){B&&me&&t.texStorage2D(n.TEXTURE_2D,Ae,Le,He[0].width,He[0].height);for(let de=0,oe=He.length;de<oe;de++)ve=He[de],B?ye&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ve.width,ve.height,_e,De,ve.data):t.texImage2D(n.TEXTURE_2D,de,Le,ve.width,ve.height,0,_e,De,ve.data);v.generateMipmaps=!1}else B?(me&&t.texStorage2D(n.TEXTURE_2D,Ae,Le,le.width,le.height),ye&&ue(v,le,_e,De)):t.texImage2D(n.TEXTURE_2D,0,Le,le.width,le.height,0,_e,De,le.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){B&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Le,He[0].width,He[0].height,le.depth);for(let de=0,oe=He.length;de<oe;de++)if(ve=He[de],v.format!==Bn)if(_e!==null)if(B){if(ye)if(v.layerUpdates.size>0){let Pe=Ih(ve.width,ve.height,v.format,v.type);for(let Ge of v.layerUpdates){let xt=ve.data.subarray(Ge*Pe/ve.data.BYTES_PER_ELEMENT,(Ge+1)*Pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ge,ve.width,ve.height,1,_e,xt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ve.width,ve.height,le.depth,_e,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Le,ve.width,ve.height,le.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ve.width,ve.height,le.depth,_e,De,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Le,ve.width,ve.height,le.depth,0,_e,De,ve.data)}else{B&&me&&t.texStorage2D(n.TEXTURE_2D,Ae,Le,He[0].width,He[0].height);for(let de=0,oe=He.length;de<oe;de++)ve=He[de],v.format!==Bn?_e!==null?B?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Le,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ye&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ve.width,ve.height,_e,De,ve.data):t.texImage2D(n.TEXTURE_2D,de,Le,ve.width,ve.height,0,_e,De,ve.data)}else if(v.isDataArrayTexture)if(B){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Le,le.width,le.height,le.depth),ye)if(v.layerUpdates.size>0){let de=Ih(le.width,le.height,v.format,v.type);for(let oe of v.layerUpdates){let Pe=le.data.subarray(oe*de/le.data.BYTES_PER_ELEMENT,(oe+1)*de/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,le.width,le.height,1,_e,De,Pe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,_e,De,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,le.width,le.height,le.depth,0,_e,De,le.data);else if(v.isData3DTexture)B?(me&&t.texStorage3D(n.TEXTURE_3D,Ae,Le,le.width,le.height,le.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,_e,De,le.data)):t.texImage3D(n.TEXTURE_3D,0,Le,le.width,le.height,le.depth,0,_e,De,le.data);else if(v.isFramebufferTexture){if(me)if(B)t.texStorage2D(n.TEXTURE_2D,Ae,Le,le.width,le.height);else{let de=le.width,oe=le.height;for(let Pe=0;Pe<Ae;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Le,de,oe,0,_e,De,null),de>>=1,oe>>=1}}else if(He.length>0){if(B&&me){let de=gt(He[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Le,de.width,de.height)}for(let de=0,oe=He.length;de<oe;de++)ve=He[de],B?ye&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,_e,De,ve):t.texImage2D(n.TEXTURE_2D,de,Le,_e,De,ve);v.generateMipmaps=!1}else if(B){if(me){let de=gt(le);t.texStorage2D(n.TEXTURE_2D,Ae,Le,de.width,de.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,De,le)}else t.texImage2D(n.TEXTURE_2D,0,Le,_e,De,le);g(v)&&p(F),se.__version=H.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function K(I,v,P){if(v.image.length!==6)return;let F=ie(I,v),X=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+P);let H=i.get(X);if(X.version!==H.__version||F===!0){t.activeTexture(n.TEXTURE0+P);let se=tt.getPrimaries(tt.workingColorSpace),te=v.colorSpace===Ji?null:tt.getPrimaries(v.colorSpace),ge=v.colorSpace===Ji||se===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,le=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let oe=0;oe<6;oe++)!fe&&!le?_e[oe]=m(v.image[oe],!0,s.maxCubemapSize):_e[oe]=le?v.image[oe].image:v.image[oe],_e[oe]=Pt(v,_e[oe]);let De=_e[0],Le=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),He=b(v.internalFormat,Le,ve,v.colorSpace),B=v.isVideoTexture!==!0,me=H.__version===void 0||F===!0,ye=X.dataReady,Ae=T(v,De);j(n.TEXTURE_CUBE_MAP,v);let de;if(fe){B&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,He,De.width,De.height);for(let oe=0;oe<6;oe++){de=_e[oe].mipmaps;for(let Pe=0;Pe<de.length;Pe++){let Ge=de[Pe];v.format!==Bn?Le!==null?B?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ge.width,Ge.height,Le,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,He,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ge.width,Ge.height,Le,ve,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,He,Ge.width,Ge.height,0,Le,ve,Ge.data)}}}else{if(de=v.mipmaps,B&&me){de.length>0&&Ae++;let oe=gt(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,He,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(le){B?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,_e[oe].width,_e[oe].height,Le,ve,_e[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,He,_e[oe].width,_e[oe].height,0,Le,ve,_e[oe].data);for(let Pe=0;Pe<de.length;Pe++){let xt=de[Pe].image[oe].image;B?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,xt.width,xt.height,Le,ve,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,He,xt.width,xt.height,0,Le,ve,xt.data)}}else{B?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Le,ve,_e[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,He,Le,ve,_e[oe]);for(let Pe=0;Pe<de.length;Pe++){let Ge=de[Pe];B?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,Le,ve,Ge.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,He,Le,ve,Ge.image[oe])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),H.__version=X.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function re(I,v,P,F,X,H){let se=r.convert(P.format,P.colorSpace),te=r.convert(P.type),ge=b(P.internalFormat,se,te,P.colorSpace),fe=i.get(v),le=i.get(P);if(le.__renderTarget=v,!fe.__hasExternalTextures){let _e=Math.max(1,v.width>>H),De=Math.max(1,v.height>>H);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,H,ge,_e,De,v.depth,0,se,te,null):t.texImage2D(X,H,ge,_e,De,0,se,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),we(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,X,le.__webglTexture,0,Je(v)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,X,le.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(I,v,P){if(n.bindRenderbuffer(n.RENDERBUFFER,I),v.depthBuffer){let F=v.depthTexture,X=F&&F.isDepthTexture?F.type:null,H=y(v.stencilBuffer,X),se=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=Je(v);we(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,H,v.width,v.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,H,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,H,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,I)}else{let F=v.textures;for(let X=0;X<F.length;X++){let H=F[X],se=r.convert(H.format,H.colorSpace),te=r.convert(H.type),ge=b(H.internalFormat,se,te,H.colorSpace),fe=Je(v);P&&we(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ge,v.width,v.height):we(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,ge,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ge,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(v.depthTexture);F.__renderTarget=v,(!F.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let X=F.__webglTexture,H=Je(v);if(v.depthTexture.format===Nr)we(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0);else if(v.depthTexture.format===jr)we(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function ne(I){let v=i.get(I),P=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let F=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),F){let X=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,F.removeEventListener("dispose",X)};F.addEventListener("dispose",X),v.__depthDisposeCallback=X}v.__boundDepthTexture=F}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");let F=I.texture.mipmaps;F&&F.length>0?Q(v.__webglFramebuffer[0],I):Q(v.__webglFramebuffer,I)}else if(P){v.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[F]),v.__webglDepthbuffer[F]===void 0)v.__webglDepthbuffer[F]=n.createRenderbuffer(),ae(v.__webglDepthbuffer[F],I,!1);else{let X=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,H)}}else{let F=I.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ae(v.__webglDepthbuffer,I,!1);else{let X=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,H)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(I,v,P){let F=i.get(I);v!==void 0&&re(F.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&ne(I)}function D(I){let v=I.texture,P=i.get(I),F=i.get(v);I.addEventListener("dispose",E);let X=I.textures,H=I.isWebGLCubeRenderTarget===!0,se=X.length>1;if(se||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=v.version,o.memory.textures++),H){P.__webglFramebuffer=[];for(let te=0;te<6;te++)if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer[te]=[];for(let ge=0;ge<v.mipmaps.length;ge++)P.__webglFramebuffer[te][ge]=n.createFramebuffer()}else P.__webglFramebuffer[te]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer=[];for(let te=0;te<v.mipmaps.length;te++)P.__webglFramebuffer[te]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(se)for(let te=0,ge=X.length;te<ge;te++){let fe=i.get(X[te]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let te=0;te<X.length;te++){let ge=X[te];P.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[te]);let fe=r.convert(ge.format,ge.colorSpace),le=r.convert(ge.type),_e=b(ge.internalFormat,fe,le,ge.colorSpace,I.isXRRenderTarget===!0),De=Je(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,_e,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,P.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(P.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),j(n.TEXTURE_CUBE_MAP,v);for(let te=0;te<6;te++)if(v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)re(P.__webglFramebuffer[te][ge],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge);else re(P.__webglFramebuffer[te],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let te=0,ge=X.length;te<ge;te++){let fe=X[te],le=i.get(fe),_e=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),j(_e,fe),re(P.__webglFramebuffer,I,fe,n.COLOR_ATTACHMENT0+te,_e,0),g(fe)&&p(_e)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,F.__webglTexture),j(te,v),v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)re(P.__webglFramebuffer[ge],I,v,n.COLOR_ATTACHMENT0,te,ge);else re(P.__webglFramebuffer,I,v,n.COLOR_ATTACHMENT0,te,0);g(v)&&p(te),t.unbindTexture()}I.depthBuffer&&ne(I)}function nt(I){let v=I.textures;for(let P=0,F=v.length;P<F;P++){let X=v[P];if(g(X)){let H=_(I),se=i.get(X).__webglTexture;t.bindTexture(H,se),p(H),t.unbindTexture()}}}let Ie=[],Se=[];function he(I){if(I.samples>0){if(we(I)===!1){let v=I.textures,P=I.width,F=I.height,X=n.COLOR_BUFFER_BIT,H=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(I),te=v.length>1;if(te)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let ge=I.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let le=i.get(v[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,P,F,0,0,P,F,X,n.NEAREST),l===!0&&(Ie.length=0,Se.length=0,Ie.push(n.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ie.push(H),Se.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let le=i.get(v[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let v=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Je(I){return Math.min(s.maxSamples,I.samples)}function we(I){let v=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Be(I){let v=o.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function Pt(I,v){let P=I.colorSpace,F=I.format,X=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||P!==Vs&&P!==Ji&&(tt.getTransfer(P)===ht?(F!==Bn||X!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),v}function gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=We,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=re,this.useMultisampledRTT=we}function Hv(n,e){function t(i,s=Ji){let r,o=tt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gh)return n.BYTE;if(i===xh)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Yr)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===bh)return n.RGB;if(i===Bn)return n.RGBA;if(i===Nr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===ql)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===Mh)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===$o||i===Ko||i===Qo||i===ea)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===$l||i===Kl||i===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===tc)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===fc||i===dc||i===pc||i===mc||i===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===_c||i===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===bc||i===Mc||i===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fn({vertexShader:Gv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,x=null,m=typeof XRWebGLBinding<"u",g=new Gh,p={},_=t.getContextAttributes(),b=null,y=null,T=[],S=[],E=new Ze,C=null,w=new mn;w.viewport=new rt;let M=new mn;M.viewport=new rt;let R=[w,M],L=new Pl,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=T[Y];return K===void 0&&(K=new Br,T[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=T[Y];return K===void 0&&(K=new Br,T[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=T[Y];return K===void 0&&(K=new Br,T[Y]=K),K.getHandSpace()};function W(Y){let K=S.indexOf(Y.inputSource);if(K===-1)return;let re=T[K];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||o),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<T.length;Y++){let K=S[Y];K!==null&&(S[Y]=null,T[Y].disconnect(K))}k=null,V=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(b),f=null,h=null,d=null,s=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ae=null,Q=null;_.depth&&(Q=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?jr:Nr,ae=_.stencil?Zr:Ss);let ne={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Tn(h.textureWidth,h.textureHeight,{format:Bn,type:li,depthTexture:new Xs(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let K=0;K<Y.removed.length;K++){let re=Y.removed[K],ae=S.indexOf(re);ae>=0&&(S[ae]=null,T[ae].disconnect(re))}for(let K=0;K<Y.added.length;K++){let re=Y.added[K],ae=S.indexOf(re);if(ae===-1){for(let ne=0;ne<T.length;ne++)if(ne>=S.length){S.push(re),ae=ne;break}else if(S[ne]===null){S[ne]=re,ae=ne;break}if(ae===-1)break}let Q=T[ae];Q&&Q.connect(re)}}let O=new U,Z=new U;function ee(Y,K,re){O.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(re.matrixWorld);let ae=O.distanceTo(Z),Q=K.projectionMatrix.elements,ne=re.projectionMatrix.elements,We=Q[14]/(Q[10]-1),D=Q[14]/(Q[10]+1),nt=(Q[9]+1)/Q[5],Ie=(Q[9]-1)/Q[5],Se=(Q[8]-1)/Q[0],he=(ne[8]+1)/ne[0],Je=We*Se,we=We*he,Be=ae/(-Se+he),Pt=Be*-Se;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pt),Y.translateZ(Be),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Q[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let gt=We+Be,I=D+Be,v=Je-Pt,P=we+(ae-Pt),F=nt*D/I*gt,X=Ie*D/I*gt;Y.projectionMatrix.makePerspective(v,P,F,X,gt,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ce(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,re=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(re=g.depthFar)),L.near=M.near=w.near=K,L.far=M.far=w.far=re,(k!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=Y.layers.mask|6,w.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let ae=Y.parent,Q=L.cameras;ce(L,ae);for(let ne=0;ne<Q.length;ne++)ce(Q[ne],ae);Q.length===2?ee(L,w,M):L.projectionMatrix.copy(w.projectionMatrix),j(Y,L,ae)};function j(Y,K,re){re===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ul*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let ie=null;function xe(Y,K){if(u=K.getViewerPose(c||o),x=K,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ae=!1;re.length!==L.cameras.length&&(L.cameras.length=0,ae=!0);for(let D=0;D<re.length;D++){let nt=re[D],Ie=null;if(f!==null)Ie=f.getViewport(nt);else{let he=d.getViewSubImage(h,nt);Ie=he.viewport,D===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let Se=R[D];Se===void 0&&(Se=new mn,Se.layers.enable(D),Se.viewport=new rt,R[D]=Se),Se.matrix.fromArray(nt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(nt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),D===0&&(L.matrix.copy(Se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ae===!0&&L.cameras.push(Se)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){d=i.getBinding();let D=d.getDepthInformation(re[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Q&&Q.includes("camera-access")&&m){e.state.unbindTexture(),d=i.getBinding();for(let D=0;D<re.length;D++){let nt=re[D].camera;if(nt){let Ie=p[nt];Ie||(Ie=new Vo,p[nt]=Ie);let Se=d.getCameraImage(nt);Ie.sourceTexture=Se}}}}for(let re=0;re<T.length;re++){let ae=S[re],Q=T[re];ae!==null&&Q!==void 0&&Q.update(ae,K,c||o)}ie&&ie(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),x=null}let ue=new gm;ue.setAnimationLoop(xe),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},Qs=new sn,Xv=new Xe;function qv(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ah(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,Qs.copy(y),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(Qs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let y=b.program;i.uniformBlockBinding(_,y)}function c(_,b){let y=s[_.id];y===void 0&&(x(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function u(_){let b=d();_.__bindingPointIndex=b;let y=n.createBuffer(),T=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let b=s[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,E=y.length;S<E;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,M=C.length;w<M;w++){let R=C[w];if(f(R,S,w,T)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],V=0;for(let W=0;W<k.length;W++){let N=k[W],z=m(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+V,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,V),V+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,y,T){let S=_.value,E=b+"_"+y;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{let C=T[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(_){let b=_.uniforms,y=0,T=16;for(let E=0,C=b.length;E<C;E++){let w=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,R=w.length;M<R;M++){let L=w[M],k=Array.isArray(L.value)?L.value:[L.value];for(let V=0,W=k.length;V<W;V++){let N=k[V],z=m(N),O=y%T,Z=O%z.boundary,ee=O+Z;y+=Z,ee!==0&&T-ee<z.storage&&(y+=T-ee),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=z.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function m(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cc=class{constructor(e={}){let{canvas:t=Hp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),m=new Int32Array(4),g=null,p=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Ut;let S=0,E=0,C=null,w=-1,M=null,R=new rt,L=new rt,k=null,V=new Re(0),W=0,N=t.width,z=t.height,O=1,Z=null,ee=null,ce=new rt(0,0,N,z),j=new rt(0,0,N,z),ie=!1,xe=new _s,ue=!1,Y=!1,K=new Xe,re=new U,ae=new rt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function We(){return C===null?O:1}let D=i;function nt(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let G="webgl2";if(D=nt(G,A),D===null)throw nt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ie,Se,he,Je,we,Be,Pt,gt,I,v,P,F,X,H,se,te,ge,fe,le,_e,De,Le,ve,He;function B(){Ie=new hy(D),Ie.init(),Le=new Hv(D,Ie),Se=new sy(D,Ie,e,Le),he=new zv(D,Ie),Se.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),Je=new py(D),we=new Av,Be=new Vv(D,Ie,he,we,Se,Le,Je),Pt=new oy(y),gt=new uy(y),I=new vg(D),ve=new ny(D,I),v=new fy(D,I,Je,ve),P=new gy(D,v,I,Je),le=new my(D,Se,Be),te=new ry(we),F=new Ev(y,Pt,gt,Ie,Se,ve,te),X=new qv(y,we),H=new Rv,se=new Nv(Ie),fe=new ty(y,Pt,gt,he,P,f,l),ge=new kv(y,P,Se),He=new Yv(D,Je,Se,he),_e=new iy(D,Ie,Je),De=new dy(D,Ie,Je),Je.programs=F.programs,y.capabilities=Se,y.extensions=Ie,y.properties=we,y.renderLists=H,y.shadowMap=ge,y.state=he,y.info=Je}B();let me=new Wh(y,D);this.xr=me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(N,z,!1))},this.getSize=function(A){return A.set(N,z)},this.setSize=function(A,G,J=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,z=G,t.width=Math.floor(A*O),t.height=Math.floor(G*O),J===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(N*O,z*O).floor()},this.setDrawingBufferSize=function(A,G,J){N=A,z=G,O=J,t.width=Math.floor(A*J),t.height=Math.floor(G*J),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(ce)},this.setViewport=function(A,G,J,$){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,G,J,$),he.viewport(R.copy(ce).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(j)},this.setScissor=function(A,G,J,$){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,G,J,$),he.scissor(L.copy(j).multiplyScalar(O).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){he.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){ee=A},this.getClearColor=function(A){return A.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,J=!0){let $=0;if(A){let q=!1;if(C!==null){let pe=C.texture.format;q=pe===jl||pe===Zl||pe===Yl}if(q){let pe=C.texture.type,Me=pe===li||pe===Ss||pe===qr||pe===Zr||pe===Wl||pe===Xl,Ce=fe.getClearColor(),Te=fe.getClearAlpha(),Oe=Ce.r,ze=Ce.g,Ue=Ce.b;Me?(x[0]=Oe,x[1]=ze,x[2]=Ue,x[3]=Te,D.clearBufferuiv(D.COLOR,0,x)):(m[0]=Oe,m[1]=ze,m[2]=Ue,m[3]=Te,D.clearBufferiv(D.COLOR,0,m))}else $|=D.COLOR_BUFFER_BIT}G&&($|=D.DEPTH_BUFFER_BIT),J&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",de,!1),fe.dispose(),H.dispose(),se.dispose(),we.dispose(),Pt.dispose(),gt.dispose(),P.dispose(),ve.dispose(),He.dispose(),F.dispose(),me.dispose(),me.removeEventListener("sessionstart",fi),me.removeEventListener("sessionend",If),Cs.stop()};function ye(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=Je.autoReset,G=ge.enabled,J=ge.autoUpdate,$=ge.needsUpdate,q=ge.type;B(),Je.autoReset=A,ge.enabled=G,ge.autoUpdate=J,ge.needsUpdate=$,ge.type=q}function de(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){let G=A.target;G.removeEventListener("dispose",oe),Pe(G)}function Pe(A){Ge(A),we.remove(A)}function Ge(A){let G=we.get(A).programs;G!==void 0&&(G.forEach(function(J){F.releaseProgram(J)}),A.isShaderMaterial&&F.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,J,$,q,pe){G===null&&(G=Q);let Me=q.isMesh&&q.matrixWorld.determinant()<0,Ce=V0(A,G,J,$,q);he.setMaterial($,Me);let Te=J.index,Oe=1;if($.wireframe===!0){if(Te=v.getWireframeAttribute(J),Te===void 0)return;Oe=2}let ze=J.drawRange,Ue=J.attributes.position,je=ze.start*Oe,dt=(ze.start+ze.count)*Oe;pe!==null&&(je=Math.max(je,pe.start*Oe),dt=Math.min(dt,(pe.start+pe.count)*Oe)),Te!==null?(je=Math.max(je,0),dt=Math.min(dt,Te.count)):Ue!=null&&(je=Math.max(je,0),dt=Math.min(dt,Ue.count));let Ct=dt-je;if(Ct<0||Ct===1/0)return;ve.setup(q,$,Ce,J,Te);let yt,pt=_e;if(Te!==null&&(yt=I.get(Te),pt=De,pt.setIndex(yt)),q.isMesh)$.wireframe===!0?(he.setLineWidth($.wireframeLinewidth*We()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(q.isLine){let Ne=$.linewidth;Ne===void 0&&(Ne=1),he.setLineWidth(Ne*We()),q.isLineSegments?pt.setMode(D.LINES):q.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else q.isPoints?pt.setMode(D.POINTS):q.isSprite&&pt.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ne=q._multiDrawStarts,Mt=q._multiDrawCounts,it=q._multiDrawCount,Rn=Te?I.get(Te).bytesPerElement:1,fr=we.get($).currentProgram.getUniforms();for(let In=0;In<it;In++)fr.setValue(D,"_gl_DrawID",In),pt.render(Ne[In]/Rn,Mt[In])}else if(q.isInstancedMesh)pt.renderInstances(je,Ct,q.count);else if(J.isInstancedBufferGeometry){let Ne=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Mt=Math.min(J.instanceCount,Ne);pt.renderInstances(je,Ct,Mt)}else pt.render(je,Ct)};function xt(A,G,J){A.transparent===!0&&A.side===Si&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,Ma(A,G,J),A.side=ki,A.needsUpdate=!0,Ma(A,G,J),A.side=Si):Ma(A,G,J)}this.compile=function(A,G,J=null){J===null&&(J=A),p=se.get(J),p.init(G),b.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),A!==J&&A.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let $=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pe=q.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let Ce=pe[Me];xt(Ce,J,q),$.add(Ce)}else xt(pe,J,q),$.add(pe)}),p=b.pop(),$},this.compileAsync=function(A,G,J=null){let $=this.compile(A,G,J);return new Promise(q=>{function pe(){if($.forEach(function(Me){we.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){q(A);return}setTimeout(pe,10)}Ie.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ct=null;function Ii(A){ct&&ct(A)}function fi(){Cs.stop()}function If(){Cs.start()}let Cs=new gm;Cs.setAnimationLoop(Ii),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(A){ct=A,me.setAnimationLoop(A),A===null?Cs.stop():Cs.start()},me.addEventListener("sessionstart",fi),me.addEventListener("sessionend",If),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(G),G=me.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,G,C),p=se.get(A,b.length),p.init(G),b.push(p),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),xe.setFromProjectionMatrix(K,ai,G.reversedDepth),Y=this.localClippingEnabled,ue=te.init(this.clippingPlanes,Y),g=H.get(A,_.length),g.init(),_.push(g),me.enabled===!0&&me.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&uu(pe,G,-1/0,y.sortObjects)}uu(A,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,ee),ne=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ne&&fe.addToRenderList(g,A),this.info.render.frame++,ue===!0&&te.beginShadows();let J=p.state.shadowsArray;ge.render(J,A,G),ue===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,q=g.transmissive;if(p.setupLights(),G.isArrayCamera){let pe=G.cameras;if(q.length>0)for(let Me=0,Ce=pe.length;Me<Ce;Me++){let Te=pe[Me];Lf($,q,A,Te)}ne&&fe.render(A);for(let Me=0,Ce=pe.length;Me<Ce;Me++){let Te=pe[Me];Pf(g,A,Te,Te.viewport)}}else q.length>0&&Lf($,q,A,G),ne&&fe.render(A),Pf(g,A,G);C!==null&&E===0&&(Be.updateMultisampleRenderTarget(C),Be.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,G),ve.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],ue===!0&&te.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function uu(A,G,J,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||xe.intersectsSprite(A)){$&&ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let Me=P.update(A),Ce=A.material;Ce.visible&&g.push(A,Me,Ce,J,ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||xe.intersectsObject(A))){let Me=P.update(A),Ce=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ae.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ae.copy(Me.boundingSphere.center)),ae.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(Ce)){let Te=Me.groups;for(let Oe=0,ze=Te.length;Oe<ze;Oe++){let Ue=Te[Oe],je=Ce[Ue.materialIndex];je&&je.visible&&g.push(A,Me,je,J,ae.z,Ue)}}else Ce.visible&&g.push(A,Me,Ce,J,ae.z,null)}}let pe=A.children;for(let Me=0,Ce=pe.length;Me<Ce;Me++)uu(pe[Me],G,J,$)}function Pf(A,G,J,$){let q=A.opaque,pe=A.transmissive,Me=A.transparent;p.setupLightsView(J),ue===!0&&te.setGlobalState(y.clippingPlanes,J),$&&he.viewport(R.copy($)),q.length>0&&ba(q,G,J),pe.length>0&&ba(pe,G,J),Me.length>0&&ba(Me,G,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Lf(A,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Tn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?Yr:li,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[$.id],Me=$.viewport||R;pe.setSize(Me.z*y.transmissionResolutionScale,Me.w*y.transmissionResolutionScale);let Ce=y.getRenderTarget(),Te=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(V),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),ne&&fe.render(J);let ze=y.toneMapping;y.toneMapping=ji;let Ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ue===!0&&te.setGlobalState(y.clippingPlanes,$),ba(A,J,$),Be.updateMultisampleRenderTarget(pe),Be.updateRenderTargetMipmap(pe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let dt=0,Ct=G.length;dt<Ct;dt++){let yt=G[dt],pt=yt.object,Ne=yt.geometry,Mt=yt.material,it=yt.group;if(Mt.side===Si&&pt.layers.test($.layers)){let Rn=Mt.side;Mt.side=vn,Mt.needsUpdate=!0,Df(pt,J,$,Ne,Mt,it),Mt.side=Rn,Mt.needsUpdate=!0,je=!0}}je===!0&&(Be.updateMultisampleRenderTarget(pe),Be.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ce,Te,Oe),y.setClearColor(V,W),Ue!==void 0&&($.viewport=Ue),y.toneMapping=ze}function ba(A,G,J){let $=G.isScene===!0?G.overrideMaterial:null;for(let q=0,pe=A.length;q<pe;q++){let Me=A[q],Ce=Me.object,Te=Me.geometry,Oe=Me.group,ze=Me.material;ze.allowOverride===!0&&$!==null&&(ze=$),Ce.layers.test(J.layers)&&Df(Ce,G,J,Te,ze,Oe)}}function Df(A,G,J,$,q,pe){A.onBeforeRender(y,G,J,$,q,pe),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(y,G,J,$,A,pe),q.transparent===!0&&q.side===Si&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,y.renderBufferDirect(J,G,$,q,A,pe),q.side=ki,q.needsUpdate=!0,y.renderBufferDirect(J,G,$,q,A,pe),q.side=Si):y.renderBufferDirect(J,G,$,q,A,pe),A.onAfterRender(y,G,J,$,q,pe)}function Ma(A,G,J){G.isScene!==!0&&(G=Q);let $=we.get(A),q=p.state.lights,pe=p.state.shadowsArray,Me=q.state.version,Ce=F.getParameters(A,q.state,pe,G,J),Te=F.getProgramCacheKey(Ce),Oe=$.programs;$.environment=A.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(A.isMeshStandardMaterial?gt:Pt).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",oe),Oe=new Map,$.programs=Oe);let ze=Oe.get(Te);if(ze!==void 0){if($.currentProgram===ze&&$.lightsStateVersion===Me)return Nf(A,Ce),ze}else Ce.uniforms=F.getUniforms(A),A.onBeforeCompile(Ce,y),ze=F.acquireProgram(Ce,Te),Oe.set(Te,ze),$.uniforms=Ce.uniforms;let Ue=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=te.uniform),Nf(A,Ce),$.needsLights=G0(A),$.lightsStateVersion=Me,$.needsLights&&(Ue.ambientLightColor.value=q.state.ambient,Ue.lightProbe.value=q.state.probe,Ue.directionalLights.value=q.state.directional,Ue.directionalLightShadows.value=q.state.directionalShadow,Ue.spotLights.value=q.state.spot,Ue.spotLightShadows.value=q.state.spotShadow,Ue.rectAreaLights.value=q.state.rectArea,Ue.ltc_1.value=q.state.rectAreaLTC1,Ue.ltc_2.value=q.state.rectAreaLTC2,Ue.pointLights.value=q.state.point,Ue.pointLightShadows.value=q.state.pointShadow,Ue.hemisphereLights.value=q.state.hemi,Ue.directionalShadowMap.value=q.state.directionalShadowMap,Ue.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ue.spotShadowMap.value=q.state.spotShadowMap,Ue.spotLightMatrix.value=q.state.spotLightMatrix,Ue.spotLightMap.value=q.state.spotLightMap,Ue.pointShadowMap.value=q.state.pointShadowMap,Ue.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=ze,$.uniformsList=null,ze}function Uf(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Qr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Nf(A,G){let J=we.get(A);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function V0(A,G,J,$,q){G.isScene!==!0&&(G=Q),Be.resetTextureUnits();let pe=G.fog,Me=$.isMeshStandardMaterial?G.environment:null,Ce=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vs,Te=($.isMeshStandardMaterial?gt:Pt).get($.envMap||Me),Oe=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ze=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ue=!!J.morphAttributes.position,je=!!J.morphAttributes.normal,dt=!!J.morphAttributes.color,Ct=ji;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ct=y.toneMapping);let yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pt=yt!==void 0?yt.length:0,Ne=we.get($),Mt=p.state.lights;if(ue===!0&&(Y===!0||A!==M)){let pn=A===M&&$.id===w;te.setState($,A,pn)}let it=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Mt.state.version||Ne.outputColorSpace!==Ce||q.isBatchedMesh&&Ne.batching===!1||!q.isBatchedMesh&&Ne.batching===!0||q.isBatchedMesh&&Ne.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ne.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ne.instancing===!1||!q.isInstancedMesh&&Ne.instancing===!0||q.isSkinnedMesh&&Ne.skinning===!1||!q.isSkinnedMesh&&Ne.skinning===!0||q.isInstancedMesh&&Ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ne.instancingMorph===!1&&q.morphTexture!==null||Ne.envMap!==Te||$.fog===!0&&Ne.fog!==pe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==te.numPlanes||Ne.numIntersection!==te.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==ze||Ne.morphTargets!==Ue||Ne.morphNormals!==je||Ne.morphColors!==dt||Ne.toneMapping!==Ct||Ne.morphTargetsCount!==pt)&&(it=!0):(it=!0,Ne.__version=$.version);let Rn=Ne.currentProgram;it===!0&&(Rn=Ma($,G,q));let fr=!1,In=!1,fo=!1,St=Rn.getUniforms(),Xn=Ne.uniforms;if(he.useProgram(Rn.program)&&(fr=!0,In=!0,fo=!0),$.id!==w&&(w=$.id,In=!0),fr||M!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",A.projectionMatrix),St.setValue(D,"viewMatrix",A.matrixWorldInverse);let Mn=St.map.cameraPosition;Mn!==void 0&&Mn.setValue(D,re.setFromMatrixPosition(A.matrixWorld)),Se.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&St.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,In=!0,fo=!0)}if(q.isSkinnedMesh){St.setOptional(D,q,"bindMatrix"),St.setOptional(D,q,"bindMatrixInverse");let pn=q.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),St.setValue(D,"boneTexture",pn.boneTexture,Be))}q.isBatchedMesh&&(St.setOptional(D,q,"batchingTexture"),St.setValue(D,"batchingTexture",q._matricesTexture,Be),St.setOptional(D,q,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",q._indirectTexture,Be),St.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",q._colorsTexture,Be));let qn=J.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&le.update(q,J,Rn),(In||Ne.receiveShadow!==q.receiveShadow)&&(Ne.receiveShadow=q.receiveShadow,St.setValue(D,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Xn.envMap.value=Te,Xn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Xn.envMapIntensity.value=G.environmentIntensity),In&&(St.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&H0(Xn,fo),pe&&$.fog===!0&&X.refreshFogUniforms(Xn,pe),X.refreshMaterialUniforms(Xn,$,O,z,p.state.transmissionRenderTarget[A.id]),Qr.upload(D,Uf(Ne),Xn,Be)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Qr.upload(D,Uf(Ne),Xn,Be),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&St.setValue(D,"center",q.center),St.setValue(D,"modelViewMatrix",q.modelViewMatrix),St.setValue(D,"normalMatrix",q.normalMatrix),St.setValue(D,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let pn=$.uniformsGroups;for(let Mn=0,hu=pn.length;Mn<hu;Mn++){let Rs=pn[Mn];He.update(Rs,Rn),He.bind(Rs,Rn)}}return Rn}function H0(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function G0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,G,J){let $=we.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),we.get(A.texture).__webglTexture=G,we.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let J=we.get(A);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let W0=D.createFramebuffer();this.setRenderTarget=function(A,G=0,J=0){C=A,S=G,E=J;let $=!0,q=null,pe=!1,Me=!1;if(A){let Te=we.get(A);if(Te.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Te.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(Te.__hasExternalTextures)Be.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(Te.__boundDepthTexture!==Ue){if(Ue!==null&&we.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Me=!0);let ze=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[G])?q=ze[G][J]:q=ze[G],pe=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?q=we.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?q=ze[J]:q=ze,R.copy(A.viewport),L.copy(A.scissor),k=A.scissorTest}else R.copy(ce).multiplyScalar(O).floor(),L.copy(j).multiplyScalar(O).floor(),k=ie;if(J!==0&&(q=W0),he.bindFramebuffer(D.FRAMEBUFFER,q)&&$&&he.drawBuffers(A,q),he.viewport(R),he.scissor(L),he.setScissorTest(k),pe){let Te=we.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,J)}else if(Me){let Te=G;for(let Oe=0;Oe<A.textures.length;Oe++){let ze=we.get(A.textures[Oe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,J,Te)}}else if(A!==null&&J!==0){let Te=we.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(A,G,J,$,q,pe,Me,Ce=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){he.bindFramebuffer(D.FRAMEBUFFER,Te);try{let Oe=A.textures[Ce],ze=Oe.format,Ue=Oe.type;if(!Se.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&J>=0&&J<=A.height-q&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(G,J,$,q,Le.convert(ze),Le.convert(Ue),pe))}finally{let Oe=C!==null?we.get(C).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,G,J,$,q,pe,Me,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(G>=0&&G<=A.width-$&&J>=0&&J<=A.height-q){he.bindFramebuffer(D.FRAMEBUFFER,Te);let Oe=A.textures[Ce],ze=Oe.format,Ue=Oe.type;if(!Se.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(G,J,$,q,Le.convert(ze),Le.convert(Ue),0);let dt=C!==null?we.get(C).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,dt);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gp(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(je),D.deleteSync(Ct),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,J=0){let $=Math.pow(2,-J),q=Math.floor(A.image.width*$),pe=Math.floor(A.image.height*$),Me=G!==null?G.x:0,Ce=G!==null?G.y:0;Be.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Me,Ce,q,pe),he.unbindTexture()};let X0=D.createFramebuffer(),q0=D.createFramebuffer();this.copyTextureToTexture=function(A,G,J=null,$=null,q=0,pe=null){pe===null&&(q!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=q,q=0):pe=0);let Me,Ce,Te,Oe,ze,Ue,je,dt,Ct,yt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(J!==null)Me=J.max.x-J.min.x,Ce=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Oe=J.min.x,ze=J.min.y,Ue=J.isBox3?J.min.z:0;else{let qn=Math.pow(2,-q);Me=Math.floor(yt.width*qn),Ce=Math.floor(yt.height*qn),A.isDataArrayTexture?Te=yt.depth:A.isData3DTexture?Te=Math.floor(yt.depth*qn):Te=1,Oe=0,ze=0,Ue=0}$!==null?(je=$.x,dt=$.y,Ct=$.z):(je=0,dt=0,Ct=0);let pt=Le.convert(G.format),Ne=Le.convert(G.type),Mt;G.isData3DTexture?(Be.setTexture3D(G,0),Mt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Be.setTexture2DArray(G,0),Mt=D.TEXTURE_2D_ARRAY):(Be.setTexture2D(G,0),Mt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let it=D.getParameter(D.UNPACK_ROW_LENGTH),Rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fr=D.getParameter(D.UNPACK_SKIP_PIXELS),In=D.getParameter(D.UNPACK_SKIP_ROWS),fo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,yt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oe),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ue);let St=A.isDataArrayTexture||A.isData3DTexture,Xn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let qn=we.get(A),pn=we.get(G),Mn=we.get(qn.__renderTarget),hu=we.get(pn.__renderTarget);he.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,hu.__webglFramebuffer);for(let Rs=0;Rs<Te;Rs++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(A).__webglTexture,q,Ue+Rs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(G).__webglTexture,pe,Ct+Rs)),D.blitFramebuffer(Oe,ze,Me,Ce,je,dt,Me,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||we.has(A)){let qn=we.get(A),pn=we.get(G);he.bindFramebuffer(D.READ_FRAMEBUFFER,X0),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,q0);for(let Mn=0;Mn<Te;Mn++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qn.__webglTexture,q,Ue+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qn.__webglTexture,q),Xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,pe,Ct+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,pe),q!==0?D.blitFramebuffer(Oe,ze,Me,Ce,je,dt,Me,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):Xn?D.copyTexSubImage3D(Mt,pe,je,dt,Ct+Mn,Oe,ze,Me,Ce):D.copyTexSubImage2D(Mt,pe,je,dt,Oe,ze,Me,Ce);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Mt,pe,je,dt,Ct,Me,Ce,Te,pt,Ne,yt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Mt,pe,je,dt,Ct,Me,Ce,Te,pt,yt.data):D.texSubImage3D(Mt,pe,je,dt,Ct,Me,Ce,Te,pt,Ne,yt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,je,dt,Me,Ce,pt,Ne,yt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,je,dt,yt.width,yt.height,pt,yt.data):D.texSubImage2D(D.TEXTURE_2D,pe,je,dt,Me,Ce,pt,Ne,yt);D.pixelStorei(D.UNPACK_ROW_LENGTH,it),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fr),D.pixelStorei(D.UNPACK_SKIP_ROWS,In),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fo),pe===0&&G.generateMipmaps&&D.generateMipmap(Mt),he.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function bm(n,e,t){let i,s,r,o={ground:{value:null},depth:{value:null}},a=new ft(new ln(2,2),new Fn({uniforms:o,depthTest:!0,depthWrite:!0,depthFunc:Xr,vertexShader:"varying vec2 coords; void main(){coords=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coords;
   uniform sampler2D ground;
   uniform sampler2D depth;
   void main(){
     gl_FragDepth=texture2D(depth,coords).x;
     gl_FragColor=texture2D(ground,coords);
     #include <colorspace_fragment>
   }`}));return a.frustumCulled=!1,a.renderOrder=-9999,a.layers.set(1),n.add(a),n.traverse(l=>{l.isLight&&l.layers.enable(1)}),{reset(){s=r=null},draw(l,c,u){let d=l===r;if(r=l,!u||!d){a.visible=!1,t.layers.enable(0),t.layers.enable(1),e.render(n,t),s=null,!u&&i&&(i.dispose(),i=null);return}let{width:h,height:f}=e.domElement;(!i||i.width!==h||i.height!==f)&&(i?.dispose(),i=new Tn(h,f,{minFilter:tn,magFilter:tn,depthTexture:new Xs(h,f)}),i.texture.colorSpace=Ut,o.depth.value=i.depthTexture,o.ground.value=i.texture,s=null);let x=l+";"+c;s!==x&&(t.layers.set(0),e.setRenderTarget(i),e.render(n,t),e.setRenderTarget(null),s=x),a.visible=!0,t.layers.set(1),e.render(n,t)}}}function Mm(n,e){let t=document.createElement("canvas"),i=48;t.width=t.height=18*i;let s=t.getContext("2d");s.scale(i,i),s.translate(9,9);function r(l,c,u,d,h,f){s.save(),s.filter="blur("+f*i+"px)";let x=h*.96;s.fillStyle="rgba(78,39,41,"+x+")",s.beginPath(),s.roundRect(l-u/2,c-d/2,u,d,Math.min(u,d)*.15),s.fill(),s.restore()}for(let l of n.items){if(l.floor!==e||l.kind==="rug"||l.kind==="art")continue;let{w:c,d:u}=ii(l);r(l.x,l.z,c+.12,u+.12,.29,.12),r(l.x-.19,l.z-.08,c+.24,u+.24,.14,.23)}for(let l of n.walls)l.floor===e&&l.kind!=="door"&&r(l.x,l.z,l.w+.19,l.d+.19,.29,.14);r(0,0,10.36,8.36,.1,.4);let o=new Ws(t);o.colorSpace=Ut;let a=new ft(new ln(18,18),new En({map:o,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return a.position.y=e*3+.036,a.rotation.x=-Math.PI/2,a.userData.privateMaterial=!0,a.renderOrder=1,a}function Sm(n){let e=new Uint8Array(4096);for(let a=0;a<32;a++)for(let l=0;l<32;l++){let c=(a+l*32)*4,u=Math.max(0,1-Math.hypot(a-15.5,l-15.5)/16);e.set([40,21,24,Math.round(u*158)],c)}let t=new Wi(e,32,32);t.needsUpdate=!0,t.magFilter=gn;let i=new ln(1.35,.93);i.rotateX(-Math.PI/2);let s=new En({map:t,transparent:!0,depthWrite:!1}),r=new Xi(i,s,40);r.layers.set(1),r.frustumCulled=!1,r.renderOrder=2,n.add(r);let o=new Xe;return{reset(){r.count=0},add(a){if(r.count===40||["sleep","swim"].includes(a.pose))return;let l=a.elevation??a.floor*3;o.makeTranslation(a.x,l+.043,a.z),r.setMatrixAt(r.count++,o),r.instanceMatrix.needsUpdate=!0}}}var na=new U;function $n(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[i]=0,na.normalize();let c=.5*o/(o+a),u=1-na.angleTo(n)/l;return Math.sign(na[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ic=class n extends An{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,x=d.length/6,m=new U,g=.5/o;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/x)){case 0:m.set(1,0,0),f[_+0]=$n(m,c,"z","y",r,i),f[_+1]=1-$n(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),f[_+0]=1-$n(m,c,"z","y",r,i),f[_+1]=1-$n(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),f[_+0]=1-$n(m,c,"x","z",r,e),f[_+1]=$n(m,c,"z","x",r,i);break;case 3:m.set(0,-1,0),f[_+0]=1-$n(m,c,"x","z",r,e),f[_+1]=1-$n(m,c,"z","x",r,i);break;case 4:m.set(0,0,1),f[_+0]=1-$n(m,c,"x","y",r,e),f[_+1]=1-$n(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),f[_+0]=$n(m,c,"x","y",r,e),f[_+1]=1-$n(m,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Zv=new An,jv=new qs(.5,10,7),Jv=new On(.5,.5,1,16),qh=new Map,Yh=new bi({vertexColors:!0});function Kn(){let n=[],e=[],t=[],i=[],s=new nn,r=new U,o=new sn;function a(u,d,h,f,x,m,g,p,_=0,b=0,y=0){s.setFromEuler(o.set(_,b,y));let T=new Re(d),S=n.length/3,E=u.attributes.position,C=u.attributes.normal;for(let w=0;w<E.count;w++){r.set(E.getX(w)*m,E.getY(w)*g,E.getZ(w)*p).applyQuaternion(s),n.push(h+r.x,f+r.y,x+r.z);let M=.94+.06*r.y/Math.max(.01,g);t.push(T.r*M,T.g*M,T.b*M),r.set(C.getX(w)/m,C.getY(w)/g,C.getZ(w)/p).normalize().applyQuaternion(s),e.push(r.x,r.y,r.z),u.index||i.push(S+w)}if(u.index)for(let w of u.index.array)i.push(w+S)}function l(u,d,h,f,x,m,g,p=0,_=0,b=0,y=0){if(!p)return a(Zv,u,d,h,f,x,m,g,_,b,y);let T=[x,m,g,p].join();qh.has(T)||qh.set(T,new Ic(x,m,g,1,p)),a(qh.get(T),u,d,h,f,1,1,1,_,b,y)}function c(){let u=new bt;for(let[h,f]of Object.entries({position:n,normal:e,color:t}))u.setAttribute(h,new at(f,3));u.setIndex(i);let d=new ft(u,Yh);return d.receiveShadow=d.castShadow=!0,d}return{box:l,ball:(...u)=>a(jv,...u),disk:(...u)=>a(Jv,...u),mesh:c}}var Qn="#f9efd6",Pc="#ecaf46",Ki="#087d74",nr="#dc6f45",$v="#8ddccd",$i="#925737",Zh="#fffcf0";function wm(n,e,t){let{box:i,disk:s,ball:r}=t,o=e.w>e.d,a=o&&e.z===-4,l=!o&&e.x===-5;function c(u,d,h,f,x){i($i,u,d,.095,h,f,.066,.02),i(Zh,u,d,.127,h-.065,f-.065,.025),i(x,u,d,.15,h-.19,f-.19,.028),s("#ffcc6c",u-.115,d+.16,.174,.26,.02,.26,Math.PI/2),i(Ki,u,d-.16,.18,h-.19,.31,.012),i(Qn,u+.09,d-.1,.194,h*.34,.022,.015),i(Qn,u-.1,d-.2,.194,h*.27,.028,.015)}if(e.kind==="window"){let u=n.walls.find(f=>f.floor===e.floor&&f.kind==="window"&&f.x===e.x-(o?1:0)&&f.z===e.z-(o?0:1)),d=n.walls.find(f=>f.floor===e.floor&&f.kind==="window"&&f.x===e.x+(o?1:0)&&f.z===e.z+(o?0:1));i($i,0,2.38,.13,1.08,.042,.044);let h=a&&e.x<0?"#fac985":l?"#f68c69":"#70c6bd";for(let f of[-1,1])if(!(f===-1&&u||f===1&&d)){for(let x=0;x<4;x++)i(x%2?h:Qn,f*(.455-x*.059),1.75,.152+x%2*.017,.076,1.29,.047,.021,0,0,f*.044);i(Pc,f*.396,1.46,.21,.23,.06,.05,.024)}if(a&&e.x>0)for(let f=0;f<5;f++)i("#fff5cc",f*.2-.4,2.24,.146,.19,.23,.069,.035),i(f%2?h:"#ffe9bb",f*.2-.4,2.17,.155,.19,.09,.07,.032)}if(e.kind==="wall"){if(a&&e.x===3.5){i(Qn,.2,2.22,.13,.61,.77,.39,.042),i("#779696",.2,1.96,.28,1,.135,.58,.06),i(Qn,.2,1.9,.26,.99,.066,.56,.032);let u=[nr,Ki,Qn];for(let d=0;d<3;d++)s(u[d],d*.154-.04,2.13,.46,.118,.24,.118),s($i,d*.154-.04,2.268,.46,.127,.039,.127)}if(a&&e.x===.5){i($i,0,1.81,.22,.93,.081,.32,.021);for(let u=0;u<3;u++)s([Ki,Qn,nr][u],u*.28-.3,2,.225,.21,.32,.21),s(Pc,u*.28-.3,2.179,.225,.218,.048,.218);for(let u of[-1,1])s($i,u*.21,1.6,.165,.044,.34,.044),s(u<0?nr:$i,u*.21,1.49,.18,.229,.068,.229,Math.PI/2)}if((a&&e.x===-1.5||l&&e.z===-3.5)&&c(0,1.85,.75,.93,"#8bd2d8"),o&&e.x===-3.5&&e.z===0&&(i(Qn,.36,1.63,.133,.74,1,.123,.052),i("#a9d8db",.36,1.63,.202,.64,.9,.03),i("#cdeaf0",.32,1.7,.224,.036,.68,.032,0,0,0,-.5)),!o&&e.x===-2&&e.z===2.5&&c(0,1.76,.78,1.06,"#ec9379"),!o&&e.x===-1&&e.z===-1.5&&(s(Qn,0,1.89,.12,.69,.11,.69,Math.PI/2),s("#eab458",0,1.89,.18,.617,.031,.617,Math.PI/2),s(Zh,0,1.89,.2,.544,.02,.544,Math.PI/2),i(Ki,0,1.99,.224,.042,.27,.04),i(Ki,.079,1.89,.224,.19,.043,.039)),a&&e.x===-4.5){i($i,0,1.84,.17,.81,.072,.3),s(nr,-.09,2,.18,.29,.25,.29);for(let u=0;u<6;u++)r(u%2?"#67963a":Ki,Math.sin(u)*.144-.09,2.17,.21+.06*Math.cos(u),.138,.29,.103,0,0,-.76*Math.sin(u))}}}function Tm(n){let{box:e,mesh:t}=Kn(),i=3.88;for(let r of[-1,1]){e("#d56d4a",0,3.2,r*2.08,10.7,.14,4.52,0,r*.33);for(let o=0;o<11;o++)e(o%2?"#cc5e3c":"#d96541",0,i+.116-o*.131,r*(.21+o*.386),10.75,.089,.42,0,r*.33)}e("#fa9965",0,i+.14,0,10.92,.17,.23,.06),e($i,-3.3,3.6,.9,.73,1.47,.74),e(Qn,-3.3,4.27,.9,.84,.16,.85);let s=t();return s.position.y=(n.floors-1)*3,s}function Em(n,e){let{box:t,disk:i,ball:s,mesh:r}=Kn(),o=[],a=(l,c=0,u=0,d=0)=>{let h=l.mesh();return e.add(h),h.position.set(c,u,d),h};if(n.kind==="fridge"){let l=Kn();l.box("#cceee4",-.47,0,0,.94,1.38,.18,.068),l.box($i,-.79,-.08,.114,.06,.75,.068,.029),l.box(Zh,-.33,.16,.107,.31,.36,.02,0,0,0,.1),l.ball(nr,-.33,.29,.119,.09,.07,.04),l.box(Ki,-.41,.138,.133,.106,.024,.021),l.box(Pc,-.3,.063,.133,.159,.024,.021);let c=a(l,.47,1.31,.375);for(let u=0;u<3;u++){let d=u*.393+.75;t(Qn,0,d,.29,.82,.055,.12);for(let h=0;h<3;h++)i([Pc,Ki,nr][(u+h)%3],h*.25-.24,d+.154,.265,.162,.26,.162)}e.add(r()),o.push((u,d)=>{let h=u[0]?.queue[0];c.rotation.y=u[0]?.pose==="fridge"?Math.min(1,(h.duration-h.remaining)*2.1,h.remaining*2)*1.31:0})}else if(n.kind==="bed")for(let l of[-1,1]){let c=Kn(),u=Kn();u.box("#ffca68",l*.36,.84,-.63,.43,.38,.16,.08,.2,.1,l*.15);let d=a(u);c.box(n.quality===3?"#596eaa":Ki,l*.42,.789,.27,.936,.498,1.75,.23),c.box($v,l*.42,.954,-.365,.954,.202,.34,.08);for(let f=0;f<4;f++)c.box(Qn,l*.42,1.045,.56+.064*f,.65,.021,.027);let h=a(c);o.push((f,x)=>{let m=f.some(g=>g.pose==="sleep"&&Math.sign(g.queue[0]?.side)===l);h.visible=m,d.visible=!m,h.scale.y=1+.016*Math.sin(x*2.1)})}else if(["counter","stove","sink","shower"].includes(n.kind)){if(n.kind==="counter")for(let c=0;c<6;c++)s(c%2?nr:"#77a540",Math.sin(c*2.4)*.16,1.026,Math.cos(c*2.4)*.12,.121,.092,.146);if(n.kind==="shower"||n.kind==="sink"){let c=n.kind==="shower";for(let u=0;u<(c?15:3);u++)i("#a2e8ee",Math.sin(u*2.4)*(c?.26:.03),c?1.26:1.13,Math.cos(u*2.4)*(c?.26:.03),.013,c?1.94:.245,.013)}if(n.kind==="stove")for(let c=0;c<5;c++)s("#f9ede0",Math.sin(c)*.09,.18*c,.2,.09,.127,.09);let l=r();e.add(l),o.push((c,u)=>{l.visible=!!c.length,n.kind==="stove"&&(l.position.y=1.21+u%1*.21),n.kind==="shower"&&(l.position.y=.12*Math.sin(u*13))})}return o.length?(l,c)=>o.forEach(u=>u(l,c)):null}function Cm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new bt,c=0;for(let u=0;u<n.length;++u){let d=n[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Am(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let x=Am(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Am(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Et(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let x=0;x<t;x++){let m=u.getComponent(h,x);a.setComponent(h+d,x,m)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Qt="#fff6df",ia="#f8fdff",ci="#ecb05a",un="#343747",rn="#758592";var sa="#e47253";var hn="#865138";var jh="#99d9c0";function Lc(n){let{box:e,disk:t,ball:i,mesh:s}=Kn(),{w:r,d:o}=Ht[n.kind],a=["","#c78955","#b56b4a","#673c39"][n.quality]||"#c78955",l=["","#efb874","#d89a68","#f5dac0"][n.quality]||"#efb874",c=["","#389a98","#3b907e","#3f5d89"][n.quality]||"#389a98",u=["","#e88358","#47aba7","#596eaa"][n.quality]||c,d=(m=.73,g=r,p=o)=>{for(let _ of[-1,1])for(let b of[-1,1])e(hn,_*(g/2-.08),m/2,b*(p/2-.08),.078,m,.078)};function h(m,g,p,_){t(sa,m,g+_*.24,p,_*.55,_*.48,_*.55),t("#ffac75",m,g+_*.44,p,_*.6,_*.09,_*.6);for(let b=0;b<8;b++){let y=b*2.4;i(["#207761","#449653","#8dbb44"][b%3],m+_*.23*Math.sin(y),g+_*(.79+.1*(b%3)),p+_*.23*Math.cos(y),_*.23,_*.91,_*.26,.48,y,.4*Math.sin(b))}}let f=()=>{e(hn,0,.43,0,r-.1,.85,o-.1),e(c,0,.49,0,r-.01,.79,o-.02,.02),e(Qt,0,.927,0,r,.085,o,.028);for(let m of[-1,1])e("#60b5a4",m*r*.24,.49,o/2,r*.46,.72,.035),e(ci,m*.09,.69,o/2+.033,.05,.14,.035)};switch(n.kind){case"bed":e(hn,0,.25,0,1.9,.37,2.4,.07),e(a,0,.69,-1.12,1.92,1.35,.16,.065),e(Qt,0,.5,0,1.85,.23,2.24,.08),e(u,0,.56,.35,1.92,.28,1.7,.11),e(jh,0,.68,-.35,1.93,.15,.32,.06);for(let m of[-1,1])e(Qt,m*.46,.71,-.78,.82,.22,.46,.106,.23,0,m*.04);for(let m=0;m<4;m++)e("#f2cc7d",0,.704,.67+.065*m,1.78,.012,.026);break;case"sofa":case"armchair":d(.27),e(u,0,.35,0,r,.42,o,.13),e(u,0,.75,-.39,r,1,.25,.1);for(let m of[-1,1])e(u,m*(r/2-.105),.59,0,.225,.6,.99,.1),e(jh,m*(r-.42)/4,.54,.11,(r-.44)/2,.18,.78,.085),e(m===1?"#ffc458":"#fff0c1",m*(r/2-.4),.84,-.12,.45,.43,.19,.075,-.15,-m*.25,m*.22);break;case"fridge":e("#87afa6",0,1,-.114,r,2,.52,.056);for(let m of[-1,1])e("#a3cdc6",m*.438,1,0,.063,2,.72,.027);e("#cceee4",0,1.96,0,r,.083,.73,.027),e("#b9dbcf",0,.32,.37,r,.57,.18,.07);break;case"counter":case"sink":case"basin":case"stove":if(f(),n.kind==="stove"){e(un,0,.98,0,.9,.03,.77);for(let m of[-1,1])for(let g of[-1,1])t(rn,m*.215,1,g*.18,.28,.03,.28);e(un,0,.47,.465,.86,.72,.05,.023),e(rn,0,.38,.5,.75,.41,.035);for(let m=0;m<4;m++)t(Qt,m*.17-.26,.72,.5,.09,.04,.09,Math.PI/2)}else n.kind==="counter"?(e(a,0,.98,0,.71,.04,.51,.02),h(.28,1,-.17,.29)):(e(rn,0,.98,0,r*.71,.03,o*.66,.015),e("#96d5d4",0,1,0,r*.57,.025,o*.45,.01),e(ci,0,1.14,-o*.37,.05,.34,.05),e(ci,0,1.3,-o*.23,.05,.05,.22));break;case"table":case"coffee":case"desk":case"computer":{let m=n.kind==="coffee"?.43:.76;if(d(m),e(l,0,m,0,r,.105,o,.05),n.kind==="computer")e(un,0,1.2,-.18,.85,.58,.084,.032),e("#66c5da",0,1.22,-.13,.77,.45,.025),e(un,0,.93,-.2,.08,.21,.08),e(un,0,.83,.18,.58,.04,.18),t(c,0,.46,.63,.54,.12,.54),t(rn,0,.24,.63,.11,.45,.11);else if(e(Qt,0,m+.062,0,.38,.012,o),h(0,m+.07,0,.33),n.kind==="table")for(let g of[-1,1])t("#d48d4f",g*.53,.824,0,.477,.02,.477),t(ia,g*.53,.841,0,.419,.038,.419),t(Qt,g*.53,.864,0,.33,.017,.33),t(c,g*.36,.911,-.3,.142,.19,.142),e(rn,g*.526,.832,.264,.217,.022,.03);break}case"chair":d(.46),e(a,0,.47,0,r,.11,o,.04),e(a,0,.75,-.23,r,.64,.08,.036),e("#ffc758",0,.55,.04,.48,.08,.43,.04);break;case"rug":e("#ecaa63",0,.012,0,r,.015,o),e("#ffeabf",0,.022,0,r-.14,.008,o-.14);for(let m=-5;m<=5;m++)e("#de8661",m*.22,.029,0,.095,.006,o-.25);break;case"wardrobe":case"shelf":{e(hn,0,1,-o/2+.04,r,2,.08);for(let m of[-1,1])e(a,m*(r/2-.05),1,0,.09,2,o);for(let m=0;m<5;m++)if(e(l,0,.085+.48*m,0,r,.085,o),m<4)for(let g=0;g<8;g++)e([sa,Qt,ci,c,rn][(g+m*3)%5],-.45+g*.123,.27+m*.48,0,.108,.26+g%3*.035,.33);if(n.kind==="shelf"){for(let m=0;m<4;m++)for(let g=0;g<8;g++)e([sa,Qt,ci,c,rn][(g+m*3)%5],-.45+g*.123,.27+m*.48,-.235,.108,.26+g%3*.035,.035);h(.33,2.06,0,.48)}if(n.kind==="wardrobe")for(let m of[-1,1]){e(a,m*.38,1,.31,.75,2,.084,.03),e("#db9b6c",m*.38,1,-.321,.74,1.89,.025);for(let g=0;g<6;g++)e("#efb681",m*.38+.098*g-.246,1,-.342,.045,1.78,.036,.014);i(ci,m*.085,1,.38,.09,.09,.09)}break}case"lamp":case"light":{let m=n.kind==="lamp"?1.68:1;m===1&&(e(a,0,.25,0,r,.5,o,.06),e(l,0,.52,0,r,.08,o,.024)),t(hn,0,.05,0,.4,.06,.4),t(ci,0,m/2,0,.05,m,.05),t("#ffdb80",0,m,0,.52,.43,.52),t(Qt,0,m+.2,0,.53,.033,.53);break}case"plant":h(0,0,0,.93);break;case"bin":t(rn,0,.33,0,.45,.66,.45),t(un,0,.62,0,.46,.05,.46);break;case"tv":e(a,0,.28,0,r,.45,o,.04),e(l,0,.52,0,r,.07,o),e(un,0,.61,0,.48,.16,.19),e(un,0,1.014,0,1.38,.81,.106,.05),e("#315569",0,1.017,.06,1.27,.69,.02),e(rn,0,1.014,-.055,.33,.24,.051,.022),e(hn,0,.706,-.12,.126,.59,.117),e(c,0,.565,-.154,.327,.043,.167);break;case"bath":case"shower":{let m=n.kind==="shower";e(ia,0,m?.07:.32,0,r,m?.14:.64,o,.067),e("#70d3cf",0,m?.145:.65,0,r-.19,.021,o-.18,.01),m&&(e("#8fc7c8",0,1,-.46,1,2,.08),t(rn,0,1.21,-.37,.068,2.42,.068),e(rn,0,2.44,-.2,.06,.06,.4),t(rn,0,2.42,0,.35,.08,.35));break}case"toilet":i(ia,0,.29,.05,.64,.54,.69),t(Qt,0,.49,.05,.64,.086,.65),t("#8bccd8",0,.54,.05,.42,.02,.47),e(ia,0,.61,-.3,.57,.62,.2,.048);break;case"bench":d(.51);for(let m=0;m<4;m++)e(l,0,.49,-.22+m*.147,r,.085,.134,.021);for(let m of[-1,1])e(hn,m*.76,.69,-.26,.072,.69,.072);for(let m=0;m<3;m++)e(a,0,.68+m*.155,-.23,r,.126,.055,.021);break;case"tree":t(hn,0,.96,0,.23,1.92,.23);for(let m=0;m<7;m++){let g=Math.sin(2.4*m),p=Math.cos(2.4*m),_=1.81+m*.16;i(["#25875e","#56af62","#6ebe49"][m%3],g*.43,_,p*.43,1.6,1.36,1.62),i("#ff9f29",g*1.12,_-.2,p*1.12,.25,.26,.25)}break;case"flower":e(a,0,.18,0,r,.36,o,.04),e(hn,0,.35,0,r,.06,o);for(let m=0;m<10;m++){let g=m%5*.218-.44,p=.49+Math.sin(m*2)*.054,_=m>=5?.122:-.122;i("#7db840",g,p,_,.29,.34,.31),i([sa,Qt,ci,"#e55d80"][m%4],g,p+.16,_,.17,.13,.17),i(ci,g,p+.226,_,.069,.056,.069)}break;case"pool":e(ia,0,.227,0,r,.45,o,.1),e("#257b97",0,.455,0,r-.26,.04,o-.26,.02),e("#4cc8de",0,.476,0,r-.35,.015,o-.35);for(let m of[-1,1])e(Qt,m*(r/2-.078),.495,0,.15,.13,o,.041),e(Qt,0,.495,m*(o/2-.078),r,.13,.15,.041),t(rn,.7+m*.24,.69,1.2,.056,.68,.056),e(rn,.7+m*.24,1,1.34,.056,.056,.33,.022);for(let m=0;m<7;m++)e("#96eff6",Math.sin(m*2.7),.49,Math.cos(m*2.7)*.78,.41,.01,.036,0,0,m*.16);break;case"stairs":for(let m=0;m<12;m++)e(a,0,.125*(m+1),1.1-.2*m,r,.25*(m+1),.2),e(l,0,.25*(m+1),1.11-.2*m,r,.047,.22,.02),m%2===0&&e(hn,.48,.25*(m+1)+.33,1.11-.2*m,.055,.7,.055);e(hn,.48,2.24,0,.078,.078,3.8,.028,.895);break;case"game":case"microwave":if(f(),n.kind==="microwave"){e(rn,0,1.23,0,.84,.49,.56,.035),e(un,-.075,1.23,.29,.59,.38,.04,.022);for(let m=0;m<2;m++)t(Qt,.31,1.15+.16*m,.291,.097,.06,.097,Math.PI/2)}else{e(un,0,1.38,-.16,1.19,.74,.08,.037),e("#40547e",0,1.38,-.1,1.12,.64,.04),e(Qt,0,1.04,.15,.66,.13,.2,.04);for(let m of[-1,1])e(m===1?c:sa,.44*m,1.08,.16,.17,.12,.19,.04)}break;case"gym":e(rn,0,.074,0,r,.14,o,.032),e(un,0,.144,0,r-.16,.015,o-.05);for(let m of[-1,1])e(rn,m*.42,.63,-.58,.075,1.21,.075,.025,.14);e(un,0,1.22,-.48,r,.14,.24,.051),e("#5fdbdc",0,1.31,-.48,.46,.025,.13);break;case"art":case"easel":case"mirror":{if(n.kind==="easel")for(let g of[-1,1])e(a,g*.25,.87,0,.055,1.74,.06,.015,.15,0,g*.09);let m=n.kind==="mirror"?1:1.4;e(hn,0,m,0,r,n.kind==="mirror"?1.9:.88,.097,.034),n.kind==="mirror"?e("#bbe1e6",0,1,.05,r-.09,1.76,.045,.02):(e("#97d5dc",0,m,.054,r-.086,.79,.023),t(ci,-r*.19,m+.12,.073,.28,.024,.28,Math.PI/2),e(c,0,m-.214,.083,r-.09,.31,.019),e(jh,.1,m-.14,.098,r*.31,.038,.02),e(Qt,-.1,m-.28,.098,r*.29,.037,.02));break}case"guitar":i(a,0,.36,0,.51,.63,.18),i(l,0,.54,0,.46,.51,.184),t(un,0,.52,.09,.19,.04,.19,Math.PI/2),e(hn,0,1.07,0,.106,.76,.08,.03),e(hn,0,1.46,0,.18,.23,.095,.03);for(let m=-1;m<=1;m++)e(Qt,.026*m,.85,.115,.008,1.09,.009);break;case"piano":e(un,0,.66,-.19,r,1.32,.37,.056),e(un,0,.796,.08,r,.216,.56,.034);for(let m=0;m<20;m++)e(Qt,m*.065-.617,.896,.24,.063,.045,.24),m%7!==2&&m%7!==6&&e(un,m*.065-.584,.93,.191,.031,.038,.13);e(ci,0,1.09,.002,.19,.074,.025),e(hn,0,.44,.63,.58,.14,.44,.052);for(let m of[-1,1])e(hn,m*.22,.21,.63,.048,.42,.3);break}let x=s();return x.position.set(n.x,n.floor*3,n.z),x.rotation.y=n.yaw,x.userData={type:"item",id:n.id},x.animate=Em(n,x),x.traverse(m=>m.userData=x.userData),x}var to="#fff5da",Dc="#8c5c46";function Kv(n,e){let{box:t,mesh:i}=Kn(),s=n.items.filter(a=>a.kind==="stairs"&&a.floor===e-1).map(ii);function r(a,l,c,u,d,h,f,x=0){let m=s.find(C=>Math.abs(C.x-l)<(C.w+d)/2-.001&&Math.abs(C.z-u)<(C.d+f)/2-.001);if(!m)return t(a,l,c,u,d,h,f,x);let g=l-d/2,p=u-f/2,_=l+d/2,b=u+f/2,y=Math.max(g,m.x-m.w/2),T=Math.min(_,m.x+m.w/2),S=Math.max(p,m.z-m.d/2),E=Math.min(b,m.z+m.d/2);y>g+.003&&r(a,(g+y)/2,c,u,y-g,h,f),T<_-.003&&r(a,(T+_)/2,c,u,_-T,h,f),S>p+.003&&r(a,(y+T)/2,c,(p+S)/2,T-y,h,S-p),E<b-.003&&r(a,(y+T)/2,c,(b+E)/2,T-y,h,b-E)}r(Dc,0,-.153,0,10.22,.27,8.22,.045);for(let a=0;a<10;a++)for(let l=0;l<8;l++){let c=a-4.5,u=l-3.5,d=c<-2&&u>0,h=n.tiles.find(f=>f.x===c&&f.z===u&&f.floor===e)?.color;if(d)for(let f=0;f<4;f++)r(h||(f===1||f===2?"#daece4":"#81c4c6"),c+(f%2-.5)*.5,-.012,u+(Math.floor(f/2)-.5)*.5,.49,.027,.49);else for(let f=0;f<3;f++)r(h||["#ebbc8e","#f5cca0","#efc693","#e4b47d","#ecc190"][Math.abs(3*a+7*l+2*f)%5],c,-.013,u+(f-1)/3,.994,.028,.329)}for(let a of n.tiles.filter(l=>l.floor===e&&(Math.abs(l.x)>5||Math.abs(l.z)>4))){r(Dc,a.x,-.093,a.z,1,.15,1);for(let l=0;l<4;l++)r(a.color,a.x,-.017,a.z+(l-1.5)*.25,.99,.04,.235)}let o=i();return o.position.y=e*3,o}function Rm(n,e,t){let i=Kn(),{box:s,mesh:r}=i,o=e.color||"#dfe1c5";if(e.kind==="door"&&t)return;let a=t?.19:2.6;if(e.kind==="window"&&!t){s(o,0,.43,0,1,.86,.14),s(o,0,2.44,0,1,.32,.14);for(let c of[-.47,0,.47])s(to,c,1.57,0,.065,1.44,.15);s(to,0,1.71,0,1,.058,.15),s(to,0,.86,0,1,.09,.38),s(to,0,2.29,0,1,.093,.22)}else if(e.kind==="door"){for(let c of[-.466,.466])s(Dc,c,1.1,0,.068,2.22,.17);s(o,0,2.4,0,1,.4,.14),s(Dc,0,2.22,0,1,.1,.18)}else s(o,0,a/2,0,1,a,.14);s(to,0,a,0,1,.085,.2),e.kind!=="door"&&s(to,0,.08,0,1,.146,.18),t||wm(n,e,i);let l=r();return l.rotation.y=e.w<e.d?Math.PI/2:0,l.position.set(e.x,e.floor*3,e.z),l.userData={type:"wall",id:e.id},l}function Qv(n){let{box:e,ball:t,mesh:i}=Kn();e("#a85e3d",.43,1.08,0,.86,2.16,.093,.027);for(let a of[-1,1]){for(let l=0;l<2;l++)e("#dc9062",.43,.57+l*1.03,a*.045,.65,.82,.057,.032);t("#ffce64",.73,1.03,a*.082,.116,.116,.116)}let s=new Nt,r=i(),o=n.w<n.d;return s.position.set(n.x-(o?0:.43),n.floor*3,n.z+(o?.43:0)),s.rotation.y=o?Math.PI/2:0,r.userData={type:"wall",id:n.id},r.layers.set(1),s.add(r),{pivot:s,panel:r}}function Im(n){if(!n.length)return;let e=n.map(i=>(i.updateMatrix(),i.geometry.clone().applyMatrix4(i.matrix))),t=new ft(Cm(e),Yh);return e.forEach(i=>i.dispose()),t.castShadow=t.receiveShadow=!0,t}function Pm(n,e){let t=new Nt,i=[],s=[],r,o=[],a=[];function l(){e.remove(t),t.traverse(u=>{u.geometry?.dispose(),u.userData.privateMaterial&&(u.material.map.dispose(),u.material.dispose())})}function c(u=0){l(),t=new Nt,e.add(t),i=[],s=[],o=[],a=[],r=Tm(n),r.position.y=u*3,t.add(r),t.add(Mm(n,u));for(let h=0;h<=u;h++)t.add(Kv(n,h));for(let h of n.items)if(h.floor===u||h.kind==="stairs"&&h.floor===u-1){let f=Lc(h);t.add(f),o.push({m:f,o:h}),f.animate&&(s.push(f),f.children.forEach(x=>x.traverse(m=>m.layers.set(1))))}for(let h of n.walls)if(h.floor<=u){let f=Rm(n,h,!1),x=Rm(n,h,!0);t.add(f),x&&t.add(x);let m=h.kind==="door"?Qv(h):null;m&&(m.pivot.userData={type:"wall",id:h.id},t.add(m.pivot)),i.push({o:h,high:f,low:x,door:m})}let d=new Map;for(let h of i){let{o:f}=h,x=(f.w>f.d?"z"+f.z:"x"+f.x)+"f"+f.floor;d.has(x)||d.set(x,[]),d.get(x).push(h)}for(let h of d.values()){let f=Im(h.map(m=>m.high)),x=Im(h.map(m=>m.low).filter(Boolean));a.push({o:h[0].o,high:f,low:x}),t.add(f),x&&t.add(x)}}return c(),{rebuild:c,clear:l,get group(){return t},update(u,d,h,f,x,m,g,p,_,b){let y=!g&&(m<.41||Math.hypot(u.x,u.z)>15)&&n.walls.length>15;r.visible=y;let T="";if(!g){for(let{o:S,m:E}of o)if(E.visible=!y,!y&&_?.floor===f&&["shelf","wardrobe","fridge","shower"].includes(S.kind)&&_.using!==S.id){let C=S.x-_.x,w=S.z-_.z,M=Math.abs(C*h-w*d),R=C*d+w*h,L=S.kind==="wardrobe"?.86:.66;R>0&&M<L&&R*Math.tan(b)<1.9&&(E.visible=!1,T+=S.id)}}for(let S of s)S.animate(n.people.filter(E=>E.using===S.userData.id),p);for(let S of[i,a])for(let{o:E,high:C,low:w,door:M}of S){let R=y||x||E.floor<f||(E.w>E.d?(E.z-u.z)*h<-.2:(E.x-u.x)*d<-.2);if(M){M.pivot.visible=R;let k=n.people.reduce((V,W)=>W.floor===E.floor?Math.min(V,Math.hypot(W.x-E.x,W.z-E.z)):V,2);M.panel.rotation.y=Math.min(1,Math.max(0,(1.39-k)*1.8))*1.51}let L=!!g==(S===i);C.visible=L&&R,w&&(w.visible=L&&!R)}return T}}}var{sin:Jh,cos:Uc,PI:$h}=Math,ei=(n,e)=>new Re(n).multiplyScalar(e),Qi=(n,e,t)=>new Re(n).lerp(new Re(e),t);function Nc(n,e){let t=[],i=[],s=[],r=[],o=[],a=[];function l(u,d=0,h=0,f=0){let x=new zr,m=t.push(x)-1;x.position.set(d,h,f),u.add(x);function g(E,C,w,M,R=1){i.push(E,C,w),s.push(M.r*R,M.g*R,M.b*R),o.push(m,0,0,0),a.push(255,0,0,0)}function p(E,C,w,M=!0){for(let R=0;R<(M?w:w-1);R++){let L=(R+1)%w;r.push(E+R,E+L,C+R,E+L,C+L,C+R)}}function _(E,C,w=12,M=null){let R=new Re(E);w=e?Math.max(4,w>>1):w;let L=0,k=!1;C.forEach(([V,W,N,z=0,O=0],Z)=>{let ee=i.length/3,ce=.84+.16*Z/(C.length-1);if(W===0&&N===0){if(g(O,V,z,R,ce),Z)for(let j=0;j<w;j++)r.push(L+j,L+(j+1)%w,ee);k=!0}else{for(let j=0;j<w;j++){let ie=j*$h*2/w,xe=O+W*Jh(ie),ue=z+N*Uc(ie);g(xe,V,ue,M?M(xe,V,ue,R):R,ce),k&&r.push(L,ee+(j+1)%w,ee+j)}Z&&!k&&p(L,ee,w),k=!1}L=ee})}function b(E,C,w,M,R,L,k,V=10){let W=[],N=e?3:Math.max(4,Math.floor(V/2));for(let z=0;z<=N;z++){let O=z*$h/N,Z=z===N?0:Jh(O);W.push([w-Uc(O)*L,R*Z,k*Z,M,C])}_(E,W,V)}function y(E,C,w=7){let M=new Re(E),R=new U(0,0,1),L,k=new U,V=new U,W=new U;C.forEach(([N,z,O,Z,ee=Z],ce)=>{let j=i.length/3,ie=C[ce===0?ce:ce-1],xe=C[Math.min(C.length-1,ce+1)];k.set(xe[0]-ie[0],xe[1]-ie[1],xe[2]-ie[2]).normalize(),Math.abs(R.dot(k))>.97&&R.set(1,0,0),V.crossVectors(k,R).normalize(),W.crossVectors(V,k).normalize(),R.copy(W);for(let ue=0;ue<w;ue++){let Y=ue*$h*2/w,K=Z*Jh(Y),re=ee*Uc(Y);g(N+V.x*K+W.x*re,z+V.y*K+W.y*re,O+V.z*K+W.z*re,M,.88+.12*Uc(Y))}ce&&p(L,j,w),L=j})}function T(E,C,w,M){let R=new Re(E);for(let L=0;L<=w;L++){let k=i.length/3;for(let V=0;V<=C;V++){let[W,N,z,O=1]=M(V/C,L/w);g(W,N,z,R,O)}L&&p(k-C-1,k,C+1,!1)}}function S(E,C,w,M,R,L,k){let V=new Re(E),W=[C,w,M],N=[R/2,L/2,k/2];for(let z=0;z<3;z++)for(let O of[-1,1]){let Z=i.length/3;for(let ee of[-1,1])for(let ce of[-1,1]){let j=W.slice();j[z]+=O*N[z],j[(z+1)%3]+=O*ce*N[(z+1)%3],j[(z+2)%3]+=ee*N[(z+2)%3],g(...j,V)}p(Z,Z+2,2,!1)}}return{node:x,profile:_,oval:b,stroke:y,patch:T,box:S}}function c(){n.updateMatrixWorld(!0);let u=new U;for(let m=0;m<i.length/3;m++)u.fromArray(i,m*3).applyMatrix4(t[o[m*4]].matrixWorld).toArray(i,m*3);let d=new bt;d.setIndex(r),d.setAttribute("position",new at(i,3)),d.setAttribute("color",new Gi(s.map(m=>Math.min(65535,Math.round(65535*m))),3,!0)),d.setAttribute("skinIndex",new xs(o,4)),d.setAttribute("skinWeight",new xs(a,4,!0)),d.computeVertexNormals();let h=new bi({vertexColors:!0}),f=new Bo(d,h);n.add(f);let x=new zo(t);return f.bind(x),f.boundingSphere=new yn(new U(0,.92,0),1.72),f.castShadow=!e,()=>{x.dispose(),d.dispose(),h.dispose()}}return{part:l,bind:c}}var eb=["#ec5339","#09877e","#fff4da","#af82d9","#244777","#ffb520","#317958","#243354","#ec7196","#61b7db","#7478bd"],tb=["#376798","#db9a52","#e7b246","#322d46","#88bfab","#fff5dc","#1c4866","#bb3347","#5966ab"],nb=["#fff5de","#6a3726","#d23232","#59bfa7","#352d41","#d98b2a","#eeeaf2"],no="#ffc44b",fn="#fff6e9",{sin:Kh,cos:ib,PI:Lm}=Math;function sb({look:n,low:e,skin:t,fem:i,shirt:s,jean:r,width:o,sx:a,wet:l},c,u){let{top:d,accessory:h}=n;c.profile(r,[[-.067,0,0],[-.045,.158*o,.108],[.025,.194*o,.128],[.127,.16*o,.109],[.127,0,0]]),u.profile(t,[[.384,.088,.071],[.52,.077,.068],[.625,.08,.08]]);let f=(i?.148:.177)*o,x=[0,1,2,4,5,7,8].includes(d),m=(x?.155:.19)*o,g=[[.069,m*.82,.082],[.121,m,.116],[.156,m*1.04,.121],[.207,x?f:m,.116],[.3,a*.9,.136,.013],[.365,a*.97,.138,.016],[.434,a,.113],[.475,a*.9,.094],[.489,.098,.076],[.49,0,0]];u.profile(s,g,16);let p=d===0?"#ffe9c2":d===6?"#88c890":fn;if(d===3||d===9?u.profile(Qi(s,fn,.21),[[.464,.162,.109],[.508,.107,.099],[.548,.108,.092],[.55,.069,.069]]):d===6?u.oval(ei(s,.73),0,.446,-.097,.189,.096,.097):u.profile(p,[[.479,.161,.102],[.499,.103,.089],[.501,.072,.062]],16),d===4||l)for(let _=3;_<7;_++){if(l&&_!==5)continue;let b=g[_],y=g[_+1],T=S=>b.map((E,C)=>E+((y[C]??0)-E)*S+(C===1||C===2?.003:0));!b[3]&&y[3]&&(b[3]=0),u.profile(fn,[T(.03),T(.53)],16)}if(!e){if(l)c.profile("#203d56",[[.083,.182*o,.126],[.136,.176*o,.124],[.136,.134*o,.102]]);else if(n.bottom===3)c.profile("#262141",[[.083,.182*o,.126],[.136,.176*o,.124],[.136,.134*o,.102]]),c.stroke(fn,[[-.032,.121,.126,.004],[0,.111,.134,.004],[.025,.082,.14,.004]]),c.stroke(fn,[[.032,.121,.126,.004],[0,.111,.134,.004],[-.016,.079,.14,.004]]);else if(x){c.profile("#633631",[[.086,.182*o,.125],[.129,.173*o,.122],[.131,.15*o,.11]]),c.box(no,0,.109,.126,.068,.036,.009),c.box("#70422c",0,.109,.132,.049,.022,.006);for(let _ of[-1,1])c.box(r,_*.086*o,.11,.11,.018,.055,.014)}else x||u.profile(ei(s,.78),[[.109,m,.122],[.144,m*1.05,.125]]);if([0,2,6,7].includes(d))for(let _ of[-1,1])if(d===6)u.stroke(fn,[[.06*_,.481,.091,.005],[.065*_,.422,.124,.006],[.07*_,.372,.15,.005],[.065*_,.331,.148,.005]]);else{let b=d===0?"#ff8770":d===2?"#f4cba3":"#4d5372";u.patch(b,6,4,(y,T)=>{let S=_<0?1-y:y;return[_*(.047+(S-.5)*.004+T*(S*.123-.047)),.402+T*.092,.145-.045*T-.008*S]})}if(d===1||d===2||d===7){for(let _=0;_<3;_++)u.oval(no,0,.427-.045*_,_===0?.12:.153,.009,.009,.006,8);d===7&&(u.patch("#a4253a",4,4,(_,b)=>[(_-.5)*(.053-.024*b),.234+.23*b,.127+.037*Kh(b*Lm)-.015*b]),u.oval("#8d2339",0,.452,.114,.028,.021,.017))}if(d===8||d===9){let _=d===8?fn:"#c7fff2";for(let b=0;b<5;b++){let y=b/5*Lm*2;u.oval(_,.088+.023*Kh(y),.358+.023*ib(y),.14-.012*Kh(y),.016,.016,.009,8)}u.oval(no,.088,.358,.148,.015,.015,.014,8)}if(d===10){u.stroke(fn,[[0,.478,.104,.005],[0,.406,.133,.005],[0,.363,.161,.005],[0,.301,.155,.005],[0,.214,.121,.005],[0,.127,.123,.005]]);for(let _=0;_<4;_++)u.oval(fn,-.016,.428-_*.081,[.122,.158,.147,.122][_],.01,.01,.006,7);u.oval("#ffdb7c",.09,.361,.147,.038,.038,.012,14),u.oval(s,.104,.369,.156,.029,.03,.008,12),u.profile("#d8def9",[[.128,m*1.04,.126],[.138,m*1.048,.128]])}(h===3||d===0)&&(u.stroke(no,[[-.099,.488,.106,.004],[-.062,.447,.13,.004],[0,.409,.148,.004],[.062,.447,.13,.004],[.099,.488,.106,.004]]),u.oval(no,0,.398,.141,.014,.017,.007))}}function rb({part:n,skin:e,width:t,low:i,jean:s,look:r,wet:o},a,l){let{bottom:c}=r,u=n(a,.099*l*t,0,0),d=[2,4,6,7].includes(c),h=d?e:s,f=c===1||c===5||c===8,x=f?.083:.073,m=d?[[-.158,.085*t,.095]]:[[-.14,.089*t,.102],[-.032,.097*t,.111],[.039,.078,.081]];u.profile(h,[[-.45,0,0],[-.426,.055,.054],[-.39,x,.074],[-.321,x,.078],...m]),d&&(u.profile(s,[[-.219,.096*t,.107],[-.208,.098*t,.11],[0,.108*t,.122]]),i||u.profile(Qi(s,fn,.15),[[-.231,.099*t,.112],[-.198,.099*t,.113]]));let g=n(u.node,0,-.389,0);if(g.profile(h,[[-.392,.057,.058],[-.325,f?.079:.062,.065],[-.162,x,.08,-.012],[-.063,x*.91,.071],[.003,x*.94,.07],[.04,x*.8,.057],[.06,0,0]]),!i&&!o){let T=d?fn:Qi(s,fn,.27);if(g.profile(T,[[-.366,f?.08:.066,.072],[-.319,f?.083:.069,.071],[-.316,.056,.055]]),c===8)for(let S=0;S<3;S++)u.oval("#dde3ff",S%2?.026:-.023,-.113-S*.094,[.098,.091,.077][S],.009,.012,.007,7),g.oval("#dde3ff",S%2?-.023:.025,-.087-S*.091,.066,.01,.011,.007,7)}let p=n(g.node,0,-.383,0);if(p.node.name=l<0?"rightAnkle":"leftAnkle",o){if(p.profile(e,[[-.092,0,0,.043],[-.089,.049,.097,.043],[-.067,.063,.109,.045],[-.028,.06,.098,.033],[0,.057,.063],[.041,.051,.056],[.061,0,0]]),!i)for(let T=0;T<5;T++)p.oval(e,l*(T-2)*.023,-.067,.146-.006*T,.018-.001*T,.022,.031,7);return{thigh:u.node,leg:g.node,foot:p.node}}let _=nb[r.shoes],b=[1,4,5].includes(r.shoes),y=b?"#432737":fn;if(r.shoes===6)return p.profile(_,[[-.092,0,0,.045],[-.088,.057,.121,.048],[-.053,.066,.134,.05],[-.019,.063,.112,.032],[.002,.058,.068],[.053,.056,.059],[.056,0,0]]),p.oval("#b8c5f8",0,-.055,.15,.058,.03,.041,10),p.oval("#b8c5f8",0,-.049,-.045,.061,.041,.045,10),{thigh:u.node,leg:g.node,foot:p.node};if(i||p.oval(_,0,.005,0,.061,.063,.063,10),p.profile(_,[[-.065,.079,.151,.053],[-.033,.079,.14,.049],[-.016,.075,.105,.023],[.013,.071,.083,.01],[.039,.069,.077],[.043,.051,.056]]),p.profile(y,[[-.092,0,0,.054],[-.091,.081,.149,.055],[-.057,.082,.153,.055],[-.052,.078,.149,.055]]),!i){let T=r.shoes===0?"#ee7856":fn;r.shoes===4?p.profile(_,[[.014,.078,.085],[.097,.078,.079],[.102,.062,.066]]):p.oval(b?ei(_,.77):T,0,.015,-.061,.046,.023,.024,8);for(let S=0;S<3;S++){let E=.087+S*.021,C=.028-.011*S;p.stroke(b?y:T,[[-.046,C-.012,E-.008,.005],[0,C,E,.005],[.046,C-.012,E-.008,.005]],5)}b||p.oval(T,l*.074,-.021,.028,.008,.013,.043,8)}return{thigh:u.node,leg:g.node,foot:p.node}}function ob({part:n,look:e,low:t,skin:i,shirt:s,sx:r,body:o},a,l){let{top:c}=e,u=n(a,l*r,.431,0),d=[3,6,7,9,10].includes(c),h=c===5,f=d?s:i,x=o===1?.076:.065;if(u.profile(f,[[-.31,0,0],[-.294,.037,.038],[-.264,.05,.052],[-.177,.054,.06],[-.101,x,.067],[-.021,x,.07],[.033,.056,.05],[.061,0,0]]),!h){let p=c===0?"#ff8973":[1,4].includes(c)?fn:ei(s,.9),_=c===2?.087:x+.009;u.profile(s,[[-.126,_,.076],[-.074,_+.004,.079],[-.008,_,.077],[.044,.063,.065],[.063,.041,.045],[.07,0,0]]),!d&&!t&&u.profile(p,[[-.143,_+.005,.079],[-.114,_+.006,.081]])}let m=n(u.node,0,-.263,0);m.profile(f,[[-.255,.036,.035],[-.156,.044,.047],[-.061,.052,.056],[.012,.048,.048],[.047,.031,.032],[.052,0,0]]),d&&!t&&m.profile(ei(s,.74),[[-.24,.043,.039],[-.189,.048,.05]]),c===10&&m.profile("#d8def9",[[-.237,.046,.045],[-.22,.047,.046]]),e.accessory===4&&m.profile(no,[[-.249,.043,.042],[-.22,.047,.048]]);let g=n(m.node,0,-.247,0);if(g.node.name=l<0?"rightWrist":"leftWrist",g.profile(i,[[-.108,0,0],[-.077,.026,.043],[-.056,.034,.052],[-.016,.034,.045],[.014,.031,.032]]),!t){g.stroke(i,[[-l*.012,-.015,.026,.019],[-l*.023,-.035,.051,.017],[-l*.031,-.052,.057,.014],[-l*.043,-.063,.054,.002]]);for(let p=0;p<4;p++){let _=(p-1.5)*.022,b=[.109,.122,.129,.124][p];g.stroke(i,[[0,-.061,_,.016],[0,-.085,_,.014],[-l*.012,-b+.009,_,.012],[-l*.022,-b,_,.003]],6)}}return{arm:u.node,hand:m.node,palm:g.node}}function Dm(n,e){let{look:t,part:i}=n,s=[1,1.12,.87,1.23][t.body],r=(n.fem?.195:.221)*s,o=n.wet?n.fem?"#e65b47":"#147f99":eb[t.top],a={...n,shirt:o,jean:tb[t.bottom],body:t.body,sx:r,width:s},l=i(e,0,.864,0);l.node.name="pelvis";let c=i(l.node);sb(a,l,c);let u;if([2,7].includes(t.bottom)){let h=i(l.node);h.profile(a.jean,[[-.236,.273*s,.194],[-.096,.222*s,.169],[.025,.206*s,.143],[.101,.175*s,.129]],20),h.profile(fn,[[-.25,.283*s,.201],[-.224,.273*s,.194]],20),u=h.node}let d=[-1,1].map(h=>({s:h,...rb(a,l.node,h),...ob(a,c.node,h)}));return{waist:l.node,torso:c.node,limbs:d,skirt:u}}function Um({part:n,low:e},t,i){if(i>=1||e)return null;let s=n(t),r=n(t),o=1-i,a=.49*o,l=Math.min(.046,o);if(s.box("#e4aa64",0,o-l/2,a-.037,.474,l,.337),o>.06)for(let u of[-1,1])s.box("#9b5b39",u*.186,o/2,a-.037,.042,o,.294);o>.19&&(s.box("#df9e5e",0,o*.44,a-.251,.401,.038,.158),s.box("#9b5b39",0,o*.215,a-.251,.339,o*.43,.118));let c=o*.264;return r.box("#ec9a52",0,.541+c/2,.067,.417,c+.026,.379),r.box("#ffdc85",0,.559+c,.067,.417,.019,.379),{step:s.node,seat:r.node}}var{PI:zn,sin:Xt,cos:Ti,sqrt:Nm,abs:Oc,max:Fc,min:zw}=Math,ra="#fff8e9",io="#221725",Qh="#ffbe42",ab=["#72351c","#1d785e","#315ea1","#9a5c1e","#527382"];function Fm({part:n,low:e,look:t,age:i,fem:s,skin:r,color:o},a){let l=i<13,{face:c,hair:u,nose:d,accessory:h,eyes:f}=t,x=i>=16?t.beard:0,m=n(a,0,.575,.012);m.node.name="head";let{oval:g,profile:p,stroke:_}=m;m.node.scale.setScalar(l?1.15:1),m.node.scale.x*=[1,1.075,1.04,.93][c];let b=[.133,.154,.172,.143][c],y=[[.015,0,0,.081],[.026,.071,.104,.074],[.048,b*.85,.141,.054],[.075,b*1.12,.167,.04],[.113,.202,.193,.022],[.15,.228,.209,.011],[.195,.242,.218,.004],[.238,.247,.221],[.29,.251,.222],[.398,.229,.208,-.008],[.467,.144,.146,-.015],[.503,0,0,-.019]];function T(N,z){let O=1;for(;O<y.length-1&&y[O][0]<z;)O++;let Z=y[O-1],ee=y[O],ce=(z-Z[0])/(ee[0]-Z[0]),j=Z[1]+(ee[1]-Z[1])*ce,ie=Z[2]+(ee[2]-Z[2])*ce;return(Z[3]||0)+((ee[3]||0)-(Z[3]||0))*ce+ie*Nm(Fc(0,1-(N/j)**2))}let S=Qi(r,"#e44e4c",.48);p(r,e?y.filter((N,z)=>![2,4,7].includes(z)):y,e?24:40,(N,z,O,Z)=>O<0?Z:Z.clone().lerp(S,Fc(0,1-((Oc(N)-.157)/.064)**2-((z-.148)/.051)**2)));let E=e?null:n(m.node,0,.219,0),C=e?null:n(m.node,0,.219,0),w=[],M=Qi(o,io,.38);for(let N of[-1,1]){let j=function(ae,Q){let ne=1-((ae-O)/Z)**2-((Q-.219-(ae-O)*ce)/ee)**2;return T(ae,Q)+.0045+.011*Fc(0,ne)},ie=function(ae,Q,ne,We,D,nt){E.patch(ae,10,5,(Ie,Se)=>{let he=2*Ie-1,Je=Q+We*he,we=ne+(Se*2-1)*D*Nm(Fc(0,1-he*he))+(Je-O)*ce;return[Je,we-.219,j(Je,we)+nt,1.08-.27*Se]})},z=u===0||u===4;z||(g(r,.239*N,.179,.002,.042,.063,.034),e||g(S,.251*N,.181,.024,.021,.036,.015,8)),h===1&&g(Qh,.248*N,.126,z?.165:.029,.017,.024,.016);let O=.104*N;if(e){g(ra,O,.218,.194,.058,.046,.026),g(io,O,.22,.213,.038,.046,.016),g(ra,O-.009,.235,.231,.011,.011,.005,8),g(M,O,.298,.194,.057,.011,.018);continue}let Z=[.061,.066,.059,.063,.061][f],ee=[.046,.038,.049,.043,.036][f],ce=N*[0,.165,-.053,.091,-.089][f],xe=.099*N;ie(ra,O,.219,Z,ee,0),ie(io,xe,.219,.039,ee*.974,.0014),ie(ab[f],xe,.216,.035,ee*.89,.0026),ie(io,xe,.224,.025,ee*.69,.0037);for(let[ae,Q,ne]of[[xe-.012,.24,.0095],[xe+.017,.208,.0042]])E.oval(ra,ae,Q-.219,j(ae,Q)+.005,ne,ne,.003,8);let ue=[];for(let ae=0;ae<9;ae++){let Q=ae/8*zn,ne=O-N*Z*Ti(Q),We=.219+ee*Xt(Q)+(ne-O)*ce;ue.push([ne,We-.219,j(ne,We)+.004,.001+Xt(Q*.78)*.0057])}s&&ue.push([O+N*(Z+.014),.016+N*Z*ce,T(O+N*(Z+.014),.236)+.005,4e-4]),E.stroke(io,ue);let Y=[],K=n(m.node,O,.289,.199);w.push(K.node);let re=[];for(let ae=0;ae<7;ae++){let Q=ae/6,ne=O+N*(Q-.5)*.117,We=.208-.014*Xt(zn*Q);Y.push([ne,We-.219,T(ne,We)+.005,.001+.005*Xt(zn*Q)]);let D=.29+.013*Xt(zn*Q)-.008*Q;re.push([ne-O,D-.289,T(ne,D)-.19,.002+(s?.01:.014)*Xt(zn*(.18+Q*.82)),.006])}if(C.stroke(io,Y),K.stroke(M,re),c===0||c===1)for(let[ae,Q]of[[.135,.153],[.166,.149],[.15,.136]])g(ei(r,.58),ae*N,Q,T(ae,Q)+.001,.0035,.0035,.003,6);if(i>=65){let ae=ei(r,.74);for(let Q of[.188,.2])_(ae,[[.158*N,Q,T(.158,Q)+.004,.002],[.188*N,Q-.01,T(.188,Q-.01)+.004,2e-4]],4)}if(h===2){let ae=[];for(let Q=0;Q<=22;Q++){let ne=Q/22*zn*2;ae.push([O+.079*Xt(ne),.219+.068*Ti(ne),.25-.025*N*Xt(ne),.006])}_("#3a2831",ae),_("#3a2831",[[N*.182,.221,.226,.007],[N*.23,.237,.126,.005],[N*.256,.216,0,.004]])}}h===2&&!e&&_("#3a2831",[[-.026,.225,.273,.006],[0,.232,.273,.006],[.026,.225,.273,.006]]);let R=[.034,.029,.043,.023][d],L=[.026,.042,.024,.02][d];p(ei(r,.985),[[.139,0,0,.217],[.146,R*.69,.022,.222],[.153,R,.03,.22],[.164,R*.99,.034,.22],[.175,R*.86,.028,.22],[.168+L,R*.39,.013,.213],[.198+L,0,0,.213]],16);let k=e?null:n(m.node,0,.105,.214),V=Qi(r,"#942e38",s?.81:.72),W=e?null:n(m.node,0,.1,.215);if(e)g(V,0,.1,.211,.047,.012,.008);else{let N=[];for(let z=-5;z<=5;z++){let O=z*.011,Z=Oc(z)/5;N.push([O,.014*Z*Z-.006,-.005*Z*Z+.002,.001+.007*(1-Z*Z),.007])}k.stroke(V,N),k.stroke("#65292a",N.map(([z,O,Z,ee])=>[z,O+.004,Z+.005,ee*.53,.003])),W.oval("#521f2a",0,0,.005,.051,.035,.009,14),W.oval("#ef7376",0,-.018,.011,.028,.012,.004),W.oval(ra,0,.015,.013,.043,.012,.004)}if(x===1||x===3){let N=x===3?.59:1;if(p(o,[[.002,0,0,.089],[.023,.098*N,.102,.092],[.048,b*.91*N,.129,.077],[.071,b*1.03*N,.139,.074],[.084,b*1.01*N,.126,.08]]),x===1&&!e)for(let z of[-1,1])_(o,[[.073,.055,.188,.014],[.124,.068,.159,.032],[.174,.092,.116,.033],[.208,.132,.073,.026],[.228,.213,.063,.016]].map(([Z,...ee])=>[Z*z,...ee]))}if(x===1||x===2)for(let N of[-1,1])_(o,[[0,.127,.221,.008],[.03*N,.128,.218,.015],[.059*N,.125,.211,.013],[.084*N,.111,.202,.002]]);return lb(m,{hair:u,accessory:h,color:o,low:e,age:i}),{head:m.node,lids:E?.node,blink:C?.node,brows:w,smile:k?.node,mouth:W?.node}}function lb({oval:n,profile:e,stroke:t,patch:i},{hair:s,accessory:r,color:o,low:a,age:l}){let c=l>=65?Qi(o,"#e6d9ce",.48):ei(o,1.34),u=ei(o,.73),d=r===5,h=s===0||s===4;if(s!==7){let f=s===2||s===5,x=f?.268:.278;i(o,a?16:36,a?7:12,(m,g)=>{let p=(m-.5)*2*zn,_=Ti(p),b=.212+(_>0?.136:.103)*_+.015*Xt(4*p),y=Math.acos((b-.271)/x)*(1-g),T=g&&s===2?.003*Ti(16*p+g*6):0,S=Xt(y)*(g===0?.81:1);return[Xt(p)*S*((f?.27:.272)+T),.271+x*Ti(y),-.013+_*.255*S,.85+.15*g+.038*Xt(12*p+g*3)]}),h&&n(u,0,s===0?.169:.055,-.13,.263,s===0?.279:.456,.163,18);for(let m of[-1,1]){let g=[[.13,.441,.132,.007],[.197,.371,.126,.041],[.224,.317,.103,.038],[.233,.253,.077,.029],[.228,.18,.069,.004]];h&&(g[4][3]=.049,s===0?g.push([.237,.093,.083,.061],[.231,.013,.07,.054],[.192,-.043,.051,.003]):g.push([.239,.074,.116,.061],[.227,.012,.157,.067],[.253,-.072,.162,.065],[.266,-.143,.136,.049],[.237,-.214,.157,.004]),n(o,.232*m,.094,-.046,.058,.191,.132)),t(o,g.map(([p,..._])=>[m*p,..._]),a?5:10),!a&&!f&&t(c,[[.218,.265,.022,.005],[.259,.304,-.032,.023],[.233,.357,-.105,.026],[.161,.413,-.175,.038],[.068,.469,-.177,.002]].map(([_,...b])=>[m*_,...b]),8),s===4&&t(c,[[.017,.44,.145,.026],[.065,.461,.165,.078],[.139,.436,.154,.09],[.196,.385,.134,.072],[.245,.281,.119,.052],[.246,.198,.115,.028],[.229,.128,.116,.002]].map(([_,...b])=>[m*_,...b]),a?6:11),s===6&&(n(Qh,m*.259,.286,-.127,.057,.068,.072),n(o,.297*m,.142,-.118,.103,.155,.095),n(c,.321*m,.029,-.094,.073,.103,.068))}if(s===1&&(n(o,0,.587,-.138,.161,.128,.149,16),e(Qh,[[.493,.126,.119,-.143],[.506,.144,.137,-.143],[.526,.144,.136,-.143],[.538,.132,.124,-.143]],20),!a))for(let m=-1;m<=1;m++){let g=[];for(let p=0;p<=12;p++){let _=p/12*zn;g.push([m*.07+.015*Ti(_),.578+(.115-.016*Oc(m))*Xt(_),-.14+.125*Ti(_),(.026-Oc(m)*.003)*Xt(_)])}t(m===0?c:o,g)}if(s===3){let m=a?9:15;for(let g=0;g<m;g++)n(g%3===0?c:o,Xt(g*zn*2/m)*.217,.431+.023*Xt(g*7),Ti(g*zn*2/m)*.211,.098,.103,.092,a?8:10);if(!a)for(let g=0;g<9;g++)n(g%3===0?c:o,Xt(g*zn*2/9)*.117,.515+.01*Xt(g*7),Ti(g*zn*2/9)*.113,.098,.082,.083)}if(s===0||s===6){let m=s===0?7:5;for(let g=0;g<m;g++){let p=g/(m-1)-.5,_=s===0?.327:.318+.074*(p+.5),b=.245-.281*p*p;t(g%3===0?c:o,[[.221*p,.491,.116,.017],[.287*p,.46,.159,.059],[.348*p,.421,b-.02,.063],[.374*p,.37,b,.046],[.393*p,_,b-.005,.006]],a?6:9)}}s===5&&(t(o,[[-.206,.318,.098,.019],[-.172,.399,.146,.069],[-.104,.478,.16,.089],[.003,.509,.16,.095],[.103,.499,.149,.085],[.194,.47,.108,.073],[.223,.459,.048,.045],[.235,.47,-.014,.002]],a?7:13),t(c,[[-.079,.417,.218,.001],[-.012,.454,.241,.021],[.075,.461,.232,.023],[.144,.447,.207,.022],[.208,.45,.151,.012],[.237,.461,.092,.002]],a?5:10),t(o,[[.048,.499,.044,.036],[.123,.537,.073,.065],[.196,.567,.04,.031],[.212,.596,.019,.001]],a?5:9)),s===1&&(t(o,[[.121,.42,.14,.037],[.076,.447,.163,.077],[.004,.445,.19,.089],[-.076,.416,.211,.092],[-.155,.388,.184,.073],[-.219,.343,.139,.043],[-.246,.283,.102,.003]],a?7:13),t(o,[[.042,.437,.159,.05],[.121,.426,.165,.084],[.194,.392,.148,.064],[.235,.323,.119,.039],[.222,.279,.107,.002]],a?7:11),a||(t(c,[[.081,.434,.236,.002],[.042,.413,.259,.017],[0,.389,.271,.016],[-.079,.361,.279,.015],[-.15,.345,.237,.007],[-.183,.329,.213,.001]]),t(c,[[.102,.467,.226,.001],[.152,.436,.243,.012],[.204,.406,.202,.012],[.241,.335,.16,.001]])))}if(d){let f=[];for(let x=0;x<=20;x++){let m=x/20*zn;f.push([.26*Ti(m),.245+.302*Xt(m),.03,.024])}t("#e53d46",f)}}var{PI:cb,sin:Vn,cos:ui}=Math,Ei="#fff7e2",so="#aabec3",ir="#a44b2a",sr="#ffc54e",kc="#392435",rr="#59b74f",ub=new Set(["read","readStand","cook","stir","paint","serve","carry","raw","dirty","fridge","book","pick","eat","eatStand","water","guitar","clean","repair","wash","shower","bath"]);function Om(n){let e="",t,i,s;function r(a){let l=ub.has(a)?a:"";if(e===l||(t&&(n.remove(t),s(),t=null,i=null,s=null),e=l,!l))return;t=new Nt;let{part:c,bind:u}=Nc(t,!1),d=c(t),h=c(d.node),{box:f,oval:x,stroke:m}=d;switch(l){case"pick":case"book":f("#227b86",0,0,0,.202,.253,.061),f(Ei,.008,0,0,.191,.239,.045),f(sr,0,0,.032,.148,.178,.004),f("#309596",0,0,.035,.134,.168,.004);break;case"readStand":case"read":{for(let g of[-1,1]){let p=c(d.node);p.box("#227b86",g*.101,0,0,.202,.253,.045),p.box(Ei,g*.098,0,-.013,.191,.239,.045),p.box(sr,g*.093,0,.024,.147,.181,.004),p.box("#309596",g*.093,0,.027,.134,.168,.004);for(let _=0;_<5;_++)p.box("#ba9975",g*.099,.066-_*.032,-.037,.123,.006,.003);p.node.rotation.y=.35*g}f("#154957",0,0,0,.025,.253,.055),f(sr,.087,.015,.008,.075,.069,.004),h.box(Ei,.088,0,0,.171,.222,.005);for(let g=0;g<5;g++)h.box("#be9c71",.081,.066-g*.032,-.004,.115,.006,.002);break}case"cook":f("#394758",0,0,-.041,.033,.031,.13),f(so,0,-.027,.105,.018,.068,.179),f(Ei,0,-.061,.105,.016,.009,.176);for(let g=0;g<7;g++)h.oval(g%2?rr:"#ef6737",.011+.067*ui(g*2.7),.018,.027+.052*Vn(g*2.7),.031,.027,.023,7);break;case"stir":d.profile("#323244",[[0,0,0],[.005,.148,.148],[.06,.192,.192],[.071,.191,.191],[.073,.176,.176],[.056,.169,.169],[.009,.143,.143],[.009,0,0]],18),m(kc,[[.127,.039,0,.021],[.205,.068,-.061,.021],[.342,.067,-.163,.031]]),x("#fb9f42",0,.055,0,.174,.021,.174,14);for(let g=0;g<12;g++)x(g%3===0?rr:g%3===1?Ei:"#e04329",.133*ui(g*.823),.074,.133*Vn(g*.823),.034,.024,.031,7);h.stroke(ir,[[0,0,0,.009],[0,.044,-.016,.016],[0,.196,-.127,.012],[0,.269,-.186,.016]]),h.oval(ir,0,.029,0,.044,.058,.018);break;case"paint":m(ir,[[0,0,-.076,.007],[0,0,.103,.013],[0,0,.165,.008]]),x("#ee5736",0,0,.18,.021,.019,.041,8),h.oval("#db9558",.179,.165,.345,.115,.013,.149);for(let g=0;g<4;g++)h.oval(["#fc6243","#3d8fba","#ffe066",rr][g],.179+.068*ui(1.59*g),.18,.345+.077*Vn(1.59*g),.026,.012,.026,7);break;case"fridge":case"raw":{let g=l==="raw",p=g?.365:.217;f("#d1eadf",0,-.013,0,p,.039,.194),f("#4aa394",0,.002,0,p+.006,.021,.199),x("#dc4236",-.033,.052,.014,.055,.05,.058),x(rr,-.036,.1,.016,.028,.012,.021,7),x("#e38f21",.049,.049,.016,.032,.036,.088,9),g&&(f(Ei,.121,.092,-.008,.089,.17,.091),f("#368cc1",.121,.164,-.008,.091,.029,.093),x(rr,-.116,.061,.013,.047,.061,.069));break}case"serve":case"dirty":case"carry":case"wash":case"eat":case"eatStand":{if(d.profile("#5ab7c8",[[0,0,0],[.001,.121,.121],[.037,.19,.19],[.04,.174,.174],[.018,.134,.134],[.02,0,0]],20),d.profile(Ei,[[.019,.133,.133],[.04,.175,.175],[.02,.13,.13],[.021,0,0]],20),l!=="wash"&&l!=="dirty"){x("#ef9841",0,.044,0,.114,.028,.08);for(let g=0;g<9;g++){let p=g/9*cb*2;x(g%3===0?rr:g%3===1?"#e04329":Ei,.093*ui(p),.059,.063*Vn(p),.038,.031,.032,8)}}l.startsWith("eat")?(h.stroke(so,[[-.079,0,-.045,.012],[0,0,0,.009],[.074,0,.041,.009]]),h.oval(so,.083,.001,.047,.034,.01,.025),h.oval(sr,.083,.012,.047,.028,.014,.021)):l==="wash"&&(h.box(sr,0,0,0,.104,.045,.066),h.box(rr,0,-.023,0,.104,.009,.066));break}case"guitar":x(ir,-.188,0,0,.21,.198,.064,16),x("#e99838",-.19,0,.016,.2,.187,.059,16),x(ir,.011,.002,0,.151,.152,.061,14),x("#e99838",.007,0,.016,.149,.143,.06,14),x(kc,-.023,0,.072,.062,.062,.009,14),f(kc,.35,0,.03,.532,.078,.062),f(ir,.592,0,.034,.107,.099,.063),f(kc,-.218,0,.074,.029,.113,.021);for(let g=0;g<5;g++)f(Ei,.166,.012*(g-2),.083,.752,.003,.003);for(let g=0;g<8;g++)f(so,.174+.046*g,0,.061,.006,.082,.005);for(let g=0;g<3;g++)for(let p of[-1,1])x(sr,.552+g*.041,.053*p,.05,.012,.015,.01,7);break;case"water":d.profile("#3caa9c",[[-.131,0,0],[-.129,.118,.116],[.046,.102,.107],[.058,.114,.117],[.047,.096,.105]]),m("#207c81",[[0,-.088,.058,.048],[0,-.01,.167,.031],[0,.055,.27,.024],[0,.074,.307,.041]]),m("#207c81",[[0,.039,-.093,.018],[0,.136,-.082,.018],[0,.137,.059,.018],[0,.045,.088,.018]]);for(let g=0;g<7;g++)h.oval("#83dfff",.021*Vn(g*7),-.058*g,.022*ui(g*9),.012,.024,.012,6);break;case"clean":f(ir,0,.559,0,.032,1.14,.032),f("#379d90",0,.049,0,.357,.056,.112),f(sr,0,.021,0,.343,.048,.11);break;case"repair":f(so,0,.048,0,.041,.203,.015),f("#ef6737",0,-.017,0,.056,.139,.032),x(so,0,.151,0,.048,.05,.019);break;case"bath":case"shower":for(let g=0;g<21;g++){let p=g*1.28;x(g%3?Ei:"#a4e7ed",.211*ui(p),.09+.13*(g%3),.172*Vn(p),.061,.063,.071,7)}for(let g=0;g<10;g++)h.oval("#baf2f8",.181*ui(g*5),g*.097,.245*Vn(g*5),.014,.042,.013,6);break}i={a:d.node,b:h.node},s=u(),n.add(t)}function o(a,l,c){if(r(a),!t)return;let{a:u,b:d}=i,h=Vn(l*3.1);switch(a){case"pick":u.position.set(.085,.405-.147*c,.517-.35*c),u.rotation.x=-.121*c,u.rotation.y=1.47*(1-c);break;case"book":u.position.set(.058,.258,.167),u.rotation.x=-.121;break;case"readStand":case"read":u.position.set(0,.307,.401),u.rotation.x=.725+.018*h,d.position.z=-.042,d.rotation.y=.42+2.42*Math.min(1,Math.max(0,(l%3.1-2.34)*1.8));break;case"cook":u.position.set(-.04,.335+.047*ui(l*11),.49),d.position.set(.039,.229-u.position.y,.121);break;case"stir":u.position.set(-.196,.244,.608),u.rotation.x=-.156,d.position.set(.081*Vn(7*l),.057,-.043+.067*ui(7*l));break;case"paint":u.position.set(-.134+.139*h,.414+.094*Vn(l*5),.423),d.position.copy(u.position).negate();break;case"serve":u.position.set(0,.176-.091*c,.408+.164*c),u.rotation.x=-.236*c;break;case"fridge":{let f=ef(c);u.scale.setScalar(c>.21?1:.001),u.position.set(-.073,.386-.183*f,.502-.191*f);break}case"dirty":case"raw":case"carry":u.position.set(0,.185,.411);break;case"eat":case"eatStand":{let f=a==="eatStand";u.position.set(f?.096:0,f?.198:.238,f?.369:.477);let x=oa(l);d.position.set(-.095-u.position.x,.303+.369*x-u.position.y,.44-.239*x-u.position.z);break}case"wash":u.position.set(.024,.225,.487),d.position.set(-.051+.068*Vn(l*8),.07,.02*ui(l*8));break;case"guitar":u.position.set(.021,.219,.254),u.rotation.z=.203;break;case"water":{u.position.set(.087,.217,.395),u.rotation.x=.66+.115*h,d.rotation.x=-u.rotation.x-.24;let f=l*1.5%.058;d.position.set(0,.074-f*ui(d.rotation.x),.307-f*Vn(d.rotation.x));break}case"clean":u.position.set(.399*h,-.727,.61),u.rotation.set(-.263,0,.293*h);break;case"repair":u.position.set(-.104,.126,.463),u.rotation.z=.47*Vn(l*8);break;case"bath":case"shower":d.position.y=.118-l*1.46%.24;break}}return{update:o,dispose:()=>r("idle")}}var oa=n=>Math.max(0,Math.min(1,.5-.64*Math.cos(n*3.24))),ef=n=>Math.max(0,Math.min(1,(n-.32)*1.98));var{PI:Gn,sin:ke,cos:Hn,sqrt:hb,acos:rf,abs:km,min:fb,max:ro}=Math,aa=2*Gn,es=(n,e=0,t=1)=>ro(e,fb(t,n)),db=new Set(["sit","eat","read","computer","play","toilet","bath"]),pb=new Set(["talk","laugh","argue","shake","hug"]),mb=new Set(["cook","stir","wash","serve","paint","fridge","pick"]),gb=new Set(["eat","computer","play"]),Bm=new U(0,-1,0),tf=new U,zm=new U,or=new U,Bc=new U,la=new nn,Vm=new nn,Hm=new nn,xb=new sn;function lt({arm:n,hand:e,s:t},i,s,r,o){or.set(s,r,o).sub(n.position);let a=.263,l=.303,c=es(or.length(),.052,a+l-5e-4);or.normalize();let u=(c*c+a*a-l*l)/(2*c);Bc.set(t*.45,-1,-.37),Bc.addScaledVector(or,-Bc.dot(or)).normalize(),tf.copy(or).multiplyScalar(u).addScaledVector(Bc,hb(ro(0,a*a-u*u))),zm.copy(or).multiplyScalar(c).sub(tf),la.setFromUnitVectors(Bm,tf.normalize()),Hm.copy(la).invert(),Vm.setFromUnitVectors(Bm,zm.normalize().applyQuaternion(Hm)),n.quaternion.slerp(la,i),e.quaternion.slerp(Vm,i)}function en(n,e,t=0,i=0,s=0){la.setFromEuler(xb.set(t,i,s)),n.quaternion.slerp(la,e)}function nf(n,e,t,i,s){n.position.x+=e*(t-n.position.x),n.position.y+=e*(i-n.position.y),n.position.z+=e*(s-n.position.z)}function _b(n,e,t,i,s){if(!n.lids)return;let{lids:r,blink:o,mouth:a,smile:l,brows:c}=n,u=e==="laugh",d=e==="argue",h=t%3.73,x=e==="sleep"||u?0:es(km(h-2.85)*11);r.scale.set(1,ro(.001,x),1),x<.1&&r.scale.setScalar(1e-4),o.scale.setScalar(x<.1?1:1e-4);let g=e==="eat"||e==="eatStand"?.35*oa(t):s?.08+(u?.84:.58)*(.5-.5*Hn(17*t)):0;a.scale.setScalar(1e-4),g>.08&&a.scale.set(.62+.37*g,g,1);let p=d||i<35;g>.11?l.scale.setScalar(1e-4):l.scale.set(p?-.85:1,(p?-1:1)*(.35+km(i-43)*.014),1);for(let _=0;_<2;_++){let b=c[_];b.rotation.z=(_===0?-1:1)*(d?.35:p?-.25:0),b.position.y=.289+(d?-.01:u?.021:s?.014*(1+ke(7*t)):0)}}function yb({thigh:n,leg:e,foot:t},i,s,r,o){let a=r?.38:.59,l=r?.34:.325,c=i<a,u=c?i/a:(i-a)/(1-a),d=c?l*(1-u*2):l*(2*u*u*(3-2*u)-1),h=c?0:ke(Gn*u)**1.4,f=s-.092-h*(r?.287:.143),x=.389,m=.383,g=es(Math.hypot(d,f),.01,x+m),p=-Math.atan2(d,f)-rf(es((g*g+x*x-m*m)/(2*g*x),-1,1)),_=Gn-rf(es((x*x+m*m-g*g)/(2*x*m),-1,1));en(n,o,p),en(e,o,_),en(t,o,-p-_+h*(r?.78:.4)*Hn(Gn*u))}function vb(n,e,t,i,s,r,o,a,l){let{arm:c,hand:u,palm:d,s:h}=n,f=ke(3.1*t),x=.04*h;switch(e){case"computer":case"play":{let m=e==="play";lt(n,s,h*(m?.195:.112)+(m?.1:.035)*f,.263+.019*ke(21*t+h*1.41),.433+.022*ke(7*t+h)),x=.05;break}case"book":lt(n,s,.053+h*.105,.213,.194);break;case"readStand":case"read":{let m=h>0?es((t%3.1-2.12)*1.23):0;lt(n,s,h*(.184-.27*ke(Gn*m)**2),.249+.118*ke(Gn*m),.294);break}case"eat":case"eatStand":{let m=oa(t);h<0?lt(n,s,-.146,.308+.336*m,.398-.18*m):lt(n,s,.22,e==="eat"?.23:.199,.386);break}case"serve":lt(n,s,h*.155,.186-.091*l,.402+.113*l);break;case"carry":lt(n,s,h*.176,.199,.391);break;case"wash":lt(n,s,h>0?.168:-.041+.071*ke(t*8),h>0?.261:.315,.477);break;case"cook":lt(n,s,h>0?.125:-.039,h>0?.246:.336+.047*Hn(t*11),h>0?.51:.44);break;case"stir":h>0?lt(n,s,.127,.289,.443):lt(n,s,-.196+.081*ke(t*7),.472,.392+.067*Hn(t*7));break;case"paint":h>0?lt(n,s,.211,.127,.286):lt(n,s,-.134+.139*f,.414+.094*ke(t*5),.423);break;case"fridge":{let m=ef(l);h>0?lt(n,s,.267-.35*ke(Gn*l),.342,.381-.19*ke(Gn*l)):lt(n,s,-.163,.375-.185*m,.495-.191*m);break}case"pick":lt(n,s,.088+h*(.061+.041*l),.397-.164*l,.484-.298*l);break;case"clean":lt(n,s,.399*f-(h>0?.22:.143)*f,h>0?.087:-.093,h>0?.39:.44);break;case"repair":lt(n,s,h>0?.132:-.107,h>0?.17:.108,h>0?.504:.471);break;case"shower":case"bath":lt(n,s,h*(.173+.051*f),.52+.22*ke(t*4+h*2),.177+.105*Hn(t*4+h*2));break;case"water":lt(n,s,h>0?.117:-.032,h>0?.303:.079,h>0?.412:.35);break;case"guitar":h<0?lt(n,s,-.104,.186+.094*ke(t*11),.337):lt(n,s,.401+.071*f,.314,.295);break;case"dance":lt(n,s,h*(.454+.176*ke(t*5.7+h)),.463+.38*ke(t*5+h*2),.218+.128*f),x=h*.279*f;break;case"hug":lt(n,s,-h*.035,.369+h*.101,.473);break;case"shake":h<0?lt(n,s,-.024,.174+.064*ke(9*t),.479):(en(c,s,.01,0,h*.14),en(u,s,-.196));break;case"talk":case"argue":{let m=e==="argue";lt(n,s,h*(.31+.084*ke(4*t+h)),.239+(m?.22:.123)*ke(5*t+h*2),.312+.148*Hn(t*4+h*2));break}case"laugh":h>0?lt(n,s,.018,.566+.045*f,.234):lt(n,s,-.018,.219,.168);break;case"sleep":lt(n,s,h*.04,.157,.18);break;case"swim":{let m=4*t+h*Gn/2;lt(n,s,h*(.38+.192*ke(m)),.476+.467*Hn(m),.28*ke(m));break}default:if(a)lt(n,s,h*.136,.13,.286);else{let m=o?-Hn((i-.044)*aa)*h:0;en(c,s,.055+(r?.74:.387)*m,.088*h,.132*h+.019*h*ke(2*t)),en(u,s,r?-1.27+.18*m:-.198+.121*m)}}en(d,s,-.063,0,x)}function Gm({body:n,face:e,props:t,supports:i,scale:s,age:r,offset:o,p:a}){let{waist:l,torso:c,limbs:u,skirt:d}=n,{head:h}=e,f="",x=0,m=0;return function(p="idle",_=0,b=.016,y=70,T=a){let S=p==="shake"?_:_+o,E=T.queue?.[0],C=p==="walk"&&E?.pose==="read",w=p==="walk"||p==="run"||p==="sport"||p==="carry",M=p==="run"||p==="sport",R=db.has(p),L=p==="sleep",k=p==="swim",V=p==="dance",W=pb.has(p);f!==p&&(x=f&&b>0?.23:0,f=p,m=0),m+=b;let N=E?.duration&&Number.isFinite(E.remaining)?es(1-E.remaining/E.duration):es(m*1.65);x=ro(0,x-b);let z=x>0?1-Math.exp(-ro(0,b)*18):1,O=S*(M?3.5*.38/.68:1.7*.59/.65)/s%1,Z=O%.5,ee=Hn(aa*(O-.045)),ce=ke(S*2.39),j=.864,ie=0,xe=0,ue=y<35?.109:r>=65?.071:.009,Y=.034*ke(S*1.72),K=.018*ce,re=y<35?.167:.033*ke(S*1.85),ae=.113*ke(S*1.48),Q=-.028*ce,ne=0,We=0;if(w)j=M?Z<.38?.778-.076*ke(Gn*Z/.38):.778+.06*ke(Gn*(Z-.38)/.12):.817-.034*Hn((O-.045)*2*aa),ue=M?.208:.057,Y=(p==="carry"?.038:-.128)*ee,K=.032*ke(O*aa),re=-ue*.63,ae=-Y*.74;else if(R)j=.55/s+.077,xe=.019,ue=p==="sit"?-.082:.075,p==="read"&&(re=.378,ae=.072*ke(S*3)),(p==="computer"||p==="play")&&(ue=.102,re=p==="play"?.248:.11,ae=.08*ke(S*3)),p==="eat"&&(ue=.097,re=.277-.112*oa(S)),p==="bath"&&(ue=-.192,j=.366/s,We=Gn/2);else if(L)j=.748/s+.006*ce,xe=.047,ne=-Gn/2,Y=0,ue=.129,K=0,ae=.142,re=.339;else if(k)j=.38/s+.039*sf(S),ne=1.363,Y=.18*ke(4*S),ue=-.096,re=-.992,ae=.171*ke(4*S);else if(V)ie=.078*ke(S*5),j=.775+.045*Hn(S*10),K=.202*ke(S*5),Y=.238*Hn(5*S),re=.069*ke(10*S),Q=-K*.74;else if(W){let Ie=p==="laugh";ue=Ie?-.091+.048*ke(S*14):p==="argue"?.142:p==="hug"?-.019:.024,Y=.081*ke(5*S),re=Ie?-.123+.067*Hn(S*14):.065*ke(S*6),Q=.083*ke(3*S),ae=-Y,p==="hug"&&(Q=.246,K=.111,ae=-.349,Y=0)}else p==="cook"||p==="wash"||p==="stir"?(ue=.156,re=.367,ae=.041*ke(S*2),K=0,Y=0):p==="serve"?(ue=.236*N,re=.331,K=0,Y=0):p==="readStand"?(re=.42,ae=.072*ke(S*3)):p==="paint"?ae=.115*ke(S*3.1):p==="water"||p==="clean"||p==="repair"?(ue=.24,re=.342,ae=.178*ke(S*3.1)):p==="eatStand"||p==="guitar"?re=.144+.085*ke(S*3.7):(p==="fridge"||p==="pick")&&(ue=.152+.097*ke(S*5));let D=p==="sport"&&T.using?.14:p==="shower"?.15:0;if(i){let Ie=mb.has(p),Se=gb.has(p);i.step.scale.setScalar(Ie?1:1e-4),i.seat.scale.setScalar(Se?1:1e-4);let he=(1-s)/s;Ie&&(j+=he,xe+=.49*he),Se?(j+=.264*he,xe+=(p==="eat"?.423:.346)*he):R&&p!=="bath"&&(xe+=ro(0,.82-s)*.406/s)}nf(l,z,ie,j+D/s,xe),en(l,z,ne,We),nf(c,z,w?.012*ke(O*aa):0,0,0),en(c,z,ue+.008*ce,Y,K),nf(h,z,0,.574,L?.071:.012),en(h,z,re,ae,Q),d&&en(d,z,R?-1.4:0);for(let Ie of u){let{s:Se,thigh:he,leg:Je,foot:we}=Ie;if(w)yb(Ie,(O+(Se>0?.5:0))%1,j,M,z);else if(V){let Be=rf(es((j-.092)/.772));en(he,z,-Be,0,.172*Se+.15*ke(S*5)),en(Je,z,Be*2),en(we,z,-Be)}else en(he,z,R?-1.54:k?.228*Se*sf(S):-.026,0,Se*(k?.042:.017)),en(Je,z,R?p==="bath"?.44:1.55:k?.234*(1+Se*sf(S)):.052),en(we,z,k?.79:-.026,Se*.089);vb(Ie,C?"book":p,S,O,z,M,w,R,N)}_b(e,p,_<.7?_:S,y,W);let nt=C?"book":p==="carry"?E?.pose==="wash"?"dirty":E?.pose==="cook"?"raw":"carry":p;t?.update(nt,S,N)}}function sf(n){return ke(8*n)}var oo={skin:["#ffdbc0","#f6b58c","#db9365","#ba7251","#904d39","#633727","#492727"],face:["Сердечко","Круглое","Скуластое","Овальное"],eyes:["Карие, круглые","Зелёные, миндальные","Голубые, открытые","Янтарные, приподнятые","Серые, узкие"],nose:["Курносый","Прямой","Широкий","Небольшой"],hair:["Каре","Высокий пучок","Короткая","Кудри","Длинная","Волна","Два хвостика","Под ноль"],hairColor:["#622f2b","#271c28","#b45736","#e9b568","#93563b","#d5d3d9","#42344f","#be4e6a"],beard:["Без бороды","Короткая борода","Усы","Бородка"],body:["Среднее","Спортивное","Стройное","Плотное"],top:["Топ «Мандарин»","Поло «Лагуна»","Блуза «Зефир»","Свитер «Сирень»","Тельняшка","Майка «Солнце»","Худи «Лес»","Рубашка «Ночь»","Футболка «Пион»","Джемпер «Небо»","Пижама «Луна»"],bottom:["Джинсы","Чиносы","Юбка «Лето»","Спортивные","Шорты","Белые брюки","Синие шорты","Юбка «Мак»","Брюки «Луна»"],shoes:["Белые кеды","Кофейные туфли","Красные кеды","Мятные кроссовки","Ботинки","Охра","Уютные носки"],accessory:["Нет","Золотые серьги","Очки","Цепочка","Браслет","Ободок"]};function zc(n,e=!1,t=!1){let i=new Nt,s=n.age??28,r=n.gender!=="m",o={};for(let _ of Object.keys(oo)){let b=n.look?.[_];o[_]=oo[_][b]!=null?b:_==="hair"?r?1:5:0}t&&Object.assign(o,{top:5,bottom:6,accessory:0});let{part:a,bind:l}=Nc(i,e),c={part:a,low:e,look:o,age:s,fem:r,wet:t,skin:oo.skin[o.skin],color:oo.hairColor[o.hairColor]},u=new Nt;u.scale.setScalar(s<3?.54:s<8?.65:s<13?.76:s<18?.92:s>=65?.96:1),i.add(u);let d=Dm(c,u),h=Fm(c,d.torso),f=Um(c,i,u.scale.x),x=l(),m=e?null:Om(d.torso),g=Array.from(String(n.id??"")).reduce((_,b)=>(_*17+b.codePointAt(0))%199,0)*.023,p=Gm({body:d,face:h,props:m,supports:f,age:s,scale:u.scale.x,offset:g,p:n});return p(),{root:i,animate:p,dispose(){m?.dispose(),x()}}}var bb=new An,Mb=new ln().rotateX(-Math.PI/2),qm=new Go(.5),Ym=new Gr(.5,0),Zm=new Gr(.5,1),of=new Map,Vc=new Re,af=new Xe,Wm=new Ve,lf=new nn,Sb=new sn,Bt=new U,Ai=new U,wb=new U(0,1,0),cf=new WeakMap;function Xm(n,e){let t=n+"-"+e;return of.has(t)||of.set(t,new On(n*.5,.5,1,e)),of.get(t)}function Tb(n){if(cf.has(n))return cf.get(n);let{position:e,normal:t}=n.attributes,i=n===Ym||n===Zm||n===qm,s=[],r=[],o=[],a=[],l=new Map;for(let u=0;u<e.count;u++){Bt.fromBufferAttribute(e,u),Ai.copy(Bt),i?Ai.normalize():Ai.fromBufferAttribute(t,u);let d=[Bt.x,Bt.y,Bt.z,Ai.x,Ai.y,Ai.z].map(h=>Math.round(h*1e4)).join();l.has(d)||(l.set(d,r.length/3),r.push(Bt.x,Bt.y,Bt.z),o.push(Ai.x,Ai.y,Ai.z)),a.push(l.get(d))}for(let u of n.index?.array||a.keys())s.push(a[u]);let c={indices:s,p:r,n:o};return cf.set(n,c),c}function ca(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Hc(n,e){if(e<=n.length)return n;let t=new n.constructor(Math.max(n.length*2,e));return t.set(n),t}var zt=class{pos=new Float32Array(3072);nor=new Int8Array(3072);rgb=new Uint8ClampedArray(3072);idx=new Uint32Array(6144);size=0;count=0;add(e,t,i,s,r,o,a,l,c=0,u=0,d=0,h=0){c!==null&&lf.setFromEuler(Sb.set(c,u,d,"YXZ")),af.compose(Bt.set(i,s,r),lf,Ai.set(o,a,l)),Wm.getNormalMatrix(af);let{p:f,n:x,indices:m}=Tb(e);Vc.set(t);let g=this.size/3,p=this.size+f.length,_=this.pos=Hc(this.pos,p),b=this.nor=Hc(this.nor,p),y=this.rgb=Hc(this.rgb,p),T=this.idx=Hc(this.idx,this.count+m.length);for(let S=0,E=this.size;S<f.length;S+=3,E+=3){Bt.fromArray(f,S).applyMatrix4(af),_[E]=Bt.x,_[E+1]=Bt.y,_[E+2]=Bt.z,Bt.fromArray(x,S).applyMatrix3(Wm).normalize(),b[E]=Math.round(Bt.x*127),b[E+1]=Math.round(Bt.y*127),b[E+2]=Math.round(Bt.z*127);let C=255*(1+h*f[S+1]);y[E]=Vc.r*C,y[E+1]=Vc.g*C,y[E+2]=Vc.b*C}this.size=p;for(let S=0;S<m.length;S++)T[this.count++]=g+m[S]}box(e,t,i,s,r,o,a,l,c,u){this.add(bb,e,t,i,s,r,o,a,l,c,u)}flat(e,t,i,s,r,o,a=0){this.add(Mb,e,t,i,s,r,1,o,0,a,0)}ball(e,t,i,s,r,o=r,a=r,l=!1,c=.42){this.add(l?Zm:r<=.29?qm:Ym,e,t,i,s,r,o,a,0,0,0,c)}rod(e,t,i,s,r,o,a=1,l=8){this.add(Xm(a,l),e,t,i,s,r,o,r)}stem(e,t,i,s,r,o,a,l,c=.75){Bt.set(r-t,o-i,a-s);let u=Bt.length();lf.setFromUnitVectors(wb,Bt.normalize()),this.add(Xm(c,6),e,(t+r)/2,(i+o)/2,(s+a)/2,l,u,l,null)}build(e,t,i=!0){if(!this.size)return;let s=new bt;s.setAttribute("position",new Et(this.pos.slice(0,this.size),3)),s.setAttribute("normal",new Et(this.nor.slice(0,this.size),3,!0)),s.setAttribute("color",new xs(this.rgb.subarray(0,this.size),3,!0)),s.setIndex(this.size<3*65536?new Gi(this.idx.subarray(0,this.count),1):new Et(this.idx.slice(0,this.count),1)),s.computeBoundingSphere();let r=new ft(s,t);return r.castShadow=i,r.receiveShadow=!0,e.add(r),r}};function Eb(){let e=new Uint8Array(16384);for(let i=0;i<4096;i++){let s=(i%64+.5)*2/64-1,r=(Math.floor(i/64)+.5)*2/64-1,o=Math.max(0,1-s*s-r*r);e[i*4]=e[i*4+1]=e[i*4+2]=255,e[i*4+3]=Math.round(255*o*o*o)}let t=new Wi(e,64,64);return t.magFilter=t.minFilter=gn,t.needsUpdate=!0,t}var ao=new It;function uf(n,e,t,i,s,r=0){let o=s.length+r,a=new Xi(new ln,new En({color:t,map:e,depthWrite:!1,transparent:!0,blending:i?Zo:Bi}),o);a.frustumCulled=!1,a.layers.set(1);let l=(c,u,d,h,f,x,m)=>{ao.position.set(u,d,h),ao.scale.set(f,x,1),m?ao.quaternion.copy(m):ao.rotation.set(-Math.PI*.5,0,0),ao.updateMatrix(),a.setMatrixAt(c,ao.matrix)};return s.forEach((c,u)=>l(u,...c)),n.add(a),{mesh:a,stamp:l}}function jm(n,e){let t=Eb(),i=[],s=[],r=[];for(let[h,f,x]of gr)i.push([h,-.047,f,5.62*x,4.39*x]);for(let h of mt){for(let[f,x]of h.trees)i.push([h.cx+f,-.038,h.cz+x,5.91,4.69]);for(let[f,x]of h.benches)i.push([h.cx+f,-.036,h.cz+x,3.54,1.43]);if(["club","cafe","restaurant"].includes(h.kind))for(let f of[-1,1])i.push([h.cx+f*3.35,-.054,h.cz+6,4.78,3.896]);if(!h.open){for(let f of[-1,1])i.push([h.cx+f*h.w*.415,-.036,h.cz,5.758,h.d*1.846]),i.push([h.cx,-.036,h.cz+f*h.d*.416,h.w*1.685,4.757]);h.kind!=="pool"&&s.push([h.x,-.012,h.z-.486,6.213,4.836])}if(h.kind==="beach")for(let f=-2;f<=2;f++)i.push([h.cx+2.759*f,-.063,h.cz+(f%2===0?1.91:-.731),4.9,4.5]);h.kind==="park"&&i.push([h.cx,-.023,h.cz,8.35,8.35])}for(let{x:h,z:f}of xr)s.push([h,-.01,f,7.79,7.79]),r.push([h,3.39,f,3.47,3.47]);let o=uf(n,t,2701366,!1,i,e.length),a=uf(n,t,16755793,!0,s,e.length),l=uf(n,t,16756565,!0,r),{mesh:c}=o;c.material.opacity=.35;let u=new U,d=new U;return(h,f)=>{let x=h>.015;a.mesh.visible=l.mesh.visible=x,x&&(a.mesh.material.opacity=h*.419,l.mesh.material.opacity=h*.54,f.getWorldDirection(u).multiplyScalar(-.231),r.forEach(([g,p,_,b,y],T)=>{d.set(g,p,_).add(u),l.stamp(T,d.x,d.y,d.z,b,y,f.quaternion)}),l.mesh.instanceMatrix.needsUpdate=!0);let m=0;for(let g of e){if(!g.mesh.visible)continue;let{x:p,z:_}=g.mesh.position;if(o.stamp(i.length+m,p,-.093,_,3.98,3.85),x){let{y:b}=g.mesh.rotation;a.stamp(s.length+m,p+2.66*Math.sin(b),-.089,_+2.66*Math.cos(b),3.12,3.12)}m++}c.count=i.length+m,c.instanceMatrix.needsUpdate=!0,x&&(a.mesh.count=s.length+m,a.mesh.instanceMatrix.needsUpdate=!0)}}var lr=16774879,ar=2638947,qt=-.08,ff=Math.PI,ha=[15227459,3387568,16759609,6325715,16773843,12280712,7777643];function Ab(n,e){function t(i,s,r,o,a,l,c){c?n.flat(i,e+s,l,r,o,a):n.flat(i,r,l,e+s,a,o)}for(let i of[!1,!0]){t(6189444,0,i?-7.5:0,5,i?115:132,qt-.037-(i?.001:0),i);for(let o=-50;o<=50;o+=25){let a=i&&o===50;for(let l of[-1,1]){t(5596283,2.38*l,a?o-5:o,.23,a?10:19.92,qt-.024,i),t(16180676,2.57*l,o,.14,19.98,qt+.035,i);for(let c=0;c<10;c++)t(c%4===0?14798008:15324605,3.37*l,o-9+c*2,1.42,1.97,qt+.03,i);if(t(15982276,2.14*l,a?o-4:o,.065,a?8:16.3,qt-.023,i),Math.abs(o+l*12.5)<49){for(let c=-3;c<=3;c++)t(lr,c*.62,o+8.99*l,.33,1.26,qt-.02,i);t(lr,1.09*(i?-l:l),o+8.03*l,2.04,.12,qt-.02,i)}}for(let l=-3;l<=(a?-1:3);l++)t(lr,0,o+2.28*l,.09,1.34,qt-.022,i)}}}function Cb(n,e,t,i){n.rod(ar,t,.3,i,.29,.74,.72),n.rod(ar,t,1.81,i,.142,2.96,.79),n.rod(14522703,t,.67,i,.21,.076),n.rod(14522703,t,2.95,i,.19,.076),n.rod(ar,t,3.12,i,.17,.12,2.85),e.rod(16770732,t,3.39,i,.34,.49,1.43),n.rod(ar,t,3.72,i,.77,.21,.22),n.ball(15449190,t,3.87,i,.16)}function Rb(n,e){for(let i of wa){n.flat(15324605,i,-.057,50.77,5.132,1.64),n.flat(15655626,i,-.058,49.97,5.1,.19);for(let s=-2;s<=2;s++){let r=i+s*1.044;n.rod(4220020,r,.223,50.7,.139,.587,.76),n.rod(16766604,r,.489,50.7,.125,.095)}}n.box(16768413,0,qt-.14,54.64,142,.22,6.6),n.box(16312238,0,qt-.143,58.4,142,.2,1.67),n.box(10217671,0,qt-.21,59.74,143,.27,1.4),n.box(5954272,0,qt-.22,61.74,145,.26,2.88),n.box(2474441,0,qt-.237,64.9,145,.26,3.48),n.box(2861778,0,qt-.265,70,145,.26,7.1),n.box(3313089,0,qt-.58,0,500,.46,500);for(let i=0;i<142;i++)n.ball(16773045,i-70.5,qt-.045,59.07,1.76,.04,e()*.73+.47),n.ball(16580589,i-70.5,qt-.055,59.54,1.76,.043,e()*.73+.47);let t=new zt;for(let i=0;i<295;i++){let s=e()*146-73,r=60.2+e()*22,o=r<60.45?-.14:r<63.1?-.158:r<66.6?-.18:r<73.51?-.2:-.41;t.flat(i%3===0?15464929:10282208,s,o,r,.32+e()*1.97,.06+e()*.13)}for(let i of[-36,36]){for(let s=0;s<21;s++)n.box(s%3===0?13141338:14657137,i,.09,57.5+s*.55,3,.18,.52);for(let s of[-1,1])for(let r=0;r<6;r++){let o=i+s*1.25,a=57.8+r*2.08;n.rod(8672327,o,.05,a,.31,1.58),n.rod(lr,o,.77,a,.34,.11),r<5&&n.box(10250585,o,.64,a+1.04,.13,.13,2.08)}}return t}function Ib(n,e){for(let t of[-1,1])for(let i=0;i<13;i++){let s=t*(70+e()*4),r=-62+i*10,o=(r>35?.45:1)*(9+e()*12);n.ball(i%2?8633726:7713402,s,-.53,r,21,o,19,!0,.69),i!==12&&(n.ball(i%3?8828793:10207601,r,-.56,s<0?s:-71,24,o,21,!0,.88),n.ball(i%2?7843466:6463115,s*1.18,1.68,r-25,35,o*1.73,27,!0,.86),n.ball(i%2?6397076:8039816,r-2,1.68,-86+e()*6,29,o*1.83,33,!0,1))}}function hf(n,e,t,i,s){let r=new zt;r.rod(t,0,.03,0,1.91,.56,1.25,12),r.rod(lr,0,.31,0,2.42,.15,1,12),r.rod(14988416,0,.412,0,2.13,.08,1,12),r.rod(ar,0,1.83,0,.09,3.25),r.rod(lr,.5,1.9,0,1.07,2.66,.08,3),r.rod(t,-.49,1.65,0,.95,2.14,.08,3),r.box(t,.194,3.4,0,.39,.2,.04);let o=r.build(n,e);return o.scale.z=.61,o.position.set(i,-.11,s),o}function Pb(n,e,t){let i=new zt,s=3561328,r=13556951;i.box(ar,0,.205,0,1.39,.19,2.89),i.box(t,0,.514,0,1.52,.59,3.01),i.box(t,0,.795,-.04,1.45,.138,2.77),i.box(t,0,1.09,-.11,1.27,.53,1.57),i.box(t,0,1.36,-.11,1.31,.1,1.64);for(let a of[-1,1]){for(let l of[-1,1])i.stem(2503492,a*.68,.253,l*.967,a*.81,.253,l*.967,.61,1),i.stem(r,a*.81,.253,l*.967,a*.828,.253,l*.967,.325,1),i.box(s,a*.638,1.106,l*.36-.11,.048,.36,.63);i.box(s,0,1.08,-.11+a*.896,1.24,.61,.087,-a*.44),i.box(t,.785*a,.95,.62,.18,.111,.12),i.box(16773820,a*.506,.57,1.522,.32,.187,.055),i.box(15089720,a*.506,.57,-1.522,.32,.187,.055),i.box(r,0,.282,1.52*a,1.31,.086,.093),i.box(lr,0,.385,1.52*a,.38,.103,.057)}return i.box(ar,0,.583,1.516,.55,.151,.02),i.build(n,e)}var df=16,ua=3.35,ws=df+ff*ua/2;function Jm({x:n,z:e,path:t,mesh:i}){let s=Math.floor(t/ws),r=t%ws,o=r-8,a=-8-ua,l=0;r>df&&(l=(r-df)/ua,o=8+Math.sin(l)*ua,a=-8-Math.cos(l)*ua);let c=ff*.5*s,u=Math.cos(c),d=Math.sin(c);i.position.set(n+o*u-a*d,qt-.036,e+o*d+a*u),i.rotation.y=ff*.5-c-l}function Lb(n,e,t,i){let s=n.mesh.position,r=n.mesh.rotation.y,o=Math.min(n.speed,Math.max(0,((e.path-n.path+ws*4)%(ws*4)-3.95)*1.5)),a=Math.sin(r),l=Math.cos(r);for(let c of t){if(c.inside||c.floor)continue;let u=c.x-s.x,d=c.z-s.z;if(u*u+d*d>44||Math.abs(l*u-a*d)>1.21)continue;let h=a*u+l*d;h<0||(o=Math.min(o,Math.max(0,(h-2.27)*1.92)))}n.velocity=Math.min(o,n.velocity+i*2.7),n.path=(n.path+i*n.velocity)%(ws*4),Jm(n)}function Db(n,e,t){let i=new Map,s=[];for(let a=-25;a<=25;a+=25)for(let l=-25;l<=25;l+=25){let c=t()*ws*4,u=3+t()*1.7;for(let d=0;d<2;d++){let h=ha[Math.floor(t()*ha.length)];if(!i.has(h)){let x=Pb(n,e,h);n.remove(x);let m=new Xi(x.geometry,e,18);m.name="Автомобили",m.layers.set(1),m.count=0,m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,n.add(m),i.set(h,m)}let f={x:l,z:a,speed:u,velocity:u,path:(c+d*ws*2)%(ws*4),mesh:new It,batch:i.get(h)};Jm(f),s.push(f)}}let r=new yn(new U,1.97);function o(a,l,c){for(let u of i.values())u.count=0;for(let u=0;u<s.length;u++){let d=s[u],{batch:h,mesh:f}=d;Lb(d,s[u^1],c,l),r.center.copy(f.position),r.center.y+=.675,f.visible=a.intersectsSphere(r),f.visible&&(f.updateMatrix(),h.setMatrixAt(h.count++,f.matrix))}for(let u of i.values())u.visible=!!u.count,u.visible&&(u.instanceMatrix.needsUpdate=!0)}return{cars:s,move:o}}function $m(n,e,t){let i=new zt,s=new zt,r=ca(379);i.box(9816421,0,qt-.43,-2.62,136,.75,123.4);for(let m of wa)Ab(i,m);for(let{x:m,z:g}of xr)Cb(i,s,m,g);let o=i.build(n,e,!1),a=s.build(n,t,!1),l=new zt,c=Rb(l,r).build(n,e,!1);Ib(l,r);let u=l.build(n,e,!1),d=[hf(n,e,ha[0],8,65),hf(n,e,ha[2],-28,67),hf(n,e,ha[5],45,70)];for(let m of[...d,c])m.layers.set(1);let{cars:h,move:f}=Db(n,e,r),x=jm(n,h);return(m,g,p,_,b,y,T,S,E)=>{let C=g.z+p>44;u.visible=C||Math.abs(g.x)+p>55||p-g.z>55,c.visible=C,C&&(c.position.x=Math.sin(m*.687)*.739,c.position.z=Math.sin(m*1.041)*.106),o.visible=a.visible=!E,f(y,Math.min(T,.1),S),x(_,b),d.forEach((w,M)=>{w.visible=C,C&&(w.position.y=-.14+Math.sin(m*.96+M*5)*.045,w.rotation.y=M*1.7+.23*Math.sin(m*.44),w.rotation.x=.066*Math.sin(m+M))})}}var Ub={cafe:["КОРИЦА","#ad493c",3.65,.31,3.98],shop:["ЛАВКА","#087967",3.65,.31,3.72],restaurant:["МАЯК","#165170",3.65,.31,3.32],library:["БИБЛИОТЕКА","#166466",4.164,1.76,5.156],gallery:["ГАЛЕРЕЯ","#a85445",5.51,1.76,4.4],cinema:["КИНО  ·  ЛУЧ","#983851",3.09,1.693,5.145],club:["СИРЕНА","#783977",3.09,1.693,4.107],gym:["ПУЛЬС","#be4429",3.733,.341,3.79],office:["ПАНОРАМА","#125d71",3.102,1.692,4.656],hospital:["КЛИНИКА","#1c7792",3.259,2.38,4.361],police:["ПОЛИЦИЯ","#1b3756",3.691,.72,4.39],cityhall:["РАТУША","#246d71",6.667,1.76,3.75],lab:["ОБСЕРВАТОРИЯ","#2e4a77",3.293,.33,5.39],school:["ШКОЛА","#258078",3.045,.695,3.65]};function Km(n,e,t){let i=Ub[t.kind];if(!i||typeof document>"u")return;let[s,r,o,a,l]=i,c=t.cx,u=t.cz+t.d*.5+a,d=document.createElement("canvas");d.width=320,d.height=64;let h=d.getContext("2d");if(!h)return;h.fillStyle=r,h.fillRect(0,0,320,64),h.strokeStyle="#ffdeae",h.lineWidth=2,h.strokeRect(4,4,312,56),h.fillStyle="#fffee6",h.textBaseline="middle",h.textAlign="center",h.font="bold 35px sans-serif",h.fillText(s,160,34,267);for(let g of[18,302])h.beginPath(),h.arc(g,32,3.5,0,Math.PI*2),h.fill();let f=new Ws(d);f.colorSpace=Ut;let x=.688,m=new ft(new ln(l,x),new En({map:f}));return m.position.set(c,o,u+.055),e.box(r,c,o,u-.021,l+.055,x+.039,.132),n.add(m),m}var Yt=16772825,ts=15294280,fa=6072675,Xc=15187606,da=4895943,pf=2586513,ti=2702676,Qm=16758081,Gc=11562567,Nb=Math.PI,Wc=new ys(.5,.041,5,16);function Fb(n,e,t){if(n.box(Xc,e,.078,t,1.864,.214,1.864),n.box(Yt,e,.406,t,1.46,.673,1.46),n.box(ti,e,.451,t+.748,.394,.153,.064),e>0||e<-50)n.add(Wc,da,e,1.952,t,1.877,2.65,2.04,.214,.23,.7),n.add(Wc,ts,e,1.771,t,1.744,2.42,2.88,-.143,.346,-.871),n.ball(Qm,e,1.853,t,.618,.618,.618,!0);else for(let i=0;i<5;i++)n.box([da,Yt,ts,pf,Qm][i],e,1+i*.429,t,1.606-i*.187,.448,1.386-i*.147,0,i*.53)}function Ob(n,e,t){n.box(Yt,e,-.044,t,2.143,.033,1.889);for(let i=0;i<7;i++)for(let s=0;s<6;s++){let r=[[Yt,16750980],[16750980,ts]][i%2][s%2];n.flat(r,e+(i-3)*.295,-.016,t+(s-2.5)*.298,.296,.298)}n.box(Gc,e-.634,.124,t-.448,.67,.316,.535),n.box(Xc,e-.634,.291,t-.448,.742,.106,.57),n.add(Wc,Gc,e-.634,.323,t-.444,.501,.49,1.19);for(let i of[-1,1])n.rod(Yt,e+.26*i,.031,t+.165,.412,.092),n.rod(14986846,e+.259*i,.102,t+.176,.242,.085);n.rod(fa,e+.62,.177,t-.451,.206,.376,1),n.rod(fa,e+.62,.431,t-.451,.122,.221),n.rod(Yt,e+.62,.178,t-.451,.218,.14)}function kb(n,e,t,i){for(let s of[-1,1]){for(let r of[-1,1])n.box(Yt,e+s*1.578,1.238,t+r,.202,2.525,.212),n.box(Xc,e+s*1.578,.192,t+r,.387,.479,.389);n.box(Yt,e,2.53,t+s,3.886,.235,.212)}for(let s=-4;s<=4;s++)n.box(Yt,e+s*.432,2.702,t,.128,.187,2.686);if(i){for(let s=0;s<31;s++){let r=Nb*2*s/31,o=e+Math.sin(r)*1.566,a=t+Math.cos(r)*1.026;n.ball(s%3===0?3704417:fa,o,2.788,a,.937,.512,.763),n.ball(s%2?15443439:11501527,o+.146,2.914,a+.135,.31,.324,.315)}for(let s of[-1,1])for(let r=0;r<12;r++)n.ball(r%4?fa:ts,e+1.664*s+Math.sin(r)*.143,.095+r*.216,t+1+Math.cos(r)*.131,.365,.516,.361)}}function Bb(n,e,t,i,s){let r=s?625014:pf;n.box(ti,t,.281,i,3.14,.186,1.511),n.box(Yt,t,.657,i,3.302,.615,1.573),n.box(Yt,t-.642,1.224,i,1.987,s?1.521:.688,1.592),n.box(da,t+.798,1.259,i,.891,.666,1.507),n.box(Yt,t+.811,1.612,i,.975,.11,1.62),n.box(Yt,t+1.168,1.198,i,.182,.833,1.581,0,0,.225);for(let o of[-1,1]){let a=i+o*.8;for(let l of[-1,1])n.stem(ti,t+l*1.048,.241,a-.074*o,t+l*1.048,.241,a+.045*o,.649,1),n.stem(Yt,t+l*1.048,.241,a+.042*o,t+l*1.048,.241,a+.055*o,.326,1);n.box(r,t,.773,a,3.265,.19,.076),n.box(ti,t+1.632,.83,i+o*.467,.086,.164,.338),e.box(o<0?ts:da,t+.663,1.778,i+o*.314,.269,.237,.633),s?(n.box(r,t-.62,1.406,a,.257,.831,.071),n.box(r,t-.62,1.406,a,.831,.257,.073)):(n.box(ti,t-.62,1.257,a,1.479,.48,.087),n.box(Yt,t-.853,1.281,a,.101,.598,.103))}}function zb(n,e,t){for(let i of[-1,1]){let s=e+i*.317,r=t+i*.234,o=i===1?pf:ts;for(let a of[-1,1])n.add(Wc,ti,s+a*.563,.267,r,.684,.684,1.082);n.stem(o,s-.572,.269,r,s+.411,.847,r,.07,1),n.stem(o,s+.561,.263,r,s+.333,1.127,r,.069,1),n.stem(o,s-.571,.269,r,s+.065,.254,r,.067,1),n.stem(o,s-.264,.926,r,s+.065,.254,r,.078,1),n.stem(o,s+.065,.254,r,s+.411,.847,r,.076,1),n.box(ti,s-.251,.961,r,.323,.078,.152),n.box(ti,s+.347,1.138,r,.067,.073,.397)}}function Vb(n,e,t){for(let i of[-1,1])n.box(Gc,e,.463,t+i*.161,.781,1.166,.094,i*.309);n.box(2315850,e,.503,t+.194,.641,.896,.062,.309);for(let i=0;i<5;i++)n.box(Yt,e,.397+i*.094,t+.278-i*.031,i%2?.27:.483,.033,.019,.309)}function e0(n,e,t,i){for(let[s,r,o]of t.details){let a=t.cx+r,l=t.cz+o;if(s==="sculpture"&&Fb(n,a,l),s==="pergola"&&kb(n,a,l,i),(s==="ambulance"||s==="patrol")&&Bb(n,e,a,l,s==="ambulance"),s==="tower"){n.rod(ti,a,2.418,l,.224,4.983,.74),n.box(ti,a,4.996,l,1.953,.869,.249);for(let c=0;c<4;c++)e.box(Yt,a+(c-1.5)*.464,4.998,l+.132,.385,.666,.103)}i&&(s==="rack"&&zb(n,a,l),s==="picnic"&&Ob(n,a,l),s==="board"&&Vb(n,a,l),s==="tickets"&&(n.box(ts,a,.566,l,1.378,1.218,1.194),n.box(Yt,a,1.124,l,1.501,.166,1.348),n.box(da,a,1.604,l,1.277,.895,.894),n.box(ts,a,2.084,l,1.572,.201,1.483),n.box(ti,a,1.412,l+.458,.379,.12,.038)),s==="post"&&(n.rod(Gc,a,.436,l,.126,1.091),n.box(ts,a,1.085,l,.472,.408,.38),n.box(ti,a,1.169,l+.193,.268,.062,.052)),s==="urn"&&(n.rod(Xc,a,.243,l,.39,.69,1.87),n.rod(Yt,a,.619,l,.809,.13),n.ball(5671760,a,1.012,l,.943,1.223,.941,!0),n.ball(fa,a,1.482,l,.791,.909,.786,!0)))}}var Ts=Math.PI,Qe=16772820,pa=14588770,ns=3228756,ma=14701639,cr=4176840,Hb=7977042,ur=10052172,Gb=new On(.036,.5,.5,1,1,!1,0,Ts/6),Wb=new On(.036,.5,.5,1,1,!1,Ts/6,Ts/6),Xb=new ys(.5,.015,4,26),qb=new ys(.5,.052,5,20),Vt=-.08;function mf(n,e,t,i,s,r,o){if(n.rod(Qe,e,s*.5,t,.072,s),o)for(let a=0;a<6;a++)n.add(Gb,i,e,s,t,r,1.22,r,0,a*Ts/3),n.add(Wb,Qe,e,s,t,r,1.22,r,0,a*Ts/3);else n.rod(i,e,s,t,r,.59,.04,10);n.ball(15445864,e,s+.328,t,.14)}function n0(n,e,t,i){for(let s of[-1,1]){n.box(Qe,e+s*.395,.286,t,.082,.14,1.78),n.box(Qe,e+s*.395,.607,t-.949,.082,.12,.941,1.016);for(let r of[-1,1])n.box(Qe,e+s*.387,.117,t+r*.466,.086,.461,.097,.642*r)}n.box(i,e,.316,t,.73,.106,1.663),n.box(i,e,.64,t-.941,.73,.1,.888,1.016),n.box(Qe,e,.79,t-1.024,.56,.27,.11,-.508)}function Yb(n,e,t,i){if(!i){n.box(pa,e,.437,t,2.1,.135,.65),n.box(ur,e,.744,t-.321,2.07,.59,.126);return}for(let s of[-1,1]){let r=e+s*.823;for(let o of[-1,1])n.box(ns,r,.156,t+o*.195,.093,.51,.088,.19*o);n.box(ns,r,.61,t-.288,.087,.789,.103,-.168),n.box(ns,r,.661,t,.111,.084,.625),n.box(ns,r,.492,t+.238,.072,.292,.068)}for(let s=-1;s<=1;s++)n.box(pa,e,.41,t+.2*s,2,.084,.18),n.box(pa,e,.761+.179*s,t-.328-s*.034,2,.159,.079,-.18)}function Zb(n,e,t,i,s){n.rod(ns,e,.095,t,.436,.243,.57),n.rod(ns,e,.422,t,.138,.72),n.rod(Qe,e,.78,t,1.05,.112,1,12),mf(n,e,t,i,2.68,2.65,s);for(let r of[-1,1]){let o=e+.853*r;if(n.box(i,o,.421,t,.51,.119,.592),n.box(i,o+.224*r,.743,t,.105,.63,.604),!!s){for(let a of[-1,1])for(let l of[-1,1])n.box(ns,o+.181*a,.14,t+.214*l,.063,.48,.065);n.rod(Qe,e+.342*r,.861,t,.226,.09),n.rod(i,e+.342*r,.934,t,.139,.11),n.rod(ur,e+.342*r,.995,t,.123,.021)}}}function jb(n,e,t){n.box(ur,e,.337,t,2.68,.78,.847);for(let i=0;i<3;i++){let s=e+(i-1)*.84;n.box(pa,s,.814,t,.807,.278,.799);for(let r=0;r<9;r++)n.ball([15621443,16755744,10538057][i],s+(r%3-1)*.229,.993,t+(Math.floor(r/3)-1)*.229,.268);n.ball(Qe,s+.074,1.117,t,.246)}}function Jb(n,e,t,i,s){if(n.rod(13016713,t,.129,i,4.657,.369,1,16),n.rod(Qe,t,.367,i,4.845,.118,1,16),n.rod(cr,t,.435,i,4.269,.116,1,16),n.rod(Qe,t,.915,i,.836,1.027,.7,12),n.rod(Qe,t,1.286,i,.895,.392,2.63,16),n.rod(Qe,t,1.505,i,2.5,.154,1,16),n.rod(cr,t,1.592,i,2.253,.091,1,16),n.rod(Qe,t,1.91,i,.42,.651,.68),n.ball(16299864,t,2.357,i,.617,.617,.617,!0),!!s)for(let r=0;r<8;r++){let o=r*Ts*.25,a=Math.sin(o),l=Math.cos(o);for(let c=0;c<7;c++){let u=d=>[t+a*(.23+1.559*d),2.02+1.834*d-3.397*d*d,i+l*(.23+1.559*d)];n.stem(10348777,...u(c/7),...u((c+1)/7),.063,.94)}n.ball(15794175,t+a*1.791,.496,i+l*1.791,.327,.105,.357),e.ball(16774093,t+a*2.223,.455,i+l*2.223,.147)}}function t0(n,e,t,i,s,r){let o=i>6;n.box(13692652,e,.063,t,i+.438,.308,s+.443),n.box(4896457,e,.236,t,i,.164,s),n.box(6279901,e,.284,t,i-.182,.082,s-.18);for(let a of[-1,1])n.box(Qe,e+a*i/2,.281,t,.228,.178,s+.287),n.box(Qe,e,.281,t+a*s/2,i,.178,.227);if(r){for(let a=0;a<Math.floor(i*3);a++){let l=a*3.743%1,c=a*8.157%1;n.flat(a%3?11136493:4376535,e+(l-.5)*(i-1.35),.334,t+(c-.5)*(s-.975),.5+l*.48,.068)}if(!o){n.add(qb,16741207,e-1.222,.445,t-.41,1.084,1.087,1.089,Ts/2);return}for(let a of[-1,1]){n.box(3512762,e,.332,t+a*1.5,i-.305,.023,.09);for(let l=0;l<29;l++)n.ball(l%4<2?Qe:ma,e+(l-14)*.45,.387,t+a*1.5,.432,.108,.125);for(let l of[-1,0,1])n.box(5543342,e+a*(i/2+.63),.538,t+l*3,.74,.645,.731),n.box(Qe,e+a*(i/2+.63),.864,t+l*3,.908,.111,.86)}for(let a=-2;a<=2;a++)n0(n,e+a*2.24,t-s/2-1.883,a%2?cr:ma);for(let a of[-1,1])mf(n,e+3.41*a,t-s/2-1.996,cr,2.262,2.44,r)}}function $b(n,e,t,i,s,r){n.box(14119763,e,Vt+.01,t,i+.459,.062,s+.664);for(let o=0;o<10;o++)n.flat(o%2?Hb:6993251,e+(o-4.5)*(i-2.281)/10,Vt+.055,t,(i-2.28)/10,s-2.25);n.box(Qe,e,Vt+.078,t,.074,.025,s-2.516),n.add(Xb,Qe,e,Vt+.078,t,3.291,3.291,1.96,Ts/2);for(let o of[-1,1]){let a=e+o*(i/2-1.264);n.box(Qe,e,Vt+.079,t+o*(s/2-1.262),i-2.52,.026,.072),n.box(Qe,a,Vt+.079,t,.071,.02,s-2.52),n.box(Qe,a-o*1.561,Vt+.081,t,.071,.022,4.319),n.box(Qe,a,1.376,t,.085,.118,3.024);for(let l of[-1,1])n.box(Qe,a-o*.79,Vt+.083,t+l*2.153,1.551,.018,.074),n.box(Qe,a,.68,t+l*1.48,.087,1.449,.081);if(r){for(let l=-5;l<=5;l++)n.stem(Qe,a,1.366,t+l*.261,a+o*.81,Vt,t+l*.261,.029,1);for(let l=0;l<4;l++)n.box(Qe,a+o*(.827-l*.213),l*.347+.029,t,.029,.03,2.879);for(let l=0;l<3;l++)n.box([ns,5221051,Qe][l],e,.127+l*.34,t-6.339-.484*l,8.52,.35,.59)}}n.ball(ns,e+.426,.127,t+.143,.341,.341,.341,!0),n.ball(Qe,e+.394,.198,t+.126,.24)}function Kb(n,e,t,i){if(n.stem(ur,e,Vt,t,e+.245,2.67,t,.383,.61),n.stem(ur,e+.245,2.67,t,e+.64,3.83,t,.238,.91),i)for(let s=0;s<11;s++)n.rod(pa,e+.021*s,.12+.215*s,t,.367-s*.009,.046);for(let s=0;s<9;s++){let r=s*2.419,o=Math.sin(r),a=Math.cos(r),l=s%2?1.64:1.291,c=4.239+s%3*.141,u=[2332531,6929229,4428374][s%3];n.stem(u,e+.64,3.76,t,e+.64+o*.903,c,t+a*.903,.211,1.97),n.stem(u,e+.64+o*.903,c,t+a*.903,e+.64+o*l,3.463+s%3*.28,t+a*l,.416,.017)}for(let s=0;s<3;s++)n.ball(ur,e+.64+Math.sin(s*2)*.184,3.658,t+Math.cos(s*2)*.184,.29)}function i0(n,e,t,i,s,r,o){let{kind:a,cx:l,cz:c,w:u,d}=t;e0(n,e,t,i);let h=a==="beach",f=a==="park",x=["cinema","cityhall","office","gym","cafe","club","gallery","restaurant","shop","hospital"].includes(a),m=a==="mansion"||a==="house",p=h?16375722:x?15653824:m?10340962:f?9356130:10341998;if(n.flat(p,l,Vt+.001,c+1,16.932,16.92),x&&i)for(let _=-8;_<=8;_++)n.flat(14666931,l+_,Vt+.009,c+1,.023,16.82),n.flat(14666931,l,Vt+.009,c+1+_,16.82,.023);else h||n.flat(15719083,l,Vt+.011,c+5.73,2.392,7.23);if(f&&(n.flat(15719083,l,Vt+.013,c+1,2.475,16.76),n.flat(15719083,l,Vt+.011,c,16.81,2.461),n.rod(16770750,l,Vt-.031,c,7.331,.112,1,16),Jb(n,e,l,c,i)),a==="pool"&&(n.flat(15327434,l,Vt+.02,c-.531,16.54,14.18),t0(n,l,c,u,d,i),i))for(let _=-1;_<=1;_+=2){let b=l+_*.345,y=c+d*.5;n.rod(Qe,b,.361,y+.395,.078,.782),n.rod(Qe,b,.544,y-.319,.078,.476),n.stem(Qe,b,.746,y+.41,b,.746,y-.328,.085,1)}if(a==="stadium"&&$b(n,l,c,u,d,i),a==="mansion"&&t0(n,l-4.1,c+7.26,4.76,2.11,i),a==="shop"&&i&&jb(n,l-3.12,c+4.22),["cafe","club","restaurant"].includes(a))for(let _ of[-1,1])Zb(n,l+_*3.35,c+6,a==="cafe"?ma:cr,i);if(h){for(let _=-2;_<=2;_++){let b=l+2.759*_,y=c+(_%2===0?1.91:-.731);mf(n,b,y,_%2?cr:ma,2.327,2.639,i),i&&n0(n,b+.611,y+.861,_%2?ma:cr)}if(i)for(let _=0;_<77;_++)n.flat(_%2?15320711:16773564,l+s()*15-7.5,Vt+.018,c+s()*13-5.5,.095+s()*.238,.097,s())}for(let[_,b]of t.benches)Yb(n,l+_,c+b,i);for(let _=0;_<t.trees.length;_++){let[b,y]=t.trees[_];if(h){Kb(n,l+b,c+y,i);continue}let T=(_<2?.891:.702)+s()*.22,S=a==="mansion"?2:a==="park"&&_%2?1:_%4===0?3:_===3?1:0;if(i)r(n,s,l+b,c+y,T,S,!0);else{n.rod(ur,l+b,.921,c+y,.344,1.92,.557,5);let E=(S===2?1.515:3.296)*T;n.ball([8829257,16351906,4429158,4955493][S],l+b,2.762*T,c+y,E,(S===2?4.738:3.134)*T,E,!1,.875)}}if(m)for(let _ of[-1,1]){let b=c+8.76;n.box(5342288,l+_*4.838,.248,b,6.615,.71,.652),n.box(8696389,l+_*4.838,.55,b,6.635,.25,.704);for(let y of[1.525,8.094])n.box(Qe,l+_*y,.405,b,.426,.95,.856),n.box(Qe,l+_*y,.9,b,.537,.15,.96);if(i)for(let y=0;y<15;y++)n.ball(y%3?8828236:10142798,l+_*(1.943+.406*y),.625,b,.778,.446,.966)}if(i){if(!x&&!h)for(let _=0;_<180;_++){let b=s()*16-8,y=s()*16-7;Math.abs(b)<1.36||Math.abs(y)<1.44||n.flat(_%3?9421659:11524733,l+b,Vt+.005,c+y,.069+s()*.225,.078,s()-.5)}if(f||m||x)for(let _ of[-1,1]){if(_<0&&a==="mansion")continue;let b=l+_*(f?4.191:x?6.885:7.391),y=c+(f?3.04:7.371);for(let T=0;T<4;T++)o(n,s,b-_*.773*T,y,.976,[16745619,16767844,16774111,15033489][T]);if(f)for(let T=0;T<7;T++)o(n,s,b+_*1.821,c-3.694+T*1.24,1.352,16221527)}}}var et=16773335,Yc=14069132,qc=16761928,Cn=2638934,Qb=2643813,e2=13588539,t2=15818565,_f=16775915,n2=1607296,ga=5466498,l0=15378245,Zc=Math.PI,Es=Zc/2,c0=new On(.5,.5,1,3),yf=new On(.5,.5,1,12),s0=new qs(.5,16,6,0,Zc*2,0,Es),i2={cafe:[16762765,12868163,15225410,1],shop:[16768158,3641223,2859652,1],restaurant:[16294793,3044483,2126226,1],cinema:[3556973,6049150,14634348,2],club:[7754896,3492200,13517432,1],school:[16767379,13391676,2652802,2],gym:[7783616,3493484,15099715,1],library:[16305305,13130559,2325881,1],gallery:[16772064,14906704,753032,1],police:[9879502,4087937,2445685,2],office:[4880519,4220020,2187893,4],hospital:[15267314,6072233,3574430,3],lab:[16772576,8109769,3564950,2],cityhall:[16375724,3640451,2252139,2],house:[16759443,13854021,3180408,1],mansion:[16772044,12800059,2586228,2]},s2=[[16298895,12800823,4233604,1],[11258578,3693954,4685720,1],[16572833,13526084,4429207,1],[13952463,3511434,14049872,1]],r2=[[16773077,10964033,1805440,2],[16768426,3570042,3301231,2]];function o2(n){return n.kind==="house"?s2[n.cx===-25?1:n.cx===50?2:n.cz>0?3:0]:n.kind==="mansion"?r2[n.cz<-30?0:1]:i2[n.kind]}function vf(n,e,t,i,s,r,o,a){n.add(c0,a,e,t+r/3,i,s*1.155,o,r*4/3,-Es)}function a2(n,e,t,i,s,r,o,a,l,c){let u=Math.hypot(r/2+.27,o),d=Math.atan2(o,r/2+.27);n.add(c0,l,e,t+o/3,i,r*1.155,s,o*4/3,-Es,Es);for(let h of[-1,1]){if(n.box(et,e,t+o/2,i+h*(r*.25+.135),s+.85,.25,u+.07,h*d),n.box(a,e,t+o/2+.153,i+h*(r*.25+.135),s+.92,.19,u+.12,h*d),!c)continue;for(let x=1;x<=8;x++){let m=x/8;n.box(a,e,t+o*(1-m)+.266,i+h*(r*.5+.27)*m,s+.94,.068,.074,h*d)}let f=Math.round(s/.5);for(let x=0;x<=f;x++){let m=e+(s+.56)*(x/f-.5);n.box(a,m,t+o/2+.246,i+h*(r*.25+.135),.094,.083,u+.02,h*d)}}n.add(yf,a,e,t+o+.229,i,.38,s+1.26,.38,0,0,Es)}function r0(n,e,t,i,s,r){n.box(et,t,i,s,1.66,1.21,1.73),n.box(Cn,t,i,s+.88,.96,.93,.079),e.box(12445674,t,i,s+.931,.8,.76,.032),n.box(et,t,i,s+.959,.07,.88,.059),vf(n,t,i+.55,s,2.1,.773,2,r),n.box(et,t,i-.5,s+.94,1.25,.12,.29)}function gf(n,e,t,i,s,r,o,a,l,c,u=!1){let d=r,h=o,f=Math.cos(l),x=Math.sin(l);function m(g,p,_,b,y,T,S,E){g.box(p,t+_*f+y*x,i+b,s+y*f-_*x,T,S,E,0,l)}if(m(n,et,0,0,.025,d+.32,h+.29,.2),m(n,Cn,0,0,.148,d+.05,h+.05,.074),m(e,13038591,0,0,.196,d-.04,h-.04,.036),m(n,_f,0,0,.229,.069,h+.08,.055),m(n,_f,0,h*.145,.232,d+.03,.07,.052),m(n,et,0,-h/2-.117,.175,d+.48,.114,.39),a){for(let g of[-1,1])if(m(n,a,g*(d*.5+.315),0,.072,.431,h+.21,.13),!u)for(let p=-1;p<=1;p++)m(n,a,g*(d*.5+.315),p*h*.26,.147,.38,.095,.074)}if(c){m(n,e2,0,-h/2+.045,.336,d,.224,.37),m(n,15306852,0,-h/2+.12,.336,d+.06,.106,.423);for(let g=-2;g<=2;g++){let p=t+g*d*.19*f+.35*x,_=s+.35*f-g*d*.19*x;n.ball(g%2?6264128:3767644,p,i-h*.5+.247,_,.416,.35,.437),n.ball(g%2?16736400:16769157,p,i-h*.5+.37,_,.175)}}}function l2(n,e,t,i,s,r){let o=r?2:1.42;n.box(et,t,1.31,i+.082,o+.3,2.84,.26),n.box(s,t,1.2,i+.23,o,2.58,.13);for(let a of[-1,1])e.box(10144481,t+a*o*.224,1.65,i+.316,o*.359,1.32,.04),n.box(et,t+a*o*.224,.49,i+.305,o*.35,.49,.034),n.box(s,t+a*o*.224,.49,i+.33,o*.296,.37,.025);n.box(et,t,1.83,i+.356,o*.886,.084,.085),n.rod(qc,t+.153,1.14,i+.404,.088,.328),n.box(Yc,t,.016,i+.36,o+.8,.183,.82)}function o0(n,e,t,i,s,r,o){let a=o?Math.floor(s/.48)|1:1,l=s/a;for(let c=0;c<a;c++){let u=e-s*.5+l*(c+.5),d=c%2?et:r;n.box(d,u,t+.125,i+.75,l+.004,.115,1.558,.272),n.box(d,u,t-.255,i+1.489,l+.004,.369,.106),o&&n.ball(d,u,t-.435,i+1.5,l*1.17,.302,.13)}if(o)for(let c of[-1,1])n.stem(Cn,e+c*s*.45,t-.95,i+.06,e+c*s*.45,t-.135,i+1.32,.062,1)}function a0(n,e,t,i,s,r){if(n.add(yf,Cn,e,t,i,s*2.08,.29,s*2.08,Es),n.add(yf,_f,e,t,i+.16,s*1.83,.123,s*1.83,Es),r)for(let o=0;o<12;o++){let a=Zc*o/6;n.box(Cn,e+Math.sin(a)*s*.75,t+Math.cos(a)*s*.75,i+.235,.051,s*.16,.04,0,0,-a)}n.box(Cn,e-.17*s,t+.13*s,i+.244,.078,.49*s,.055,0,0,.955),n.box(Cn,e+.172*s,t+.203*s,i+.25,.055,.58*s,.055,0,0,-.725),n.ball(t2,e,t,i+.28,.166)}function xf(n,e,t,i,s){n.rod(Cn,e,t+1.21,i,.077,2.44),n.ball(l0,e,t+2.46,i,.15),n.box(s,e+.69,t+1.947,i,1.39,.86,.066),n.box(et,e+.656,t+1.92,i+.047,.54,.116,.047)}function c2(n,e,t,i,s,r,o){let{kind:a,cx:l,cz:c,w:u,d}=t,h=c+d/2;if(a==="hospital"){n.box(s,l,r/2,h+.16,3.8,r,.53),n.box(et,l,r-.18,h+.36,4.2,1.74,.51);for(let f of[1,-1])n.box(625014,l,r-.18,h+.648,f===1?1.32:.439,f===1?.44:1.32,.076);n.box(s,l,3.322,h+1.13,4.57,.23,2.44),n.box(et,l,3.091,h+1.13,4.42,.25,2.27);for(let f of[5.08,7.63]){n.box(et,l,f,h+.495,2.873,1.724,.13),e.box(9159909,l,f,h+.58,2.671,1.54,.044);for(let x of[-1,1])n.box(et,l+x*.454,f,h+.61,.073,1.54,.062)}}if(a==="lab"&&(n.rod(et,l,r+.19,c,6.08,.58,1,16),n.add(s0,6857401,l,r+.45,c,5.86,5.99,5.86),n.box(ga,l,r+1.74,c+.23,.63,2.94,3.44,.42),n.stem(Cn,l,r+1.75,c+.11,l+1.07,r+3.89,c+3.29,.781,1),n.stem(et,l+.72,r+3.19,c+2.25,l+1.14,r+4.08,c+3.55,.93,1),n.stem(Qb,l+1.14,r+4.08,c+3.55,l+1.19,r+4.17,c+3.68,.78,1)),a==="office"&&(n.box(4224384,l,r+.41,c,u*.63,.86,d*.7),n.box(ga,l,r+.9,c,u*.675,.2,d*.74),n.rod(Cn,l+2,r+2.21,c,.143,3.6,.38),e.ball(16739402,l+2,r+3.99,c,.235),n.box(et,l,3.07,h+.73,5.54,.21,1.76),n.box(n2,l,3.18,h+.73,5.57,.15,1.78)),a==="cinema"||a==="club"){n.box(s,l,3.09,h+.73,u-.79,.87,1.63),n.box(et,l,3.09,h+1.58,u-.95,.56,.11);for(let f of[-1,1])n.box(s,l+f*(u*.5-.71),r*.5,h+.33,.72,r+.26,.74),e.box(16743508,l+f*(u*.5-.71),r*.5,h+.735,.16,r,.135),a==="cinema"&&(n.box(qc,l+f*3,1.48,h+.085,1.57,2.19,.166),n.box(f===1?4299430:9787016,l+f*3,1.48,h+.197,1.39,2.01,.082),n.ball(qc,l+f*3,1.85,h+.271,.823,.823,.12),n.box(et,l+f*3,.835,h+.276,1.047,.138,.047));if(i)for(let f=-9;f<=9;f++)e.ball(16765303,l+f*(u-1.42)/18,3.456,h+1.586,.117);if(a==="club"){n.rod(Cn,l,r+.75,c,.179,1.54),n.ball(6405587,l,r+1.81,c,2.21,2.21,2.21,!0);for(let f=0;f<17;f++){let x=f*2.42,m=Math.asin(f/9-.88);e.ball(f%2?6745582:16756955,l+1.089*Math.sin(x)*Math.cos(m),r+1.81+1.089*Math.sin(m),c+1.089*Math.cos(x)*Math.cos(m),.242)}}}if(a==="school"||a==="cityhall"){let f=a==="cityhall",x=f?3.5:2.41;n.box(et,l,r+.015,c+1,x,3.31,x),n.box(s,l,r+1.7,c+1,x+.51,.21,x+.51),f?(n.add(s0,o,l,r+1.8,c+1,x+.14,x+.96,x+.14),n.ball(l0,l,r+4.17,c+1,.36),xf(n,l,r+4.19,c+1,2733486),vf(n,l,r+.076,h+.51,u+.21,1.76,1.92,et),vf(n,l,r+.383,h+.527,u-2.27,1.12,1.96,s),n.ball(qc,l,r+.855,h+1.596,.781,.781,.34,!0)):(n.rod(o,l,r+2.398,c+1,x*1.581,1.33,.04,4),n.box(et,l,r*.5,h+.22,3.65,r+.76,.64),a0(n,l,r-.85,h+.584,1.178,i),xf(n,l+3.69,r+.97,c-.28,15626322)),f&&a0(n,l,r+.635,c+1+x*.5+.184,.728,i)}if(a==="cityhall"||a==="library"||a==="gallery"||a==="mansion"){let x=r/(a==="mansion"?2:1);n.box(et,l,x,h+.72,u+.32,.37,1.86),n.box(Yc,l,x-.218,h+.72,u+.15,.107,1.79);for(let m=0;m<6;m++){let g=l+(m/5-.5)*(u-1);Math.abs(g-l)<1.29||(n.rod(et,g,x*.491,h+1.19,.477,x,.829),i&&(n.rod(Yc,g,.11,h+1.19,.704,.27),n.rod(et,g,x-.414,h+1.19,.574,.316,1.35)))}if(a==="mansion"&&(n.box(et,l,x+1.08,h+1.466,u,.123,.14),i))for(let m=0;m<=28;m++)n.box(et,l+u*(m/28-.5),x+.623,h+1.466,.1,.883,.1)}a==="police"&&(n.box(Cn,l,3.655,h+.312,u+.16,.93,.751),n.box(s,l,3.27,h+.656,4.96,.277,1.62),xf(n,l,r+.3,c,3175610))}function u2(n,e,t,i,s,r){let{cx:o,cz:a,d:l,w:c}=t,u=s*(i+.545);for(let d of[-1,1]){if(r&&t.kind==="office"){for(let h=0;h<9;h++){let f=(h*7+i*3+(d>0?2:0))%5<3;(f?e:n).box(f?10081775:4690860,o+c*((h+.5)/9-.5),u,a+d*(l*.5+.049),c/9-.041,s*.783,.115)}for(let h=0;h<7;h++){let f=(h*3+i*7+(d>0?1:0))%5<3;(f?e:n).box(f?9159909:4820902,o+d*(c*.5+.049),u,a+l*((h+.5)/7-.5),.115,s*.783,l/7-.047)}}else e.box(10081775,o,u,a+d*(l*.5+.049),c-.462,s*.783,.115),e.box(9159909,o+d*(c*.5+.049),u,a,.115,s*.783,l-.423);if(n.box(ga,o,u-s*.413,a+d*(l*.5+.069),c-.369,.153,.143),!!r){for(let h=1;h<=8;h++)n.box(et,o+c*(h/9-.5),u,a+d*(l*.5+.13),.089,s*.86,.153);for(let h=1;h<=6;h++)n.box(et,o+d*(c*.5+.13),u,a+l*(h/7-.5),.143,s*.86,.089)}}}function u0(n,e,t,i){let{cx:s,cz:r,w:o,d:a,kind:l}=t,[c,u,d,h]=o2(t),f=l==="house",x=l==="mansion",m=["shop","restaurant","cafe"].includes(l),g=f||x||m||["library","school"].includes(l),p=f?3.04:m?3.85:l==="lab"?6.38:l==="cityhall"?6.8:l==="school"?6.33:l==="gym"?4.73:l==="club"?4.51:l==="library"?4.64:t.h,_=p/h,b=r+a/2,y=f||x;n.box(c,s,p*.5-.11,r,o,p+.22,a),n.box(Yc,s,.117,r,o+.176,.34,a+.173),n.box(et,s,p-.084,r,o+.349,.312,a+.355);for(let S=0;S<h;S++){if(S>0&&n.box(et,s,S*_,r,o+.187,.194,a+.187),["office","gym","lab"].includes(l)){u2(n,e,t,S,_,i);continue}let E=_*(S+.524),C=o>=12?4:2,w=C===4?1.31:m?2.301:1.44;for(let M of[-1,1]){for(let R=0;R<C/2;R++){let L=s+M*(C===4?o*(R?.39:.18):o*.286);i&&l!=="cinema"&&l!=="club"?(gf(n,e,L,E,b,w,m?1.99:1.51,y?d:null,0,y&&S===0),gf(n,e,L,E,r-a/2,w,1.49,null,Zc,!1)):(e.box(12972020,L,E,b+.034,w,1.49,.117),e.box(12972020,L,E,r-a/2-.041,w,1.49,.117))}for(let R of[-1,1]){let L=r+R*a*.231;i?gf(n,e,s+M*o/2,E,L,1.298,1.47,f?d:null,M*Es,!1,!0):e.box(10142930,s+M*(o*.5+.045),E,L,.124,1.47,1.27)}if(i)for(let R of[-1,1])n.box(et,s+M*(o*.5-.087),E,r+R*(a*.5-.096),.374,_*.953,.365)}}if(g){let S=f?1.89:x?2.164:m?1.15:1.63;if(a2(n,s,p,r,o,a,S,u,c,i),(f||x)&&(n.box(c,s-o*.286,p+S-.3,r-.99,.776,1.94,.852),n.box(et,s-o*.286,p+S+.736,r-.99,.985,.217,1.091),i&&n.box(Cn,s-o*.286,p+S+.85,r-.99,.671,.052,.751),r0(n,e,s,p+S*.707,r+a*.304,d),x))for(let E of[-1,1])r0(n,e,s+E*3.44,p+S*.707,r+a*.304,d)}else n.box(u,s,p+.116,r,o+.174,.21,a+.178),i&&(n.box(ga,s-o*.195,p+.49,r-a*.188,1.815,.58,1.496),n.rod(Cn,s-o*.195,p+.799,r-a*.188,1.15,.087),n.rod(ga,s-o*.195,p+.857,r-a*.188,.757,.063));m?o0(n,s,2.902,b,o-.81,d,i):f&&o0(n,s,2.742,b,2.44,d,i),c2(n,e,t,i,d,p,u);let T=l==="hospital"||l==="school"?.482:0;i?l2(n,e,s,b+T,d,!f):n.box(d,s,1.208,b+T+.15,1.78,2.57,.289)}var dn=-.08,lo=16774105,Jc=9197118,bf=[3769185,5676890,9025356,10406482],xa=[16736373,16763704,16773842,16352598,13600746,16749743],f0=10145639,Mf=mt.map(n=>new _n(new U(n.cx-n.w/2,dn,n.cz-n.d/2),new U(n.cx+n.w/2,n.h,n.cz+n.d/2))),h0=new U;function h2(n,e){let t=1/0,i;for(let s=0;s<Mf.length;s++)if(!e?.[s]&&n.intersectBox(Mf[s],h0)){let r=h0.distanceToSquared(n.origin);r<t&&(t=r,i=mt[s])}return i}function d0(n,e,t,i,s=1,r=0,o=!0){let a=3.35*s;if(n.stem(Jc,t,dn,i,t-.1*s,a*.65,i+.08*s,.38*s,.53),r===2){n.ball(3569763,t,a*.75,i,1.58*s,a*1.35,1.65*s,o,.8),n.ball(6069865,t+.07,a*1.11,i,1.19*s,a*.88,1.26*s,o);return}let l=r===1?[14245248,15761563,16753839,16762294]:r===3?[2585954,4363356,7777608,12241479]:bf;for(let c=0;c<4;c++){let u=1.57*c+.45+e()*.4,d=t+Math.sin(u)*.95*s,h=i+Math.cos(u)*.95*s,f=a*(.68+.17*e());n.stem(Jc,t-.08*s,a*(.36+e()*.15),i,d,f,h,.2*s,.4),n.ball(l[c%2],d,f,h,2.1*s,1.78*s,2.18*s,o,.65),o&&n.ball(l[2],d+.12,f+.48*s,h,1.68*s,1.39*s,1.72*s,!0,.56)}if(n.ball(l[2],t,a,i,2.38*s,2.14*s,2.49*s,o,.7),o){n.ball(l[3],t+.36*s,a*1.15,i+.16*s,1.52*s,1.35*s,1.64*s,!0);for(let c=0;c<20;c++){let u=c*2.4,d=t+Math.sin(u)*1.56*s,h=i+Math.cos(u)*1.56*s;n.ball(r===1?16768720:c%3===0?16758327:11325013,d,a*(.79+e()*.2),h,.28*s,.22*s,.25*s)}}}function _a(n,e,t,i,s=1,r=xa[0]){let o=dn+.16*s;n.ball(bf[0],t,o,i,.88*s,.57*s,.84*s);for(let a=0;a<4;a++){let l=a*2.4,c=Math.sin(l)*s,u=Math.cos(l)*s;n.ball(bf[1+a%3],t+c*.32,o+.09*s,i+u*.31,.43*s,.44*s,.39*s);let d=o+(.21+e()*.21)*s;n.ball(r,t+c*.25,d,i+u*.25,.24*s,.19*s,.25*s),a%2===0&&n.ball(16768885,t+c*.25,d+.075*s,i+u*.25,.11*s,.07*s,.11*s)}}function jc(n,e,t,i,s=!1){function r(a,l,c,u,d){n.box(lo,e+(s?0:a),dn+l,t+(s?a:0),s?d:c,u,s?c:d)}r(i/2,.27,i,.1,.085),r(i/2,.6,i,.1,.085);let o=Math.round(i*3.2);for(let a=0;a<=o;a++){let l=i*a/o;a===0||a===o||a%7===0?(r(l,.48,.21,.96,.21),r(l,.92,.28,.09,.28),n.rod(lo,e+(s?0:l),dn+1.025,t+(s?l:0),.3,.12,.27,8)):(r(l,.43,.18,.77,.1),n.rod(lo,e+(s?0:l),dn+.835,t+(s?l:0),.2,.085,.3,4))}}function f2(n,e){let t=ca(455),i=new zt,s=new zt,r=new zt,o=[new zt,new zt];i.box(f0,0,dn-.09,0,19.92,.18,19.92),i.box(8042339,1.5,dn+.005,6.17,2.24,.018,4.52);for(let c=0;c<6;c++){let u=4.34+c*.706,d=c%2===0?.37:0;i.box(c%2===0?15454888:16770751,1+d*.5,dn+.047,u,.966+d,.084,.653),i.box(c%2===0?16375739:15652531,2+d*.5,dn+.047,u,.966-d,.084,.653)}i.box(16771537,1.5,dn+.045,9.12,2.2,.086,1.87);for(let c of[-9,9])jc(o[c>0?1:0],c,-8,16,!0);jc(r,-9,-8,18),jc(s,-9,8,9.24),jc(s,2.76,8,6.24),s.box(Jc,3.55,.56,8.49,.14,1.23,.14),s.box(15424320,3.55,1.19,8.49,.6,.44,.49),s.box(16220759,3.55,1.44,8.49,.68,.113,.58),s.box(5585225,3.55,1.26,8.74,.35,.066,.029),s.box(16765797,3.9,1.41,8.47,.05,.51,.055),s.box(16765797,3.9,1.61,8.57,.05,.14,.23);for(let c=0;c<440;c++){let u=t()*19-9.5,d=t()*19-9.5;if(Math.abs(u)<5.05&&Math.abs(d)<4.03||d>4&&Math.abs(u-1.5)<1.17)continue;let h=.09+t()*.19;if(i.flat(c%3===0?12049512:8700768,u,dn+.009,d,h,h*.38,t()*1.1-.55),c%9===0)for(let f=0;f<3;f++)i.ball(c%2?lo:16767829,u+f*.085,dn+.043,d+t()*.2,.09,.098,.09)}for(let c of[-1,1]){for(let u=0;u<7;u++)_a(i,t,1.5+c*1.56,4.47+u*.53,.74,xa[(u>>1)+1]);for(let u=0;u<14;u++)_a(o[c>0?1:0],t,8.53*c,-6.8+u*1.03,1.2,xa[Math.floor(t()*6)]);for(let u=0;u<7;u++)_a(s,t,(c===-1?-8.1:3.64)+u*.76,7.53,1.08,xa[Math.floor(t()*6)]);for(let u=0;u<9;u++)_a(r,t,(-7.65+.9*u)*c,-7.35,1.45,xa[u%6])}i.build(n,e);let a=[s,r,...o].map(c=>{let u=c.build(n,e);return u.geometry.computeBoundingBox(),u}),l=[];for(let[c,u,d,h]of gr){let f=new zt;d0(f,t,c,u,d,h),l.push({x:c,z:u,mesh:f.build(n,e)})}return{trees:l,edges:a}}function d2(n,e){let t=new zt;t.flat(f0,0,dn,.01,18.3,16.3),t.flat(16770751,1.5,dn+.048,6.795,2,5.48);for(let i of[-1,1])t.box(lo,i*9,.29,0,.159,.721,16),t.box(lo,0,.29,i*8,18,.727,.159);for(let[i,s,r,o]of gr)t.rod(Jc,i,.972,s,.357,2.067,.51,5),t.ball([8631379,16751016,4560490,7186008][o],i,2.746*r,s,(o===2?1.61:3.836)*r,3.319*r,(o===2?1.52:3.505)*r);return t.build(n,e,!1)}function p2(n,e,t,i,s,r){let o=new Nt;o.name=i.name;let a=new zt,l=new zt,c=i.open||i.kind==="pool",u=ca(569+s);i0(a,l,i,r,u,d0,_a),r&&a.build(o,e);let d=r?new zt:a;c||u0(d,l,i,r);let h=r&&Km(o,d,i),f=d.build(o,e,r),x=l.build(o,t,!1);return n.add(o),{group:o,shell:f,glazing:x,outdoor:c,sign:h}}function p0(n){let e=new bi({vertexColors:!0}),t=new bi({vertexColors:!0,emissive:16756302}),i=new Re(10213107),s=new Re(8212537),r=new Nt;n.add(r);let{trees:o,edges:a}=f2(r,e),l=d2(n,e),c=$m(n,e,t),u=new _s,d=new Xe,h=new Vi,f=new _n,x=new Uint8Array(mt.length),m=mt.map((g,p)=>({p:g,index:p,near:null,far:null,box:new _n(new U(g.cx-10,dn,g.cz-9),new U(g.cx+10,Math.max(5,g.h+2),g.cz+10))}));return{pickPlace:g=>h2(g,x),update(g,p,_,b,y,T,S=[]){t.color.copy(i).lerp(s,_),t.emissiveIntensity=_*.99;let E=b.position.x-y.x,C=b.position.z-y.z,w=Math.hypot(E,C)||1,M=Math.max(.24,(b.position.y-y.y)/b.position.distanceTo(y)),R=b.right/b.zoom,L=Math.hypot(R,b.top/b.zoom/M),k=w/Math.max(.1,b.position.y-y.y),V=b.top/b.zoom/M,W=R*Math.abs(C/w)+V*Math.abs(E/w),N=R*Math.abs(E/w)+V*Math.abs(C/w);function z(j){let ie=(j-y.y)*k;return Math.abs(y.x+E/w*ie)+W<9.21&&Math.abs(y.z+C/w*ie)+N<9.21}function O(j){if(!u.intersectsBox(j))return!1;let ie=(j.min.y-y.y)*k/w,xe=(j.max.y-y.y)*k/w;return j.min.x<=y.x+W+Math.max(ie*E,xe*E)&&j.max.x>=y.x-W+Math.min(ie*E,xe*E)&&j.min.z<=y.z+N+Math.max(ie*C,xe*C)&&j.max.z>=y.z-N+Math.min(ie*C,xe*C)}let Z=Math.hypot(y.x,y.z),ee=R<23&&Z<24,ce=ee&&z(-.17)&&z(4.09);if(r.visible=ee,l.visible=!ee,ee)for(let{x:j,z:ie,mesh:xe}of o){let ue=j-y.x,Y=ie-y.z;xe.visible=(ue*E+Y*C)/w<1||Math.abs(ue*C-Y*E)/w>2.65||Math.hypot(ue,Y)>11}if(u.setFromProjectionMatrix(d.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),ee)for(let j of a)j.visible=O(j.geometry.boundingBox);h.origin.copy(y),h.direction.copy(b.position).sub(y).normalize(),x.fill(0);for(let j of m){let{box:ie,index:xe,p:ue}=j;if(j.near&&(j.near.group.visible=!1),j.far&&(j.far.group.visible=!1),!O(ie))continue;let Y=Math.hypot(ue.cx-y.x,ue.cz-y.z),K=R<23&&Y<21,re=K?"near":"far",ae=j[re]??=p2(n,e,t,ue,xe,K);if(ae.group.visible=!0,R<23&&!ae.outdoor){let Q=Mf[xe],ne=Y>15?Math.min(3.92,R*.342):.467;f.copy(Q),f.min.x-=ne,f.max.x+=ne,f.min.z-=ne,f.max.z+=ne,f.max.y+=ne*.53;let We=Q.containsPoint(y)||!h.intersectsBox(f);if(We||(x[xe]=1),!K){ae.group.visible=We;continue}ae.shell.visible=ae.glazing.visible=We,ae.sign&&(ae.sign.visible=We)}}c(g,y,L,_,b,u,T==="rain"?p*.72:p,S,ce)}}}var is={id:"sun",label:"Солнечно"},$c={id:"cloud",label:"Облачно"},Kc={id:"rain",label:"Летний дождь"},m2={id:"sleep",label:"Ясная ночь"},m0=[is,$c,is,is,Kc,$c,is,is,$c,Kc,is,is,is];function Qc(n){let e=Math.floor(n.minutes/240),t=m0[e%m0.length],i=n.minutes/60%24;return t===is&&(i<6||i>=20)?m2:t}var g0=n=>Math.min(1,Math.max(0,n));function x0(n,e,t){let s=new Float32Array(2160),r=new bt,o=new Hr(r,new Gs({transparent:!0,opacity:.46,color:"#cedff4",depthWrite:!1}));r.setAttribute("position",new Et(s,3)),o.layers.set(1),o.frustumCulled=!1,n.add(o);let a=new Re("#afbdff"),l=new Re("#ed9871"),c=new Re("#ff9b52"),u=new Re("#9fb6ff"),d=new Re("#8a85bc"),h=new qi("#ffe3b4","#ffc585",0);n.add(h);let f=new Xo("#ffbb66",0,8,1.3);n.add(f);let x=new U;return(m,g,p,_)=>{let b=m.minutes/60%24,y=Qc(m),T=Math.sin((b-6.5)*Math.PI/12),S=g0(.27-T*1.9),E=Math.pow(g0(1-Math.abs(T-.07)*2.65),1.25),C=y===Kc?.52:y===$c?.32:0;if(x.set(12*Math.cos((b-8)/12*Math.PI),12+T*5,7+T*2),e.position.copy(p).add(x),e.target.position.copy(p),e.color.set("#fff0d6").lerp(c,E).lerp(u,S),t.color.set("#fffaff").lerp(l,E*.45).lerp(a,S),t.groundColor.set("#e9c3aa").lerp(l,E).lerp(d,S),e.intensity=(2.12-S*1.57)*(1-C),t.intensity=2-S*.85-C*.28,h.intensity=S*.11,f.position.set(0,2.4+_*3,0),f.intensity=S*6,o.visible=y===Kc,o.visible){for(let w=0;w<360;w++){let M=8-(w*17.73+g*8)%8,R=w*17.102%26-13+p.x+M*.18,L=w*5.42%26-13+p.z;s.set([R,M,L,R+.08,M+.43,L],w*6)}r.attributes.position.needsUpdate=!0}return S}}function _0(n,e,t){let i=new Yo(16,16,"#fffef0","#fffef0");i.material.transparent=!0,i.material.opacity=.5,i.visible=!1;let s=new Nt,r=new En({color:"#32bca6",transparent:!0,opacity:.57,depthWrite:!1});n.add(s,i);function o(a,l){for(let u of s.children)u.geometry.dispose();s.clear();for(let u of e.group.children)u.userData.type==="item"&&(u.visible=u.userData.id!==l);if(!a)return;r.color.set(a.error?"#fc634d":"#2ad594");function c(u,d=.08){let h=new ft(new An(u.w||1,d,u.d||1),r);h.position.set(u.x,u.floor*3+d/2+.033,u.z),s.add(h)}if(a.item){let u=Lc(a.item);s.add(u),c({...a.item,...ii(a.item)})}a.tiles.forEach(u=>c(u)),a.add.forEach(u=>c(u,.93)),a.drop.forEach(u=>c(u,.42)),a.removeTile&&c(a.removeTile)}return{show:o,update(){i.position.y=t.level*3+.053,i.visible=!!t.building}}}var eu=(n,e,t)=>Math.max(e,Math.min(n,t));function y0(n,e,t){let i=new Cc({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),s=i.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=r&&/SwiftShader|llvmpipe|Software/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));i.shadowMap.enabled=!o,i.shadowMap.type=Ll;let a=new Hs,l=new Yi(-1,1,1,-1,.1,240),c=new U(0,.6,0);a.background=new Re("#bfeaf1");let u=new Zs("#fff0d6",2.08),d=new qi("#fffaff","#e9c3aa",1.96);a.add(u,u.target,d),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:65}),u.shadow.mapSize.set(1536,1536),u.shadow.bias=-38e-5,u.shadow.normalBias=.018;let h=p0(a),f=Pm(e,a),x=Sm(a),m=new Map,g=new qo,p=new jn(new U(0,1,0),0),_={zoom:1,angle:.5,pitch:.68,follow:!1,level:0,walls:!1,focus:c},b=x0(a,u,d),y=_0(a,f,_),T=bm(a,i,l);g.layers.enable(1);let S,E,C,w=0,M=0,R=1,L,k=1.6,V=0;function W(){S=n.clientWidth,E=n.clientHeight,L=null,T.reset(),R=e.quality===1?.85:e.quality===2?Math.min(devicePixelRatio,2):o?1:Math.min(devicePixelRatio,k),R=Math.min(R,Math.sqrt(235e4/(E*S))),i.shadowMap.enabled=e.quality===2||!o&&e.quality!==1&&k>1.05,i.setPixelRatio(R),i.setSize(S,E,!1)}W(),window.addEventListener("resize",W),window.visualViewport?.addEventListener("resize",W);function N(j){if(e.quality||o)return;let ie=k;j<30?(V++,k=j<18?.85:Math.max(.85,k-.25)):j>=56&&V<2&&(k=Math.min(1.6,k+.08)),ie!==k&&W()}function z(j,ie){let xe=[S,E,_.level,_.lift,_.zoom,_.angle,_.pitch,c.x,c.z,_.follow,_.walls,_.building,e.selected,e.minutes].join();if(!ie&&L===xe&&(!_.follow||e.people.some(ne=>ne.id===e.selected&&Math.abs(c.x-ne.x)+Math.abs(c.z-ne.z)<.001&&_.level===ne.floor)))return!1;L=xe,M+=ie?j:0,w+=ie;let ue=e.people.find(ne=>ne.id===e.selected);_.follow&&ue&&(c.x+=(ue.x-c.x)*Math.min(1,j*7),c.z+=(ue.z-c.z)*Math.min(1,j*7),_.level!==ue.floor&&(_.level=ue.floor,f.rebuild(_.level))),c.y=.63+3*_.level+(_.lift||0);let Y=Math.sin(_.angle),K=Math.cos(_.angle),re=f.update(c,Y,K,_.level,_.walls,_.zoom,_.building,w,ue,_.pitch);y.update(),C=Math.max(15/S,11/E)/_.zoom,l.top=E*C/2,l.bottom=-l.top,l.right=S*C/2,l.left=-l.right,l.updateProjectionMatrix(),l.position.set(Y*Math.cos(_.pitch),Math.sin(_.pitch),K*Math.cos(_.pitch)).multiplyScalar(98).add(c),l.lookAt(c),l.updateMatrixWorld();let ae=b(e,M,c,_.level);h.update(M,ie?j:0,ae,l,c,Qc(e).id,e.people);for(let[ne,We]of m)e.people.some(D=>D.id===ne)||(We.dispose(),a.remove(We.root),m.delete(ne));x.reset();for(let ne of e.people){let We=ne.x-c.x,D=ne.z-c.z,nt=!ne.inside&&(ne.floor===_.level||ne.elevation!=null&&Math.abs(_.level-ne.floor)===1)&&Math.abs(We*K-D*Y)<l.right+1.15&&Math.abs(We*Y+D*K)*Math.sin(_.pitch)<l.top+2.2,Ie=!ne.family&&_.zoom<1.6||_.zoom<.5||(e.quality===1||k<1||o)&&ne!==ue&&_.zoom<1.3&&!ne.using,Se=Ie+"/"+ne.age+"/"+ne.gender+"/"+JSON.stringify(ne.look)+"/"+(["swim","shower","bath"].includes(ne.pose)?"water":"dry"),he=m.get(ne.id);if(!nt){he&&(he.root.visible=!1);continue}(!he||he.key!==Se)&&(he&&(a.remove(he.root),he.dispose()),he=zc(ne,Ie,Se.endsWith("water")),he.root.traverse(Je=>Je.layers.set(1)),he.key=Se,m.set(ne.id,he),a.add(he.root),he.root.userData={type:"person",id:ne.id}),x.add(ne),he.root.visible=!0,he.root.position.set(ne.x,ne.elevation??ne.floor*3,ne.z),he.root.rotation.y+=Math.atan2(Math.sin(ne.yaw-he.root.rotation.y),Math.cos(ne.yaw-he.root.rotation.y))*(ie?Math.min(1,ie*15):1),he.animate(ne.pose,w,ie,Sn(ne),ne)}let Q=[c.x,c.y,c.z,_.angle,_.pitch,_.level,_.zoom,_.walls,re].join(",");return T.draw(Q,Math.floor(e.minutes/20),!_.building&&!i.shadowMap.enabled),!0}function O(j,ie){g.setFromCamera({x:j/S*2-1,y:1-ie/E*2},l),p.constant=-_.level*3;let xe=g.ray.intersectPlane(p,new U);if(!xe)return;let ue={x:xe.x,z:xe.z,floor:_.level};if(_.building){let Q=g.intersectObjects(f.group.children.filter(ne=>ne.visible&&ne.userData.type))[0];return{...ue,type:"ground",...Q?.object.userData}}let Y=[...m.values()].map(Q=>Q.root).filter(Q=>Q.visible),K=g.intersectObjects(Y,!0).find(Q=>Q.object.visible);if(K){let Q=K.object;for(;Q&&!Q.userData.type;)Q=Q.parent;if(Q)return{...ue,...Q.userData}}let re=g.intersectObjects(f.group.children.filter(Q=>Q.visible&&Q.userData.type==="item")).find(Q=>Q.object.visible);if(re){let Q=re.object.userData,ne=e.items.find(We=>We.id===Q.id);return ne?.kind==="stairs"&&ne.floor<_.level?{...ue,...Q,descend:!0}:{...ue,...Q}}let ae=h.pickPlace(g.ray);return ae?{...ue,type:"place",id:ae.id}:{...ue,type:"ground"}}let Z=new Map,ee=!1;n.onpointerdown=j=>{n.setPointerCapture(j.pointerId),Z.set(j.pointerId,{x:j.clientX,y:j.clientY}),ee=Z.size>1},n.onpointermove=j=>{let ie=Z.get(j.pointerId);if(!ie)return;let xe=j.clientX,ue=j.clientY,Y=xe-ie.x,K=ue-ie.y;if(!(!ee&&Math.hypot(Y,K)<5)){if(ee=!0,Z.size===1){_.follow=!1;let re=Math.sin(_.angle),ae=Math.cos(_.angle),Q=K/Math.sin(_.pitch);c.x=eu(c.x-(ae*Y+re*Q)*C,-61,61),c.z=eu(c.z+(re*Y-ae*Q)*C,-61,56)}else{let re=[...Z.values()].find(Q=>Q!==ie),ae=(Q,ne)=>Math.max(3,Math.hypot(Q-re.x,ne-re.y));_.zoom=eu(_.zoom*ae(xe,ue)/ae(ie.x,ie.y),.16,4.2),_.angle+=Math.atan2(ue-re.y,xe-re.x)-Math.atan2(ie.y-re.y,ie.x-re.x)}ie.x=xe,ie.y=ue}},n.onpointercancel=j=>Z.delete(j.pointerId),n.onpointerup=j=>Z.delete(j.pointerId),n.onclick=j=>{ee||t(O(j.clientX,j.clientY),j.clientX,j.clientY)},n.onwheel=j=>{j.preventDefault(),_.zoom=eu(_.zoom*Math.exp(-j.deltaY*.001),.16,4.2)},n.oncontextmenu=j=>j.preventDefault();function ce(j,ie=2.4){let xe=new U(j.x,j.floor*3+ie,j.z).project(l);return[(xe.x+1)*S/2,(1-xe.y)*E/2]}return{weather:()=>Qc(e),preview:(j,ie)=>{L=null,y.show(j,ie)},adapt:N,update:z,renderer:i,view:_,project:ce,resize:W,rebuild:()=>{L=null,T.reset(),f.rebuild(_.level)}}}var tu=n=>"more-dney:v1:"+n,hi=Number.isFinite,Sf=n=>hi(n.x)&&hi(n.z)&&Number.isInteger(n.floor);function v0(n){return!n||!["people","items","walls","tiles","ancestors","log","achievements"].every(e=>Array.isArray(n[e]))||![n.minutes,n.money,n.floors,n.food,n.bills,n.seq,n.serial].every(hi)||!n.inventory||n.floors<1||n.floors>3||!n.items.every(e=>Sf(e)&&Object.hasOwn(Ht,e.kind)&&hi(e.yaw))||!n.walls.every(e=>Sf(e)&&hi(e.w)&&hi(e.d))||!n.people.some(e=>e.id===n.selected&&e.family)?!1:n.people.every(e=>Sf(e)&&hi(e.age)&&hi(e.yaw)&&e.look&&e.relations&&["traits","memories","outfits","parents","queue"].every(t=>Array.isArray(e[t]))&&e.queue.every(t=>t.target&&typeof t.label=="string"&&hi(t.duration)&&(!t.path||Array.isArray(t.path)))&&Object.keys(Ta).every(t=>hi(e.needs?.[t]))&&Object.keys(Lt).every(t=>hi(e.skills?.[t])))}function hr(n="auto"){try{let{version:e,state:t}=JSON.parse(localStorage.getItem(tu(n)));if(e===1&&v0(t))return t}catch{}return null}function ni(n,e="auto"){try{if(!v0(n))return!1;let t=JSON.stringify({version:1,written:Date.now(),state:n}),i=localStorage.getItem(tu(e));return e==="auto"&&i&&i!==t&&hr(e)&&localStorage.setItem(tu("backup"),i),localStorage.setItem(tu(e),t),!0}catch{return!1}}function b0(n){let e=new Map,t=new Hs,i=new Zs("#fff1d2",2.08);i.position.set(-2,4,4),t.add(i,new qi("#fffaff","#ffcdbb",2.18));let s=new Yi(-1,1,1,-1,.1,10),r=document.createElement("canvas"),o=r.getContext("2d");return function(l,c=!1,u=0){let d=JSON.stringify([l.look,l.age,l.gender,c,u]);if(e.has(d))return e.get(d);let h=c?408:144,f=c?296:h,x=new Tn(f,h,{samples:2});x.texture.colorSpace=Ut;let m=l.age,g=m<3?.54:m<8?.65:m<13?.76:m<18?.92:m>=65?.96:1,p=(c?1.19:.486)*g;s.top=p,s.bottom=-p,s.right=p*f/h,s.left=-s.right,s.position.set(0,(c?1.13:m<13?1.744:1.695)*g,5),s.rotation.x=c?-.014:0,s.updateProjectionMatrix();let _=zc(l);t.add(_.root),_.root.rotation.y=c?u*.78+.32:-.22,_.animate("idle",.45,.1,80);let b=n.getClearAlpha(),y=n.shadowMap.enabled;n.shadowMap.enabled=!1,n.setClearAlpha(0),n.setRenderTarget(x),n.render(t,s);let T=new Uint8Array(f*h*4);n.readRenderTargetPixels(x,0,0,f,h,T),n.setRenderTarget(null),n.setClearAlpha(b),n.shadowMap.enabled=y,r.width=f,r.height=h;let S=o.createImageData(f,h);for(let C=0;C<h;C++)S.data.set(T.subarray(C*f*4,(C+1)*f*4),(h-1-C)*f*4);o.putImageData(S,0,0);let E=r.toDataURL();return t.remove(_.root),_.dispose(),x.dispose(),e.size>=30&&e.delete(e.keys().next().value),e.set(d,E),E}}var g2={pause:"M8 5v14M16 5v14",play:"M6 4l13 8-13 8Z",fast:"M3 5l9 7-9 7zM13 5l9 7-9 7z",faster:"M1 6l6 6-6 6zM9 6l6 6-6 6zM17 6l6 6-6 6z",map:"M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17",build:"M14 4l3-2 4 4-2 3-1-1-4 4-2-2 4-4zM10 12l2 2-7 7-2-2zM3 4l2-1 6 5-3 3zM15 14l5 4-2 3-5-5",home:"M2 11l10-9 10 9M5 9v12h5v-6h4v6h5V9",gear:"M10 2h4l.6 2.8 2.1.9 2.4-1.3 2 3.4-1.9 2.1v3.7l2 2-2 3.5-2.6-.9-2 .9L14 22h-4l-.6-2.9-2-.9-2.6.9-2-3.5 2-2V10L3 7.8l1.9-3.4 2.5 1.3 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",pin:"M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",smile:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 10v.6M16 10v.6M8 14q4 5 8 0",food:"M4 3v6q0 3 3 3t3-3V3M7 3v18M19 21V3c-4 1-5 5-5 11h5",sleep:"M20 15a9.5 9.5 0 0 1-11-12A9.5 9.5 0 1 0 20 15ZM17 2v6m-3-3h6",hygiene:"M12 2c-2 4-7 9-7 13a7 7 0 0 0 14 0c0-4-5-9-7-13zm-3 13q0 2 2 3",toilet:"M4 4h4v10H4zM8 12h13q0 6-6 7v2H8v-3l-2-4m2-2v2h12",social:"M3 5h18v12H10l-6 4v-4H3zM7 10h10m-10 3h6",fun:"M9 6l3-4 3 4 6 2-2 6-1 6-6-2-6 2-1-6-2-6z",comfort:"M12 20C-7 10 6-2 12 7c6-9 19 3 0 13Z",bag:"M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4",family:"M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 20v-1a7 6 0 0 1 14 0v1zM17 4q6 3 0 7m2 3q3 1 3 6h-2",book:"M12 6Q8 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14",job:"M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0m-9 1v3",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"M6 6l12 12M6 18L18 6",arrow:"M9 5l7 7-7 7",back:"M15 5l-7 7 7 7",down:"M5 9l7 7 7-7",up:"M5 15l7-7 7 7",rotate:"M4 10a8.4 8.4 0 1 1 1 8M3 4v7h7",focus:"M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",save:"M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8",sound:"M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",check:"M4 12l5 5L20 6",list:"M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",rain:"M6 15a4 4 0 0 1 0-8A6 6 0 0 1 18 9a3 3 0 0 1 0 6zM8 18l-1 3m6-3-1 3m6-3-1 3",cloud:"M6 18a5 5 0 0 1 0-10 6.3 6.3 0 0 1 12 2 4 4 0 0 1 0 8z",edit:"M4 16L17 3l4 4L8 20l-5 1zM15 5l4 4",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",queue:"M4 5h7v7H4zM15 12h6v7h-6zM11 8h7v4",camera:"M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0"};function bn(n,e=22){let t=["play","fast","faster","sun","comfort"].includes(n);return'<svg viewBox="0 0 24 24" width="'+e+'" height="'+e+'" aria-hidden="true" fill="'+(t?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(n==="pause"?4:t?1.5:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+g2[n]+'"/></svg>'}var nu={skin:"Кожа",face:"Лицо",eyes:"Глаза",nose:"Нос",body:"Телосложение",hair:"Причёска",hairColor:"Цвет волос",beard:"Растительность",top:"Верх",bottom:"Низ",shoes:"Обувь",accessory:"Аксессуар"};function M0({s:n,open:e,close:t,panel:i,btn:s,round:r,toast:o,portrait:a,safe:l,world:c,run:u,refresh:d}){let h,f,x,m,g=()=>h.people.filter(M=>M.family),p=()=>g().some(M=>M.age>=18);function _(){t(),h=structuredClone(n),f=h.people.find(M=>M.id===n.selected),m=0,x=n.started?2:0,e(w)}let b=M=>g().filter(R=>R.age>=M.age+18);function y(){if(!p())return o("В семье нужен хотя бы один взрослый");if(!n.started&&g().some(M=>M.age<18&&!b(M).length))return o("Добавьте родителя старше ребёнка хотя бы на 18 лет");for(let M of g()){if(M.name=M.name.trim()||"Житель",xo(M,M.outfit),!n.started&&M.age<18){Na(h,M),M.look.beard=0;let R=b(M),L=R.find(W=>W.id===M.guardian)||R[0],k=R.find(W=>W.id===L.partner),V=k?[L,k]:[L];M.parents=V.map(W=>W.id),M.generation=2;for(let W of V)for(let[N,z]of[[M,W],[W,M]])Object.assign(Ln(N,z),{friendship:66,attachment:80,trust:72,romance:0})}delete M.guardian}h.selected=f.id,Object.assign(n,h),xi(n),c.rebuild(),t(),u(),d(),ni(n)}function T(M,R,L,k){return"<label>"+M+'<select data-name="'+R+'" aria-label="'+M+'">'+Object.entries(L).map(([V,W])=>'<option value="'+V+'" '+(String(k)===V?"selected":"")+">"+W+"</option>").join("")+"</select></label>"}function S(M){xo(f,f.outfit),f=M,m=0,w()}function E(){let M=document.querySelector(".fields")?.scrollTop||0;w(),document.querySelector(".fields").scrollTop=M}function C(M){let R=oo[M],L=k=>{f.look[M]=k,E()};return R[0].startsWith("#")?"<h3>"+nu[M]+'</h3><div class="swatches">'+R.map((k,V)=>s(M+V,'<span style="background:'+k+'">'+(f.look[M]===V?bn("check"):"")+"</span>",()=>L(V))).join("")+"</div>":'<div class="cycle"><div><small>'+nu[M]+"</small>"+R[f.look[M]||0]+"</div>"+r("prev"+M,"Назад · "+nu[M],"back",()=>L((f.look[M]+R.length-1)%R.length),"flat")+r("next"+M,"Далее · "+nu[M],"arrow",()=>L((f.look[M]+1)%R.length),"flat")+"</div>"}function w(){let M=g().map(N=>s("edit"+N.id,l(N.name),()=>S(N),f===N?"on":"")).join("")+(!n.started&&g().length<8?r("add","Добавить персонажа","plus",()=>S(xd(h)),"accent"):""),R=["Анкета","Внешность","Наряды","Характер"].map((N,z)=>s("tab"+z,N,()=>{x=z,w()},x===z?"on":"")).join(""),L="";if(x===0)if(L='<label>Имя<input id="name" aria-label="Имя" maxlength="18" value="'+l(f.name)+'"></label>',n.started)L+="<p>Возраст · "+f.age+" г.</p>";else{L+='<div class="seg">'+["Женский","Мужской"].map((z,O)=>s("gender"+O,z,()=>{f.gender=O?"m":"f",O||(f.look.beard=0),E()},f.gender===(O?"m":"f")?"on":"")).join("")+"</div>",L+='<label>Возраст<span id="age">'+f.age+'</span><input aria-label="Возраст" type="range" min="1" max="76" id="years" value="'+f.age+'"></label>';let N=z=>l(z.name.trim()||"Житель")+" · "+z.age+" г.";if(f.age>=18){let z={none:"Без пары"};for(let O of g())O!==f&&O.age>=18&&(!O.partner||O.partner===f.id)&&(z["love-"+O.id]="Пара · "+N(O),z["wed-"+O.id]="Брак · "+N(O));L+=T("Отношения","pair",z,f.spouse?"wed-"+f.spouse:f.partner?"love-"+f.partner:"none")}else{let z=Object.fromEntries(b(f).map(O=>[O.id,N(O)]));b(f).length&&(L+=T("Родитель","guardian",z,f.guardian)),L+="<p>Родитель должен быть старше минимум на 18 лет. Для второго родителя из пары действует то же правило.</p>"}g().length>1&&(L+=s("remove","Убрать из семьи",()=>{_d(h,f),f=g()[0],w()},"full danger"))}x===1&&(L=s("randomLook","Случайная внешность",()=>{f.look=pi(f.gender),E()},"full accent","rotate")+["skin","face","eyes","nose","body","hair","hairColor","beard"].filter(N=>N!=="beard"||f.age>=16).map(C).join("")),x===2&&(L='<div class="seg">'+["День","Спорт","Сон"].map((N,z)=>s("outfit"+z,N,()=>{xo(f,f.outfit),_r(f,z),E()},f.outfit===z?"on":"")).join("")+"</div>"+["top","bottom","shoes","accessory"].map(C).join("")),x===3&&(L='<h3>Две черты характера</h3><div class="chips">'+Object.entries(ss).map(([N,z])=>s("trait"+N,z,()=>{f.traits.includes(N)||(f.traits=[f.traits[1],N]),E()},f.traits.includes(N)?"on":"")).join("")+"</div>"+T("Интерес","interest",Lt,f.interest)+T("Цель","goal",Pn,f.goal));let k='<div class="model"><img alt="Портрет" src="'+a(f,!0,m)+'">'+r("spin","Повернуть","rotate",()=>{m=(m+1)%8,E()})+"</div>";i("Редактор семьи",'<div class="studio">'+k+'<div class="wardrobe"><div class="tabs">'+M+'</div><div class="tabs sub">'+R+'</div><div class="fields">'+L+"</div>"+s("complete",n.started?"Готово":"Начать жизнь",y,"primary full","check")+"</div></div>","editor");let V=document.getElementById("name");V&&(V.oninput=()=>{f.name=V.value});let W=document.getElementById("years");W&&(W.oninput=()=>{f.age=+W.value,document.getElementById("age").textContent=f.age},W.onchange=()=>{f.age<18&&Na(h,f),E()});for(let N of document.querySelectorAll(".fields select"))N.onchange=()=>{if(N.dataset.name!=="pair"){f[N.dataset.name]=N.value;return}let[z,O]=N.value.split("-");Na(h,f,g().find(Z=>Z.id===O),z==="wed"),E()}}return{start:_}}var va={wall:["Стена",28],room:["Комната 3 × 3",260],door:["Дверь",65],window:["Окно",50],floor:["Пол",9],paint:["Обои",7],deck:["Терраса 2 × 2",95],erase:["Демонтаж",0]},ya=["#eec18c","#b2d8ca","#f0b2a1","#9cc9df","#f2dda7","#9381a5","#b06b4d"],co=(n,e,t=.005)=>Math.abs(n.x-e.x)<(n.w+e.w)/2-t&&Math.abs(n.z-e.z)<(n.d+e.d)/2-t,uo=n=>va[n.kind]?.[1]??Math.round(Ht[n.kind].price*[0,1,1.8,3.3][n.quality]),S0=n=>Math.floor(n)+.5,w0=n=>Math.round(n*4)/4,wf=(n,e,t,i,s,r)=>({x:n,z:e,kind:i,color:r,floor:s,w:t?.14:1,d:t?1:.14}),T0=(n,e)=>n.x===e.x&&n.z===e.z&&n.floor===e.floor&&n.w===e.w;function E0(n,e,t){let{kind:i,floor:s,color:r=ya[0],quality:o=1,yaw:a=0,id:l}=e,c={kind:i,quality:o,yaw:a,x:w0(t.x),z:w0(t.z),floor:s},u=n.items.find(m=>m.id===l),d={add:[],tiles:[],drop:[],item:null,price:u?0:uo(c)},h=m=>Object.assign(d,{error:m}),f=n.items.filter(m=>m.floor===s&&m!==u&&m.kind!=="rug").map(ii),x=n.walls.filter(m=>m.floor===s);if(Ht[i]){d.item=c;let m=ii(c);if(Math.abs(m.x)+m.w/2>(s?5:7.85)||Math.abs(m.z)+m.d/2>(s?4:6.8))return h("За границей участка");if([...x,...Sa].some(g=>co(g,m,.025)))return h("Здесь стена или ограда");if(i!=="rug"&&f.some(g=>co(g,m)))return h("Здесь уже стоит мебель");if(i==="stairs"&&(Math.abs(m.x)+m.w/2>5||Math.abs(m.z)+m.d/2>4))return h("Лестницу нужно поставить в доме");if(i!=="rug"&&n.people.some(g=>g.floor===s&&co({...g,w:.38,d:.38},m)))return h("Здесь стоит житель");if(n.items.some(g=>g.kind==="stairs"&&g.floor===s-1&&co(ii(g),m)))return h("Здесь выход с лестницы");if(u&&n.people.some(g=>g.using===l))return h("Сейчас используется");if(u?.kind==="stairs"&&n.floors>s+1)return h("Лестница соединяет этажи")}else{let m=S0(t.x),g=S0(t.z),p=Math.abs(Math.sin(a))>.5,_=n.walls.find(b=>b.id===t.id);if(i==="floor"||i==="deck"){let b=i==="deck"?2:1;for(let y=0;y<b;y++)for(let T=0;T<b;T++)d.tiles.push({x:m+y,z:g+T,color:r,floor:s,deck:i==="deck"});if(d.tiles.some(y=>Math.abs(y.x)>(s?5:8)||Math.abs(y.z)>(s?4:7)))return h("За краем участка")}else if(i==="erase"||i==="paint"||i==="window"||i==="door"){let b=_||x.find(y=>Math.hypot(y.x-t.x,y.z-t.z)<.55);if(b)d.drop=[b],i!=="erase"&&d.add.push({...b,...i==="paint"?{color:r}:{kind:i}});else{let y=n.tiles.find(T=>T.x===m&&T.z===g&&T.floor===s);if(i==="erase"&&y)d.removeTile=y;else return h("Коснитесь нужной стены")}}else if(i==="room"){for(let b=0;b<3;b++)for(let y=0;y<=3;y+=3)d.add.push(wf(m+b-1,g+y-1.5,!1,b===1&&y===3?"door":"wall",s,r)),d.add.push(wf(m+y-1.5,g+b-1,!0,b===1?"window":"wall",s,r));for(let b=-1;b<=1;b++)for(let y=-1;y<=1;y++)d.tiles.push({x:m+b,z:g+y,color:ya[0],floor:s})}else d.add=[wf(p?Math.round(t.x):m,p?g:Math.round(t.z),p,"wall",s,r)];if(i==="wall"||i==="room"){if(d.add.some(b=>Math.abs(b.x)>(s?5:8)||Math.abs(b.z)>(s?4:7)))return h("За границей участка");if(d.add=d.add.filter(b=>!x.some(y=>T0(y,b))),!d.add.length)return h("Стена уже стоит");if(d.add.some(b=>[...f,...Sa].some(y=>co(b,y,.025))))return h("Стена пересекает предмет");if(d.add.some(b=>n.people.some(y=>y.floor===s&&co(b,{...y,w:.4,d:.4}))))return h("Здесь стоит житель")}}return d.price>n.money?h("Недостаточно денег"):d}function A0(n,e,t){if(e.error)return e.error;let{drop:i,add:s,item:r,tiles:o,removeTile:a}=e,l={...n,walls:n.walls.filter(c=>!i.includes(c)),items:n.items.filter(c=>c.id!==t)};if(l.walls.push(...s),r&&l.items.push({...n.items.find(c=>c.id===t),...r}),!r?.floor&&!s[0]?.floor)for(let c of n.people.filter(u=>u.family&&!u.floor&&Math.abs(u.x)<5&&Math.abs(u.z)<4)){let u=jt(l,c,0,1.8);if(!u||!Ls(l,{...u,floor:0},{x:1.5,z:7},1))return"Оставьте свободный проход к выходу"}for(let c of s)c.id??="w"+(++n.serial+1e3);r&&(l.items.at(-1).id=t||"f"+ ++n.serial),n.items=l.items,n.walls=l.walls,n.tiles=n.tiles.filter(c=>a!==c&&!o.some(u=>T0(u,c))).concat(o),n.money-=e.price,xi(n)}function C0(n,e){if(e.kind==="stairs"&&n.floors>e.floor+1)return"Лестница соединяет этажи";if(n.people.some(t=>t.using===e.id))return"Сейчас используется";n.money+=Math.round(uo(e)*(e.broken?.15:.6)),n.items=n.items.filter(t=>t!==e),xi(n)}function R0(n){if(n.floors>=3)return"Доступно до трёх этажей";if(!n.items.some(e=>e.floor===n.floors-1&&e.kind==="stairs"))return"Сначала установите лестницу на верхнем этаже";if(n.money<950)return"Недостаточно денег";for(let e of dr().walls.filter(t=>Math.abs(t.x)===5||Math.abs(t.z)===4))n.walls.push({...e,floor:n.floors,id:"w"+(++n.serial+1e3),kind:e.kind==="door"?"window":e.kind});n.money-=950,n.floors++,xi(n)}var Tf=[["Дом у сада",0,"Стартовый дом, 80 м²"],["Земля под застройку",1050,"Свободный участок с фундаментом"],["Дом с террасой",4200,"Готовый дом, цветник и патио"],["Вилла «Бриз»",11800,"Два этажа, бассейн, сад и рояль"]];function I0(n,e){let t=n.properties||{},i=t[e]?0:Tf[e][1];if(n.money<i)return"Недостаточно денег";if(e===(n.estate||0))return"Вы уже дома";let s=t[e]||dr();if(!t[e]&&(e===1&&(s.items=[],s.walls=[]),e>=2)){for(let a of s.items)a.quality=e;for(let a=-4;a<0;a++)for(let l=4;l<7;l++)s.tiles.push({x:a+.5,z:l+.5,deck:!0,color:"#c58b58",floor:0});let o=(a,l,c,u=0,d=0)=>s.items.push({id:"m"+ ++n.serial,kind:a,x:l,z:c,floor:u,yaw:d,quality:e});if(o("bench",-2,4.6),o("flower",-.65,5.1),o("tree",-5.8,5.4),e===3){o("pool",5,5.6),o("stairs",-4.1,-2),s.items=s.items.filter(a=>a.kind==="stairs"||a.x>-1||a.z>=0),s.floors=2;for(let a of dr().walls.filter(l=>Math.abs(l.x)===5||Math.abs(l.z)===4))s.walls.push({...a,id:a.id+"a",floor:1,kind:a.kind==="door"?"window":a.kind});o("bed",.3,-2.5,1),o("bed",3,-2.5,1),o("piano",-2.6,-3.3,1),o("sofa",.3,3,1,Math.PI),o("guitar",4.5,1,1)}}for(let o of n.people){for(;o.queue.length;)as(n,o);o.family&&Object.assign(o,{floor:0,pose:"idle",using:null,inside:null})}t[n.estate||0]={items:n.items,walls:n.walls,tiles:n.tiles,floors:n.floors},n.estate=e,delete t[e],n.properties=t,Object.assign(n,s),n.money-=i,xi(n);let r=n.people.filter(o=>!o.family&&!o.floor&&!o.inside);for(let o of n.people.filter(a=>a.family))for(let a of[1.32,2.18,.45,3.35,4.75,6,7]){let c=[.25,1.3,-.6,2.5,3.5,-1.4].map(u=>jt(n,{x:u,z:a},0,.53)).find(u=>u&&r.every(d=>Math.hypot(d.x-u.x,d.z-u.z)>.66)&&Ls(n,{...u,floor:0},{x:1.5,z:7},1));if(c){Object.assign(o,c),r.push(o);break}}}var P0={Постройка:[...Object.keys(va),"stairs"],Отдых:["bed","sofa","armchair","table","chair","coffee","wardrobe","desk","shelf"],Кухня:["fridge","counter","stove","microwave","sink","bin"],Ванная:["bath","shower","basin","toilet","mirror"],Хобби:["computer","tv","game","easel","piano","guitar","gym"],Декор:["art","plant","rug","lamp","light"],Сад:["pool","bench","flower","tree"]},Ef=n=>Ht[n]?.name||va[n][0];function L0({s:n,world:e,control:t,view:i,home:s,btn:r,round:o,row:a,open:l,close:c,panel:u,toast:d,click:h,money:f,ask:x,refresh:m}){let g,p,_,b=1,y="Отдых",T=ya[0],S;function E(){p=null,_=null,S=null,e.preview(null)}function C(){E(),t.build=i.building=!1,g.remove(),e.rebuild(),document.getElementById("hud").hidden=!1,m(),ni(n)}function w(Z){c(),s(),document.getElementById("hud").hidden=!0,i.building=t.build=!0,i.pitch=.93,i.zoom=.84,i.level=Z?.floor||0,g=document.createElement("div"),g.id="construction",g.onclick=h,document.body.appendChild(g),e.rebuild(),Z?M(Z.kind,Z):z()}function M(Z,ee){_=ee?{x:ee.x,z:ee.z}:null,p={kind:Z,id:ee?.id,floor:i.level,quality:ee?.quality||b,yaw:ee?.yaw||0,color:T},R()}function R(){S=_?E0(n,p,_):null,e.preview(S,p?.id),z()}function L(Z){E(),i.level=Z,e.rebuild(),z(),d("Этаж "+(Z+1))}function k(Z){if(!p){let ee=n.items.find(ce=>ce.id===Z.id);return ee?M(ee.kind,ee):d("Выберите предмет в доме или откройте каталог")}_=Z,R()}function V(){if(!S)return d("Укажите место на участке");let Z=A0(n,S,p.id);if(Z)return d(Z);let ee=va[p.kind]&&!["deck","room"].includes(p.kind),ce=p;E(),e.rebuild(),ee&&(p=ce),z(),ni(n)}function W(){let Z=n.items.find(ce=>ce.id===p.id),ee=C0(n,Z);if(ee)return d(ee);E(),e.rebuild(),z(),ni(n)}function N(){let Z=Object.keys(P0).map(ie=>r("filter"+ie,ie,()=>{y=ie,N()},ie===y?"on":"")).join(""),ee=["Уют","Стиль","Люкс"].map((ie,xe)=>r("tier"+xe,ie,()=>{b=xe+1,N()},b===xe+1?"on":"")).join(""),ce=P0[y].map(ie=>{let xe=Object.keys(Ht).indexOf(ie),ue=f(uo({kind:ie,quality:b}));if(xe<0)return a("order"+ie,Ef(ie),()=>{c(),M(ie)},ue);let Y='<span class="thumb" style="background-position:'+xe%8*100/7+"% "+Math.floor(xe/8)*25+'%"></span>';return r("order"+ie,Y+"<span>"+Ef(ie)+"</span><small>"+ue+"</small>",()=>{c(),M(ie)},"sku")}).join(""),j=y!=="Постройка";u("Каталог",'<div class="chips">'+Z+"</div>"+(j?'<div class="seg">'+ee+"</div>":"")+'<div class="'+(j?"goods":"structures")+'">'+ce+"</div>","catalogue",f(n.money))}function z(){let Z='<span class="balance">'+f(n.money)+"</span>",ee=r("tofloor","Этаж "+(i.level+1),()=>L((i.level+1)%n.floors),"","layers"),ce=r("addfloor","Этаж · 950 ₽",()=>{let Y=R0(n);if(Y)return d(Y);L(n.floors-1)},"","plus"),j=r("leave","Готово",C,"primary","check")+Z+ee+(n.floors<3?ce:""),ie=o("bminus","Отдалить","minus",()=>i.zoom=Math.max(.4,i.zoom/1.26))+o("bplus","Приблизить","plus",()=>i.zoom=Math.min(3,i.zoom*1.26))+o("bturn","Повернуть вид","rotate",()=>i.angle+=Math.PI/4),ue=r("catalog","Каталог",()=>l(N),"primary","bag")+"<span>Выберите мебель на участке или в каталоге</span>";if(p){let Y=p.id?n.items.find(re=>re.id===p.id):null,K=Ef(p.kind)+(Y?"":" · "+f(uo(p)));ue=o("dismiss","Отменить","close",()=>{E(),z()})+"<span>"+K+"<small>"+(S?.error||(_?"Подтвердите размещение":"Коснитесь нужного места"))+"</small></span>",(Ht[p.kind]||p.kind==="wall")&&(ue+=o("rot","Повернуть предмет","rotate",()=>{p.yaw=(p.yaw+Math.PI/2)%(2*Math.PI),R()})),Y&&(ue+=r("sell","Продать за "+f(Math.round(uo(Y)*(Y.broken?.15:.6))),W,"danger")),["floor","paint","wall","deck","room"].includes(p.kind)&&(ue+='<div class="colors">'+ya.map((re,ae)=>r("color"+ae,'<i style="background:'+re+'">'+(re===T?bn("check",16):"")+"</i>",()=>{p.color=T=re,R()})).join("")+"</div>"),ue+=o("apply","Подтвердить размещение","check",V,S&&!S.error?"on":"")}g.innerHTML='<div class="top left">'+j+'</div><div class="top right">'+ie+'</div><div class="buildtray">'+ue+"</div>"}function O(){let Z=Tf.map(([ee,ce,j],ie)=>{let xe=ie===(n.estate||0),ue=!!n.properties?.[ie];return a("estate"+ie,ee+" · "+(xe?"Ваш дом":ue?"Куплено":f(ce)),()=>{if(xe)return d("Вы уже здесь");x(ee,"При переезде очередь действий очистится. Обстановка предыдущего дома сохранится.",()=>{let Y=I0(n,ie);if(Y)return d(Y);qe(n,"Переезд · "+ee),s(),ni(n)},ue?"Переехать":"Купить и переехать")},j)}).join("");u("Недвижимость",Z+"<p>Игра показывает активное жильё на центральном участке. Купленные дома доступны для переезда без повторной оплаты.</p>","",f(n.money))}return{property:O,start:w,tap:k}}var _t=n=>document.getElementById(n),D0=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],su=n=>[Math.floor(n/60)%24,Math.floor(n%60)].map(e=>("0"+e).slice(-2)).join(":"),Af=n=>"День "+(Math.floor(n/1440)+1)+" · "+su(n),As=n=>Math.floor(n).toLocaleString("ru-RU")+" ₽",At=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),iu=(n,e="var(--green)")=>'<span class="meter"><i style="width:'+Math.min(100,Math.max(0,n))+"%;background:"+(n<25?"#ed715f":e)+'"></i></span>';function U0(n,e,t,i){let s=e.view,r=_t("hud"),o=_t("layer"),a=b0(e.renderer),l=()=>Dt(n,n.selected),c=()=>n.people.filter(v=>v.family),u={},d=[],h=0,f,x="",m="",g="",p=(v,P,F,X="",H="",se=22)=>(u[v]=F,'<button data-do="'+v+'" class="'+X+'"'+(H?' aria-label="'+At(P)+'" title="'+At(P)+'"':"")+">"+(H?bn(H,se):"")+(X.includes("round")?"":P)+"</button>"),_=(v,P,F,X,H="")=>p(v,P,X,"round "+H,F,24),b=(v,P,F,X="",H="")=>p(v,"<span>"+P+(X?"<small>"+X+"</small>":"")+"</span>"+bn("arrow",18),F,"row "+H);function y(v){v&&(_t("toast").textContent=v,_t("toast").className="show",clearTimeout(f),f=setTimeout(()=>_t("toast").className="",3300))}function T(){o.innerHTML="",o.className="",t.modal=!1,d=[]}function S(v,P=!1){_t("toast").className="",P?d[d.length-1]=v:d.push(v),v()}function E(){d.pop(),d.length?d.at(-1)():T()}function C(v,P,F="",X=""){t.modal=!0,o.className="open",o.innerHTML='<aside class="'+F+'"><header>'+(d.length>1?_("back","Назад","back",E,"flat"):"")+"<div><h2>"+At(v)+"</h2>"+(X?"<small>"+At(X)+"</small>":"")+"</div>"+_("close","Закрыть","close",T,"flat")+"</header><article>"+P+"</article></aside>"}function w(v,P,F,X="Подтвердить"){S(()=>C(v,"<p>"+At(P)+"</p>"+p("yes",X,()=>{T(),F()},"primary full")+p("no","Отмена",E,"full"),"dialog"))}function M(v){let P=v.target.closest("button");P&&!P.disabled?(i.ui(),u[P.dataset.do]?.(),gt()):v.target===o&&T()}r.onclick=o.onclick=M;let R=()=>{t.speed||=1,n.started=!0},L=(v,P=l())=>{let F=Eu(n,P,v);if(F)return y(F);T(),R()},k=(v,P=l())=>Pi(n,P,v).map((F,X)=>b("action"+X,At(F.label),()=>L(F,P))).join("");function V(v,P=!0){n.selected=v.id,P&&(s.lift=0,s.follow=!0,s.focus.set(v.x,0,v.z),s.level=v.floor,s.zoom=Math.max(1.15,s.zoom),e.rebuild())}function W(){Object.assign(s,{zoom:1,angle:.5,pitch:.68,level:0,walls:!1,follow:!1,lift:0}),s.focus.set(0,.6,0),e.rebuild()}function N(v){S(()=>C(v.name,p("fly","Показать на карте",()=>{let P=v.open||v.kind==="pool",F=P?.77:.54,X=.41,H=v.h*Math.cos(F)+(v.d+3+v.w*.4)*Math.sin(F);Object.assign(s,{pitch:F,angle:X,follow:!1,level:0,walls:!1,lift:P?.22:v.h*.36,zoom:Math.min(.83,9.95/H)}),s.focus.set(v.cx,0,v.cz+(P?0:1.42)),e.rebuild(),T()},"full accent","map")+k({type:"place",id:v.id}),"",v.district))}function z(){let v=[...new Set(mt.map(te=>te.district))],P=[...mt];P.splice(12,0,{id:"homeplot",name:"Наш дом",district:"Наш дом",cx:0,cz:0});let F=l(),X=P.reduce((te,ge)=>Math.hypot(F.x-te.cx,F.z-te.cz)<Math.hypot(F.x-ge.cx,F.z-ge.cz)?te:ge),H=P.map((te,ge)=>{let le='<span class="miniLot" style="'+("background-position:"+ge%5*25+"% "+Math.floor(ge/5)*25+"%")+'"></span>',_e=te===X?'<i aria-label="Рядом с персонажем">'+bn("pin",17)+"</i>":"",De=te.name.replace("Обсерватория","Обсерва&shy;тория").replace("Библиотека","Библио&shy;тека").replace("Жемчужина","Жемчу&shy;жина").replace("Глициния","Глици&shy;ния");return p("lot"+ge,le+"<span>"+De+"</span>"+_e,()=>{ge===12?(W(),T()):N(te)},"lot region"+(ge===12?"Home":v.indexOf(te.district)))}).join("");C("Лазурин",'<div class="cityGrid">'+H+"</div>","atlas");let se=p("addresses","По районам",()=>S(O),"flat","list",19);o.querySelector("header div").insertAdjacentHTML("afterend",se)}function O(){let v=p("showhome","Вернуться к дому",()=>{W(),T()},"full accent","home");for(let P of new Set(mt.map(F=>F.district)))v+="<h3>"+P+"</h3>"+mt.filter(F=>F.district===P).map(F=>b(F.id,F.name,()=>N(F),Math.round(Math.hypot(l().x-F.x,l().z-F.z))+" м")).join("");C("Лазурин",v,"","Карта города")}function Z(v){let P=l(),F=P.relations[v.id],X=F?'<div class="facts">'+Object.entries({friendship:"Дружба",romance:"Любовь",trust:"Доверие",jealousy:"Ревность",attachment:"Близость"}).map(([H,se])=>"<span>"+se+" <b>"+Math.round(F[H])+"</b></span>").join("")+"</div>":"";C(v.name,X+(v.family?p("switch","Управлять",()=>{V(v),T()},"full accent","focus"):"")+k({type:"person",id:v.id}),"",go(v)+" · "+mo(v))}function ee(v,P,F){if(!v||t.modal)return;if(t.build){he.tap(v);return}i.ui();let X=l();if(v.type==="person")return S(v.id===X.id?ie:()=>Z(Dt(n,v.id)));if(v.type==="place")return N(mt.find(se=>se.id===v.id));let H=n.items.find(se=>se.id===v.id);S(()=>{let se=H?Ht[H.kind].name:"Здесь",te=H?"★".repeat(H.quality)+(H.broken?" · Поломка":""):X.name,ge=H?p("rearrange","Переставить",()=>{T(),he.start(H)},"full subtle","build"):"",fe=v.descend?b("descend","Спуститься",()=>{X.floor===s.level?L({target:v,label:"Спуститься",pose:"idle",gain:{},duration:0,toFloor:s.level-1}):y("Персонаж на другом этаже")}):k(v)+ge;C(se,fe,"context",te);let le=o.firstElementChild,_e=getComputedStyle(o),De=(Le,ve,He)=>Math.max(ve,Math.min(He,Le))+"px";le.style.left=De(P>innerWidth/2?P-le.offsetWidth-22:P+22,parseFloat(_e.paddingLeft),o.clientWidth-le.offsetWidth-parseFloat(_e.paddingRight)),le.style.top=De(F-le.offsetHeight/2,parseFloat(_e.paddingTop),o.clientHeight-le.offsetHeight-parseFloat(_e.paddingBottom))})}function ce(){let v=l();C("Очередь дел",v.queue.map((P,F)=>b("cancel"+F,At(P.label),()=>{as(n,v,F),ce()},F?"Отменить цепочку":"Выполняется · Отменить")).join("")+"<h3>Чем заняться</h3>"+k({type:"self"}))}function j(){let v=l();C("Навыки",Object.entries(Lt).map(([P,F])=>'<div class="stat"><div>'+F+"<b>"+v.skills[P].toFixed(1)+" / 10</b></div>"+iu(10*v.skills[P])+"</div>").join(""),"","Увлечение · "+Lt[v.interest])}function ie(){let v=l(),P='<div class="bio"><img src="'+a(v)+'"><div><strong>'+At(v.name)+"</strong><br>"+mo(v)+" · "+Math.round(Sn(v))+"%<small>"+v.traits.map(F=>ss[F]).join(" · ")+"</small></div></div>";P+=p("doings","Действия и очередь",()=>S(ce),"full primary","list"),P+='<div class="needs">'+Object.entries(Ta).map(([F,X])=>'<div class="stat"><div>'+bn(F,17)+X+"<b>"+Math.round(v.needs[F])+"</b></div>"+iu(v.needs[F])+"</div>").join("")+"</div>",P+=b("skills","Навыки",()=>S(j),Lt[v.interest])+b("career","Карьера и учёба",()=>S(Q))+b("dream","Цель и воспоминания",()=>S(xe),Pn[v.goal])+b("wardrobe","Внешность и наряды",()=>Se.start()),C("О персонаже",P,"",go(v)+" · "+v.age+" г.")}function xe(){let v=l();C("Моя история","<h3>Желание</h3><p>"+At(bu(v))+"</p><h3>Страх</h3><p>"+At(Mu(v))+"</p><h3>Воспоминания</h3>"+ue(v.memories)+"<h3>Достижения семьи</h3>"+Object.entries(Pn).map(([P,F])=>'<p class="'+(n.achievements.includes(P)?"accomplished":"")+'">'+(n.achievements.includes(P)?"✓ ":"○ ")+F+"</p>").join(""),"",Pn[v.goal])}let ue=v=>v.map(P=>"<p><small>"+Af(P.at)+"</small>"+At(P.text)+"</p>").join("")||"<p>Пока нет записей</p>";function Y(){C("Дневник семьи",p("goals","Мои цели",()=>S(xe),"full accent","fun")+(n.event?p("readEvent",At(n.event.title),()=>S(K),"full primary"):"")+ue(n.log))}function K(){let v=n.event;if(!v)return T();C(v.title,"<p>"+At(v.text)+"</p>"+v.choices.map((P,F)=>p("choice"+F,At(P),()=>{let X=Su(n,F);X?y(X):T()},"full accent")).join(""),"dialog")}function re(){let v=[...n.ancestors,...c()].filter(se=>se.family).sort((se,te)=>se.generation-te.generation),P=new Map([...n.ancestors,...n.people].map(se=>[se.id,se])),F=se=>se.map(te=>P.get(te)?.name).filter(Boolean).join(" и "),X="",H=0;for(let se of v){se.generation!==H&&(H=se.generation,X+="<h3>Поколение "+H+"</h3>");let te=n.people.includes(se),fe='<span class="relative">'+(te?'<img alt="" src="'+a(se)+'">':bn("comfort",23))+"</span><span><b>"+At(se.name)+"</b> · "+se.age+" г."+(te?"":" · В памяти семьи")+(se.parents.length?"<small>Родители · "+At(F(se.parents))+"</small>":"")+(se.spouse?"<small>В браке · "+At(F([se.spouse]))+"</small>":"")+"</span>";X+=te?p("kin"+se.id,fe+bn("arrow",18),()=>S(se===l()?ie:()=>Z(se)),"kin"):'<div class="kin ancestor">'+fe+"</div>"}C("Семейное древо",X,"lineage")}function ae(){let v=l(),P=p("tree","Семейное древо",()=>S(re),"full accent","family")+p("edit","Редактор семьи",()=>Se.start(),"full","edit");for(let F of[!0,!1])P+="<h3>"+(F?"Домочадцы":"Горожане")+"</h3>",P+=n.people.filter(X=>!!X.family===F).sort((X,H)=>+!!v.relations[H.id]-+!!v.relations[X.id]).map(X=>{let H=v.relations[X.id];return b("person"+X.id,At(X.name),()=>S(X===v?ie:()=>Z(X)),X===v?"Выбрано":H?"Дружба "+Math.round(H.friendship)+" · Любовь "+Math.round(H.romance):go(X))}).join("");C("Семья и друзья",P)}function Q(){let v=l(),P=v.job,F=Rt[P?.id],X=F?.levels[P.level],H=te=>{let ge=te();ge?y(ge):(d=[Q],Q())},se="<p>Образование · "+Math.floor(v.education)+"%<br>Известность · "+Math.round(v.fame)+"%</p>";if(v.pension&&(se+="<p>Пенсия · "+As(v.pension)+" в день</p>"),P){let te=F.levels[P.level+1];se+="<h3>"+X.name+" · "+As(X.pay)+"</h3><p>"+ne(F)+"<small>Смен отработано · "+P.shifts+"</small></p>"+iu(P.performance),te&&(se+="<p>Повышение · "+te.name+"<small>"+Lt[F.skill]+" · "+te.required+"</small></p>"),se+=p("quit","Уволиться",()=>w("Уволиться?",F.name,()=>H(()=>vi(n,v,null))),"full")}!v.pension&&v.age>=65&&(se+=p("retire","Выйти на пенсию",()=>H(()=>yo(n,v)),"full")),se+=p("todo","Доступные занятия",()=>S(ce),"full accent","list"),v.age>=18&&(se+="<h3>Вакансии</h3>"+Object.entries(Rt).filter(([te])=>te!==P?.id).map(([te,ge])=>b("job"+te,ge.name+" · "+As(ge.levels[0].pay),()=>S(()=>{C(ge.name,"<p>"+ne(ge)+"</p>"+ge.levels.map(fe=>"<p>"+fe.name+" · "+As(fe.pay)+"<small>"+Lt[ge.skill]+" · "+fe.required+"</small></p>").join("")+p("takejob",P?"Сменить работу":"Устроиться",()=>H(()=>vi(n,v,te)),"full primary"))}),ne(ge))).join("")),C("Карьера и учёба",se,"",F?.name||go(v))}let ne=v=>v.days.map(P=>D0[P]).join(" ")+" · "+su(v.start*60)+"–"+su(v.end*60);function We(){let v='<div class="facts"><span>В наличии <b>'+As(n.money)+"</b></span><span>Счета <b>"+As(n.bills)+"</b></span><span>Порции <b>"+n.food+"</b></span></div>"+Object.entries(n.inventory).map(([P,F])=>"<p>"+At(P)+" × "+F+"</p>").join("");C("Бюджет и запасы",v+p("career","Карьера",()=>S(Q),"full accent","job")+p("property","Недвижимость",()=>S(he.property),"full","home")+"<h3>Хозяйство</h3>"+k({type:"self"}))}function D(){let v=(X,H)=>p(X,H+" · "+(n[X]?"Вкл":"Выкл"),()=>{n[X]=!n[X],D()},"full"),P=X=>w("Загрузить семью?","Текущая игра будет заменена выбранным сохранением.",()=>t.restore(hr(X)),"Загрузить"),F="<h3>Сохранения на устройстве</h3>"+p("save","Сохранить вручную",()=>{y(ni(n,"manual")?"Игра сохранена":"Не удалось сохранить игру"),D()},"primary full","save");for(let[X,H]of[["manual","Ручное"],["auto","Автосохранение"],["backup","Резервное"]]){let se=hr(X);se&&(F+=b("load"+X,"Загрузить · "+H,()=>P(X),Af(se.minutes)+" · "+As(se.money)))}F+='<h3>Самостоятельность</h3><div class="seg">'+["Нет","Умеренно","Полная"].map((X,H)=>p("auto"+H,X,()=>{n.autonomy=H,D()},n.autonomy===H?"on":"")).join("")+"</div>",F+='<h3>Звук</h3><div class="volume">'+_("mute",n.volume?"Отключить звук":"Включить звук","sound",()=>{n.volume=n.volume?0:.35,i.volume(n.volume),D()},n.volume?"on":"")+'<input id="volume" aria-label="Громкость" type="range" min="0" max="100" value="'+n.volume*100+'"></div>',F+=v("metrics","Показывать FPS")+p("quality","Графика · "+["Авто","Экономия","Высокая"][n.quality||0],()=>{n.quality=((n.quality||0)+1)%3,e.resize(),D()},"full"),F+=b("help","Как играть",()=>S(nt))+p("restart","Новая семья",()=>w("Начать заново?","Автосохранение будет заменено. Ручная запись останется.",()=>{t.restore(Ua()),Se.start()},"Начать"),"full danger"),C("Море дней",F,"","Настройки игры"),_t("volume").oninput=X=>i.volume(n.volume=X.target.value/100)}function nt(){C("Как играть","<p>Коснитесь пола, мебели или жителя. Выберите действие, чтобы добавить его в очередь. Часы вверху управляют скоростью.</p><p>Портрет открывает потребности и навыки. Соседний портрет переключает героя. Кнопка с людьми открывает связи, семейное древо и редактор.</p><p>Двигайте камеру пальцем. Два пальца меняют масштаб и поворачивают мир. Кнопка с прицелом следует за выбранным героем.</p><p>Чтобы заработать, откройте «Карьера и учёба». Каждые сутки герои взрослеют на год. Выход на работу доступен за 110 игровых минут до смены. Три пропуска могут привести к увольнению. Покупки и счета доступны через баланс.</p><p>В режиме стройки время остановлено. Выберите предмет, коснитесь свободного места и подтвердите размещение.</p><p>В Safari откройте «Поделиться» и «На экран Домой». После установки откройте игру один раз с доступом к сети. Прогресс хранится на этом устройстве.</p><p>Море дней · Версия 0.1.0</p>")}let Ie={s:n,view:s,world:e,control:t,me:l,family:c,open:S,back:E,close:T,panel:C,row:b,btn:p,round:_,ask:w,toast:y,select:V,refresh:gt,safe:At,money:As,portrait:a,home:W,run:R,click:M},Se=M0(Ie),he=L0(Ie);function Je(){let P='<div class="top left"><section class="clock"><button data-do="weather" id="weather" aria-label="Время и погода"></button><div id="clock"></div><div class="speed">'+[0,1,3,8].map((fe,le)=>_("speed"+fe,["Пауза","Играть","Ускорить в 3 раза","Ускорить в 8 раз"][le],["pause","play","fast","faster"][le],()=>{t.speed=fe,fe&&(n.started=!0)},"flat speed"+fe)).join("")+'</div></section><button id="cash" data-do="cash" aria-label="Бюджет и запасы"></button></div>';u.cash=()=>S(We),u.weather=()=>S(()=>C("Сегодня в Лазурине","<p>"+Af(n.minutes)+" · "+e.weather().label+"</p>"+p("calendar","Дневник семьи",()=>S(Y),"full accent","book")));let F='<div class="top right">'+_("map","Карта города","map",()=>S(z),"sea")+_("build","Строительство","build",()=>he.start(),"tangerine")+_("settings","Настройки","gear",()=>S(D))+"</div>",X='<div class="cameras right">'+_("home","Домой","home",W)+_("focus","Следить за персонажем","focus",()=>{s.follow?s.follow=!1:V(l())})+_("camera","Камера","camera",()=>_t("cameraOptions").classList.toggle("show"))+"</div>",H='<div id="cameraOptions">'+_("minus","Отдалить","minus",()=>s.zoom=Math.max(.16,s.zoom/1.26))+_("plus","Приблизить","plus",()=>s.zoom=Math.min(4.2,s.zoom*1.26))+_("turn","Повернуть","rotate",()=>s.angle+=Math.PI/4)+_("tilt","Наклонить","up",()=>s.pitch=s.pitch>1?.36:s.pitch+.23)+_("walls","Стены","layers",()=>s.walls=!s.walls)+_("floor","Сменить этаж","home",()=>{s.level=(s.level+1)%n.floors,s.follow=!1,e.rebuild(),y("Этаж "+(s.level+1))})+"</div>",se='<div class="bottom right">'+p("careerbar","Карьера",()=>S(Q),"dock","job",25)+p("socialbar","Семья",()=>S(ae),"dock","family",25)+p("diary","Дневник",()=>S(Y),"dock","book",25)+"</div>",te='<div class="bottom left"><div id="family"></div><div id="others"></div></div><div class="orders left" id="orders"></div>',ge='<div id="first">'+p("start","Создать семью",()=>Se.start(),"primary","edit",20)+'</div><button id="event" data-do="event"></button>';r.innerHTML=P+F+X+H+te+se+ge+'<div id="marker"></div><div id="metrics"></div>',u.event=()=>S(K),u.profile=()=>S(ie),u.orders=()=>S(ce)}Je();let we=0,Be="",Pt="";function gt(){let v=l();if(!v)return;let P=e.weather(),F=[v.id,v.age,v.name,v.gender,mo(v),JSON.stringify(v.look)].join();F!==x&&(x=F,_t("family").innerHTML='<button data-do="profile" class="hero" aria-label="О персонаже"><span class="avatar"><img src="'+a(v)+'" alt=""></span><div class="about"><div class="who"><b>'+At(v.name)+"</b><small>"+bn("smile",16)+mo(v)+'</small></div><div class="bars">'+["food","sleep","hygiene"].map((fe,le)=>"<div>"+bn(fe,16)+iu(v.needs[fe],["#efa347","#8571ce","#3bb4d3"][le])+"</div>").join("")+"</div></div></button>");let X=[v.needs.food,v.needs.sleep,v.needs.hygiene].map(Math.floor);if(Pt!==X.join()){Pt=X.join();let fe=["#efa347","#8571ce","#3bb4d3"];_t("family").querySelectorAll(".bars .meter i").forEach((le,_e)=>{le.style.width=X[_e]+"%",le.style.background=X[_e]<25?"#ed715f":fe[_e]})}let H=c().filter(fe=>fe!==v),se=JSON.stringify(H.map(fe=>[fe.id,fe.name,fe.age,fe.gender,fe.look]));g!==se&&(g=se,_t("others").innerHTML=H.map(fe=>p("choose"+fe.id,'<img alt="'+At(fe.name)+'" src="'+a(fe)+'">',()=>V(Dt(n,fe.id)),"other")).join(""));let te=[n.started,n.money,Math.floor(n.minutes),t.speed,s.follow,P.id,!!n.event,n.event?.title,v.id].join();if(te!==m){m=te,_t("cash").innerHTML='<span class="coin">₽</span>'+Math.floor(n.money).toLocaleString("ru-RU"),_t("clock").innerHTML="<b>"+su(n.minutes)+"</b><small>"+D0[Ft(n)%7]+", день "+(Ft(n)+1)+"</small>",_t("weather").innerHTML=bn(P.id,34);for(let fe of[0,1,3,8])document.querySelector(".speed"+fe).classList.toggle("on",t.speed===fe);document.querySelector('[data-do="focus"]').classList.toggle("on",s.follow),_t("first").hidden=n.started||!!n.event,_t("event").hidden=!n.event,n.event&&(_t("event").textContent=n.event.title)}let ge=[v.id,v.queue[0]?.label,v.queue.length].join();ge!==Be&&(Be=ge,_t("orders").innerHTML=v.queue.length?'<button data-do="orders">'+bn("list",20)+At(v.queue[0].label)+"<b>"+v.queue.length+"</b></button>"+_("cancel","Отменить действие","close",()=>as(n,l())):""),n.notice?.n&&h!==n.notice.n&&(h=n.notice.n,y(n.notice.text))}function I(v,P){let F=l();if(!F)return;v>we&&(gt(),we=v+180);let[X,H]=e.project(F,F.pose==="sleep"?1.25:F.age<13?1.95:2.52);_t("marker").style.transform="translate("+X+"px,"+H+"px)",_t("marker").hidden=F.floor!==s.level||s.zoom<.32||!!F.inside,_t("metrics").hidden=!n.metrics,n.metrics&&(_t("metrics").textContent=P)}return{tap:ee,update:I,toast:y,refresh:gt,close:T}}function N0(n){let e,t,i,s,r,o=!1,a="",l=0,c=2,u=0,d=4,h=0;function f(){if(!n.volume||o||!window.AudioContext)return;if(e){e.state!=="running"&&e.resume().catch(()=>{});return}e=new AudioContext({latencyHint:"playback"}),t=e.createGain(),t.gain.value=n.volume,t.connect(e.destination);let p=e.sampleRate*3;r=e.createBuffer(1,p,e.sampleRate);let _=r.getChannelData(0);for(let y=0;y<p;y++)_[y]=Math.random()*2-1;let b=e.createBufferSource();b.buffer=r,b.loop=!0,s=e.createBiquadFilter(),s.type="lowpass",s.frequency.value=740,i=e.createGain(),i.gain.value=.032,b.connect(s).connect(i).connect(t),b.start()}function x(){f()}window.addEventListener("pointerdown",x,{passive:!0});function m(p,_,b,y,T=0,S="sine"){if(!e||e.state!=="running"||!n.volume)return;let E=e.currentTime+T,C=e.createGain(),w=p<0?e.createBufferSource():e.createOscillator(),M=w;p<0?(w.buffer=r,M=e.createBiquadFilter(),M.type="bandpass",M.frequency.value=-p,M.Q.value=.85,w.connect(M)):(w.type=S,w.frequency.setValueAtTime(p,E),w.frequency.exponentialRampToValueAtTime(_,E+y)),C.gain.setValueAtTime(1e-4,E),C.gain.exponentialRampToValueAtTime(b,E+Math.min(.016,y*.15)),C.gain.exponentialRampToValueAtTime(1e-4,E+y),M.connect(C).connect(t),w.start(E),w.stop(E+y+.01)}function g(p,_){if(!e||!n.volume||e.state!=="running")return;let b=n.people.find(S=>S.id===n.selected);if(!b)return;l+=p;let y=b.pose,T=y!==a;if(l>h){let S=_.id==="rain";s.frequency.setTargetAtTime(S?3800:670+180*Math.sin(l*.4),e.currentTime,.25),i.gain.setTargetAtTime(S?.115:.04+.014*Math.sin(l*.31),e.currentTime,.19),h=l+.23}if(l>c){if(["sun","cloud"].includes(_.id)){let S=2200+Math.random()*910;m(S,S*1.41,.039,.135),m(S*1.24,S,.023,.18,.16)}else _.id==="sleep"&&m(-5200,0,.022,.21);c=l+4+Math.random()*8}if(l>d&&(m(-260,0,.091,1.51),m(89,52,.047,1.5,.18),d=l+11+Math.random()*8),T||l>u)if(u=l+.38,["walk","run","carry"].includes(y))m(-510,0,.21,.091),m(126,65,.09,.072),u=l+(y==="run"?.25:.41);else if(["shower","wash","swim","water","stir"].includes(y))m(-2e3,0,.16,.51),m(-5200,0,.071,.54,.11);else if(["talk","laugh","argue","hug","shake"].includes(y)){let S=(b.age<13?350:b.gender==="f"?235:158)+Math.random()*35;for(let E=0;E<3;E++)m(S*(1+.1*E),S*(y==="argue"?1.42:.82),.068,.15,E*.136,"triangle");u=l+(y==="laugh"?.64:1.04+Math.random()*.7)}else y==="computer"?(m(-1400,0,.116,.047),m(-760,0,.135,.04,.109),u=l+.235):y==="cook"||y==="repair"||y==="fridge"&&T?(m(-560,0,.24,.14),m(233,95,.12,.08)):y==="read"||y==="clean"?(m(-2600,0,.11,.26),u=l+1.47):(y==="eat"||y==="serve")&&(m(1726,1400,.04,.12),u=l+1.28);a=y}return{update:g,ui(){m(680,460,.108,.073),m(-2300,0,.038,.06)},volume(p){!e&&p&&f(),e&&t.gain.setTargetAtTime(p,e.currentTime,.02)},suspend(p){o=p,e&&(p?e.suspend():e.resume()).catch(()=>{})}}}var k0=hr(),B0=!k0&&hr("backup"),Wn=k0||B0||Ua();Wn.volume??=.32;var lu=N0(Wn),Rf=_t("world"),Ci,Ri,ho={speed:0,modal:!1,build:!1,restore(n){if(!n)return Ri.toast("Не удалось открыть сохранение");for(let e of Object.keys(Wn))delete Wn[e];Object.assign(Wn,n),Wn.volume??=.32,lu.volume(Wn.volume),xi(Wn),ho.speed=0,Object.assign(Ci.view,{follow:!1,lift:0,zoom:1,angle:.5,pitch:.68,level:0}),Ci.view.focus.set(0,.63,0),Ci.resize(),Ci.rebuild(),Ri.close(),Ri.refresh(),ni(Wn)}};try{Ci=y0(Rf,Wn,(...n)=>Ri.tap(...n)),Ri=U0(Wn,Ci,ho,lu),B0&&Ri.toast("Игра восстановлена из резервной записи")}catch(n){throw _t("layer").className="open",_t("layer").innerHTML='<aside><h2>Не удалось открыть мир</h2><p>Проверьте поддержку WebGL 2 и перезагрузите страницу.</p><button onclick="location.reload()">Перезагрузить</button></aside>',n}var ou=0,Cf=0,ru=0,F0="Запуск…",O0=0,au=!1;function cu(){ni(Wn)||Ri.toast("Сохранение недоступно. Проверьте свободное место и настройки браузера.")}function z0(n){let e=ou?Math.min(.2,(n-ou)/1e3):0;ou=n;let t=ho.build||ho.modal||au?0:e*ho.speed;for(let s=t;s>0;s-=1/30)vd(Wn,Math.min(s,1/30));let i=Ci.update(e,t);if(t&&lu.update(e,Ci.weather()),i&&Cf++,n>ru+1e3){let{render:s,memory:r}=Ci.renderer.info,o=Cf*1e3/(n-ru);F0=(t?Math.round(o)+" FPS":"Пауза")+" · "+s.calls+" выз. · "+Math.round(s.triangles/1e3)+" тыс. тр. · "+r.geometries+" геом.",t&&ru&&Ci.adapt(o),Cf=0,ru=n}Ri.update(n,F0),n>O0&&t&&(cu(),O0=n+18e3),requestAnimationFrame(z0)}document.addEventListener("visibilitychange",()=>{au=document.hidden,ou=0,lu.suspend(au),au&&cu()});window.addEventListener("pagehide",cu);Rf.addEventListener("webglcontextlost",n=>{n.preventDefault(),cu(),ho.speed=0,Ri.toast("Восстанавливаем графику…")});Rf.addEventListener("webglcontextrestored",()=>location.reload());requestAnimationFrame(z0);"serviceWorker"in navigator&&location.pathname.startsWith("/lifesim-zero-public/")&&navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>Ri.toast("Игра открыта без офлайн-режима"));
