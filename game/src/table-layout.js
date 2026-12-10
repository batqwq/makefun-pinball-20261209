export const TABLE = { width:640, height:720, gravity:760, ballRadius:8, substeps:8 };
export const BUMPERS = [{x:280,y:220,r:30},{x:382,y:240,r:30},{x:318,y:318,r:31}];
export const LANES = [{x:238,y:112,name:'A'},{x:320,y:100,name:'R'},{x:402,y:112,name:'C'}];
export const TARGETS = [{x:137,y:327},{x:157,y:352},{x:177,y:377}];
export const SAUCER = {x:130,y:188,r:22};
// Elevated guides are separate collision layers and end above the original inlanes.
export const RAMP = [{x:465,y:464},{x:490,y:388},{x:492,y:312},{x:452,y:252},{x:365,y:219},{x:260,y:202},{x:168,y:210},{x:101,y:279},{x:83,y:380},{x:88,y:475},{x:113,y:561},{x:143,y:583}];
export const LUNAR_RAMP = [{x:409,y:326},{x:338,y:294},{x:250,y:275},{x:210,y:230},{x:239,y:180},{x:328,y:165},{x:428,y:182},{x:508,y:239},{x:536,y:342},{x:535,y:453},{x:515,y:539},{x:493,y:581}];
// A radius-4 rail ends tangent to the radius-10 pivot. Its end cap is
// contained in the pivot, leaving one continuous downhill contact surface.
// A >36-unit resting tip gap clears both radius-10 rubbers plus the ball diameter.
// Pivot locations and tangent inlane geometry remain exactly the proven v2 profile.
export const FLIPPERS = [{x:211,y:625,length:94,rest:.32,active:-.49,side:0},{x:429,y:625,length:94,rest:Math.PI-.32,active:Math.PI+.49,side:1},{x:523,y:371,length:70,rest:Math.PI-.23,active:Math.PI+.62,side:1}];
export const INLANES = FLIPPERS.slice(0,2).map((pivot,i)=>{
  const ax=i===0?62:533,ay=i===0?575:572;
  const dx=ax-pivot.x,dy=ay-pivot.y,d2=dx*dx+dy*dy;
  const radius=6,scale=radius*Math.sqrt(d2-radius*radius)/d2;
  const sign=i===0?1:-1;
  return [ax,ay,pivot.x+radius*radius*dx/d2-sign*dy*scale,
    pivot.y+radius*radius*dy/d2+sign*dx*scale];
});
export const WALLS = [
  [62,575,40,250],[40,250,62,115],[62,115,150,65],[551,145,567,235],[567,235,567,606],
  [603,658,603,148],[603,148,571,71],[571,71,494,42],[494,42,144,42],[144,42,45,100],[45,100,23,240],[23,240,35,595],
  [35,595,133,661],INLANES[0],[567,606,449,659],INLANES[1],
  [107,447,166,529],[166,529,218,557],[107,447,112,542],[112,542,187,581],
  [514,447,461,529],[461,529,409,557],[514,447,510,542],[510,542,435,581],
  [199,88,199,139],[277,78,277,134],[361,78,361,134],[443,88,443,145],
];
export function pointOnPath(points,t){const p=Math.min(points.length-1.001,Math.max(0,t)*(points.length-1));const i=Math.floor(p),f=p-i;return {x:points[i].x+(points[i+1].x-points[i].x)*f,y:points[i].y+(points[i+1].y-points[i].y)*f};}
