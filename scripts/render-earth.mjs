// Optional artwork build. Uses the app's reviewed NASA SVS mask as geographic
// input. The standalone site only ships the resulting static illustration.
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const mask = await readFile(process.argv[2]);
const pin = 'be889b7b2eb44bbd30bc1dadf3f1be87466bb6b2c36042d82d7041bb376ff964';
if (createHash('sha256').update(mask).digest('hex') !== pin) throw Error('Unrecognized land mask');
const pixels = await sharp(mask).greyscale().raw().toBuffer();
const { sin, cos, min, max, sqrt, floor, abs, PI } = Math;
const S = 3, width = 680*S, height = 620*S, R = 263, cx = 348, cy = 316;
const canvas = new Uint8Array(width*height*4);
const lat0 = 24*PI/180, lon0 = 98*PI/180;
let seed = 57;
const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const clamp = x => min(1, max(x,0));
function land(phi, lambda) {
  const x = floor(4096*(.5+lambda/(2*PI))) & 4095;
  const y = min(2047, floor(2048*(.5-phi/PI)));
  return pixels[y*4096+x] > 127;
}
function point(i,r,g,b,a=1) {
  canvas[i] = min(255,r);
  canvas[i+1] = min(255,g);
  canvas[i+2] = min(255,b);
  canvas[i+3] = 255*clamp(a);
}
// Orthographic ocean with a grazed, backlit atmosphere and graticule.
for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
  const u=(x/S-cx)/R, v=(cy-y/S)/R, r=Math.hypot(u,v), i=(y*width+x)*4;
  const exposure=clamp(.57+.58*v-.25*u);
  if (r>1) {
    const d = (r-1)*R;
    // Taper the halo to transparent before the shortest side of the viewport.
    const fade = clamp((46-d)/32);
    const glow = fade*fade*(3-2*fade)*(.68*Math.exp(-d/4)+.36*Math.exp(-d/24)+.2*Math.exp(-d/51))*(.24+.76*exposure);
    point(i, 24+98*Math.exp(-d/2),109+92*Math.exp(-d/6),240,glow);
    continue;
  }
  const z = sqrt(1-r*r);
  const phi = Math.asin(v*cos(lat0)+z*sin(lat0));
  const lambda = lon0 + Math.atan2(u, z*cos(lat0)-v*sin(lat0));
  const rim = r**13*(.4+.8*exposure), edge=r**200*(.22+.82*exposure);
  const coast=land(phi,lambda) ? .65:0;
  const light = clamp(.56+v*.46-u*.18);
  const mesh = min(abs(sin(12*phi)), abs(sin(12*lambda))*cos(phi));
  const grid=clamp(1-mesh*42/max(.18,z))*(.55+.45*light);
  const noise = next()*3;
  point(i, 3+noise+light*5+4*grid+4*coast+10*rim+89*edge,
    11+light*24+32*grid+26*coast*light+noise+69*rim+129*edge,
    22+light*50+50*grid+39*coast*light+noise+118*rim+145*edge);
}
// Equal-length parallels keep the projected land texture legible at the limb.
for (let row=1;row<218;row++) {
  const phi=PI*(.5-row/218);
  const n=Math.round(436*cos(phi));
  for (let j=0;j<n;j++) {
    const lambda=(j+(row%2)/2)/n*2*PI-PI;
    if (!land(phi,lambda)) continue;
    const d=lambda-lon0;
    const u=cos(phi)*sin(d), v=sin(phi)*cos(lat0)-cos(phi)*cos(d)*sin(lat0);
    const z=sin(phi)*sin(lat0)+cos(phi)*cos(d)*cos(lat0);
    if(z<.018) continue;
    const x=(cx+R*u)*S,y=(cy-R*v)*S;
    const t=clamp(.65+.4*v-.18*u), b=(.34+.66*next())*(.32+.68*t);
    const size=(.68+next()*.68)*(.6+.4*z)*S;
    for (let yy=floor(y-size);yy<=y+size+1;yy++) for(let xx=floor(x-size);xx<=x+size+1;xx++) {
      const i=(yy*width+xx)*4;
      const a=clamp(size+.4-Math.hypot(xx-x,yy-y))*b;
      if(!a) continue;
      point(i,canvas[i]+a*57,canvas[i+1]+a*175,canvas[i+2]+a*222);
    }
  }
}
await sharp(canvas,{raw:{width,height,channels:4}})
  .webp({quality:94,alphaQuality:90,effort:6}).toFile('public/brand/earth.webp');
