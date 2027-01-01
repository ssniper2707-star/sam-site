/* Be Creative no site: a mesa preta, o toca-discos e a página que abre de dentro do disco.
   Quadros fotorrealistas em img/be-creative/toca/ (gerados em be-creative-lobby/estudio). Sem WebGL, ou com movimento reduzido, fica a versão leve da seção. */
(()=>{const sec=document.getElementById('be-creative');if(!sec||matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData)return;
const cv=document.createElement('canvas'),g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return;
const T={pt:['Gire o disco.','Arraste em círculos e faça o scratch.','Mais um pouco. A música está vindo.','Tocar sem girar','Seguir no site','Disco: gire com o dedo, o mouse ou as setas'],en:['Spin the record.','Drag in circles and scratch it.','A little more. The music is coming.','Play without spinning','Continue on the site','Record: spin it with your finger, mouse or arrow keys'],es:['Gira el disco.','Arrastra en círculos y haz scratch.','Un poco más. Ya viene la música.','Reproducir sin girar','Seguir en el sitio','Disco: gíralo con el dedo, el ratón o las flechas']};
const lg=()=>window.__lang||'pt',x=document.createElement('div');x.id='toca';x.dataset.noi18n=1;x.innerHTML='<div class="tc-p"><iframe title="Be Creative" tabindex="-1" allow="autoplay" inert></iframe><div class="tc-d" role="slider" tabindex="-1" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div><div class="tc-t"><h2></h2><p role="status"></p><button type="button" class="tc-a"></button><button type="button" class="tc-s"></button></div></div>';
const $=q=>x.querySelector(q),pal=$('.tc-p'),fr=$('iframe'),di=$('.tc-d'),tx=$('.tc-t');pal.insertBefore(cv,di);sec.prepend(x);sec.classList.add('vivo');
const NA=60,NF=44,SW=2.5,HO=.9,VOL=2*Math.PI*2;                     // quadros, telas da subida da câmera, telas de espera, voltas
const ss=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)};
let H=1,W=1,ret=false,aberto=false,so=0,L=0,giro=0,vel=0,soma=0,prog=0,ang=null,ult=0,t0=0,tA=0,q=0,perto=false,na=false,bec=null,ctx=null,com=true,feito=false,ultimo=0;
// ── desenho
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform sampler2D A,B,Lu,Ro;uniform float f,giro,vel,prog,topo,q,luz,t,rola,sai;uniform vec2 R,I,bo;uniform vec3 D;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float k=max(R.x/I.x,R.y/I.y);vec2 u=((px-R*.5)/k+I*.5)/I;vec3 c=mix(texture(A,u).rgb,texture(B,u).rgb,f);c=pow(c,vec3(2.2));
 vec2 p=(px-R*.5)/k+I*.5-D.xy;p/=D.z;float r=length(p),a=atan(p.y,p.x);
 if(topo>.001&&r<1.02){vec3 b=c;
  if(r<.3667){float s=sin(giro),co=cos(giro);vec2 z=mat2(co,-s,s,co)*p/.3667;vec3 ro=pow(textureLod(Ro,z*.5+.5,max(0.,log2(1024.*.5/(D.z*k*.3667)))).rgb,vec3(2.2)),l=pow(texture(Lu,u).rgb,vec3(2.2));vec3 m=ro*l*1.42;float pino=smoothstep(.050,.058,length(p-vec2(.004,-.004)))*smoothstep(.02,.16,l.g+.06);b=mix(c,m,smoothstep(.3667,.3625,r)*mix(.0,1.,pino));}
  else if(r<.985){float an=a-giro,w=vn(vec2(cos(an)*5.+r*3.,sin(an)*5.))*.6+vn(vec2(cos(an)*19.,sin(an)*19.+r*9.))*.4;b*=1.+(w-.5)*.42;b+=vec3(1.,.86,.66)*.0016*w;vec2 z=vec2(cos(an),sin(an))*r*150.;float pe=step(.9965,h(floor(z)))*smoothstep(.34,.1,length(fract(z)-.5));b+=pe*(.03+c*1.4);b*=1.+vel*.35;}
  c=mix(c,b,topo);}
 // anel de progresso: um fio de luz na borda do prato
 if(prog>0.&&q<.5){float an=fract(a/6.28318+.25),d=abs(r-1.045);float on=smoothstep(prog+.004,prog-.004,an);c+=vec3(1.,.66,.26)*(exp(-d*d*26000.)*1.5+exp(-d*26.)*.10)*on*(1.-q*2.);}
 // ar: poeira acesa pelo sol
 float asp=R.x/R.y;vec2 w=vec2(px.x/R.y,px.y/R.y);for(int i=0;i<22;i++){float n=float(i);vec2 s=vec2(h(vec2(n,1.3)),h(vec2(n,7.1))),v=vec2(h(vec2(n,3.7))-.35,-.25-h(vec2(n,5.9)));vec2 z=fract(s+v*t*.011+vec2(0,-rola*(.05+.12*s.x)));z.x*=asp;float e=.0016+.0075*pow(h(vec2(n,9.2)),3.),d=length(w-z);float lz=smoothstep(.95,.1,z.x/asp+z.y*.55);c+=vec3(1.,.74,.46)*smoothstep(e,e*.35,d)*(.000045/(e*e*9.)*.9+.012)*lz*(.5+.5*sin(t*.7+n*2.));}
 // a luz da janela atravessa a mesa na chegada; na saída, a sombra faz o caminho de volta
 if(luz<.999){float dg=px.x/R.x*.52+px.y/R.y*.38+(vn(px/R.y*3.1)-.5)*.16;dg=mix(dg,.92-dg,sai);float gl=smoothstep(0.,.34,luz*1.36-dg);c*=gl*(1.+vec3(1.5,.75,.2)*gl*(1.-gl)*2.4);}
 // nunca mostra a borda do quadro enquanto ele entra ou sai da tela
 if(bo.x>0.)c*=smoothstep(0.,bo.x,px.y/R.y);if(bo.y>0.)c*=smoothstep(0.,bo.y,1.-px.y/R.y);
 // o disco vira estrela: os sulcos acendem do centro para fora e a mesa se dissolve
 float bell=smoothstep(0.,.22,q)*(1.-smoothstep(.42,.95,q)),fr=q*2.9,li=smoothstep(fr,fr-.7,r);float gr=.55+.45*sin(r*D.z*k*1.1),be=.6+.4*vn(vec2(r*26.+cos(a)*2.,sin(a)*3.+t));
 vec3 E=(vec3(1.,.56,.22)*gr*be*.75*smoothstep(1.02,.99,r)+vec3(1.,.80,.50)*exp(-r*r*6.)*1.9+vec3(1.,.55,.25)*.20*exp(-r*1.5))*li*bell;
 float al=1.-smoothstep(0.,1.,(q*3.1-.95-min(r,1.9)*.62)/.75);al=mix(al,0.,smoothstep(.9,1.,q));
 float fora=smoothstep(.97,1.06,r);c*=1.+fora*vec3(3.4,2.3,1.25)*smoothstep(.12,.34,q)*exp(-(r-1.)*1.5);c*=mix(1.,1.-smoothstep(.36,.72,q),fora);c=c*(1.+li*bell*1.2)+E;c=pow(c/(1.+max(c-.75,0.)*.55),vec3(1./2.2));c+=(h(px+fract(t)*91.)-.5)*.016*(1.-q);float eg=clamp(al+max(E.x,0.)*.5*(1.-al),0.,1.);o=vec4(max(c,0.)*eg,eg);}`));
g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){x.remove();sec.classList.remove('vivo');return}g.useProgram(P);const U={};for(const n of 'A B Lu Ro f giro vel prog topo q luz t rola sai bo R I D'.split(' '))U[n]=g.getUniformLocation(P,n);
const tex=i=>{const o=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,o);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));for(const [a,b] of [[g.TEXTURE_MIN_FILTER,i===3?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return o};[0,1,2,3].forEach(tex);['A','B','Lu','Ro'].forEach((n,i)=>g.uniform1i(U[n],i));
const sobe=(i,b)=>{g.activeTexture(g.TEXTURE0+i);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,b);if(i===3)g.generateMipmap(g.TEXTURE_2D)};
// ── quadros: baixa do grosso para o fino e abre só os vizinhos
const blo={},bit=new Map(),ped=new Set();let pasta='';const nome=(k,i)=>k+'_'+String(i).padStart(2,'0');
const lento=/2g|3g/.test(navigator.connection?.effectiveType||'');const baixa=async()=>{const p=pasta,ok=()=>p===pasta;const um=async n=>{if(blo[n]||!ok())return;try{const r=await fetch(`img/be-creative/toca/${p}/${n}.avif`);if(r.ok&&ok())blo[n]=await r.blob()}catch(e){}};
 const fila=[];const L2=(k,N)=>{for(const s of lento?[8,4,2]:[8,4,2,1])for(let i=0;i<N;i+=s)if(!fila.includes(nome(k,i)))fila.push(nome(k,i));fila.push(nome(k,N-1))};await um('abre_00');fila.push(nome('abre',NA-1),'branco_00');L2('abre',NA);if(feito)L2('fecha',NF);
 const puxa=async()=>{while(fila.length&&ok())await um(fila.shift())};await Promise.all([puxa(),puxa(),puxa(),puxa()])};
const abreB=n=>{if(bit.has(n)||ped.has(n)||!blo[n])return;ped.add(n);const p=pasta;createImageBitmap(blo[n]).then(b=>{ped.delete(n);if(p!==pasta)return b.close();bit.set(n,b);if(bit.size>12){for(const [k,v] of bit){if(k!==n&&!usa.has(k)){v.close();bit.delete(k);break}}}}).catch(()=>{ped.delete(n);if(n==='abre_00'&&!bit.size){x.remove();sec.classList.remove('vivo');na=false}})};
let usa=new Set(),ia='',ib='',luB=false,roB=false;
const perfil=()=>{const p=ret?'cel':'pc';if(p!==pasta){pasta=p;for(const k in blo)delete blo[k];for(const b of bit.values())b.close();bit.clear();ia=ib='';luB=false;baixa()}};
const acha=(k,i,N,d)=>{for(let j=0;j<N;j++){for(const c of d<0?[i-j,i+j]:[i+j,i-j])if(c>=0&&c<N&&bit.has(nome(k,c)))return c}return -1};
const quadro=(k,v,N)=>{const i=Math.floor(v),j=Math.min(N-1,i+1);usa=new Set([nome(k,i),nome(k,j),ia,ib]);for(const d of [0,1,-1,2,3,-2]){const c=i+d;if(c>=0&&c<N){const n=nome(k,c);if(blo[n])abreB(n)}}
 const a=acha(k,i,N,-1),b=acha(k,j,N,1);if(a<0)return 0;for(let z=i;z>=0;z--)if(blo[nome(k,z)]){abreB(nome(k,z));break}const na=nome(k,a),nb=nome(k,b<0?a:b);if(na!==ia){sobe(0,bit.get(na));ia=na}if(nb!==ib){sobe(1,bit.get(nb));ib=nb}return b>a?Math.min(1,Math.max(0,(v-a)/(b-a))):0};
// ── medidas
const im=()=>ret?[720,1280]:[1600,900],disco=()=>{const [w,h]=im();return[w*.5,h*(ret?.52:.53),Math.min(h*.40,w*.445)]};
const mede=()=>{W=pal.clientWidth;H=pal.clientHeight;ret=W/H<.8;const d=Math.min(devicePixelRatio||1,ret||W<800?1.5:1.25);cv.width=W*d;cv.height=H*d;if(perto)perfil();const [w,h]=im(),k=Math.max(W/w,H/h),D=disco(),r=D[2]*k;di.style.cssText=`left:${W/2+(D[0]-w/2)*k-r}px;top:${H/2+(D[1]-h/2)*k-r}px;width:${2*r}px;height:${2*r}px`;geo=[r/H,(H/2+(D[1]-h/2)*k)/H];alt()};let geo=[.4,.53];
const alt=()=>{if(aberto){const n=bec.altura();if(n>0)L=n}x.style.height=(aberto?so+L+H*4.1:H*(1+SW+HO))+'px'};
const txt=()=>{const t=T[lg()]||T.pt;tx.children[0].textContent=t[0];tx.children[1].textContent=prog>.5?t[2]:t[1];tx.children[2].textContent=t[3];tx.children[3].textContent=t[4];di.setAttribute('aria-label',t[5])};txt();
let lA=lg();new MutationObserver(()=>{if(lg()!==lA){lA=lg();txt();bec&&bec.idioma(lA)}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
// ── a página do disco entra antes, escondida
const chama=()=>{if(fr.src)return;fr.onload=()=>{const B=fr.contentWindow.BEC;B&&B.pronta.then(v=>{if(v)bec=B})};fr.src='be-creative/?embutido&lang='+lg()};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){perto=true;perfil();o.disconnect()}},{rootMargin:'1800px 0px'}).observe(x);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){chama();o.disconnect()}},{rootMargin:'300px 0px'}).observe(x);
new IntersectionObserver(e=>{na=e[0].isIntersecting;if(na)requestAnimationFrame(passo);else{document.body.classList.remove('bec-no-toca');bec&&(bec.para(true),bec.scratch(0),aberto&&bec.freio(0))}}).observe(x);
// ── mão no disco
const som=()=>{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(C){ctx=new C();ligou=null}}ctx&&ctx.state!=='running'&&ctx.resume();if(ctx&&bec&&!ligou)ligou=bec.liga(ctx)};let ligou=null;
const gira=(d,dt)=>{if(feito)return;vel=vel*.55+d/Math.max(dt,.008)*.45;giro+=d;soma+=Math.abs(d);prog=Math.min(1,soma/VOL);bec?.scratch(vel);bec?.subida(prog);di.setAttribute('aria-valuenow',Math.round(prog*100));if(prog>.5&&prog<1)txt();if(prog>=1)toca()};
const an=e=>{const r=di.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};
di.onpointerdown=e=>{if(feito)return;di.setPointerCapture(e.pointerId);ang=an(e);ult=e.timeStamp;som();e.preventDefault()};di.onpointermove=e=>{if(ang===null)return;const a=an(e);let d=a-ang;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;ang=a;gira(d,(e.timeStamp-ult)/1000);ult=e.timeStamp};di.onpointerup=di.onpointercancel=()=>{ang=null;ctx&&ctx.resume()};
for(const k of ['touchstart','touchmove'])di.addEventListener(k,e=>{if(!feito&&e.cancelable)e.preventDefault()},{passive:false});
di.onkeydown=e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!k)return;e.preventDefault();som();gira(k*.55,.05);ult=performance.now()};
tx.children[2].onclick=()=>{som();soma=VOL;prog=1;toca()};tx.children[3].onclick=()=>{const a=sec.querySelector('.bec-cena');scrollTo({top:a.getBoundingClientRect().top+scrollY-20,behavior:'smooth'})};
addEventListener('pointerup',()=>ctx&&ctx.state==='suspended'&&ctx.resume(),{passive:true});
// ── a música entra e a página nasce do disco
const S=()=>-x.getBoundingClientRect().top;
async function toca(){if(feito)return;feito=true;baixa();ang=null;tx.classList.remove('v');for(let i=0;i<100&&!bec;i++)await new Promise(r=>setTimeout(r,100));if(!bec){location.href='be-creative/';return}
 som();await ligou;bec.scratch(0);bec.toca(.52);await new Promise(r=>setTimeout(r,520));
 so=Math.max(H*SW,Math.min(S(),H*(SW+HO)));aberto=true;tA=performance.now();bec.para(false);bec.abre(!!ctx,geo[0],geo[1]);alt();sec.classList.add('aberto');fr.inert=false;fr.removeAttribute('tabindex');setTimeout(alt,600)}
function passo(t){if(!na)return;requestAnimationFrame(passo);const dt=Math.min(.05,(t-t0)/1000);t0=t;const s=S();if(perto&&!ia&&blo.abre_00)abreB('abre_00');
 if(ang===null||performance.now()-ult>80){if(!feito){vel*=Math.pow(.02,dt);giro+=vel*dt;bec&&bec.scratch(Math.abs(vel)<.15?0:vel)}}if(feito){vel+=(3.49-vel)*Math.min(1,dt*2.5);giro+=vel*dt}
 let k='abre',v=0,luz=ss(-.55*H,.12*H,s),topo=0,qq=0,cima=0;const fim=aberto?(s-so-L)/H:-1,pa=ss(0,1,(s-.1*H)/(SW*H-.1*H));
 if(!aberto||s<so-.02*H||fim<=0){const a=Math.min(1,Math.max(0,(s-.12*H)/((SW-.12)*H)));v=a*(NA-1);topo=a>=1?1:0}
 if(aberto){const o=(s-so)/H,ta=(t-tA)/1000,qa=Math.min(1,ta/2.9),ca=1-ss(1.1,5,ta);if(o<0)qq=Math.min(qa,ss(0,1,1+o/.55));else qq=qa;cima=Math.max(ca,o<0?ss(0,.55,-o):0);
  if(fim>0){cima=Math.max(cima,ss(0,.95,fim));qq=Math.min(qq,1-ss(.75,1.45,fim));if(fim>.7){k='fecha';const a=Math.min(1,Math.max(0,(fim-1.45)/1.45));v=a*(NF-1);topo=a<=0?1:0}luz=1-ss(2.95,3.35,fim)}
  bec.topo(cima,geo[0],geo[1]);bec.rola(Math.min(L,Math.max(0,s-so)));bec.engole(o<0?ss(0,.34,-o):0,fim>0?ss(0,.42,fim):0,geo[1]);bec.vira(fim>.04||o<-.04);bec.some(fim>.44||o<-.36||ta<2.6);bec.freio(1-ss(1.35,1.95,fim));bec.para(qq<=0);const solto=qq>=1;if(fr.style.pointerEvents!==(solto?'auto':'none'))fr.style.pointerEvents=solto?'auto':'none';if(t-ultimo>700){ultimo=t;const n=bec.altura();if(Math.abs(n-L)>2&&fim<0)alt()}}
 else luz*=1-ss(SW+HO+.05,SW+HO+.75,s/H);
 const pode=!feito&&topo===1&&s<H*(SW+HO+.1);if(tx.classList.contains('v')!==pode){tx.classList.toggle('v',pode);di.classList.toggle('v',pode);di.tabIndex=pode?0:-1}
 document.body.classList.toggle('bec-no-toca',s>-.25*H&&s<x.offsetHeight-H*.55);
 cv.style.visibility=qq>=1?'hidden':'visible';if(qq>=1)return;
 if(!luB&&blo.branco_00){luB=true;createImageBitmap(blo.branco_00).then(b=>sobe(2,b))}if(!roB){roB=true;const i=new Image();i.onload=()=>createImageBitmap(i).then(b=>sobe(3,b));i.src='img/be-creative/toca/rotulo.webp'}
 const f=quadro(k,v,k==='abre'?NA:NF);if(!ia)return;const [w,h]=im(),D=disco();g.viewport(0,0,cv.width,cv.height);g.uniform1f(U.f,f);g.uniform1f(U.giro,giro);g.uniform1f(U.vel,Math.min(1,Math.abs(vel)/9)*(feito?0:1));g.uniform1f(U.prog,topo<1||(aberto&&(fim>0||t-tA>1500))?0:prog);g.uniform1f(U.topo,luB?topo:0);g.uniform1f(U.q,qq);g.uniform1f(U.luz,luz);g.uniform1f(U.sai,(aberto?fim>0:s>H*SW)?1:0);{const ba=x.offsetHeight-H,e=Math.max(0,-s/H),d=Math.max(0,(s-ba)/H);g.uniform2f(U.bo,Math.min(.6,e*2.4),Math.min(.6,d*2.4))}g.uniform1f(U.t,t/1000%1000);g.uniform1f(U.rola,s/H);g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.I,w,h);g.uniform3f(U.D,...D);g.drawArrays(g.TRIANGLES,0,3)}
addEventListener('resize',mede);mede();window.__toca={get e(){return{aberto,so,L,H,prog,q,ia,ib,blo:Object.keys(blo).length,bec:!!bec,ctx:ctx&&ctx.state}},SW,HO,S};
})();
