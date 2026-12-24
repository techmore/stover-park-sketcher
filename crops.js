// Greenhouse planting data. min = hours of direct sun a day the crop wants. per = plants in one 2x2 ft zone.
// Spacing and timing are typical guide values for an unheated greenhouse in southeast Pennsylvania.
window.CROPS={
tomato:{n:'Tomato (vine)',c:'#c0392b',min:6,per:2,h:5.5,t:'Set out late Apr to mid May. Pick Jul to Oct.'},
cucumber:{n:'Cucumber',c:'#4f8a2c',min:6,per:2,h:5,t:'Set out mid May. Pick late Jun to Sep.'},
pepper:{n:'Pepper',c:'#d9731a',min:6,per:4,h:2.5,t:'Set out mid May. Pick Jul to Oct.'},
eggplant:{n:'Eggplant',c:'#5d3a7a',min:6,per:2,h:2.5,t:'Set out mid May. Pick Jul to Sep.'},
basil:{n:'Basil',c:'#2f7d3b',min:5,per:8,h:1.2,t:'Set out mid May. Pick until the first cold nights.'},
carrot:{n:'Carrot',c:'#e08a2e',min:4,per:48,h:.7,t:'Sow Feb to Mar, or Aug for winter pulling.'},
radish:{n:'Radish',c:'#c43d68',min:4,per:48,h:.5,t:'Sow Feb to Apr or Sep to Oct. Ready in 4 to 6 weeks.'},
peas:{n:'Pea shoots and peas',c:'#7ba23f',min:4,per:32,h:3.5,t:'Sow late Feb. Pick May to Jun.'},
beet:{n:'Beet',c:'#8c1c44',min:4,per:36,h:.9,t:'Sow Mar or Aug.'},
kale:{n:'Kale',c:'#2d6b5f',min:3,per:4,h:1.6,t:'Sow Aug. Pick leaves Oct to Apr.'},
lettuce:{n:'Lettuce',c:'#86b545',min:3,per:16,h:.6,t:'Sow Feb to Apr, and again Aug to Sep.'},
spinach:{n:'Spinach',c:'#336b2f',min:3,per:36,h:.6,t:'Sow mid Sep. Pick Nov to Apr.'},
mache:{n:'Mâche',c:'#5f9e6e',min:3,per:36,h:.4,t:'Sow Sep. Pick Dec to Mar.'},
scallion:{n:'Scallion',c:'#7f9b86',min:3,per:64,h:1,t:'Sow Aug for winter, Feb for early summer.'},
pakchoi:{n:'Pak choi',c:'#4d9457',min:3,per:16,h:.8,t:'Sow Mar or late Aug. Ready in 6 to 8 weeks.'},
chard:{n:'Chard',c:'#b5446e',min:3,per:4,h:1.5,t:'Sow Apr. Copes with part shade all summer.'},
parsley:{n:'Parsley',c:'#3f8f3f',min:3,per:8,h:1,t:'Set out Apr. Overwinters under cover.'},
cilantro:{n:'Cilantro',c:'#6aa84f',min:3,per:36,h:1,t:'Sow Sep or Mar. Bolts in heat.'},
trays:{n:'Seedling trays',c:'#8a7a5c',min:4,per:4,h:.4,t:'Start tomatoes and peppers indoors in Mar, harden off here in Apr.'},
empty:{n:'Empty',c:'#6b5641',min:0,per:0,h:0,t:''}};
window.SEASONS={
winter:{n:'Winter',sun:'dec',on:'Dec 21',back:['kale','kale','scallion','carrot','carrot','kale','parsley'],front:['spinach','spinach','spinach','mache','mache','lettuce','lettuce'],
 note:'Days are under 10 hours from about mid November to late January, so almost nothing grows. This bed is a living pantry: everything must be sown by mid September and near full size by early November. A second fabric cover over the beds helps on the coldest nights.'},
spring:{n:'Spring',sun:'mar',on:'Mar 20',back:['peas','peas','peas','kale','carrot','trays','trays'],front:['lettuce','lettuce','radish','spinach','pakchoi','beet','scallion'],
 note:'The strongest season for this spot, since the trees are still bare. Cool crops fill the beds until the tomatoes and peppers move in around mid May.'},
summer:{n:'Summer',sun:'jun',on:'Jun 21',back:['tomato','tomato','tomato','tomato','cucumber','cucumber','cucumber'],front:['basil','basil','pepper','pepper','pepper','eggplant','eggplant'],
 note:'Tall vines stay on the north side so they do not shade the peppers. Heat is the main risk: keep the door and vents open, and add shade cloth in July.'},
fall:{n:'Fall',sun:'mar',on:'Sep 22',back:['tomato','tomato','kale','kale','carrot','carrot','parsley'],front:['spinach','spinach','lettuce','pakchoi','radish','cilantro','mache'],
 note:'Clear summer crops in stages from late August. What you sow by mid September is what you eat all winter.'}};
