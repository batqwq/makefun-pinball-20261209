import {BUMPERS,LANES,TARGETS,SAUCER,RAMP,LUNAR_RAMP,WALLS,pointOnPath} from './table-layout.js';
import {paintObservatoryMural} from './playfield-artwork.js';
import {WidebodyCabinetProjection} from './cabinet-perspective.js';
export class CelestialTableRenderer {
  constructor(canvas){this.projection=new WidebodyCabinetProjection(canvas);this.deck=document.createElement('canvas');this.deck.width=1280;this.deck.height=1440;this.c=this.deck.getContext('2d');this.c.scale(2,2);this.mural=document.createElement('canvas');this.mural.width=1280;this.mural.height=1440;const m=this.mural.getContext('2d');m.scale(2,2);paintObservatoryMural(m);}
  line(points,color,width=1,glow=0){const c=this.c;c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.shadowColor=color;c.shadowBlur=glow;c.stroke();c.shadowBlur=0;}
  circle(x,y,r,fill,stroke=null,width=1){const c=this.c;c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}}
  text(text,x,y,size=12,color='#ebce94',font='Georgia'){const c=this.c;c.font=`${size}px ${font}`;c.fillStyle=color;c.textAlign='center';c.fillText(text,x,y);}
  star(x,y,r,color='#f7cd73'){const c=this.c;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.24:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fillStyle=color;c.fill();}
  arrow(x,y,angle,lit=false,color='#a8ffff'){const c=this.c;c.save();c.translate(x,y);c.rotate(angle);c.shadowBlur=lit?14:0;c.shadowColor=color;c.fillStyle=lit?color:'#365e55';c.strokeStyle='#d3bd7c';c.lineWidth=1;c.beginPath();c.moveTo(0,-12);c.lineTo(9,1);c.lineTo(4,0);c.lineTo(4,10);c.lineTo(-4,10);c.lineTo(-4,0);c.lineTo(-9,1);c.closePath();c.fill();c.stroke();c.restore();}
  paintRampHardware(points,lunar){const col=lunar?'#9afaff':'#ffd37d';
    for(const i of [2,5,8,10]){const p=points[i];this.circle(p.x+7,p.y+21,7,'#152926','#e1be7e',2);this.line([{x:p.x+7,y:p.y+21},{x:p.x,y:p.y-7}],'#8d794e',4);this.line([{x:p.x+5,y:p.y+18},{x:p.x-2,y:p.y-7}],'#e3ce98',1);}
    this.line(points.map(p=>({x:p.x+10,y:p.y+21})),lunar?'#050b187d':'#140b0780',lunar?32:40);
    this.line(points,lunar?'#82efff12':'#dc923b65',lunar?27:34);if(!lunar)this.line(points,'#ffe7a42b',22);
    for(const o of [-16,16]){const rail=points.map(p=>({x:p.x+o,y:p.y-6}));this.line(rail,lunar?'#173b4b':'#79572f',5);this.line(rail,col,2.2,lunar?5:2);this.line(rail.map(p=>({x:p.x-1,y:p.y-1})),'#ffffe4',.7);}
    for(let i=0;i<45;i++){const p=pointOnPath(points,i/45);this.line([{x:p.x-15,y:p.y-4},{x:p.x+15,y:p.y-4}],lunar?'#c8faff9a':'#bf8a424d',lunar?1.3:.8);}
    const p=points[0];this.text(lunar?'LUNAR / CROSSOVER':'SOLAR / JACKPOT',p.x-8,p.y+24,8,col,'Arial');
  }
  drawElevatedRamp(points,lunar,rules,t){
    // Transparent hardware layers preserve the over/under order around elevated balls.
    this.rampLayers??=new Map();if(!this.rampLayers.has(lunar)){const layer=document.createElement('canvas');layer.width=1280;layer.height=1440;const original=this.c;this.c=layer.getContext('2d');this.c.scale(2,2);this.paintRampHardware(points,lunar);this.c=original;this.rampLayers.set(lunar,layer);}
    this.c.drawImage(this.rampLayers.get(lunar),0,0,640,720);
    for(let i=0;i<5;i++){const p=pointOnPath(points,.02+i*.075),next=pointOnPath(points,.03+i*.075);this.arrow(p.x,p.y-5,Math.atan2(next.y-p.y,next.x-p.x)+Math.PI/2,rules.multiball||rules.combo>0||i===Math.floor(t*3)%5,lunar?'#9afaff':'#ffd37d');}
  }
  drawOrrery(rules,t){const c=this.c,x=SAUCER.x,y=SAUCER.y,lit=rules.lockOpen||rules.multiball;
    this.circle(x+4,y+13,39,'#0008');this.circle(x,y+4,36,'#182a31','#c3a15e',4);this.circle(x,y,25,'#080f24',lit?'#ffcf7c':'#69796f',2);
    c.save();c.translate(x,y-15);for(let i=0;i<3;i++){c.save();c.rotate(t*(lit?.9:.3)+i*Math.PI/3);c.scale(1,.36+i*.13);c.shadowColor='#ffc663';c.shadowBlur=lit?18:0;this.circle(0,0,31+i*7,null,i%2?'#f8dc9a':'#b8914c',2.6);this.circle(34+i*4,0,5,i===1?'#acf3ee':'#f9cf77','#fff5cd');c.restore();}const sun=c.createRadialGradient(-4,-5,1,0,0,14);sun.addColorStop(0,'#fff9d8');sun.addColorStop(.4,'#f3c267');sun.addColorStop(1,'#8a482b');this.circle(0,0,13,sun);this.star(0,0,8,'#fff0c4');c.restore();this.text('ECLIPSE ORRERY',x,y+48,9,'#f2cf91');this.text(`LOCK ${rules.locks} / 2`,x,y+61,8,lit?'#fdb5ff':'#d5c193','Arial');
  }
  drawBumper(b,i,rules,world,t){const c=this.c,hit=world.effects.some(e=>e.color==='#8ef9ff'&&Math.hypot(e.x-b.x,e.y-b.y)<60),r=b.r;
    this.circle(b.x+5,b.y+13,r+8,'#0008');this.circle(b.x,b.y+5,r+5,'#514333','#eccb87',3);c.shadowColor=hit?'#fff7be':'#86e9e2';c.shadowBlur=hit?25:10;this.circle(b.x,b.y,r+1,'#568e83','#c0fff1',2);c.shadowBlur=0;
    const dome=c.createRadialGradient(b.x-10,b.y-14,1,b.x,b.y,r);dome.addColorStop(0,'#fbfff1');dome.addColorStop(.22,'#c8fff0');dome.addColorStop(.52,'#60bdb6');dome.addColorStop(.85,'#195064');dome.addColorStop(1,'#9cdeca');this.circle(b.x,b.y-3,r-4,dome,'#d6ead0',1);this.circle(b.x,b.y-6,15,'#bea36c','#f6db97',2);this.star(b.x,b.y-6,12,'#fff5cf');this.circle(b.x-12,b.y-15,5,'#ffffff9a');
    for(let n=0;n<6;n++){const a=n*Math.PI/3;this.circle(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r,2,'#fff0b8');}if(hit)this.circle(b.x,b.y,r+10+Math.sin(t*22)*5,null,'#d9ffff99',2);
  }
  drawBall(b,eclipse){const c=this.c,raise=b.ramp!==null?8:0,y=b.y-raise,col=eclipse?'#a9faff':'#fff0b5';
    b.trail.forEach((p,i)=>{c.globalAlpha=(1-i/b.trail.length)*.5;this.circle(p.x,p.y-raise,Math.max(1,7-i*.23),col);});c.globalAlpha=1;
    this.circle(b.x+6,b.y+8+(raise?10:0),9,raise?'#0006':'#0009');c.shadowColor=col;c.shadowBlur=eclipse?12:3;const chrome=c.createRadialGradient(b.x-3,y-4,1,b.x,y,9);chrome.addColorStop(0,'#fff');chrome.addColorStop(.22,'#f6ffff');chrome.addColorStop(.43,'#b8cbd4');chrome.addColorStop(.64,'#24394d');chrome.addColorStop(.81,'#8db8c7');chrome.addColorStop(1,'#e3ffff');this.circle(b.x,y,9,chrome,'#edffff',.6);c.shadowBlur=0;this.circle(b.x-3,y-4,2.4,'#fff');
  }
  draw(rules,world,now){const c=this.c,t=now/1000,eclipse=rules.multiball||rules.wizardUntil>rules.time;c.clearRect(0,0,640,720);c.drawImage(this.mural,0,0,640,720);
    if(eclipse){c.fillStyle='#080a37bc';c.fillRect(0,0,640,720);const crimson=c.createRadialGradient(340,350,0,320,360,330);crimson.addColorStop(0,'#7e15403a');crimson.addColorStop(1,'#22001c22');c.fillStyle=crimson;c.fillRect(0,0,640,720);}
    if(!eclipse&&rules.combo>=3&&!rules.over){c.fillStyle='#063f584d';c.fillRect(0,0,640,720);}
    if(eclipse){c.save();c.globalCompositeOperation='screen';for(let i=0;i<3;i++){const x=150+i*170,sway=Math.sin(t*1.7+i)*65;const g=c.createLinearGradient(x,90,x+sway,620);g.addColorStop(0,i%2?'#ff66bc42':'#86dfff38');g.addColorStop(1,'#00000000');c.fillStyle=g;c.beginPath();c.moveTo(x,90);c.lineTo(x+sway-80,620);c.lineTo(x+sway+80,620);c.closePath();c.fill();}c.restore();}
    // Warm incandescent GI pools light over the mural rather than hiding it.
    for(const x of [47,593])for(const y of [148,360,558]){const g=c.createRadialGradient(x,y,1,x,y,eclipse?60:115);g.addColorStop(0,eclipse?'#79dfff35':'#ffe2a255');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-115,y-115,230,230);this.circle(x,y,4,eclipse?'#b6faff':'#fff2c3','#967a49',2);}
    for(const w of WALLS){this.line([{x:w[0]+4,y:w[1]+8},{x:w[2]+4,y:w[3]+8}],'#0009',11);this.line([{x:w[0],y:w[1]},{x:w[2],y:w[3]}],'#6d5435',8);this.line([{x:w[0]-1,y:w[1]-2},{x:w[2]-1,y:w[3]-2}],'#f6dba3',2);}
    LANES.forEach((p,i)=>{this.circle(p.x,p.y,18,'#133e3c','#e1ba6c',2);c.shadowColor='#ffd888';c.shadowBlur=rules.lanes[i]||rules.skill?14:0;this.text(p.name,p.x,p.y+6,21,rules.lanes[i]||rules.skill?'#ffe1a0':'#8b9885');c.shadowBlur=0;this.arrow(p.x,158,0,rules.lanes[i]||rules.skill,'#ffdb85');});
    this.drawOrrery(rules,t);BUMPERS.forEach((b,i)=>this.drawBumper(b,i,rules,world,t));
    TARGETS.forEach((p,i)=>{c.save();c.translate(p.x,p.y);c.rotate(-.67);c.fillStyle='#192a2b';c.fillRect(-18,-10,36,27);c.fillStyle='#96754b';c.fillRect(-16,-11,32,19);c.shadowColor='#ff81cf';c.shadowBlur=rules.targets[i]?0:12;c.fillStyle=rules.targets[i]?'#30413e':'#ec71b7';c.fillRect(-13,-13,26,rules.targets[i]?5:16);c.shadowBlur=0;c.strokeStyle='#ffdeb6';c.strokeRect(-13,-13,26,rules.targets[i]?5:16);if(!rules.targets[i])this.star(0,-5,7,'#fff7c5');c.restore();});this.text('CELESTIAL',165,414,9,eclipse?'#ffb7e5':'#fff0bb');this.text('DROP BANK → LOCK',165,426,7,'#e0c693','Arial');
    // Spinner: actual angular state, scored and sounded once per half turn.
    this.line([{x:62,y:274},{x:107,y:274}],'#d6bf86',3);for(const x of [63,106])this.circle(x,274,4,'#d5b778','#293d3a',1);c.save();c.translate(84,274);c.scale(1,Math.cos(world.spinnerAngle)*.8||.02);c.fillStyle='#c8a45f';c.fillRect(-14,-13,28,26);c.strokeStyle='#fff0b2';c.strokeRect(-14,-13,28,26);this.star(0,0,9,'#345a54');c.restore();this.text('SPIN',77,308,8,'#efd598');
    for(const side of [0,1]){const pts=side?[{x:509,y:453},{x:458,y:531},{x:505,y:540}]:[{x:112,y:453},{x:165,y:531},{x:118,y:540}];this.line(pts.map(p=>({x:p.x+5,y:p.y+9})),'#0008',13);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();const g=c.createLinearGradient(100,450,500,550);g.addColorStop(0,'#284c47');g.addColorStop(.5,'#d4b877');g.addColorStop(1,'#1e5e5e');c.fillStyle=g;c.fill();c.strokeStyle='#ffe3a2';c.lineWidth=2;c.stroke();pts.forEach(p=>this.circle(p.x,p.y,3,'#eddaa2','#60583c'));this.line(pts.slice(0,2),eclipse?'#baffff':'#ffe0a1',3,9);}
    this.drawElevatedRamp(RAMP,false,rules,t);
    for(const b of world.balls)if(b.ramp!==null&&b.rampKind!=='lunar')this.drawBall(b,eclipse);
    this.drawElevatedRamp(LUNAR_RAMP,true,rules,t);
    for(const b of world.balls)if(b.ramp!==null&&b.rampKind==='lunar')this.drawBall(b,eclipse);
    for(const f of world.flippers){const tip={x:f.x+Math.cos(f.angle)*f.length,y:f.y+Math.sin(f.angle)*f.length};this.line([{x:f.x+3,y:f.y+9},{x:tip.x+3,y:tip.y+9}],'#0009',26);this.line([{x:f.x,y:f.y},tip],'#ab8245',23);this.line([{x:f.x,y:f.y-3},{x:tip.x,y:tip.y-3}],'#f1e3b5',17);this.line([{x:f.x+Math.cos(f.angle)*16,y:f.y+Math.sin(f.angle)*16-4},{x:tip.x-Math.cos(f.angle)*9,y:tip.y-Math.sin(f.angle)*9-4}],f.length<80?'#47a6aa':'#a64d41',6);this.circle(f.x,f.y-2,7,'#29423f','#f9d797',2);}
    this.text('UPPER FLIP → LUNAR',486,403,7,eclipse?'#adffff':'#fff0bb','Arial');
    for(const x of [236,282,358,404])this.arrow(x,595,0,rules.multiball||rules.combo>0,x<320?'#ffc879':'#aafff4');
    // Shot notices sit in the open lower deck, separate from mechanical landmarks.
    if(!rules.over&&(rules.multiball||rules.combo>1)){c.fillStyle=eclipse?'#100d32d9':'#183c36d9';c.fillRect(222,463,196,61);this.line([{x:222,y:463},{x:418,y:463}],'#dfba76',1);this.line([{x:222,y:524},{x:418,y:524}],'#dfba76',1);this.text(rules.multiball?'SOLAR ECLIPSE':`${rules.combo}× CROSS-RAMP COMBO`,320,486,rules.multiball?17:12,eclipse?'#e7faff':'#ffdb91');this.text(rules.multiball?'3 BALLS / JACKPOTS LIT':'COMBO • KEEP IT FLOWING',320,502,8,'#e4c78b','Arial');}
    if(rules.calloutUntil>rules.time&&rules.multiball){c.shadowColor='#ffa552';c.shadowBlur=14;this.text(rules.callout,320,544,13,'#fff0b2');c.shadowBlur=0;}
    if(eclipse){for(let i=0;i<4;i++){const x=[200,449,178,460][i],y=[170,150,437,559][i],col=i%2?'#ffa4e6':'#c9ffff';c.shadowColor=col;c.shadowBlur=20;this.star(x,y,9+Math.sin(t*8+i)*3,col);c.shadowBlur=0;}}
    this.line([{x:584,y:690},{x:584,y:651+world.charge*22}],'#a8bab7',8);for(let i=0;i<10;i++){const y=680-i*(3-world.charge*1.5);this.line([{x:576,y},{x:592,y:y-3}],'#e4c68c',1.5);}this.circle(584,695,11,'#69452c','#f5d69b',2);if(world.charge>0){c.shadowColor='#ffc76e';c.shadowBlur=12;c.fillStyle='#ffcf7c';c.fillRect(614,642-world.charge*150,5,world.charge*150);c.shadowBlur=0;this.text(`${Math.round(world.charge*100)}%`,583,594,12,'#ffdf9b','Arial');this.text('SKILL SHOT',579,576,7,'#ffe6a7','Arial');}
    for(const e of world.effects){c.globalAlpha=Math.min(1,e.life/.4);this.line([{x:e.x-e.vx*.055,y:e.y-e.vy*.055},{x:e.x,y:e.y}],e.color,1.2,3);this.circle(e.x,e.y,1.5,e.color);}c.globalAlpha=1;
    for(const b of world.balls)if(b.ramp===null)this.drawBall(b,eclipse);
    for(const x of [25,615])for(const y of [95,250,420,580]){this.circle(x,y,4,'#d1b676','#4b3e2b');this.line([{x:x-2,y:y-1},{x:x+2,y:y+1}],'#61523b');}
    this.projection.present(this.deck,eclipse,t);
  }
}
