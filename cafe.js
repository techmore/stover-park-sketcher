// Draft café menu. Every price and cost here is a starting guess the visitor can edit; nothing is for sale.
(()=>{
// what ingredients cost: [label, default $, unit, how many recipe units are in one priced unit]
const BUY={beans:['Coffee beans',16,'lb',453.6],milk:['Milk',4.5,'gallon',128],tea:['Loose tea',20,'kg',1000],flour:['Flour',.9,'lb',453.6],butter:['Butter',4.5,'lb',453.6],honey:['Honey',5,'lb',453.6],egg:['Eggs',3.5,'dozen',12],sausage:['Sausage patties',5,'lb',8],cheese:['Cheese slices',4.4,'20 slices',20],cup:['Cup, lid, sleeve',22,'100',100]};
// r = recipe in grams (beans, tea, flour, butter, honey), ounces (milk) or pieces; x = other small costs in dollars; b = brews on the Jura
const MENU=[
{k:'coffee',n:'Coffee, 12 oz',p:3.25,q:8,b:2,r:{beans:16,milk:1,cup:1}},
{k:'espresso',n:'Espresso',p:3.5,q:3,b:1,r:{beans:10},x:.12},
{k:'capp',n:'Cappuccino',p:4.75,q:5,b:1,r:{beans:10,milk:5,cup:1}},
{k:'tea',n:'Samovar tea with honey',p:3,q:4,r:{tea:3,honey:7,cup:1}},
{k:'roll',g:1,n:'Salted honey-butter sourdough roll',p:3.5,q:12,r:{flour:46,honey:5,butter:7},x:.06},
{k:'dinner',g:1,n:'Dinner rolls, half dozen',p:7,q:2,r:{flour:270,butter:25,honey:15,milk:3},x:.15},
{k:'loaf',g:1,n:'Sourdough loaf',p:10,q:3,r:{flour:550},x:.42},
{k:'ec',g:2,n:'Egg and cheese on a kaiser',p:6.5,q:0,r:{flour:65,egg:2,cheese:1,butter:5},x:.16},
{k:'sec',g:2,n:'Sausage, egg and cheese on a kaiser',p:8,q:0,r:{flour:65,egg:2,cheese:1,butter:5,sausage:1},x:.16},
{k:'combo',g:2,n:'Sausage sandwich and coffee',p:10.5,q:0,b:2,r:{flour:65,egg:2,cheese:1,butter:5,sausage:1,beans:16,milk:1,cup:1},x:.16}];
// starting formulas, not test-baked yet; amounts in grams
const BAKE=[
{n:'Barley sourdough loaf',y:'Makes 1 loaf',i:[['High-protein bread flour',300],['Whole Khorasan flour',125],['Whole barley flour',50],['Whole rye flour',25],['Water',375],['Active starter, half water',100],['Salt',10],['Cooked barley kernels, drained and cooled',150]],
s:['Mix the flours and water, holding back about 25 g of the water. Rest 30 minutes.','Mix in the starter and salt. Add the held-back water if the dough feels stiff. Fold in the barley.','Let it rise until about 50 to 75% bigger, folding it a few times in the first two hours. This often takes 4 to 6 hours in a warm kitchen.','Shape it and refrigerate it overnight in a floured basket or towel-lined bowl.','Bake at 450°F in a covered pot for 25 minutes, then uncovered for 15 to 20, to about 205°F inside.','Cool at least 2 hours before cutting.']},
{n:'Salted honey-butter sourdough rolls',y:'Makes 12 rolls',i:[['High-protein bread flour',350],['All-purpose flour',100],['Whole wheat flour',50],['Water',325],['Active starter, half water',100],['Salt',10],['Honey',25],['Soft butter',40],['Topping: melted butter',40],['Topping: honey',30]],
s:['Cook 25 g of the bread flour in 125 g of the water, stirring, until it is a thick paste. Let it cool.','Mix the paste with everything except the butter and the topping. Knead until smooth, then knead in the butter.','Let it rise until about 50 to 75% bigger.','Shape 12 balls and set them just touching in a buttered pan. Let them get puffy, often 2 to 3 hours.','Bake at 375°F for about 22 minutes, to 195°F inside.','Brush with the melted honey butter while hot and finish with flaky salt.']},
{n:'Roman-style old-dough loaf',y:'Makes 1 loaf. Pliny wrote that Roman bakers mostly raised bread with dough kept from the day before. The flour mix is our guess.',i:[['High-protein bread flour',350],['Whole emmer flour',100],['Whole barley flour',50],['Water',340],['Plain sourdough saved from the last batch',100],['Salt',10]],
s:['Tear the old dough into the water and stir to loosen it.','Mix in the flours, rest 30 minutes, then work in the salt.','Let it rise 5 to 8 hours, until about half again as big. Save 100 g for the next batch.','Shape it round, let it puff for about an hour, then press in eight wedges with a dowel or the back of a knife.','Bake at 450°F for 40 to 45 minutes, to about 205°F inside. Cover it for the first 20 if the top darkens fast.','Cool at least 2 hours.']},
{n:'Danish-style rye',y:'Makes 1 loaf in a 9 × 5 inch tin. Start two days before you want to slice it.',i:[['Whole rye flour',400],['Cracked rye',150],['Sunflower and flax seeds',100],['Water',480],['Active rye starter, half water',150],['Molasses',15],['Salt',12]],
s:['Soak the cracked rye and seeds overnight in 200 g of the water.','Stir in everything else, including the rest of the water, to a thick, sticky paste. It does not need kneading.','Fill a greased tin no more than three-quarters full and smooth the top with a wet spoon.','Let it rise until small holes show on top, often 3 to 5 hours.','Bake 20 minutes at 400°F, then about an hour at 350°F, to about 205°F inside.','Cool completely, wrap it and wait a day before slicing.']},
{n:'Einkorn tin loaf',y:'Makes 1 loaf in a 9 × 5 inch tin.',i:[['Whole einkorn flour',500],['Water',340],['Active starter, half water',100],['Honey',15],['Salt',10]],
s:['Stir everything into a sticky batter. Do not knead it: einkorn gluten is weak.','Rest 30 minutes, stir again and scrape it into a greased tin.','Let it rise once, by about a third. Watch it closely, because it falls if it goes too far.','Bake at 375°F for 45 to 50 minutes, to about 205°F inside.','Cool completely before slicing.']},
{n:'Barley kernel tin loaf',y:'Makes 1 large loaf. Use a 9 × 5 inch tin and bake any extra dough as rolls.',i:[['High-protein bread flour',350],['Whole wheat flour',150],['Cooked barley kernels, drained and cooled',250],['Water',360],['Active starter, half water',100],['Salt',10]],
s:['Mix the flours and water, holding back about 40 g of the water. Rest 30 minutes.','Mix in the starter and salt, then fold in the barley. Add the held-back water only if it feels stiff.','Let it rise until about 50% bigger, folding it a few times early on.','Shape it into a greased tin and refrigerate it overnight.','Bake at 425°F for 20 minutes, then 375°F for about 35, to about 205°F inside.','Cool at least 2 hours.']}];
const GROUP=['Drinks','Bread and rolls','Breakfast sandwiches (later)'],JURA=30;
const get=(m,t,k,d)=>m&&m[t]&&Number.isFinite(m[t][k])?m[t][k]:d;
const cost=(i,m)=>Object.entries(i.r).reduce((s,[k,a])=>s+a*get(m,'c',k,BUY[k][1])/BUY[k][3],i.x||0);
const row=(i,m)=>{const c=cost(i,m),p=get(m,'p',i.k,i.p),q=get(m,'q',i.k,i.q);return{c,p,q,left:p-c}};
const total=m=>MENU.reduce((t,i)=>{const r=row(i,m);t.sales+=r.p*r.q;t.cost+=r.c*r.q;t.brews+=(i.b||0)*r.q;return t},{sales:0,cost:0,brews:0});
const $$=v=>(v<0?'−':'')+'$'+Math.abs(v).toFixed(2);
const inp=(t,k,v,l,s)=>`<input data-menu="${t},${k}" type="number" min="0" step="${s}" inputmode="decimal" value="${t==='q'?v:v.toFixed(2)}" aria-label="${l}">`;
const html=(m,on)=>{const T=total(m),out=T.brews>JURA;
return`<h2>Café menu</h2><p><b style="color:var(--ink)">A draft, not an open café.</b> Zoning, county health and building approval come first. Every price and cost is a starting guess: type over any of them.</p>${on?'':'<p>The drawing is showing the home layout.</p><button class="pri" data-act="kit">Show the bookstore café</button>'}
${GROUP.map((g,n)=>`<h3>${g}</h3><table class="menu"><tr><th>Item</th><th>Price</th><th>Per day</th></tr>${MENU.filter(i=>(i.g||0)===n).map(i=>{const r=row(i,m);return`<tr><td>${i.n}<br><small>costs ${$$(r.c)}, leaves ${$$(r.left)}</small></td><td>${inp('p',i.k,r.p,i.n+' price','.25')}</td><td>${inp('q',i.k,r.q,i.n+' sold per day','1')}</td></tr>`}).join('')}</table>`).join('')}
<h3>A day at these numbers</h3><table><tr><td>Sales</td><td>${$$(T.sales)}</td></tr><tr><td>Ingredients and cups</td><td>${$$(T.cost)}</td></tr><tr><td><b>Left before other costs</b></td><td><b>${$$(T.sales-T.cost)}</b></td></tr><tr><td>Jura brews</td><td>${T.brews} of about ${JURA}</td></tr></table>
<p>${out?`<b style="color:var(--ac)">That is more than the Jura should make in a day.</b> Move some coffee to the hand press, or plan on a commercial machine.`:`A 12 oz coffee counts as two brews.`} The limit of 30 is Jura’s figure for the ENA Micro 90, as quoted in a 2018 review. Check it for your model.</p><p>Labor, power, insurance, card fees, waste and sales tax are not included.</p>
<h3>What you pay for ingredients</h3><table class="menu">${Object.entries(BUY).map(([k,b])=>`<tr><td>${b[0]}<br><small>per ${b[2]}</small></td><td>${inp('c',k,get(m,'c',k,b[1]),b[0]+' cost per '+b[2],'.1')}</td></tr>`).join('')}</table>${m?'<button data-act="menu0">Reset menu numbers</button>':''}
<h3>House recipes</h3><p>Starting formulas in grams. They have not been test-baked yet, so expect to adjust the water.</p>${BAKE.map(b=>`<details><summary>${b.n}</summary><p>${b.y}</p><table>${b.i.map(([n,g])=>`<tr><td>${n}</td><td>${g} g</td></tr>`).join('')}</table><ol>${b.s.map(t=>`<li>${t}</li>`).join('')}</ol></details>`).join('')}<p>Every one contains gluten from wheat, rye or barley. The rolls also contain milk.</p>
<h3>On the counter</h3><p>The Jura ENA Micro, the samovar and a hand press sit on the espresso bar. The Micro 90 and Micro 9 make cappuccino at a button. The press is the backup if the Jura is down. The Jura is a home machine, so ask the county health department whether they accept it.</p>
<h3>Before adding sandwiches</h3><p>Frying sausage or eggs usually calls for a commercial hood with fire suppression, which this plan does not have. Baking the eggs and warming fully cooked sausage in the oven may avoid that. Ask the county and the building inspector first.</p>`};
window.CAFE={BUY,MENU,row,total,html};
})();
