import {ObservatorySynth} from './audio-synth.js';
import {CelestialRules} from './rules-engine.js';
import {RigidBodyPinball} from './physics-engine.js';
import {CelestialTableRenderer} from './table-renderer.js';
import {CabinetHUD} from './hud-controller.js';
import {CabinetInput} from './input-controller.js';
export class AetheriumObservatory {
  get mode(){return this.attract?'attract':this.rules.over?'gameover':'playing';}
  constructor(){this.audio=new ObservatorySynth();this.rules=new CelestialRules(this.audio);this.world=new RigidBodyPinball(this.rules);this.renderer=new CelestialTableRenderer(document.getElementById('table'));this.hud=new CabinetHUD(this);this.input=new CabinetInput(this);this.paused=false;this.attract=true;this.last=performance.now();this.accumulator=0;this.frame=this.frame.bind(this);requestAnimationFrame(this.frame);window.addEventListener('resize',()=>this.resize());this.resize();}
  resize(){document.documentElement.style.setProperty('--cabinet-scale',Math.min(innerWidth/1280,innerHeight/800));}
  start(){this.rules.loadScores();this.rules.reset();this.world=new RigidBodyPinball(this.rules);this.attract=false;this.paused=false;this.accumulator=0;document.querySelector('.table-shell').classList.remove('paused');this.hud.last='';document.getElementById('overlay').hidden=true;this.hud.update();}
  frame(now){const dt=Math.min(.05,(now-this.last)/1000);this.last=now;if(!this.attract&&!this.paused&&!this.rules.over){this.accumulator+=dt;while(this.accumulator>=1/60){this.rules.tick(1/60);this.world.step(1/60);this.accumulator-=1/60;}}this.renderer.draw(this.rules,this.world,now);this.hud.update();requestAnimationFrame(this.frame);}
}
window.observatory=new AetheriumObservatory();
