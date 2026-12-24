// Draws the greenhouse in 3D: timber base, aluminum frame, clear panels, door, roof vents, planted beds.
// t supplies the app's drawing helpers: face, bar, ball, loc, shade, zones, crop(z), plants(z,c), s (pixels per foot), top (seen from straight above).
{
const LEAF={tomato:'#4c7f35',cucumber:'#5f9440',pepper:'#3f7d3a',eggplant:'#5c8560',basil:'#4a9a3f',carrot:'#5fa044',radish:'#5a9a45',peas:'#7fb050',beet:'#4b7a3c',kale:'#4d7f73',lettuce:'#94c653',spinach:'#3b7a38',mache:'#5f9e5e',scallion:'#6fa77a',pakchoi:'#57a05a',chard:'#3f8040',parsley:'#459245',cilantro:'#6fae52',trays:'#7fbf5a'};
const rnd=seed=>{let a=seed*7919+13;return()=>{a=(a*16807)%2147483647;return(a%10000)/10000}};
window.GH3D=(i,t)=>{
const{face,bar,ball,shade,s}=t,L=(x,y,z)=>[...t.loc(i,x,y),z],W=i.w/2,D=i.d/2,E=i.h-1.6,H=i.h,roofZ=y=>H-1.6*Math.abs(y)/D,q=s>26?1:s>13?.65:.35;
const quad=(P,c,st)=>face(P.map(p=>L(...p)),c,st),line=(a,b,c,w,n=1)=>{for(let k=0;k<n;k++){const m=f=>L(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);bar(m(k/n),m((k+1)/n),c,w)}};
const slab=(x0,x1,y0,y1,z0,z1,c)=>{for(const[a,b,k]of[[[x0,y0],[x1,y0],.78],[[x1,y0],[x1,y1],.9],[[x1,y1],[x0,y1],.7],[[x0,y1],[x0,y0],.84]])quad([[...a,z0],[...b,z0],[...b,z1],[...a,z1]],shade(c,k));quad([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c)};
// floor and base
if(!t.top){t.floor([[-W-.5,-D-.5,0],[W+.5,-D-.5,0],[W+.5,D+.5,0],[-W-.5,D+.5,0]].map(p=>L(...p)),'#b3aa9a','#8d8576');for(const y of[-D-.12,D])slab(-W-.12,W+.12,y,y+.12,0,.4,'#8b6f4e');for(const x of[-W-.12,W])if(x>0)slab(x,x+.12,-D,D,0,.4,'#8b6f4e');else{slab(x,x+.12,-D,-1.1,0,.4,'#8b6f4e');slab(x,x+.12,1.1,D,0,.4,'#8b6f4e')}}
// gravel path
{const r=rnd(5);if(q>.6&&!t.top)for(let k=0;k<70;k++){const x=-W+.3+r()*(2*W-.6),y=(r()-.5)*1.7,a=.05+r()*.06;quad([[x-a,y,.02],[x,y-a*.7,.02],[x+a,y,.02],[x,y+a*.7,.02]],shade('#a39b8c',.85+r()*.3))}}
// timber beds, one stretch per 2 ft so nearer parts always cover farther ones
for(const o of[-1,1]){const a=o*(D-2.15),b=o*(D-.15),y0=Math.min(a,b),y1=Math.max(a,b);for(let k=0;k<7;k++){const x0=-W+.3+k*2,x1=x0+2;
for(let n=0;n<2;n++)for(const y of[y0,y1])quad([[x0,y,n*.5],[x1,y,n*.5],[x1,y,n*.5+.48],[x0,y,n*.5+.48]],shade('#a5794c',(y*o<Math.abs(y0+y1)/2?.98:.78)-(n?0:.1)+((k*3+n)%4)*.03),'#5a3d2433');
if(k===0||k===6){const x=k?x1:x0;quad([[x,y0,0],[x,y1,0],[x,y1,1],[x,y0,1]],'#8d6640','#5a3d2466')}
quad([[x0,y0,.92],[x1,y0,.92],[x1,y1,.92],[x0,y1,.92]],'#4a3424');for(const y of[y0,y1])line([x0,y,1],[x1,y,1],'#b98b5b',.14);
if(q>.6){const r=rnd(k*9+o+2);for(let m=0;m<12;m++){const x=x0+r()*2,y=y0+.1+r()*1.8,c=.05+r()*.07;quad([[x-c,y,.94],[x,y-c,.94],[x+c,y,.94],[x,y+c,.94]],shade('#4a3424',.7+r()*.8))}}}}
// water barrels at the far end
for(const o of[-1,1]){const cx=W-.95,cy=o*(D-1.1),n=16,C=(k,r)=>[cx+r*Math.cos(k/n*6.2832),cy+r*Math.sin(k/n*6.2832)];for(let k=0;k<n;k++){const a=C(k,.8),b=C(k+1,.8);quad([[...a,0],[...b,0],[...b,2.9],[...a,2.9]],shade('#3a6f99',.72+.34*Math.max(0,Math.cos(k/n*6.2832-2.4))))}
quad(Array.from({length:n},(_,k)=>[...C(k,.8),2.9]),'#4c86b3','#24506e');quad(Array.from({length:n},(_,k)=>[...C(k,.62),2.93]),'#27506e');for(const z of[.95,1.95])for(let k=0;k<n;k++)line([...C(k,.82),z],[...C(k+1,.82),z],'#2c5877',.07)}
// one leaf: rises from its stem, then bends over
const leaf=(x,y,z,dir,up,len,wd,col,k=1)=>{const c=Math.cos(dir),n=Math.sin(dir),h=len*Math.cos(up),v=len*Math.sin(up),mx=x+c*h*.5,my=y+n*h*.5,mz=z+v*.75,tx=x+c*h,ty=y+n*h,tz=z+v*.7-len*.12,l=[mx-n*wd/2,my+c*wd/2,mz],r=[mx+n*wd/2,my-c*wd/2,mz],a=[x,y,z],b=[tx,ty,tz];if(q>.6){quad([a,l,b],shade(col,k*1.12));quad([a,r,b],shade(col,k*.86))}else quad([a,l,b,r],shade(col,k))};
const top=(y,h)=>Math.min(.95+h,roofZ(y)-.35);
const vine=(x,y,h,r,col,kind,sp)=>{const z1=top(y,h),step=(kind==='peas'?.42:.36)/q;line([x,y,.95],[x,y,roofZ(y)-.05],'#e9e4d4',.02,4);for(let z=.95;z<z1-.05;z+=.3)line([x+Math.sin(z*5)*.04,y,z],[x+Math.sin((z+.3)*5)*.04,y,Math.min(z1,z+.3)],'#6f8a45',kind==='peas'?.03:.06);
let a=r()*6;for(let z=1.15;z<z1;z+=step){a+=2.4;const f=(z-.95)/(z1-.95),len=sp*(1.05-.55*f)*(.85+.3*r()),k=.72+.4*f+.12*r();
if(kind==='tomato'){leaf(x,y,z,a,.25,len,len*.36,col,k);for(const o of[-.75,.75])leaf(x+Math.cos(a)*len*.35,y+Math.sin(a)*len*.35,z+.05,a+o,.05,len*.55,len*.27,col,k*.96)}
else if(kind==='cucumber'){leaf(x,y,z,a,.35,len,len*.85,col,k)}else{leaf(x,y,z,a,.5,len*.55,len*.4,col,k);leaf(x,y,z,a+2.9,.4,len*.5,len*.38,col,k*.92)}}
if(kind==='tomato')for(let z=1.5,n=0;z<z1-.7;z+=.75,n++){const d=r()*6.28,cx=x+Math.cos(d)*.24,cy=y+Math.sin(d)*.24,c=z<z1*.5?'#d23a26':z<z1*.68?'#e58a35':'#8fb04a';for(let m=0;m<(q>.6?4:2);m++)ball(L(cx+(r()-.5)*.16,cy+(r()-.5)*.16,z-m*.1),.095,c)}
if(kind==='cucumber')for(let z=1.7;z<z1-.6;z+=.7){const d=r()*6.28,cx=x+Math.cos(d)*.26,cy=y+Math.sin(d)*.26;line([cx,cy,z],[cx+.03,cy,z-.55],'#2f6b2a',.13);ball(L(cx+.1,cy,z+.5),.06,'#f2cf3c')}
if(kind==='peas')for(let z=1.6;z<z1-.2;z+=.6){const d=r()*6.28;line([x+Math.cos(d)*.15,y+Math.sin(d)*.15,z],[x+Math.cos(d)*.17,y+Math.sin(d)*.17,z-.26],'#94c462',.06);ball(L(x-Math.cos(d)*.16,y-Math.sin(d)*.16,z+.2),.045,'#f7f3fb')}};
const bush=(x,y,h,rad,r,col,n,size)=>{const z1=top(y,h);line([x,y,.93],[x,y,.95+(z1-.95)*.7],'#5f7a3c',.07,2);n=Math.round(n*q);for(let k=0;k<n;k++){const f=(k+.5)/n,a=k*2.4+r(),z=.95+(z1-.95)*(.22+.72*f),rr=rad*Math.sin(Math.min(1,.35+f*.75)*2.7)*.62;leaf(x+Math.cos(a)*rr*.45,y+Math.sin(a)*rr*.45,z,a,.3+.5*f,size*(.85+.3*r()),size*.5,col,.68+.45*f+.1*r())}};
const rosette=(x,y,rad,h,r,col,n,wide,stem)=>{n=Math.max(4,Math.round(n*q));for(let k=0;k<n;k++){const f=k/n,a=k*2.4+r()*.3,up=.18+1.05*f*(h>rad?1.15:.75)+(h>rad?.35:0),len=Math.max(rad,h*.95)*(1.05-.42*f);if(stem)line([x,y,.95],[x+Math.cos(a)*len*Math.cos(up)*.42,y+Math.sin(a)*len*Math.cos(up)*.42,.95+len*Math.sin(up)*.62],stem,h>1?.05:.03);leaf(x,y,.95+.02*k,a,up,len,len*wide,col,.72+.5*f+.1*r())}};
t.zones.forEach((z,zi)=>{const c=t.crop(z),C=CROPS[c],col=LEAF[c]||'#5d8f3e';if(!C.per)return;
if(c==='trays'){for(const o of[-.48,.48]){slab(z.x-.9,z.x+.9,z.y+o-.42,z.y+o+.42,.95,1.12,'#2f3130');const r=rnd(zi+o*10+20);for(let a=0;a<8;a++)for(let b=0;b<4;b++){const x=z.x-.78+a*.222,y=z.y+o-.3+b*.2,d=r()*6;leaf(x,y,1.13,d,.7,.13,.07,col);leaf(x,y,1.13,d+3.1,.7,.13,.07,col)}}return}
t.plants(z,c).forEach(([x,y,rad],n)=>{const r=rnd(zi*97+n*13+3);x+=(r()-.5)*rad*.25;y+=(r()-.5)*rad*.25;
if(c==='tomato')vine(x,y,C.h,r,col,c,.85);else if(c==='cucumber')vine(x,y,C.h,r,col,c,.62);else if(c==='peas')vine(x,y,C.h*(.8+.2*r()),r,col,c,.5);
else if(c==='pepper'){bush(x,y,C.h,.5,r,col,30,.42);const k=['#d9731a','#c8321f','#e2b32a','#4f8f35'][n%4];for(let m=0;m<4;m++){const a=m*1.6+r(),zz=1.55+r()*.9;line([x+Math.cos(a)*.34,y+Math.sin(a)*.34,zz],[x+Math.cos(a)*.35,y+Math.sin(a)*.35,zz-.26],k,.17)}}
else if(c==='eggplant'){bush(x,y,C.h,.62,r,col,26,.62);for(let m=0;m<3;m++){const a=m*2.1+r(),zz=1.75+r()*.5;line([x+Math.cos(a)*.42,y+Math.sin(a)*.42,zz],[x+Math.cos(a)*.44,y+Math.sin(a)*.44,zz-.5],'#43265c',.22);line([x+Math.cos(a)*.42,y+Math.sin(a)*.42,zz+.05],[x+Math.cos(a)*.42,y+Math.sin(a)*.42,zz-.05],'#6f9a55',.2)}}
else if(c==='basil')bush(x,y,C.h,.34,r,col,22,.24);else if(/parsley|cilantro/.test(c))bush(x,y,C.h*(.8+.2*r()),Math.min(.3,rad),r,col,c==='parsley'?24:9,c==='parsley'?.17:.16);
else if(c==='carrot')for(let k=0;k<Math.round(7*q)+1;k++){const a=k*2.4+r(),h=C.h*(.7+.3*r()),l=.14+.08*r(),p=[x+Math.cos(a)*l,y+Math.sin(a)*l,.95+h];line([x,y,.95],p,shade(col,.8+.35*r()),.025);if(q>.6)for(const o of[-1,1])line([x+Math.cos(a)*l*.6,y+Math.sin(a)*l*.6,.95+h*.6],[p[0]+Math.cos(a+o*1.4)*.08,p[1]+Math.sin(a+o*1.4)*.08,p[2]-.1],shade(col,.9+.3*r()),.02)}
else if(c==='scallion')for(let k=0;k<3;k++){const a=k*2.1+r();line([x,y,.93],[x,y,1.1],'#eef2e4',.05);line([x,y,1.1],[x+Math.cos(a)*.08,y+Math.sin(a)*.08,.95+C.h*(.75+.3*r())],shade(col,.8+.35*r()),.04)}
else if(c==='kale')rosette(x,y,.55,C.h,r,col,18,.42,'#8fb0a0');else if(c==='chard')rosette(x,y,.5,C.h,r,col,14,.45,['#d23f6d','#e8a52f','#d9d6c8','#c93a3a'][n%4]);
else if(c==='pakchoi')rosette(x,y,.26,C.h,r,col,11,.5,'#eef3e2');else if(c==='beet')rosette(x,y,rad,C.h,r,col,7,.4,'#a3264f');
else if(c==='radish'){rosette(x,y,rad,C.h,r,col,6,.42);ball(L(x,y,.97),.06,'#d2365f')}
else rosette(x,y,Math.min(.42,rad*1.05),C.h,r,n%3===1&&c==='lettuce'?'#a4573f':col,c==='lettuce'?18:9,c==='lettuce'?.7:.5)})});
if(t.top)return;
// aluminum frame, a bar every 2 ft
const al='#eef2f1',bays=8,X=k=>-W+k*2*W/bays,vent=k=>k===2||k===5;
for(let k=0;k<=bays;k++){const x=X(k),w=k===0||k===bays?.14:.085;for(const o of[-1,1]){line([x,o*D,.4],[x,o*D,E],al,w,3);line([x,o*D,E],[x,0,H],al,w,3)}}
for(let k=0;k<bays;k++){const a=X(k),b=X(k+1);for(const o of[-1,1]){line([a,o*D,E],[b,o*D,E],al,.15);line([a,o*D,2.6],[b,o*D,2.6],al,.05);line([a,o*D,.42],[b,o*D,.42],al,.1);
// side panel, roof panel, and a faint streak of reflected sky
quad([[a,o*D,.4],[b,o*D,.4],[b,o*D,E],[a,o*D,E]],'#d3ecf21c');const lift=vent(k)&&o===-1,rf=[[a,o*D,E],[b,o*D,E],[b,0,H],[a,0,H]];
if(!lift)quad(rf,'#e4f5fa2e');else{const m=.5,zz=E+1.6*(1-m);quad([rf[0],rf[1],[b,o*D*m,zz],[a,o*D*m,zz]],'#e4f5fa2e');const oy=o*D*.62,oz=H+.18;quad([[a,0,H],[b,0,H],[b,oy,oz],[a,oy,oz]],'#eefafd66','#ffffffcc');line([a,oy,oz],[b,oy,oz],al,.09);for(const x of[a,b])line([x,0,H],[x,oy,oz],al,.07);line([(a+b)/2,oy,oz],[(a+b)/2,o*D*m,zz],'#9aa5a5',.04);line([a,o*D*m,zz],[b,o*D*m,zz],al,.07)}
if((k+(o>0?1:0))%3===0&&!lift){const u=(b-a),y=f=>o*D*(1-f),zr=f=>E+1.6*f;quad([[a+u*.15,y(.1),zr(.1)],[a+u*.4,y(.1),zr(.1)],[a+u*.8,y(.9),zr(.9)],[a+u*.55,y(.9),zr(.9)]],'#ffffff30');quad([[a+u*.2,o*D,.8],[a+u*.42,o*D,.8],[a+u*.75,o*D,E-.3],[a+u*.53,o*D,E-.3]],'#ffffff26')}}
line([a,0,H],[b,0,H],al,.18)}
// gable ends; the door slides open on the path end
for(const x of[-W,W]){line([x,-D,E],[x,D,E],al,.09,4);quad([[x,-D,E],[x,D,E],[x,0,H]],'#d3ecf224');if(x>0){for(const y of[-1.1,1.1])line([x,y,.4],[x,y,roofZ(y)],al,.08,3);for(const[a,b]of[[-D,-1.1],[-1.1,1.1],[1.1,D]])quad([[x,a,.4],[x,b,.4],[x,b,E],[x,a,E]],'#d3ecf21c')}
else{for(const[a,b]of[[-D,-1.1],[1.1,D]])quad([[x,a,.4],[x,b,.4],[x,b,E],[x,a,E]],'#d3ecf21c');for(const y of[-1.1,1.1])line([x,y,0],[x,y,roofZ(y)],al,.1,3);const dx=x-.08,a=-.2,b=1.95,z=E-.05;quad([[dx,a,.1],[dx,b,.1],[dx,b,z],[dx,a,z]],'#dff3f838');for(const y of[a,b])line([dx,y,.1],[dx,y,z],'#ffffff',.11,3);for(const zz of[.12,2.5,z])line([dx,a,zz],[dx,b,zz],'#ffffff',.11,2);line([dx-.05,a+.12,2.2],[dx-.05,a+.12,2.9],'#454b4b',.07)}}
};
}
