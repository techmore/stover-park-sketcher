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
it('Stove',510,838,1.8,2.6,3);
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
op('w1','door',3,v(465),0);op('w1','door',3,v(398),1);op('w1','window',2.2,v(625));
op('w3','slider',10,29.5-vl(790));op('w3','window',5,29.5-vl(408));
op('b-top','door',2.6,(1217-1183)/23.3);op('b-mid','door',2,(1217-1183)/23.3);
// ranch: open area and bathroom at the left end, bedrooms and galley kitchen in the middle, church room on the right
const RW=[['r-liv',31.75,2.25,31.75,22.75],['r-bed',11,11.25,31.75,11.25],['r-bedL',11,2.25,11,11.25],['r-bedM',21.4,2.25,21.4,11.25],['r-kit',11,14.25,31.75,14.25],['r-kitL',11,14.25,11,22.75],['r-clo',14,14.25,14,22.75],['r-bath',.75,16,11,16]].map(([i,a,b,c,d])=>({id:i,a:[a,b],b:[c,d],t:.375}));
const RO=[['r0','window',2.5,13],['r0','window',2.5,25.75],['r2','window',3.5,18.5],['r4','window',6,10.2],['r4','door',3,16.7,1],['r6','window',2,3.3],['r6','window',2.7,10.3],['r6','window',3.5,23.3],['r7','door',3,10,0],['r7','window',6,16.2],
['r-liv','door',2.67,10.5,2],['r-bed','door',2.5,8,2],['r-bed','door',2.5,12.8,3],['r-kit','door',2.67,5,0],['r-bath','door',2.3,8.6,0],['r-clo','door',2.3,2,0]].map(([w,k,n,p,f],i)=>({id:'ro'+i,wall:w,k,w:n,pos:p,flip:f||0}));
const RI=[['Queen bed',14.2,5.9,5,6.7,2],['Queen bed',28.7,5.9,5,6.7,2],
['Counter',24.5,21.4,13.5,2.1,3],['Kitchen sink',28.4,21.4,2.75,2,3.05],['Range',30.4,18.9,2.5,2.2,3,90],['Fridge',30.3,16.1,2.8,2.5,5.6,90],
['Bathtub',2.4,19.4,5,2.6,1.8,90],['Vanity',5.4,17.2,2.5,1.8,2.8],['Toilet',5.2,21.2,1.6,2.4,2.5],['Washer',9.6,21.2,2.3,2.5,5.5,0,'Washer and dryer'],
['Fireplace',54,13.5,6,2,4,90],['Sofa',36.5,6,7,3,2.7,90],['Dining table',45,20,6,3.2,2.5],['Block chimney',22.4,1,2,1.6,13]].map(([k,x,y,w,d,h,rot,n],i)=>({id:'ri'+i,k,n:n||k,x,y,w,d,h,rot:rot||0}));
const RN=[[6,9,'Open area'],[6,20,'Bathroom'],[19.1,5.5,'Bedroom'],[23.9,5.5,'Bedroom'],[22,18,'Galley kitchen'],[12.5,20,'Closet'],[45,12,'Church room']].map(([x,y,name])=>({p:[x,y],name,at:1}));
walls.push(...RW);ops.push(...RO);I.push(...RI);
const cp=v=>JSON.parse(JSON.stringify(v)),near=p=>p[0]>-1&&p[0]<57&&p[1]>-1&&p[1]<28;
// plans saved with the first, three-section ranch: fill in the rooms only if nothing inside the ranch was changed
const fillRanch=p=>{const f=p.floors[0],mine=f.walls.filter(w=>near(w.a)),old=[...loop(ranchC,'r'),{id:'r-kit',a:[11,2.25],b:[11,22.75],t:.375},{id:'r-liv',a:[31.75,2.25],b:[31.75,22.75],t:.375}],nn=f.names.filter(n=>near(n.p)).map(n=>n.name).join();
if(JSON.stringify(mine)===JSON.stringify(old)&&!f.ops.some(o=>mine.some(w=>w.id===o.wall))&&!f.items.some(i=>near([i.x,i.y]))&&nn==='Kitchen,Bedrooms and bath,Living and dining'){f.walls=[...f.walls.filter(w=>w.id!=='r-kit'&&w.id!=='r-liv'),...cp(RW)];f.ops.push(...cp(RO));f.items.push(...cp(RI));f.names=[...f.names.filter(n=>!near(n.p)),...cp(RN)]}p.fp=2;return p};
const nm=(x,y,name)=>({p:at(...px(x,y)),name});
// Food-service kitchen option for the barn. Swaps the home kitchen out and keeps it in p.hk so it can be swapped back.
const kit=()=>{const F=[],a=(k,n,u,v,w,d,h,rot=0)=>{const q=at(u,v);F.push({id:'fk'+F.length,k,n,x:q[0],y:q[1],w,d,h,rot:r3(ROT+rot)})};
a('Vent hood','Vent hood above',29.05,8.6,7,3.9,.05,90);a('3-bay sink','3-bay sink',23.4,3.8,8,2.3,3);a('Mop sink','Mop sink',29.9,3.7,2,2,1.2);
a('Range','Range',29.75,10.2,3,2.6,3,90);a('Counter','Griddle',29.75,7.2,2.5,2.4,3,90);a('Hand sink','Hand sink',30.3,13.4,1.4,1.3,3,90);a('Hand sink','Hand sink',18.2,3.6,1.4,1.3,3);
a('Fridge','Reach-in',18.7,6.6,2.5,2.7,6.5,90);a('Fridge','Freezer',18.7,9.3,2.5,2.7,6.5,90);a('Prep sink','Prep sink',24.2,14.6,4,2,3);a('Island','Prep table',24.2,10,5,2.5,3,90);
const L=walls.find(w=>w.id==='b-long'),A=uv(...L.a),B=uv(...L.b),e=A[0]+(B[0]-A[0])*(16-A[1])/(B[1]-A[1]);
const W=[['fk-w',17,2.25,17,16],['fk-n',17,16,e,16]].map(([i,x,y,X,Y])=>({id:i,a:at(x,y),b:at(X,Y),t:.375})),O=[{id:'fk-d',wall:'fk-w',k:'door',w:3,pos:11.3,flip:0},{id:'fk-s',wall:'fk-n',k:'window',w:4,pos:11.2,flip:0}];return{F,W,O}};
const uv=(x,y)=>{const o=at(0,0),e=at(1,0),f=at(0,1),X=x-o[0],Y=y-o[1];return[X*(e[0]-o[0])+Y*(e[1]-o[1]),X*(f[0]-o[0])+Y*(f[1]-o[1])]};
const swapKitchen=p=>{const f=p.floors[0],own=x=>!x.id||!String(x.id).startsWith('fk');
if(p.hk){f.items=[...f.items.filter(own),...p.hk];f.walls=f.walls.filter(own);f.ops=f.ops.filter(own);f.names=f.names.filter(n=>!n.fk);delete p.hk;return}
const out=i=>{const[u,v]=uv(i.x,i.y);return u>14&&u<31.2&&v>2.4&&v<16.2||i.k==='Fridge'&&u>14&&u<31.2&&v>2&&v<21},k=kit();p.hk=f.items.filter(out);
f.items=[...f.items.filter(i=>!out(i)),...k.F];f.walls.push(...k.W);f.ops.push(...k.O);f.names.push({p:at(21.6,13),name:'Food-service kitchen',at:1,fk:1},{p:at(13.5,17.5),name:'Living and dining',at:1,fk:1})};
window.ROOMS={swapKitchen,fillRanch,barnOut,ranchOut,barnC,ranchC,floors:()=>JSON.parse(JSON.stringify([
{n:'Main',walls,ops,items:I,names:[...RN,nm(860,640,'Living, dining, kitchen'),nm(1250,640,'Bathroom'),nm(1230,850,'Utility'),nm(1290,310,'Closet')]},
{n:'Upper',walls:loop(barnC,'w'),ops:[],items:[],names:[{p:at(19,17),name:'Barn apartment'}]},{n:'Basement',walls:[],ops:[],items:[],names:[]}]))};
}
