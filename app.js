/* Units are feet. World frame: x runs along the ranch house, y is 90 degrees left of it.
   GEO.ang is the direction of "map east" relation: grid east = (cos A, -sin A) in this frame. */
{
const $=s=>document.querySelector(s),cv=$('#cv'),g=cv.getContext('2d'),side=$('#side'),R=Math.PI/180;
const A=GEO.ang*R,EA=[Math.cos(A),-Math.sin(A)],SO=[-Math.sin(A),-Math.cos(A)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),add=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k],same=(p,q)=>dist(p,q)<.04;
const ft=v=>{let i=Math.round(Math.abs(v)*12);return(v<0?'-':'')+Math.floor(i/12)+"' "+i%12+'"'};
const parse=t=>{const m=String(t).trim().match(/^(\d*\.?\d+)\s*(?:'|ft|\s)?\s*(\d*\.?\d+)?\s*(?:"|in)?$/);return m?+m[1]+(m[2]?+m[2]/12:0):NaN};
const area=P=>{let s=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];s+=p[0]*q[1]-q[0]*p[1]});return s/2};
const inside=(p,P)=>{let c=false;P.forEach((a,i)=>{const b=P[(i+1)%P.length];if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c});return c};
const onSeg=(p,a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],l=d[0]**2+d[1]**2||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/l));return{t,q:add(a,d,t),d:dist(p,add(a,d,t))}};
const mid=P=>{let x=0,y=0,w=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],k=p[0]*q[1]-q[0]*p[1];x+=(p[0]+q[0])*k;y+=(p[1]+q[1])*k;w+=3*k});return w?[x/w,y/w]:P[0]};
const id=()=>Math.random().toString(36).slice(2,9);
// smallest gap between two outlines
const gap=(P,Q)=>{let m={d:1e9};for(const[U,V]of[[P,Q],[Q,P]])for(const p of U)V.forEach((a,i)=>{const o=onSeg(p,a,V[(i+1)%V.length]);if(o.d<m.d)m={d:o.d,a:p,b:o.q}});if(P.some(p=>inside(p,Q))||Q.some(p=>inside(p,P)))m.d=0;return m};

const BLD=[{k:'long',n:'Ranch house',P:GEO.house,W:ROOMS.ranchC,rot:0},{k:'tall',n:'Barn',P:GEO.barn,W:ROOMS.barnC,rot:Math.atan2(4.18,43.85)}];
const CAT={room:[['Queen bed',5,6.7,2],['Twin bed',3.2,6.3,2],['Sofa',7,3,2.7],['Armchair',3,3,2.7],['Dining table',6,3.2,2.5],['Chair',1.6,1.6,2.8],['Desk',5,2.5,2.5],['Bookcase',3,1,7],['Bookshelf',6,2,5],['Café table',2.5,2.5,2.5],['Coffee counter',6,2.2,3.5],['Choir stalls',10,2,3.2],['Altar',5,2.5,3.2],['Lectern',2,1.6,3.8],['Kneeler',2,1.6,2.8],['Cross',1.8,.5,7],['Dresser',5,1.6,2.7],['Counter',6,2.1,3],['Island',5,3,3],['Fridge',3,2.5,5.8],['Range',2.5,2.2,3],['Kitchen sink',2.75,2.1,3],['Hand sink',1.4,1.3,3],['Prep sink',4,2,3],['3-bay sink',8,2.3,3],['Mop sink',2,2,1.2],['Toilet',1.6,2.4,2.5],['Vanity',3,1.8,2.8],['Bathtub',5,2.6,1.8],['Shower',3,3,6.7],['Washer',2.3,2.5,3.2],['Dryer',2.3,2.5,3.2],['Stairs',3,11,4],['Fireplace',5,2,4],['Water heater',1.9,1.9,5]],
yard:[['Raised bed',8,4,1.2],['Garden plot',16,12,.3],['Potting shed',10,8,8],['Shed',12,10,10],['Compost bin',4,4,3.5],['Rain barrel',2,2,3],['Patio',12,10,.2],['Café set',6,6,2.9],['Smoker',5,2.2,4.8],['Grass',12,12,.05],['Sitting area',8,8,2.6],['Path',16,3,.1],['Fruit tree',10,10,11],['Picnic table',6,5,2.5],['Fire pit',4,4,1],['Yurt',20,20,12],['Solar panels',26,10.5,3],['Bike rack',6,2,3],['Car space',18,8.5,.1]]};
const COL={'Raised bed':'#7c5a3a','Garden plot':'#6e5638','Path':'#c9b48d','Patio':'#b9b2a4','Fruit tree':'#5d8f3e','Compost bin':'#6b4f35','Rain barrel':'#3f6f8f','Potting shed':'#a08a6a',Shed:'#b0a48e','Café set':'#b08a5e',Smoker:'#2f2f31',Grass:'#7f9f55','Sitting area':'#8a6a48','Fire pit':'#555','Car space':'#7a7a7a','Solar panels':'#1f3355',Yurt:'#e9dfc8',Bookcase:'#8a6a48',Bookshelf:'#8a6a48','Coffee counter':'#7b5a3e','Pastry case':'#bcd3d8','Coffee machine':'#2d2d30',Samovar:'#c29a4a','Hand press':'#9aa0a4','Choir stalls':'#7b5a3e',Altar:'#d8cdb8',Lectern:'#7b5a3e',Kneeler:'#7b5a3e',Cross:'#5a3f2a',Deck:'#a98a68',Rug:'#d9ccb0'};
const GHP={'Nominal 6 × 16 ft':[16,6,7],'Dextrus 6 × 16 (74.8 × 194.9 in)':[16.24,6.23,6.56],'Snap & Grow 6 × 16 (75.6 × 196.8 in)':[16.4,6.3,6.88]};

/* ---------- plan state ---------- */
const shell=P=>{const n=P.length,s=Math.sign(area(P)),o=.25,q=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],u=[(p[0]-a[0])/dist(a,p),(p[1]-a[1])/dist(a,p)],v=[(b[0]-p[0])/dist(b,p),(b[1]-p[1])/dist(b,p)],n1=[-u[1]*s*o,u[0]*s*o],n2=[-v[1]*s*o,v[0]*s*o];return[p[0]+n1[0]+n2[0],p[1]+n1[1]+n2[1]].map(x=>Math.round(x*1000)/1000)});return q.map((p,i)=>({id:id(),a:p,b:q[(i+1)%n].slice(),t:.5}))};
const SOLAR=()=>({id:'solar',k:'Solar panels',n:'Solar panels',x:14,y:53,rot:45.4,w:26,d:9.2,h:3});
const BEDS=()=>[62,68,74].map((x,i)=>({id:'bed'+i,k:'Raised bed',n:'Garden bed '+(i+1),x,y:3,w:8,d:4,h:1.2,rot:90}));
// two sheds that stand on the lot: sizes from 2015 lidar points, matched to the owner's marked-up photo
const SHEDS=()=>[{id:'shedw',k:'Shed',n:'Wood shed',x:75.2,y:81.5,w:29.7,d:18,h:10.3,rot:0},{id:'shedc',k:'Shed',n:'Cement shed',x:82.5,y:25,w:15,d:12,h:10,rot:18}];
// planned drive and parking: the owner's route, laid out as a 12 ft drive with a 24 ft aisle and six 9 x 18 ft spaces
const DRIVE=[[-71,-37],[-80,-8],[-80,77],[57,77]],LOT=[[-51,62],[-27,62],[-27,72.5],[-51,72.5]],RACKS=[0,1,2,3,4].map(k=>-47+4*k);
// two bikes lean on each hoop; [x, which way it faces]
const BIKES=RACKS.flatMap((x,k)=>k===3?[[x-.7,1]]:k===4?[]:[[x-.7,1],[x+.7,-1]]);
const bikeRods=f=>{RACKS.forEach(x=>{const h=[[x,65.7,0],[x,65.7,2.4],[x,66.1,2.8],[x,67.9,2.8],[x,68.3,2.4],[x,68.3,0]];h.slice(1).forEach((p,i)=>f(h[i],p,'#4c5358',.17))});BIKES.forEach(([x,d],n)=>{const P=(u,z)=>[x,67+u*d,z],c=['#a8402f','#2f5f86','#3f6f4a','#c08a2e'][n%4],B=P(-.15,.95),S=P(-.45,2.45),H=P(1.05,2.5),R=P(-1.7,1.1),F=P(1.7,1.1);for(const w of[-1.7,1.7])for(let k=0;k<12;k++){const q=t=>P(w+1.05*Math.cos(t*Math.PI/6),1.1+1.05*Math.sin(t*Math.PI/6));f(q(k),q(k+1),'#26282a',.13)}[[R,B],[B,S],[S,H],[H,B],[R,S],[H,F]].forEach(e=>f(e[0],e[1],c,.12));f(P(-.75,2.85),P(-.2,2.85),'#26282a',.28);const b=P(.95,3.1);f(H,b,c,.12);f([b[0]-.75,b[1],b[2]],[b[0]+.75,b[1],b[2]],'#26282a',.12)})};
const ROAD=(hw=5)=>{const o=[DRIVE[0]],cut=(b,a,r)=>{const L=dist(a,b);return[b[0]+(a[0]-b[0])/L*r,b[1]+(a[1]-b[1])/L*r]};DRIVE.slice(1,-1).forEach((b,i)=>{const p=cut(b,DRIVE[i],i?24:12),q=cut(b,DRIVE[i+2],i?24:12);for(let k=0;k<=10;k++){const t=k/10;o.push([0,1].map(j=>(1-t)*(1-t)*p[j]+2*t*(1-t)*b[j]+t*t*q[j]))}});o.push(DRIVE[DRIVE.length-1]);const side=w=>o.map((p,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)],L=dist(a,b);return[p[0]-(b[1]-a[1])/L*w,p[1]+(b[0]-a[0])/L*w]});return[...side(hw),...side(-hw).reverse()]};
// footpath the owner asked for: straight back from the middle of the barn, then over to the yurts
// retaining wall on the lot-line side of the drive, 1.2 ft thick; height is not known yet
const WALL=(()=>{const f=w=>{const o=ROAD(w);return o.slice(0,o.length/2).filter(p=>p[1]>3&&p[0]<-72)};return[f(5.2),f(6.4)]})();
const TRAIL=(()=>{const o=[[-39,82]],a=[-39,215],b=[-39,300],c=[-126,421];for(let k=0;k<=16;k++){const t=k/16;o.push([0,1].map(j=>(1-t)*(1-t)*a[j]+2*t*(1-t)*b[j]+t*t*c[j]))}return o.concat([[-131,438],[-144,461]])})();
const STONE=(()=>{let a=7;const r=()=>(a=a*16807%2147483647)/2147483647,o=[],R=ROAD();while(o.length<900){const p=[-90+r()*150,-40+r()*146];if(inside(p,LOT)||inside(p,R))o.push([p,.18+r()*.22,r()<.5?'#d8d1c2':'#8f8879'])}return o})();
// outdoor seating the owner already has: tables by the ranch's end door, sitting area on the deck at the barn's sliding door (exact places are a guess)
const SEATS=()=>[{id:'lawn',k:'Grass',n:'Grass',x:-7,y:10,w:12,d:24,h:.05,rot:0},...[10,18].map((y,i)=>({id:'seat'+i,k:'Café set',n:'Ranch table '+(i+1),x:-6.5,y,w:6,d:6,h:2.9,rot:45})),{id:'smoker',k:'Smoker',n:'Smoker',x:-11.2,y:1.8,w:5,d:2.2,h:4.8,rot:90},{id:'deckw',k:'Deck',n:'Barn deck',x:-65.782,y:39.393,w:10.3,d:30,h:.3,rot:5.445},{id:'sit0',k:'Sitting area',n:'Sitting area',x:-65,y:33,w:8,d:8,h:2.6,rot:50.4}];
const addSeats=p=>{const m=p.yard.find(q=>q.id==='smoker');if(m&&m.x===-10&&m.y===1.5&&!m.rot)Object.assign(m,{x:-11.2,y:1.8,rot:90});if(!p.os){p.os=1;if(!p.yard.some(q=>/^(Café set|Sitting area)$/.test(q.k)))p.yard.push(...SEATS())}return p};
// plans saved before the sheds were added: add them, and move the panels and beds only if they were never touched
const addSheds=p=>{if(p.sh)return p;p.sh=1;if(!p.yard.some(q=>q.k==='Shed'))p.yard.push(...SHEDS());const a=p.yard.find(q=>q.id==='solar'),z=ROOMS.solar;if(a&&a.x===z.x&&a.y===z.y&&a.w===26&&a.d===10.5)Object.assign(a,SOLAR());const b=BEDS().map((n,i)=>[p.yard.find(q=>q.id===n.id),n,[10,20,30][i]]);if(b.every(([q,,x])=>q&&q.x===x&&q.y===47&&q.w===8&&q.d===4))b.forEach(([q,n])=>Object.assign(q,n));return p};
// earlier versions drew suggested walkways: take them off every plan, and add the panels once
const noWalks=p=>{p.yard=p.yard.filter(q=>!(/^walk[123]$/.test(q.id)&&q.n==='New walkway'));if(!p.sv){if(!p.yard.some(q=>q.k==='Solar panels'))p.yard.push(SOLAR());p.sv=1}return p};
const YURTS=()=>[[-150,470],[-140,428]].map(([x,y],i)=>({id:'yurt'+i,k:'Yurt',n:'Yurt '+(i+1),x,y,w:20,d:20,h:12,rot:0}));
// plans saved with the greenhouse closer to the parking: move it back and add the yurts, only where nothing was touched
const moveBack=p=>{const i=p.yard.find(q=>q.k==='Greenhouse'),w=p.yard.filter(q=>/^walk[12]$/.test(q.id)).map(q=>[q.x,q.y,q.w,q.rot]).join('|');if(i&&i.x===-8&&i.y===24&&i.rot===75&&w==='-13.2,26.2,19.5,75|-3.75,36.6,15.6,3'){const{x,y,rot}=SUN.spots[0];Object.assign(i,{x,y,rot});}if(!p.yv){if(!p.yard.some(q=>q.k==='Yurt'))p.yard.push(...YURTS());p.yv=1}return p};
// plans saved before the greenhouse moved between the buildings: shift it only if it was never touched
const moveUp=p=>{const i=p.yard.find(q=>q.k==='Greenhouse');if(i&&i.x===-12&&i.y===15&&i.rot===90&&!p.yard.some(q=>q.id==='walk1')){const{x,y,rot}=SUN.spots[0];Object.assign(i,{x,y,rot})}return moveBack(p)};
// plans saved before the measured rooms existed: swap them in only if nothing indoors was ever drawn
const bare=f=>JSON.stringify([f.walls.map(w=>[w.a,w.b,w.t]),f.ops.length,f.items.length,f.names.length]);
const oldFloors=()=>[[...shell(GEO.house),...shell(GEO.barn)],shell(GEO.barn),[]].map(walls=>({walls,ops:[],items:[],names:[]}));
const getRooms=p=>{const o=oldFloors();if(p.floors.length===3&&p.floors.every((f,i)=>bare(f)===bare(o[i])))p.floors=ROOMS.floors();p.fp=2;return p};
const fresh=()=>{const sp=SUN.spots[0];return ROOMS.swapCafe({v:1,cm:1,gap:1,yv:1,sv:1,sh:1,os:1,fp:2,floors:ROOMS.floors(),
yard:[{id:'gh',k:'Greenhouse',n:'Greenhouse',x:sp.x,y:sp.y,w:16.24,d:6.23,h:6.56,rot:sp.rot},...BEDS(),...YURTS(),SOLAR(),...SHEDS(),...SEATS()],crops:{}})};
let plan,ups=[],downs=[],fl=0,mode='yard',tool='sel',sel=null,bld=0,season='summer',zone=null,lot='bridge',how='walk',chain=null,typed='',hov=null,meas=[],dims=true,sunOn=false,menuOn=false,imgK='2021',nudge=[0,0],drag=null;
try{plan=JSON.parse(localStorage.getItem('stover-plan'))}catch{}
const stored=!!plan;const okPlan=p=>p&&p.v===1&&Array.isArray(p.floors)&&p.floors.length>0&&Array.isArray(p.yard);if(!okPlan(plan))plan=fresh();else if(!plan.gap){moveUp(plan)}plan.gap=1;plan.crops??={};if(!plan.fp)getRooms(plan);else if(plan.fp===1)ROOMS.fillRanch(plan);moveBack(plan);const upd=p=>{noWalks(p);addSheds(p);addSeats(p);ROOMS.openKitchen(p);p.floors[0]=ROOMS.oneDoor(p.floors[0]);if(!p.cm){if(p.hk)ROOMS.machines(p);p.cm=1}return ROOMS.noStove(p)};upd(plan);
const store=()=>{try{localStorage.setItem('stover-plan',JSON.stringify(plan))}catch{hint('Could not save in this browser. Use Save plan.')}};
const mark=()=>{ups.push(JSON.stringify(plan));if(ups.length>150)ups.shift();downs=[]};
const tidy=()=>plan.floors.forEach(f=>f.ops.forEach(o=>{const w=f.walls.find(w=>w.id===o.wall);if(!w)return;const L=dist(w.a,w.b);o.w=Math.min(o.w,L);o.pos=Math.max(o.w/2,Math.min(L-o.w/2,o.pos))}));
const done=()=>{tidy();store();panel();draw()};
const step=(a,b)=>{if(!a.length)return;b.push(JSON.stringify(plan));plan=JSON.parse(a.pop());sel=null;chain=null;fl=Math.min(fl,plan.floors.length-1);done()};
const F=()=>plan.floors[fl],GH=()=>plan.yard.find(i=>i.k==='Greenhouse');
const corners=(i,gr=0)=>{const c=Math.cos(i.rot*R),s=Math.sin(i.rot*R),w=i.w/2+gr,d=i.d/2+gr;return[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,y])=>[i.x+x*c-y*s,i.y+x*s+y*c])};
const loc=(i,x,y)=>{const c=Math.cos(i.rot*R),s=Math.sin(i.rot*R);return[i.x+x*c-y*s,i.y+x*s+y*c]};

/* ---------- lidar sun data ---------- */
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const SG=Object.fromEntries(Object.entries(SUN.s).map(([k,v])=>[k,un(v)])),SZ=un(SUN.z),SH=un(SUN.h);
const cell=(p)=>{const i=Math.floor((p[0]-SUN.x)/SUN.c),j=Math.floor((p[1]-SUN.y)/SUN.c);return i<0||j<0||i>=SUN.nx||j>=SUN.ny?-1:j*SUN.nx+i};
const under=(it,a,k)=>{let v=[];for(let x=-it.w/2+.5;x<it.w/2;x++)for(let y=-it.d/2+.5;y<it.d/2;y++){const c=cell(loc(it,x,y));if(c<0)return null;v.push(a[c]/k)}return v};
const sunOf=(it,s)=>{const v=under(it,SG[s],15);return v&&v.length?v.reduce((a,b)=>a+b)/v.length:null};
const TREES=[];for(let j=4;j<SUN.ny-4;j++)for(let i=4;i<SUN.nx-4;i++){const h=SH[j*SUN.nx+i];if(h<44)continue;let top=true;for(let a=-4;a<=4&&top;a++)for(let b=-4;b<=4;b++){const q=SH[(j+a)*SUN.nx+i+b];if(q>h||(q===h&&(a<0||(a===0&&b<0)))){top=false;break}}const p=[SUN.x+(i+.5)*SUN.c,SUN.y+(j+.5)*SUN.c];if(top&&BLD.every(b=>gap([p],b.P).d>4))TREES.push({p,h:h/2})}
const heat={};for(const k in SG){const c=document.createElement('canvas');c.width=SUN.nx;c.height=SUN.ny;const x=c.getContext('2d'),m=x.createImageData(SUN.nx,SUN.ny);SG[k].forEach((v,i)=>{const t=Math.min(1,v/15/9);m.data.set([40+215*Math.min(1,t*1.5),30+190*t,110*(1-t),v?165:0],i*4)});x.putImageData(m,0,0);heat[k]=c}

/* ---------- rooms: trace faces of the wall graph ---------- */
let rc={k:''};
const rooms=()=>{const key=fl+JSON.stringify(F().walls);if(rc.k===key)return rc.v;
const W=F().walls,N=new Map,E=new Map,kk=p=>Math.round(p[0]*10)+','+Math.round(p[1]*10);
const node=p=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const q=(Math.round(p[0]*10)+a)+','+(Math.round(p[1]*10)+b);if(N.has(q)&&dist(N.get(q).p,p)<.12)return q}const q=kk(p);N.set(q,{p,o:new Set});return q};
W.forEach(w=>{const L=dist(w.a,w.b);if(L<.05)return;const cut=[0,1];W.forEach(v=>{if(v===w)return;for(const e of[v.a,v.b]){const o=onSeg(e,w.a,w.b);if(o.d<.1)cut.push(o.t)}
const d1=[w.b[0]-w.a[0],w.b[1]-w.a[1]],d2=[v.b[0]-v.a[0],v.b[1]-v.a[1]],D=d1[0]*d2[1]-d1[1]*d2[0];if(Math.abs(D)>1e-6){const r=[v.a[0]-w.a[0],v.a[1]-w.a[1]],t=(r[0]*d2[1]-r[1]*d2[0])/D,u=(r[0]*d1[1]-r[1]*d1[0])/D;if(t>0&&t<1&&u>0&&u<1)cut.push(t)}});
cut.sort((a,b)=>a-b);const P=cut.map(t=>node([w.a[0]+(w.b[0]-w.a[0])*t,w.a[1]+(w.b[1]-w.a[1])*t]));for(let i=1;i<P.length;i++)if(P[i]!==P[i-1]){N.get(P[i]).o.add(P[i-1]);N.get(P[i-1]).o.add(P[i]);E.set([P[i],P[i-1]].sort().join('|'),w.t)}});
for(let ch=true;ch;){ch=false;for(const[k,n]of N)if(n.o.size===1){const o=[...n.o][0];N.get(o).o.delete(k);n.o.clear();ch=true}}
const ang=(a,b)=>Math.atan2(N.get(b).p[1]-N.get(a).p[1],N.get(b).p[0]-N.get(a).p[0]),nx=new Map;
for(const[k,n]of N){const o=[...n.o].sort((a,b)=>ang(k,a)-ang(k,b));o.forEach((q,i)=>nx.set(q+'>'+k,k+'>'+o[(i+o.length-1)%o.length]))}
const seen=new Set,out=[];for(const s of nx.keys()){if(seen.has(s))continue;const path=[];let e=s;while(e&&!seen.has(e)){seen.add(e);path.push(e.split('>')[0]);e=nx.get(e)}
const P=path.map(k=>N.get(k).p);if(P.length<3||area(P)<2)continue;
const n=P.length,I=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],t1=(E.get([path[(i+n-1)%n],path[i]].sort().join('|'))||0)/2,t2=(E.get([path[i],path[(i+1)%n]].sort().join('|'))||0)/2,u=[(p[0]-a[0])/dist(a,p),(p[1]-a[1])/dist(a,p)],v=[(b[0]-p[0])/dist(b,p),(b[1]-p[1])/dist(b,p)],D=u[0]*v[1]-u[1]*v[0];
if(Math.abs(D)<.05)return add(p,[-u[1],u[0]],Math.max(t1,t2));const p1=add(p,[-u[1],u[0]],t1),p2=add(p,[-v[1],v[0]],t2),r=[p2[0]-p1[0],p2[1]-p1[1]];return add(p1,u,(r[0]*v[1]-r[1]*v[0])/D)});
out.push({P:I,A:area(I)})}
rc={k:key,v:out};return out};
const nameOf=r=>F().names.find(n=>inside(n.p,r.P));

/* ---------- view ---------- */
let W=0,H=0,V={x:0,y:25,s:4,rot:A,p:1},anim=null;
const w2s=(x,y,z=0)=>{const c=Math.cos(V.rot),s=Math.sin(V.rot),X=(x-V.x)*c-(y-V.y)*s,Y=(x-V.x)*s+(y-V.y)*c;return[W/2+X*V.s,H/2-(Y*V.p+z*Math.sqrt(1-V.p*V.p))*V.s]};
const s2w=(a,b)=>{const c=Math.cos(V.rot),s=Math.sin(V.rot),X=(a-W/2)/V.s,Y=(H/2-b)/V.s/V.p;return[V.x+X*c+Y*s,V.y-X*s+Y*c]};
const go=t=>{const f={...V},t0=performance.now();t={...V,...t};while(t.rot-f.rot>Math.PI)t.rot-=2*Math.PI;while(t.rot-f.rot<-Math.PI)t.rot+=2*Math.PI;cancelAnimationFrame(anim);
if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden){V=t;draw();return}
const k=n=>{const e=Math.min(1,(n-t0)/650),q=e*e*(3-2*e);for(const a of['x','y','rot','p'])V[a]=f[a]+(t[a]-f[a])*q;V.s=f.s*(t.s/f.s)**q;draw();if(e<1)anim=requestAnimationFrame(k)};anim=requestAnimationFrame(k)};
const fit=(P,rot,pad=.82)=>{const c=Math.cos(rot),s=Math.sin(rot),X=P.map(p=>p[0]*c-p[1]*s),Y=P.map(p=>p[0]*s+p[1]*c),a=Math.min(...X),b=Math.max(...X),d=Math.min(...Y),e=Math.max(...Y),mx=(a+b)/2,my=(d+e)/2;return{x:mx*c+my*s,y:-mx*s+my*c,rot,s:Math.min(W/(b-a),H/(e-d))*pad}};
const setMode=(m,mv=true)=>{menuOn=m==='cafe';if(menuOn){m='house';bld=1;fl=0}mode=m;tool='sel';chain=null;sel=null;meas=[];zone=null;
if(mv)go(m==='park'?fit([...GEO.house,...GEO.lots.filter(l=>l.k==='bridge'||l.k==='rocks'||l.k===lot).flatMap(l=>[...l.p,...l.walk.p])],A):m==='yard'?fit([...GEO.house,...GEO.barn,...SUN.pad,...corners(GH()||{x:0,y:20,w:1,d:1,rot:0}),...DRIVE,...LOT,[92,92]],A,.8):m==='house'?fit(BLD[bld].P,-BLD[bld].rot,.78):fit(corners(GH()||{x:0,y:20,w:16,d:6,rot:0}),-(GH()?.rot||0)*R,.72));
if(m==='gh'&&GH())sel={t:'yard',id:GH().id};panel();draw()};

/* ---------- drawing ---------- */
const poly=(P,fill,st,lw=1,close=true)=>{g.beginPath();P.forEach((p,i)=>{const q=w2s(p[0],p[1],p[2]||0);i?g.lineTo(...q):g.moveTo(...q)});if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
const circ=(x,y,r,n=18)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n)]);
let taken=[];const text=(t,p,o={})=>{const q=o.s?p:w2s(p[0],p[1],o.z||0);g.font=`${o.b?600:500} ${o.f||13}px "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif`;
if(o.nc){const w=g.measureText(t).width/2+4,y=q[1]+(o.dy||0),b=[q[0]-w,y-10,q[0]+w,y+10];if(taken.some(k=>b[0]<k[2]&&b[2]>k[0]&&b[1]<k[3]&&b[3]>k[1]))return false;taken.push(b)}g.textAlign='center';g.textBaseline='middle';String(t).split('\n').forEach((l,i,a)=>{const y=q[1]+(i-(a.length-1)/2)*(o.f||13)*1.25+(o.dy||0);if(o.halo!==0){g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle=o.halo||'#fffd';g.strokeText(l,q[0],y)}g.fillStyle=o.c||'#1c1a17';g.fillText(l,q[0],y)})};
const pic=(im,o,ex,ey)=>{const a=w2s(...o),b=w2s(...add(o,ex)),c=w2s(...add(o,ey));g.save();g.transform(b[0]-a[0],b[1]-a[1],c[0]-a[0],c[1]-a[1],a[0],a[1]);g.drawImage(im,0,0);g.restore()};
const IM={};for(const k of['park','2021','2025']){IM[k]=new Image;IM[k].onload=()=>draw();IM[k].src=AERIAL[k]}
const aerial=(k,n=[0,0])=>{const im=IM[k];if(!im.complete||!im.width)return;const[x,y,w,h]=GEO.img[k],o=add(add([x,y],EA,n[0]),SO,-n[1]);pic(im,o,EA.map(v=>v*w/im.width),SO.map(v=>v*h/im.height))};
const opPts=(o,w)=>{const L=dist(w.a,w.b),u=[(w.b[0]-w.a[0])/L,(w.b[1]-w.a[1])/L],n=[-u[1],u[0]],c=add(w.a,u,o.pos);return{u,n,c,a:add(c,u,-o.w/2),b:add(c,u,o.w/2),t:w.t/2}};
const zonesOf=i=>{const o=[];for(const s of[-1,1])for(let k=0;k<7;k++)o.push({s,k,x:-i.w/2+1.3+k*2,y:s*(i.d/2-1.15)});return o};
// the side of the greenhouse nearer true north gets the tall crops
const northSide=i=>{const a=loc(i,0,0),b=loc(i,0,1);return((b[0]-a[0])*-SO[0]+(b[1]-a[1])*-SO[1])>=0?1:-1};
const cropAt=(i,z)=>{const S=SEASONS[season],o=plan.crops[season+z.s+z.k];if(o&&CROPS[o])return o;const b=z.s===northSide(i),c=(b?S.back:S.front)[z.k],h=sunOf(i,S.sun);return h!=null&&h<CROPS[c].min?(season==='summer'?'chard':'lettuce'):c};
const plants=(z,c)=>{const n=CROPS[c].per;if(!n)return[];const a=Math.ceil(Math.sqrt(n)),b=Math.ceil(n/a),o=[];for(let i=0;i<n;i++)o.push([z.x-1+(i%a+.5)*2/a,z.y-1+(Math.floor(i/a)+.5)*2/b,.85/a]);return o};
const cells=i=>{const c=Math.max(1,Math.round(i.w/3.72)),r=Math.max(1,Math.round(i.d/5.3)),o=[];for(let a=0;a<c;a++)for(let b=0;b<r;b++)o.push([[a,b],[a+1,b],[a+1,b+1],[a,b+1]].map(([x,y])=>[-i.w/2+x*i.w/c,-i.d/2+y*i.d/r]));return o};
const sym=(i,on)=>{const P=corners(i),gh=i.k==='Greenhouse',round=/tree|barrel|Café set|Sitting area|Fire |heater|tank|Yurt|Café table|Samovar|Hand press/.test(i.k),yard=plan.yard.includes(i);
if(gh){poly(P,V.s>9?'#efe9dc':'#dff1f3cc',on?'#b8321a':'#2b5f68',on?3:2);if(V.s>9){for(const s of[-1,1])poly([[-i.w/2+.3,s*(i.d/2-2.15)],[-i.w/2+14.3,s*(i.d/2-2.15)],[-i.w/2+14.3,s*(i.d/2-.15)],[-i.w/2+.3,s*(i.d/2-.15)]].map(p=>loc(i,...p)),'#5b4431','#3a2a1c',1);
if(V.p>.95&&V.s>14){faces=[];GH3D(i,ghTools(i,true));faces.sort((a,b)=>b.d-a.d).forEach(f=>f.f())}
zonesOf(i).forEach(z=>{const c=cropAt(i,z);if(V.p>.95&&V.s<=14)plants(z,c).forEach(p=>poly(circ(...loc(i,p[0],p[1]),p[2],V.s*p[2]>5?14:7),CROPS[c].c,'#0004',.6));if(zone&&zone.s===z.s&&zone.k===z.k)poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(d=>loc(i,z.x+d[0],z.y+d[1])),null,'#fff',3)});
for(const s of[-1,1])poly(circ(...loc(i,i.w/2-.95,s*(i.d/2-1.1)),.8),'#3f6f8f','#1d3a4c',1);
poly([loc(i,-i.w/2,-1.1),loc(i,-i.w/2,1.1)],null,'#fff',5,false);if(V.p>.9&&V.s>28)zonesOf(i).forEach(z=>text(CROPS[cropAt(i,z)].n.split(' ')[0],loc(i,z.x,z.y),{f:12,b:1,c:'#fff',halo:'#1c1a17cc'}))}}
else if(round)poly(circ(i.x,i.y,i.w/2,24),(COL[i.k]||'#d8d2c6')+(i.k==='Fruit tree'?'bb':''),on?'#b8321a':'#0007',on?3:1.2);
else{poly(P,COL[i.k]||(yard?'#b8ad99':'#e6dfd2'),on?'#b8321a':'#4a443b',on?3:1.2);
if(i.k==='Stairs')for(let k=1;k<12;k++)poly([loc(i,-i.w/2,-i.d/2+k*i.d/12),loc(i,i.w/2,-i.d/2+k*i.d/12)],null,'#4a443b',1,false);
if(/bed$/.test(i.k)&&!yard)for(const s of i.w>4?[-1,1]:[0])poly([[s*i.w/4-.9,i.d/2-1.5],[s*i.w/4+.9,i.d/2-1.5],[s*i.w/4+.9,i.d/2-.3],[s*i.w/4-.9,i.d/2-.3]].map(p=>loc(i,...p)),'#fff','#4a443b',1);
if(i.k==='Solar panels')cells(i).forEach(q=>poly(q.map(p=>loc(i,...p)),null,'#9fb4d6',.8));
if(i.k==='Raised bed'||i.k==='Garden plot')for(let x=-i.w/2+.8;x<i.w/2;x+=1.3)for(let y=-i.d/2+.8;y<i.d/2;y+=1.3)poly(circ(...loc(i,x,y),.42,8),'#6d9a45')}
if(V.s*Math.min(i.w,i.d)>(yard?26:18)&&V.p>.9&&!(gh&&V.s>9)){g.font='500 12px "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif';const X=P.map(p=>w2s(...p)[0]);if(yard||g.measureText(i.n).width<Math.max(...X)-Math.min(...X)-2)text(i.n,[i.x,i.y],{f:12,nc:yard?0:1})}};
/* solids for 3D */
let faces=[];const face=(P,fill,st)=>{const c=Math.cos(V.rot),s=Math.sin(V.rot),q=Math.sqrt(1-V.p*V.p);let d=0;P.forEach(p=>d+=((p[0]-V.x)*s+(p[1]-V.y)*c)*q-(p[2]||0)*V.p);faces.push({d:d/P.length,f:()=>poly(P,fill,st,.8)})};
const depth=p=>((p[0]-V.x)*Math.sin(V.rot)+(p[1]-V.y)*Math.cos(V.rot))*Math.sqrt(1-V.p*V.p)-(p[2]||0)*V.p;
const rod=(a,b,col,w)=>faces.push({d:(depth(a)+depth(b))/2-.02,f:()=>{g.lineCap='round';poly([a,b],null,col,Math.max(.6,w*V.s),false);g.lineCap='butt'}});
const ball=(p,r,col)=>faces.push({d:depth(p)-r,f:()=>{const[x,y]=w2s(...p),k=r*V.s;g.beginPath();g.arc(x,y,Math.max(.8,k),0,7);g.fillStyle=col;g.fill();if(k>2.5){g.beginPath();g.arc(x-k*.3,y-k*.35,k*.32,0,7);g.fillStyle='#ffffff99';g.fill()}}});
const ghTools=(i,top)=>({face,floor:(P,c,st)=>{face(P,c,st);faces[faces.length-1].d+=1e4},bar:rod,ball,loc,shade,s:V.s,top,zones:zonesOf(i),crop:z=>cropAt(i,z),plants});
const shade=(hex,k)=>{const n=parseInt(hex.slice(1,7),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
const box=(P,z0,z1,col,alpha,flat)=>{const n=P.length,cc=area(P)>0?P:[...P].reverse();cc.forEach((a,i)=>{const b=cc[(i+1)%n],an=Math.atan2(b[0]-a[0],-(b[1]-a[1])),k=.72+.2*Math.cos(an-2.2);const q=alpha||shade(col,k);if(!flat||i!==1&&i!==3)face([[...a,z0],[...b,z0],[...b,z1],[...a,z1]],q,flat?q:alpha?'#2b5f6888':'#0003')});face(cc.map(p=>[...p,z1]),alpha||col,flat?col:alpha?'#2b5f6888':'#0003')};
const gable=(P,e,r,wall,roof,al)=>{box(P,0,e,wall,al);const m1=[...add(P[0],[P[3][0]-P[0][0],P[3][1]-P[0][1]],.5),r],m2=[...add(P[1],[P[2][0]-P[1][0],P[2][1]-P[1][1]],.5),r],z=p=>[...p,e],st=al?'#2b5f68aa':'#0004';face([z(P[0]),z(P[1]),m2,m1],al||roof,st);face([z(P[3]),z(P[2]),m2,m1],al||shade(roof,.8),st);face([z(P[0]),z(P[3]),m1],al||shade(wall,.85),st);face([z(P[1]),z(P[2]),m2],al||shade(wall,.75),st)};
const solids=()=>{faces=[];if(mode==='yard')WALL[0].slice(1).forEach((p,i)=>{const n=Math.max(1,Math.round(dist(p,WALL[0][i])/5)),m=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=0;k<n;k++){const e=(j,t)=>m(WALL[j][i],WALL[j][i+1],t);box([e(0,k/n),e(0,(k+1)/n),e(1,(k+1)/n),e(1,k/n)],0,1.5,(i+k)%2?'#948d7f':'#a29b8c')}});if(mode==='yard'&&V.s>3)bikeRods(rod);const hs=mode==='house';
if(hs){for(const w of F().walls){const L=dist(w.a,w.b);if(L<.05)continue;const u=[(w.b[0]-w.a[0])/L,(w.b[1]-w.a[1])/L],n=[-u[1],u[0]],ops=F().ops.filter(o=>o.wall===w.id).sort((a,b)=>a.pos-b.pos);
const seg=(a,b,z0,z1,al)=>{const N=Math.max(1,Math.ceil((b-a)/2));for(let i=0;i<N;i++){const p=add(w.a,u,a+(b-a)*i/N),q=add(w.a,u,a+(b-a)*(i+1)/N);if(b-a>.01)box([add(p,n,-w.t/2),add(q,n,-w.t/2),add(q,n,w.t/2),add(p,n,w.t/2)],z0,z1,'#efe9dd',al,i>0&&i<N-1)}};let x=0;
for(const o of ops){const a=Math.max(x,o.pos-o.w/2),b=Math.min(L,o.pos+o.w/2);seg(x,a,0,8);seg(a,b,6.8,8);if(o.k==='window'){seg(a,b,0,3);seg(a,b,3,6.8,'#9cc9dc88')}if(o.k==='slider')seg(a,b,0,6.8,'#9cc9dc88');x=b}seg(x,L,0,8)}
F().items.forEach(i=>{const n0=faces.length;if(i.k==='Stairs'&&i.d>6)for(let k=0;k<12;k++)box([[-1,k],[1,k],[1,k+1],[-1,k+1]].map(([a,b])=>loc(i,a*i.w/2,-i.d/2+b*i.d/12)),0,(k+1)*.66,'#cdbfa6');else if(i.k==='Cross'){const b=(w,z0,z1)=>box([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>loc(i,a*w/2,c*.15)),z0,z1,COL.Cross);b(.35,0,i.h);b(i.w,i.h*.7,i.h*.7+.35)}
else if(i.k==='Coffee machine'){const q=(x,y,w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>loc(i,x+a,y+b)),z=i.z||0,w=i.w/2,d=i.d/2;box(q(0,.2,w,d-.2),z,z+i.h,'#2d2d30');box(q(0,-d+.2,w*.9,.2),z,z+.14,'#8f9498');box(q(0,-d+.28,w*.45,.12),z+.45,z+.8,'#b9bdc0')}
else if(i.k==='Samovar'||i.k==='Hand press'){const z=i.z||0,h=i.h,r=i.w/2,sm=i.k==='Samovar',c=COL[i.k];for(const[f,a,b,m]of sm?[[.5,0,.1,.8],[.25,.1,.25,.9],[.75,.25,.7,1],[.6,.7,.78,1.1],[.25,.78,.86,.9],[.38,.86,1,1.05]]:[[.9,0,.08,.8],[.8,.08,.75,1.1],[.9,.75,.82,.7]])box(circ(i.x,i.y,r*f,14),z+h*a,z+h*b,'#'+[1,3,5].map(q=>Math.min(255,Math.round(parseInt(c.slice(q,q+2),16)*m)).toString(16).padStart(2,'0')).join(''));
if(sm){for(const s of[-1,1])rod([...loc(i,s*r*.72,0),z+h*.6],[...loc(i,s*r*1.05,0),z+h*.62],'#5a3d24',.07);rod([...loc(i,0,-r*.7),z+h*.33],[...loc(i,0,-r*1.15),z+h*.31],c,.07)}else rod([i.x,i.y,z+h*.82],[i.x,i.y,z+h],'#2d2d30',.05)}
else{const N=Math.max(1,Math.round(i.w/2)),z=i.z||0;for(let k=0;k<N;k++)box([[k,-1],[k+1,-1],[k+1,1],[k,1]].map(([a,b])=>loc(i,-i.w/2+a*i.w/N,b*i.d/2)),z,z+(i.h||2.5),COL[i.k]||'#cdbfa6',0,N>2&&k>0&&k<N-1)}if(i.z)for(let k=n0;k<faces.length;k++)faces[k].d-=3.5})}
else if(mode!=='gh'){const h=GEO.house,M='#a89f8f',RF='#5f7168';gable([[0,1],[31.5,1],[31.5,24],[0,24]],8,12,M,RF);gable([[31.5,0],[56,0],[56,27],[31.5,27]],8,13,M,RF);gable(ROOMS.barnOut,18,28,'#b3a78f','#8a948a');box([GEO.barn[0],GEO.barn[3],...[[2,.02],[1,.02]].map(([i])=>ROOMS.barnOut[i])],8,8.6,'#a98a68')}
for(const i of plan.yard){if(i.k==='Greenhouse')GH3D(i,ghTools(i));
else if(mode==='gh')continue;
else if(i.k==='Solar panels'){const roof=inside([i.x,i.y],ROOMS.barnOut),a=ROOMS.barnOut[0],b=ROOMS.barnOut[3],L=dist(a,b),n=[(b[0]-a[0])/L,(b[1]-a[1])/L],up=loc(i,0,1),e=[up[0]-i.x,up[1]-i.y],z=p=>{const v=(p[0]-a[0])*n[0]+(p[1]-a[1])*n[1];return 18.4+10*(1-Math.abs(v/L*2-1))},q=Math.sqrt(1-V.p*V.p),low=((i.x-a[0])*n[0]+(i.y-a[1])*n[1])<L/2?1:-1,T=roof?.588:.52,m=roof?[n[0]*low,n[1]*low]:e,see=q*(Math.sin(V.rot)*m[0]+Math.cos(V.rot)*m[1])*Math.sin(T)+V.p*Math.cos(T)>0;
if(see||!roof)cells(i).forEach(c=>{face(c.map(([x,y])=>{const p=loc(i,x,y);return[...p,roof?z(p):1.5+(y+i.d/2)*.58]}),see?'#1f3355':'#8d8d8d','#9fb4d6');if(roof)faces[faces.length-1].d-=12})}
else if(i.k==='Sitting area'){for(let k=0;k<4;k++){const a=(i.rot+k*90)*R,q=(o,u,w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,y])=>[i.x+(o+y)*Math.cos(a)-(u+x)*Math.sin(a),i.y+(o+y)*Math.sin(a)+(u+x)*Math.cos(a)]);box(q(2.7,0,1.05,1),.5,1.4,'#8a6a48');box(q(2.6,0,.95,.85),1.4,1.75,'#d9cfb8');box(q(3.65,0,1.05,.12),1.4,2.9,'#8a6a48');for(const u of[-1.05,1.05])box(q(2.7,u,.12,1),1.4,2.1,'#8a6a48')}box(circ(i.x,i.y,1.2,14),.3,1.5,'#a5794c')}
else if(i.k==='Café set'){const n=12,C=(r,z)=>circ(i.x,i.y,r,n).map(v=>[...v,z]);for(let k=0;k<4;k++){const a=(i.rot+k*90)*R,p=[i.x+2.1*Math.cos(a),i.y+2.1*Math.sin(a)],sq=(o,w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[p[0]+(o+v)*Math.cos(a)-u*Math.sin(a),p[1]+(o+v)*Math.sin(a)+u*Math.cos(a)]);box(sq(0,.7,.7),1.2,1.45,'#6a4a30');box(sq(.7,.7,.08),1.45,2.9,'#6a4a30')}
face(C(1.4,2.4),'#a5794c','#5a3d24');rod([i.x,i.y,.2],[i.x,i.y,2.4],'#5a5a55',.15);}
else if(i.k==='Smoker'){const P=(x,y,z)=>[...loc(i,x,y),z],n=12,tube=(x0,x1,r,z,c)=>{const C=(x,k)=>P(x,r*Math.cos(k/n*6.2832),z+r*Math.sin(k/n*6.2832));for(let k=0;k<n;k++)face([C(x0,k),C(x1,k),C(x1,k+1),C(x0,k+1)],shade(c,.8+.7*Math.max(0,Math.sin((k+.5)/n*6.2832))));for(const x of[x0,x1])face(Array.from({length:n},(_,k)=>C(x,k)),shade(c,.9),'#0006')};
for(const x of[-1.1,1.8])for(const y of[-.6,.6])rod(P(x,y,0),P(x,y,2.2),'#2b2b2d',.14);tube(-1.3,2.1,.8,2.7,'#3a3a3d');tube(-2.4,-1.3,.6,2.1,'#333336');rod(P(1.8,0,3.4),P(1.8,0,i.h),'#2b2b2d',.32);rod(P(-.6,-.85,3),P(1.3,-.85,3),'#b9b9bb',.09);for(const y of[-.9,-1.2,-1.5])rod(P(-1.2,y,2.3),P(2,y,2.3),'#a5794c',.24)}
else if(i.k==='Shed')gable(corners(i),i.h*.72,i.h,i.id==='shedc'?'#b9b6af':'#9b7f5c',i.id==='shedc'?'#a9adb0':'#6f6a60');
else if(i.k==='Yurt'){const c=circ(i.x,i.y,i.w/2,24);box(c,0,7,'#e9dfc8');c.forEach((p,k)=>{const q=c[(k+1)%24];face([[...p,7],[...q,7],[i.x,i.y,i.h]],shade('#cfc3a6',.8+.2*Math.cos(k/24*6.283)),'#0003')})}
else if(i.k==='Fruit tree'){for(let k=0;k<4;k++)face(circ(i.x,i.y,i.w/2*(1-.2*k),12).map(v=>[...v,i.h*(.45+.17*k)]),shade('#5d8f3e',.75+.1*k))}
else{const n0=faces.length;box(corners(i),0,i.h||1,COL[i.k]||'#b8ad99');if((i.h||1)<.5)for(let k=n0;k<faces.length;k++)faces[k].d+=5e3;if(/Raised|plot/.test(i.k))for(let x=-i.w/2+.8;x<i.w/2;x+=1.3)for(let y=-i.d/2+.8;y<i.d/2;y+=1.3)for(let k=0;k<3;k++)face(circ(...loc(i,x,y),.55-.14*k,7).map(v=>[...v,i.h+.25+.25*k]),shade('#6d9a45',.8+.13*k))}}
if(mode==='yard')for(const t of TREES){if(gap([t.p],[[GEO.house[0][0],0],[GEO.house[4][0],25],[-60,40]]).d>75)continue;const r=Math.min(14,t.h*.17);for(let k=0;k<3;k++)face(circ(t.p[0],t.p[1],r*(1-.25*k),12).map(v=>[...v,t.h*(.6+.18*k)]),'#7d8f5a40');face([[t.p[0]-.5,t.p[1],0],[t.p[0]+.5,t.p[1],0],[t.p[0]+.3,t.p[1],t.h*.8],[t.p[0]-.3,t.p[1],t.h*.8]],'#5c4a38')}
faces.sort((a,b)=>b.d-a.d).forEach(f=>f.f())};
// High Rocks always shows next to the chosen Ralph Stover lot
const lot2=()=>lot==='rocks'?'bridge':'rocks';
// the main lot is far off: it only shows when picked from the list
const MAIN=GEO.lots.find(l=>l.k==='main'),lotsOn=()=>GEO.lots.filter(l=>lot==='main'||l!==MAIN&&(l.n||dist(l.p[0],MAIN.c)>400));
const pathTxt=(P,t)=>{let L=0;for(let i=1;i<P.length;i++)L+=dist(P[i],P[i-1]);let x=0;for(let i=1;i<P.length;i++){const l=dist(P[i],P[i-1]);if(x+l>=L/2){text(t,add(P[i-1],[(P[i][0]-P[i-1][0])/l,(P[i][1]-P[i-1][1])/l],L/2-x),{b:1});return}x+=l}};
function draw(){const dp=devicePixelRatio||1;g.setTransform(dp,0,0,dp,0,0);g.fillStyle=imgK?'#4b463c':'#eeeae1';g.fillRect(0,0,W,H);g.lineCap='butt';g.lineJoin='round';
const s=V.s,hs=mode==='house';taken=[];if(imgK){if(s<2.2)aerial('park');if(s>.25)aerial(imgK,nudge)}
if(hs){g.fillStyle='#f3f0eacc';g.fillRect(0,0,W,H)}
if(!hs&&s<9&&s>.6)GEO.flood.forEach(P=>poly(P,'#3f7fc455','#8cc4ff',2));
if(sunOn&&!hs)pic(heat[SEASONS[season].sun],[SUN.x,SUN.y],[SUN.c,0],[0,SUN.c]);
if(!hs&&s<3){lotsOn().forEach(l=>{poly(l.p,l.k===lot?'#ffd23fcc':l.k===lot2()?'#ff9d5ccc':'#ffffff88','#1c1a17',1)});for(const[k,col]of[[lot2(),'#ff9d5c'],[lot,how==='bike'?'#6ee0ff':'#ffd23f']]){const r=GEO.lots.find(l=>l.k===k)?.[how];if(r){poly(r.p,null,'#1c1a17',8,false);poly(r.p,null,col,4.5,false);if(s<1.2)pathTxt(r.p,(how==='bike'?'Bike ':'Walk ')+(r.ft/5280).toFixed(2)+' mi')}}
if(s>.12&&s<1.3){text('Home',[0,20],{b:1,dy:-22,nc:1});lotsOn().sort((a,b)=>(b.k===lot)-(a.k===lot)).forEach(l=>l.n&&(text(l.n,l.c,{b:1,dy:-18,nc:1})!==false||text(l.n,l.c,{b:1,dy:20,nc:1})));const seen={};GEO.roads.forEach(q=>{if(/Stover Park|Tory|State Park R|Means Ford/.test(q.n)&&!seen[q.n]){const m=q.p[q.p.length>>1],c=w2s(...m);if(c[0]>50&&c[0]<W-60&&c[1]>20&&c[1]<H-40&&text(q.n,m,{f:12,c:'#fff',halo:'#1c1a17cc',nc:1})!==false)seen[q.n]=1}});text('Tohickon Creek',GEO.water.find(q=>q.n==='Tohickon Creek').p.reduce((a,b)=>Math.abs(dist(b,[250,-250]))<Math.abs(dist(a,[250,-250]))?b:a),{f:12,c:'#cfeaff',halo:'#14303fcc'})}}
if(s>.2&&!hs)poly(GEO.parcel,null,'#ffe14d',2);
if(!hs&&s>.6){poly(TRAIL,null,'#5a4a34aa',Math.max(2.4,4.4*s),false);poly(TRAIL,null,'#c2a778',Math.max(1.4,3*s),false);if(s>1&&V.p>.9)text('Trail to the yurts',TRAIL[5],{f:12})}
if(!hs&&s>1){const nw=ROAD();poly(nw,'#b7ae9c');poly(LOT,'#b7ae9c');if(s>2)STONE.forEach(([p,r,c])=>poly([[p[0]-r,p[1]],[p[0],p[1]-r],[p[0]+r,p[1]],[p[0],p[1]+r]],c));poly([...WALL[0],...[...WALL[1]].reverse()],'#8c8577','#4a453c',1);if(s>3&&V.p>.9)text('Retaining wall',[-88,38],{f:12});if(s>3&&V.p>.9)bikeRods((a,b,c,w)=>poly([a,b],null,c,Math.max(1,w*s),false));if(s>2.2&&V.p>.9){text('Bike parking',[-39,77],{f:12});text('New path',[-80,14],{f:12})}poly(SUN.pad,'#8d8d8d55','#ffffffaa',1.2);if(s>2.6&&V.p>.9)text('Existing parking',mid(SUN.pad),{f:12})}
const flat=V.p>.9;if(!hs)BLD.forEach(b=>{poly(b.P,s>1?'#f3f0eacc':'#fff9','#1c1a17',1.5);if(s>2&&flat&&s<9)text(b.n,add(mid(b.P),[0,s<4?0:2]),{b:1})});
else BLD.forEach((b,i)=>poly(b.P,'#ffffff','#9b8f7c',1));
if(!hs)plan.yard.forEach(i=>(mode!=='gh'||i.k==='Greenhouse')&&sym(i,sel&&sel.id===i.id));
if(hs||s>9){if(fl!==0&&hs)plan.floors[0].walls.forEach(w=>poly([w.a,w.b],null,'#0002',w.t*s,false));
if(hs)rooms().forEach((r,i)=>{poly(r.P,sel&&sel.t==='room'&&inside(sel.p,r.P)?'#ffe9c7':'#fbf6ea')});
F().items.forEach(i=>sym(i,sel&&sel.id===i.id));g.lineCap='square';F().walls.forEach(w=>poly([w.a,w.b],null,sel&&sel.id===w.id?'#b8321a':'#2a2723',Math.max(2,w.t*s),false));g.lineCap='butt';
F().ops.forEach(o=>{const w=F().walls.find(w=>w.id===o.wall);if(!w)return;const q=opPts(o,w),on=sel&&sel.id===o.id,c=on?'#b8321a':'#2a2723',lw=Math.max(3,w.t*s+1.5);poly([q.a,q.b],null,'#fbf6ea',lw,false);
if(o.k==='slider'){const m=add(q.c,q.u,o.w*.04),k=add(q.c,q.u,-o.w*.04);poly([add(q.a,q.n,q.t*.4),add(m,q.n,q.t*.4)],null,c,2.5,false);poly([add(k,q.n,-q.t*.4),add(q.b,q.n,-q.t*.4)],null,c,2.5,false)}
else if(o.k==='window'){for(const k of[-1,0,1])poly([add(q.a,q.n,q.t*k),add(q.b,q.n,q.t*k)],null,c,1.3,false)}
else if(o.k==='door'){const f=o.flip||0,hg=f&1?q.b:q.a,ot=f&1?q.a:q.b,sg=f&2?-1:1,a0=Math.atan2(ot[1]-hg[1],ot[0]-hg[0]),a1=Math.atan2(q.n[1]*sg,q.n[0]*sg);let da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const arc=[];for(let i=0;i<=12;i++)arc.push(add(hg,[Math.cos(a0+da*i/12),Math.sin(a0+da*i/12)],o.w));poly(arc,null,c,1,false);poly([hg,arc[12]],null,c,2.5,false)}});
if(hs&&flat){rooms().forEach(r=>{const n=nameOf(r),c=mid(r.P);const q=n&&n.at?n.p:inside(c,r.P)?c:r.P[0],z=w2s(...q);taken.push([z[0]-60,z[1]-20,z[0]+60,z[1]+20]);text((n?n.name:'Room')+'\n'+Math.round(r.A)+' sq ft',q,{f:14,b:1,halo:'#fbf6ea'})});
if(dims&&s>5)F().walls.forEach(w=>{const L=dist(w.a,w.b);if(L*s<46)return;const n=[-(w.b[1]-w.a[1])/L,(w.b[0]-w.a[0])/L],m=[(w.a[0]+w.b[0])/2,(w.a[1]+w.b[1])/2];const sc=w2s(...add(m,n)),s0=w2s(...m),ho=Math.abs(sc[0]-s0[0])/s;text(ft(L),add(m,n,-(w.t/2+(11+15*ho)/s)),{f:12,nc:sel&&sel.id===w.id?0:1,c:sel&&sel.id===w.id?'#b8321a':'#5a5348'})});
if(sel&&sel.t==='wall'){const w=F().walls.find(w=>w.id===sel.id);if(w)[w.a,w.b].forEach(p=>poly(circ(p[0],p[1],6/s),'#fff','#b8321a',2))}}}
if(V.p<.95&&s>1)solids();
const gh=GH();if(gh&&sel&&sel.id===gh.id&&flat&&mode==='yard')[...BLD.map(b=>gap(corners(gh),b.P))].forEach(q=>{if(q.d>0&&q.d<60){poly([q.a,q.b],null,'#b8321a',2,false);text(ft(q.d),add(q.a,[q.b[0]-q.a[0],q.b[1]-q.a[1]],.5),{b:1,c:'#b8321a'})}});
if(chain&&hov){poly([chain[chain.length-1],hov.p],null,'#b8321a',Math.max(3,.4*s),false);text(typed?typed+' ⏎':ft(dist(chain[chain.length-1],hov.p)),hov.p,{b:1,dy:-20,c:'#b8321a'})}
if(drag&&drag.k==='rect'&&hov){const P=rectPts(drag.p,hov.p);poly(P,'#b8321a22','#b8321a',2);text(ft(dist(P[0],P[1]))+' × '+ft(dist(P[1],P[2])),mid(P),{b:1})}
if(hov&&hov.on&&tool!=='sel')poly(circ(...hov.p,6/s),'#fff','#b8321a',2);
if(meas.length){const b=meas[1]||hov?.p;if(b){poly([meas[0],b],null,'#fff',5,false);poly([meas[0],b],null,'#b8321a',2.5,false);text(ft(dist(meas[0],b)),add(meas[0],[b[0]-meas[0][0],b[1]-meas[0][1]],.5),{f:15,b:1,dy:-14,c:'#b8321a'})}}
// scale bar and north arrow
const st=[1,2,5,10,20,50,100,200,500,1000].find(v=>v*s>70)||2000,x0=70,y0=H-48;g.fillStyle='#fffd';g.fillRect(x0-8,y0-20,st*s+16,32);g.fillStyle='#1c1a17';g.fillRect(x0,y0,st*s,4);text(st+' ft',[x0+st*s/2,y0-9],{s:1,f:12,halo:0});
const n=[-SO[0],-SO[1]],a=w2s(V.x,V.y),b=w2s(V.x+n[0],V.y+n[1]),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,d=[(b[0]-a[0])/l,(b[1]-a[1])/l],cx=W-38,cy=40;g.beginPath();g.arc(cx,cy,25,0,7);g.fillStyle='#fffd';g.fill();g.beginPath();g.moveTo(cx+d[0]*20,cy+d[1]*20);g.lineTo(cx-d[0]*9-d[1]*7,cy-d[1]*9+d[0]*7);g.lineTo(cx-d[0]*9+d[1]*7,cy-d[1]*9-d[0]*7);g.fillStyle='#b8321a';g.fill();text('N',[cx-d[0]*16,cy-d[1]*16],{s:1,f:12,b:1,halo:0})}

/* ---------- editing ---------- */
const ax=()=>BLD[bld].rot;
const snap=(p,from,free)=>{const r=11/V.s;let best=null;for(const w of F().walls)for(const e of[w.a,w.b]){const d=dist(e,p);if(d<r&&(!best||d<best.d))best={d,p:e.slice(),on:1}}
if(chain&&chain.length>2&&dist(chain[0],p)<r)best={d:0,p:chain[0].slice(),on:1};if(best)return best;
if(from&&!free){const c=Math.cos(-ax()),s=Math.sin(-ax()),q=[p[0]-from[0],p[1]-from[1]],l=[q[0]*c-q[1]*s,q[0]*s+q[1]*c],an=Math.atan2(l[1],l[0]),k=Math.round(an/(Math.PI/4))*Math.PI/4;let L=Math.hypot(...l);if(Math.abs(an-k)<.14){const u=[Math.cos(k+ax()),Math.sin(k+ax())];L*=Math.cos(an-k);let e=null;for(const w of F().walls){const d=[w.b[0]-w.a[0],w.b[1]-w.a[1]],D=u[0]*d[1]-u[1]*d[0];if(Math.abs(D)<1e-6)continue;const z=[w.a[0]-from[0],w.a[1]-from[1]],t=(z[0]*d[1]-z[1]*d[0])/D,v=(z[0]*u[1]-z[1]*u[0])/D;if(v>=-.001&&v<=1.001&&t>.2&&Math.abs(t-L)<r&&(!e||Math.abs(t-L)<Math.abs(e-L)))e=t}
return e?{p:add(from,u,e),on:1}:{p:add(from,u,Math.round(L*4)/4)}}return{p:add(from,q,(Math.round(L*4)/4)/(L||1))}}
for(const w of F().walls){const o=onSeg(p,w.a,w.b);if(o.d<r&&(!best||o.d<best.d))best={d:o.d,p:o.q,on:1}}return best||{p}};
const rectPts=(a,b)=>{const u=[Math.cos(ax()),Math.sin(ax())],n=[-u[1],u[0]],d=[b[0]-a[0],b[1]-a[1]],x=d[0]*u[0]+d[1]*u[1],y=d[0]*n[0]+d[1]*n[1];return[a,add(a,u,x),add(add(a,u,x),n,y),add(a,n,y)]};
const addWall=(a,b,t=.375)=>{if(dist(a,b)<.2)return;if(F().walls.some(w=>onSeg(a,w.a,w.b).d<.05&&onSeg(b,w.a,w.b).d<.05))return;F().walls.push({id:id(),a:a.slice(),b:b.slice(),t})};
const place=(p)=>{const a=chain[chain.length-1];if(dist(a,p)<.2)return;mark();addWall(a,p);chain.push(p);typed='';if(same(p,chain[0]))chain=null;done()};
const setLen=(w,L)=>{const c=dist(w.a,w.b),u=[(w.b[0]-w.a[0])/c,(w.b[1]-w.a[1])/c],D=[u[0]*(L-c),u[1]*(L-c)],pts=[w.b.slice()],Ws=F().walls;for(let i=0;i<pts.length;i++)for(const v of Ws){if(v===w)continue;const l=dist(v.a,v.b),pr=Math.abs(((v.b[0]-v.a[0])*u[0]+(v.b[1]-v.a[1])*u[1])/l)<.1;if(!pr)continue;for(const[e,o]of[[v.a,v.b],[v.b,v.a]])if(same(e,pts[i])&&!pts.some(q=>same(q,o)))pts.push(o.slice())}
const mv=Ws.filter(v=>v!==w&&[v.a,v.b].every(e=>pts.some(q=>same(q,e)))).map(v=>[v.a.slice(),v.b.slice()]),hit=[];Ws.forEach(v=>{for(const e of[v.a,v.b])if(e!==w.a&&(pts.some(q=>same(q,e))||mv.some(m=>onSeg(e,m[0],m[1]).d<.05)))hit.push(e)});hit.forEach(e=>{e[0]+=D[0];e[1]+=D[1]})};
const find=()=>{if(!sel)return null;if(sel.t==='wall')return F().walls.find(w=>w.id===sel.id);if(sel.t==='op')return F().ops.find(w=>w.id===sel.id);if(sel.t==='item')return F().items.find(w=>w.id===sel.id);if(sel.t==='yard')return plan.yard.find(w=>w.id===sel.id);if(sel.t==='room')return rooms().find(r=>inside(sel.p,r.P))};
const pick=p=>{const r=8/V.s;if(mode==='house'){for(const o of F().ops){const w=F().walls.find(w=>w.id===o.wall);if(!w)continue;const q=opPts(o,w);if(onSeg(p,q.a,q.b).d<Math.max(r,w.t))return{t:'op',id:o.id}}
for(const i of[...F().items].reverse())if(inside(p,corners(i)))return{t:'item',id:i.id};
let b=null;for(const w of F().walls){const d=onSeg(p,w.a,w.b).d;if(d<Math.max(r,w.t/2)&&(!b||d<b.d))b={d,id:w.id}}if(b)return{t:'wall',id:b.id};if(rooms().some(q=>inside(p,q.P)))return{t:'room',p};return null}
if(V.s>1.2)for(const i of[...plan.yard].reverse())if(inside(p,corners(i,r/3)))return{t:'yard',id:i.id};return null};
const del=()=>{const o=find();if(!o||sel.t==='room')return;mark();if(sel.t==='wall'){F().ops=F().ops.filter(q=>q.wall!==o.id);F().walls=F().walls.filter(q=>q!==o)}else if(sel.t==='op')F().ops=F().ops.filter(q=>q!==o);else if(sel.t==='item')F().items=F().items.filter(q=>q!==o);else plan.yard=plan.yard.filter(q=>q!==o);sel=null;done()};
const pts=new Map;let pinch=null;
const ev=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{cv.focus({preventScroll:true});cancelAnimationFrame(anim);cv.setPointerCapture(e.pointerId);const c=ev(e),p=s2w(...c);pts.set(e.pointerId,c);
if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:dist(a,b)};drag=null;return}
if(e.button===2){drag={k:'orbit',c,rot:V.rot,p:V.p};return}if(e.button===1||space){drag={k:'pan',c,v:{...V}};return}
if(tool==='meas'){const q=snap(p).p;if(meas.length===1)meas.push(q);else meas=[q];draw();return}
if(tool==='wall'){const q=snap(p,chain&&chain[chain.length-1],e.altKey).p;if(!chain)chain=[q];else place(q);draw();return}
if(tool==='rect'){drag={k:'rect',p:snap(p).p};return}
if(tool==='door'||tool==='window'){let b=null;for(const w of F().walls){const o=onSeg(p,w.a,w.b);if(o.d<16/V.s&&(!b||o.d<b.o.d))b={o,w}}if(!b){hint('Click on a wall to place a '+tool+'.');return}const L=dist(b.w.a,b.w.b),wd=Math.min(tool==='door'?2.67:3,L*.8);mark();const o={id:id(),wall:b.w.id,k:tool,w:wd,pos:Math.max(wd/2,Math.min(L-wd/2,b.o.t*L)),flip:0};F().ops.push(o);sel={t:'op',id:o.id};tool='sel';bar();done();return}
if(mode==='gh'){const i=GH();if(i){const cs=Math.cos(-i.rot*R),sn=Math.sin(-i.rot*R),q=[(p[0]-i.x)*cs-(p[1]-i.y)*sn,(p[0]-i.x)*sn+(p[1]-i.y)*cs],z=zonesOf(i).find(z=>Math.abs(q[0]-z.x)<1&&Math.abs(q[1]-z.y)<1);zone=z?{s:z.s,k:z.k}:null;panel();draw()}drag={k:'pan',c,v:{...V}};return}
if(mode==='park'){const l=lotsOn().find(l=>l.n&&(inside(p,l.p)||dist(p,l.c)<22/V.s));if(l){lot=l.k;panel();draw()}drag={k:'pan',c,v:{...V}};return}
const o=sel&&sel.t==='wall'&&find();if(o){for(const e2 of[o.a,o.b])if(dist(e2,p)<12/V.s){const all=[];F().walls.forEach(w=>{for(const q of[w.a,w.b])if(same(q,e2))all.push(q)});drag={k:'node',all};return}}
const prev=JSON.stringify(sel);sel=pick(p);const f=find();if(JSON.stringify(sel)!==prev)panel();draw();
if(!f||sel.t==='room'){drag={k:'pan',c,v:{...V}};return}
if(sel.t==='wall'){const all=[];F().walls.forEach(w=>{for(const q of[w.a,w.b])if(onSeg(q,f.a,f.b).d<.05)all.push({q,o:q.slice()})});const L=dist(f.a,f.b);drag={k:'wall',p,all,n:[-(f.b[1]-f.a[1])/L,(f.b[0]-f.a[0])/L]}}
else if(sel.t==='op')drag={k:'op',o:f};else drag={k:'item',o:f,dx:f.x-p[0],dy:f.y-p[1]}});
cv.addEventListener('pointermove',e=>{const c=ev(e),p=s2w(...c);if(pts.has(e.pointerId))pts.set(e.pointerId,c);
if(pinch&&pts.size===2){const[a,b]=[...pts.values()],d=dist(a,b);zoom(d/pinch.d,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch.d=d;return}
if(!drag){if(tool!=='sel'){hov=tool==='wall'||tool==='rect'||tool==='meas'?snap(p,chain&&chain[chain.length-1],e.altKey):null;draw()}return}
if(drag.k==='pan'){V={...drag.v};const a=s2w(...drag.c),b=s2w(...c);V.x=drag.v.x+a[0]-b[0];V.y=drag.v.y+a[1]-b[1];draw();return}
if(drag.k==='orbit'){cancelAnimationFrame(tiltAnim);V.rot=drag.rot+(c[0]-drag.c[0])*.008;V.p=Math.max(.3,Math.min(1,drag.p+(c[1]-drag.c[1])*.004));$('#b3d').classList.toggle('on',V.p<.95);draw();return}
if(drag.k==='rect'){let q=snap(p);if(!q.on){const P=rectPts(drag.p,p),u=[Math.cos(ax()),Math.sin(ax())],n=[-u[1],u[0]],d=[p[0]-drag.p[0],p[1]-drag.p[1]],r2=v=>Math.round(v*4)/4;q={p:add(add(drag.p,u,r2(d[0]*u[0]+d[1]*u[1])),n,r2(d[0]*n[0]+d[1]*n[1]))}}hov=q;draw();return}
if(!drag.m){mark();drag.m=1}
if(drag.k==='node'){const q=snap2(p,drag.all);drag.all.forEach(e=>{e[0]=q[0];e[1]=q[1]})}
if(drag.k==='wall'){let d=(p[0]-drag.p[0])*drag.n[0]+(p[1]-drag.p[1])*drag.n[1];d=Math.round(d*12)/12;drag.all.forEach(a=>{a.q[0]=a.o[0]+drag.n[0]*d;a.q[1]=a.o[1]+drag.n[1]*d})}
if(drag.k==='op'){const w=F().walls.find(w=>w.id===drag.o.wall),L=dist(w.a,w.b);drag.o.pos=Math.max(drag.o.w/2,Math.min(L-drag.o.w/2,Math.round(onSeg(p,w.a,w.b).t*L*12)/12))}
if(drag.k==='item'){drag.o.x=Math.round((p[0]+drag.dx)*12)/12;drag.o.y=Math.round((p[1]+drag.dy)*12)/12;if(sel.t==='yard')panel()}draw()});
const snap2=(p,ex)=>{for(const w of F().walls)for(const e of[w.a,w.b])if(!ex.includes(e)&&dist(e,p)<10/V.s)return e.slice();return p.map(v=>Math.round(v*12)/12)};
const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;const d=drag;drag=null;if(!d)return;if(d.k==='rect'&&hov){const P=rectPts(d.p,hov.p);if(dist(P[0],P[1])>1&&dist(P[1],P[2])>1){mark();P.forEach((q,i)=>addWall(q,P[(i+1)%4]));const c=mid(P);sel={t:'room',p:c};tool='sel';bar()}hov=null;done()}else if(d.m)done()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('dblclick',()=>{if(chain){chain=null;draw()}});
// zooming in on the greenhouse tips the view into 3D; zooming back out returns it to the plan
const Z3=18;let auto=null,skip3=false,tiltAnim=null;
const tilt=(p,rot)=>{cancelAnimationFrame(tiltAnim);const f={p:V.p,rot:V.rot},t0=performance.now(),k=n=>{const G=GH(),e=Math.min(1,Math.max(0,(n-t0)/500)),q=e*e*(3-2*e),at=G?[G.x,G.y]:[V.x,V.y],c=w2s(...at);V.p=f.p+(p-f.p)*q;V.rot=f.rot+(rot-f.rot)*q;const b=s2w(...c);V.x+=at[0]-b[0];V.y+=at[1]-b[1];draw();if(e<1)tiltAnim=requestAnimationFrame(k)};tiltAnim=requestAnimationFrame(k)};
const end3=()=>{cancelAnimationFrame(tiltAnim);auto=null;skip3=V.s>=Z3};
const auto3=(k,x,y)=>{if(mode!=='yard'&&mode!=='gh')return;const G=GH();if(V.s<Z3){skip3=false;if(auto&&k<1){const r=auto.rot;auto=null;$('#b3d').classList.remove('on');bar();tilt(1,r)}return}
if(k>1&&G&&!auto&&!skip3&&V.p>.95&&Math.min(dist(s2w(x,y),[G.x,G.y]),dist([V.x,V.y],[G.x,G.y]))<14){auto={rot:V.rot};$('#b3d').classList.add('on');bar();tilt(.6,V.rot+.35)}};
const zoom=(k,x=W/2,y=H/2)=>{cancelAnimationFrame(anim);const a=s2w(x,y);V.s=Math.max(.06,Math.min(140,V.s*k));const b=s2w(x,y);V.x+=a[0]-b[0];V.y+=a[1]-b[1];draw();auto3(k,x,y)};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),...ev(e))},{passive:false});
let space=false;addEventListener('keyup',e=>{if(e.key===' ')space=false});
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();if((e.metaKey||e.ctrlKey)&&k==='z'){e.preventDefault();e.shiftKey?step(downs,ups):step(ups,downs);return}if(e.metaKey||e.ctrlKey)return;
if(chain&&/^[\d.'" ]$/.test(e.key)){typed+=e.key;e.preventDefault();draw();return}if(chain&&k==='backspace'){typed=typed.slice(0,-1);draw();return}
if(k==='enter'&&chain){const L=parse(typed);if(L>0&&hov){const a=chain[chain.length-1],d=dist(a,hov.p)||1;place(add(a,[(hov.p[0]-a[0])/d,(hov.p[1]-a[1])/d],L))}else{chain=null}typed='';draw();return}
if(k===' '&&e.target===cv){space=true;e.preventDefault()}if(k==='escape'){chain=null;typed='';meas=[];sel=null;setTool('sel');panel();draw()}if(k==='delete'||k==='backspace')del();
const t={v:'sel',w:'wall',r:'rect',d:'door',n:'window',m:'meas'}[k];if(t&&(mode==='house'||t==='sel'||t==='meas'))setTool(t)});

/* ---------- interface ---------- */
const HINT={sel:'Drag to pan, scroll or pinch to zoom. Click anything to edit it.',wall:'Click corner to corner. Type a length such as 12 6 and press Enter. Esc finishes.',rect:'Drag out a room.',door:'Click a wall to add a door.',window:'Click a wall to add a window.',meas:'Click two points.'};
const hint=t=>$('#hint').textContent=t;
const bar=()=>{const T=mode==='house'?[['sel','Select'],['rect','Room'],['wall','Wall'],['door','Door'],['window','Window'],['meas','Measure']]:[['sel','Select'],['meas','Measure']];$('#tools').innerHTML=T.map(t=>`<button data-t="${t[0]}" class="${tool===t[0]?'on':''}">${t[1]}</button>`).join('');hint(HINT[tool]+($('#b3d').classList.contains('on')?' Right-drag to turn the 3D view.':''));document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===(menuOn?'cafe':mode)))};
const setTool=t=>{tool=t;chain=null;typed='';hov=null;meas=[];if(t!=='sel'&&V.p<.95)view3(false);cv.style.cursor=t==='sel'?'default':'crosshair';bar();draw()};
const view3=on=>{$('#b3d').classList.toggle('on',on);go({p:on?.6:1,rot:on?V.rot+.35+(menuOn?Math.PI:0):mode==='house'?-BLD[bld].rot:mode==='gh'&&GH()?-GH().rot*R:A})};
const num=(k,l,v)=>`<label>${l}<input id="f-${k}" data-f="${k}" value="${esc(v)}"></label>`;
const seas=()=>`<div class="seg">${Object.entries(SEASONS).map(([k,s])=>`<button data-season="${k}" class="${season===k?'on':''}">${s.n}</button>`).join('')}</div>`;
const sunTable=i=>{const v=[['dec','Dec 21'],['feb','Feb 20'],['mar','Mar 20 and Sep 22'],['may','May 20'],['jun','Jun 21']].map(([k,n])=>[n,sunOf(i,k)]);return v.some(x=>x[1]==null)?'<p>Outside the area the sun study covers.</p>':`<table>${v.map(([n,h])=>`<tr><td>${n}</td><td style="width:45%"><div class="bar" style="width:${Math.min(100,h/9*100)}%"></div></td><td>${h.toFixed(1)} h</td></tr>`).join('')}</table>`};
const item=(o,y)=>`<h2>${esc(o.n)}</h2><div class="row">${num('n','Name',o.n)}</div>${o.k==='Greenhouse'?`<div class="row"><label>Kit size<select id="f-kit" data-kit><option value="">Custom</option>${Object.entries(GHP).map(([k,v])=>`<option ${v[0]===o.w&&v[1]===o.d?'selected':''}>${k}</option>`).join('')}</select></label></div>`:''}<div class="row">${num('w','Length',ft(o.w))}${num('d','Width',ft(o.d))}${num('h','Height',ft(o.h||0))}</div><div class="row">${num('rot','Turn (degrees)',Math.round(o.rot*10)/10)}<button data-act="r-">−15°</button><button data-act="r+">+15°</button></div><div class="row"><button data-act="dup">Duplicate</button><button data-act="del">Delete</button></div>`+(y?siteInfo(o):'');
const siteInfo=o=>{const P=corners(o),z=under(o,SZ,4),L=[...BLD.map(b=>[b.n,gap(P,b.P).d]),['Property line',Math.min(...P.map(p=>Math.min(...GEO.parcel.map((a,i)=>onSeg(p,a,GEO.parcel[(i+1)%GEO.parcel.length]).d))))]],t=TREES.filter(t=>gap([t.p],P).d<25).length,out=P.some(p=>!inside(p,GEO.parcel));
return`<h3>Direct sun per day, clear sky</h3>${sunTable(o)}<h3>Clearances</h3><table>${L.map(l=>`<tr><td>${l[0]}</td><td>${l[1]<=0?'<b>Overlaps</b>':ft(l[1])}</td></tr>`).join('')}${z&&z.length?`<tr><td>Ground rise under it</td><td>${ft(Math.max(...z)-Math.min(...z))}</td></tr>`:''}<tr><td>Trees within 25 ft</td><td>${t}</td></tr></table>${out?'<p><b>Part of this is outside the mapped property line.</b></p>':''}${gap(P,SUN.pad).d<=0?'<p>This covers part of the existing parking.</p>':''}`};
const solarTxt=`<h3>Bike parking and path</h3><p>Five hoop racks behind the barn hold 10 bikes on a 24 × 10 ft stone pad. Cars stay in the existing parking. The stone path follows the route on your marked-up photo to the wood shed. It is 10 ft wide, enough for one vehicle, with no place to turn around drawn.</p><p><b>The stretch from the road to the back of the barn has been leveled,</b> and the height surveys do not show it. Measure its real grade before relying on any number for it. </p><p><b>Retaining wall:</b> drawn along the outer edge, between the drive and the lot line, about 80 ft long. The 3D view shows only a low cap, because its real height depends on how far the drive sits above the ground beside it. The gap to the county’s lot line is about 4 ft at the road end and widens toward the back. Get a survey before digging a footing there. The wall is in the side setback, so ask the township about its height. They also do not allow exposed block facing the road in a front yard.</p><p>Behind the barn, the 2024 survey still applies: the bike pad sits on ground of about 22%, and the path to the wood shed crosses about 18%. About 1,000 sq ft there is steeper than 15%, where the township’s steep-slope rules limit digging and grading. Ask about that, the leveled stretch and the wall together.</p><p>Bike racks do not replace any car spaces the township requires for a café.</p><h3>Outdoor seating</h3><p>Your tables and a smoker are on grass by the ranch’s end door, with the smoker about 10 ft from the wall. The sitting area is on the deck outside the barn’s sliding door. Exact places and numbers are a guess: drag, copy or delete them to match.</p><h3>Sheds</h3><p>Sizes come from 2015 lidar: the wood shed is about 30 × 18 ft and the cement shed about 15 × 12 ft. The back corner of the wood shed sits about on the county’s lot line, which is not a survey.</p><h3>Solar panels</h3><p>A ground mount behind the gap, facing due south at 30°. The 14 panels are about 6 kW and could make roughly 5,100 kWh a year, against about 5,900 on the barn roof. Trees take about a third of the sun here. Clearing every tree within 70 ft would bring it to about 5,800.</p><p>Tinicum Township wants ground panels out of the front yard, inside the 50 ft front and 35 ft side setbacks, and under 12 ft tall. This spot may be close to the front line, so ask before buying.</p>`;
const layers=()=>`<h3>Map layers</h3><div class="row"><label>Aerial photo<select id="f-img"><option value="2021" ${imgK==='2021'?'selected':''}>State 2021–23, 6 inch pixels</option><option value="2025" ${imgK==='2025'?'selected':''}>DVRPC 2025, 1 foot pixels</option><option value="" ${imgK?'':'selected'}>None</option></select></label></div><label class="ck"><input type="checkbox" id="f-sun" ${sunOn?'checked':''}>Sun map for ${SEASONS[season].on}</label>${imgK?`<div class="row"><span style="font-size:13px;color:var(--mut)">Nudge photo ${nudge.map(v=>v.toFixed(1)).join(', ')} ft</span><button data-n="-1,0" aria-label="Nudge west">←</button><button data-n="1,0" aria-label="Nudge east">→</button><button data-n="0,1" aria-label="Nudge north">↑</button><button data-n="0,-1" aria-label="Nudge south">↓</button></div>`:''}`;
function panel(){bar();const o=find();let h='';
if(mode==='park'){const L=GEO.lots.filter(l=>l.n),c=L.find(l=>l.k===lot),r=c[how],mn=r?r.ft/(how==='walk'?264:704):0;h=`<h2>Parking to the house</h2><p>The High Rocks path shows next to the Ralph Stover lot you pick. Lines follow mapped roads and trails, and the Ralph Stover ones cross the creek on Means Ford Bridge.</p><div class="seg"><button data-how="walk" class="${how==='walk'?'on':''}">Walk</button><button data-how="bike" class="${how==='bike'?'on':''}">Bike</button></div><table style="margin-top:10px">${L.map(l=>`<tr><td><button data-lot="${l.k}" class="${l.k===lot?'on':''}">${l.n}</button></td><td>${l[how]?(l[how].ft/5280).toFixed(2)+' mi':'No route'}</td><td>${l[how]?Math.max(1,Math.round(l[how].ft/(how==='walk'?264:704)))+' min':''}</td></tr>`).join('')}</table><p>Times assume 3 mph on foot and 8 mph by bike, and ignore hills. Check park hours and rules before leaving a car overnight.</p>${layers()}`}
else if(mode==='gh'){const i=GH();if(!i)h='<h2>Greenhouse</h2><p>There is no greenhouse on the plan.</p><button class="pri" data-act="addgh">Add a 6 × 16 greenhouse</button>';else{const S=SEASONS[season],sn=sunOf(i,S.sun),nS=northSide(i),Z=zonesOf(i),cnt={};Z.forEach(z=>{const c=cropAt(i,z);cnt[c]=(cnt[c]||0)+CROPS[c].per});
h=`<h2>What to grow</h2>${seas()}<p><b style="color:var(--ink)">${sn==null?'Sun not known here':sn.toFixed(1)+' h of direct sun'}</b> on ${S.on} at this spot, before losses through the panels.</p><p>${S.note}</p><h3>Beds</h3>${[nS,-nS].map(s=>`<div style="font-size:13px;color:var(--mut)">${s===nS?'North side, tall crops':'South side, low crops'}</div><div class="zones">${Z.filter(z=>z.s===s).map(z=>{const c=cropAt(i,z);return`<button data-zone="${z.s},${z.k}" style="background:${CROPS[c].c}" class="${zone&&zone.s===z.s&&zone.k===z.k?'on':''}" title="${CROPS[c].n}">${(w=>w.length>6?w.slice(0,5)+'.':w)(CROPS[c].n.split(' ')[0])}</button>`}).join('')}</div>`).join('')}<p>Left is the door end. Each square is 2 × 2 ft. Rain barrels at the far end store some heat.</p>
${zone?`<div class="row"><label>Change this square<select id="f-crop">${Object.entries(CROPS).map(([k,c])=>`<option value="${k}" ${cropAt(i,zone)===k?'selected':''}>${c.n}${sn!=null&&sn<c.min?' (wants more sun)':''}</option>`).join('')}</select></label></div>`:'<p>Click a square to change its crop.</p>'}<button data-act="resetcrops">Reset ${S.n.toLowerCase()} beds</button><h3>Planting list</h3><table>${Object.entries(cnt).filter(([c])=>c!=='empty').map(([c,n])=>`<tr><td><span class="sw" style="background:${CROPS[c].c}"></span>${CROPS[c].n}${sn!=null&&sn<CROPS[c].min?' <b>(dim)</b>':''}<br><span style="color:var(--mut);font-size:13px">${CROPS[c].t}</span></td><td>${c==='trays'?n+' trays':n}</td></tr>`).join('')}</table><p>Assumes no heating. Dates are typical for southeast Pennsylvania; shift them for your first and last frost.</p>`}}
else if(o&&sel.t==='wall'){h=`<h2>Wall</h2><div class="row">${num('len','Length',ft(dist(o.a,o.b)))}${num('t','Thickness (in)',Math.round(o.t*120)/10)}</div><p>Length is measured on the wall's center line. Changing it slides the walls attached to the far end.</p><div class="row"><button data-act="del">Delete wall</button></div>`}
else if(o&&sel.t==='op'){h=`<h2>${{door:'Door',slider:'Sliding door'}[o.k]||'Window'}</h2><div class="row">${num('w','Width',ft(o.w))}</div><div class="row">${o.k==='door'?'<button data-act="flip">Flip swing</button>':''}<button data-act="del">Delete</button></div>`}
else if(o&&sel.t==='room'){let p=0;o.P.forEach((q,i)=>p+=dist(q,o.P[(i+1)%o.P.length]));h=`<h2>Room</h2><div class="row"><label>Name<input id="f-room" value="${esc(nameOf(o)?.name||'')}" placeholder="Kitchen"></label></div><table><tr><td>Floor area</td><td>${o.A.toFixed(1)} sq ft</td></tr><tr><td>Perimeter</td><td>${ft(p)}</td></tr><tr><td>Wall area at 8 ft</td><td>${Math.round(p*8)} sq ft</td></tr></table>`}
else if(o)h=item(o,sel.t==='yard');
if(menuOn&&!h)h=CAFE.html(plan.menu,!!plan.hk);else if(mode==='house')h=`<div class="seg">${BLD.map((b,i)=>`<button data-b="${i}" class="${bld===i?'on':''}">${b.n}</button>`).join('')}</div><div class="row">${plan.floors.map((f,i)=>`<button data-fl="${i}" class="${fl===i?'on':''}">${esc(f.n)}</button>`).join('')}<button data-act="addfl">Add floor</button></div>`+(h||`<h2>${BLD[bld].n}</h2><p>${bld?'The outer walls and the main floor come from your measured plan and the printed layout. The upper floor has outer walls only.'+(plan.hk?' The bookstore café is a concept: zoning, county health and building approval all come before any work.':''):'The outer walls use the county assessor\'s sizes: 31 × 21 ft plus 24 × 25 ft. Everything inside is an estimate from photos and your description, so measure before you build or buy.'} To fix a wall, click it and type the real length.</p><label class="ck"><input type="checkbox" id="f-dims" ${dims?'checked':''}>Show wall lengths</label><button data-act="copyfl">Add this building’s outer walls here</button> ${bld===1&&fl===0?`<button data-act="kit">${plan.hk?'Show the home layout':'Show the bookstore café'}</button>`:''}<button data-act="rooms">Reset all rooms to the starting plan</button>`)+`<h3>Add furniture and fixtures</h3><div class="cat">${CAT.room.map((c,i)=>`<button data-add="room,${i}">${c[0]}</button>`).join('')}</div>`;
if(mode==='yard')h=(h||`<h2>Plan the yard</h2><p>The greenhouse starts at the back of the gap between the buildings, turned to follow the slope. The ground still rises about 2 ft under it, so it needs a leveled base. Click the greenhouse to see sun hours and clearances, or drag it to compare.</p>`)+`${solarTxt}<h3>Trail to the yurts</h3><p>A narrow footpath starting across from the bike parking, straight out from the middle of the barn, then over to the yurts. It is about 405 ft long and drops about 60 ft. The steepest part is about 25%, so plan on some steps or a switchback there.</p><h3>Yurts by the creek</h3><p>They sit on the first ground above the FEMA flood zone (blue), about 190 ft from the creek. The ground drops 2½ to 3 ft across each, so they need platforms.</p><button data-act="yurts">Go to the yurts</button><h3>Greenhouse spots to compare</h3><div class="row">${SUN.spots.map((s,i)=>`<button data-spot="${i}">${s.n}</button>`).join('')}</div><h3>Season for the sun map</h3>${seas()}${layers()}<h3>Add to the yard</h3><div class="cat">${GH()?'':'<button data-act="addgh">Greenhouse</button>'}${CAT.yard.map((c,i)=>`<button data-add="yard,${i}">${c[0]}</button>`).join('')}</div><p>Sun hours are modeled from 2015 lidar heights of the trees and buildings, not measured here. A second calculation from the raw lidar points came out 0.4 to 0.9 hours a day higher at the greenhouse, so treat them as good to about an hour, before any tree changes. If the trees are denser and 10 ft taller now, the greenhouse’s December sun drops from about 3.7 to 2.6 hours, so check the spot on a clear day. Ask Tinicum Township about setbacks and permits before building.</p>`;
h+=`<p style="margin-top:22px;font-size:13px">Planning sketch, not a survey. Parcel: Bucks County GIS. Outlines: Esri and Bucks County. Photos: PEMA and DVRPC via PASDA. Heights: USGS. Roads and trails: © OpenStreetMap contributors.</p><button data-act="reset">Start over</button>`;
const st=side.scrollTop,k=side.dataset.k;side.innerHTML=h;const kk=menuOn?'cafe':mode;side.dataset.k=kk;side.scrollTop=k===kk?st:0}
side.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,o=find();
if(d.how){how=d.how}else if(d.lot){const far=lot==='main'||d.lot==='main';lot=d.lot;if(far)setMode('park')}else if(d.season){season=d.season}
else if(d.b){bld=+d.b;setMode('house');return}else if(d.fl){fl=+d.fl;sel=null}
else if(d.n){const n=d.n.split(',');nudge=[nudge[0]+n[0]*.5,nudge[1]+n[1]*.5]}
else if(d.zone){const z=d.zone.split(',');zone={s:+z[0],k:+z[1]}}
else if(d.spot){const s=SUN.spots[d.spot];mark();let i=GH();if(!i){addGH();i=GH()}Object.assign(i,{x:s.x,y:s.y,rot:s.rot});sel={t:'yard',id:i.id};store()}
else if(d.add){const[k,n]=d.add.split(','),c=CAT[k][n];mark();const i={id:id(),k:c[0],n:c[0],x:Math.round(V.x),y:Math.round(V.y),w:c[1],d:c[2],h:c[3],rot:k==='room'?BLD[bld].rot/R:0};(k==='room'?F().items:plan.yard).push(i);sel={t:k==='room'?'item':'yard',id:i.id};store()}
else if(d.act==='del'){del();return}
else if(d.act==='dup'&&o){mark();const i={...o,id:id(),x:o.x+2,y:o.y+2,k:o.k==='Greenhouse'?'Potting shed':o.k};(sel.t==='item'?F().items:plan.yard).push(i);sel={...sel,id:i.id};store()}
else if(d.act==='flip'&&o){mark();o.flip=((o.flip||0)+1)%4;store()}
else if((d.act==='r+'||d.act==='r-')&&o){mark();o.rot=(o.rot+(d.act==='r+'?15:-15)+360)%360;store()}
else if(d.act==='addfl'){mark();plan.floors.push({n:'Floor '+(plan.floors.length+1),walls:[],ops:[],items:[],names:[]});fl=plan.floors.length-1;sel=null;store()}
else if(d.act==='copyfl'){mark();const w=BLD[bld].W;w.forEach((q,i)=>addWall(q,w[(i+1)%w.length],.5));store()}
else if(d.act==='kit'){mark();ROOMS.swapCafe(plan);sel=null;store();hint(plan.hk?'Bookstore café layout. The same button brings the home layout back.':'Home layout is back.')}
else if(d.act==='menu0'){mark();delete plan.menu;store()}
else if(d.act==='yurts'){const P=[...GEO.parcel.filter(p=>p[1]>500),...plan.yard.filter(q=>q.k==='Yurt').flatMap(corners)];go(fit(P,A,.8))}
else if(d.act==='rooms'){mark();delete plan.hk;delete plan.hn;plan.floors=ROOMS.floors();ROOMS.swapCafe(plan);fl=0;sel=null;store();hint('Rooms reset. Undo brings your version back.')}
else if(d.act==='addgh'){mark();addGH();store()}
else if(d.act==='resetcrops'){mark();for(const k in plan.crops)if(k.startsWith(season))delete plan.crops[k];store()}
else if(d.act==='reset'){if(!confirm('Clear your drawing and start over? Undo will still bring it back until you close the page.'))return;mark();plan=fresh();sel=null;fl=0;store()}
panel();draw()});
const addGH=()=>{const s=SUN.spots[0];plan.yard.push({id:'gh',k:'Greenhouse',n:'Greenhouse',w:16.24,d:6.23,h:6.56,x:s.x,y:s.y,rot:s.rot});sel={t:'yard',id:'gh'}};
side.addEventListener('change',e=>{const t=e.target,o=find();if(t.id==='f-img')imgK=t.value;else if(t.id==='f-sun')sunOn=t.checked;else if(t.id==='f-dims')dims=t.checked;
else if(t.dataset.menu){const[a,k]=t.dataset.menu.split(','),v=parseFloat(t.value);if(!(v>=0)||v>9999){hint('Enter a number of 0 or more.');panel();return}mark();plan.menu??={};(plan.menu[a]??={})[k]=a==='q'?Math.round(v):v;store();const f=document.activeElement?.dataset?.menu;panel();if(f)side.querySelector(`[data-menu="${f}"]`)?.focus();return}
else if(t.id==='f-crop'){mark();plan.crops[season+zone.s+zone.k]=t.value;store()}
else if(t.id==='f-room'&&o){const n=t.value.trim();mark();F().names=F().names.filter(q=>!inside(q.p,o.P));if(n)F().names.push({p:sel.p,name:n});store()}
else if(t.id==='f-kit'&&o&&GHP[t.value]){mark();[o.w,o.d,o.h]=GHP[t.value];store()}
else if(t.dataset.f&&o){const k=t.dataset.f,v=k==='n'?t.value.trim():k==='rot'||k==='t'?parseFloat(t.value):parse(t.value);if(k==='n'?!v:!(k==='rot'?isFinite(v):v>0)){hint('Enter a size such as 12, 12.5 or 12 6.');panel();return}mark();if(k==='len'){setLen(o,v);tidy()}else if(k==='t')o.t=v/12;else{o[k]=v;if(sel.t==='op'){const w=F().walls.find(w=>w.id===o.wall),L=dist(w.a,w.b);o.w=Math.min(o.w,L);o.pos=Math.max(o.w/2,Math.min(L-o.w/2,o.pos))}}store()}
panel();draw()});
$('#modes').addEventListener('click',e=>{const m=e.target.dataset.m;if(m){end3();skip3=false;V.p=1;$('#b3d').classList.remove('on');setMode(m)}});
$('#tools').addEventListener('click',e=>{const t=e.target.dataset.t;if(t)setTool(t)});$('#zoom').addEventListener('click',e=>{const z=+e.target.dataset.z;if(z)zoom(z)});
$('#b3d').onclick=()=>{const on=V.p>.95;end3();view3(on);bar()};$('#bn').onclick=()=>go({rot:Math.abs(V.rot-A)<.01?(mode==='house'?-BLD[bld].rot:0):A});
$('#undo').onclick=()=>step(ups,downs);$('#redo').onclick=()=>step(downs,ups);
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)};
$('#png').onclick=()=>cv.toBlob(b=>dl(b,'stover-'+mode+'.png'));$('#save').onclick=()=>dl(new Blob([JSON.stringify(plan,null,1)],{type:'application/json'}),'plan.json');
$('#load').onclick=()=>$('#file').click();$('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const p=JSON.parse(await f.text());if(!okPlan(p))throw 0;mark();plan=upd(p);plan.crops??={};fl=0;sel=null;done()}catch{hint('That file is not a plan saved from this page.')}e.target.value=''};
let first=true;const ro=new ResizeObserver(()=>{const b=cv.parentElement.getBoundingClientRect(),d=devicePixelRatio||1;W=b.width;H=b.height;if(!W||!H)return;cv.width=W*d;cv.height=H*d;if(first){first=false;setMode('yard');if(!GH()){}else sel={t:'yard',id:GH().id};panel()}draw()});ro.observe(cv.parentElement);
// a plan.json published next to the page becomes the starting plan for people with no saved drawing
if(!stored&&location.protocol.startsWith('http'))fetch('plan.json').then(r=>r.ok?r.json():null).then(p=>{if(okPlan(p)&&!ups.length){plan=upd(p);plan.crops??={};panel();draw()}}).catch(()=>{});
}
