const bg=document.getElementById('bg'),fg=document.getElementById('fg'),b=bg.getContext('2d'),f=fg.getContext('2d');
const R=Math.random,TAU=Math.PI*2,wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
let seed=7;const sr=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646};
let W,H,dpr,S=1,CW,CH,img;
const base=document.createElement('canvas'),cs=document.createElement('canvas'),cc=cs.getContext('2d'),padsC=document.createElement('canvas'),brC=document.createElement('canvas');
const ripples=[],crumbs=[];let koi=[],ducks=[];

function buildBase(){
  base.width=W*dpr;base.height=H*dpr;const c=base.getContext('2d');c.scale(dpr,dpr);
  let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#35a9a6');g.addColorStop(.5,'#1f8a90');g.addColorStop(1,'#115e6c');c.fillStyle=g;c.fillRect(0,0,W,H);
  g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.15,W/2,H/2,Math.hypot(W,H)*.6);g.addColorStop(0,'rgba(130,240,215,.2)');g.addColorStop(1,'rgba(4,38,58,.5)');c.fillStyle=g;c.fillRect(0,0,W,H);
  seed=11;for(let i=0;i<420;i++){c.fillStyle='rgba(220,255,240,'+sr()*.07+')';c.beginPath();c.arc(sr()*W,sr()*H,sr()*2.5+.5,0,TAU);c.fill()}
  seed=5;const n=Math.round(W*H/150000)+5;
  for(let i=0;i<n;i++){
    const x=sr()*W,y=sr()*H,rx=(34+sr()*70)*S,ry=rx*(.55+sr()*.35),rot=sr()*TAU;
    c.save();c.translate(x+rx*.3,y+ry*.45);c.rotate(rot);c.scale(1,ry/rx);
    g=c.createRadialGradient(0,0,0,0,0,rx*1.6);g.addColorStop(0,'rgba(0,30,45,.35)');g.addColorStop(1,'rgba(0,30,45,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rx*1.6,0,TAU);c.fill();c.restore();
    c.save();c.translate(x,y);c.rotate(rot);c.scale(1,ry/rx);
    g=c.createRadialGradient(-rx*.25,-rx*.25,rx*.1,0,0,rx);g.addColorStop(0,'rgba(130,180,170,.6)');g.addColorStop(.7,'rgba(70,120,120,.55)');g.addColorStop(1,'rgba(40,85,92,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore();
  }
}
function caustics(t){
  const d=img.data,w1=t*.7,w2=t*.55,w3=t*.4;let k=0;
  for(let y=0;y<CH;y++){const v=y*.11;for(let x=0;x<CW;x++){const u=x*.11;
    const s=Math.abs(Math.sin(u*1.5+w1+Math.sin(v*1.2+w2))+Math.sin(v*1.7-w2+Math.sin(u*1.1-w3))+Math.sin((u+v)*.8+w3));
    let l=1-s*1.5;if(l<0)l=0;l=l*l;d[k]=200;d[k+1]=255;d[k+2]=235;d[k+3]=l*150;k+=4}}
  cc.putImageData(img,0,0);
}
/* ---------- decor: lily pads & hydrangea ---------- */
const pal=['#8b7bd8','#a28be0','#7c93e6','#6fa0ea','#b79fe8','#9a74c9'];
function shadowOn(c){c.shadowColor='rgba(0,35,45,.38)';c.shadowBlur=12*dpr;c.shadowOffsetX=10*dpr;c.shadowOffsetY=14*dpr}
function shadowOff(c){c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0}
function pad(c,x,y,r,rot,flower){
  shadowOn(c);c.beginPath();c.moveTo(x,y);c.arc(x,y,r,rot+.22,rot+TAU-.22);c.closePath();
  const g=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#63ad61');g.addColorStop(1,'#2d6e49');c.fillStyle=g;c.fill();shadowOff(c);
  c.strokeStyle='rgba(20,80,45,.45)';c.lineWidth=1;c.stroke();
  for(let i=0;i<9;i++){const a=rot+.5+i*(TAU-1)/8;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*r*.95,y+Math.sin(a)*r*.95);c.stroke()}
  if(flower){for(let i=0;i<10;i++){c.save();c.translate(x,y);c.rotate(i*TAU/10);c.fillStyle=i%2?'#f6c4d6':'#fbd9e5';c.beginPath();c.ellipse(r*.28,0,r*.3,r*.1,0,0,TAU);c.fill();c.restore()}
    c.fillStyle='#f3c75a';c.beginPath();c.arc(x,y,r*.1,0,TAU);c.fill()}
}
function leaf(c,x,y,a,len){
  c.save();c.translate(x,y);c.rotate(a);shadowOn(c);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-len*.38,len,0);c.quadraticCurveTo(len*.5,len*.38,0,0);
  c.fillStyle=sr()<.5?'#3f8050':'#356f47';c.fill();shadowOff(c);c.strokeStyle='rgba(180,230,160,.45)';c.lineWidth=1;c.beginPath();c.moveTo(0,0);c.lineTo(len*.95,0);c.stroke();c.restore();
}
function head(c,x,y,r){
  shadowOn(c);c.fillStyle='#7b6bc0';c.beginPath();c.arc(x,y,r*.8,0,TAU);c.fill();shadowOff(c);
  const n=Math.round(r*r/50);
  for(let i=0;i<n;i++){const a=sr()*TAU,d=Math.sqrt(sr())*r,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.92,fr=r*.2;
    c.fillStyle=pal[(sr()*pal.length)|0];c.strokeStyle='rgba(60,40,110,.28)';c.lineWidth=.7;
    for(let k=0;k<4;k++){const aa=k*Math.PI/2+sr()*.4;c.beginPath();c.arc(px+Math.cos(aa)*fr*.5,py+Math.sin(aa)*fr*.5,fr*.55,0,TAU);c.fill();c.stroke()}
    c.fillStyle='rgba(255,250,235,.6)';c.beginPath();c.arc(px,py,fr*.16,0,TAU);c.fill()}
}
function branch(c,x,y,ang,len){
  c.save();c.translate(x,y);c.rotate(ang);
  const P=t=>({x:2*t*(1-t)*len*.5+t*t*len,y:2*t*(1-t)*len*.12});
  shadowOn(c);c.strokeStyle='#3d6b3f';c.lineWidth=5*S;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,len*.12,len,0);c.stroke();shadowOff(c);
  for(let i=1;i<6;i++){const p=P(i/6.4);leaf(c,p.x,p.y,(i%2?1:-1)*(.9+sr()*.4),(75+sr()*30)*S)}
  const m=P(.55);head(c,m.x,m.y-26*S,48*S);const e=P(1);head(c,e.x,e.y,64*S);c.restore();
}
function buildDecor(){
  for(const cv of[padsC,brC]){cv.width=W*dpr;cv.height=H*dpr}
  let c=padsC.getContext('2d');c.scale(dpr,dpr);seed=21;
  pad(c,W*.1,H*.86,62*S,.5,true);pad(c,W*.1+70*S,H*.86+34*S,44*S,2.2,false);pad(c,W*.1-30*S,H*.86+82*S,36*S,4,false);
  pad(c,W*.9,H*.13,54*S,3.5,false);pad(c,W*.9-62*S,H*.13-22*S,38*S,1.2,true);
  c=brC.getContext('2d');c.scale(dpr,dpr);seed=33;const L=Math.min(Math.max(W,H)*.26,380*S*1.6);
  branch(c,-20,-10,.72,L);branch(c,W+20,H+10,Math.PI+.55,L);
}
/* ---------- creatures ---------- */
const near=(x,y,m)=>{let r=null,bd=m*m;for(const c of crumbs){const d=(c.x-x)**2+(c.y-y)**2;if(d<bd){bd=d;r=c}}return r};
const ripple=(x,y,max,a,delay)=>{if(ripples.length<140)ripples.push({x,y,r:2,max,a,d:delay||0})};
const prof=[.45,.7,.86,.93,.9,.8,.68,.55,.42,.3,.22,.15];
class Koi{
  constructor(){this.k=.85+R()*.45;this.a=R()*TAU;this.v=30;this.base=.8+R()*.5;this.ph=R()*9;this.tx=R()*W;this.ty=R()*H;this.wt=0;
    const x=R()*W,y=R()*H;this.p=[];for(let i=0;i<12;i++)this.p.push({x:x-Math.cos(this.a)*i*9,y:y-Math.sin(this.a)*i*9});
    this.patch=[];const np=this.k>1.1&&R()<.5?5:3+(R()*2|0);for(let j=0;j<np;j++)this.patch.push({i:.6+R()*8,o:(R()-.5)*.6,r:.5+R()*.4,c:R()<.8?'#ee6a2c':'#d4361d'});this.q=this.p.map(p=>({x:p.x,y:p.y}))}
  update(dt){
    const s=this.k*S*10,h=this.p[0],c=near(h.x,h.y,430*S);let tx=this.tx,ty=this.ty,tv;
    if(c){tx=c.x;ty=c.y;const d=Math.hypot(tx-h.x,ty-h.y);tv=(d>70*S?170:75)*S;if(d<12*S){c.dead=true;ripple(c.x,c.y,26*S,.4)}}
    else{this.wt-=dt;if(this.wt<=0||Math.hypot(tx-h.x,ty-h.y)<50){this.tx=40+R()*(W-80);this.ty=40+R()*(H-80);this.wt=4+R()*5}tv=this.base*48*S}
    const da=wrap(Math.atan2(ty-h.y,tx-h.x)-this.a);this.a+=Math.max(-1,Math.min(1,da))*dt*(c?3.4:1.5);
    this.v+=(tv-this.v)*Math.min(1,dt*2);h.x+=Math.cos(this.a)*this.v*dt;h.y+=Math.sin(this.a)*this.v*dt;
    const L=s*.9;for(let i=1;i<12;i++){const a=this.p[i-1],p=this.p[i],dx=a.x-p.x,dy=a.y-p.y,d=Math.hypot(dx,dy)||1;p.x=a.x-dx/d*L;p.y=a.y-dy/d*L}
    this.ph+=dt*(3.2+this.v*.045);
  }
  draw(c){
    const s=this.k*S*10,q=this.q,amp=.55+Math.min(this.v/80,1.2);
    for(let i=0;i<12;i++){const a=i?Math.atan2(this.p[i-1].y-this.p[i].y,this.p[i-1].x-this.p[i].x):this.a,w=Math.sin(this.ph-i*.6)*s*i*.05*amp;q[i].x=this.p[i].x+Math.cos(a+1.5708)*w;q[i].y=this.p[i].y+Math.sin(a+1.5708)*w}
    const at=(f)=>{const i=Math.min(10,f|0),t=f-i;return{x:q[i].x+(q[i+1].x-q[i].x)*t,y:q[i].y+(q[i+1].y-q[i].y)*t,r:(prof[i]+(prof[i+1]-prof[i])*t)*s*1.15}};
    c.fillStyle='rgba(0,35,48,.17)';c.beginPath();for(let f=0;f<=10.5;f+=.35){const o=at(f);c.moveTo(o.x+10*S+o.r,o.y+16*S);c.arc(o.x+10*S,o.y+16*S,o.r,0,TAU)}c.fill();
    const t=q[11],ta=Math.atan2(q[11].y-q[9].y,q[11].x-q[9].x),sw=Math.sin(this.ph-7)*.55*amp;
    c.save();c.translate(t.x,t.y);c.rotate(ta+sw);
    for(const [col,sc] of [['rgba(255,238,220,.55)',1],['rgba(255,150,90,.25)',.9]]){c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(1.6*s*sc,-1.3*s,3.8*s*sc,-1.7*s);c.quadraticCurveTo(2.9*s*sc,-.4*s,3*s*sc,0);c.quadraticCurveTo(2.9*s*sc,.4*s,3.8*s*sc,1.7*s);c.quadraticCurveTo(1.6*s*sc,1.3*s,0,0);c.fill()}c.restore();
    for(const sd of[-1,1]){const o=at(2.2);c.save();c.translate(o.x,o.y);c.rotate(this.a+sd*(1.05+Math.sin(this.ph+sd)*.25));c.fillStyle='rgba(255,238,220,.5)';c.beginPath();c.ellipse(s*.9,0,s*1.1,s*.4,0,0,TAU);c.fill();c.restore()}
    c.fillStyle='#f7f2e6';c.beginPath();for(let f=0;f<=10.5;f+=.3){const o=at(f);c.moveTo(o.x+o.r,o.y);c.arc(o.x,o.y,o.r,0,TAU)}c.fill();
    for(const p of this.patch){const o=at(p.i),a=Math.atan2(q[0].y-q[1].y,q[0].x-q[1].x);c.fillStyle=p.c;c.beginPath();c.arc(o.x+Math.cos(a+1.57)*p.o*o.r,o.y+Math.sin(a+1.57)*p.o*o.r,o.r*p.r,0,TAU);c.fill()}
    c.fillStyle='#1c2a30';for(const sd of[-1,1]){c.beginPath();c.arc(q[0].x+Math.cos(this.a)*s*.15+Math.cos(this.a+1.57)*sd*s*.42,q[0].y+Math.sin(this.a)*s*.15+Math.sin(this.a+1.57)*sd*s*.42,s*.13,0,TAU);c.fill()}
  }
}
class Duck{
  constructor(x,y,lead,side){this.x=x;this.y=y;this.a=R()*TAU;this.v=0;this.lead=lead;this.side=side;this.tx=R()*W;this.ty=R()*H;this.wt=0;this.bob=R()*9;this.wk=0}
  update(dt){
    const c=near(this.x,this.y,650*S);let tx,ty,tv;const hx=this.x+Math.cos(this.a)*24*S,hy=this.y+Math.sin(this.a)*24*S;let ta=null;
    if(c){tx=c.x;ty=c.y;const d=Math.hypot(tx-hx,ty-hy);tv=Math.min(100,25+d*.9)*S;if(d<14*S){c.dead=true;ripple(c.x,c.y,34*S,.45)}}
    else if(this.lead){const l=this.lead;tx=l.x-Math.cos(l.a)*56*S+Math.cos(l.a+1.57)*44*S*this.side;ty=l.y-Math.sin(l.a)*56*S+Math.sin(l.a+1.57)*44*S*this.side;const d=Math.hypot(tx-this.x,ty-this.y);tv=Math.min(70*S,d*1.3);if(d<26*S)ta=l.a}
    else{this.wt-=dt;if(this.wt<=0||Math.hypot(this.tx-this.x,this.ty-this.y)<60){this.tx=80+R()*(W-160);this.ty=80+R()*(H-160);this.wt=6+R()*6}tx=this.tx;ty=this.ty;tv=30*S}
    const da=wrap((ta!==null?ta:Math.atan2(ty-this.y,tx-this.x))-this.a);this.a+=Math.max(-1,Math.min(1,da))*dt*(c?2.6:1.3);
    this.v+=(tv-this.v)*Math.min(1,dt*1.8);this.x+=Math.cos(this.a)*this.v*dt;this.y+=Math.sin(this.a)*this.v*dt;this.bob+=dt*2.5;
    this.wk-=dt;if(this.v>12&&this.wk<=0){ripple(this.x-Math.cos(this.a)*18*S,this.y-Math.sin(this.a)*18*S,42*S,.24);this.wk=.55}
  }
  draw(c){
    c.save();c.translate(this.x+10*S,this.y+15*S);c.rotate(this.a);c.scale(S,S);c.fillStyle='rgba(0,40,52,.2)';c.beginPath();c.ellipse(0,0,26,16,0,0,TAU);c.fill();c.restore();
    c.save();c.translate(this.x,this.y);c.rotate(this.a);c.scale(S,S);
    c.fillStyle='#fffdf6';c.strokeStyle='rgba(60,70,60,.18)';c.lineWidth=1;
    c.beginPath();c.moveTo(-18,-8);c.lineTo(-32,0);c.lineTo(-18,8);c.fill();
    c.beginPath();c.ellipse(0,0,24,15,0,0,TAU);c.fill();c.stroke();
    c.fillStyle='#ece9dc';for(const sd of[-1,1]){c.beginPath();c.ellipse(-5,sd*8.5,14,6,sd*-.12,0,TAU);c.fill();c.stroke()}
    const hb=Math.sin(this.bob)*1.2;c.fillStyle='#fffdf6';c.beginPath();c.arc(17,hb,8.5,0,TAU);c.fill();c.stroke();
    c.fillStyle='#f2a233';c.beginPath();c.moveTo(24,hb-4);c.quadraticCurveTo(33,hb-3,34,hb);c.quadraticCurveTo(33,hb+3,24,hb+4);c.closePath();c.fill();
    c.fillStyle='#22303a';c.beginPath();c.arc(19,hb-5,1.4,0,TAU);c.arc(19,hb+5,1.4,0,TAU);c.fill();c.restore();
  }
}
/* ---------- setup / interaction ---------- */
function resize(){
  dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;S=Math.max(.7,Math.min(1.35,Math.min(W,H)/800));
  for(const c of[bg,fg]){c.width=W*dpr;c.height=H*dpr}
  CW=Math.ceil(W/10);CH=Math.ceil(H/10);cs.width=CW;cs.height=CH;img=cc.createImageData(CW,CH);
  buildBase();buildDecor();
  if(!koi.length){for(let i=0;i<(W<600?5:8);i++)koi.push(new Koi());const d1=new Duck(W*.3,H*.25,null,0);ducks=[d1,new Duck(W*.3-50,H*.25+40,d1,1)]}
}
let lx=0,ly=0,lt=0;
addEventListener('pointermove',e=>{const n=performance.now();if(n-lt>80&&Math.hypot(e.clientX-lx,e.clientY-ly)>16){ripple(e.clientX,e.clientY,70+R()*30,.32);lx=e.clientX;ly=e.clientY;lt=n}});
addEventListener('pointerdown',e=>{
  ripple(e.clientX,e.clientY,150*S,.55);ripple(e.clientX,e.clientY,110*S,.4,.12);ripple(e.clientX,e.clientY,75*S,.3,.26);
  if(e.target.closest('nav,.panel'))return;
  document.getElementById('hint').classList.add('off');
  for(let i=0;i<7;i++){const a=R()*TAU,d=R()*28*S;crumbs.push({x:e.clientX+Math.cos(a)*d,y:e.clientY+Math.sin(a)*d,t:0,ph:R()*9,life:30})}
});
const info={about:['About','Saya merupakan lulusan S1 Sistem Informasi dari Universitas Royal dengan IPK 3,56. Memiliki keahlian di bidang Web Development dan UI Design, serta ketertarikan dalam pengembangan game, baik dari sisi teknis menggunakan game engine maupun perancangan konsep permainan.'],contact:['Contact','<a href="https://wa.me/6283143783244?text=Halo,%20saya%20tertarik%20dengan%20portofolio%20Anda." target="_blank">
    Contact Me
</a>']};
function showHash(){const k=location.hash.slice(1),p=document.getElementById('panel');if(info[k]){p.querySelector('h2').textContent=info[k][0];p.querySelector('p').innerHTML=info[k][1];p.classList.add('on')}else p.classList.remove('on')}
addEventListener('hashchange',showHash);showHash();addEventListener('resize',resize);resize();

let last=performance.now(),T=0;
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
  b.setTransform(dpr,0,0,dpr,0,0);f.setTransform(dpr,0,0,dpr,0,0);
  b.drawImage(base,0,0,W,H);caustics(T);b.imageSmoothingEnabled=true;b.drawImage(cs,0,0,W,H);
  for(const k of koi){k.update(dt);k.draw(b)}
  f.clearRect(0,0,W,H);f.drawImage(padsC,0,0,W,H);
  for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];if(r.d>0){r.d-=dt;continue}r.r+=dt*(60+r.max*.5);const p=r.r/r.max;if(p>=1){ripples.splice(i,1);continue}
    const al=r.a*Math.pow(1-p,1.4);f.lineWidth=1.6;f.strokeStyle='rgba(238,255,250,'+al+')';f.beginPath();f.arc(r.x,r.y,r.r,0,TAU);f.stroke();
    f.lineWidth=6;f.strokeStyle='rgba(150,240,225,'+al*.16+')';f.beginPath();f.arc(r.x,r.y,r.r,0,TAU);f.stroke();
    f.lineWidth=1;f.strokeStyle='rgba(238,255,250,'+al*.5+')';f.beginPath();f.arc(r.x,r.y,r.r*.8,0,TAU);f.stroke()}
  for(let i=crumbs.length-1;i>=0;i--){const c=crumbs[i];c.t+=dt;if(c.dead||c.t>c.life){crumbs.splice(i,1);continue}
    const a=Math.min(1,(c.life-c.t)/3),bob=Math.sin(T*2+c.ph)*.6;f.fillStyle='rgba(0,40,50,'+.2*a+')';f.beginPath();f.arc(c.x+2,c.y+3,2.8*S,0,TAU);f.fill();
    f.fillStyle='rgba(228,190,125,'+a+')';f.beginPath();f.arc(c.x,c.y+bob,2.8*S,0,TAU);f.fill();f.fillStyle='rgba(255,240,200,'+a*.8+')';f.beginPath();f.arc(c.x-.8,c.y+bob-.8,1*S,0,TAU);f.fill()}
  for(const d of ducks){d.update(dt);d.draw(f)}
  f.drawImage(brC,0,0,W,H);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
