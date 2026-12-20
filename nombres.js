/* Nombres estándar de Albion Calc. Evita erratas: ignora mayúsculas, tildes y espacios; corrige errores de 1-2 letras SOLO si hay una única coincidencia clara en el catálogo. */
(function(){
const CATALOGO=["agarico arcano", "alcohol de calabaza", "alcohol de maiz", "bardana almenada", "calabaza", "cardo dragon", "colmillo excelente de lobo", "colmillo fino de lobo", "colmillo rustico de lobo", "consuelda hojabrillante", "cuerno excelente de diablillo", "cuerno fino de diablillo", "cuerno rustico de diablillo", "dedalera elusiva", "diente excelente runico", "diente fino runico", "diente rustico runico", "extracto arcano basico", "extracto arcano puro", "extracto arcano refinado", "garra excelente de espiritu", "garra excelente de sombra", "garra fina de espiritu", "garra fina de sombra", "garra rustica de espiritu", "garra rustica de sombra", "gordolobo de fuego", "huevo de gallina", "huevo de ganso", "leche de cabra", "leche de oveja", "leche de vaca", "mantequilla de cabra", "mantequilla de oveja", "mantequilla de vaca", "milenrama demoniaca", "pluma excelente del alba", "pluma fina del alba", "pluma rustica del alba", "raiz excelente silviana", "raiz fina silviana", "raiz rustica silviana", "snapp de patata"];
const ALIAS={'gordolobo':'gordolobo de fuego','gordolbo':'gordolobo de fuego','delalera elusiva':'dedalera elusiva','huevos de ganso':'huevo de ganso','gordolbo de fuego':'gordolobo de fuego'};
const CIUDADES=['Thetford','Fort Sterling','Lymhurst','Bridgewatch','Martlock','Caerleon','Brecilien'];
const key=s=>String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=[];for(let i=0;i<=a.length;i++){m[i]=[i];}for(let j=1;j<=b.length;j++)m[0][j]=j;
for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function mapa(lista,alias){const M=new Map(lista.map(n=>[key(n),n]));for(const a in(alias||{}))M.set(key(a),alias[a]);return M}
function buscar(M,txt,fuzzy){const k=key(txt);if(!k)return null;if(M.has(k))return M.get(k);if(!fuzzy)return null;
let best=null,bd=99,tie=false;for(const [kk,v] of M){if(Math.abs(kk.length-k.length)>2)continue;const d=lev(k,kk);if(d<bd){bd=d;best=v;tie=false}else if(d===bd&&v!==best)tie=true}
const lim=k.length>=12?2:k.length>=6?1:0;return best&&!tie&&bd<=lim?best:null}
const MR=mapa(CATALOGO,ALIAS),MC=mapa(CIUDADES);
window.NOMBRES={
 catalogo:CATALOGO.slice(),ciudades:CIUDADES.slice(),
 recurso(n){const k=key(n);if(!k)return '';return buscar(MR,n,true)||k},
 ciudad(n){const t=String(n||'').trim();if(!t)return '';return buscar(MC,t,true)||t},
 isla(n,existentes){const t=String(n||'').trim().replace(/\s+/g,' ');if(!t)return '';const k=key(t);for(const e of existentes||[])if(key(e)===k)return e;return t}
};
})();
