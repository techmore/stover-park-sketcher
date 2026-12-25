/* Starting floor plans, in feet.
   Ranch: 31 x 21 plus 24 x 25 (county assessor card). Room order is the owner's; inside walls, doors and windows are estimates from photos.
   Barn: 30 deep, 29 x 36.5 inside (tape measure). Layout traced from the owner's printed floor plan. */
{
const B=GEO.barn,O=B[1],un=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]},U=un(B[1],B[0]),N=[-U[1],U[0]],ROT=Math.atan2(U[1],U[0])*180/Math.PI;
const r3=v=>Math.round(v*1000)/1000,at=(u,v)=>[r3(O[0]+U[0]*u+N[0]*v),r3(O[1]+U[1]*u+N[1]*v)];
// barn frame: u runs from the far end toward the ranch, v runs back from the parking side
const barnOut=[at(.5,2),at(38,2),at(38,32),at(.5,32)];
const ranchOut=[[.5,2],[31.5,2],[31.5,1],[55.5,1],[55.5,26],[31.5,26],[31.5,23],[.5,23]];
const loop=(P,k)=>P.map((p,i)=>({id:k+i,a:p.slice(),b:P[(i+1)%P.length].slice(),t:.5}));
const barnC=[at(.75,2.25),at(37.75,2.25),at(37.75,31.75),at(.75,31.75)];
// inset by half a wall; the two inside corners of the step go the other way
const ranchC=[[.75,2.25],[31.75,2.25],[31.75,1.25],[55.25,1.25],[55.25,25.75],[31.75,25.75],[31.75,22.75],[.75,22.75]];
// position on the photographed plan (pixels) to barn feet
const px=(x,y)=>{const l=468+(y-283)*.015,r=1328-(y-270)*.004,u=1+(x-l)/(r-l)*36.5,b=958-(x-475)*.02,t=285-(x-475)*.0165;return[u,2.5+(b-y)/(b-t)*29]};
const I=[];
const it=(k,x,y,w,d,h,rot=0,n=k)=>{let[u,v]=px(x,y);const W=rot%180?d:w,D=rot%180?w:d;u=Math.max(1+W/2,Math.min(37.5-W/2,u));v=Math.max(2.5+D/2,Math.min(31.5-D/2,v));const p=at(u,v);I.push({id:'b'+I.length,k,n,x:p[0],y:p[1],w,d,h,rot:r3(ROT+rot)})};
it('Rug',640,430,9.6,6.4,.05);it('Coffee table',648,436,3.9,2.6,1.4);
it('Sofa',780,445,8.8,2.5,2.7,90);it('Sofa',675,525,6.4,2.5,2.7);
it('Media cabinet',652,297,9.1,1.2,2);it('Cabinet',495,558,5.3,1.6,3,90);it('Cabinet',590,940,9.2,1.1,2.5);it('Cabinet',915,305,7.7,1.8,3);
it('Dining table',690,748,6.5,2.9,2.5,90);
for(const y of[700,748,797])for(const x of[645,735])it('Chair',x,y,1.5,1.5,2.8);
it('Island',1020,765,5.8,5.8,3);for(const y of[732,788])it('Chair',935,y,1.2,1.2,2.4,0,'Stool');
it('Counter',1158,800,12.2,2,3,90);it('Range',1157,690,2.7,2,3.05,90);it('Kitchen sink',1157,768,3.6,1.9,3.05,90);
it('Counter',983,920,10.1,2,3);it('Cabinet',820,925,3.8,1.9,3);it('Counter',1105,600,4.6,2,3);
it('Fridge',1020,575,2.6,2,5.8);it('Desk',1140,553,3.2,1.5,2.5);it('Chair',1140,524,1.5,1.5,2.8);
it('Stairs',1100,327,4,12.2,4,90);it('Stairs',1206,391,3.1,1.3,1,0,'Bottom steps');it('Rug',1147,443,5.9,1.9,.05);
it('Toilet',1297,568,1.6,2.2,2.5);it('Vanity',1207,632,2.4,1.6,2.8,90);it('Shower',1280,705,3.2,3.2,6.7);
it('Cabinet',1268,795,3.8,1.7,3,90);it('Water tank',1213,917,1.9,1.9,5);it('Water heater',1260,915,1.8,1.8,5);
const dk=(n,u,w)=>{const p=at(u,17);I.unshift({id:'dk'+u,k:'Deck',n,x:p[0],y:p[1],w,d:30,h:.3,rot:r3(ROT)})};dk('Deck (on the plan)',-4.75,10.3);dk('Side deck',41,6);
const walls=[...loop(ranchC,'r'),...loop(barnC,'w')],wall=(i,a,b)=>walls.push({id:i,a,b,t:.375}),ln=(i,x1,y1,x2,y2)=>{const f=(x,y)=>{let[u,v]=px(x,y);if(x>1310)u=37.75;if(y>930)v=2.25;if(y<290)v=31.75;return at(u,v)};wall(i,f(x1,y1),f(x2,y2))};
ln('b-long',1183,533,1183,945);ln('b-top',1183,533,1325,533);ln('b-mid',1183,748,1325,748);ln('b-cl1',1247,275,1247,353);ln('b-cl2',1247,353,1325,353);
const ops=[],op=(wall,k,w,pos,flip=0)=>ops.push({id:'o'+ops.length,wall,k,w,pos:r3(pos),flip});
// w0 parking side, w1 end toward the ranch, w2 back, w3 far end
const u=x=>px(x,600)[0]-.75,v=y=>px(1325,y)[1]-2.25,vl=y=>px(475,y)[1]-2.25;
op('w0','window',6,u(640));op('w0','window',2.8,u(1063));op('w2','window',6.4,37-u(645));
op('w1','door',3,22.3,0);ops.push({id:'o4'});op('w1','window',2.2,v(625));
op('w3','slider',10,29.5-vl(790));op('w3','window',5,29.5-vl(408));
op('b-top','door',2.6,(1217-1183)/23.3);op('b-mid','door',2,(1217-1183)/23.3);ops.splice(ops.findIndex(o=>o.id==='o4'),1);
// ranch: open area and bathroom at the left end, bedrooms in the middle facing an open kitchen (no hallway), church room on the right
const RW=[['r-liv',31.75,2.25,31.75,22.75],['r-bed',11,13.25,31.75,13.25],['r-bedL',11,2.25,11,13.25],['r-bedM',21.4,2.25,21.4,13.25],['r-kitL',11,16,11,22.75],['r-clo',14,18,14,22.75],['r-cloB',11,18,14,18],['r-bath',.75,16,11,16]].map(([i,a,b,c,d])=>({id:i,a:[a,b],b:[c,d],t:.375}));
const RO=[['r0','window',2.5,13],['r0','window',2.5,25.75],['r2','window',3.5,18.5],['r4','window',6,10.2],['r4','door',3,16.7,1],['r6','window',2,3.3],['r6','window',2.7,10.3],['r6','window',3.5,23.3],['r7','door',3,10,0],['r7','window',6,16.2],
['r-liv','door',2.67,12.8,2],['r-bed','door',2.5,8,2],['r-bed','door',2.5,12.8,3],['r-bath','door',2.3,8.6,0],['r-cloB','door',2.2,1.5,2]].map(([w,k,n,p,f],i)=>({id:'ro'+i,wall:w,k,w:n,pos:p,flip:f||0}));
const RI=[['Queen bed',14.2,6.2,5,6.7,2],['Queen bed',28.7,6.2,5,6.7,2],
['Counter',24.5,21.4,13.5,2.1,3],['Kitchen sink',28.4,21.4,2.75,2,3.05],['Range',30.4,18.9,2.5,2.2,3,90],['Fridge',15.9,21.4,2.8,2.5,5.6],
['Bathtub',2.4,19.4,5,2.6,1.8,90],['Vanity',5.4,17.2,2.5,1.8,2.8],['Toilet',5.2,21.2,1.6,2.4,2.5],['Washer',9.6,21.2,2.3,2.5,5.5,0,'Washer and dryer'],
['Fireplace',54,13.5,6,2,4,90],// oratory: two choirs face each other across the aisle, altar under the window, fireplace left clear
['Altar',43.5,22,5,2.5,3.2],['Cross',47.3,24.2,1.8,.5,7,0,'Crucifix'],['Lectern',48.6,20.6,2,1.6,3.8],['Choir stalls',39,12,10,2,3.2,90],['Choir stalls',48,12,10,2,3.2,90],
...[38.7,41.1,43.5,45.9,48.3].map(x=>['Chair',x,3.6,1.6,1.6,2.8,0,'Guest seat']),['Kneeler',36,21.8,2,1.6,2.8],['Statue',53.6,23.8,1.5,1.5,5,0,'St. Benedict'],['Bookcase',34,2,3.5,1,6,0,'Prayer books'],['Block chimney',22.4,1,2,1.6,13]].map(([k,x,y,w,d,h,rot,n],i)=>({id:'ri'+i,k,n:n||k,x,y,w,d,h,rot:rot||0}));
const RN=[[22.5,17,'Open kitchen'],[6,20,'Bathroom'],[19.1,5.5,'Bedroom'],[23.9,5.5,'Bedroom'],[12.5,20.6,'Closet'],[43.5,14.5,'Oratory']].map(([x,y,name])=>({p:[x,y],name,at:1}));
walls.push(...RW);ops.push(...RO);I.push(...RI);
const cp=v=>JSON.parse(JSON.stringify(v)),near=p=>p[0]>-1&&p[0]<57&&p[1]>-1&&p[1]<28;
// plans saved with the first, three-section ranch: fill in the rooms only if nothing inside the ranch was changed
const fillRanch=p=>{const f=p.floors[0],mine=f.walls.filter(w=>near(w.a)),old=[...loop(ranchC,'r'),{id:'r-kit',a:[11,2.25],b:[11,22.75],t:.375},{id:'r-liv',a:[31.75,2.25],b:[31.75,22.75],t:.375}],nn=f.names.filter(n=>near(n.p)).map(n=>n.name).join();
if(JSON.stringify(mine)===JSON.stringify(old)&&!f.ops.some(o=>mine.some(w=>w.id===o.wall))&&!f.items.some(i=>near([i.x,i.y]))&&nn==='Kitchen,Bedrooms and bath,Living and dining'){f.walls=[...f.walls.filter(w=>w.id!=='r-kit'&&w.id!=='r-liv'),...cp(RW)];f.ops.push(...cp(RO));f.items.push(...cp(RI));f.names=[...f.names.filter(n=>!near(n.p)),...cp(RN)]}p.fp=2;return p};
const nm=(x,y,name)=>({p:at(...px(x,y)),name});
// Bookstore café for the barn. Stairs, bathroom, utility and plumbing wall stay put; the home layout waits in p.hk / p.hn.
// plans saved with an earlier ranch layout: redraw the inside only if nothing in the ranch was changed
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h};
const ranchSig=f=>{const w=f.walls.filter(w=>near(w.a));return hash(JSON.stringify([w,f.ops.filter(o=>w.some(w=>w.id===o.wall)),f.items.filter(i=>near([i.x,i.y])),f.names.filter(n=>near(n.p))]))};
const openKitchen=p=>{const f=p.floors[0];if([2985761497,1322021132].includes(ranchSig(f))){const inn=new Set(f.walls.filter(w=>near(w.a)).map(w=>w.id)),keep=loop(ranchC,'r');f.walls=[...cp(keep),...f.walls.filter(w=>!near(w.a)),...cp(RW)];f.ops=[...f.ops.filter(o=>!inn.has(o.wall)),...cp(RO)];f.items=[...f.items.filter(i=>!near([i.x,i.y])),...cp(RI)];f.names=[...f.names.filter(n=>!near(n.p)),...cp(RN)]}return p};
const uv=(x,y)=>{const o=at(0,0),e=at(1,0),f=at(0,1),X=x-o[0],Y=y-o[1];return[X*(e[0]-o[0])+Y*(e[1]-o[1]),X*(f[0]-o[0])+Y*(f[1]-o[1])]};
const cafe=()=>{const F=[],a=(k,n,u,v,w,d,h,rot=0,z=0)=>{const q=at(u,v);F.push({id:'fk'+F.length,k,n,x:q[0],y:q[1],w,d,h,rot:r3(ROT+rot),...(z?{z}:{})})};
// the front of every piece is its local -y side: rot 0 faces the parking side, 90 the ranch, 180 the back, 270 the far end
a('Entry mat','Entry mat',35.4,24.5,3.4,3,.06,90);a('Rug','Rug',6.4,24.5,8,7,.05);
// kitchen
a('3-bay sink','3-bay sink',24.6,3.8,8,2.3,3,180);a('Mop sink','Mop sink',29.9,3.7,2,2,1.2,180);a('Range','Oven',29.75,6.6,3,2.6,5,270);a('Hand sink','Hand sink',30.4,9,1.4,1.3,3,270);
a('Fridge','Reach-in',21.7,6.6,2.5,2.7,6.5,90);a('Speed rack','Sheet pan rack',21.25,8.9,1.7,1.8,5.7,90);a('Island','Prep table',24.7,11,5,2.3,3);a('Stand mixer','Stand mixer',26.4,11.1,.95,1.3,1.5,180,3);a('Dough trays','Dough trays',23.6,11,1.5,2.1,.5,0,3);a('Wall shelf','Drying shelf',22.4,3,3.6,1,.9,180,5);a('Trash bin','Trash bin',21,11.5,1.3,1.3,2.3);
// bar and counter: staff stand between them, customers order from the back side
a('Counter','Espresso bar',23.8,13.8,7,2,3.5,180);a('Hand sink','Hand sink',30.4,14.6,1.4,1.3,3,270);
a('Coffee machine','Jura ENA Micro',21.1,13.75,.76,1.46,1.06,180,3.5);a('Cups','Cups',22.6,13.7,1.5,1.1,.9,180,3.5);a('Samovar','Samovar',25,13.8,1.2,1.2,1.7,180,3.5);a('Kettle','Kettle',26.1,13.9,.6,.6,.8,180,3.5);a('Hand press','Hand press',26.85,13.8,.5,.5,.95,180,3.5);
a('Menu board','Menu board',23.8,12.78,6,.15,2.2,180,5);
a('Pastry case','Pastry case',21.3,18.8,3.6,2.2,4.2,180);a('Coffee counter','Coffee counter',24.2,18.8,2.2,2.2,3.5,180);a('Register','Register',24.2,18.7,1.7,1,1,0,3.5);a('Coffee counter','Low counter',26.8,18.8,3,2.2,2.83,180);
a('Condiment station','Milk and sugar',14.4,18.7,3,1.5,3,180);a('Bins','Trash and recycling',12,18.7,1.6,1.3,2.8,180);
// seating
a('Window bar','Window bar',8.1,3.2,6,1.3,3.4,180);for(const u of[6.1,8.1,10.1])a('Stool','Stool',u,4.75,1.2,1.2,2.4,180);
a('Café table','Café table',7.5,9.9,2.5,2.5,2.5);a('Chair','Chair',5.5,9.9,1.5,1.5,2.8,90);a('Chair','Chair',9.5,9.9,1.5,1.5,2.8,270);
a('Café table','Wheelchair table',7.5,14.4,2.5,2.5,2.5);a('Chair','Chair',9.5,14.4,1.5,1.5,2.8,270);
a('Banquette','Banquette',18.9,7.5,8,1.8,3,270);for(const v of[5.5,9.5]){a('Square table','Table',16.6,v,2,2,2.5,90);a('Chair','Chair',14.7,v,1.5,1.5,2.8,90)}
// reading corner and books
a('Coffee table','Low table',6.4,24.5,3,2,1.4);for(const[u,v,r]of[[3.4,26.3,90],[3.4,22.7,90],[9.4,26.3,270],[9.4,22.7,270]])a('Armchair','Armchair',u,v,2.7,2.7,2.7,r);
a('Side table','Side table',2.9,24.5,.85,.85,1.9);a('Floor lamp','Floor lamp',3.4,28.8,1.3,1.3,5.4);a('Plant','Plant',2,30.5,1.5,1.5,4.6);a('Plant','Plant',2,3.4,1.3,1.3,3.4);
for(const u of[12.8,16,19.2])a('Bookcase','Books',u,30.9,3,1.1,7);for(const v of[16.6,19.7])a('Bookcase','Books',1.6,v,3,1.1,7,90);for(const u of[13.2,18.6])a('Bookshelf','Books',u,25.1,4.3,2,4.4,90);
a('Bookshelf','New books',25.6,24.2,3,1.8,2.6,180);
// entry
a('Coat hooks','Coat hooks',33.6,20.65,3,.35,1.2,180,4.9);a('Notice board','Notice board',30.98,16.9,2.6,.12,2,270,4.4);a('Fire extinguisher','Fire extinguisher',36.9,21.2,.5,.5,1.7,270,2.4);
const L=walls.find(w=>w.id==='b-long'),A=uv(...L.a),B=uv(...L.b),e=A[0]+(B[0]-A[0])*(12.5-A[1])/(B[1]-A[1]);
const W=[['fk-w',20,2.25,20,12.5],['fk-n',20,12.5,e,12.5]].map(([i,x,y,X,Y])=>({id:i,a:at(x,y),b:at(X,Y),t:.375}));
return{F,W,O:[{id:'fk-d',wall:'fk-n',k:'door',w:2.8,pos:9,flip:2}],N:[[22.9,8.7,'Kitchen'],[12.7,14.6,'Bookstore café']].map(([u,v,name])=>({p:at(u,v),name,at:1,fk:1}))}};
// the owner's Jura ENA Micro, a samovar and a hand press stand on the espresso bar, wherever that is
const machines=p=>{const I=p.floors[0].items,b=I.find(i=>i.n==='Espresso bar');if(!b||I.some(i=>i.k==='Coffee machine'))return p;const c=Math.cos(b.rot*Math.PI/180),s=Math.sin(b.rot*Math.PI/180);
[['Coffee machine','Jura ENA Micro',-2.9,.76,1.46,1.06],['Samovar','Samovar',2,1.2,1.2,1.7],['Hand press','Hand press',3.05,.5,.5,.95]].forEach(([k,n,x,w,d,h],j)=>I.push({id:'fkm'+j,k,n,x:b.x+x*c,y:b.y+x*s,w,d,h,z:b.h||3.5,rot:(b.rot+180)%360}));return p};
const swapCafe=p=>{const f=p.floors[0],own=x=>!String(x.id||'').startsWith('fk');
if(p.hk){f.items=[...f.items.filter(own),...p.hk];f.walls=f.walls.filter(own);f.ops=f.ops.filter(own);f.names=[...f.names.filter(n=>!n.fk),...(p.hn||[])];delete p.hk;delete p.hn;return p}
const zone=(x,y)=>{const[u,v]=uv(x,y);return u>.5&&v>2&&v<32&&(u<31.2||u<33&&v>21&&v<27)},out=i=>!/Stairs|Deck/.test(i.k)&&zone(i.x,i.y),c=cafe();
p.hk=f.items.filter(out);p.hn=f.names.filter(n=>zone(...n.p));f.items=[...f.items.filter(i=>!out(i)),...c.F];f.names=[...f.names.filter(n=>!zone(...n.p)),...c.N];f.walls.push(...c.W);f.ops.push(...c.O);return machines(p)};
// the barn entrance facing the ranch is one door; older plans had it drawn as a pair
const oneDoor=f=>{const a=f.ops.find(o=>o.id==='o3'),b=f.ops.find(o=>o.id==='o4');if(a&&b&&a.wall==='w1'&&b.wall==='w1'&&a.pos===20.852&&b.pos===23.752&&a.w===3&&b.w===3){a.pos=22.3;f.ops=f.ops.filter(o=>o!==b)}return f};
// earlier versions drew a stove by the barn's sliding door that was never there
const noStove=p=>{p.floors[0].items=p.floors[0].items.filter(i=>i.k!=='Stove');if(p.hk)p.hk=p.hk.filter(i=>i.k!=='Stove');return p};
// Turn pieces the right way round: backs to the nearest wall, seats toward the nearest table. The front is the local -y side.
const BACK=/bed$|Dresser|Desk|Bookcase|Range|Fridge|sink$|Toilet|Vanity|Washer|Dryer|Fireplace|^Counter|abinet|Shower|Bathtub/,SEAT={Chair:/table|Desk|Island|Altar/,Armchair:/table/,Sofa:/Coffee table/,'Choir stalls':/Choir/,Kneeler:/Altar/};
const orient=(items,W)=>{const seg=(p,a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],t=Math.max(0,Math.min(1,((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2||1)));return Math.hypot(p[0]-a[0]-d[0]*t,p[1]-a[1]-d[1]*t)};
for(const i of items){const sq=Math.abs(i.w-i.d)<.05,o=sq?[0,90,180,270]:[0,180],dir=r=>{const t=(i.rot+r)*Math.PI/180;return[-Math.sin(t),Math.cos(t)]};let f=null;
if(SEAT[i.k]){let m=null;for(const q of items)if(q!==i&&SEAT[i.k].test(q.k)){const d=Math.hypot(q.x-i.x,q.y-i.y);if(!m||d<m.d)m={d,q}}if(m&&m.d<(i.k==='Chair'?7:12))f=r=>{const b=dir(r);return b[0]*(m.q.x-i.x)+b[1]*(m.q.y-i.y)}}
else if(BACK.test(i.k)&&W.length)f=r=>{const b=dir(r),p=[i.x+b[0]*i.d/2,i.y+b[1]*i.d/2];return Math.min(...W.map(w=>seg(p,w.a,w.b)))};
if(f){const best=o.reduce((a,r)=>f(r)<f(a)-.02?r:a,0);if(best)i.rot=r3((i.rot+best)%360)}}return items};
orient(I,walls);
// plans saved with the plainer café get the detailed one, unless somebody changed the furniture
const cafeSig=f=>hash(JSON.stringify(f.items.filter(i=>String(i.id).startsWith('fk')).map(i=>[i.k,i.n,i.x,i.y,i.w,i.d,i.h,i.rot].join()).sort()));
const detail=p=>{if(p.fd)return p;const f=p.floors[0],own=i=>!String(i.id).startsWith('fk');
const add=p.hk&&f.items.every(i=>!own(i)||/Stairs|Deck/.test(i.k)||!(([u,v])=>u>.5&&v>2&&v<32&&u<31.2)(uv(i.x,i.y)))&&cafeSig(f)===3448970660;
if(add)f.items=f.items.filter(own);orient(f.items,f.walls);if(p.hk)orient(p.hk,f.walls.filter(w=>!String(w.id).startsWith('fk')));if(add){f.items.push(...cafe().F);f.names.forEach(n=>{if(n.fk&&n.name==='Bookstore café')n.p=at(12.7,14.6)})}p.fd=1;return p};
// Draft of the apartment upstairs. Known: the apartment has three bedrooms (left, center, front right), a bath, a kitchen and living space, and where the stairs come up.
// Everything else, windows included, is a proposal. Same frame as the main floor; the bath sits over the one below.
const upper=()=>{const W=loop(barnC,'w'),O=[],J=[],wl=(i,u,v,U,V)=>W.push({id:i,a:at(u,v),b:at(U,V),t:.375}),op=(wall,k,w,pos,flip=0)=>O.push({id:'u'+O.length,wall,k,w,pos:r3(pos),flip}),a=(k,n,u,v,w,d,h,rot=0,z=0)=>{const q=at(u,v);J.push({id:'ua'+J.length,k,n,x:q[0],y:q[1],w,d,h,rot:r3((ROT+rot)%360),...(z?{z}:{})})};
wl('u-bed',.75,13.2,37.75,13.2);wl('u-d1',12.9,2.25,12.9,13.2);wl('u-d2',25.1,2.25,25.1,13.2);
wl('u-c1',10.55,2.25,10.55,7.6);wl('u-c1e',10.55,7.6,12.9,7.6);wl('u-c2',22.55,2.25,22.55,7.6);wl('u-c2e',22.55,7.6,25.1,7.6);wl('u-c3',27.55,2.25,27.55,7.6);wl('u-c3e',25.1,7.6,27.55,7.6);
wl('u-wet',31.35,13.2,31.35,26.9);wl('u-bath',31.35,21.2,37.75,21.2);wl('u-st',17.9,26.9,37.75,26.9);wl('u-stw',17.9,26.9,17.9,31.75);wl('u-stc',34.1,26.9,34.1,31.75);
op('w0','window',3.5,4.9);op('w0','window',3.5,16.4);op('w0','window',3.5,31.8);op('w1','window',3,5.4);op('w1','window',2,12.6);op('w2','window',5,27.6);op('w2','window',2.5,9.9);op('w3','window',5,6.7);op('w3','window',3,14.2);
op('u-bed','door',2.6,8.7,3);op('u-bed','door',2.6,20.8,3);op('u-bed','door',2.6,27.9,2);op('u-c1','door',2.2,3.4,0);op('u-c2','door',2.2,3.4,0);op('u-c3','door',2.2,3.4,2);
op('u-wet','door',2.5,1.75,2);op('u-wet','door',2.4,9.7,2);op('u-st','door',2.8,2,3);op('u-st','door',2.2,17.8,2);
// stairs up from the main floor
{const st=I.find(i=>i.k==='Stairs'&&i.d>6),[u,v]=uv(st.x,st.y);a('Stair opening','Stairs down',u,v,4,12.2,.1,90)}
// left, center and front right bedrooms
a('Queen bed','Queen bed',4.5,8.7,5,6.7,2,90);for(const v of[5.4,12])a('Side table','Night table',1.7,v,1.1,1.1,1.9);a('Dresser','Dresser',5.5,3.3,4.5,1.6,2.7,180);
a('Twin bed','Twin bed',16.35,9.9,3.2,6.3,2,90);a('Side table','Night table',13.8,7.5,1.1,1.1,1.9);a('Desk','Desk',17.15,3.8,5,2.4,2.5,180);a('Chair','Chair',17.15,5.6,1.5,1.5,2.8,0);a('Bookcase','Books',13.65,4.2,2.6,1,5,90);
a('Queen bed','Queen bed',34,8.7,5,6.7,2,270);for(const v of[5.5,11.9])a('Side table','Night table',36.8,v,1.1,1.1,1.9);a('Dresser','Dresser',32.55,3.3,4.5,1.6,2.7,180);
// bath over bath, laundry beside it
a('Vanity','Vanity',36.6,14.85,2.5,1.8,2.8,270);a('Toilet','Toilet',36.25,17.25,1.6,2.4,2.5,270);a('Bathtub','Bathtub',34.95,19.65,5,2.6,1.8,180);a('Washer','Washer and dryer',36.2,22.7,2.3,2.5,5.5,270);
// kitchen on the stair wall, sink nearest the bath
a('Counter','Counter',22.5,25.65,1.2,2.1,3);a('Range','Range',24.35,25.6,2.5,2.2,3);a('Counter','Counter',28.25,25.65,5.3,2.1,3);a('Kitchen sink','Kitchen sink',28.4,25.65,2.75,2,3.05);a('Fridge','Fridge',29.85,18.9,2.8,2.5,5.6,270);a('Island','Island',23.9,20.2,4,2.6,3,180);for(const u of[22.9,24.9])a('Stool','Stool',u,18.1,1.2,1.2,2.4);
// eating and living
a('Dining table','Dining table',15.8,18.7,5,3,2.5);for(const u of[14.5,17.1])for(const[v,t]of[[16.8,180],[20.6,0]])a('Chair','Chair',u,v,1.5,1.5,2.8,t);
a('Rug','Rug',6,25,8,7,.05,90);a('Media cabinet','Media cabinet',1.7,25,5.5,1.3,2,90);a('Coffee table','Coffee table',6.2,25,4,2,1.4,90);a('Sofa','Sofa',9.8,25,7,3,2.7,270);a('Armchair','Armchair',6.2,29.4,2.8,2.8,2.7,0);
a('Bookcase','Books',17.1,29.3,3.2,1.1,7,270);a('Floor lamp','Floor lamp',11.2,29.6,1.3,1.3,5.4);a('Plant','Plant',2,30.4,1.5,1.5,4.6);
return{n:'Upper',walls:W,ops:O,items:J,names:[[6,11.6,'Left bedroom'],[19,11.9,'Center bedroom'],[30.3,11.9,'Front right bedroom'],[33.2,16.8,'Bath'],[33.4,24.6,'Laundry'],[7,16.5,'Living and kitchen'],[25.8,27.6,'Stairs'],[35.9,29.3,'Closet'],[11.7,4.6,'Closet'],[23.8,4.6,'Closet'],[26.3,4.6,'Closet']].map(([u,v,name])=>({p:at(u,v),name,at:1}))}};
// fill the upstairs in on saved plans only if it is still the bare shell
const fillUpper=p=>{if(p.uf)return p;p.uf=1;const f=p.floors[1];if(f&&f.n==='Upper'&&f.walls.length===4&&!f.ops.length&&!f.items.length&&f.names.length<2&&f.walls.every((w,i)=>[0,1].every(k=>Math.abs(w.a[k]-barnC[i][k])<.01)))p.floors[1]=upper();return p};
window.ROOMS={fillUpper,detail,cafeSig,uv,machines,noStove,ranchSig,openKitchen,oneDoor,solar:{x:at(23.5,9.6)[0],y:at(23.5,9.6)[1],rot:r3(ROT)},swapCafe,fillRanch,barnOut,ranchOut,barnC,ranchC,floors:()=>JSON.parse(JSON.stringify([
{n:'Main',walls,ops,items:I,names:[...RN,nm(860,640,'Living, dining, kitchen'),nm(1250,640,'Bathroom'),nm(1230,850,'Utility'),nm(1290,310,'Closet')]},
upper(),{n:'Basement',walls:[],ops:[],items:[],names:[]}]))};
}
