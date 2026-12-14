// ALL EDITABLE CONTENT LIVES HERE. Images: put files in /public/img (a "-sm" twin, e.g. dish-croissant-sm.png, loads first).
const all=['07:30','21:00']
export const SITE={name:'Le Velo',tag:'Café & bakery · ride, sip, stay',currency:'₹',
 // hours by weekday (0=Sun). null = closed
 hours:{0:all,1:all,2:all,3:all,4:all,5:all,6:all}}
export const TABS=[['bf','Breakfast'],['coffee','Coffee'],['bake','Bakes'],['brunch','Brunch plates'],['sweet','Something sweet']]
export const DISHES=[
 {id:'cr',n:'Butter Croissant',cat:'bake',price:180,img:'/img/dish-croissant.png',d:'Laminated 72 hours, French butter, warm from the oven.'},
 {id:'av',n:'Avocado Sourdough Toast',cat:'bf',price:420,img:'/img/dish-avotoast.png',d:'House sourdough, smashed avocado, chilli flakes, lime.'},
 {id:'eb',n:'Eggs Benedict',cat:'bf',price:520,img:'/img/dish-benedict.png',d:'Poached eggs, hollandaise, toasted muffin.'},
 {id:'sh',n:'Shakshuka',cat:'brunch',price:480,img:'/img/dish-shakshuka.png',d:'Baked eggs in spiced tomato, feta, herbs.'},
 {id:'pn',n:'Maple Pancakes',cat:'sweet',price:360,img:'/img/dish-pancakes.png',d:'Fluffy stack, maple syrup, berries.'},
 {id:'cp',n:'Cappuccino',cat:'coffee',price:220,img:'/img/dish-cappuccino.png',d:'Double shot, silky milk, latte art.'},
 {id:'ps',n:'Pesto Pasta',cat:'brunch',price:540,img:'/img/dish-pasta.png',d:'Fresh basil pesto, parmesan, pine nuts.'},
 {id:'ti',n:'Tiramisu',cat:'sweet',price:340,img:'/img/dish-tiramisu.png',d:'Espresso-soaked sponge, mascarpone, cocoa.'}]
export const COMBOS=[
 {tag:"Chef's pick",n:'Rider’s Breakfast',img:'/img/combo1.jpg',rate:4.9,old:799,price:599},
 {tag:'Signature',n:'Croissant & Coffee Duo',img:'/img/combo2.jpg',rate:4.8,old:499,price:399},
 {tag:'Date night',n:'Brunch for Two',img:'/img/combo3.jpg',rate:4.9,old:1799,price:1399},
 {tag:'Group',n:'Ride Club Platter',img:'/img/combo4.jpg',rate:4.7,old:3499,price:2699}]
export const STRIPS=['Fresh croissants','Espresso bar','Sourdough bakery','Pour-over station','Latte art','Cycling corner','Pastry counter','Garden seating','Community table'].map((n,i)=>({n,c:['#7a1a12','#b8741a','#5a0f1c','#8a6a3a','#4a5a3a','#a01c1c','#c89a3a','#2a2a3a','#6a3a2a'][i],img:`/img/dining-${i+1}.jpg`}))
export const COCKTAILS=['Flat White','Cold Brew Tonic','Iced Matcha','Spanish Latte','Mocha','Masala Chai','Affogato','Mango Cooler'].map((n,i)=>({n,img:`/img/cocktail-${i+1}.jpg`,d:'Made to order at the bar'}))
export const OFFERS=[{t:'Breakfast ride club',s:'Mon–Fri 07:30–11:00 · coffee + croissant ₹299',img:'/img/offer1.jpg'},{t:'Happy hour',s:'Every day 16:00–18:00 · 2-for-1 cold brews',img:'/img/offer2.jpg'},{t:'Weekend brunch',s:'Sat & Sun · bottomless filter coffee with any plate',img:'/img/offer3.jpg'}]
export const MOODS=[['Mon','Ride Club Morning','Community','Group rides meet here at 6:30, coffee on us after.'],['Tue','Latte Art Class','Workshop','Learn to pour a rosetta with our baristas.'],['Wed','Vinyl & Brew','Music','Records on the turntable, pour-overs on the bar.'],['Thu','Open Mic','Live','Acoustic sets from local artists.'],['Fri','Sunset Sessions','Music','Golden hour DJs on the terrace.'],['Sat','Brunch Social','Brunch','Long tables, big plates, endless coffee.'],['Sun','Slow Sundays','Family','Board games, bakes and slow mornings.']].map(([day,t,cat,d],i)=>({day,t,cat,d,img:`/img/mood-${i+1}.jpg`}))
export const MENU=[
 {t:'Breakfast',img:'/img/menu-1.jpg',items:[['Avocado sourdough toast','tartine',1,420],['Eggs benedict','œufs',0,520],['Granola yoghurt bowl','granola',1,360],['Masala omelette','omelette',0,380],['Fresh fruit plate','fruits',1,320],['Bacon & egg roll','petit pain',0,440]]},
 {t:'Coffee',img:'/img/menu-2.jpg',items:[['Espresso','café',1,140],['Cappuccino','crème',1,220],['Flat white','café au lait',1,230],['Cold brew tonic','froid',1,260],['Iced matcha latte','matcha',1,290],['Masala chai','thé',1,180]]},
 {t:'Bakes',img:'/img/menu-3.jpg',items:[['Butter croissant','croissant',1,180],['Pain au chocolat','chocolat',1,220],['Almond croissant','amande',1,260],['Cinnamon roll','cannelle',1,240],['Sourdough loaf','boule',1,320]]},
 {t:'Brunch plates',img:'/img/menu-4.jpg',items:[['Shakshuka','chakchouka',1,480],['Pesto pasta','pâtes',1,540],['Chicken club sandwich','club',0,560],['Mushroom croque monsieur','croque',1,520],['Caesar salad','salade',0,460],['Fries','frites',1,200]]},
 {t:'Something sweet',img:'/img/menu-5.jpg',items:[['Maple pancakes','crêpes',1,360],['Tiramisu','tiramisu',1,340],['French toast','pain perdu',1,380],['Chocolate fondant','fondant',1,360],['Lemon tart','tarte',1,300]]}]
export const BOOK={zones:[['Window counter','/img/zone-1.jpg'],['Garden','/img/zone-2.jpg'],['Cycle corner','/img/zone-3.jpg'],['Rooftop','/img/zone-4.jpg']],
 times:['08:00','09:30','11:00','13:00','15:00','17:00','18:30','20:00']}
