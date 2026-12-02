import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),e=v=>v instanceof Object;
const[V,U,D,N,R,G,H]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(E);
const Nn=v=>typeof v=='number',Ns=v=>typeof v=='string',Nb=v=>typeof v=='boolean';
const M=Math;
const B=-2209161600000;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const NM=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
function P(s){
const ts=[...s.matchAll(TK)];
let i=0;const op=v=>ts[i]?.[5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const p=t[3].replaceAll('$','').split(':'),A=at(p[0]),B=at(p[1]||p[0]);return p[1]?['g',M.min(A[0],B[0]),M.min(A[1],B[1]),M.max(A[0],B[0]),M.max(A[1],B[1])]:['r',A[0],A[1]]}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());for(;op(',');a.push(cmp()))i++}i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['x']}
const z=cmp();i++;return z};
const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:prim();
const pc=()=>{let a=un();while(op('%')){i++;a=['u','%',a]}return a};
const pw=bin(pc,'^'),pd=bin(pw,'*/'),sm=bin(pd,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'= <> < > <= >=');
return cmp()}
function wb(t){
const C=new Map(),o=[];
for(const L of t.split('\n'))if(L){const[a,b]=L.split('\t'),q=at(a),x={c:q[0],r:q[1],d:a},k=q[1]*32+q[0];
if(b[0]=='='){x.f=1;x.a=P(b.slice(1));o.push(x)}else x.v=b[0]=="'"?b.slice(1):{TRUE:true,FALSE:false}[b]??(/^-?\d+(\.\d+)?$/.test(b)?+b:b);
C.set(k,x)}
let m,u;
const tn=v=>Nn(v)?v:v==null?0:e(v)?v:Nb(v)?v?1:0:(m=NM.exec(v))?+m[1]/(m[2]?100:1):V;
const tx=v=>Ns(v)?v:v==null?'':e(v)?v:Nb(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tb=v=>Nb(v)?v:e(v)?v:v==null?false:Nn(v)?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:V;
const fn=x=>isFinite(x)?x:U;
const Z=n=>{const x=tn(ev(n));return e(x)?x:M.trunc(x)};
const ck=(a,l,h)=>a.length<l||a.length>h;
const Ck=(f,l,h)=>a=>ck(a,l,h)?V:f(a);
const rk=v=>Nn(v)?0:Ns(v)?1:2;
const bl=v=>Nn(v)?0:Ns(v)?'':false;
const Q=(a,b)=>{a??=bl(b);b??=bl(a);
const r=rk(a)-rk(b);if(r)return r<0?-1:1;
if(Ns(a)){a=a.toLowerCase();b=b.toLowerCase()}
return(a>b)-(a<b)};
const g=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f||x.v!=null)return x.v;if(x.b)return H;x.b=1;x.v=ev(x.a)??0;x.b=0;return x.v};
const rc=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='g'?n.slice(1):null;
const co=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(e(v))return v;Nn(v)&&o.push(v)}}else{const v=tn(ev(n));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!==rk(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{if(ck(a,1,2))return V;const t=tx(ev(a[0]));if(e(t))return t;const n=a.length>1?Z(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(n?-n:1/0)};
const pt=(a,k)=>{if(ck(a,1,1))return V;let n=tn(ev(a[0]));if(e(n))return n;n-=n%1||0;if(n<61||n>2958465)return U;const g=new Date(B+n*864e5);return+g.toISOString().slice(0,10).split('-')[k]};
const Ag=f=>a=>{const x=nm(a);return x.e?x:f(x)};
const S=x=>x.reduce((s,y)=>s+y,0);
const F={
SUM:Ag(x=>fn(S(x))),
AVERAGE:Ag(x=>x.length?fn(S(x)/x.length):D),
MIN:Ag(x=>x.length?M.min(...x):0),
MAX:Ag(x=>x.length?M.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))Nn(v)&&n++;continue}const v=ev(x);Nn(v)?n++:!e(v)&&v!=null&&!e(tn(v))&&n++}return n},
IF:Ck(a=>{const c=tb(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},2,3),
VLOOKUP:Ck(a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return N;const q=rc(a[1]);if(!q)return V;const c=Z(a[2]);if(e(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),+p);return k<0?N:g(q[0]+c-1,q[1]+k)},3,4),
INDEX:Ck(a=>{const q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:Ck(a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return N;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=Z(a[2]);if(e(t))return t;t=M.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return N;const k=lk(v,co(q),t);return k<0?N:k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tx(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:Ck(a=>{const t=tx(ev(a[0]));return e(t)?t:t.length},1,1),
DATE:Ck(a=>{const p=a.map(Z);for(const x of p)if(e(x))return x;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-B)/864e5;return s<61||s>2958465||s!=s?U:s},3,3),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o=='&'){const s=tx(a),t=tx(b);return e(s)?s:e(t)?t:s+t}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const r=Q(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=tn(a),y=tn(b);if(e(x))return x;if(e(y))return y;
if(o=='/')return y==0?D:fn(x/y);
if(o=='^'){if(x==0)return y==0?U:y<0?D:0;const p=x**y;return p!=p?U:fn(p)}
return fn(o=='+'?x+y:o=='-'?x-y:x*y)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return g(n[1],n[2]);
if(k=='g'||k=='x')return k<'x'?V:G;
if(k=='u'){const v=ev(n[2]),x=tn(v);return n[1]=='+'?v:e(x)?x:n[1]=='-'?-x:x/100}
if(k=='f')return Object.hasOwn(F,n[1])?F[n[1]](n[2]):G;
return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>e(v)?v.e:Ns(v)?JSON.stringify(v):Nb(v)?v?'TRUE':'FALSE':(v||0)+'';
return o.map(x=>x.d+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const d of rd(I))mk(O+'/'+d,{recursive:!0}),wf(O+'/'+d+'/values.txt',wb(rf(I+'/'+d+'/workbook.txt','utf8')))
