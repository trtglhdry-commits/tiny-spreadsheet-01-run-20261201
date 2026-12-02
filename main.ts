import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v&&typeof v=='object';
const V=E('#VALUE!'),U=E('#NUM!'),D=E('#DIV/0!'),N=E('#N/A'),R=E('#REF!'),G=E('#NAME?');
const B=Date.UTC(1899,11,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NM=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
const ts=[];let m;TK.lastIndex=0;
while(m=TK.exec(s))ts.push(m);
let i=0;const op=v=>ts[i]?.[5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const p=t[3].replaceAll('$','').split(':'),A=at(p[0]),B=at(p[1]||p[0]);return p[1]?['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]]}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['x']}
const z=cmp();i++;return z};
const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:prim();
const pc=()=>{let a=un();while(op('%')){i++;a=['u','%',a]}return a};
const pw=bin(pc,['^']),pd=bin(pw,['*','/']),sm=bin(pd,['+','-']),cc=bin(sm,['&']),cmp=bin(cc,'= <> < > <= >='.split(' '));
return cmp()}
function wb(t){
const C=new Map(),o=[];
for(const L of t.split('\n'))if(L){const p=L.split('\t'),q=at(p[0]),s=p[1],x={c:q[0],r:q[1],d:p[0]},k=q[1]*32+q[0];
if(s[0]=='='){x.f=1;x.a=P(s.slice(1));o.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(k,x)}
const fs=[...C.values()].filter(x=>x.f),dp=new Map();
for(const f of fs){const s=new Set();
const wk=n=>{const k=n[0];
if(k=='r'){const c=C.get(n[2]*32+n[1]);if(c&&c.f)s.add(c)}
else if(k=='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}
else if(k=='b'){wk(n[2]);wk(n[3])}else if(k=='u')wk(n[2]);else if(k=='f')for(const a of n[2])wk(a)};
wk(f.a);dp.set(f,[...s])}
const Y=new Set();
for(const f of fs){const S=new Set(),q=[...dp.get(f)];
while(q.length){const w=q.pop();if(w===f){Y.add(f);break}if(S.has(w))continue;S.add(w);for(const x of dp.get(w))q.push(x)}}
let m,u;
const tn=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?(v?1:0):((m=NM.exec(v))?m[2]?+m[1]/100:+m[1]:V);
const tx=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const tb=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!==0:((u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:V);
const fn=x=>isFinite(x)?x:U;
const wh=v=>e(v)?v:Math.trunc(v);
const Z=n=>wh(tn(ev(n)));
const ck=(a,l,h)=>a.length<l||a.length>h;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const Q=(a,b)=>{a??=bl(b);b??=bl(a);
const r=rk(a)-rk(b);if(r)return r<0?-1:1;
if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0};
const g=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f||x.v!=null)return x.v;if(Y.has(x)||x.b)return E('#CIRC!');x.b=1;const v=ev(x.a);x.v=v??0;x.b=0;return x.v};
const rc=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='g'?n.slice(1):null;
const co=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(n));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!==rk(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{if(ck(a,1,2))return V;const t=tx(ev(a[0]));if(e(t))return t;const n=a.length>1?Z(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(ck(a,1,1))return V;let n=tn(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const g=new Date(B+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
const F={
SUM:a=>{const x=nm(a);return x.e?x:fn(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nm(a);return x.e?x:x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):D},
MIN:a=>{const x=nm(a);return x.e?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nm(a);return x.e?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v!='object'&&!e(tn(v)))n++}return n},
IF:a=>{if(ck(a,2,3))return V;const c=tb(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return N;const q=rc(a[1]);if(!q)return V;const c=Z(a[2]);if(e(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),+p);return k<0?N:g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return N;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=Z(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return N;const k=lk(v,co(q),t);return k<0?N:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tx(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=tx(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;const p=[];for(const n of a){const x=Z(n);if(e(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-B)/864e5;return s<61||s>2958465||s!=s?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o=='&'){const s=tx(a);if(e(s))return s;const t=tx(b);return e(t)?t:s+t}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const r=Q(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;
if(o=='/')return y==0?D:fn(x/y);
if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=Math.pow(x,y);return p!=p?U:fn(p)}
return fn(o=='+'?x+y:o=='-'?x-y:x*y)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return g(n[1],n[2]);
if(k=='g'||k=='x')return k=='g'?V:G;
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return e(x)?x:n[1]=='-'?-x:x/100}
if(k=='f'){const f=Object.hasOwn(F,n[1])?F[n[1]]:0;return f?f(n[2]):G}
return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):(v||0)+'';
return o.map(x=>x.d+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const d of rd(I).sort()){mk(O+'/'+d,{recursive:true});wf(O+'/'+d+'/values.txt',wb(rf(I+'/'+d+'/workbook.txt','utf8')))}
