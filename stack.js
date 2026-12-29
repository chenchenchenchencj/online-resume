// Draw the isometric runtime stack in design coordinates, at twice the CSS resolution.
const canvas = document.querySelector('#stack');
const ctx = canvas.getContext('2d');
ctx.scale(2, 2);
const ink = '#164e46';
const mint = '#29d69c';
const slope = 0.505;

function path(points, stroke, fill, width = 1, radius = 0) {
  ctx.beginPath();
  if (radius) {
    const last = points.at(-1);
    ctx.moveTo((points[0][0]+last[0])/2, (points[0][1]+last[1])/2);
    points.forEach(([x,y], i) => ctx.arcTo(x,y,...points[(i+1)%points.length],radius));
    ctx.closePath();
  } else {
    points.forEach(([x,y]) => ctx.lineTo(x,y));
    if (fill) ctx.closePath();
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function gradient(x,y,endX,endY,...colors) {
  const paint = ctx.createLinearGradient(x,y,endX,endY);
  colors.forEach((color,i) => paint.addColorStop(i/(colors.length-1),color));
  return paint;
}

function dot(x,y,r,color) {
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fillStyle = color;
  ctx.fill();
}

function diamond(x,y,size) {
  return [[x-size,y],[x,y-size*slope],[x+size,y],[x,y+size*slope]];
}

function tile(x,y,size,depth,face,side,outline,radius) {
  // Offset the same rounded profile to form the bevel and side walls.
  for (let z=depth; z>=0; z-=0.5) {
    path(diamond(x,y+z,size),z===depth ? outline : null,side,1.8,radius);
  }
  path(diamond(x,y,size),outline,face,1.2,radius);
}

function cube(x,y,size,green) {
  const dy=size*slope;
  const left=green?'#6eeec1':'#dcebe7';
  const right=green?'#0cab80':'#a7c9c2';
  path([[x-size,y],[x,y+dy],[x,y+3*dy],[x-size,y+2*dy]],ink,left,1.2);
  path([[x+size,y],[x,y+dy],[x,y+3*dy],[x+size,y+2*dy]],ink,right,1.2);
  path(diamond(x,y,size),ink,green?'#c4ffe6':'#fff',1.2);
}

ctx.lineJoin = 'round';
ctx.lineCap = 'round';
for(let y=10; y<460; y+=16) {
  for(let x=8; x<600; x+=16) {
    const strength = 1-Math.hypot((x-308)/303,(y-230)/230);
    if(strength>0) dot(x,y,1,'rgba(35,105,88,'+strength*0.48+')');
  }
}
const center = 306;
const base = 301;
const shadow = ctx.createRadialGradient(center,base+30,10,center,base+30,230);
shadow.addColorStop(0,'#24665f50');
shadow.addColorStop(1,'#6b9d8500');
ctx.save();
ctx.translate(0,166);
ctx.scale(1,0.52);
ctx.fillStyle=shadow;
ctx.fillRect(0,0,600,600);
ctx.restore();

ctx.setLineDash([4,5]);
path(diamond(center,base+10,221),'#8caaa3',null,1);
for(const x of [152,460,306]) path([[x,117],[x,360]],'#86a89c',null,1);
ctx.setLineDash([]);
function route(points) {
  path(points,'#589887',null,1.25);
  const end=points.at(-1);
  dot(...end,4.2,ink);
  dot(...end,2.9,'#fafffc');
}
route([[244,283],[119,220],[60,250],[60,306]]);
route([[215,247],[104,191],[104,143]]);
route([[415,250],[528,193],[528,140]]);
route([[430,257],[555,320],[555,348]]);
route([[178,308],[104,345],[104,367]]);
route([[413,317],[466,344],[512,321]]);
route([[470,290],[530,260],[560,275]]);
route([[207,290],[139,256],[91,280]]);
route([[361,169],[450,124],[450,74]]);
cube(60,286,19,false);
cube(104,108,24,true);
cube(528,115,17,false);
cube(555,317,26,true);
cube(104,353,12,true);

const lightSide=gradient(145,0,467,0,'#bad8d1','#e9f4ef','#d2e7df','#86ada5','#c4ded6');
const white=gradient(240,160,350,335,'#fff','#e8f3ef');
const greenSide=gradient(149,0,463,0,'#32b78d','#9fffd2','#47e4ac','#16a77f','#62dbb1');
const darkSide=gradient(145,0,467,0,'#092e2d','#24574f','#173f39','#0b302f','#204e47');
function panel(y,depth,face,side,outline) {
  tile(center,y,173,depth,face,side,outline,13);
  path(diamond(center,y,160),'#78ae9e',null,1,9);
  for(let i=0;i<3;i++) dot(181+i*10,y+edgeHeight(181+i*10)+depth/2,2.3,outline===ink?mint:ink);
  for(let i=0;i<11;i++){
    const x=389+i*5;
    const top=y+edgeHeight(x);
    path([[x,top+4],[x,top+depth-4]],'#103e39',null,1.7);
  }
}
function edgeHeight(x) { return (173-Math.abs(x-center))*slope; }

panel(base,23,white,lightSide,'#426d64');
panel(246,22,gradient(230,175,356,312,'#d0ffea','#48e4ae'),greenSide,'#198566');
panel(191,21,white,darkSide,ink);
for (let i=0; i<4; i++) {
  ctx.save();
  ctx.translate(center,191);
  ctx.scale(i%2===0?1:-1,i<2?1:-1);
  for(let j=0;j<4;j++){
    const x=15+j*14;
    const y=39-j*7;
    path([[x-12,y-10],[x+11,y+1],[x+31,y-9],[x+46,y-1]],'#679b8c',null,1.2);
    dot(x+46,y-1,3,'#508a7a');
    dot(x+46,y-1,1.6,'#fff');
  }
  ctx.restore();
}
for(const [x,y] of [[174,191],[438,191],[center,124],[center,258]]) {
  path(diamond(x,y,6),ink,'#b7ffdf',1);
}
tile(center,180,81,11,'#83eec3',greenSide,ink,7);
tile(center,160,68,15,gradient(273,123,347,206,'#26655c','#092c2b'),darkSide,ink,7);
path(diamond(center,160,60),'#68978b',null,0.9,4);
ctx.save();
ctx.translate(center,160);
ctx.scale(1,0.63);
ctx.beginPath();
ctx.moveTo(0,-32);
ctx.bezierCurveTo(4,-10,7,-5,34,0);
ctx.bezierCurveTo(7,5,4,10,0,32);
ctx.bezierCurveTo(-4,10,-7,5,-34,0);
ctx.bezierCurveTo(-7,-5,-4,-10,0,-32);
ctx.fillStyle='#89ffd1';
ctx.fill();
ctx.restore();
