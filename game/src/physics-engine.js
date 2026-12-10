import { TABLE,WALLS,BUMPERS,LANES,TARGETS,SAUCER,RAMP,LUNAR_RAMP,FLIPPERS,pointOnPath } from './table-layout.js';
export class RigidBodyPinball {
  constructor(rules){this.rules=rules;this.balls=[];this.flippers=FLIPPERS.map(f=>({...f,angle:f.rest,omega:0}));this.held=[false,false];this.charge=0;this.charging=false;this.serial=0;this.effects=[];this.spinnerAngle=0;this.spinnerSpeed=0;this.spinnerTick=0;this.spawn();}
  spawn(x=584,y=642,vx=0,vy=0){const b={id:++this.serial,x,y,vx,vy,r:8,trail:[],cooldowns:{},inLane:x>570,launched:x<=570,ramp:null};this.balls.push(b);return b;}
  launch(){const b=this.balls.find(b=>b.inLane&&!b.launched&&b.y>540);if(b){b.vy=-900-this.charge*570;b.vx=-12;b.launched=true;b.launchPower=this.charge;b.inLane=true;this.rules.initialLaunch();this.rules.audio.play('launch');}this.charge=0;this.charging=false;}
  hit(b,key,fn,delay=.18){if((b.cooldowns[key]||0)>this.rules.time)return; b.cooldowns[key]=this.rules.time+delay;fn();}
  spark(x,y,color='#ffd48a'){for(let i=0;i<12;i++)this.effects.push({x,y,vx:Math.cos(i*2.4)*100,vy:Math.sin(i*2.4)*100,life:.7,color});}
  // Continuous swept capsule contact prevents a fast ball tunneling through a rail or flipper.
  capsule(b,ax,ay,bx,by,radius,restitution=.78,omega=0,pivotX=ax,pivotY=ay){const sx=bx-ax,sy=by-ay,l=sx*sx+sy*sy;const q=Math.max(0,Math.min(1,((b.x-ax)*sx+(b.y-ay)*sy)/l));const px=ax+q*sx,py=ay+q*sy;let dx=b.x-px,dy=b.y-py,d=Math.hypot(dx,dy),limit=b.r+radius;if(d>=limit)return false;if(d<.001){dx=0;dy=-1;d=1;}const nx=dx/d,ny=dy/d;b.x=px+nx*limit;b.y=py+ny*limit;const surfaceX=-omega*(py-pivotY),surfaceY=omega*(px-pivotX);const speed=(b.vx-surfaceX)*nx+(b.vy-surfaceY)*ny;if(speed<0){const impulse=-(1+restitution)*speed;b.vx+=impulse*nx;b.vy+=impulse*ny;}return true;}
  step(dt){if(this.charging)this.charge=Math.min(1,this.charge+dt*.85);this.spinnerAngle+=this.spinnerSpeed*dt;this.spinnerSpeed*=Math.exp(-dt*1.8);if(this.spinnerSpeed>3&&Math.floor(this.spinnerAngle/Math.PI)>this.spinnerTick){this.spinnerTick=Math.floor(this.spinnerAngle/Math.PI);this.rules.award(250,'spinner');}for(const e of this.effects){e.life-=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;}this.effects=this.effects.filter(e=>e.life>0);const h=dt/TABLE.substeps;for(let n=0;n<TABLE.substeps;n++)this.substep(h);for(const b of this.balls){b.trail.unshift({x:b.x,y:b.y});b.trail.length=Math.min(24,b.trail.length);}}
  substep(h){for(const f of this.flippers){const target=this.held[f.side]&&!this.rules.tilted?f.active:f.rest;const old=f.angle;f.angle+=Math.max(-h*22,Math.min(h*22,target-f.angle));f.omega=(f.angle-old)/h;}
    for(const b of [...this.balls]){if(b.inLane&&!b.launched){b.y=642+this.charge*16;b.vx=0;b.vy=0;continue;}if(b.ramp!==null){b.ramp+=h*.65;const p=pointOnPath(b.rampKind==='lunar'?LUNAR_RAMP:RAMP,b.ramp);b.x=p.x;b.y=p.y;if(b.ramp>=1){b.ramp=null;b.vx=b.rampKind==='lunar'?-110:110;b.vy=220;b.cooldowns.ramp=this.rules.time+.6;}continue;}
      const oldY=b.y;b.vy+=TABLE.gravity*h;b.vx*=1-h*.07;b.vy*=1-h*.035;const speed=Math.hypot(b.vx,b.vy);if(speed>1900){b.vx*=1900/speed;b.vy*=1900/speed;}
      // Travel is split again when necessary: each CCD slice is shorter than half a ball radius.
      const slices=Math.max(1,Math.ceil(speed*h/4));for(let s=0;s<slices;s++){b.x+=b.vx*h/slices;b.y+=b.vy*h/slices;for(const w of WALLS)this.capsule(b,...w,4);if(b.inLane){if(b.y<105){b.inLane=false;b.vx=-260-(b.launchPower||0)*240;b.vy=-280;}else this.capsule(b,568,165,568,700,3);}
        for(const f of this.flippers)this.capsule(b,f.x,f.y,f.x+Math.cos(f.angle)*f.length,f.y+Math.sin(f.angle)*f.length,10,.83,f.omega,f.x,f.y);
      }
      BUMPERS.forEach((p,i)=>{const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);if(d<p.r+b.r){const nx=dx/d||1,ny=dy/d||0;b.x=p.x+nx*(p.r+b.r+1);b.y=p.y+ny*(p.r+b.r+1);b.vx=nx*460;b.vy=ny*460;this.hit(b,'bumper'+i,()=>{this.rules.bumper();this.spark(p.x,p.y,'#8ef9ff');});}});
      LANES.forEach((p,i)=>{if(Math.abs(b.x-p.x)<29&&oldY<145&&b.y>=145)this.hit(b,'lane'+i,()=>this.rules.lane(i),1);});
      if(b.x<110&&oldY>280&&b.y<=280&&b.vy<0)this.hit(b,'orbit',()=>{this.spinnerSpeed=65;this.rules.award(7500,'spinner','ORBIT SPINNER · 7,500');this.spark(b.x,b.y,'#e6ca85');},.8);
      TARGETS.forEach((p,i)=>{if(Math.hypot(b.x-p.x,b.y-p.y)<22){this.hit(b,'target'+i,()=>{this.rules.target(i);this.spark(p.x,p.y,'#ff84d9');},.5);b.vx=380;b.vy=-180;}});
      if(b.y>456&&b.y<552&&((b.x>105&&b.x<170)||(b.x>461&&b.x<515))){this.hit(b,'sling',()=>{b.vx=b.x<320?350:-350;b.vy=-470;this.spark(b.x,b.y);this.rules.award(500,'flipper');},.35);}
      if((b.cooldowns.ramp||0)<this.rules.time){if(b.vy<0&&b.x>441&&b.x<499&&b.y>424&&b.y<474){b.ramp=0;b.rampKind='solar';this.rules.ramp('solar');this.spark(465,455,'#ffce79');}else if(b.vx<-70&&b.x>378&&b.x<436&&b.y>291&&b.y<345){b.ramp=0;b.rampKind='lunar';this.rules.ramp('lunar');this.spark(409,326,'#80f4ff');}}
      if(Math.hypot(b.x-SAUCER.x,b.y-SAUCER.y)<SAUCER.r){this.hit(b,'lock',()=>{const locked=this.rules.lock();if(locked==='multiball'){this.spawn(245,160,210,90);this.spawn(380,170,-180,160);}if(locked){b.x=130;b.y=222;b.vx=200;b.vy=290;}else{b.vx=210;b.vy=190;}},1.5);}
      if(b.y>745){this.balls=this.balls.filter(x=>x!==b);const result=this.rules.drain(this.balls.length);if(['save','next'].includes(result))this.spawn();}
    }
    for(let i=0;i<this.balls.length;i++)for(let j=i+1;j<this.balls.length;j++){const a=this.balls[i],b=this.balls[j];if(a.ramp!==null||b.ramp!==null)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<16&&d>0){const nx=dx/d,ny=dy/d,v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){a.vx+=v*nx;a.vy+=v*ny;b.vx-=v*nx;b.vy-=v*ny;}a.x-=nx*(16-d)/2;b.x+=nx*(16-d)/2;a.y-=ny*(16-d)/2;b.y+=ny*(16-d)/2;}}
  }
  nudge(){this.rules.nudge();if(!this.rules.tilted)for(const b of this.balls){b.vy-=200;b.vx+=(b.x<320?1:-1)*110;}}
}
