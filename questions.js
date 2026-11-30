/* Deterministic question generators: 21 lessons x 100 MCQs (El-Moasser Maths, 1st Prep, Term 1).
   Same seed => same questions for every student and for the teacher dashboard. */
(()=>{
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let r;
const R=(a,b)=>a+Math.floor(r()*(b-a+1)),P=a=>a[R(0,a.length-1)],NZ=(a,b)=>{let x;do x=R(a,b);while(!x);return x};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const N=x=>''+ +(+x).toFixed(2),p=n=>n<0?`(${n})`:''+n;
const F=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d==1?''+n:n+'/'+d};
const E=(...t)=>{let s='';t.forEach(([c,v])=>{if(!c)return;const m=Math.abs(c),b=v&&m==1?v:m+(v||'');s+=s?(c<0?' - ':' + ')+b:(c<0?'-':'')+b});return s||'0'};
const sum=a=>a.reduce((x,y)=>x+y,0);
const sup=n=>n==1?'':['','','²','³','⁴','⁵'][n];
const S=a=>a.length?'{'+a.join(', ')+'}':'∅';
const sub=n=>{const s=new Set();while(s.size<n)s.add(R(1,12));return[...s].sort((x,y)=>x-y)};
const CP=[[1,2],[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[5,7]];

function mc(q,a,w=[]){a=''+a;const d=[...new Set(w.map(String))].filter(x=>x!==a),m=a.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
 if(m){const n=+m[1],st=Math.max(1,Math.ceil(Math.abs(n)*.1));for(let k=1;d.length<3&&k<40;k++){const c=N(n+(k%2?1:-1)*Math.ceil(k/2)*st)+m[2];if(c!==a&&!d.includes(c))d.push(c)}}
 else['None of these','All of these','Cannot be determined'].forEach(x=>d.length<3&&!d.includes(x)&&d.push(x));
 if(d.length<3)return null;const o=sh([a,...sh(d).slice(0,3)]);return{q,o,a:o.indexOf(a)}}
const bank=items=>()=>{const[q,a,w]=P(items);return mc(q,a,w)};
// shared equation-in-angles generators
const eqSum=(tot,f)=>()=>{const a=R(1,4),c=R(1,4),x=R(5,30),b=R(0,40),d=tot-(a+c)*x-b;if(d<0||d>90)return;return mc(f(`(${E([a,'x'],[b,''])})°`,`(${E([c,'x'],[d,''])})°`),x,[])};
const eqEq=f=>()=>{const a=R(2,6),c=R(1,a-1),x=R(5,25),b=R(0,40),d=a*x+b-c*x;if(d<0)return;return mc(f(`(${E([a,'x'],[b,''])})°`,`(${E([c,'x'],[d,''])})°`),x,[])};
const dataset=()=>{const n=R(9,13),v=[];for(let i=0;i<n;i++)v.push(R(1,9));return v};
const meanSet=()=>{const n=R(4,7),m=R(5,30),v=[];let s=0;for(let i=0;i<n-1;i++){const x=Math.max(1,m+R(-4,4));v.push(x);s+=x}const l=m*n-s;if(l<1)return;v.push(l);return{n,m,v:sh(v)}};
const nm={5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon'};
const quad=(x,y)=>x>0&&y>0?'First':x<0&&y>0?'Second':x<0&&y<0?'Third':'Fourth';
const DV=[3,4,5,6,8,9,10,12,15,18,20,24,30,36,40,45,60,72,90];
const fd=()=>P([2,3,4,5,6,8,10,12]);
const frq=op=>()=>{const a=NZ(-9,9),b=fd(),c=NZ(-9,9),d=fd();
 const res={'+':[F(a*d+c*b,b*d),[F(a+c,b+d),F(a*d-c*b,b*d),F(a*c,b*d)]],'-':[F(a*d-c*b,b*d),[F(a-c,b-d||1),F(a*d+c*b,b*d),F(c*b-a*d,b*d)]],
 '×':[F(a*c,b*d),[F(a*d,b*c),F(a+c,b+d),F(a*c,b+d)]],'÷':[F(a*d,b*c),[F(a*c,b*d),F(b*c,a*d),F(a*d,b+c)]]}[op];
 return mc(`${a}/${b} ${op} ${c}/${d} =`,res[0],res[1])};

const T=[
['Unit 1 · Numbers and operations','Proportion',[
 ()=>{const a=R(2,9),b=R(2,9),k=R(2,8);return mc(`If ${a} : ${b} = ${a*k} : x, then x =`,b*k,[a+b,a*k,b+k])},
 ()=>{const[a,b]=P(CP),k=R(2,9);return mc(`The ratio ${a*k} : ${b*k} in its simplest form is`,`${a} : ${b}`,[`${b} : ${a}`,`${a*k} : ${b}`,`${a} : ${b*k}`])},
 ()=>{const a=R(2,6),c=R(2,6),k=R(2,5);return mc(`In the proportion ${a} : x = ${c} : ${c*k}, x =`,a*k,[a+k,c*k,a*c])},
 ()=>{const a=R(2,6),b=R(2,9),k=R(2,6);return mc(`The fourth proportional of ${a}, ${b}, ${a*k} is`,b*k,[a*b,a*k,b+k])},
 ()=>{const k=R(1,4),m=R(2,6);return mc(`The middle proportional of ${k} and ${k*m*m} is`,k*m,[k*m*m,k+m,k*m+k])},
 ()=>{const[a,b]=P(CP),k=R(2,7);return mc(`Which ratio is equal to ${a} : ${b}?`,`${a*k} : ${b*k}`,[`${a*k+1} : ${b*k}`,`${a*k} : ${b*k+k}`,`${b*k} : ${a*k}`])}]],
['Unit 1 · Numbers and operations','Scale Drawings',[
 ()=>{const s=P([100,200,500,1000]),d=R(2,15);return mc(`On a drawing with scale 1 : ${s}, a length of ${d} cm represents an actual length of (in metres)`,`${N(d*s/100)} m`,[`${d*s} m`,`${N(d*s/1000)} m`,`${N(d*s/10)} m`])},
 ()=>{const s=P([50,100,200,500]),d=R(2,12);return mc(`An actual length of ${N(d*s/100)} m is drawn at scale 1 : ${s}. Its length on the drawing (in cm) is`,`${d} cm`,[`${d*10} cm`,`${N(d/2)} cm`,`${d+2} cm`])},
 ()=>{const s=P([20,50,100,200,500]),d=R(2,10);return mc(`A length of ${d} cm on a drawing represents ${N(d*s/100)} m. The scale of the drawing is`,`1 : ${s}`,[`1 : ${s*10}`,`1 : ${s/10}`,`${s} : 1`])},
 ()=>{const s=P([50000,100000,200000,500000]),d=R(2,12),k=d*s/100000;return mc(`On a map with scale 1 : ${s}, ${d} cm represents (in km)`,`${N(k)} km`,[`${N(k*10)} km`,`${N(k/10)} km`,`${N(k+d)} km`])},
 ()=>{const s=P([50,100,200]),l=R(2,10)*2,w=R(2,10)*2;return mc(`A rectangular room ${l} m by ${w} m is drawn at scale 1 : ${s}. The perimeter of the drawing (in cm) is`,`${N(2*(l+w)*100/s)} cm`,[`${N((l+w)*100/s)} cm`,`${N(l*w*100/s)} cm`,`${N(2*(l+w)*10/s)} cm`])}]],
['Unit 1 · Numbers and operations','Proportional Division',[
 ()=>{const[a,b]=P(CP),k=R(2,9),n=(a+b)*k;return mc(`Divide ${n} in the ratio ${a} : ${b}. The larger part is`,Math.max(a,b)*k,[Math.min(a,b)*k,n/2,a*b*k])},
 ()=>{const[a,b]=P(CP),k=R(2,9);return mc(`Two numbers are in the ratio ${a} : ${b} and their sum is ${(a+b)*k}. Their difference is`,Math.abs(a-b)*k,[(a+b)*k,k,a*b*k])},
 ()=>{const a=R(1,4),b=R(2,5),c=R(3,6),k=R(2,8);return mc(`${(a+b+c)*k} pounds are shared in the ratio ${a} : ${b} : ${c}. The second share is`,`${b*k} pounds`,[`${a*k} pounds`,`${c*k} pounds`,`${b*(a+b+c)} pounds`])},
 ()=>{const[a,b]=P(CP),k=R(2,9);return mc(`Two numbers are in the ratio ${a} : ${b}. If the first number is ${a*k}, the sum of the two numbers is`,(a+b)*k,[b*k,a*b*k,(a+b)+k])},
 ()=>{const[a,b]=P(CP),k=R(2,9);return mc(`The ages of Ali and Omar are in the ratio ${a} : ${b}. If the sum of their ages is ${(a+b)*k} years, Omar's age is`,`${b*k} years`,[`${a*k} years`,`${(a+b)*k/2} years`,`${b+k} years`])},
 ()=>{const[a,b]=P(CP),k=R(2,9);return mc(`The dimensions of a rectangle are in the ratio ${a} : ${b} and its perimeter is ${2*(a+b)*k} cm. Its length is`,`${Math.max(a,b)*k} cm`,[`${Math.min(a,b)*k} cm`,`${(a+b)*k} cm`,`${a*b*k} cm`])},
 ()=>{const[a,b,c,k]=P([[1,2,3,30],[2,3,4,20],[1,1,2,45],[3,4,5,15],[2,3,5,18]]);return mc(`The measures of the angles of a triangle are in the ratio ${a} : ${b} : ${c}. The largest angle is`,`${c*k}°`,[`${a*k}°`,`${b*k}°`,`${(a+b+c)*k/2}°`])}]],
['Unit 1 · Numbers and operations','Applications of Percentages',[
 ()=>{const q=P([5,10,12,15,20,25,30,40,50,60,75]),n=R(1,20)*20;return mc(`${q}% of ${n} =`,N(q*n/100),[N(q+n),N(n/q),N(q*n/10)])},
 ()=>{const q=P([5,10,15,20,25,30,40,50,60,75]),b=R(1,10)*20;return mc(`${q*b/100} is what percent of ${b}?`,`${q}%`,[`${q+5}%`,`${q*2}%`,`${Math.max(1,q-5)}%`])},
 ()=>{const n=R(2,20)*50,d=P([10,20,25,30,40]);return mc(`A shirt costs ${n} EGP. After a ${d}% discount its price becomes`,`${N(n*(100-d)/100)} EGP`,[`${N(n*d/100)} EGP`,`${N(n*(100+d)/100)} EGP`,`${N(n-d)} EGP`])},
 ()=>{const c=R(2,20)*50,q=P([10,20,30,40,50]);return mc(`An item was bought for ${c} EGP and sold at a profit of ${q}%. The selling price is`,`${N(c*(100+q)/100)} EGP`,[`${N(c*q/100)} EGP`,`${N(c*(100-q)/100)} EGP`,`${c+q} EGP`])},
 ()=>{const a=R(2,10)*20,q=P([5,10,20,25,50]);return mc(`A number increased from ${a} to ${N(a*(100+q)/100)}. The percentage increase is`,`${q}%`,[`${q+10}%`,`${q*2}%`,`${N(q/2)}%`])},
 ()=>{const o=R(1,10)*100,d=P([10,20,25,50]);return mc(`After a ${d}% discount, the price of a bag is ${N(o*(100-d)/100)} EGP. Its original price is`,`${o} EGP`,[`${N(o*(100-d)/100*(100+d)/100)} EGP`,`${N(o*(100-d)/100+d)} EGP`,`${o+d} EGP`])},
 ()=>{const d=P([2,4,5,10,20,25,50]),n=R(1,d-1);return mc(`The fraction ${n}/${d} as a percentage is`,`${N(n*100/d)}%`,[`${n}%`,`${N(n*10/d)}%`,`${N(d*100/n)}%`])}]],
['Unit 1 · Numbers and operations','Sets and Their Operations',[
 ()=>{const A=sub(R(3,6)),B=sub(R(3,6)),I=A.filter(x=>B.includes(x)),U=[...new Set([...A,...B])].sort((x,y)=>x-y),c=[['A ∪ B',U],['A ∩ B',I],['A - B',A.filter(x=>!B.includes(x))],['B - A',B.filter(x=>!A.includes(x))]],k=R(0,3),ss=c.map(x=>S(x[1]));if(new Set(ss).size<4)return;return mc(`If A = ${S(A)} and B = ${S(B)}, then ${c[k][0]} =`,ss[k],ss)},
 ()=>{const A=sub(R(3,8));return mc(`If A = ${S(A)}, then n(A) =`,A.length,[])},
 ()=>{const n=R(2,6),q=P([0,1]);return mc(q?`The number of proper subsets of a set with ${n} elements is`:`The number of subsets of a set with ${n} elements is`,2**n-q,[2*n,n*n,2**n-q+1])},
 ()=>{const a=R(6,15),b=R(6,15),c=R(2,5);return mc(`If n(A) = ${a}, n(B) = ${b} and n(A ∩ B) = ${c}, then n(A ∪ B) =`,a+b-c,[a+b,a+b+c,a-c])},
 ()=>{const A=sub(R(3,5)),x=P(A),y=R(1,12);if(A.includes(y))return;return mc(`Let A = ${S(A)}. Which statement is correct?`,`${x} ∈ A`,[`${y} ∈ A`,`${x} ∉ A`,`{${y}} ⊂ A`])},
 ()=>{const A=sub(R(2,4)),e=R(13,20),B=[...A,e];return mc(`If A = ${S(A)} and B = ${S(B)}, which statement is correct?`,'A ⊂ B',['B ⊂ A','A = B','A ∩ B = ∅'])},
 ()=>{const n=R(8,12),A=sub(R(3,5)).filter(x=>x<=n),U=Array.from({length:n},(_,i)=>i+1),C=U.filter(x=>!A.includes(x));if(A.length<2)return;return mc(`If U = {1, 2, ..., ${n}} and A = ${S(A)}, then A′ (the complement of A) =`,S(C),[S(A),S(C.slice(1)),S([...C,A[0]].sort((x,y)=>x-y))])}]],
['Unit 1 · Numbers and operations','Operations on Integers',[
 ()=>{const a=NZ(-20,20),b=NZ(-20,20);return mc(`${p(a)} + ${p(b)} =`,a+b,[a-b,-(a+b),Math.abs(a)+Math.abs(b)])},
 ()=>{const a=NZ(-20,20),b=NZ(-20,20);return mc(`${p(a)} - ${p(b)} =`,a-b,[a+b,b-a,-(a+b)])},
 ()=>{const a=NZ(-12,12),b=NZ(-12,12);return mc(`${p(a)} × ${p(b)} =`,a*b,[-a*b,a+b,a-b])},
 ()=>{const b=NZ(-9,9),c=NZ(-9,9);return mc(`${p(b*c)} ÷ ${p(b)} =`,c,[-c,b*c,b+c])},
 ()=>{const a=NZ(-15,15),b=NZ(-15,15);return mc(`|${a}| + |${b}| =`,Math.abs(a)+Math.abs(b),[a+b,Math.abs(a+b),-(Math.abs(a)+Math.abs(b))])},
 ()=>{const b=R(2,5),n=R(2,4);return mc(`(-${b})${sup(n)||'^1'} =`,(-b)**n,[b**n,b*n,(-b)*n])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9);return mc(`${a} + ${p(b)} × ${p(c)} =`,a+b*c,[(a+b)*c,a-b*c,a+b+c])},
 ()=>{const v=sh([...new Set(Array.from({length:4},()=>NZ(-15,15)))]);if(v.length<4)return;const q=R(0,1);return mc(`Which is the ${q?'greatest':'smallest'} number: ${v.join(', ')}?`,q?Math.max(...v):Math.min(...v),v)},
 ()=>{const a=NZ(-30,30);return mc(`The additive inverse of ${a} is`,-a,[a,0,a+1])}]],
['Unit 1 · Numbers and operations','Operations on Rational Numbers',[
 frq('+'),frq('-'),frq('×'),frq('÷'),
 ()=>{const d=P([2,4,5,10,20,25]),n=R(1,d-1);return mc(`The decimal ${N(n/d)} as a fraction in simplest form is`,F(n,d),[`${n}/${d+1}`,`${n}/${d*10}`])},
 ()=>{const a=R(1,9),b=R(2,9),c=R(1,9),d=R(2,9);if(a*d==c*b)return;const A=`${a}/${b}`,B=`${c}/${d}`;return mc(`Which is greater: ${A} or ${B}?`,a*d>c*b?A:B,[a*d>c*b?B:A,'They are equal'])},
 ()=>{const a=NZ(-9,9),b=R(2,9),q=R(0,1);return mc(q?`The multiplicative inverse of ${a}/${b} is`:`The additive inverse of ${a}/${b} is`,q?F(b,a):F(-a,b),[F(a,b),q?F(-a,b):F(b,a),F(-b,a)])},
 ()=>{const d=R(2,9),n=R(1,d-1),k=R(2,9);return mc(`${n}/${d} of ${d*k} =`,n*k,[d*k-n,n*d,k])}]],
['Unit 2 · Algebra','Algebraic Expressions and Formulas',[
 ()=>{const c=NZ(-9,9),v=P(['x','y','z']);return mc(`The coefficient of the term ${c}${v}² is`,c,[2,c+2,-c])},
 ()=>{const m=R(1,4),n=R(1,4),c=R(2,9);return mc(`The degree of the term ${c}x${sup(m)}y${sup(n)} is`,m+n,[m,n,m*n])},
 ()=>{const a=R(2,9),b=R(2,9);return mc(`Which term is like ${a}x²y?`,`${b}x²y`,[`${b}xy²`,`${b}x²`,`${b}xy`])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9);return mc(`Simplify: ${E([a,'x'])} + ${p(b)}x =`,E([a+b,'x']),[E([a*b,'x']),E([a-b,'x']),E([a+b,'x²'])])},
 ()=>{const a=NZ(-5,5),b=NZ(-9,9),x=R(-3,5);return mc(`If x = ${x}, then ${E([a,'x'],[b,''])} =`,a*x+b,[a+b+x,a*(x+b),a*x-b])},
 ()=>{const k=R(2,5),t=sh([[R(2,9),'x²'],[NZ(-9,9),'x'],[NZ(-9,9),'y'],[NZ(-9,9),'']]).slice(0,k);return mc(`The number of terms in the expression ${E(...t)} is`,k,[k+1,k-1,k+2])},
 ()=>{const a=R(1,9);return mc(`A rectangle has length (x + ${a}) and width x. Its perimeter is`,E([4,'x'],[2*a,'']),[E([3,'x'],[2*a,'']),E([2,'x'],[a,'']),E([4,'x'],[a,''])])}]],
['Unit 2 · Algebra','Addition and Subtraction of Algebraic Expressions',[
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9);return mc(`(${E([a,'x'],[b,''])}) + (${E([c,'x'],[d,''])}) =`,E([a+c,'x'],[b+d,'']),[E([a-c,'x'],[b-d,'']),E([a+c,'x'],[b-d,'']),E([a+c,'x'],[b+d+1,''])])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9);return mc(`(${E([a,'x'],[b,''])}) - (${E([c,'x'],[d,''])}) =`,E([a-c,'x'],[b-d,'']),[E([a+c,'x'],[b+d,'']),E([a-c,'x'],[b+d,'']),E([c-a,'x'],[d-b,''])])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9);return mc(`(${E([a,'x'],[b,'y'])}) + (${E([c,'x'],[d,'y'])}) =`,E([a+c,'x'],[b+d,'y']),[E([a+c,'x'],[b-d,'y']),E([a-c,'x'],[b+d,'y']),E([a+c+b+d,'xy'])])},
 ()=>{const a=R(1,9),b=NZ(-9,9),c=R(1,9),d=NZ(-9,9);return mc(`Subtract ${E([a,'x'],[b,''])} from ${E([c,'x'],[d,''])}:`,E([c-a,'x'],[d-b,'']),[E([a-c,'x'],[b-d,'']),E([a+c,'x'],[b+d,'']),E([c-a,'x'],[d+b,''])])},
 ()=>{const a=R(1,9),b=NZ(-9,9),c=R(1,9),d=NZ(-9,9);return mc(`What must be added to ${E([a,'x'],[b,''])} to get ${E([c,'x'],[d,''])}?`,E([c-a,'x'],[d-b,'']),[E([a-c,'x'],[b-d,'']),E([a+c,'x'],[b+d,'']),E([c-a,'x'],[d+b,''])])},
 ()=>{const a=R(1,9),b=R(1,9),c=R(1,9);return mc(`The sides of a triangle are ${a}x, ${E([b,'x'],[2,''])} and ${E([c,'x'],[-1,''])}. Its perimeter is`,E([a+b+c,'x'],[1,'']),[E([a+b+c,'x'],[3,'']),E([a+b+c,'x']),E([a*b*c,'x'],[1,''])])}]],
['Unit 2 · Algebra','Linear Equations',[
 ()=>{const a=NZ(-12,12),b=NZ(-12,12);return mc(`Solve: x + ${p(a)} = ${b}.  x =`,b-a,[b+a,a-b,a*b])},
 ()=>{const a=NZ(-9,9),x=NZ(-9,9);return mc(`Solve: ${a}x = ${a*x}.  x =`,x,[-x,a*x-a,a+x])},
 ()=>{const a=R(2,9),b=NZ(-9,9);return mc(`Solve: x/${a} = ${b}.  x =`,a*b,[b/a,a+b,b-a])},
 ()=>{const a=R(2,7),b=NZ(-9,9),x=NZ(-6,9);return mc(`Solve: ${E([a,'x'],[b,''])} = ${a*x+b}.  x =`,x,[x+1,-x,a*x])},
 ()=>{const a=R(2,7),b=NZ(-9,9),x=NZ(-6,9);return mc(`Solve: ${a}(x ${b<0?'-':'+'} ${Math.abs(b)}) = ${a*(x+b)}.  x =`,x,[x+b,-x,x-b])},
 ()=>{const a=R(3,9),c=R(1,a-1),b=NZ(-9,9),x=NZ(-6,9),d=a*x+b-c*x;return mc(`Solve: ${E([a,'x'],[b,''])} = ${E([c,'x'],[d,''])}.  x =`,x,[-x,x+1,x+b])},
 ()=>{const a=R(2,9),b=R(1,9),x=R(1,9);return mc(`A number is multiplied by ${a} and then ${b} is added. The result is ${a*x+b}. The number is`,x,[a*x,x+b,a*x+b-a])}]],
['Unit 3 · Geometry and Measurement','Types of Angles and Relationships between them',[
 ()=>{const t=['acute','right','obtuse','straight','reflex'],k=R(0,4),m=[R(10,80),90,R(100,170),180,R(190,350)][k];return mc(`An angle of measure ${m}° is`,t[k],t.filter((_,i)=>i!=k))},
 ()=>{const t=R(10,80);return mc(`The complement of an angle of ${t}° is`,`${90-t}°`,[`${180-t}°`,`${t}°`,`${360-t}°`])},
 ()=>{const t=R(10,170);return mc(`The supplement of an angle of ${t}° is`,`${180-t}°`,[`${90-t}°`,`${t}°`,`${360-t}°`])},
 ()=>{const a=R(60,150),b=R(60,150);return mc(`Three angles around a point measure ${a}°, ${b}° and x°. Then x =`,360-a-b,[180-a-b,a+b,360+a+b])},
 ()=>{const t=R(10,80)*2;return mc(`A ray bisects an angle of ${t}°. Each part measures`,`${t/2}°`,[`${t}°`,`${t*2}°`,`${90-t/2}°`])},
 ()=>{const[a,b,k]=P([[1,2,30],[2,3,18],[1,5,15],[4,5,10],[2,7,10]]);return mc(`Two complementary angles are in the ratio ${a} : ${b}. The larger angle is`,`${b*k}°`,[`${a*k}°`,`${(a+b)*k}°`,`${b*k+a}°`])},
 ()=>{const[a,b,k]=P([[1,2,60],[1,4,36],[2,3,36],[1,5,30],[4,5,20]]);return mc(`Two supplementary angles are in the ratio ${a} : ${b}. The smaller angle is`,`${a*k}°`,[`${b*k}°`,`${(a+b)*k}°`,`${a*k+b}°`])}]],
['Unit 3 · Geometry and Measurement','Continue to Angle Relationships',[
 ()=>{const t=R(20,160);return mc(`Two straight lines intersect. One of the angles is ${t}°. The vertically opposite angle measures`,`${t}°`,[`${180-t}°`,`${360-t}°`,`${90-t>0?90-t:t+10}°`])},
 ()=>{const t=R(20,160);return mc(`Two lines intersect and one angle is ${t}°. Any adjacent angle measures`,`${180-t}°`,[`${t}°`,`${360-t}°`,`${t/2}°`])},
 eqSum(180,(a,b)=>`Two adjacent angles on a straight line measure ${a} and ${b}. Then x =`),
 eqEq((a,b)=>`Two vertically opposite angles measure ${a} and ${b}. Then x =`),
 ()=>{const a=R(30,100),b=R(30,100),c=R(30,100);if(a+b+c>=350)return;return mc(`Four angles around a point measure ${a}°, ${b}°, ${c}° and y°. Then y =`,360-a-b-c,[180-a-b-c,a+b+c,360+a+b+c])},
 ()=>{const t=R(30,150);return mc(`Two lines intersect forming four angles. If one is ${t}°, the sum of the other three is`,`${360-t}°`,[`${180-t}°`,`${t*3}°`,`${360+t}°`])}]],
['Unit 3 · Geometry and Measurement','Parallelism',[
 ()=>{const t=R(30,150),k=R(0,3),n=['corresponding','alternate','co-interior (same side)','vertically opposite'][k],a=k==2?180-t:t;return mc(`AB ∥ CD and a transversal cuts them. If one angle is ${t}°, its ${n} angle measures`,`${a}°`,[`${180-a}°`,`${90-t>0?90-t:t+20}°`,`${360-t}°`])},
 bank([['Two coplanar lines perpendicular to a third line are','parallel',['perpendicular','intersecting','skew']],['If a transversal cuts two lines and corresponding angles are equal, the two lines are','parallel',['perpendicular','intersecting','coincident only']],['If co-interior angles are supplementary, the two lines are','parallel',['perpendicular','intersecting','skew']],['Through a point outside a line, the number of lines parallel to it is','one',['two','none','infinitely many']]]),
 eqEq((a,b)=>`AB ∥ CD. Two alternate angles measure ${a} and ${b}. Then x =`),
 eqSum(180,(a,b)=>`AB ∥ CD. Two co-interior angles measure ${a} and ${b}. Then x =`),
 ()=>{const t=R(20,85);return mc(`Two parallel lines are cut by a transversal forming 8 angles. If one angle is ${t}°, how many of the 8 angles measure ${t}°?`,4,[2,3,8])}]],
['Unit 3 · Geometry and Measurement','The Triangle',[
 ()=>{const a=R(30,80),b=R(30,80);return mc(`Two angles of a triangle measure ${a}° and ${b}°. The third angle is`,`${180-a-b}°`,[`${360-a-b}°`,`${90-a-b>0?90-a-b:a+b}°`,`${a+b}°`])},
 ()=>{const a=R(30,80),b=R(30,80);return mc(`In triangle ABC, the interior angles at A and B are ${a}° and ${b}°. The exterior angle at C measures`,`${a+b}°`,[`${180-a-b}°`,`${360-a-b}°`,`${a+b+10}°`])},
 ()=>{const v=R(20,80)*2;return mc(`In an isosceles triangle the vertex angle is ${v}°. Each base angle is`,`${(180-v)/2}°`,[`${180-v}°`,`${v/2}°`,`${90-v}°`])},
 ()=>{const b=R(35,80);return mc(`In an isosceles triangle each base angle is ${b}°. The vertex angle is`,`${180-2*b}°`,[`${180-b}°`,`${2*b}°`,`${90-b}°`])},
 ()=>{const a=R(20,100),b=R(20,100),c=180-a-b;if(c<15||a==90||b==90||c==90)return;const m=Math.max(a,b,c),t=m>90?'obtuse-angled':'acute-angled';return mc(`A triangle has angles ${a}°, ${b}° and ${c}°. It is`,t,['right-angled',m>90?'acute-angled':'obtuse-angled','equilateral'])},
 ()=>{const a=R(3,9),b=R(3,9),c=R(Math.abs(a-b)+1,a+b-1);return mc('Which set of lengths (in cm) can form a triangle?',`${a}, ${b}, ${c}`,[`${a}, ${b}, ${a+b}`,`${a}, ${b}, ${a+b+R(1,3)}`,`${a}, ${b}, ${Math.abs(a-b)}`])},
 ()=>{const s=R(2,15);return mc(`The perimeter of an equilateral triangle is ${3*s} cm. Its side length is`,`${s} cm`,[`${3*s} cm`,`${s+3} cm`,`${s*2} cm`])},
 ()=>{const a=R(15,75);return mc(`In a right-angled triangle, one acute angle is ${a}°. The other acute angle is`,`${90-a}°`,[`${180-a}°`,`${a}°`,`${90+a}°`])}]],
['Unit 3 · Geometry and Measurement','Quadrilaterals',[
 ()=>{const a=R(60,120),b=R(60,120),c=R(60,120);return mc(`Three angles of a quadrilateral measure ${a}°, ${b}° and ${c}°. The fourth angle is`,`${360-a-b-c}°`,[`${180-a-b-c>0?180-a-b-c:a}°`,`${a+b+c}°`,`${360+a+b+c}°`])},
 ()=>{const t=R(40,140),k=R(0,1);return mc(k?`In parallelogram ABCD, angle A = ${t}°. Angle C =`:`In parallelogram ABCD, angle A = ${t}°. Angle B =`,`${k?t:180-t}°`,[`${k?180-t:t}°`,`${90-t>0?90-t:t+10}°`,`${360-t}°`])},
 ()=>{const a=R(3,15),b=R(3,15);return mc(`The sides of a parallelogram are ${a} cm and ${b} cm. Its perimeter is`,`${2*(a+b)} cm`,[`${a+b} cm`,`${a*b} cm`,`${4*a} cm`])},
 ()=>{const a=R(3,15),b=R(3,15);return mc(`The perimeter of a parallelogram is ${2*(a+b)} cm and one side is ${a} cm. The adjacent side is`,`${b} cm`,[`${a+b} cm`,`${a+b-a+1} cm`,`${2*b} cm`])},
 ()=>{const[a,b,c,d,k]=P([[1,2,3,4,36],[2,3,4,3,30],[1,2,2,3,45],[3,4,5,6,20]]);return mc(`The angles of a quadrilateral are in the ratio ${a} : ${b} : ${c} : ${d}. The largest angle is`,`${Math.max(a,b,c,d)*k}°`,[`${Math.min(a,b,c,d)*k}°`,`${(a+b+c+d)*k/2}°`,`${Math.max(a,b,c,d)*k+10}°`])},
 ()=>{const m=R(2,12);return mc(`In parallelogram ABCD the diagonals meet at M. If AC = ${2*m} cm, then AM =`,`${m} cm`,[`${2*m} cm`,`${m*2+2} cm`,`${m+2} cm`])},
 eqEq((a,b)=>`In parallelogram ABCD, angle A = ${a} and angle C = ${b}. Then x =`)]],
['Unit 3 · Geometry and Measurement','Special Quadrilaterals',[
 ()=>{const s=R(2,15);return mc(`The perimeter of a rhombus of side ${s} cm is`,`${4*s} cm`,[`${2*s} cm`,`${s*s} cm`,`${3*s} cm`])},
 ()=>{const t=R(40,140),k=R(0,1);return mc(k?`In rhombus ABCD, angle A = ${t}°. Angle C =`:`In rhombus ABCD, angle A = ${t}°. Angle B =`,`${k?t:180-t}°`,[`${k?180-t:t}°`,`${90-t>0?90-t:t+10}°`,`${360-t}°`])},
 ()=>{const d=R(4,30);return mc(`In rectangle ABCD, if the diagonal AC = ${d} cm, then BD =`,`${d} cm`,[`${d/2} cm`,`${2*d} cm`,`${d+2} cm`])},
 ()=>{const l=R(3,15),w=R(2,l);return mc(`A rectangle has length ${l} cm and width ${w} cm. Its area is`,`${l*w} cm²`,[`${2*(l+w)} cm²`,`${l+w} cm²`,`${4*l} cm²`])},
 ()=>{const s=R(2,15),k=R(0,1);return mc(k?`The area of a square of side ${s} cm is`:`The perimeter of a square of side ${s} cm is`,k?`${s*s} cm²`:`${4*s} cm`,[k?`${4*s} cm²`:`${s*s} cm`,k?`${2*s} cm²`:`${2*s} cm`,k?`${s+s} cm²`:`${s+4} cm`])},
 ()=>{const t=R(40,140);return mc(`ABCD is a trapezium with AB ∥ CD. If angle A = ${t}°, then angle D =`,`${180-t}°`,[`${t}°`,`${360-t}°`,`${90-t>0?90-t:t+20}°`])},
 ()=>{const t=R(50,85);return mc(`ABCD is an isosceles trapezium with AB ∥ CD and angle A = ${t}°. Angle B =`,`${t}°`,[`${180-t}°`,`${90-t}°`,`${360-t}°`])},
 bank([['A quadrilateral with four equal sides and four right angles is a','square',['rhombus','rectangle','trapezium']],['A quadrilateral with four equal sides, perpendicular diagonals and no right angles is a','rhombus',['square','rectangle','kite']],['A quadrilateral with equal diagonals that bisect each other and unequal adjacent sides is a','rectangle',['rhombus','trapezium','kite']],['A quadrilateral with exactly one pair of parallel sides is a','trapezium',['parallelogram','rhombus','rectangle']],['A quadrilateral with two pairs of equal adjacent sides is a','kite',['rectangle','parallelogram','trapezium']]])]],
['Unit 3 · Geometry and Measurement','Polygons',[
 ()=>{const n=R(5,30);return mc(`The sum of the interior angles of a ${nm[n]||'polygon with '+n+' sides'} is`,`${(n-2)*180}°`,[`${n*180}°`,`${(n-1)*180}°`,`${(n-2)*90}°`])},
 ()=>{const n=P(DV);return mc(`The measure of each interior angle of a regular polygon with ${n} sides is`,`${(n-2)*180/n}°`,[`${360/n}°`,`${(n-2)*180}°`,`${(n-2)*180/n+6}°`])},
 ()=>{const n=P(DV);return mc(`The measure of each exterior angle of a regular polygon with ${n} sides is`,`${360/n}°`,[`${(n-2)*180/n}°`,`${180/n}°`,`${360/n+6}°`])},
 ()=>{const e=360/P(DV);return mc(`Each exterior angle of a regular polygon is ${e}°. The number of its sides is`,360/e,[180/e,360/e+2,360-e])},
 ()=>{const i=180-360/P(DV);return mc(`Each interior angle of a regular polygon is ${i}°. The number of its sides is`,360/(180-i),[360/i,180/(180-i),360/(180-i)+2])},
 ()=>{const n=R(5,40);return mc(`The number of diagonals of a polygon with ${n} sides is`,n*(n-3)/2,[n*(n-1)/2,n-3,n*(n-3)])},
 ()=>{const n=R(5,40);return mc(`Diagonals from one vertex divide a polygon with ${n} sides into how many triangles?`,n-2,[n,n-1,n-3])},
 ()=>{const n=R(5,40);return mc(`The sum of the interior angles of a polygon is ${(n-2)*180}°. The number of its sides is`,n,[n-1,n+1,n+2])}]],
['Unit 3 · Geometry and Measurement','Coordinates',[
 ()=>{const x=NZ(-9,9),y=NZ(-9,9),q=quad(x,y);return mc(`The point (${x}, ${y}) lies in the ... quadrant`,q,['First','Second','Third','Fourth'].filter(z=>z!=q))},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),k=R(0,2),n=['x-axis','y-axis','the origin'][k];return mc(`The reflection of (${a}, ${b}) in ${k==2?'':'the '}${n} is`,[`(${a}, ${-b})`,`(${-a}, ${b})`,`(${-a}, ${-b})`][k],[`(${a}, ${-b})`,`(${-a}, ${b})`,`(${-a}, ${-b})`,`(${b}, ${a})`].filter((_,i)=>i!=k))},
 ()=>{const x=NZ(-9,9),y=NZ(-9,9),k=R(0,1);return mc(`The distance of the point (${x}, ${y}) from the ${k?'y':'x'}-axis is`,`${Math.abs(k?x:y)} units`,[`${k?y:x} units`,`${Math.abs(x)+Math.abs(y)} units`,`${Math.abs(x*y)} units`])},
 ()=>{const k=NZ(-9,9),z=R(0,1);return mc(`The point ${z?`(${k}, 0)`:`(0, ${k})`} lies on the`,z?'x-axis':'y-axis',[z?'y-axis':'x-axis','first quadrant','origin'])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),k=NZ(-9,9);if(a==b)return;return mc(`The distance between A(${a}, ${k}) and B(${b}, ${k}) is`,`${Math.abs(a-b)} units`,[`${Math.abs(a+b)} units`,`${Math.abs(k)} units`,`${Math.abs(a-b)+1} units`])},
 ()=>{const l=R(2,9),w=R(2,9);return mc(`O(0, 0), A(${l}, 0) and C(0, ${w}) are three vertices of a rectangle OABC. The vertex B is`,`(${l}, ${w})`,[`(${w}, ${l})`,`(${l}, ${-w})`,`(${l+w}, ${l+w})`])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),k=R(1,6),m=R(1,6);return mc(`The point (${a}, ${b}) is moved ${k} units right and ${m} units down. Its new position is`,`(${a+k}, ${b-m})`,[`(${a-k}, ${b-m})`,`(${a+k}, ${b+m})`,`(${a-k}, ${b+m})`])}]],
['Unit 4 · Statistics','Organizing Data',[
 ()=>{const v=dataset(),c={};v.forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c));if(Object.values(c).filter(x=>x==m).length>1)return;return mc(`Data: ${v.join(', ')}. The mode is`,Object.keys(c).find(k=>c[k]==m),[Math.max(...v),Math.min(...v),Math.round(sum(v)/v.length)])},
 ()=>{const v=dataset();return mc(`Data: ${v.join(', ')}. The range is`,Math.max(...v)-Math.min(...v),[Math.max(...v),Math.min(...v),Math.max(...v)+Math.min(...v)])},
 ()=>{const v=dataset(),x=P(v);return mc(`Data: ${v.join(', ')}. The frequency of ${x} is`,v.filter(y=>y==x).length,[])},
 ()=>{const v=dataset(),t=R(3,6);return mc(`Data: ${v.join(', ')}. How many values are greater than ${t}?`,v.filter(y=>y>t).length,[])},
 ()=>{const g=R(1,5),e=R(1,4);return mc(`A tally chart shows ${g} full group${g>1?'s':''} of five and ${e} extra stroke${e>1?'s':''}. The frequency is`,5*g+e,[4*g+e,g+e,5*g+5*e])},
 ()=>{const f=Array.from({length:4},()=>R(2,15));return mc(`A frequency table has four categories with frequencies ${f.join(', ')}. The total frequency is`,sum(f),[])},
 ()=>{const n=P([20,25,40,50,100]),a=R(1,n/5)*(n==25?1:1);return mc(`A category has frequency ${a} out of a total of ${n}. Its relative frequency as a percentage is`,`${N(a*100/n)}%`,[`${a}%`,`${N(n*100/a)}%`,`${N(a*10/n)}%`])},
 ()=>{const l=R(0,5)*10,w=P([5,10,20]);return mc(`The class intervals are ${l} - ${l+w}, ${l+w} - ${l+2*w}, ${l+2*w} - ${l+3*w}. The class width is`,w,[w*2,w+l,l])}]],
['Unit 4 · Statistics','Arithmetic Mean',[
 ()=>{const s=meanSet();if(!s)return;return mc(`The arithmetic mean of ${s.v.join(', ')} is`,s.m,[])},
 ()=>{const s=meanSet();if(!s)return;const x=s.v[0];return mc(`The mean of ${s.n} numbers is ${s.m}. If ${s.v.slice(1).join(', ')} are the other ${s.n-1} numbers, the missing number is`,x,[s.m,sum(s.v.slice(1)),x+s.n])},
 ()=>{const n=R(4,40),m=R(5,30);return mc(`The mean of ${n} values is ${m}. The sum of the values is`,n*m,[n+m,m/n,n*m+n])},
 ()=>{const n=R(3,8),m=R(10,30),t=R(1,5);return mc(`The mean of ${n} numbers is ${m}. When the number ${m+(n+1)*t} is added, the new mean is`,m+t,[m,m+(n+1)*t,m+t*2])},
 ()=>{const s=meanSet();if(!s)return;return mc(`A student's marks in ${s.n} tests are ${s.v.join(', ')}. The average mark is`,s.m,[])},
 ()=>{const n=P([5,7,9,11,13,15]);return mc(`The mean of the first ${n} natural numbers is`,(n+1)/2,[n/2,n,(n-1)/2])}]],
['Unit 4 · Statistics','Pie Charts',[
 ()=>{const t=P([20,24,30,36,40,45,60,72,90,120]),f=R(1,Math.floor(t/4));return mc(`In a pie chart for ${t} students, ${f} chose football. The central angle of its sector is`,`${f*360/t}°`,[`${f*100/t}°`,`${f*t}°`,`${360/f}°`])},
 ()=>{const q=P([5,10,15,20,25,30,40,45]);return mc(`A sector represents ${q}% of the data. Its central angle in a pie chart is`,`${q*3.6}°`,[`${q}°`,`${q*3}°`,`${q*4}°`])},
 ()=>{const t=P([36,40,45,60,72,90,120]),f=R(2,Math.floor(t/4)),a=f*360/t;return mc(`In a pie chart for ${t} people, a sector has central angle ${a}°. The number of people it represents is`,f,[a,t/f,f+2])},
 ()=>{const k=R(1,10),a=18*k;return mc(`A sector with central angle ${a}° represents what percent of the data?`,`${5*k}%`,[`${a}%`,`${a/2}%`,`${5*k+5}%`])},
 ()=>{const a=R(60,120),b=R(50,100),c=R(40,80);if(a+b+c>=330)return;return mc(`A pie chart has three sectors of ${a}°, ${b}° and ${c}° and one more sector. The fourth sector measures`,`${360-a-b-c}°`,[`${180-a-b-c}°`,`${a+b+c}°`,`${360-a-b}°`])},
 ()=>{const t=P([20,25,40,50,100]),f=R(1,t/5);return mc(`${f} out of ${t} students prefer math. The central angle of the math sector is`,`${N(f*360/t)}°`,[`${N(f*100/t)}°`,`${N(f*t)}°`,`${N(f*180/t)}°`])}]]
];

window.TOPICS=T.map(([unit,name,gens],i)=>({id:i,unit,name,
 qs(){r=rng(1000+i*77);const out=[],seen=new Set();for(let g=0;out.length<100&&g<6000;g++){const q=gens[g%gens.length]();if(!q||seen.has(q.q))continue;seen.add(q.q);out.push(q)}return out}}));
})();
