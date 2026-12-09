import {ObservatorySynth} from './audio-synth.js';
import {CelestialRules} from './rules-engine.js';
import {RigidBodyPinball} from './physics-engine.js';
import {CelestialTableRenderer} from './table-renderer.js';
import {CabinetHUD} from './hud-controller.js';
import {CabinetInput} from './input-controller.js';
export class AetheriumObservatory {
  get mode(){return this.attract?'attract':this.rules.over?'gameover':'playing';}
  constructor(){this.audio=new ObservatorySynth();this.rules=new CelestialRules(this.audio);this.world=new RigidBodyPinball(this.rules);this.renderer=new CelestialTableRenderer(document.getElementById('table'));this.hud=new CabinetHUD(this);this.input=new CabinetInput(this);this.paused=false;this.exhibitIndex=0;this.exhibit(0);this.last=performance.now();this.accumulator=0;this.frame=this.frame.bind(this);requestAnimationFrame(this.frame);window.addEventListener('resize',()=>this.resize());this.resize();}
  resize(){document.documentElement.style.setProperty('--cabinet-scale',Math.min(innerWidth/1280,innerHeight/800));}
  start(){this.rules.loadScores();this.rules.reset();this.world=new RigidBodyPinball(this.rules);this.attract=false;this.paused=false;this.accumulator=0;document.querySelector('.table-shell').classList.remove('paused');document.getElementById('start').textContent='RESTART EXPEDITION ↗';this.hud.update();}
  exhibit(index){this.exhibitIndex=index;this.attract=true;this.rules.reset();this.world=new RigidBodyPinball(this.rules);const r=this.rules;r.score=1248750;r.ramps=12;r.bumpers=48;r.banks=4;r.multiplier=4;r.ball=2;r.saver=9;r.leaders=[...r.leaders.filter(x=>x.name!=='YOU'),{name:'YOU',score:1248750}].sort((a,b)=>b.score-a.score).slice(0,5);if(index===0){r.multiball=true;r.jackpots=3;r.message='SOLAR ECLIPSE · Shoot the illuminated ramp for 400,000';this.world.balls=[];this.world.spawn(293,414,270,-300);this.world.spawn(475,278,50,-600).ramp=.35;this.world.spawn(365,587,-190,-300);this.world.flippers[0].angle=-.49;this.world.spark(472,482);}
    if(index===1){r.score=0;r.ball=1;r.ramps=0;r.bumpers=0;r.banks=0;r.multiplier=1;this.world.charge=.86;r.message='PRECISION SKILL SHOT · Aim for the R lane · 25,000';}
    if(index===2){r.combo=4;r.comboUntil=8;r.message='4× RAMP COMBO · Keep the circuit alive';this.world.balls=[];const b=this.world.spawn(510,307,0,-800);b.ramp=.25;this.world.flippers[1].angle=Math.PI+.49;this.world.spark(475,485,'#89efff');}
    if(index===3){r.score=2138750;r.bonusPaid=196000;r.jackpots=4;r.ball=3;r.saver=0;r.finish(false);}this.hud.last='';this.hud.update();}
  animateExhibit(now){const w=this.world,t=now/1000;if(this.exhibitIndex===0){const poses=[{x:290+Math.sin(t*.7)*55,y:440+Math.cos(t*.9)*32},{x:500+Math.sin(t)*12,y:280+Math.cos(t*.6)*60},{x:361+Math.sin(t*.8)*45,y:575+Math.cos(t)*15}];w.balls.forEach((b,i)=>{const p=poses[i];b.x=p.x;b.y=p.y;b.trail=Array.from({length:18},(_,j)=>({x:b.x-j*(i===1?-.3:2),y:b.y+j*3}));});}if(this.exhibitIndex===2){const b=w.balls[0];b.x=511;b.y=288;b.trail=Array.from({length:20},(_,j)=>({x:511-j*.5,y:288+j*5}));}w.effects.forEach((e,i)=>{e.x=475+Math.cos(i*2.4+t)*i*2;e.y=488+Math.sin(i*2.4+t)*i*2;e.life=.3;});}
  frame(now){const dt=Math.min(.05,(now-this.last)/1000);this.last=now;if(this.attract)this.animateExhibit(now);else if(!this.paused&&!this.rules.over){this.accumulator+=dt;while(this.accumulator>=1/60){this.rules.tick(1/60);this.world.step(1/60);this.accumulator-=1/60;}}this.renderer.draw(this.rules,this.world,now);this.hud.update();requestAnimationFrame(this.frame);}
}
window.observatory=new AetheriumObservatory();
