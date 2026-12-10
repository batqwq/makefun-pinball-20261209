// Original painted enamel: cached once, then illuminated by the live renderer.
export function paintObservatoryMural(c){
  const line=(pts,color,w=1)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=w;c.stroke();};
  const ring=(x,y,r,color,w=1)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=w;c.stroke();};
  const label=(s,x,y,size,color)=>{c.font=`${size}px Georgia`;c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y);};
  const g=c.createLinearGradient(0,0,600,720);g.addColorStop(0,'#174947');g.addColorStop(.4,'#47695a');g.addColorStop(.7,'#af8150');g.addColorStop(1,'#243f3b');c.fillStyle=g;c.fillRect(0,0,640,720);
  c.save();c.translate(320,432);
  for(let i=0;i<64;i++){const a=i*Math.PI/32;c.beginPath();c.moveTo(Math.cos(a)*53,Math.sin(a)*53);c.lineTo(Math.cos(a-.012)*700,Math.sin(a-.012)*700);c.lineTo(Math.cos(a+.026)*700,Math.sin(a+.026)*700);c.closePath();c.fillStyle=i%2?'#e5b9692b':'#f9cf8538';c.fill();}
  for(const r of [60,65,104,110,178,186,246,252,304])ring(0,0,r,'#e0be7680',r===186?4:1);
  for(let i=0;i<120;i++){const a=i*Math.PI/60,r=i%10?247:240;line([[Math.sin(a)*r,Math.cos(a)*r],[Math.sin(a)*253,Math.cos(a)*253]],'#ebc989',i%10?1:2);}
  // Stroke-built Roman numerals: no platform glyphs or color emoji fonts.
  const roman=['XII','I','II','III','IV','V',null,'VII','VIII','IX','X','XI'];
  for(let i=0;i<12;i++){if(!roman[i])continue;const a=i*Math.PI/6,x=Math.sin(a)*218,y=-Math.cos(a)*218;c.save();c.translate(x-roman[i].length*4,y-6);for(const ch of roman[i]){const paths=ch==='I'?[[[4,0],[4,13]],[[1,0],[7,0]],[[1,13],[7,13]]]:ch==='V'?[[[0,0],[4,13],[8,0]]]:[[[0,0],[8,13]],[[8,0],[0,13]]];for(const pts of paths)line(pts,'#f1d49a',1.5);c.translate(8,0);}c.restore();line([[Math.sin(a)*188,-Math.cos(a)*188],[Math.sin(a)*201,-Math.cos(a)*201]],'#d6b577',2);}
  for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?76:112;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(a-.1)*52,-Math.cos(a-.1)*52);c.lineTo(Math.sin(a)*r,-Math.cos(a)*r);c.closePath();c.fillStyle=i%2?'#183d3e':'#edd093';c.fill();}
  ring(0,0,46,'#f3d99c',3);ring(0,0,21,'#e7c27a',2);ring(0,0,6,'#e7c27a',3);c.restore();
  // Flanking Art Deco fan blades, cloud curls, and planetary chart lines.
  for(const side of [-1,1]){c.save();c.translate(side<0?29:611,44);c.scale(side<0?1:-1,1);
    for(let i=0;i<7;i++)line([[0,500],[12+i*9,380],[13+i*9,64],[85,9]],i%2?'#edc481':'#35554e',i%2?2:4);
    for(let j=0;j<9;j++){c.beginPath();c.ellipse(38+(j%3)*16,120+j*49,20,9,-.4,0,Math.PI*1.7);c.strokeStyle='#dcb77188';c.lineWidth=1.3;c.stroke();}
    c.restore();}
  for(let i=0;i<105;i++){const x=55+i*173%510,y=67+i*127%555;c.fillStyle=i%4?'#f3dba577':'#fff1cc';c.fillRect(x,y,i%4?1:2,i%4?1:2);if(i%9===0)line([[x-5,y],[x+5,y]],'#f7dda8');}
  const stars=[[150,160],[230,181],[279,155],[334,173],[388,150],[445,183]];line(stars,'#f1ce9d77');stars.forEach(([x,y])=>{ring(x,y,4,'#f5d791');});
  label('THE CELESTIAL INSTRUMENT',320,22,10,'#f4d796');label('PER ASPERA AD ASTRA',320,33,6,'#c6c49b');
  label('A E T H E R I U M',320,552,22,'#193d3a');label('O B S E R V A T O R Y',320,570,10,'#ebd49f');
  // Engraved brass scrollwork below the slingshot plastics.
  for(const side of [-1,1]){c.save();c.translate(side<0?153:487,505);c.scale(side,1);for(let i=0;i<4;i++){c.beginPath();c.moveTo(-32,64);c.bezierCurveTo(65,24,-54,-41,9,-46-i*5);c.strokeStyle=i%2?'#edd19a':'#775a37';c.lineWidth=i%2?1:4;c.stroke();}c.restore();}
  line([[152,603],[248,593],[320,601],[392,593],[488,603]],'#d7b975',2);
  // The drain inscription has its own enamel pocket, clear of the brass arch.
  line([[152,687],[248,677],[294,682]],'#d7b975',2);
  line([[346,682],[392,677],[488,687]],'#d7b975',2);

}
