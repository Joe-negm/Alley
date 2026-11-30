/* Deterministic question generators: 21 lessons x 100 MCQs, modelled on El-Moasser Maths (1st Prep, Term 1).
   Each question: {q: HTML text, fig: optional HTML/SVG figure, o: [4 options (HTML or SVG)], a: index of correct option}.
   Same seed => same questions for every student and for the teacher dashboard. */
(()=>{
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let r;
const R=(a,b)=>a+Math.floor(r()*(b-a+1)),P=a=>a[R(0,a.length-1)],NZ=(a,b)=>{let x;do x=R(a,b);while(!x);return x};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const N=x=>''+ +(+x).toFixed(2),p=n=>n<0?`(${n})`:''+n,f1=n=>+(+n).toFixed(1);
const K=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');          // 1,500
const sum=a=>a.reduce((x,y)=>x+y,0);
const sup=n=>n==1?'':['','','²','³','⁴','⁵'][n];
const S=a=>a.length?'{'+a.join(', ')+'}':'∅';
const sub=n=>{const s=new Set();while(s.size<n)s.add(R(1,12));return[...s].sort((x,y)=>x-y)};
// expression builder: E([2,'x'],[-3,'']) -> "2x - 3"
const E=(...t)=>{let s='';t.forEach(([c,v])=>{if(!c)return;const m=Math.abs(c),b=v&&m==1?v:m+(v||'');s+=s?(c<0?' - ':' + ')+b:(c<0?'-':'')+b});return s||'0'};
// vertical fractions
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const fh=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d==1?''+n:(n<0?'-':'')+fr(Math.abs(n),d)};
const mix=(w,n,d)=>`${w}${fr(n,d)}`;
const FR=['2','3','4','5','6','8'].map(Number);
const quad=(x,y)=>x>0&&y>0?'First':x<0&&y>0?'Second':x<0&&y<0?'Third':'Fourth';
const CP=[[1,2],[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[5,7]];
const numOf=s=>{s=String(s);if(s.includes('<'))return null;const m=s.match(/^(-?\d+(?:\.\d+)?)(.*)$/);return m?[+m[1],m[2]]:null};
const UN=/^( ?(%|°|cm²|cm|m²|m|km|LE|units?|years?|hours?|liters|meters|goals|balls|people|pounds|feddans|acres|square units))?$/;
const sg=s=>String(s).replace(/(^|[\s(])1 units\b/g,'$11 unit').replace(/(^|[\s(])1 years\b/g,'$11 year').replace(/(^|[\s(])1 hours\b/g,'$11 hour');
function mc(q,a,w=[],fig=''){
 q=sg(q);a=sg(String(a).replace(/\d+\.\d{3,}/g,x=>N(x)));w=w.map(x=>sg(String(x).replace(/\d+\.\d{3,}/g,y=>N(y))));let d=[...new Set(w.map(String))].filter(x=>x!==a);const m=numOf(a);if(m&&m[0]>=0)d=d.filter(x=>{const z=numOf(x);return !z||z[0]>=0});
 if(m&&UN.test(m[1])){const n=m[0],st=Math.max(1,Math.ceil(Math.abs(n)*.1));for(let k=1;d.length<3&&k<40;k++){const c=N(n+(k%2?1:-1)*Math.ceil(k/2)*st)+m[1];if(c!==a&&!d.includes(c))d.push(c)}}
 if(d.length<3)return null;
 let o=[a,...sh(d).slice(0,3)];const ns=o.map(numOf);
 if(ns.every(x=>x&&x[1]===ns[0][1]))o.sort((x,y)=>numOf(x)[0]-numOf(y)[0]);else o=sh(o);
 return{q,fig,o,a:o.indexOf(a)}}
const bank=items=>()=>{const[q,a,w,fig]=P(items);return mc(q,a,w,fig||'')};
// ---------- SVG toolkit ----------
const PK='#c0267a',BL='#1971c2',GR='#8a94a8',GN='#2f9e44',OR='#e8590c';
const COL=['#4dabf7','#ff8787','#69db7c','#ffd43b','#b197fc','#ffa94d','#63e6be'];
const svg=(w,h,b)=>`<svg class="fg" viewBox="0 0 ${f1(w)} ${f1(h)}" width="${f1(w)}" height="${f1(h)}" xmlns="http://www.w3.org/2000/svg" font-family="Georgia,serif" font-size="13" fill="currentColor">${b}</svg>`;
const ln=(x1,y1,x2,y2,c=PK,w=1.6,x='')=>`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}" ${x}/>`;
const tx=(x,y,t,a='middle',c='currentColor',s=13)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" dominant-baseline="middle" fill="${c}" font-size="${s}">${t}</text>`;
const pol=(cx,cy,rr,a)=>[cx+rr*Math.cos(a*Math.PI/180),cy-rr*Math.sin(a*Math.PI/180)];
const arcA=(cx,cy,rr,a1,a2,c=BL)=>{const[x1,y1]=pol(cx,cy,rr,a1),[x2,y2]=pol(cx,cy,rr,a2);return`<path d="M${f1(x1)} ${f1(y1)}A${rr} ${rr} 0 ${a2-a1>180?1:0} 0 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${c}" stroke-width="1.5"/>`};
const aLab=(cx,cy,a1,a2,t,lr=34,ar=15)=>arcA(cx,cy,ar,a1,a2)+(t?tx(...pol(cx,cy,lr,(a1+a2)/2),t):'');
const angOf=(V,Q)=>Math.atan2(-(Q[1]-V[1]),Q[0]-V[0])*180/Math.PI;
const vArc=(V,A,B,t,lr=30,ar=14)=>{const a1=angOf(V,A),a2=angOf(V,B),d=((a2-a1+540)%360)-180,s=d>=0?a1:a2;return aLab(V[0],V[1],s,s+Math.abs(d),t,lr,ar)};
const rtMark=(V,A,B,s=9)=>{const u=(Q)=>{const dx=Q[0]-V[0],dy=Q[1]-V[1],l=Math.hypot(dx,dy);return[dx/l*s,dy/l*s]},a=u(A),b=u(B);return`<path d="M${f1(V[0]+a[0])} ${f1(V[1]+a[1])}l${f1(b[0])} ${f1(b[1])}l${f1(-a[0])} ${f1(-a[1])}" fill="none" stroke="${BL}" stroke-width="1.3"/>`};
const tick=(A,B,n=1)=>{const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy),nx=-dy/l*5,ny=dx/l*5,ux=dx/l*3,uy=dy/l*3;let s='';for(let i=0;i<n;i++){const o=(i-(n-1)/2);s+=ln(mx+ux*o-nx,my+uy*o-ny,mx+ux*o+nx,my+uy*o+ny,PK,1.4)}return s};
const arrowAt=(x,y,a,c=PK)=>{const[x1,y1]=pol(x,y,9,a+160),[x2,y2]=pol(x,y,9,a-160);return`<path d="M${f1(x1)} ${f1(y1)}L${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}" fill="none" stroke="${c}" stroke-width="1.5"/>`};
const letter=(x,y,t)=>tx(x,y,t,'middle','currentColor',14);
// --- figures: angles at a point / on a line ---
function fStraight(l1,l2,th,names=['A','B','C','D']){const cx=150,cy=108,[ex,ey]=pol(cx,cy,92,th);
 return svg(300,130,ln(25,cy,275,cy)+ln(cx,cy,ex,ey)+arrowAt(275,cy,0)+arrowAt(25,cy,180)+arrowAt(ex,ey,th)+aLab(cx,cy,0,th,l1,40)+aLab(cx,cy,th,180,l2,40)
  +letter(18,cy+14,names[0])+letter(cx,cy+16,names[1])+letter(282,cy+14,names[2])+letter(...pol(cx,cy,104,th),names[3]))}
function fCross(labs,th,al=18){const cx=150,cy=78,ends=[al,al+th,al+180,al+180+th],nm=['A','D','B','C'];let s='';
 ends.forEach((a,i)=>{const[x,y]=pol(cx,cy,72,a);s+=ln(cx,cy,x,y)+arrowAt(x,y,a)+letter(...pol(cx,cy,86,a),nm[i])});
 const sec=[[al,al+th],[al+th,al+180],[al+180,al+180+th],[al+180+th,al+360]];sec.forEach((q,i)=>{if(labs[i]!=null)s+=aLab(cx,cy,q[0],q[1],labs[i],i%2?34:40,14)});
 return svg(300,160,s+letter(cx+2,cy+16,'M'))}
function fAround(labs,sizes){const cx=150,cy=85;let s='',a=20;const st=[];sizes.forEach(z=>{st.push(a);a+=z});
 st.forEach(a=>{const[x,y]=pol(cx,cy,78,a);s+=ln(cx,cy,x,y)+arrowAt(x,y,a)});
 sizes.forEach((z,i)=>{if(labs[i]!=null)s+=aLab(cx,cy,st[i],st[i]+z,labs[i],Math.max(30,34+(90-Math.min(z,90))*.22),14)});
 return svg(300,170,s)}
// parallel lines + transversal; sector index 0..3 (see eqs); labels at P1 (top) and P2 (bottom)
function fPar(th,s1,l1,s2,l2){const y1=36,y2=104,x2=130,x1=x2+(y2-y1)/Math.tan(th*Math.PI/180),u=[Math.cos(th*Math.PI/180),-Math.sin(th*Math.PI/180)];
 const T=[x1+48*u[0],y1+48*u[1]],Bm=[x2-48*u[0],y2-48*u[1]],sec=[[0,th],[th,180],[180,180+th],[180+th,360]];
 let s=ln(15,y1,285,y1)+ln(15,y2,285,y2)+ln(...T,...Bm)+arrowAt(285,y1,0)+arrowAt(285,y2,0)+arrowAt(...T,th)+arrowAt(...Bm,th+180);
 s+=letter(8,y1-12,'A')+letter(290,y1-12,'B')+letter(8,y2+14,'C')+letter(290,y2+14,'D');
 const a=sec[s1],b=sec[s2];if(l1!=null)s+=aLab(x1,y1,a[0],a[1],l1,46,16);if(l2!=null)s+=aLab(x2,y2,b[0],b[1],l2,46,16);
 return svg(300,140,s)}
// "zig-zag" between two parallel lines: angle at the bend = a + b
function fZig(a,b,xl='x°',al=a+'°',bl=b+'°'){const y1=30,y2=110,vx=230,vy=70,px=vx-40/Math.tan(a*Math.PI/180),qx=vx-40/Math.tan(b*Math.PI/180);
 let s=ln(10,y1,285,y1)+ln(10,y2,285,y2)+arrowAt(10,y1,180)+arrowAt(285,y1,0)+arrowAt(10,y2,180)+arrowAt(285,y2,0)+ln(px,y1,vx,vy)+ln(qx,y2,vx,vy);
 s+=aLab(px,y1,-a,0,al,40,16)+aLab(qx,y2,0,b,bl,40,16)+vArc([vx,vy],[px,y1],[qx,y2],null,30,16);
 s+=tx(vx-34,vy,xl);return svg(300,140,s)}
// --- generic polygon drawing ---
function drawPoly(pts,o={}){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),pad=34,mnx=Math.min(...xs),mny=Math.min(...ys);
 const Q=pts.map(p=>[p[0]-mnx+pad,p[1]-mny+pad]),W=Math.max(...xs)-mnx+2*pad,H=Math.max(...ys)-mny+2*pad,n=Q.length,cx=sum(Q.map(p=>p[0]))/n,cy=sum(Q.map(p=>p[1]))/n;
 let s=`<path d="M${Q.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="none" stroke="${PK}" stroke-width="1.7" stroke-linejoin="round"/>`;
 (o.diag||[]).forEach(([i,j,lab])=>{s+=ln(...Q[i],...Q[j],PK,1.4)});
 if(o.M){const m=[(Q[o.M[0]][0]+Q[o.M[1]][0])/2,(Q[o.M[0]][1]+Q[o.M[1]][1])/2];s+=letter(m[0]+9,m[1]-9,'M')}
 Q.forEach((p,i)=>{if(o.names!==false){const nm=(o.names||'ABCDEFGHIJKLMNOPQRSTUVWXYZ')[i],dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;s+=letter(p[0]+dx/l*14,p[1]+dy/l*14,nm)}});
 Object.entries(o.ang||{}).forEach(([i,t])=>{i=+i;s+=vArc(Q[i],Q[(i+n-1)%n],Q[(i+1)%n],t,o.lr||30,o.ar||14)});
 (o.right||[]).forEach(i=>{s+=rtMark(Q[i],Q[(i+n-1)%n],Q[(i+1)%n])});
 Object.entries(o.sides||{}).forEach(([i,t])=>{i=+i;const A=Q[i],B=Q[(i+1)%n],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,dx=mx-cx,dy=my-cy,l=Math.hypot(dx,dy)||1;s+=tx(mx+dx/l*(o.sd||17),my+dy/l*(o.sd||17),t)});
 Object.entries(o.ticks||{}).forEach(([i,t])=>{i=+i;s+=tick(Q[i],Q[(i+1)%n],t)});
 (o.par||[]).forEach(([i,t])=>{const A=Q[i],B=Q[(i+1)%n],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,a=angOf(A,B);s+=arrowAt(mx+5*Math.cos(a*Math.PI/180),my-5*Math.sin(a*Math.PI/180),a)});
 return svg(W,H,s)}
const parallelogram=(al,AB=150,AD=90)=>{const A=[0,0],B=[AB,0],t=al*Math.PI/180;return[[0,0],[AB,0],[AB+AD*Math.cos(t),-AD*Math.sin(t)],[AD*Math.cos(t),-AD*Math.sin(t)]]};
const regPts=(n,rad=68,rot=-90)=>Array.from({length:n},(_,i)=>[rad*Math.cos((rot+i*360/n)*Math.PI/180),rad*Math.sin((rot+i*360/n)*Math.PI/180)]);
// triangle from two base angles (A at left, B at right); returns pts [A,B,C]
const triPts=(a,b,base=190)=>{const A=[0,0],B=[base,0],L=base*Math.sin(b*Math.PI/180)/Math.sin((a+b)*Math.PI/180);let C=[L*Math.cos(a*Math.PI/180),-L*Math.sin(a*Math.PI/180)];const h=-C[1];if(h>105){const k=105/h;return[[0,0],[base*k,0],[C[0]*k,C[1]*k]]}return[A,B,C]};
function fTri(a,b,labs=[],o={}){const T=triPts(a,b),opt={ang:{},ticks:o.ticks||{},names:o.names,right:o.right};labs.forEach((t,i)=>{if(t!=null)opt.ang[i]=t});
 if(o.ext!=null){const[A,B,C]=T,ex=B[0]+55;const pts=[A,B,C];const mnx=Math.min(...pts.map(p=>p[0])),mny=Math.min(...pts.map(p=>p[1]));const base=drawPoly(pts,opt);
  // extend AB beyond B and mark exterior angle at B
  const pad=34,Bq=[B[0]-mnx+pad,B[1]-mny+pad],Cq=[C[0]-mnx+pad,C[1]-mny+pad],W=Math.max(...pts.map(p=>p[0]))-mnx+2*pad+60,H=Math.max(...pts.map(p=>p[1]))-mny+2*pad;
  let extra=ln(Bq[0],Bq[1],Bq[0]+60,Bq[1])+letter(Bq[0]+68,Bq[1]+2,'D')+vArc(Bq,[Bq[0]+60,Bq[1]],Cq,o.ext,34,17);
  return base.replace(/viewBox="0 0 [\d.]+ [\d.]+" width="[\d.]+" height="[\d.]+"/,`viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}"`).replace('</svg>',extra+'</svg>')}
 return drawPoly(T,opt)}
// --- coordinate grid ---
function fGrid(pts,o={}){const c=24,m=5,W=c*2*m+44,Hh=W,ox=W/2,oy=W/2;let s='';
 for(let i=-m;i<=m;i++){s+=ln(ox+i*c,oy-m*c,ox+i*c,oy+m*c,'#9aa5b8',.5)+ln(ox-m*c,oy+i*c,ox+m*c,oy+i*c,'#9aa5b8',.5)}
 s+=ln(ox-m*c-8,oy,ox+m*c+8,oy,PK,1.5)+ln(ox,oy-m*c-8,ox,oy+m*c+8,PK,1.5)+tx(ox+m*c+14,oy+12,'x','middle','currentColor',13)+tx(ox+10,oy-m*c-14,'y','middle','currentColor',13);
 for(let i=-m+1;i<m;i++){if(!i)continue;s+=tx(ox+i*c,oy+10,i,'middle','currentColor',9)+tx(ox-9,oy-i*c,i,'middle','currentColor',9)}s+=tx(ox-8,oy+9,'O','middle','currentColor',10);
 const X=v=>ox+v*c,Y=v=>oy-v*c;
 if(o.poly)s+=`<path d="M${o.poly.map(i=>X(pts[i].x)+' '+Y(pts[i].y)).join('L')}Z" fill="${BL}22" stroke="${BL}" stroke-width="1.5"/>`;
 pts.forEach(p=>{if(o.px&&p.y!=0)s+=ln(X(p.x),Y(p.y),X(p.x),oy,GN,1.1,'stroke-dasharray="3 3"');if(o.py&&p.x!=0)s+=ln(X(p.x),Y(p.y),ox,Y(p.y),GN,1.1,'stroke-dasharray="3 3"')});
 pts.forEach(p=>{s+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.4" fill="${OR}"/>`+tx(X(p.x)+(p.dx??9),Y(p.y)+(p.dy??-9),p.n,'middle','currentColor',13)});
 return svg(W,Hh,s)}
// --- statistics figures ---
function fBar(labels,vals,o={}){const W=300,H=190,l=44,b=34,t=16,w=W-l-12,h=H-b-t,ymax=o.ymax||Math.ceil(Math.max(...vals)/(o.step||1))*(o.step||1),st=o.step||Math.max(1,Math.round(ymax/5));let s=`<text x="12" y="${t-4}" font-size="11">${o.yt||'Frequency'}</text>`;
 for(let v=0;v<=ymax;v+=st){const y=t+h-v/ymax*h;s+=ln(l,y,l+w,y,'#9aa5b8',.5)+tx(l-6,y,v,'end','currentColor',10)}
 s+=ln(l,t,l,t+h,'currentColor',1.2)+ln(l,t+h,l+w,t+h,'currentColor',1.2);
 const bw=w/vals.length,g=o.hist?0:bw*.25;vals.forEach((v,i)=>{const x=l+i*bw+g/2,hh=v/ymax*h;s+=`<rect x="${f1(x)}" y="${f1(t+h-hh)}" width="${f1(bw-g)}" height="${f1(hh)}" fill="#4dabf7" stroke="#1971c2" stroke-width="1"/>`+tx(l+(i+(o.hist?0:.5))*bw,t+h+12,labels[i],'middle','currentColor',10)});
 if(o.hist&&labels.length>vals.length)s+=tx(l+w,t+h+12,labels[vals.length],'middle','currentColor',10);if(o.xt)s+=tx(W-10,t+h+26,o.xt,'end','currentColor',11);return svg(W,H,s)}
function fDot(vals){const W=300,H=130,l=24,mn=Math.min(...vals),mx=Math.max(...vals),span=mx-mn||1,w=W-2*l,c={};let s=ln(l-8,100,W-l+8,100,'currentColor',1.2);
 for(let v=mn;v<=mx;v++){const x=l+(v-mn)/span*w;s+=ln(x,100,x,105,'currentColor',1)+tx(x,116,v,'middle','currentColor',11)}
 vals.forEach(v=>{c[v]=(c[v]||0)+1;s+=`<circle cx="${f1(l+(v-mn)/span*w)}" cy="${100-c[v]*11+3}" r="4.6" fill="${BL}"/>`});return svg(W,H,s)}
function tStem(vals,key){vals=[...vals].sort((a,b)=>a-b);const g={};vals.forEach(v=>{const s=Math.floor(v/10);(g[s]=g[s]||[]).push(v%10)});
 const k=key||`${Math.floor(vals[0]/10)} | ${vals[0]%10} means ${vals[0]}`;
 return`<table class="st"><tr><th>Stems</th><th>Leaves</th></tr>${Object.keys(g).map(s=>`<tr><td>${s}</td><td>${g[s].join(' ')}</td></tr>`).join('')}<tr><td colspan="2" class="key"><b>Key</b> ${k}</td></tr></table>`}
function fPie(parts,rad=70){const cx=110,cy=90;let a=90,s='';const tot=sum(parts.map(p=>p.v));
 parts.forEach((p,i)=>{const z=p.v/tot*360,[x1,y1]=pol(cx,cy,rad,a),[x2,y2]=pol(cx,cy,rad,a-z);
  s+=`<path d="M${cx} ${cy}L${f1(x1)} ${f1(y1)}A${rad} ${rad} 0 ${z>180?1:0} 1 ${f1(x2)} ${f1(y2)}Z" fill="${COL[i%7]}" stroke="#fff" stroke-width="1.5"/>`;
  const[mx,my]=pol(cx,cy,rad*.62,a-z/2);s+=tx(mx,my,p.l,'middle','#111',z<35?10:12);a-=z});
 return svg(220,180,s)}
function fVenn(x,y,z,out,names=['A','B'],ext=''){let s=`<rect x="6" y="6" width="248" height="138" fill="none" stroke="currentColor" stroke-width="1.2"/>`+tx(18,20,'U');
 s+=`<circle cx="105" cy="75" r="52" fill="#4dabf733" stroke="${BL}" stroke-width="1.5"/><circle cx="155" cy="75" r="52" fill="#ff878733" stroke="${PK}" stroke-width="1.5"/>`;
 s+=tx(78,75,x)+tx(130,75,y)+tx(182,75,z)+tx(60,30,names[0],'middle',BL,14)+tx(200,30,names[1],'middle',PK,14);if(out!=null)s+=tx(232,128,out);return svg(260,150,s)}
function fNL(mn,mx,pts,w=300){const l=18,sp=(w-2*l)/(mx-mn);let s=ln(l-8,50,w-l+8,50,'currentColor',1.3)+arrowAt(w-l+8,50,0,'currentColor')+arrowAt(l-8,50,180,'currentColor');
 for(let v=mn;v<=mx;v++){const x=l+(v-mn)*sp;s+=ln(x,45,x,55,'currentColor',1)+tx(x,68,v,'middle','currentColor',11)}
 pts.forEach(q=>{const x=l+(q.v-mn)*sp;s+=`<circle cx="${f1(x)}" cy="50" r="4" fill="${OR}"/>`+tx(x,32,q.n,'middle','currentColor',14)});return svg(w,80,s)}
// proportional / non-proportional graphs (4 small axes) -- kind 0 passes through origin
function gProp(kind,k){const W=130,H=105,l=22,b=18,t=8,w=W-l-8,h=H-b-t;let s=ln(l,t,l,t+h,'currentColor',1.1)+ln(l,t+h,l+w,t+h,'currentColor',1.1);
 for(let i=1;i<5;i++){s+=ln(l+i*w/5,t,l+i*w/5,t+h,'#9aa5b8',.4)+ln(l,t+h-i*h/5,l+w,t+h-i*h/5,'#9aa5b8',.4)}
 const pt=(u,v)=>`${f1(l+u*w)},${f1(t+h-v*h)}`;
 if(kind==0)s+=`<polyline points="${pt(0,0)} ${pt(1,k)}" fill="none" stroke="${PK}" stroke-width="2"/>`;
 else if(kind==1){let q='';for(let i=0;i<=20;i++){const u=i/20;q+=pt(u,Math.sqrt(u))+' '}s+=`<polyline points="${q}" fill="none" stroke="${PK}" stroke-width="2"/>`}
 else if(kind==2)s+=`<polyline points="${pt(0,.9)} ${pt(1,.2)}" fill="none" stroke="${PK}" stroke-width="2"/>`;
 else s+=`<polyline points="${pt(0,.3)} ${pt(1,.3+k*.6)}" fill="none" stroke="${PK}" stroke-width="2"/>`;
 return svg(W,H,s)}
function fRect(top,side,o={}){const w=170,h=80;let s=`<rect x="40" y="25" width="${w}" height="${h}" fill="none" stroke="${PK}" stroke-width="1.7"/>`+tx(40+w/2,13,top)+tx(40+w+8,25+h/2,side,'start');
 if(o.names)s+=letter(30,118,'D')+letter(30,18,'A')+letter(40+w+14,18,'B')+letter(40+w+14,118,'C');return svg(40+w+80,128,s)}
const rt=(a,b)=>`${a} : ${b}`,rd=(a,b)=>{const g=gcd(a,b)||1;return rt(a/g,b/g)};
const eqf=(a,b,c,d)=>`${fr(a,b)} = ${fr(c,d)}`;
function fRoom(w,h){return svg(250,150,`<rect x="40" y="30" width="150" height="95" fill="none" stroke="${PK}" stroke-width="1.7"/><rect x="40" y="55" width="20" height="40" fill="none" stroke="${PK}" stroke-width="1.2"/>`
 +ln(40,18,190,18,'currentColor',1)+ln(40,13,40,23,'currentColor',1)+ln(190,13,190,23,'currentColor',1)+tx(115,10,w)
 +ln(205,30,205,125,'currentColor',1)+ln(200,30,210,30,'currentColor',1)+ln(200,125,210,125,'currentColor',1)+tx(215,78,h,'start'))}
function fScaleBar(t,L,n=4){let s=ln(30,40,270,40,'currentColor',1.6)+`<rect x="30" y="34" width="${240/n}" height="6" fill="currentColor"/>`;
 for(let i=0;i<=n;i++){const x=30+i*240/n;s+=ln(x,34,x,46,'currentColor',1.3)+tx(x,58,t/n*i,'middle','currentColor',12)}
 s+=tx(285,58,'km','start');s+=ln(30,18,270,18,GN,1.3)+ln(30,13,30,23,GN,1.3)+ln(270,13,270,23,GN,1.3)+tx(150,8,L+' cm','middle',GN);return svg(310,72,s)}
const prFig=(q,hint)=>q;
const T=[
// ===================== UNIT 1 =====================
['Unit 1 · Numbers and operations','Proportion',[
 ()=>{const a=R(2,9),b=R(2,9),k=R(2,5);if(a==b)return;const t=eqf(a,b,a*k,b*k),w=[[a*k+1,b*k],[a*k,b*k+1],[b*k,a*k+1]].map(x=>eqf(a,b,...x));return mc('Which of the following represents a proportion ?',t,w)},
 ()=>{const[a,b]=P(CP),k=R(2,9),up=R(0,1);return up?mc(`Which of the following ratios is equal to ${fr(a*k,b*k)} ?`,fr(a,b),[fr(b,a),fr(a+1,b),fr(a,b+1)]):mc(`Which of the following ratios is equal to ${fr(a,b)} ?`,fr(a*k,b*k),[fr(a*k+1,b*k),fr(b*k,a*k),fr(a*k,b*k+k)])},
 ()=>{const ks=sh([0,1,2,3]),o=ks.map(x=>gProp(x,R(5,9)/10));return mc('Which of the following graphs represents a proportion ?',o[ks.indexOf(0)],o.filter((_,i)=>ks[i]!=0))},
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);if(new Set([a,b,c]).size<3)return;const T3=P([[`Magdy can run ${a*10} meters in ${b*5} seconds.`,'time (x) in seconds',`${c*10} meters`],[`A car travels ${a*10} km in ${b} hours.`,'time (x) in hours',`${c*10} km`],[`A machine produces ${a*10} items in ${b} minutes.`,'time (x) in minutes',`${c*10} items`]]);
  const A=a*10,B=b*(T3[0].includes('Magdy')?5:1),C=c*10;return mc(`${T3[0]} If it keeps the same rate, which proportion can you use to find the ${T3[1]} needed for ${T3[2]} ?`,eqf(A,B,C,'x'),[eqf(A,B,'x',C),eqf(B,A,C,'x'),eqf(A,C,'x',B)])},
 ()=>{const a=R(2,9),b=R(2,9),k=R(2,6);return mc(`If ${fr(a,b)} = ${fr('x',b*k)} , then x =`,a*k,[a+k,b*k,a*b])},
 ()=>{const c=R(2,7),k=R(2,6),d=R(2,9);return mc(`If ${fr(c*k,'x')} = ${fr(c,d)} , then x =`,k*d,[c*d,k+d,c*k])},
 ()=>{const c=R(2,6),k=R(2,6),b=R(2,9),a=c*k;return mc(`If x : ${a} = ${b} : ${c} , then what is the value of x ?`,b*k,[a+b,a*b,b+k])},
 ()=>{const b=R(2,6),k=R(2,6),c=R(2,9);return mc(`If ${b*k} , x , ${b} , ${c} are proportional quantities , then x =`,k*c,[b*k*c,k+c,b*c])},
 ()=>{const[a,b]=P(CP),kk=R(2,5),c=R(1,5);return mc(`If ${fr(a,b)} = ${fr('k',b*kk)} , then the value of k + ${c} equals`,a*kk+c,[a*kk,a*kk+c+b,b*kk+c])},
 ()=>{const a=R(2,9),b=R(2,9),m=P([2,3,4,6]);if(a*b%m||a==b)return;return mc(`If ${fr(a,'y')} = ${fr('x',b)} , then ${fr(1,m)} xy = ......`,a*b/m,[a*b,a+b,a*b/m+m])},
 ()=>{const a=R(2,6),d=R(2,5),c=R(1,9);if(a*d<=c)return;return mc(`If ${fr(a,'x + '+c)} = ${fr(1,d)} , then x = ......`,a*d-c,[a*d,a*d+c,a+d])},
 ()=>{const u=P([12,15,18,20,25,30,40,42]),m=R(2,6),n=R(m+1,12),it=P(['cans of tuna','pens','notebooks','packs of juice']);return mc(`Ahmed needs to buy ${n} ${it}. If ${m} ${it} cost ${K(m*u)} LE , then how much will he spend to buy ${n} ${it} ?`,`${K(n*u)} LE`,[`${K(m*u)} LE`,`${K(u*(n+m))} LE`,`${K(n*u+u)} LE`])},
 ()=>{const c=P([40,45,50,55,60,75,80,115]),n=R(3,9);return mc(`If two pieces of cheese contain ${2*c} calories , how many calories are in ${n} pieces of the same type ?`,`${n*c}`,[`${n*c+c}`,`${2*c+n}`,`${(n-1)*c}`])},
 ()=>{const v=P([40,50,60,64,80,90]),T0=P([2,2.5,3,4]),T2=P([0.5,1,1.5,2,4]);return mc(`Walid travels ${N(v*T0)} km in ${T0} hours. How much time is needed to travel ${N(v*T2)} km if he maintains the same speed ?`,`${T2} hour${T2>1?'s':''}`,[`${N(T2*2)} hours`,`${N(T2+T0)} hours`,`${N(T0/T2)} hours`])},
 ()=>{const[m,n]=[R(2,4),R(5,9)],k=R(2,4),x=P(['X','Y']),y=x=='X'?'Y':'X';return mc(`Team ${x} loses against team ${y} in basketball in a ratio of ${m} : ${n}. Which of the following could be the score of the game ?`,`${m*k} goals for team ${x} and ${n*k} goals for team ${y}`,[`${n*k} goals for team ${x} and ${m*k} goals for team ${y}`,`${m*k+1} goals for team ${x} and ${n*k} goals for team ${y}`,`${m*k} goals for team ${x} and ${n*k+k} goals for team ${y}`])},
 ()=>{const a=R(2,9),b=R(2,9),k=R(2,5);if(a==b)return;const ps=[[a,b,a*k,b*k],[a*2,b*2,a*3,b*3],[a,b*3,a*2,b*6]].map(x=>x.map(String)),f=[a,b,a*k+1,b*k];const mk=x=>`${fr(x[0],x[1])} , ${fr(x[2],x[3])}`;return mc('Which of the following pairs of ratios does not represent a proportion ?',mk(f),ps.map(mk))},
 ()=>{const[p1,q1]=P([[15,20],[12,18],[20,30],[25,40],[10,25],[30,45]]);return mc(`If ${p1} % of x equals ${q1} % of y , then which of the following is equal to x : y ?`,rd(q1,p1),[rd(p1,q1),rd(q1+p1,p1),rd(q1,q1+p1)])},
 ()=>{const a=R(2,9)*10,b=R(2,9);return mc(`The ratio between ${a} cm and ${b} m in the simplest form is`,rd(a,b*100),[rd(b*100,a),rd(a,b),rd(a*10,b)])},
 ()=>{const a=R(2,6),k=R(2,6),m=R(2,6),c=a*m;return mc(`The fourth proportional of the numbers ${a} , ${a*k} , ${c} is`,k*c,[a*k*c,k+c,k*m])},
 ()=>{const m=R(2,9),k=R(1,4);return mc(`The middle proportional between ${k} and ${k*m*m} is`,k*m,[k*m*m,k+m,k*m+k])},
 bank([[`If ${fr('a','b')} = ${fr('c','d')} , then`,'ad = bc',['ab = cd','ac = bd','a + d = b + c']],[`In the proportion ${fr(2,3)} = ${fr(8,12)} , the product of the means equals`,'24',['16','36','12']],['In the proportion a : b = c : d , the extremes are','a and d',['b and c','a and b','c and d']]])]],
['Unit 1 · Numbers and operations','Scale Drawings',[
 ()=>{const up=R(0,1),a=sh([7,20,50,70,500,800]).slice(0,3),ks=sh([100,500,1000,7000,5000]).slice(0,3);return up?mc('Which of the following scale drawings represents a minimization ?',rt(1,ks[0]),a.map(x=>rt(x,1))):mc('Which of the following scale drawings represents a magnification ?',rt(a[0],1),ks.map(x=>rt(1,x)))},
 ()=>{const d=R(2,9),s=P([50,100,200,300,500]),u=R(0,1);return mc(`If the length in the drawing is ${d} cm and the real length is ${u?N(d*s)+' cm':N(d*s/100)+' m'} , then what is the scale ?`,rt(1,s),[rt(1,s*10),rt(1,s/10),rt(s,1)])},
 ()=>{const r0=P([0.2,0.3,0.4,0.5,0.6,0.8,1.5,2]),k=P([15,20,25,30,40,50,60,100,150]);return mc(`If the length of an insect is ${r0} mm and its length after magnification is ${N(r0*k/10)} cm , then what is the magnification ratio ?`,rt(k,1),[rt(1,k),rt(k*10,1),rt(k/10,1)])},
 ()=>{const d=P([1,1.5,2,2.5,3,4,4.5,5,7.5]),s=P([200,500,1000,2000,5000]),u=s>=1000;return mc(`If the scale drawing is 1 : ${K(s)} and the length in the drawing is ${d} cm , then what is the real length in ${u?'meters':'meters'} ?`,`${N(d*s/100)} meters`,[`${N(d*s/10)} meters`,`${N(d*s/1000)} meters`,`${N(d*s)} meters`])},
 ()=>{const d=P([0.09,0.5,1,2,2.5,3,4,5,6]),s=P([100,200,500,1000,10000]);return mc(`If the real length is ${N(d*s/100)} meters and the scale drawing is 1 : ${K(s)} , then the length in the drawing in centimeters is`,`${N(d)} cm`,[`${N(d*10)} cm`,`${N(d/10)} cm`,`${N(d*100)} cm`])},
 ()=>{const s=P([100000,200000,500000,1000000,1100000]),d=R(2,20),k=d*s/100000;return mc(`The length of a road drawn on a map with scale 1 : ${K(s)} is ${d} cm. What is its real length in kilometers ?`,`${N(k)} km`,[`${N(k*10)} km`,`${N(k/10)} km`,`${N(k+d)} km`])},
 ()=>{const k=P([2,4,5,8,10,20]),m=R(2,9);return mc(`If each 1 cm on a map represents ${k} km in reality and the real distance between two villages is ${k*m} km , then the distance between them on the map is ............ cm.`,m,[m*2,m+k,k])},
 ()=>{const s=P([50,100,200,500,1000]),d=P([2.5,3.8,5.2,7.6,9.4,4.5]);return mc(`A model of an airplane is made to a scale drawing of 1 : ${K(s)}. The length of the airplane in this model is ${d} cm. What is the real length of the airplane ?`,`${N(d*s/100)} m`,[`${N(d*s/10)} m`,`${N(d*s/1000)} m`,`${N(d*s)} cm`])},
 ()=>{const h=P([3,4,6,8,10,12]),s=P([20,25,40,50,60,100,200]),v=h*100/s;if(v>60)return;return mc(`Toys: If the height of a Tyrannosaurus Rex from head to foot is ${h} meters , and you want to make a model of this dinosaur with a scale drawing of 1 : ${s} , what is the height of the dinosaur in this model ?`,`${N(v)} cm`,[`${N(v*10)} cm`,`${N(v/10)} cm`,`${N(h/s)} cm`])},
 ()=>{const w=P([2,2.5,3,4,5]),h=P([1.5,2,2.5,3,3.5]),k=P([1.2,2,2.5,3,4]);if(w==h)return;return mc(`The opposite figure represents a room model , where every 1 cm in the model represents ${k} m in reality. What is the room's real area ?`,`${N(w*k*h*k)} m²`,[`${N(w*h*k)} m²`,`${N(2*(w+h)*k)} m²`,`${N(w*h)} m²`],fRoom(w+' cm',h+' cm'))},
 ()=>{const[t,L]=P([[120,4],[100,5],[60,3],[80,4],[150,5]]),c=t/L,m=R(2,7);return mc(`The opposite figure shows the scale line of a map. If the distance between two cities on the map is ${m} cm , then what is the real distance between them ?`,`${m*c} km`,[`${m*c*10} km`,`${m*c/2} km`,`${m*t} km`],fScaleBar(t,L))},
 ()=>{const[a,b]=P([[40000,100000],[20000,50000],[50000,100000],[25000,50000]]),d=R(2,6)*5;return mc(`There are two maps of Upper Egypt ; the first is drawn to a scale of 1 : ${K(a)} and the second to a scale of 1 : ${K(b)}. If the distance between two cities on the first map is ${d} cm , what is the distance between the same two cities on the second map ?`,`${N(d*a/b)} cm`,[`${N(d*b/a)} cm`,`${N(d+a/b)} cm`,`${N(d*a/b*10)} cm`])},
 ()=>{const s=P([50,100,200]),l=R(2,10)*2,w=R(2,10)*2;return mc(`A rectangular room ${l} m by ${w} m is drawn at scale 1 : ${s}. The perimeter of the drawing (in cm) is`,`${N(2*(l+w)*100/s)} cm`,[`${N((l+w)*100/s)} cm`,`${N(l*w*100/s)} cm`,`${N(2*(l+w)*10/s)} cm`])}]],
['Unit 1 · Numbers and operations','Proportional Division',[
 ()=>{const[a,b]=P([[7,2],[5,4],[3,2],[5,3],[7,5],[4,1]]),k=R(2,6),n=(a+b)*k,t=P(['feddans','acres']);return mc(`A piece of land with an area of ${n} ${t} was divided between two persons in the ratio of ${a} : ${b}. Which of the following represents the larger share ?`,`${a*k} ${t}`,[`${b*k} ${t}`,`${n/2} ${t}`,`${(a+b)} ${t}`])},
 ()=>{const[a,b]=P(CP),k=R(2,9)*1000;return mc(`Two friends invested in a business in the ratio of ${a} : ${b}. If the smaller share of the profit is ${K(a*k)} LE , then what is the total profit ?`,`${K((a+b)*k)} LE`,[`${K(b*k)} LE`,`${K(a*b*k)} LE`,`${K((a+b)*k+k)} LE`])},
 ()=>{const[a,b]=P([[8,6],[8,4],[9,6],[10,4],[6,4],[10,5]]),k=P([100,200,300,400]),t=a*k/2;return mc(`Ahmed and Hala started a business project. Ahmed invested ${K(a*1000)} LE and Hala invested ${K(b*1000)} LE. If Ahmed's share of the profit is ${K(a/2*k)} LE , how much did Hala earn ?`,`${K(b/2*k)} LE`,[`${K(a/2*k+b*10)} LE`,`${K(a*k)} LE`,`${K(b*k)} LE`])},
 ()=>{const[a,b]=P([[2,5],[3,4],[2,7],[3,5],[4,9]]),k=R(2,9);return mc(`If a : b = ${a} : ${b} and a = ${a*k} , then b =`,b*k,[a*k+b,a+b*k,b])},
 ()=>{const[a,b]=P([[3,7],[2,5],[3,8],[1,4],[2,9]]),k=R(2,8);return mc(`If a : b = ${a} : ${b} and a + b = ${(a+b)*k} , then what is the value of b − a ?`,(b-a)*k,[(a+b)*k,b*k,a*k])},
 ()=>{const a=R(1,4),b=R(2,5),c=R(3,7);if(new Set([a,b,c]).size<3||c<=b)return;const k=R(2,9);return mc(`If a : b : c = ${a} : ${b} : ${c} and c − b = ${(c-b)*k} , then what is the value of a ?`,a*k,[b*k,c*k,(a+b+c)*k])},
 ()=>{const[a,b]=P([[4,7],[3,5],[2,9],[5,6],[3,8]]),k=R(5,30),n=(a+b)*k;return mc(`The sum of two numbers is ${n} and the ratio between them is ${a} : ${b}. Then the greater number is ......`,Math.max(a,b)*k,[Math.min(a,b)*k,n/2,(a+b)*k-k])},
 ()=>{const[a,b,c]=P([[3,4,5],[2,3,4],[3,5,7],[4,5,6],[5,6,7]]),k=R(2,6);return mc(`The ratio between the lengths of the sides of a triangle is ${a} : ${b} : ${c}. If its perimeter is ${(a+b+c)*k} cm , then what is the length of its longest side ?`,`${c*k} cm`,[`${a*k} cm`,`${b*k} cm`,`${(a+b+c)*k/2} cm`])},
 ()=>{const[a,b]=P([[2,3],[3,5],[3,4],[2,5],[4,7]]),k=R(2,9)*1000;return mc(`If the ratio between Ahmed's and Mustafa's shares of the profit in a business is ${a} : ${b} and Ahmed's share is ${K(a*k)} LE , then what is Mustafa's share ?`,`${K(b*k)} LE`,[`${K(a*k+b*100)} LE`,`${K((a+b)*k)} LE`,`${K(a*b*k)} LE`])},
 ()=>{const[a,b]=P([[4,3],[5,4],[3,2],[7,5],[5,3]]),k=R(2,9)*1000;return mc(`A man distributed an amount of money between his two sons in the ratio of ${a} : ${b}. If the difference between the elder brother's share and the younger brother's share is ${K(k)} LE , then what is the elder brother's share ?`,`${K(a*k/(a-b))} LE`,[`${K(b*k/(a-b))} LE`,`${K((a+b)*k)} LE`,`${K(k)} LE`])},
 ()=>{const[a,b]=P(CP),k=R(2,9),n=(a+b)*k;return mc(`Divide ${n} in the ratio of ${a} : ${b}. The two parts are`,`${a*k} and ${b*k}`,[`${b*k} and ${a*k+b}`,`${n/2} and ${n/2}`,`${a*k+1} and ${b*k-1}`])},
 ()=>{const[a,b,c]=P([[1,2,3],[2,3,4],[1,1,2],[3,4,5],[2,3,5]]),k=R(2,6),A=a*k*P([10,10,20]);const n=a+b+c,u=(180/n);if(u!=Math.floor(u))return;return mc(`The measures of the angles of the triangle in the opposite figure are in the ratio ${a} : ${b} : ${c}. The measure of the largest angle is`,`${c*u}°`,[`${a*u}°`,`${b*u}°`,`${(a+b+c)*u/2}°`],fTri(a*u,b*u,[`${a}x°`,`${b}x°`,`${c}x°`]))},
 ()=>{const[a,b]=P([[4,3],[5,3],[3,2],[5,2],[4,1],[7,3]]),x=R(2,9),per=2*(a+b)*x;return mc(`The opposite rectangle has length ${a}x cm and width ${b}x cm. If its perimeter is ${per} cm , then x =`,x,[x+1,per/(a+b),a*b],fRect(`${a}x cm`,`${b}x cm`))},
 ()=>{const[a,b]=P(CP),k=R(2,9);return mc(`The ages of Ali and Omar are in the ratio ${a} : ${b}. If the sum of their ages is ${(a+b)*k} years , then Omar's age is`,`${b*k} years`,[`${a*k} years`,`${(a+b)*k/2} years`,`${b+k} years`])},
 ()=>{const a=R(1,4),b=R(2,5),c=R(3,6),k=R(2,8);return mc(`Three partners invested in a project in the ratio ${a} : ${b} : ${c}. If the total profit is ${K((a+b+c)*k*100)} LE , then what is the share of the second partner ?`,`${K(b*k*100)} LE`,[`${K(a*k*100)} LE`,`${K(c*k*100)} LE`,`${K(b*(a+b+c)*100)} LE`])},
 ()=>{const[a,b]=P([[2,3],[3,4],[3,5],[4,5],[2,5]]),k=R(2,9),g=a*k;return mc(`In a class the ratio of boys to girls is ${a} : ${b}. If the number of boys is ${g} , then the total number of students is`,(a+b)*k,[b*k,g+b,(a+b)*k+k])}]],
['Unit 1 · Numbers and operations','Applications of Percentages',[
 ()=>{const p1=P([1000,1200,1500,2000,2400]),q=P([5,10,15,20,25,30,40]);return mc(`If an item's price was reduced from ${K(p1)} LE to ${K(p1*(100-q)/100)} LE , what is the deduction rate ?`,`${q} %`,[`${q+5} %`,`${q*2} %`,`${Math.max(1,q-3)} %`])},
 ()=>{const p1=P([200,240,300,400,500]),q=P([10,20,25,30,50,60]);return mc(`If the price of a car increases from ${K(p1*1000)} LE to ${K(p1*1000*(100+q)/100)} LE , what is the rate of increase ?`,`${q} %`,[`${q+5} %`,`${q*2} %`,`${q/2} %`])},
 ()=>{const n=R(4,20)*20,q=P([5,10,15,20,25,30,35,40]);return mc(`A box contains ${n} colored balls , ${q} % of which are yellow. How many yellow balls are there ?`,`${N(n*q/100)} balls`,[`${N(n-n*q/100)} balls`,`${N(n/q)} balls`,`${N(n+q)} balls`])},
 ()=>{const B=P([200,240,360,400,440,450,480])*1000,q=P([2.5,2.5,5,10]);const z=B*q/100;if(z%1)return;return mc(`Mohamed's balance is ${K(B)} LE. If the rate of Zakat on his wealth is ${q} % , what is the remaining amount after paying Zakat ?`,`${K(B-z)} LE`,[`${K(B+z)} LE`,`${K(z)} LE`,`${K(B-z*2)} LE`])},
 ()=>{const n=P([80,120,160,200,240,300]),q=P([25,40,50,60,75]);return mc(`A hall can accommodate ${n} people. If ${q} % of its seats are filled , how many people are in the hall ?`,`${n*q/100} people`,[`${n-n*q/100} people`,`${n*q/10} people`,`${n/2} people`])},
 ()=>{const P0=P([3000,4500,6500,8000,9000]),d=P([10,20,25,30]);return mc(`If the price of a mobile phone is ${K(P0)} LE and a ${d} % discount is applied , what is the new selling price ?`,`${K(P0*(100-d)/100)} LE`,[`${K(P0*d/100)} LE`,`${K(P0*(100+d)/100)} LE`,`${K(P0-d)} LE`])},
 ()=>{const m=P([40,50,60,80,100,120,150]),t=P([5,10,12,14,15]);return mc(`Ahmed has a meal in a restaurant , the price of the meal is ${m} LE with an additional ${t} % tax rate. What is the amount Ahmed pays ?`,`${N(m*(100+t)/100)} LE`,[`${N(m*t/100)} LE`,`${N(m*(100-t)/100)} LE`,`${N(m+t)} LE`])},
 ()=>{const o=P([10000,12000,15000,18000,20000,25000]),d=P([10,20,25,50]);return mc(`Hossam bought a computer for ${K(o*(100-d)/100)} LE after receiving a ${d} % discount rate. What was the price of the computer before the discount ?`,`${K(o)} LE`,[`${K(o*(100-d)/100+d)} LE`,`${K(o*(100-d)/100*(100+d)/100)} LE`,`${K(o+o*d/100)} LE`])},
 ()=>{const o=P([400,500,600,800])*1000,q=P([10,20,25,50]);return mc(`Due to the increase of prices , the price of an apartment is increased to ${K(o*(100+q)/100)} LE , that is after increasing ${q} %. What was the price of the apartment before the increase ?`,`${K(o)} LE`,[`${K(o*(100-q)/100)} LE`,`${K(o+q*1000)} LE`,`${K(o*(100+q)/100-q*1000)} LE`])},
 ()=>{const l=P([10,15,20,25,30]),q=P([10,20,25,40,50]);return mc(`Mahmoud used ${l} liters of water in washing dishes. If he wants to reduce the amount by the rate of ${q} % , how many liters will he use ?`,`${N(l*(100-q)/100)} liters`,[`${N(l*q/100)} liters`,`${N(l*(100+q)/100)} liters`,`${N(l-q)} liters`])},
 ()=>{const q=P([5,10,12,15,16,20,25,30,40,60,75]),n=R(2,25)*P([4,5,10]);return mc(`${q} % of ${n} = ......`,N(q*n/100),[N(q+n),N(n/q),N(q*n/10)])},
 ()=>{const d=P([2,4,5,10,20,25,50]),n=R(1,d-1);return mc(`The fraction ${fr(n,d)} as a percentage equals`,`${N(n*100/d)} %`,[`${n} %`,`${N(n*10/d)} %`,`${N(d*100/n)} %`])},
 ()=>{const x=P([0.03,0.17,0.35,0.6,1.7,0.099]);return mc(`The decimal ${x} as a percentage equals`,`${N(x*100)} %`,[`${N(x*10)} %`,`${N(x)} %`,`${N(x*1000)} %`])},
 ()=>{const c=R(2,20)*50,q=P([10,20,30,40,50]);return mc(`An item was bought for ${K(c)} LE and sold at a profit of ${q} %. The selling price is`,`${K(c*(100+q)/100)} LE`,[`${K(c*q/100)} LE`,`${K(c*(100-q)/100)} LE`,`${K(c+q)} LE`])},
 ()=>{const a=R(2,10)*20,q=P([5,10,20,25,50]);return mc(`A number increased from ${a} to ${N(a*(100+q)/100)}. The percentage increase is`,`${q} %`,[`${q+10} %`,`${q*2} %`,`${N(q/2)} %`])},
 ()=>{const t=P([20,25,40,50]),s=R(1,t-1);return mc(`A student got ${s} out of ${t} in an exam. His percentage mark is`,`${N(s*100/t)} %`,[`${s} %`,`${N(t*100/s)} %`,`${N(s*10/t)} %`])},
 ()=>{const q1=P([15,20,25]),q2=P([30,40,55]);return mc(`1 − [ ${q1} % + ${q2} % ] =`,`${100-q1-q2} %`,[`${q1+q2} %`,`${100-q1} %`,`${100-q2} %`])}]],
['Unit 1 · Numbers and operations','Sets and Their Operations',[
 ()=>{const A=sub(R(3,6)),B=sub(R(3,6)),I=A.filter(x=>B.includes(x)),U=[...new Set([...A,...B])].sort((x,y)=>x-y),c=[['A ∪ B',U],['A ∩ B',I],['A - B',A.filter(x=>!B.includes(x))],['B - A',B.filter(x=>!A.includes(x))]],k=R(0,3),ss=c.map(x=>S(x[1]));if(new Set(ss).size<4)return;return mc(`If A = ${S(A)} and B = ${S(B)} , then ${c[k][0]} = ......`,ss[k],ss.filter((_,i)=>i!=k))},
 ()=>{const a=sh(Array.from({length:12},(_,i)=>i+1)),oa=a.slice(0,R(2,3)),bo=a.slice(3,3+R(1,2)),ob=a.slice(5,5+R(2,3)),out=a.slice(8,8+R(1,3)),A=[...oa,...bo].sort((x,y)=>x-y),B=[...bo,...ob].sort((x,y)=>x-y),U=[...A,...ob,...out].sort((x,y)=>x-y),
   o=[['A ∩ B',bo],['A ∪ B',[...A,...ob]],['A - B',oa],['B - A',ob],["A′",[...ob,...out]],["(A ∪ B)′",out]].map(([n,s])=>[n,S([...s].sort((x,y)=>x-y))]),k=R(0,5);
   const ex=(s)=>{const m=s.split(',').length;return s};return mc(`In the opposite Venn diagram , U = ${S(U)} , A = ${S(A)} and B = ${S(B)}. Then ${o[k][0]} = ......`,o[k][1],o.filter((_,i)=>i!=k).map(x=>x[1]),fVenn(oa.sort((x,y)=>x-y).join(','),bo.sort((x,y)=>x-y).join(','),ob.sort((x,y)=>x-y).join(','),out.sort((x,y)=>x-y).join(',')))},
 ()=>{const x=R(2,9),y=R(1,6),z=R(2,9),w=R(2,9),k=R(0,5),o=[['n(A ∪ B)',x+y+z],['n(A)',x+y],['n(B)',y+z],['n(A ∩ B)',y],['n(A - B)',x],['n(U)',x+y+z+w]],[nm,v]=o[k];return mc(`In the opposite Venn diagram , ${nm} = ......`,v,[v+R(1,3),v+4,Math.max(0,v-R(1,2))].map(String),fVenn(x,y,z,w))},
 ()=>{const A=sub(R(3,8));return mc(`If A = ${S(A)} , then n(A) = ......`,A.length,[A.length+1,A.length-1,sum(A)])},
 ()=>{const n=R(1,5),q=R(0,1);return mc(q?`The number of proper subsets of a set with ${n} elements is`:`The number of all subsets of a set with ${n} elements is`,2**n-q,[2*n,n*n,2**n-q+1,2**n-q-1])},
 ()=>{const a=R(6,15),b=R(6,15),c=R(2,5);return mc(`If n(A) = ${a} , n(B) = ${b} and n(A ∩ B) = ${c} , then n(A ∪ B) =`,a+b-c,[a+b,a+b+c,a-c])},
 ()=>{const s=sh(Array.from({length:9},(_,i)=>i+3)),c=s[0],A=[c,...s.slice(1,3)],B=[c,...s.slice(3,5)];return mc(`If X ∈ ${S([...A].sort((x,y)=>x-y))} ∩ ${S([...B].sort((x,y)=>x-y))} , then X = ......`,c,s.slice(5,8))},
 ()=>{const k=R(0,1),x=P([1,2,3]),w=sh([5,7,8,9,11]).slice(0,3);return mc(`If { X ${k?'+ 1 ':''}, 3 } ∪ { 1 , 2 } = { 1 , 2 , 3 } , then X may equal ......`,k?x-1+(x==1?1:0):x,w)},
 bank([['ℤ ∪ ℕ = ......','ℤ',['ℕ','ℚ','∅']],['ℕ ∩ ℤ = ......','ℕ',['ℤ','ℚ','∅']],['ℤ ∩ ℚ = ......','ℤ',['ℕ','ℚ','∅']],['ℕ ∪ ℚ = ......','ℚ',['ℕ','ℤ','∅']],['ℤ ∪ ℚ = ......','ℚ',['ℕ','ℤ','∅']],['ℕ ∩ ℚ = ......','ℕ',['ℤ','ℚ','∅']]]),
 ()=>{const A=sh([2,4,5,6,7,8,9,10,12]).slice(0,R(2,4)).sort((x,y)=>x-y);return mc(`If A = ${S(A)} , then what is the number of all subsets of set A ?`,2**A.length,[A.length*2,A.length**2,2**A.length+2])},
 ()=>{const pw=sh([2,4,8,16,32,64,128,256]).slice(0,3),n=P([12,18,20,24,36,40,48,50,72,100]);return mc('The number of subsets of any set cannot be ......',n,pw)},
 ()=>{const u=R(4,9);return mc(`If the number of elements of A ∪ B is ${u} , then the number of elements of A cannot be ......`,u+1,[u,u-1,u-2])},
 ()=>{const c=R(3,7);return mc(`If the number of elements of A ∩ B is ${c} , then the number of elements of A cannot be ......`,c-1,[c,c+1,c+R(3,6)])},
 ()=>{const u=R(5,9),b=R(2,u-2);return mc(`If the number of elements of A ∪ B is ${u} and the number of elements of B is ${b} , then the smallest number of elements of A is ......`,u-b,[u-b+1,u,b])},
 ()=>{const a=R(2,5),b=R(a+2,a+7);return mc(`If A ⊂ B , n(A) = ${a} and n(B) = ${b} , then n(A ∪ B) = ......`,b,[a,a+b,b-a])},
 ()=>{const A=sub(R(3,5)),x=P(A),y=R(13,20);return mc(`Let A = ${S(A)}. Which statement is correct ?`,`${x} ∈ A`,[`${y} ∈ A`,`${x} ∉ A`,`{${y}} ⊂ A`])},
 ()=>{const n=R(8,12),A=sub(R(3,5)).filter(x=>x<=n),U=Array.from({length:n},(_,i)=>i+1),C=U.filter(x=>!A.includes(x));if(A.length<2)return;return mc(`If U = {1 , 2 , ... , ${n}} and A = ${S(A)} , then A′ (the complement of A) = ......`,S(C),[S(A),S(C.slice(1)),S([...C,A[0]].sort((x,y)=>x-y))])}]],
['Unit 1 · Numbers and operations','Operations on Integers',[
 ()=>{const a=NZ(-20,20),b=NZ(-20,20);return mc(`${p(a)} + ${p(b)} = ......`,a+b,[a-b,-(a+b),Math.abs(a)+Math.abs(b)])},
 ()=>{const a=NZ(-20,20),b=NZ(-20,20);return mc(`${p(a)} - ${p(b)} = ......`,a-b,[a+b,b-a,-(a+b)])},
 ()=>{const a=NZ(-12,12),b=NZ(-12,12);return mc(`${p(a)} × ${p(b)} = ......`,a*b,[-a*b,a+b,a-b])},
 ()=>{const b=NZ(-9,9),c=NZ(-9,9);return mc(`${p(b*c)} ÷ ${p(b)} = ......`,c,[-c,b*c,b+c])},
 ()=>{const t=R(2,9),k=R(2,5);return mc('Which of the following equals −'+t+' ?',`(−${t*k}) ÷ ${k}`,[`(−${t*k}) ÷ (−${k})`,`0 ÷ (−${t})`,`${t*k} ÷ ${k}`])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9);return mc(`If a = ${a} , b = ${b} , c = ${c} , then ab − c = ......`,a*b-c,[a*b+c,a+b-c,-(a*b)-c])},
 ()=>{const x=NZ(-9,9),y=NZ(-9,9);return mc(`If X = | ${x} | and y = ${y} , then X y = ......`,Math.abs(x)*y,[x*y,-Math.abs(x)*y,Math.abs(x)+y])},
 ()=>{const a=NZ(-15,15),b=NZ(-15,15);return mc(`| ${a} | + | ${b} | = ......`,Math.abs(a)+Math.abs(b),[a+b,Math.abs(a+b),-(Math.abs(a)+Math.abs(b))])},
 ()=>{const a=R(2,9),b=R(2,9);return mc(`| ${-a} | × | ${b} | = ......`,a*b,[-a*b,a+b,a-b])},
 ()=>{const k=R(2,5);return mc('If n is a negative integer , which of the following is the greatest ?',`−${k} n`,[fr('n',k),`${k} n`,fr(k,'n')])},
 ()=>mc('If a + b = 0 , where a ≠ b , then a × b ...... 0','<',['>','=','≥']),
 ()=>{const a=R(2,9);return mc(`The additive inverse of −| ${-a} | is`,a,[-a,0,a+1])},
 ()=>{const a=NZ(-30,30);return mc(`The additive inverse of ${a} is`,-a,[a,0,a+1])},
 ()=>{const v=sh([...new Set(Array.from({length:4},()=>NZ(-15,15)))]);if(v.length<4)return;const q=R(0,1);return mc(`Which is the ${q?'greatest':'smallest'} number among: ${v.join(' , ')} ?`,q?Math.max(...v):Math.min(...v),v.filter(x=>x!=(q?Math.max(...v):Math.min(...v))))},
 ()=>{const a=NZ(-8,8),b=NZ(-8,8);if(a==b)return;const pts=[{v:a,n:'A'},{v:b,n:'B'}];return mc('In the opposite figure , the distance between A and B equals ......',`${Math.abs(a-b)} units`,[`${Math.abs(a+b)} units`,`${Math.abs(a-b)+1} units`,`${Math.abs(a)} units`],fNL(-9,9,pts))},
 ()=>{const a=NZ(-8,8),k=R(0,1),q=['A','B'][k],pts=[{v:a,n:'A'},{v:NZ(-8,8),n:'B'}];if(pts[0].v==pts[1].v)return;const v=pts[k].v;return mc(`In the opposite figure , the number represented by point ${q} is`,v,[-v,v+1,v-1],fNL(-9,9,pts))},
 ()=>{const a=NZ(-8,8),b=NZ(-8,8);if(a==b)return;return mc('In the opposite figure , which statement is true ?',a>b?'A > B':'A < B',[a>b?'A < B':'A > B','A = B','| A | = | B |'],fNL(-9,9,[{v:a,n:'A'},{v:b,n:'B'}]))},
 ()=>{const t=NZ(-9,-2),u=R(3,12);return mc(`The temperature at 8 a.m. was ${t}°C. By noon it rose by ${u} degrees. The temperature at noon was`,`${t+u}°C`,[`${t-u}°C`,`${u-t}°C`,`${-(t+u)}°C`])},
 ()=>{const d=R(10,40),u=R(5,d-1);return mc(`A diver is at ${-d} meters. He moves up ${u} meters. His new position is`,`${-d+u} meters`,[`${-d-u} meters`,`${d-u} meters`,`${d+u} meters`])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9);return mc(`${a} + ${p(b)} × ${p(c)} = ......`,a+b*c,[(a+b)*c,a-b*c,a+b+c])},
 ()=>{const b=R(2,5),n=R(2,4);return mc(`(−${b})${sup(n)||'¹'} = ......`,(-b)**n,[b**n,b*n,(-b)*n])},
 ()=>{const a=NZ(-12,12),b=NZ(-12,12);return mc(`The distance between the numbers ${a} and ${b} on the number line is`,Math.abs(a-b),[Math.abs(a+b),Math.abs(a)+Math.abs(b)+1,a-b==Math.abs(a-b)?-(a-b):a-b])},
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return mc(`${-a*b} ÷ ${p(-b)} × ${p(-c)} = ......`,-a*c,[a*c,-a*b*c,-a])}]],
['Unit 1 · Numbers and operations','Operations on Rational Numbers',[
()=>{const a=NZ(-9,9),b=P(FR),c=NZ(-9,9),d=P(FR),op=P(['+','-','×','÷']),ng=(n,dd)=>n<0?`( ${fh(n,dd)} )`:fh(n,dd);const r={'+':[a*d+c*b,b*d],'-':[a*d-c*b,b*d],'×':[a*c,b*d],'÷':[a*d,b*c]}[op],w={'+':[[a+c,b+d],[a*d-c*b,b*d],[a*c,b*d],[a*d+c*b,b+d]],'-':[[a-c,b-d||1],[a*d+c*b,b*d],[c*b-a*d,b*d],[a*d-c*b,b+d]],'×':[[a*d,b*c],[a+c,b+d],[a*c,b+d],[a*c+1,b*d]],'÷':[[a*c,b*d],[b*c,a*d||1],[a*d,b+c],[a*d+1,b*c]]}[op];return mc(`${fh(a,b)} ${op} ${ng(c,d)} = ......`,fh(...r),w.map(x=>fh(...x)))},
 ()=>{const a=R(1,4),b=R(2,5),c=R(1,4),d=R(2,5),w1=R(1,3),w2=R(1,3);if(a>=b||c>=d)return;const n1=w1*b+a,n2=w2*d+c;const op=P(['×','÷']);const r=op=='×'?[n1*n2,b*d]:[n1*d,b*n2];return mc(`${mix(w1,a,b)} ${op} ${mix(w2,c,d)} = ......`,fh(...r),(op=='×'?[[n1+n2,b+d],[w1*w2*a*c,b*d],[n1*d,b*n2]]:[[n1*n2,b*d],[w1*w2*a*d,b*c],[n1+n2,b*d]]).map(x=>fh(...x)))},
 ()=>{const a=R(2,9),b=P(FR),k=R(0,2);if(a%b==0)return;const v=[[-a,b],[b,a]],kind=['additive inverse','multiplicative inverse','multiplicative inverse'][k];const val=k==0?[-a,b]:k==1?[b,a]:[b,-a];const txt=k==2?`| ${fh(-a,b)} |`:fh(a,b);const res=k==2?[b,a]:val;return mc(`The ${kind} of ${txt} is ......`,fh(...res),[fh(a,b),fh(-a,b),fh(-b,a),fh(b,-a)].filter(x=>x!=fh(...res)))},
 ()=>{const w=R(1,4),n=R(1,3),d=R(n+1,5),s=R(0,1);const a=w*d+n;return mc(`The multiplicative inverse of ${s?'−':''}${mix(w,n,d)} is`,fh(s?-d:d,a),[fh(s?d:-d,a),fh(a,d),fh(-a,d)])},
()=>{const[a,b]=P([[2,3],[3,4],[2,5],[4,5],[3,5]]),[c,d]=P([[5,7],[3,8],[2,9],[7,10],[1,6]]);return mc(`If ${fr(a,b)} × x = ${fr(c,d)} × ${fr(a,b)} , then x = ......`,fr(c,d),[fr(a,b),fr(d,c),fr(a*c,b*d),fh(a*d,b*c)])},
 ()=>{const[a,b]=P([[2,5],[3,7],[4,9]]),[c,d]=P([[7,9],[5,6],[3,4],[7,8]]);return mc(`If ${fr(a,b)} ÷ x = ${fr(a,b)} × ( − ${fr(c,d)} ) , then x = ......`,fh(-d,c),[fh(d,c),fh(-c,d),fh(c,d)])},
 ()=>{const q=P([4,8,12,16,24,32]),n=P([25,50,75,48,60,120]),v=q*n/100;return mc(`${q} % of ${n} = ......`,N(v),[N(v*10),N(v/10),N(q+n)])},
 ()=>{const m=R(2,9),k=R(2,5);return mc(`If ${k} times a number is ${k*m*3} , then ${fr(1,3)} of this number equals ......`,N(m),[3*m,m+3,fh(m,3)])},
 ()=>{const[a,b]=P([[3,4],[2,5],[3,7],[5,6]]),k=R(2,5);return mc(`If ${fr('x','y')} = ${fr(a,b)} , then ${fr(k+' x','y')} = ......`,fh(k*a,b),[fh(a,k*b),fh(a+k,b),fh(a,b)])},
 ()=>{const k=R(3,15);return mc(`If ${fr('a','b')} = ${k*3} , then ${fr('a','3 b')} = ......`,k,[k*3,k*9,k+3])},
 ()=>{const m=R(2,9),c=R(1,6);return mc(`If ( X − ${c} ) is the multiplicative inverse of ${fr(1,m)} , then X = ......`,m+c,[m,m-c,c])},
 ()=>{const[n,d]=P([[9,20],[3,8],[7,25],[5,16],[3,4],[1,8]]);return mc(`The rational number ${fr(n,d)} written as a decimal equals`,N(n/d*(d==16?1:1)).replace(/^(\d)/,'$1'),[N(n/d*10),N(n/d/10),N(d/n)])},
 ()=>{const d=P([20,25,50,40,10,8]),n=R(1,d-1);return mc(`${fr(n,d)} written as a percentage equals`,`${N(n*100/d)} %`,[`${n} %`,`${N(n*10/d)} %`,`${N(d*100/n)} %`])},
 ()=>{const a=R(1,9),b=R(2,9),c=R(1,9),d=R(2,9);if(a*d==c*b)return;const A=fr(a,b),B=fr(c,d);return mc(`Which is greater : ${A} or ${B} ?`,a*d>c*b?A:B,[a*d>c*b?B:A,'They are equal','Cannot be determined'])},
 ()=>{const d=R(3,9),n=R(1,d-1),k=R(2,9);return mc(`${fr(n,d)} of ${d*k} = ......`,n*k,[d*k-n,n*d,k])},
 ()=>{const s=R(2,9)*8,n=P([3,5]),m=P([8,5,10]);const spent=s*n/8;return mc(`Ahmed spent ${fr(n,8)} of his money. If his money was ${s*10} LE , how much did he spend ?`,`${N(s*10*n/8)} LE`,[`${N(s*10-s*10*n/8)} LE`,`${N(s*10/n*8)} LE`,`${N(s*n)} LE`])},
 ()=>{const a=NZ(-9,9),b=P(FR),c=NZ(-9,9);return mc(`${fh(a,b)} + ( − ${fh(c,b)} ) = ......`.replace('( − -','( + ').replace(/\( \+ (\d)/,'( − $1'),fh(a-c,b),[fh(a+c,b),fh(c-a,b),fh(a-c,b*2)])}]],
['Unit 2 · Algebra','Algebraic Expressions and Formulas',[
 ()=>{const k=R(2,5),t=sh([[R(2,9),'m'],[NZ(-9,9),'n'],[NZ(-9,9),'b'],[NZ(-9,9),'']]).slice(0,k);return mc(`The number of terms in the expression ${E(...t)} is ......`,k,[k+1,k-1,k+2])},
()=>{const v=P(['a','x','m']),n=R(2,5);return mc(`${Array(n).fill(v).join(' + ')} = ......`,`${n}${v}`,[`${n} + ${v}`,`${v}${sup(n)}`,`${n}${v}${sup(n)}`])},
 ()=>{const a=NZ(-5,5),b=NZ(-5,5),c=NZ(-5,5),v=P(['b','x','m']);return mc(`${E([a,v],[b,v],[c,v])} = ......`.replace(/^(-?\d*)/,m=>m),E([a+b+c,v]),[E([a*b*c,v]),E([a+b+c,v+'²']),E([a-b+c,v])])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9);return mc(`${E([a,'x'])} + ( ${E([b,'x'])} ) = ......`,E([a+b,'x']),[E([a-b,'x']),E([a*b,'x']),E([a+b,'x²'])])},
 ()=>{const a=R(2,9),b=R(1,a-1);return mc(`${a-b>0?E([b,'x']):''} + ............ = ${E([a,'x'])}`.replace(/^ \+/,''),E([a-b,'x']),[E([a,'x']),E([b-a,'x']),E([a+b,'x'])])},
 ()=>{const a=R(2,9),b=R(2,9);return mc(`Which of the following pairs of terms are like terms ?`,`${a} x , ${b} x`.replace(/^(\d+) x , (\d+) x$/,`${a} x , − ${b} x`),[`${a} x , ${b} x²`,`${a} x , ${b}`,`x² , y²`])},
 ()=>{const a=R(2,9);return mc(`Which of the following equals ${a} a ?`,`${a-1} a + a`,[`${a-1} + a`,`${a} + a`,`${a}a²`])},
 ()=>{const a=R(2,9),b=R(2,9);return mc(`The subtraction of ( − ${a} a ) from ( ${a+b} a ) equals`,E([2*a+b,'a']),[E([b,'a']),E([-b,'a']),E([2*a+b,'a²'])])},
 ()=>{const a=R(2,9),b=R(2,9),x=R(1,9);return mc(`The numerical value of : ${a} X − ${b} at X = ${x} is ......`,a*x-b,[a*x+b,a+x-b,(a-b)*x])},
 ()=>{const b=R(2,9),k=R(2,5),c=R(2,9);return mc(`If a = ${k} b and b = ${b} , then the numerical value of the expression : a + ${k} b + ${c} equals ......`,2*k*b+c,[k*b+c,2*k*b,k*b*k+c])},
 ()=>{const g=R(2,9)*5,t=P([['at least','≥'],['at most','≤'],['more than','>'],['less than','<']]),o=['<','>','≤','≥'];return mc(`Which inequality expresses that Bassem needs ${t[0]} ${g} gigabytes monthly to complete his work online ? (X = number of gigabytes)`,`X ${t[1]} ${g}`,o.filter(x=>x!=t[1]).map(x=>`X ${x} ${g}`))},
 ()=>{const m=R(2,5),n=R(2,4),c=NZ(-9,9);const v=P(['x','y']);return mc(`The degree of the term ${c}${v}${sup(m)||''}${v=='x'?'y':'x'}${sup(n)||''} is ......`,m+n,[m,n,m*n])},
 ()=>{const c=NZ(-9,9),v=P(['x','y','z']);return mc(`The coefficient of the term ${c}${v}${sup(R(2,3))} is ......`,c,[c+2,-c,2])},
 ()=>{const a=R(2,9);return mc(`The opposite figure shows a rectangle. Its perimeter equals`,E([4,'x'],[2*a,'']),[E([3,'x'],[2*a,'']),E([2,'x'],[a,'']),E([4,'x'],[a,''])],fRect(`( x + ${a} ) cm`,'x cm'))},
 ()=>{const a=R(2,9),c=R(2,5);return mc(`The opposite figure shows a rectangle. Its area equals`,E([c,'x²'],[a*c,'x']),[E([2*c,'x'],[2*a*c,'']),E([c,'x'],[a,'']),E([c,'x²'],[a,'x'])],fRect(`( x + ${a} )`,`${c}x`))},
 ()=>{const s=R(2,9);return mc(`The perimeter of a square of side length ${s} a equals`,`${4*s} a`,[`${s} a²`,`${2*s} a`,`${4*s} a²`])},
 ()=>{const a=R(1,9),b=R(1,9);return mc(`The expression that represents "the sum of ${a} times a number X and ${b}" is`,E([a,'X'],[b,'']),[E([b,'X'],[a,'']),E([a+b,'X']),E([a,'X'],[-b,''])])},
 ()=>{const a=NZ(-5,5),b=NZ(-9,9),x=R(-3,5);return mc(`If X = ${x} , then ${E([a,'X'],[b,''])} = ......`,a*x+b,[a+b+x,a*(x+b),a*x-b])}]],
['Unit 2 · Algebra','Addition and Subtraction of Algebraic Expressions',[
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9);return mc(`( ${E([a,'x'],[b,''])} ) + ( ${E([c,'x'],[d,''])} ) = ......`,E([a+c,'x'],[b+d,'']),[E([a-c,'x'],[b-d,'']),E([a+c,'x'],[b-d,'']),E([a+c,'x'],[b+d+1,''])])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9);return mc(`( ${E([a,'x'],[b,''])} ) − ( ${E([c,'x'],[d,''])} ) = ......`,E([a-c,'x'],[b-d,'']),[E([a+c,'x'],[b+d,'']),E([a-c,'x'],[b+d,'']),E([c-a,'x'],[d-b,''])])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9);return mc(`( ${E([a,'x'],[b,'y'])} ) + ( ${E([c,'x'],[d,'y'])} ) = ......`,E([a+c,'x'],[b+d,'y']),[E([a+c,'x'],[b-d,'y']),E([a-c,'x'],[b+d,'y']),E([a+c+b+d,'xy'])])},
 ()=>{const a=R(1,9),b=NZ(-9,9),c=R(1,9),d=NZ(-9,9);return mc(`Subtract ${E([a,'x'],[b,''])} from ${E([c,'x'],[d,''])} :`,E([c-a,'x'],[d-b,'']),[E([a-c,'x'],[b-d,'']),E([a+c,'x'],[b+d,'']),E([c-a,'x'],[d+b,''])])},
 ()=>{const a=R(1,9),b=NZ(-9,9),c=R(1,9),d=NZ(-9,9);return mc(`What must be added to ${E([a,'x'],[b,''])} to get ${E([c,'x'],[d,''])} ?`,E([c-a,'x'],[d-b,'']),[E([a-c,'x'],[b-d,'']),E([a+c,'x'],[b+d,'']),E([c-a,'x'],[d+b,''])])},
 ()=>{const a=R(1,9),b=R(1,9),c=R(1,9);return mc(`The opposite triangle has sides ${a}x , ${E([b,'x'],[2,''])} and ${E([c,'x'],[-1,''])}. Its perimeter is`,E([a+b+c,'x'],[1,'']),[E([a+b+c,'x'],[3,'']),E([a+b+c,'x']),E([a*b*c,'x'],[1,''])],drawPoly(triPts(60,60,160),{sides:{0:`${a}x`,1:`( ${E([b,'x'],[2,''])} )`,2:`( ${E([c,'x'],[-1,''])} )`},names:false,sd:20}).replace(/(<path)/,'$1'))},
 ()=>{const a=R(2,6),b=R(1,9),c=R(2,6),d=R(1,9);return mc(`The perimeter of the opposite rectangle equals`,E([2*(a+c),'x'],[2*(b+d),'']),[E([a+c,'x'],[b+d,'']),E([2*(a+c),'x'],[b+d,'']),E([2*a*c,'x²'],[2*b*d,''])],fRect(`( ${E([a,'x'],[b,''])} ) cm`,`( ${E([c,'x'],[d,''])} ) cm`))},
 ()=>{const a=NZ(-5,5),b=NZ(-5,5),c=NZ(-5,5),d=NZ(-5,5),e=NZ(-9,9);return mc(`( ${E([a,'x²'],[b,'x'])} ) + ( ${E([c,'x²'],[d,'x'],[e,''])} ) = ......`,E([a+c,'x²'],[b+d,'x'],[e,'']),[E([a+c,'x²'],[b+d,'x²'],[e,'']),E([a-c,'x²'],[b-d,'x'],[e,'']),E([a+c+b+d,'x²'],[e,''])])},
 ()=>{const a=R(1,9),b=R(1,9);return mc(`The sum of ( ${E([a,'x'],[-b,''])} ) and ( ${E([b,''],[-a,'x'])} ) = ......`,'0',[E([2*a,'x']),E([-2*b,'']),E([2*a,'x'],[-2*b,''])])},
 ()=>{const a=NZ(-9,9),b=NZ(-9,9),c=NZ(-9,9),d=NZ(-9,9),x=R(1,5);return mc(`If A = ${E([a,'x'],[b,''])} and B = ${E([c,'x'],[d,''])} , then A + B at X = ${x} equals`,(a+c)*x+b+d,[(a-c)*x+b-d,(a+c)*x,a*x+c*x*x+b+d])},
 ()=>{const a=R(2,9),b=R(1,9);return mc(`If ${E([a,'x'],[b,''])} is subtracted from ${E([2*a,'x'],[3*b,''])} , the result is`,E([a,'x'],[2*b,'']),[E([3*a,'x'],[4*b,'']),E([a,'x'],[b,'']),E([-a,'x'],[-2*b,''])])}]],
['Unit 2 · Algebra','Linear Equations',[
 ()=>{const a=NZ(-12,12),b=NZ(-12,12);return mc(`Solve : x + ${p(a)} = ${b} . x = ......`,b-a,[b+a,a-b,a*b])},
 ()=>{const a=NZ(-9,9),x=NZ(-9,9);return mc(`Solve : ${a}x = ${a*x} . x = ......`,x,[-x,a*x-a,a+x])},
 ()=>{const a=R(2,9),b=NZ(-9,9);return mc(`Solve : ${fr('x',a)} = ${b} . x = ......`,a*b,[b/a,a+b,b-a])},
 ()=>{const a=R(2,7),b=NZ(-9,9),x=NZ(-6,9);return mc(`Solve : ${E([a,'x'],[b,''])} = ${a*x+b} . x = ......`,x,[x+1,-x,a*x])},
 ()=>{const a=R(2,7),b=NZ(-9,9),x=NZ(-6,9);return mc(`Solve : ${a} ( x ${b<0?'−':'+'} ${Math.abs(b)} ) = ${a*(x+b)} . x = ......`,x,[x+b,-x,x-b])},
 ()=>{const a=R(3,9),c=R(1,a-1),b=NZ(-9,9),x=NZ(-6,9),d=a*x+b-c*x;return mc(`Solve : ${E([a,'x'],[b,''])} = ${E([c,'x'],[d,''])} . x = ......`,x,[-x,x+1,x+b])},
 ()=>{const a=R(2,9),b=R(1,9),x=R(1,9);return mc(`A number is multiplied by ${a} and then ${b} is added. The result is ${a*x+b}. The number is`,x,[a*x,x+b,a*x+b-a])},
 ()=>{const x=R(2,9),a=R(2,6),b=R(1,9);return mc(`Which of the following values is the solution of the equation ${E([a,'x'],[b,''])} = ${a*x+b} ?`,x,[x+1,x-1,x+2].map(String))},
 ()=>{const a=R(2,6),b=R(1,9),x=R(2,9),s=a*x+b;return mc(`Ahmed thought of a number , doubled it and added ${b} and got ${2*x+b}. The number is`,x,[x+b,2*x,x-1])},
 ()=>{const a=R(2,5),x=R(5,15),d=R(2,6);return mc(`Sara is ${d} years older than Hana. If the sum of their ages is ${2*x+d} years , then Hana's age is`,`${x} years`,[`${x+d} years`,`${x-d} years`,`${(2*x+d)/2} years`.replace(/\.5 years$/,' years')])},
 ()=>{const a=R(2,5),b=R(1,6),c=R(1,a-1),x=R(2,9),d=a*x+b-c*x;if(d<=0)return;return mc(`The sides of the opposite equilateral triangle are ( ${E([a,'x'],[b,''])} ) cm , ( ${E([c,'x'],[d,''])} ) cm and ( ${E([a,'x'],[b,''])} ) cm. Then x = ......`,x,[x+1,x-1,a*x+b],drawPoly(triPts(60,60,170),{sides:{0:`${E([a,'x'],[b,''])}`,1:`${E([c,'x'],[d,''])}`,2:`${E([a,'x'],[b,''])}`},names:false,ticks:{0:1,1:1,2:1},sd:20}))},
 ()=>{const a=R(2,5),b=R(1,6),x=R(2,9),per=2*(a*x+b)+2*x;return mc(`A rectangle has length ( ${E([a,'x'],[b,''])} ) cm and width x cm. If its perimeter is ${per} cm , then x = ......`,x,[x+1,x-1,x+2],fRect(`( ${E([a,'x'],[b,''])} ) cm`,'x cm'))},
 ()=>{const k=R(2,9),x=R(2,12),y=R(1,9);return mc(`If ${fr('x',k)} + ${y} = ${x+y} , then x = ......`,k*x,[x,x+k,k+y])},
 ()=>{const a=R(2,9),x=R(2,9);return mc(`Solve : ${a} x − ${x*a} = 0 . x = ......`,x,[-x,a,x*a])}]],
];
// ---- helper builders for equation-in-angle questions (return a generator) ----
const eqSum=(tot,f,fig)=>()=>{const a=R(1,4),c=R(1,4),x=R(5,30),b=R(0,40),d=tot-(a+c)*x-b;if(d<0||d>90)return;const l1=`( ${E([a,'x'],[b,''])} )°`,l2=`( ${E([c,'x'],[d,''])} )°`;return mc(f(l1,l2),x,[x+R(1,3),x*2,tot/(a+c)],fig?fig(`( ${E([a,'x'],[b,''])} )°`,`( ${E([c,'x'],[d,''])} )°`):'')};
const eqEq=(f,fig)=>()=>{const a=R(2,6),c=R(1,a-1),x=R(5,25),b=R(0,40),d=a*x+b-c*x;if(d<0)return;const l1=`( ${E([a,'x'],[b,''])} )°`,l2=`( ${E([c,'x'],[d,''])} )°`;return mc(f(l1,l2),x,[x+R(1,3),x*2,x-R(1,3)],fig?fig(l1,l2):'')};
function fBisect(t){const cx=150,cy=108,[ex,ey]=pol(cx,cy,88,t),[bx,by]=pol(cx,cy,92,t/2);return svg(300,130,ln(25,cy,275,cy)+ln(cx,cy,ex,ey)+ln(cx,cy,bx,by)+arrowAt(25,cy,180)+arrowAt(275,cy,0)
 +arcA(cx,cy,26,0,t/2)+arcA(cx,cy,32,t/2,t)+aLab(cx,cy,0,t,`${t}°`,50,18)+letter(cx-8,cy+16,'B')+letter(18,cy+14,'D')+letter(284,cy+14,'A')+letter(...pol(cx,cy,102,t),'E')+letter(...pol(cx,cy,104,t/2),'C'))}
const quadFig=(la,lb,lc,ld,rt=[])=>drawPoly([[0,0],[150,0],[135,-85],[18,-92]],{ang:{0:la,1:lb,2:lc,3:ld},right:rt,lr:32});
const tAngles=['acute','right','obtuse','straight','reflex'];
const T2=[
// ===================== UNIT 3 =====================
['Unit 3 · Geometry and Measurement','Types of Angles and Relationships between them',[
 bank([['m ( ∠ A ) + m ( reflex ∠ A ) equals the measure of ......','4 right angles',['right angle','2 right angles','3 right angles']],['The sum of the measures of the two complementary angles is ......','90°',['45°','180°','360°']],['If BA ⊥ BC , then what is the measure of angle ∠ ABC ?','90°',['40°','180°','360°']],['The two complementary angles equal in measure , the measure of each one is ......','45°',['180°','90°','30°']],['What is the type of the angle that supplements a right angle ?','Right',['Acute','Obtuse','Straight']],['What is the type of the angle that supplements a zero angle ?','Straight',['Acute','Obtuse','Right']],['What is the type of the angle that complements a right angle ?','Zero',['Acute','Obtuse','Reflex']],['What is the type of the angle that complements an acute angle ?','Acute',['Obtuse','Straight','Reflex']],['What is the type of the angle that supplements an acute angle ?','Obtuse',['Acute','Straight','Reflex']],['The complementary angle of the acute angle is ......','acute',['right','obtuse','straight']],['The sum of the measures of two supplementary angles equals ......','180°',['90°','270°','360°']],['If ∠ A supplements ∠ B and ∠ A supplements ∠ C , then ∠ B and ∠ C are ......','equal in measure',['complementary','supplementary','adjacent']],['The bisectors of two adjacent supplementary angles are ......','perpendicular',['parallel','coinciding','forming an acute angle']]]),
 ()=>{const t=R(110,170);return mc(`If m ( ∠ X ) = ${t}° , then m ( reflex ∠ X ) = ......`,`${360-t}°`,[`${180-t}°`,`${t}°`,`${t+180}°`])},
 ()=>{const t=R(100,200),k=R(40,90);return mc('In the opposite figure : the value of X = ......',360-t+k,[360-t,t+k,180-t+k],fAround([`${t}°`,`( x - ${k} )°`],[t,360-t]).replace('viewBox="0 0 300 170"','viewBox="0 0 300 170"'))},
 ()=>{const t=R(10,80);return mc(`The angle whose measure is ${t}° complements an angle of measure ......`,`${90-t}°`,[`${180-t}°`,`${t}°`,`${270-t}°`])},
 ()=>{const t=R(10,170);return mc(`The angle whose measure is ${t}° supplements an angle of measure ......`,`${180-t}°`,[`${90-t>0?90-t:t+10}°`,`${t}°`,`${360-t}°`])},
 ()=>{const t=R(10,85);return mc(`If the two angles A and B are complementary and m ( ∠ A ) = ${t}° , what is the measure of angle ∠ B ?`,`${90-t}°`,[`${t}°`,`${180-t}°`,`${90+t}°`])},
 ()=>{const[a,b,k]=P([[2,3,18],[1,2,30],[1,4,18],[4,5,10],[2,7,10]]);return mc(`Two complementary angles , the ratio between their measures is ${a} : ${b} , then the measure of the greater angle is ......`,`${b*k}°`,[`${a*k}°`,`${(a+b)*k}°`,`${b*k+a}°`])},
 ()=>{const[a,b,k]=P([[7,11,10],[2,3,36],[1,5,30],[1,2,60],[4,5,20]]);return mc(`If the ratio between the measures of two supplementary angles is ${a} : ${b} , what is the measure of the smaller angle ?`,`${a*k}°`,[`${b*k}°`,`${(a+b)*k}°`,`${a*k+b}°`])},
 ()=>{const k=R(2,4),x=180/(k+1);if(x!=Math.floor(x))return;return mc(`If ∠ A , ∠ B are two supplementary angles , m ( ∠ A ) = ${k} m ( ∠ B ) , then m ( ∠ B ) = ......`,`${x}°`,[`${x*k}°`,`${90}°`,`${180/k}°`])},
 ()=>{const t=R(8,16)*10;return mc(`In the opposite figure : if B ∈ AD , BC bisects ∠ ABE and m ( ∠ EBA ) = ${t}° , what is the measure of angle ∠ DBC ?`,`${180-t/2}°`,[`${t/2}°`,`${180-t}°`,`${t}°`],fBisect(t))},
 ()=>{const t=R(10,80);return mc(`If ∠ B complements ∠ A , ∠ B supplements ∠ C , m ( ∠ A ) = ${t}° , then m ( ∠ C ) = ......`,`${90+t}°`,[`${90-t}°`,`${180-t}°`,`${t}°`])},
 eqSum(180,(a,b)=>'In the opposite figure : the value of X = ......',(a,b)=>fStraight(a,b,R(40,120))),
 ()=>{const t=R(25,155);return mc(`In the opposite figure : m ( ∠ ABD ) = ${t}° , then m ( ∠ DBC ) = ......`,`${180-t}°`,[`${t}°`,`${90-t>0?90-t:t+20}°`,`${360-t}°`],fStraight(`${t}°`,'?',180-t).replace('>?<','>?<'))},
 ()=>{const k=R(0,4),m=[R(10,80),90,R(100,170),180,R(190,350)][k];return mc(`An angle of measure ${m}° is ......`,tAngles[k],tAngles.filter((_,i)=>i!=k).slice(0,4))},
 ()=>{const t=R(10,80)*2;return mc(`A ray bisects an angle of ${t}°. Each part measures`,`${t/2}°`,[`${t}°`,`${t*2}°`,`${90-t/2}°`])}]],
['Unit 3 · Geometry and Measurement','Continue to Angle Relationships',[
 ()=>{const t=R(30,150);return mc(`The angle of measure ${t}° is vertically opposite to an angle of measure ......`,`${t}°`,[`${360-t}°`,`${180-t}°`,`${t/2}°`])},
 bank([['The sum of the measures of the angles around a point equals the measure of ......','4 right angles',['2 right angles','3 right angles','5 right angles']],['If the vertically opposite angles are complementary , then the measure of each is ......','45°',['180°','90°','50°']],['The sum of the measures of 4 angles around a point ...... the sum of the measures of 5 angles around a point','=',['<','>','≠']]]),
 ()=>{const t=R(30,150);return mc(`Two straight lines intersect and one of the angles is ${t}°. Any adjacent angle measures`,`${180-t}°`,[`${t}°`,`${360-t}°`,`${t/2}°`])},
 eqEq((a,b)=>'In the opposite figure : AB ∩ DC = { M } , what is the value of X ?',(a,b)=>fCross([a,null,b,null],R(40,130))),
 eqSum(180,(a,b)=>'In the opposite figure : AB ∩ DC = { M } , what is the value of X ?',(a,b)=>fCross([a,b,null,null],R(40,130))),
 ()=>{const k=[R(2,5),R(2,5),R(2,5)],x=R(10,30),t=360-sum(k)*x;if(t<=20||t>=170)return;const sz=[...k.map(c=>c*x),t];return mc('In the opposite figure : what is the value of X ?',x,[x+5,x*2,x-R(1,4)],fAround([...k.map(c=>`${c}x°`),`${t}°`],sz))},
 ()=>{const[a,b,c]=P([[3,4,5],[1,2,3],[2,3,4],[2,3,7],[1,3,5]]),k=360/(a+b+c);if(k!=Math.floor(k))return;return mc(`If the ratio among the measures of 3 angles around a point is ${a} : ${b} : ${c} , then the measure of the greatest angle is ......`,`${c*k}°`,[`${a*k}°`,`${b*k}°`,`${(a+b+c)*k/2}°`])},
 ()=>{const a=R(30,100),b=R(30,100),c=R(30,100);if(a+b+c>=350)return;return mc(`Four angles around a point measure ${a}° , ${b}° , ${c}° and y°. Then y = ......`,`${360-a-b-c}°`,[`${180-a-b-c}°`,`${a+b+c}°`,`${360+a+b+c}°`])},
 ()=>{const t=R(30,150);return mc(`Two lines intersect forming four angles. If one of them is ${t}° , the sum of the other three angles is`,`${360-t}°`,[`${180-t}°`,`${t*3}°`,`${360+t}°`])},
 ()=>{const t=R(20,160);return mc(`In the opposite figure : AB ∩ DC = { M } and m ( ∠ AMD ) = ${t}° , then m ( ∠ BMC ) = ......`,`${t}°`,[`${180-t}°`,`${360-t}°`,`${t/2}°`],fCross([`${t}°`,null,'?',null],t))},
 ()=>{const t=R(30,150);return mc(`In the opposite figure : AB ∩ DC = { M } and m ( ∠ AMD ) = ${t}° , then m ( ∠ DMB ) = ......`,`${180-t}°`,[`${t}°`,`${360-t}°`,`${90}°`],fCross([`${t}°`,'?',null,null],t))},
 ()=>{const a=R(20,80),b=R(20,80);return mc(`Three angles on a straight line measure ${a}° , ${b}° and x°. Then x = ......`,`${180-a-b}°`,[`${360-a-b}°`,`${a+b}°`,`${90-a-b>0?90-a-b:a}°`])},
 ()=>{const a=R(2,6),x=R(10,30),k=R(1,5);return mc(`Two vertically opposite angles measure ( ${a}x )° and ( ${a-1>0?a-1:1}x + ${(a-(a-1>0?a-1:1))*x} )°. Then x equals`,x,[x+k,x*2,180-x])}]],
['Unit 3 · Geometry and Measurement','Parallelism',[
 bank([['If L₁ , L₂ and L₃ are three lines in the same plane , L₃ // L₁ and L₃ // L₂ , then : L₂ ...... L₁','//',['⊥','coincide','bisects']],['If L₁ , L₂ and L₃ are three lines in the same plane , L₂ ⊥ L₁ and L₃ // L₁ , then : L₂ ...... L₃','⊥',['//','coincide','bisects']],['If L₁ , L₂ and L₃ are three lines in the same plane , L₁ ⊥ L₃ and L₂ ⊥ L₃ , then : L₁ ...... L₂','//',['⊥','coincide','bisects']],['If a transversal cuts two lines and corresponding angles are equal , the two lines are','parallel',['perpendicular','intersecting','coincident only']],['If co-interior angles are supplementary , the two lines are','parallel',['perpendicular','intersecting','skew']],['Through a point outside a line , the number of lines parallel to it is','one',['two','none','infinitely many']]]),
 eqEq((a,b)=>'In the opposite figure : AB // CD , what is the value of X ?',(a,b)=>{const th=R(50,130);return fPar(th,1,a,1,b)}),
 eqEq((a,b)=>'In the opposite figure : AB // CD , what is the value of X ?',(a,b)=>{const th=R(50,130);return fPar(th,0,a,0,b)}),
 eqEq((a,b)=>'In the opposite figure : AB // CD , what is the value of X ?',(a,b)=>{const th=R(50,130);return fPar(th,3,a,1,b)}),
 eqSum(180,(a,b)=>'In the opposite figure : AB // CD , what is the value of X ?',(a,b)=>{const th=R(50,130);return fPar(th,3,a,0,b)}),
 ()=>{const t=R(30,150),s1=R(0,3),s2=R(0,3),same=(s1%2)==(s2%2),v=same?t:180-t;return mc(`In the opposite figure : AB // CD. If m ( ∠ 1 ) = ${t}° , then m ( ∠ 2 ) = ......`,`${v}°`,[`${180-v}°`,`${90-t>0?90-t:t+10}°`,`${360-t}°`].filter((x,i,a)=>a.indexOf(x)==i),fPar(t,s1,`${t}°`,s2,'?'))},
 ()=>{const a=R(25,70),b=R(25,70);return mc(`In the opposite figure : if AB // CD , what is the value of X ?`,`${a+b}`,[`${a+b+10}`,`${360-a-b}`,`${Math.abs(a-b)}`],fZig(a,b,'x°'))},
 ()=>{const a=R(25,70),b=R(25,70);return mc(`In the opposite figure : if AB // CD , what is the value of X + ${a} ?`,`${a+b+a}`,[`${a+b}`,`${b+10}`,`${360-a-b+a}`],fZig(a,b,'x°'))},
 ()=>{const a=R(25,70),x=R(80,140);return mc(`In the opposite figure : AB // CD , m ( ∠ 1 ) = ${a}° and the angle at the bend measures ${x}° , then the measure of the other angle is`,`${x-a}°`,[`${x+a}°`,`${180-x}°`,`${a}°`],fZig(a,x-a,`${x}°`,`${a}°`,'?'))},
 ()=>{const t=R(20,85);return mc(`Two parallel lines are cut by a transversal forming 8 angles. If one of them is ${t}° , how many of the 8 angles measure ${t}° ?`,4,[2,3,8])},
 ()=>{const[a,b]=P([[7,11],[2,3],[1,2],[4,5],[2,7],[1,5],[3,7]]),th=R(50,130);return mc(`In the opposite figure : AB // CD. If x : y = ${a} : ${b} , then x = ......`,`${180*a/(a+b)}°`,[`${180*b/(a+b)}°`,`${a*b}°`,`${90}°`],fPar(th,3,'x°',0,'y°'))}]],
['Unit 3 · Geometry and Measurement','The Triangle',[
 ()=>{const a=R(30,80),b=R(30,80);return mc(`In the opposite figure : what is the measure of angle ∠ C ?`,`${180-a-b}°`,[`${360-a-b}°`,`${a+b}°`,`${90-a-b>0?90-a-b:a+10}°`],fTri(a,b,[`${a}°`,`${b}°`,'?']))},
 ()=>{const x=R(10,25),a=R(1,3),b=R(2,3),c=R(2,4),d=180-(a+b+c)*x;if(d<0||d>40)return;return mc('In the opposite triangle : what is the value of X ?',x,[x+5,x*2,x-R(1,4)],fTri(60,60,[`( ${E([a,'x'],[d,''])} )°`,`${b}x°`,`${c}x°`]))},
 ()=>{const a=R(30,80),b=R(30,80);return mc(`In the opposite figure : what is the measure of the exterior angle ∠ CBD ?`,`${a+b}°`,[`${180-a-b}°`,`${360-a-b}°`,`${a+b+10}°`].filter(x=>true),fTri(a,180-a-b-(180-a-b)+b,[`${a}°`,null,`${180-a-b}°`],{ext:'?'}))},
 ()=>{const v=R(20,80)*2;return mc(`In an isosceles triangle ABC where AC = BC , the vertex angle C = ${v}°. Each base angle is`,`${(180-v)/2}°`,[`${180-v}°`,`${v/2}°`,`${90-v>0?90-v:v}°`],fTri((180-v)/2,(180-v)/2,[null,null,`${v}°`],{ticks:{1:1,2:1}}))},
 ()=>{const b=R(35,80);return mc(`In the opposite isosceles triangle ( AC = BC ) , the base angle = ${b}°. The vertex angle C equals`,`${180-2*b}°`,[`${180-b}°`,`${2*b}°`,`${90-b}°`],fTri(b,b,[`${b}°`,null,'?'],{ticks:{1:1,2:1}}))},
 ()=>{const a=R(30,80),b=R(30,80);return mc(`In triangle ABC , if m ( ∠ A ) + m ( ∠ B ) = ${a+b}° , then what is the measure of ∠ C ?`,`${180-a-b}°`,[`${a+b}°`,`${90-a-b>0?90-a-b:a}°`,`${360-a-b}°`])},
 ()=>{const a=R(20,100),b=R(20,100),c=180-a-b;if(c<15||[a,b,c].includes(90))return;const m=Math.max(a,b,c);return mc(`A triangle has angles ${a}° , ${b}° and ${c}°. It is`,m>90?'obtuse-angled':'acute-angled',['right-angled',m>90?'acute-angled':'obtuse-angled','equilateral'])},
 ()=>{const a=R(3,9),b=R(3,9),c=R(Math.abs(a-b)+1,a+b-1);return mc('Which of the following sets of numbers can be used as side lengths of a triangle ?',`${a} cm , ${b} cm , ${c} cm`,[`${a} cm , ${b} cm , ${a+b} cm`,`${a} cm , ${b} cm , ${a+b+R(1,3)} cm`,`${a} cm , ${b} cm , ${Math.abs(a-b)} cm`])},
 ()=>{const m=R(2,5),n=R(2*m,2*m+6);return mc(`The lengths of two sides of an isosceles triangle are ${m} cm and ${n} cm. What is the length of the third side ?`,`${n} cm`,[`${m} cm`,`${n+m} cm`,`${n-m} cm`])},
 ()=>{const a=R(3,8),b=R(a+1,a+4),cnt=[...Array(a+b)].map((_,i)=>i).filter(x=>x>Math.abs(a-b)&&x<a+b&&x!=a&&x!=b).length;return mc(`If ABC is a scalene triangle in which AC = ${a} cm and BC = ${b} cm , then how many integers could be the length of AB ?`,cnt,[cnt+1,cnt+2,cnt-1])},
 ()=>{const a=R(4,12);return mc(`The sum of the lengths of any two sides in a triangle ...... the length of the third side.`,'is greater than',['is smaller than','is equal to','is half of'])},
 ()=>{const a=R(30,70),b=R(30,70);const set=[180-a,180-b,a+b],bad=P([a+b+20,180-a+20,180-b-20,150]);if(set.includes(bad))return;return mc(`If the measures of two angles in a triangle are ${a}° and ${b}° , which of the following cannot be the measure of an exterior angle of the triangle ?`,`${bad}°`,set.map(x=>`${x}°`))},
 ()=>mc('In the triangle ABC , '+fr('AB + BC','AC')+' ...... 1','>',['<','=','≤']),
 ()=>{const s=R(2,15);return mc(`The perimeter of an equilateral triangle is ${3*s} cm. Its side length is`,`${s} cm`,[`${3*s} cm`,`${s+3} cm`,`${s*2} cm`])},
 ()=>{const a=R(15,75);return mc(`In a right-angled triangle , one acute angle is ${a}°. The other acute angle is`,`${90-a}°`,[`${180-a}°`,`${a}°`,`${90+a}°`])},
 ()=>{const b=R(5,12);return mc(`If ABC is a triangle in which the length of BC is ${b} cm. Find the smallest integer for the perimeter of triangle ABC.`,`${2*b+1} cm`,[`${2*b} cm`,`${b+1} cm`,`${3*b} cm`])}]],
['Unit 3 · Geometry and Measurement','Quadrilaterals',[
 ()=>{const a=R(60,120),b=R(60,120),c=R(60,100);if(a+b+c>=345)return;return mc('In the opposite figure : what is the value of X ?',360-a-b-c,[180-a-b-c>0?180-a-b-c:a,a+b+c,360+a+b+c],quadFig(`${a}°`,`${b}°`,`${c}°`,'x°'))},
()=>{const a=R(70,120),b=R(70,120),x=270-a-b;if(x<60||x>130)return;return mc('In the opposite figure : what is the value of X ?',x,[x+10,360-a-b,180-a],quadFig(`${a}°`,`${b}°`,'x°',null,[3]))},
 ()=>{const t=R(40,140);return mc(`In the opposite parallelogram ABCD : what is the value of X ?`,t,[180-t,360-t,90-t>0?90-t:t+10],drawPoly(parallelogram(t),{ang:{0:`${t}°`,2:'x°'},par:[[0],[2]]}))},
 ()=>{const x=R(20,40),a=R(2,4),c=R(1,3),b=R(0,30);const d=180-(a+c)*x-b;if(d<0||d>60)return;const A=`${E([a,'x'],[b,''])}`,B=`${E([c,'x'],[d,''])}`;return mc(`In the opposite parallelogram ABCD : what is the value of X ?`,x,[x+R(1,3),x*2,x-2],drawPoly(parallelogram(R(50,70)),{ang:{0:`( ${A} )°`,1:`( ${B} )°`},par:[[0],[2]]}))},
 ()=>{const x=R(3,12),a=R(2,5),c=R(a+1,a+6),b=R(8,20),d=b-(c-a)*x;if(d<=0)return;return mc(`ABCD is a parallelogram where m ( ∠ B ) = ( ${a}X + ${b} )° and m ( ∠ D ) = ( ${c}X + ${d} )° , then m ( ∠ C ) = ......`.replace(/\+ -/,'- '),`${180-(a*x+b)}°`,[`${a*x+b}°`,`${x}°`,`${180-x}°`].filter(()=>true))},
 ()=>{const t=R(40,140),k=R(0,1);return mc(k?`In parallelogram ABCD , m ( ∠ A ) = ${t}° , then m ( ∠ C ) = ......`:`In parallelogram ABCD , m ( ∠ A ) = ${t}° , then m ( ∠ B ) = ......`,`${k?t:180-t}°`,[`${k?180-t:t}°`,`${90-t>0?90-t:t+10}°`,`${360-t}°`])},
 ()=>{const t=R(40,70)*2;return mc(`In the parallelogram ABCD : if m ( ∠ A ) + m ( ∠ C ) = ${t}° , then what is the measure of ∠ B ?`,`${180-t/2}°`,[`${t/2}°`,`${t}°`,`${360-t}°`])},
 ()=>{const a=R(2,5),b=R(2,6),x=R(3,9),c=R(1,a-1),y=R(3,9),d=a*x+b-c*x;if(d<=0)return;const e=R(2,5),f=R(2,6),h=R(1,e-1),g=e*y+f,i=g-h*y;if(i<=0)return;return mc('In the opposite parallelogram ABCD : what is the value of a + b ?',x+y,[x+y+1,x+y-1,x*y],drawPoly(parallelogram(55),{sides:{0:`( ${E([a,'a'],[b,''])} )`,2:`( ${E([c,'a'],[d,''])} )`,1:`( ${E([e,'b'],[f,''])} )`,3:`( ${E([h,'b'],[i,''])} )`},sd:30}))},
 ()=>{const a=R(3,15),b=R(3,15);return mc(`The sides of a parallelogram are ${a} cm and ${b} cm. Its perimeter is`,`${2*(a+b)} cm`,[`${a+b} cm`,`${a*b} cm`,`${4*a} cm`])},
 ()=>{const m=R(2,12);return mc(`In parallelogram ABCD the diagonals meet at M. If AC = ${2*m} cm , then AM = ......`,`${m} cm`,[`${2*m} cm`,`${m*2+2} cm`,`${m+2} cm`],drawPoly(parallelogram(65),{diag:[[0,2],[1,3]],M:[0,2]}))},
 ()=>{const[a,b,c,d,k]=P([[1,2,3,4,36],[2,3,4,3,30],[1,2,2,3,45],[3,4,5,6,20]]);return mc(`The angles of a quadrilateral are in the ratio ${a} : ${b} : ${c} : ${d}. The largest angle is`,`${Math.max(a,b,c,d)*k}°`,[`${Math.min(a,b,c,d)*k}°`,`${(a+b+c+d)*k/2}°`,`${Math.max(a,b,c,d)*k+10}°`])},
 ()=>{const[a,b,x]=[R(3,9),R(3,9),R(3,9)];return mc(`In the opposite figure : ABCD is a parallelogram and E is the midpoint of AD. If DE = ${a} cm , then AD = ......`,`${2*a} cm`,[`${a} cm`,`${a+2} cm`,`${3*a} cm`],drawPoly(parallelogram(60),{sides:{3:`${a} cm`},names:'ABCD'}))},
 ()=>{const t=R(50,130);return mc(`In the opposite figure : ABCD is a parallelogram. m ( ∠ A ) = ${t}° , then m ( ∠ D ) = ......`,`${180-t}°`,[`${t}°`,`${360-t}°`,`${90-t>0?90-t:t+20}°`],drawPoly(parallelogram(t),{ang:{0:`${t}°`,3:'?'}}))}]],
['Unit 3 · Geometry and Measurement','Continue to Special Quadrilaterals',[
 ()=>{const s=R(2,15);return mc(`The perimeter of a rhombus of side ${s} cm is`,`${4*s} cm`,[`${2*s} cm`,`${s*s} cm`,`${3*s} cm`])},
 ()=>{const t=R(40,140),k=R(0,1);return mc(k?`In rhombus ABCD , m ( ∠ A ) = ${t}° , then m ( ∠ C ) = ......`:`In rhombus ABCD , m ( ∠ A ) = ${t}° , then m ( ∠ B ) = ......`,`${k?t:180-t}°`,[`${k?180-t:t}°`,`${90-t>0?90-t:t+10}°`,`${360-t}°`])},
 ()=>{const t=R(30,75)*2,A=parallelogram(t,110,110);return mc(`In the opposite rhombus ABCD : m ( ∠ A ) = ${t}° , then m ( ∠ ABD ) = ......`,`${(180-t)/2}°`,[`${t/2}°`,`${180-t}°`,`${t}°`],drawPoly(A,{ang:{0:`${t}°`,1:'?'},diag:[[1,3]],ticks:{0:1,1:1,2:1,3:1}}))},
 ()=>{const[m,n,s]=P([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return mc(`The lengths of the diagonals of a rhombus are ${2*m} cm and ${2*n} cm. Its perimeter equals`,`${4*s} cm`,[`${2*(m+n)} cm`,`${4*(m+n)} cm`,`${m*n*4} cm`],drawPoly([[0,0],[90,-45],[0,-90],[-90,-45]].map(p=>[p[0]*1.1,p[1]*.8]),{diag:[[0,2],[1,3]],M:[0,2],sides:{},names:'ABCD'}).replace('</svg>',tx(15,8,`AC = ${2*m} cm`,'start')+tx(15,22,`BD = ${2*n} cm`,'start')+'</svg>'))},
 ()=>{const d=R(2,15)*2,k=R(0,3),t=[['BD',d],['MA',d/2],['MB',d/2],['MC',d/2]][k],o=k?[d,d+2,d/4]:[d/2,2*d,d+2];return mc(`In rectangle ABCD , the diagonals AC and BD intersect at M. If AC = ${d} cm , then ${t[0]} = ......`,`${N(t[1])} cm`,o.map(x=>`${N(x)} cm`),drawPoly([[0,0],[150,0],[150,-85],[0,-85]],{diag:[[0,2],[1,3]],M:[0,2],right:[0,1,2,3]}))},
 ()=>{const p2=R(4,15)*4;return mc(`The perimeter of a rhombus is ${p2} cm. The length of its side is`,`${p2/4} cm`,[`${p2/2} cm`,`${p2} cm`,`${p2/3} cm`.replace(/\.\d+/,'.5')])},
 ()=>{const l=R(4,15),w=R(2,l-1);return mc(`A rectangle has perimeter ${2*(l+w)} cm and length ${l} cm. Its width is`,`${w} cm`,[`${l+w} cm`,`${2*w} cm`,`${w+2} cm`])},
 ()=>{const s=R(3,12);return mc(`The perimeter of a square is ${4*s} cm. Its area is`,`${s*s} cm²`,[`${4*s} cm²`,`${s*2} cm²`,`${s*s+s} cm²`])},
 ()=>{const x=R(3,12),a=R(2,5),b=R(1,6),c=R(1,a-1),e=a*x+b-c*x;if(e<=0)return;return mc(`The opposite figure shows a rectangle ABCD. AC = ( ${E([a,'x'],[b,''])} ) cm and BD = ( ${E([c,'x'],[e,''])} ) cm. Then AC = ......`,`${a*x+b} cm`,[`${x} cm`,`${a*x+b+2} cm`,`${c*x+e+x} cm`],drawPoly([[0,0],[160,0],[160,-90],[0,-90]],{diag:[[0,2],[1,3]],right:[0,1,2,3]}))},
 ()=>{const m=R(2,12),t=R(20,70);return mc(`In rectangle ABCD , M is the point of intersection of the diagonals. If m ( ∠ MAB ) = ${t}° , then m ( ∠ MBA ) = ......`,`${t}°`,[`${90-t}°`,`${180-2*t}°`,`${2*t}°`])},
 ()=>{const l=R(3,15),w=R(2,l);return mc(`A rectangle has length ${l} cm and width ${w} cm. Its area is`,`${l*w} cm²`,[`${2*(l+w)} cm²`,`${l+w} cm²`,`${4*l} cm²`])},
 ()=>{const s=R(2,15),k=R(0,1);return mc(k?`The area of a square of side ${s} cm is`:`The perimeter of a square of side ${s} cm is`,k?`${s*s} cm²`:`${4*s} cm`,[k?`${4*s} cm²`:`${s*s} cm`,k?`${2*s} cm²`:`${2*s} cm`,k?`${s+s} cm²`:`${s+4} cm`])},
 ()=>mc('In square ABCD , m ( ∠ ACB ) = ......','45°',['30°','60°','90°']),
 ()=>{const t=R(40,140);return mc(`ABCD is a trapezium with AB // CD. If m ( ∠ A ) = ${t}° , then m ( ∠ D ) = ......`,`${180-t}°`,[`${t}°`,`${360-t}°`,`${90-t>0?90-t:t+20}°`],drawPoly([[0,0],[160,0],[125,-80],[40,-80]],{ang:{0:`${t}°`,3:'?'},par:[[0],[2]]}))},
 ()=>{const t=R(50,85);return mc(`ABCD is an isosceles trapezium with AB // CD and m ( ∠ A ) = ${t}°. Then m ( ∠ B ) = ......`,`${t}°`,[`${180-t}°`,`${90-t}°`,`${360-t}°`],drawPoly([[0,0],[160,0],[130,-80],[30,-80]],{ang:{0:`${t}°`,1:'?'},ticks:{1:1,3:1},par:[[0],[2]]}))},
 ()=>{const x=R(3,9),a=R(2,4),b=R(1,5),c=a-1,e=R(1,5);const d=a*x-b-(c*x+e);if(d!=0&&false)return;const AD=a*x-b;return mc(`ABCD is an isosceles trapezium. AD = ( ${E([a,'x'],[-b,''])} ) cm and BC = ( ${E([c,'x'],[a*x-b-c*x,''])} ) cm. Then x = ......`,x,[x+1,x-1,x*2],drawPoly([[0,0],[160,0],[130,-80],[30,-80]],{ticks:{1:1,3:1},par:[[0],[2]],sides:{3:`( ${E([a,'x'],[-b,''])} )`,1:`( ${E([c,'x'],[a*x-b-c*x,''])} )`},sd:26}))},
 bank([['A quadrilateral with four equal sides and four right angles is a','square',['rhombus','rectangle','trapezium']],['A quadrilateral with four equal sides , perpendicular diagonals and no right angles is a','rhombus',['square','rectangle','kite']],['A quadrilateral with equal diagonals that bisect each other and unequal adjacent sides is a','rectangle',['rhombus','trapezium','kite']],['A quadrilateral with exactly one pair of parallel sides is a','trapezium',['parallelogram','rhombus','rectangle']],['A quadrilateral with two pairs of equal adjacent sides is a','kite',['rectangle','parallelogram','trapezium']]])]],
['Unit 3 · Geometry and Measurement','Polygons',[
 ()=>{const n=R(5,30);return mc(`The sum of the measures of the interior angles of a ${({5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon'})[n]||'polygon with '+n+' sides'} is`,`${(n-2)*180}°`,[`${n*180}°`,`${(n-1)*180}°`,`${(n-2)*90}°`])},
 ()=>{const n=P([5,6,8,9,10,12,15,18,20,24]);return mc(`What is the measure of the interior angle of a regular polygon with ${n} sides ?`,`${(n-2)*180/n}°`,[`${360/n}°`,`${(n-2)*180}°`,`${(n-2)*180/n+6}°`])},
 ()=>{const n=P([5,6,8,9,10,12,15,18,20,24]);return mc(`The measure of each exterior angle of a regular polygon with ${n} sides is`,`${360/n}°`,[`${(n-2)*180/n}°`,`${180/n}°`,`${360/n+6}°`])},
 ()=>{const e=360/P([5,6,8,9,10,12,15,18,20,24]);return mc(`Each exterior angle of a regular polygon is ${e}°. The number of its sides is`,360/e,[180/e,360/e+2,360-e])},
 ()=>{const i=180-360/P([5,6,8,9,10,12,15,18,20,24]);return mc(`Each interior angle of a regular polygon is ${i}°. The number of its sides is`,360/(180-i),[360/i,180/(180-i),360/(180-i)+2])},
 ()=>{const n=R(5,30);return mc(`The number of diagonals of a polygon with ${n} sides is`,n*(n-3)/2,[n*(n-1)/2,n-3,n*(n-3)])},
 ()=>{const n=R(5,30);return mc(`The diagonals from one vertex divide a polygon with ${n} sides into how many triangles ?`,n-2,[n,n-1,n-3])},
 ()=>{const n=R(5,40);return mc(`The sum of the interior angles of a polygon is ${(n-2)*180}°. The number of its sides is`,n,[n-1,n+1,n+2])},
 ()=>{const n=P([5,6,7,8,9,10,12]);return mc(`How many axes of symmetry does a regular polygon with ${n} sides have ?`,n,[n-2,n+2,2*n])},
 ()=>{const t=R(0,1);const A=drawPoly(parallelogram(65),{names:false}),Rc=drawPoly([[0,0],[130,0],[130,-80],[0,-80]],{names:false,right:[0,1,2,3]}),Sq=drawPoly([[0,0],[90,0],[90,-90],[0,-90]],{names:false,right:[0,1,2,3]}),Rh=drawPoly(parallelogram(65,100,100),{names:false,ticks:{0:1,1:1,2:1,3:1}});return mc('Which of the following figures does not have an axis of symmetry ?',A,[Rc,Sq,Rh])},
 ()=>mc('Which of the following angles must be one of the interior angles of a polygon to be concave ?','Reflex',['Straight','Acute','Right']),
 ()=>{const n=P([5,6,8]),tot=(n-2)*180,k=n-1,x=R(4,15);const as=Array.from({length:n-1},()=>R(2,5)),ds=Array.from({length:n-1},()=>R(0,10)),rest=tot-sum(as)*x-sum(ds),c=R(2,5),d=rest-c*x;if(rest<=0||d<0||d>90)return;const labs=[...as.map((a,i)=>`( ${E([a,'x'],[ds[i],''])} )°`),`( ${E([c,'x'],[d,''])} )°`];const o={};labs.forEach((l,i)=>o[i]=l);return mc('In the opposite figure : what is the value of X ?',x,[x+2,x-1,x*2],drawPoly(regPts(n,66),{ang:o,lr:44,ar:12}))},
 ()=>{const n=P([5,6,8,9,10,12]);return mc(`In the opposite regular polygon : what is the value of X ?`,(n-2)*180/n,[360/n,(n-2)*180,(n-2)*180/n+10],drawPoly(regPts(n,66),{ang:{0:'x°'},lr:34}))},
 ()=>{const n=P([5,6]),t=n==5?[R(95,125),R(95,125),R(95,125),R(95,125)]:[R(100,135),R(100,135),R(100,135),R(100,135),R(100,135)],tot=(n-2)*180;if(tot-sum(t)<60||tot-sum(t)>200)return;const o={};t.forEach((v,i)=>o[i]=`${v}°`);o[n-1]='x°';return mc(`In the opposite ${n==5?'pentagon':'hexagon'} : what is the value of X ?`,tot-sum(t),[360-sum(t)%360,tot-sum(t)+10,sum(t)-tot+300],drawPoly(regPts(n,66).map((p,i)=>[p[0]*(1+0.08*Math.sin(i*2)),p[1]]),{ang:o,lr:40,ar:11}))}]],
['Unit 3 · Geometry and Measurement','Coordinates',[
 ()=>{const x=NZ(-4,4),y=NZ(-4,4),q=quad(x,y);return mc('In the opposite figure : the point A lies in the ...... quadrant',q,['First','Second','Third','Fourth'].filter(z=>z!=q),fGrid([{n:'A',x,y}]))},
 ()=>{const x=NZ(-4,4),y=NZ(-4,4);if(x==y)return;return mc('In the opposite figure : the coordinates of the point A are',`( ${x} , ${y} )`,[`( ${y} , ${x} )`,`( ${-x} , ${y} )`,`( ${x} , ${-y} )`],fGrid([{n:'A',x,y}]))},
 ()=>{const x=NZ(-4,4),y=NZ(-4,4),k=R(0,1);return mc(`The projection of the point ( ${x} , ${y} ) on the ${k?'y':'x'}-axis is`,k?`( 0 , ${y} )`:`( ${x} , 0 )`,[k?`( ${x} , 0 )`:`( 0 , ${y} )`,`( ${x} , ${y} )`,`( 0 , 0 )`])},
 ()=>{const x=NZ(-4,4),y=NZ(-4,4),k=R(0,1);return mc(`In the opposite figure : the projection of the point A on the ${k?'y':'x'}-axis is`,k?`( 0 , ${y} )`:`( ${x} , 0 )`,[k?`( ${x} , 0 )`:`( 0 , ${y} )`,`( ${y} , ${x} )`,`( 0 , 0 )`],fGrid([{n:'A',x,y}],{px:!k,py:!!k}))},
 ()=>{const a=R(-4,1),b=a+R(2,5),y=NZ(-4,4);return mc(`In the opposite figure : the length of the line segment AB equals`,`${b-a} units`,[`${b+a>0?b+a:b-a+1} units`,`${b-a+1} units`,`${Math.abs(y)} units`],fGrid([{n:'A',x:a,y},{n:'B',x:b,y}]))},
 ()=>{const x=NZ(-4,4),a=R(-4,1),b=a+R(2,5);return mc(`The length of the line segment AB where A ( ${x} , ${a} ) and B ( ${x} , ${b} ) equals`,`${b-a} units`,[`${Math.abs(a+b)} units`,`${b-a+1} units`,`${Math.abs(x)} units`])},
 ()=>{const a=R(-9,-1),b=R(1,9),y=NZ(-9,9);return mc(`The length of the line segment AB where A ( ${a} , ${y} ) and B ( ${b} , ${y} ) equals`,`${b-a} units`,[`${b+a>0?b+a:Math.abs(a+b)+1} units`,`${b-a+1} units`,`${Math.abs(y)} units`])},
 ()=>{const w=R(2,6),h=R(2,4),x0=R(-4,-1),y0=R(-3,0);if(x0+w>5||y0+h>5)return;const pts=[{n:'A',x:x0,y:y0,dx:-10,dy:10},{n:'B',x:x0+w,y:y0,dx:10,dy:10},{n:'C',x:x0+w,y:y0+h,dx:10,dy:-10},{n:'D',x:x0,y:y0+h,dx:-10,dy:-10}];return mc('In the opposite figure : the area of the rectangle ABCD equals ...... square units',w*h,[2*(w+h),w+h,w*h+w],fGrid(pts,{poly:[0,1,2,3]}))},
 ()=>{const b=R(2,4),h=R(2,4),s=R(1,2),x0=R(-4,-2),y0=R(-3,0);if(x0+b+s>5||y0+h>5)return;const pts=[{n:'C',x:x0,y:y0,dx:-10,dy:10},{n:'D',x:x0+b,y:y0,dx:10,dy:10},{n:'A',x:x0+b+s,y:y0+h,dx:10,dy:-10},{n:'B',x:x0+s,y:y0+h,dx:-10,dy:-10}];return mc('In the opposite figure : the area of the parallelogram ABCD equals ...... square units',b*h,[(b+s)*h,2*(b+h),b*h+s],fGrid(pts,{poly:[0,1,2,3]}))},
 ()=>{const w=R(2,5),h=R(2,5),x0=R(-4,-1),y0=R(-4,-1);if(x0+w>5||y0+h>5)return;const pts=[{n:'A',x:x0,y:y0},{n:'B',x:x0+w,y:y0},{n:'C',x:x0+w,y:y0+h},{n:'D',x:x0,y:y0+h}];return mc('In the opposite figure : what is the type of the shape ABCD ?',w==h?'Square':'Rectangle',w==h?['Rectangle','Parallelogram','Trapezium']:['Square','Parallelogram','Trapezium'],fGrid(pts,{poly:[0,1,2,3]}))},
 ()=>{const k=R(-4,4),a=R(2,5),b=-a*k;return mc(`If the point ( ${E([a,'k'],[b,''])} , ${R(2,9)} ) lies on the y-axis , then k = ......`,k,[-k,k+1,k-1])},
 ()=>{const c=NZ(-9,9);return mc(`If the point ( ${R(2,9)} , k ${c<0?'−':'+'} ${Math.abs(c)} ) lies on the x-axis , then k = ......`,-c,[c,-c+1,0])},
 ()=>{const k=NZ(-9,9),z=R(0,1);return mc(`The point ${z?`( ${k} , 0 )`:`( 0 , ${k} )`} lies on the`,z?'x-axis':'y-axis',[z?'y-axis':'x-axis','first quadrant','origin'])},
 ()=>{const x=NZ(-9,9),y=NZ(-9,9),q=quad(x,y);return mc(`The point ( ${x} , ${y} ) lies in the ...... quadrant`,q,['First','Second','Third','Fourth'].filter(z=>z!=q))},
 ()=>{const x=NZ(-9,9),y=NZ(-9,9),k=R(0,1);return mc(`The distance of the point ( ${x} , ${y} ) from the ${k?'y':'x'}-axis is`,`${Math.abs(k?x:y)} units`,[`${k?y:x} units`,`${Math.abs(x)+Math.abs(y)} units`,`${Math.abs(x*y)} units`])}]],
];
const med=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};
const stemData=()=>{const n=R(9,13),s=new Set();while(s.size<n)s.add(R(10,59));return[...s].sort((a,b)=>a-b)};
const dset=()=>{const n=R(9,13),v=[];for(let i=0;i<n;i++)v.push(R(1,9));return v};
const T3=[
// ===================== UNIT 4 =====================
['Unit 4 · Statistics','Organizing Data',[
 bank([['Which of the following is suitable for representing categorical data ?','Bar graph',['Histogram','Stem-and-leaf plot','Box plot']],['Which of the following charts does not display the actual data ?','Histogram',['Dot plot','Stem-and-leaf plot','Table of the data']],['Which of the following displays every value of the data ?','Stem-and-leaf plot',['Histogram','Bar graph','Pie chart']],['The graph used to show how many times each value occurs on a number line is the','dot plot',['histogram','pie chart','bar graph']]]),
 ()=>{const v=stemData(),i=R(0,v.length-1),k=R(0,3);const q=[['How many values are there in the data ?',v.length],['What is the smallest value ?',v[0]],['What is the largest value ?',v[v.length-1]],['What is the range of the data ?',v[v.length-1]-v[0]]][k];return mc(`The opposite stem-and-leaf plot represents the ages of some teachers. ${q[0]}`,q[1],[q[1]+1,q[1]+R(2,5),Math.max(1,q[1]-R(1,3))],tStem(v))},
 ()=>{const v=stemData();return mc('From the opposite stem-and-leaf plot , what is the median ?',N(med(v)),[N(med(v)+1),N(med(v)+R(2,4)),N(med(v)-1)],tStem(v))},
 ()=>{const v=stemData(),t=R(2,4)*10+5;return mc(`From the opposite stem-and-leaf plot , how many values are less than ${t} ?`,v.filter(x=>x<t).length,[v.filter(x=>x<t).length+1,v.filter(x=>x<t).length+2,Math.max(0,v.filter(x=>x<t).length-1)],tStem(v))},
 ()=>{const v=dset(),c={};v.forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c));if(Object.values(c).filter(x=>x==m).length>1)return;return mc('The opposite dot plot represents the marks of some students. What is the mode ?',Object.keys(c).find(k=>c[k]==m),[Math.max(...v),Math.min(...v),Math.round(sum(v)/v.length)],fDot(v))},
 ()=>{const v=dset(),x=P(v);return mc(`In the opposite dot plot , the frequency of ${x} is`,v.filter(y=>y==x).length,[v.filter(y=>y==x).length+1,v.filter(y=>y==x).length+2,Math.max(0,v.filter(y=>y==x).length-1)],fDot(v))},
 ()=>{const v=dset(),t=R(3,6);return mc(`In the opposite dot plot , how many values are greater than ${t} ?`,v.filter(y=>y>t).length,[v.filter(y=>y>t).length+1,v.filter(y=>y>t).length+2,Math.max(0,v.filter(y=>y>t).length-1)],fDot(v))},
 ()=>{const w=P([5,10]),s=R(1,4)*w,vals=Array.from({length:5},()=>R(2,16)),lab=Array.from({length:6},(_,i)=>s+i*w),i=R(0,4);return mc(`From the opposite histogram , the frequency of the interval ${lab[i]} − is`,vals[i],[vals[i]+1,vals[i]+3,Math.max(1,vals[i]-2)],fBar(lab,vals,{hist:true,ymax:16,step:4}))},
 ()=>{const w=P([5,10]),s=R(1,4)*w,vals=Array.from({length:5},()=>R(2,14)),lab=Array.from({length:6},(_,i)=>s+i*w);return mc('From the opposite histogram , the total number of values is',sum(vals),[sum(vals)+2,sum(vals)-1,sum(vals)+5],fBar(lab,vals,{hist:true,ymax:16,step:4}))},
 ()=>{const w=P([5,10]),s=R(1,4)*w,vals=Array.from({length:5},()=>R(2,14)),lab=Array.from({length:6},(_,i)=>s+i*w),m=Math.max(...vals);if(vals.filter(x=>x==m).length>1)return;const i=vals.indexOf(m);return mc('In the opposite histogram , which interval has the greatest frequency ?',`${lab[i]} − ${lab[i+1]}`,[0,1,2,3,4].filter(j=>j!=i).slice(0,3).map(j=>`${lab[j]} − ${lab[j+1]}`),fBar(lab,vals,{hist:true,ymax:16,step:4}))},
 ()=>{const f=Array.from({length:4},()=>R(2,15));return mc(`A frequency table has four categories with frequencies ${f.join(' , ')}. The total frequency is`,sum(f),[sum(f)+1,sum(f)-2,sum(f)+4])},
 ()=>{const l=R(0,5)*10,w=P([5,10,20]);return mc(`The class intervals are ${l} − , ${l+w} − , ${l+2*w} − . The class width is`,w,[w*2,w+l+1,w+5])},
 ()=>{const v=dset();return mc(`Data : ${v.join(' , ')}. The range is ......`,Math.max(...v)-Math.min(...v),[Math.max(...v),Math.min(...v),Math.max(...v)+Math.min(...v)])},
 ()=>{const v=dset();return mc(`Data : ${v.join(' , ')}. The median is ......`,N(med(v)),[N(med(v)+1),N(med(v)-1),N(Math.max(...v))])},
 ()=>{const g=R(1,5),e=R(1,4);return mc(`A tally chart shows ${g} full group${g>1?'s':''} of five and ${e} extra stroke${e>1?'s':''}. The frequency is ......`,5*g+e,[4*g+e,g+e,5*g+5*e])}]],
['Unit 4 · Statistics','Arithmetic Mean',[
 ()=>{const n=R(4,7),m=R(5,30),v=[];let s=0;for(let i=0;i<n-1;i++){const x=Math.max(1,m+R(-4,4));v.push(x);s+=x}const l=m*n-s;if(l<1)return;v.push(l);return mc(`The arithmetic mean of the values ${sh(v).join(' , ')} is ......`,m,[m+1,m-1,m+2])},
 ()=>{const n=R(4,40),m=R(5,30);return mc(`The mean of ${n} values is ${m}. The sum of the values is ......`,n*m,[n+m,m/n,n*m+n])},
 ()=>{const n=R(3,6),m=R(10,30),t=R(1,5);return mc(`The mean of ${n} numbers is ${m}. When the number ${m+(n+1)*t} is added , the new mean is ......`,m+t,[m,m+(n+1)*t,m+t*2])},
 ()=>{const m=R(12,20),n=4,g=m+R(1,3);return mc(`If the arithmetic mean of Magdy's marks in ${n} tests is ${m} , then what mark should Magdy have in the fifth test to have an average of ${g} across all tests ?`,g*5-m*n,[g*5-m*n+1,g*5-m*n-2,g+m])},
 ()=>{const f=R(2,5)*5,mean=R(3,9);return mc(`For a set of values : if Σf = ${f} and Σ ( f · X ) = ${f*mean} , then the mean X̄ = ......`,mean,[mean+1,f,f*mean])},
 ()=>{const m=R(10,40),f=R(2,6)*5;return mc(`For a set of values : if X̄ = ${m} and Σ ( f · X ) = ${m*f} , then what is the value of Σf ?`,f,[f*m,f+m,m])},
 ()=>{const v=stemData(),mean=sum(v)/v.length;return mc('From the opposite stem-and-leaf plot , the arithmetic mean is approximately',N(mean),[N(mean+1.5),N(mean-1.5),N(med(v)+0.5)].map(x=>x),tStem(v))},
 ()=>{const lab=['85','86','87','89','90'].map((x,i)=>String(+x)),fs=Array.from({length:5},()=>R(2,8)),xs=[85,86,87,89,90],mean=sum(fs.map((f,i)=>f*xs[i]))/sum(fs);return mc(`The opposite figure shows the marks of ${sum(fs)} students. What is the arithmetic mean of these marks ?`,N(mean),[N(mean+0.6),N(mean-0.7),N(88)],fBar(lab,fs,{ymax:8,step:2,xt:'Marks'}))},
 ()=>{const a=R(20,30),b=R(31,40);return mc(`Four numbers : the average of the first two numbers is ${a} and the average of the last two numbers is ${b}. What is the average of all four numbers ?`,N((a+b)/2),[N(a+b),N(b),N((a+b)/2+1)])},
 ()=>{const n=P([5,7,9,11,13,15]);return mc(`The mean of the first ${n} natural numbers is ......`,(n+1)/2,[n/2,n,(n-1)/2])},
 ()=>{const n=R(5,8),m=R(70,85),x=R(1,3)*5;return mc(`The arithmetic mean of the marks of ${n} students is ${m}. If the teacher removes the lowest mark , which of the following is true ?`,'The average increases',['The average decreases','The average does not change','The median decreases'])},
 ()=>{const x=R(2,6),a=R(2,5);const m=(x+3+x-4+2*x+5+6+x)/5;return mc(`If the arithmetic mean of the numbers : x + 3 , x − 4 , 2x + 5 , 6 , x is ${N(m)} , then x = ......`,x,[x+1,x-1,x+2])}]],
['Unit 4 · Statistics','Pie Charts',[
 ()=>{const t=P([20,24,30,36,40,45,60,72,90,120]),f=R(1,Math.floor(t/4));return mc(`In a pie chart for ${t} students , ${f} chose football. The central angle of its sector is ......`,`${f*360/t}°`,[`${f*100/t}°`,`${f*t}°`,`${360/f}°`])},
 ()=>{const q=P([5,10,15,20,25,30,40,45]);return mc(`A sector represents ${q} % of the data. Its central angle in a pie chart is ......`,`${q*3.6}°`,[`${q}°`,`${q*3}°`,`${q*4}°`])},
 ()=>{const t=P([36,40,45,60,72,90,120]),f=R(2,Math.floor(t/4)),a=f*360/t;return mc(`In a pie chart for ${t} people , a sector has central angle ${a}°. The number of people it represents is ......`,f,[a,t/f,f+2])},
 ()=>{const k=R(1,10),a=18*k;return mc(`A sector with central angle ${a}° represents what percent of the data ?`,`${5*k} %`,[`${a} %`,`${a/2} %`,`${5*k+5} %`])},
 ()=>{const a=R(60,120),b=R(50,100),c=R(40,80);if(a+b+c>=330)return;return mc(`A pie chart has three sectors of ${a}° , ${b}° and ${c}° and one more sector. The fourth sector measures ......`,`${360-a-b-c}°`,[`${180-a-b-c}°`,`${a+b+c}°`,`${360-a-b}°`])},
 ()=>{const pr=P([[25,25,30,20],[40,30,20,10],[50,20,20,10],[30,30,25,15],[45,25,20,10]]),nm=['Football','Swimming','Tennis','Chess'],t=P([40,60,80,100,200]),k=R(0,3);return mc(`The opposite pie chart shows the favourite sports of ${t} students. How many students chose ${nm[k]} ?`,t*pr[k]/100,[t*pr[(k+1)%4]/100,t*pr[k]/10,t*pr[k]/100+5],fPie(pr.map((v,i)=>({v,l:nm[i][0]+' '+v+'%'}))))},
 ()=>{const pr=P([[90,120,60,90],[72,108,144,36],[120,100,80,60],[60,90,120,90]]),nm=['A','B','C','D'],k=R(0,3);return mc(`In the opposite pie chart , the sector which has the greatest central angle represents`,nm[pr.indexOf(Math.max(...pr))],nm.filter((_,i)=>i!=pr.indexOf(Math.max(...pr))),fPie(pr.map((v,i)=>({v,l:nm[i]+' '+v+'°'}))))},
 ()=>{const a=P([90,120,60,100,80]),b=P([70,110,50,90]),c=P([60,40,50,30]),d=360-a-b-c;if(d<=20)return;return mc('In the opposite pie chart , the central angle of the sector D = ......',`${d}°`,[`${180-a-b-c>0?180-a-b-c:a}°`,`${a+b+c}°`,`${d+20}°`],fPie([{v:a,l:a+'°'},{v:b,l:b+'°'},{v:c,l:c+'°'},{v:d,l:'D'}]))},
 ()=>{const t=P([20,25,40,50,100]),f=R(1,t/5);return mc(`${f} out of ${t} students prefer math. The central angle of the math sector is ......`,`${N(f*360/t)}°`,[`${N(f*100/t)}°`,`${N(f*t)}°`,`${N(f*180/t)}°`])},
 ()=>{const a=P([90,45,72,120,60]);return mc(`In a pie chart , the sector of a central angle ${a}° represents what fraction of the data ?`,fh(a,360),[fh(a,180),fh(360,a),fh(a,100)])}]]
];

const ALL=[...T,...T2,...T3];
window.TOPICS=ALL.map(([unit,name,gens],i)=>({id:i,unit,name,
 qs(){r=rng(1000+i*77);const out=[],seen=new Set();for(let g=0;out.length<100&&g<8000;g++){const q=gens[g%gens.length]();if(!q)continue;const k=q.q+q.fig;if(seen.has(k))continue;seen.add(k);out.push(q)}return out}}));
})();
