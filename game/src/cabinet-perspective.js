// The deck is a real-time trapezoidal projection; its walls retain visible depth.
export class WidebodyCabinetProjection {
  constructor(canvas){this.canvas=canvas;this.c=canvas.getContext('2d');}
  polygon(points,fill,stroke,width=1){const c=this.c;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
  present(deck,eclipse,time){const c=this.c;c.clearRect(0,0,980,800);const bg=c.createRadialGradient(490,280,40,490,400,640);bg.addColorStop(0,eclipse?'#232344':'#3c423b');bg.addColorStop(1,'#060a11');c.fillStyle=bg;c.fillRect(0,0,980,800);
    c.shadowColor='#000';c.shadowBlur=30;c.shadowOffsetY=18;this.polygon([[84,26],[896,26],[970,748],[940,789],[40,789],[10,748]],'#100e14');c.shadowBlur=0;c.shadowOffsetY=0;
    const wood=c.createLinearGradient(10,0,90,0);wood.addColorStop(0,'#120d12');wood.addColorStop(.5,'#65382d');wood.addColorStop(1,'#2e1a20');
    this.polygon([[84,26],[107,62],[38,736],[10,748]],wood,'#bc945a',2);this.polygon([[896,26],[873,62],[942,736],[970,748]],wood,'#bc945a',2);
    this.polygon([[84,26],[896,26],[873,62],[107,62]],'#352b2b','#e2c185',2);
    for(let y=85;y<735;y+=42){const f=(y-62)/674;for(const side of [-1,1]){const x=490+side*(383+f*70);c.fillStyle='#f2cd87';c.beginPath();c.arc(x,y,2.3,0,7);c.fill();}}
    // Each scanline shares the same vanishing geometry, avoiding a CSS-scaled flat rectangle.
    for(let y=0;y<720;y+=2){const f=y/720,w=766+138*f;c.drawImage(deck,0,y*2,1280,4,490-w/2,62+y*674/720,w,2*674/720+.5);}
    for(const side of [-1,1]){c.beginPath();c.moveTo(490+side*383,62);c.lineTo(490+side*452,736);c.strokeStyle='#f4d99a';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(490+side*398,40);c.lineTo(490+side*468,737);c.strokeStyle='#a17d48';c.lineWidth=2;c.stroke();
      // Brass decorative cabinet blades.
      this.polygon([[490+side*401,135],[490+side*412,285],[490+side*433,470],[490+side*416,291]],'#b69558');}
    const steel=c.createLinearGradient(0,736,0,778);steel.addColorStop(0,'#ffeac0');steel.addColorStop(.17,'#b59b6a');steel.addColorStop(.4,'#594c39');steel.addColorStop(.8,'#292a28');steel.addColorStop(1,'#dec28a');this.polygon([[38,736],[942,736],[970,754],[940,787],[40,787],[10,754]],steel,'#b7aa86',2);
    c.save();c.globalAlpha=.16;for(let y=740;y<782;y+=2){c.strokeStyle=y%4?'#fff0c2':'#191c24';c.beginPath();c.moveTo(44,y);c.lineTo(936,y);c.stroke();}c.restore();
    c.textAlign='center';c.font='11px Georgia';c.fillStyle='#ead3a2';c.fillText('A E T H E R I U M   /   C E L E S T I A L   I N S T R U M E N T   N º  0 0 7',490,754);
    c.font='10px Georgia';c.fillStyle='#edca83';c.fillText('✦   T H E   O B S E R V A T O R Y   ✦',490,45);
    // Glass reflects only a restrained diagonal wash; shots remain readable beneath it.
    c.save();this.polygon([[230,63],[320,63],[668,736],[568,736]],'#d7f6ff08');this.polygon([[330,63],[342,63],[691,736],[676,736]],'#f0ffff0b');c.restore();
    if(eclipse){for(const x of [145,835]){const g=c.createRadialGradient(x,75,0,x,75,140);g.addColorStop(0,x<500?'#8bf7ff88':'#ff4da166');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-140,0,280,220);}}
  }
}
