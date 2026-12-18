const TY={T:{col:K.navy,gray:1,beard:1,hair:"#8a8a86"},A:{col:K.brick},B:{col:K.olive},C:{col:"#b49a62"},D:{col:"#6d6f7a"}};
Object.assign(TY,{G:{col:"#8a6a3a",hair:"#2a2a2a"},J:{col:"#d9cdb0",beard:1,hair:"#3a2a1a",col2:K.brick,sash:1},K:{col:K.brick,col2:K.gold,sash:1}});
const SOLD=(x0,x1,seed)=>["crowd",x0,x1,900,.95,6,seed];
const STORIES={
david:[
 ["A giant. An army. And one boy with a sling.",["desert","dawn",[["G",1000,"raise",{s:1.8,y:930,flip:1,mood:"wow"}]],"punch"]],
 ["A whole army was frozen with fear.",["desert","day",[],"pull",{crowds:[SOLD(560,1300,3)]}]],
 ["Every morning, a giant named Goliath stepped out and shouted a challenge.",["desert","dawn",[["G",1000,"raise",{s:1.8,y:930,flip:1,mood:"wow"}]],"push"]],
 ["He stood over nine feet tall, and he wore heavy bronze armor.",["desert","day",[["G",960,"idle",{s:1.8,y:930}]],"head"]],
 ["No soldier would fight him.",["field","day",[],"panL",{crowds:[SOLD(500,1000,5)]}]],
 ["Then a shepherd boy named David arrived, carrying bread for his brothers.",["field","dawn",[["C",700,"walk",{s:.85,y:900,dx:420,mood:"smile"}]],"panR"]],
 ["He heard the giant's threats, and he said, I will fight him.",["desert","day",[["C",960,"point",{s:.95,y:900}]],"push"]],
 ["The king doubted him. You're only a boy, he said.",["hall","int",[["K",1130,"idle",{s:1.1,y:880,flip:1}],["C",830,"idle",{s:.85,y:880}]],"pull"]],
 ["But David had faced lions and bears while protecting his sheep.",["tree","dawn",[["C",960,"raise",{s:1.0,y:900,mood:"smile"}]],"push"]],
 ["He refused the king's heavy armor.",["hall","int",[["C",830,"sway",{s:.9,y:880}],["K",1130,"point",{s:1.1,y:880,flip:1}]],"panR"]],
 ["Instead, he picked up five smooth stones from a stream, and took his sling.",["river","day",[["C",960,"bow",{s:1.0,y:900}]],"push"]],
 ["Goliath laughed when he saw him.",["desert","day",[["G",1100,"idle",{s:1.8,y:930,flip:1,mood:"smile"}]],"head"]],
 ["But David said, you come with a sword, but I come in the name of the Lord.",["desert","day",[["C",830,"point",{s:.9,y:900}],["G",1180,"idle",{s:1.8,y:930,flip:1}]],"pull"]],
 ["He swung the sling. One stone flew, and the giant fell.",["desert","day",[["C",830,"raise",{s:.9,y:900}],["G",1180,"fall",{s:1.8,y:930,flip:1,dir:85}]],"push"]],
 ["The army was saved. Not by size, or by strength, but by trust.",["desert","dawn",[["C",960,"spread",{s:1.0,y:900,mood:"smile"}]],"pull",{crowds:[SOLD(520,800,8),SOLD(1120,1400,9)]}]]
],
daniel:[
 ["They threw him to the lions. For praying.",["den","night",[["T",960,"idle",{s:1.0,y:900,mood:"wow"}]],"punch",{extras:[()=>lion(800,880,.9,0),()=>lion(1120,880,.9,1)]}]],
 ["Daniel was one of the most trusted men in the kingdom of Babylon.",["hall","int",[["T",960,"idle",{s:1.15,y:880}]],"push"]],
 ["The king planned to put him in charge of everything.",["hall","int",[["K",1130,"point",{s:1.1,y:880,flip:1}],["T",830,"idle",{s:1.1,y:880}]],"panR"]],
 ["That made the other officials jealous.",["court","day",[["D",800,"point",{s:1.05,y:880,mood:"sad"}],["C",1150,"idle",{s:1.05,y:880,flip:1,mood:"sad"}]],"push"]],
 ["They searched for any fault in Daniel, but they found none.",["library","int",[["D",760,"think",{s:1.05,y:900}]],"pull",{prop:"scrolls"}]],
 ["So they tricked the king into signing a law.",["hall","int",[["K",960,"idle",{s:1.1,y:880}],["C",1280,"point",{s:1.0,y:880,flip:1}]],"push"]],
 ["For thirty days, no one could pray to anyone but the king.",["city","day",[],"panL",{crowds:[["crowd",560,1400,900,1,7,12]]}]],
 ["Whoever broke it would be thrown to the lions.",["den","night",[],"push",{extras:[()=>lion(800,860,.95,0),()=>lion(1120,880,.95,1)]}]],
 ["Daniel heard about the law.",["alley","dusk",[["T",900,"think",{s:1.15,y:900,mood:"sad"}]],"push"]],
 ["He went home, opened his window, and knelt to pray, just as he always had.",["bed","dawn",[["T",900,"bow",{s:1.15,y:900,sit:1}]],"push"]],
 ["His enemies were watching.",["alley","night",[["D",780,"lookup",{s:1.0,y:900,mood:"sad"}],["C",1140,"idle",{s:1.0,y:900,flip:1,mood:"sad"}]],"pull"]],
 ["The king was heartbroken, but the law could not be changed.",["hall","dusk",[["K",960,"idle",{s:1.15,y:880,mood:"sad"}]],"head"]],
 ["That night, Daniel was lowered into the den.",["den","night",[["T",960,"idle",{s:1.0,y:900}]],"push",{extras:[()=>lion(800,880,.9,0),()=>lion(1120,880,.9,1)]}]],
 ["The king couldn't sleep.",["bed","night",[["K",900,"sway",{s:1.1,y:900,sit:1,mood:"sad"}]],"pull"]],
 ["At dawn, he ran to the den and called out, Daniel!",["cliff","dawn",[["K",600,"walk",{s:1.1,y:900,dx:700,mood:"wow"}]],"panR"]],
 ["A voice answered. God sent an angel, and shut the lions' mouths.",["den","day",[["T",960,"raise",{s:1.0,y:900,mood:"smile"}]],"pull",{extras:[()=>lion(800,880,.9,0),()=>lion(1120,880,.9,1)],rays:1}]],
 ["Daniel walked out without a scratch, because he trusted God.",["desert","dawn",[["T",760,"walk",{s:1.1,y:900,dx:420,mood:"smile"}]],"panR"]]
],
samaritan:[
 ["Two men walked past him. The third was his enemy.",["desert","dusk",[["D",780,"walk",{s:1.05,y:900,dx:330}],["B",1020,"lie",{s:1.05,y:900,dir:-88}]],"punch"]],
 ["A teacher once asked Jesus, who is my neighbor?",["temple","day",[["D",810,"point",{s:1.05,y:900}],["J",1150,"idle",{s:1.05,y:900,flip:1}]],"push"]],
 ["Jesus answered with a story.",["tree","day",[["J",960,"spread",{s:1.15,y:900}]],"push",{crowds:[["crowd",560,760,920,.9,2,4],["crowd",1160,1360,920,.9,2,5]]}]],
 ["A man was walking a dangerous road when robbers attacked him.",["mountain","day",[["B",600,"walk",{s:1.05,y:900,dx:500}]],"panR"]],
 ["They left him hurt on the side of the road.",["desert","dusk",[["B",960,"lie",{s:1.05,y:900,dir:-88}]],"pull"]],
 ["A priest came along, saw the man, and crossed to the other side.",["desert","dusk",[["D",760,"walk",{s:1.05,y:900,dx:560,flip:0}],["B",1060,"lie",{s:1.05,y:900,dir:-88}]],"panR"]],
 ["Later, a temple helper did the same.",["desert","dusk",[["C",1300,"walk",{s:1.05,y:900,dx:-560,flip:1}],["B",900,"lie",{s:1.05,y:900,dir:-88}]],"panL"]],
 ["Then a Samaritan came by.",["desert","dusk",[["A",500,"walk",{s:1.1,y:900,dx:420}],["B",1060,"lie",{s:1.05,y:900,dir:-88}]],"panR",{extras:[()=>donkey(430,900,1.0,0)]}]],
 ["Samaritans and Jews were enemies.",["city","day",[],"panL",{crowds:[["crowd",420,800,900,1,4,21],["crowd",1120,1500,900,1,4,22]]}]],
 ["But when he saw the wounded man, he felt compassion.",["desert","dusk",[["A",960,"idle",{s:1.2,y:900,mood:"sad"}]],"head"]],
 ["He stopped, cleaned the man's wounds, and bandaged them.",["desert","dusk",[["A",760,"bow",{s:1.1,y:900}],["B",1120,"lie",{s:1.05,y:900,dir:-88}]],"push"]],
 ["He lifted him onto his own donkey, and took him to an inn.",["desert","dawn",[["A",700,"walk",{s:1.0,y:900,dx:500}]],"panR",{extras:[()=>donkey(1000,900,1.1,0,1)]}]],
 ["The next day he paid the innkeeper, and said, take care of him.",["kitchen","day",[["A",810,"raise",{s:1.1,y:900}],["C",1150,"idle",{s:1.1,y:900,flip:1,mood:"smile"}]],"push",{extras:[()=>coins(980,780,6,3)]}]],
 ["I'll pay whatever more it costs.",["kitchen","day",[["A",900,"spread",{s:1.2,y:900,mood:"smile"}]],"head"]],
 ["Then Jesus asked, which of these three was a neighbor?",["tree","dawn",[["J",960,"point",{s:1.15,y:900}]],"push",{crowds:[["crowd",520,760,920,.9,2,6],["crowd",1160,1400,920,.9,2,7]]}]],
 ["The teacher said, the one who showed mercy.",["temple","day",[["D",960,"bow",{s:1.15,y:900}]],"pull"]],
 ["Jesus told him, go and do likewise.",["field","dawn",[["J",960,"spread",{s:1.2,y:900,mood:"smile"}]],"push",{rays:1}]]
]};
// extra drawing helpers
function lion(x,y,s,fl){return `<g transform="translate(${x},${y}) scale(${(fl?-1:1)*s},${s})"><g class="br"><path d="M-80 0 L-80 -50 M-50 0 L-50 -50 M50 0 L50 -50 M80 0 L80 -50" stroke="${K.ink}" stroke-width="16" stroke-linecap="round"/><ellipse cx="0" cy="-90" rx="110" ry="52" fill="#c79a52" ${st(6)}/><path d="M-110 -100 Q-150 -120 -140 -60" fill="none" ${st(6)}/><circle cx="105" cy="-120" r="62" fill="#7a5530" ${st(6)}/><circle cx="118" cy="-112" r="38" fill="#d9b673" ${st(5)}/><circle cx="130" cy="-120" r="5" fill="${K.ink}"/><path d="M146 -96 Q136 -90 124 -94" fill="none" ${st(4)}/></g></g>`}
function donkey(x,y,s,fl,ride){return `<g transform="translate(${x},${y}) scale(${(fl?-1:1)*s},${s})"><path d="M-70 0 L-70 -70 M-40 0 L-40 -70 M40 0 L40 -70 M70 0 L70 -70" stroke="${K.ink}" stroke-width="16" stroke-linecap="round"/><ellipse cx="0" cy="-110" rx="100" ry="50" fill="#9a9488" ${st(6)}/><path d="M-100 -120 Q-130 -100 -126 -60" fill="none" ${st(6)}/><path d="M80 -130 L125 -190 L150 -120Z" fill="#9a9488" ${st(6)}/><ellipse cx="150" cy="-110" rx="46" ry="34" fill="#a9a498" ${st(6)}/><path d="M110 -150 L100 -210 L128 -160Z" fill="#9a9488" ${st(5)}/><circle cx="146" cy="-122" r="5" fill="${K.ink}"/>${ride?`<g transform="translate(0,-150)"><ellipse cx="0" cy="-18" rx="54" ry="22" fill="${K.olive}" ${st(5)}/><circle cx="-34" cy="-34" r="22" fill="${K.white}" ${st(5)}/></g>`:""}</g>`}
BG.den=(k,t)=>`<rect width="1920" height="1080" fill="#2b2924"/>`+P("M-40 1100 L-40 260 Q960 80 1960 260 L1960 1100Z","#4a4337")+P("M300 1100 L300 380 Q960 230 1620 380 L1620 1100Z","#38322a")+rays(960,60,3,860,.16)+ground(900,"#5a4e3c");

const HOOKS={david:"ONE BOY.<br>ONE GIANT.",daniel:"THROWN TO THE LIONS...<br>FOR PRAYING?",samaritan:"THE THIRD MAN<br>WAS HIS ENEMY"};
