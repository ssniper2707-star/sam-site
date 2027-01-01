/* "O chefe é seu": os quatro planetas em órbita da estrela. A imagem de fundo e a conta da câmera saem de be-creative-lobby/estudio/estrela.mjs */
(()=>{const box=document.querySelector('.bec-chefe picture');if(!box)return;const cv=document.createElement('canvas'),x=cv.getContext('2d');cv.className='bec-orb';cv.setAttribute('aria-hidden','true');box.after(cv);
const J={pc:{o:[12.4853,5.9712,54.284],u:[1.6081,-.1917,.3405],v:[-.1468,2.1502,.6744],k:2.9042,r:19.4,R:3},cel:{o:[0,20.6726,76.5653],u:[4.0879,-.2887,.2124],v:[-.2021,1.8555,.7059],k:2.3559,r:15,R:2.9}};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,K=['mac','hue','mr','dit'],im={},of=document.createElement('canvas'),y=of.getContext('2d');let on=false,W=0,H=0,t0=0,a=.35,ok=0;
const mede=()=>{const d=Math.min(devicePixelRatio||1,innerWidth<701?1.6:1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);desenha()};
const pt=(c,g)=>{const q=[0,1,2].map(i=>c.o[i]+c.r*(Math.cos(g)*c.u[i]+Math.sin(g)*c.v[i]));return[(q[0]/q[2]*.5+.5)*W,(.5-q[1]/q[2]*.5)*H,c.R*c.k/q[2]*H/2,q[2]]};
function desenha(){if(!W||ok<4)return;const c=innerWidth<701?J.cel:J.pc,e=[(c.o[0]/c.o[2]*.5+.5)*W,(.5-c.o[1]/c.o[2]*.5)*H],L=K.map((k,i)=>[k,i,...pt(c,a+i*Math.PI/2)]).sort((p,q)=>q[5]-p[5]);x.clearRect(0,0,W,H);
 for(const [k,i,px,py0,r,w] of L){const py=py0+Math.sin(t0/1400+i*2)*r*.05,I=im[k],s=r/(.485*I.width),n=Math.ceil(I.width*s*2),m=Math.ceil(I.height*s*2);if(n<4)continue;of.width=n;of.height=m;y.drawImage(I,0,0,n,m);
  // luz da estrela: clareia o lado dela e escurece o outro
  const dx=e[0]-px,dy=e[1]-py,D=Math.hypot(dx,dy)||1,cx=n/2,cy=m-n*.5,q=n*.55,f=Math.min(1,Math.max(0,(c.o[2]-w)/(c.r*.7)*.5+.5)),g=y.createLinearGradient(cx+dx/D*q,cy+dy/D*q,cx-dx/D*q,cy-dy/D*q);y.globalCompositeOperation='source-atop';g.addColorStop(0,`rgba(0,0,0,${.14*f})`);g.addColorStop(.5,`rgba(4,2,6,${.10+.18*f})`);g.addColorStop(1,'rgba(2,1,4,.74)');y.fillStyle=g;y.fillRect(0,0,n,m);
  const h=y.createRadialGradient(cx+dx/D*q*1.25,cy+dy/D*q*1.25,0,cx+dx/D*q*1.25,cy+dy/D*q*1.25,q*.95);y.globalCompositeOperation='source-atop';h.addColorStop(0,'rgba(255,214,150,.42)');h.addColorStop(1,'rgba(255,190,110,0)');y.fillStyle=h;y.fillRect(0,0,n,m);y.globalCompositeOperation='source-over';
  x.drawImage(of,px-n/4,py-(m-n*.5)/2,n/2,m/2)}}
const passo=t=>{if(!on)return;const d=Math.min(50,t-t0);t0=t;a-=d/1000*.11;desenha();requestAnimationFrame(passo)};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();K.forEach(k=>{const i=new Image();i.onload=()=>{im[k]=i;ok++;desenha()};i.src=`img/be-creative/planeta_${k}_cel.webp`})},{rootMargin:'900px 0px'}).observe(cv);
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on&&!calmo){on=true;t0=performance.now();requestAnimationFrame(passo)}else if(!v)on=false}).observe(cv);new ResizeObserver(mede).observe(cv)})();
