// ✏️ Change these words
const NAME="Shreya";
const REASONS=["💖 Your laugh is my favourite sound in the world.","🌷 You make ordinary days feel like little celebrations.","🌙 You’re my last thought at night and my first smile in the morning.","🏡 Home isn’t a place for me. It’s being next to you.","✨ The world is softer and brighter because you’re in it.","💞 If I could choose again, I’d still choose you, every time."];
const NOTES=["You’re my favourite hello 💕","Stay cute, stay mine 🧸","My heart does a happy dance for you 💃","You + me = forever 🌙","You’re my sunshine, "+NAME+" ☀️","Boop! You are so loved 💖"];
// wheel gifts: emoji, short label, message (6 are picked at random)
const POOL=[["🍕","Dinner","a dinner date, your pick"],["🎬","Movie","a movie night, you choose"],["💆","Massage","a long massage"],["🍦","Dessert","a dessert run, any hour"],["🤗","Hugs","a day of unlimited hugs"],["🌅","Sunset","a sunset walk"],["💐","Flowers","a bunch of flowers"],["🛍️","Shopping","a little shopping trip"],["💋","Kisses","a hundred kisses"],["☕","Coffee","a slow coffee date"],["🎁","Surprise","a surprise gift"],["🍳","Breakfast","breakfast in bed"]];
const LETTER=`Thank you for being you. You make my life softer, funnier and so much better. I hope I get to be there for every wish you made tonight.\n\nI love you. ❤️`;

const T=THREE,scene=new T.Scene();scene.background=new T.Color(0x0b2a3f);scene.fog=new T.Fog(0x0b2a3f,30,75);
const cam=new T.PerspectiveCamera(50,1,.1,200),R=new T.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));document.body.prepend(R.domElement);
function size(){const u=document.getElementById("ui");R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.setViewOffset(innerWidth,innerHeight,0,Math.round(u.offsetHeight/2),innerWidth,innerHeight)}
addEventListener("resize",size);addEventListener("orientationchange",()=>setTimeout(size,250));size();if(window.ResizeObserver)new ResizeObserver(size).observe(document.getElementById("ui"));
scene.add(new T.HemisphereLight(0x9fc8ff,0x5a3020,.8));const sun=new T.DirectionalLight(0xffd0a0,.6);sun.position.set(5,10,8);scene.add(sun);
function mesh(g,c,x=0,y=0,z=0,p=scene,glow){const m=new T.Mesh(g,glow?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m}
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),ball=r=>new T.SphereGeometry(r,16,12),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n);
function group(x,y=0,z=0,p=scene){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
const GAP=13;
// sea, pier, lanterns, moon
mesh(box(200,.1,120),0x0e4257,30,-2,0);
for(let x=-8;x<GAP*4+9;x+=1)mesh(box(.94,.4,9),x%2?0x9a6440:0x86542f,x,-.2,0);
for(let x=-8;x<GAP*4+9;x+=4){mesh(cyl(.1,.1,4,8),0x3b2418,x,2,-4.3);for(let i=0;i<4;i++)mesh(ball(.22),i%2?0xffb45c:0xff7a6b,x+i,3.9-Math.sin(i/4*Math.PI)*.8,-4.3,scene,true)}
mesh(ball(2.5),0xfff1cf,8,14,-35,scene,true);
const starPos=[];for(let i=0;i<500;i++)starPos.push(Math.random()*140-45,Math.random()*30+3,-45);
const sg=new T.BufferGeometry();sg.setAttribute("position",new T.Float32BufferAttribute(starPos,3));scene.add(new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.2,fog:false})));
// bunnies
function bunny(c,dx){const g=group(dx,0,0);mesh(cyl(.3,.55,.9),c,0,.65,0,g);mesh(ball(.48),0xfff4ea,0,1.5,0,g);
for(const s of[-1,1]){mesh(ball(.18),0xfff4ea,s*.2,2.15,0,g).scale.set(.8,2.4,.7);mesh(ball(.06),0x26140f,s*.17,1.56,.44,g);mesh(ball(.09),0xff9d9d,s*.3,1.4,.36,g);mesh(ball(.17),0x3b2418,s*.25,.15,.1,g)}return g}
const pair=group(0,0,2);const bunnies=[bunny(0x2f8f83,-.6),bunny(0xff8066,.6)];pair.add(...bunnies);
// 0 gate
for(const s of[-1,1])mesh(cyl(.25,.3,5),0xff8066,s*3,2.5,-1);
mesh(new T.TorusGeometry(3,.18,8,40,Math.PI),0xffd9a0,0,5,-1,scene,true);
// 1 cake
const cake=group(GAP,0,-1.5);[[1.8,.5,0xff9d9d],[1.3,1.4,0xfff4ea],[.8,2.3,0xff9d9d]].forEach(([r,y,c])=>mesh(cyl(r,r,.9,32),c,0,y,0,cake));
const flames=[-.6,-.3,0,.3,.6].map(x=>{mesh(cyl(.06,.06,.5,8),0xa8e6dc,x,3,0,cake);return mesh(ball(.13),0xffc24d,x,3.4,0,cake,true)});
// 2 balloons
const stall=group(GAP*2,1.2,-2.5);mesh(box(5,4,.2),0x274f7a,0,2,-.5,stall);mesh(box(5.6,.5,1.6),0xff8066,0,4.2,0,stall);
const balloons=REASONS.map((_,i)=>mesh(ball(.5),[0xff5d73,0xffd166,0x5ec8ff,0x7be0a0,0xb48cff,0xff9a4d][i%6],(i%3-1)*1.5,i<3?3:1.5,0,stall));
// 3 big wheel
const big=group(GAP*3,4.6,-3.5),cars=[];mesh(new T.TorusGeometry(3.8,.12,8,60),0xffd9a0,0,0,0,big,true);
for(let i=0;i<8;i++){const a=i*Math.PI/4;mesh(box(.08,7.6,.08),0xfff4ea,0,0,0,big).rotation.z=a;cars.push(mesh(box(.9,.8,.9),i%2?0xff8066:0xa8e6dc,Math.cos(a)*3.8,Math.sin(a)*3.8,.2,big))}
for(const s of[-1,1])mesh(box(.3,5.4,.3),0x274f7a,GAP*3+s*1.1,2.2,-4).rotation.z=s*.4;
// 4 prize wheel
const cv=document.createElement("canvas");cv.width=cv.height=1024;const c2=cv.getContext("2d");
let picks,tex;function drawWheel(){picks=[...POOL].sort(()=>Math.random()-.5).slice(0,6);picks.forEach((p,i)=>{c2.save();c2.translate(512,512);c2.fillStyle=["#ff8066","#ffd166","#a8e6dc","#c3a6ff","#ff9d9d","#8fd3ff"][i];c2.beginPath();c2.moveTo(0,0);c2.arc(0,0,512,-(i+1)*Math.PI/3,-i*Math.PI/3);c2.fill();c2.rotate(-(i+.5)*Math.PI/3);c2.fillStyle="#2b0f0a";c2.font="bold 58px system-ui,sans-serif";c2.textAlign="center";c2.textBaseline="middle";c2.fillText(p[0]+" "+p[1],305,0,360);c2.restore()});if(tex)tex.needsUpdate=true}
drawWheel();tex=new T.CanvasTexture(cv);
const spinner=group(GAP*4,3.8,-2);spinner.add(new T.Mesh(new T.CircleGeometry(2.5,64),new T.MeshBasicMaterial({map:tex})));
mesh(cyl(.2,.2,4),0x3b2418,GAP*4,1.8,-2.3);mesh(new T.ConeGeometry(.3,.7,8),0xffffff,GAP*4,6.5,-1.8).rotation.z=Math.PI;
// fireworks
function rdir(){const u=Math.random()*2-1,a=Math.random()*6.283,s=Math.sqrt(1-u*u);return new T.Vector3(s*Math.cos(a),u,s*Math.sin(a))}
let sparks=[];function burst(p,c,n=50,s=.09){for(let i=0;i<n;i++){const m=mesh(ball(.09),c,p.x,p.y,p.z,scene,true);m.v=rdir().multiplyScalar(s);m.life=80;sparks.push(m)}}
function boom(x){burst(new T.Vector3(x,4+Math.random()*4,-3),new T.Color().setHSL(Math.random(),.9,.7))}

const $=id=>document.getElementById(id);
function art(w,h,draw){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"));return new T.CanvasTexture(c)}
const banner=mesh(new T.PlaneGeometry(6,2),0xffffff,GAP,6.1,-1.5,scene,true);banner.visible=false;banner.material.transparent=true;banner.material.map=art(900,300,g=>{g.textAlign="center";g.shadowColor="#ff6f91";g.shadowBlur=30;g.fillStyle="#ffd9a0";g.font="italic bold 105px Georgia,serif";g.fillText("Happy Birthday",450,130,860);g.font="italic 80px Georgia,serif";g.fillText(NAME+" 💖",450,245,860)});
const heart=art(64,64,g=>{g.font="52px serif";g.fillText("💖",4,50)});let fx=[],wished=false,audio;
function ac(){try{audio=audio||new AudioContext();if(audio.state==="suspended")audio.resume()}catch(e){}return audio}
addEventListener("pointerdown",ac,{passive:true});
let nb;function noise(){const a=ac();if(!nb){nb=a.createBuffer(1,a.sampleRate,a.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=a.createBufferSource();s.buffer=nb;return s}
function sfx(kind,vol){try{const a=ac();if(!a||a.state!=="running")return;const n=a.currentTime;
if(kind==="whoosh"){const s=noise(),f=a.createBiquadFilter(),g=a.createGain();f.type="bandpass";f.frequency.setValueAtTime(300,n);f.frequency.exponentialRampToValueAtTime(2500,n+.7);g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(vol,n+.3);g.gain.exponentialRampToValueAtTime(.001,n+.75);s.connect(f).connect(g).connect(a.destination);s.start(n);s.stop(n+.8);return}
if(kind==="crackle"){for(let i=0;i<9;i++){const t=n+.15+Math.random()*.9,s=noise(),f=a.createBiquadFilter(),g=a.createGain();f.type="highpass";f.frequency.value=3000;g.gain.setValueAtTime(vol*(.4+Math.random()*.6),t);g.gain.exponentialRampToValueAtTime(.001,t+.04);s.connect(f).connect(g).connect(a.destination);s.start(t,Math.random(),.05)}return}
const big=kind==="big",s=noise(),f=a.createBiquadFilter(),g=a.createGain(),o=a.createOscillator(),og=a.createGain();
f.type="lowpass";f.frequency.value=big?900:1400;g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.001,n+(big?1.3:.6));s.connect(f).connect(g).connect(a.destination);s.start(n);s.stop(n+1.4);
o.frequency.setValueAtTime(big?110:150,n);o.frequency.exponentialRampToValueAtTime(40,n+.4);og.gain.setValueAtTime(vol*.9,n);og.gain.exponentialRampToValueAtTime(.001,n+.45);o.connect(og).connect(a.destination);o.start(n);o.stop(n+.5);
if(big)sfx("crackle",vol*.5)}catch(e){}}
// background music: second song plays first, first song plays on the letter
const SONG_BG="leberch-happy-birthday-581704.mp3",SONG_LOVE="Char_kadam.mp3";
const bgm=new Audio(SONG_BG),lovem=new Audio(SONG_LOVE);bgm.loop=lovem.loop=true;bgm.volume=.45;lovem.volume=.6;let track="bg";
function playTrack(n){track=n;const on=n==="bg"?bgm:lovem,off=n==="bg"?lovem:bgm;off.pause();if(n==="love")lovem.currentTime=0;const p=on.play();if(p)p.catch(()=>{})}
const UNLOCK=["pointerdown","touchend","keydown","click"];
function unlockMusic(){const on=track==="bg"?bgm:lovem;on.play().then(()=>UNLOCK.forEach(e=>removeEventListener(e,unlockMusic))).catch(()=>{})}
UNLOCK.forEach(e=>addEventListener(e,unlockMusic));bgm.play().catch(()=>{});
// wheel effects
const COLS=[0xff6f91,0xffd166,0x5ec8ff,0x7be0a0,0xb48cff,0xff9a4d];
function confetti(p,n){COLS.forEach(k=>burst(p,k,Math.round(n/6),.13))}
function loveHearts(p){for(let i=0;i<6;i++){const s=new T.Sprite(new T.SpriteMaterial({map:heart,transparent:true}));s.position.set(p.x+Math.random()*3-1.5,p.y+Math.random()*1.5,p.z);s.scale.set(.6,.6,1);scene.add(s);fx.push({o:s,life:100})}}
let spinning=false,lastSeg=0;
function tone(f,t,d,v,type="sine",f2){const a=audio,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
function snd(kind,vol){try{const a=ac();if(!a||a.state!=="running")return;const n=a.currentTime;
if(kind==="tick"){const now=performance.now();if(now-(snd.lt||0)<45)return;snd.lt=now;tone(1500,n,.04,vol,"square",900);return}
if(kind==="hop"){tone(300,n,.12,vol,"sine",760);tone(400,n+.13,.14,vol,"sine",980);return}
if(kind==="chime"){[784,988,1175,1568].forEach((f,i)=>tone(f,n+i*.12,.7,vol));return}
if(kind==="win"){[523,659,784,1047,1319].forEach((f,i)=>{tone(f,n+i*.1,.5,vol);tone(f*2,n+i*.1,.3,vol*.4)});return}
if(kind==="music"){const N={C:523.25,D:587.33,E:659.25,G:784,A:880,H:1046.5};"EGAGEDCDEGAHAGEDCEGAGEDC".split("").forEach((k,i)=>{const t=n+.1+i*.25;tone(N[k],t,.7,vol);tone(N[k]*2,t,.35,vol*.35)});return}
if(kind==="hum"){const o=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
o.type="sawtooth";o.frequency.value=62;o2.type="triangle";o2.frequency.value=93;f.type="lowpass";f.frequency.value=380;l.frequency.value=3;lg.gain.value=vol*.35;l.connect(lg).connect(g.gain);
g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(vol,n+.6);g.gain.setValueAtTime(vol,n+5.6);g.gain.linearRampToValueAtTime(.001,n+6.3);
o.connect(f);o2.connect(f);f.connect(g).connect(a.destination);[o,o2,l].forEach(x=>{x.start(n);x.stop(n+6.4)})}
}catch(e){}}
function popSound(){try{audio=audio||new AudioContext();const o=audio.createOscillator(),v=audio.createGain(),n=audio.currentTime;o.frequency.setValueAtTime(600,n);o.frequency.exponentialRampToValueAtTime(90,n+.12);v.gain.setValueAtTime(.3,n);v.gain.exponentialRampToValueAtTime(.001,n+.13);o.connect(v).connect(audio.destination);o.start();o.stop(n+.14)}catch(e){}}
function pop(p,c){popSound();burst(p,c,30,.09);[0xff6f91,0xffd166,0x5ec8ff,0x7be0a0,0xb48cff,0xffffff].forEach(k=>burst(p,k,8,.11));burst(p,0xffffff,12,.05);const r=mesh(new T.TorusGeometry(.5,.05,8,32),0xffffff,p.x,p.y,p.z,scene,true);r.material.transparent=true;fx.push({o:r,life:30,ring:true});for(let i=0;i<5;i++){const s=new T.Sprite(new T.SpriteMaterial({map:heart,transparent:true}));s.position.set(p.x+Math.random()*1.6-.8,p.y+Math.random()*.6,p.z+.5);s.scale.set(.5,.5,1);scene.add(s);fx.push({o:s,life:90})}}
// sky fireworks show (2D layer over the top of the screen)
const FW=document.createElement("canvas");FW.style.cssText="position:fixed;left:0;top:0;z-index:4;pointer-events:none";document.body.prepend(FW);
const fc=FW.getContext("2d");let show=0,ps=[],pts=[],RD=2;
function fwSize(){FW.width=innerWidth;FW.height=Math.round(innerHeight*.4);if(show){try{pts=textPoints()}catch(e){}}}addEventListener("resize",fwSize);fwSize();
function textPoints(){const w=FW.width,h=FW.height,o=document.createElement("canvas");o.width=w;o.height=h;const g=o.getContext("2d");
g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";const fs=Math.min(w/9.5,h/4.5);
g.font=`900 ${fs}px "Segoe UI",Arial,system-ui,sans-serif`;g.fillText("Happy Birthday",w/2,h*.36,w*.92);
g.font=`900 ${fs*1.35}px "Segoe UI",Arial,system-ui,sans-serif`;g.fillText(NAME,w/2,h*.68,w*.92);
const d=g.getImageData(0,0,w,h).data,out=[],st=Math.max(2,Math.round(fs/13));RD=Math.max(1.3,st*.55);
for(let y=0;y<h;y+=st)for(let x=0;x<w;x+=st)if(d[(y*w+x)*4+3]>128)out.push([x,y]);return out}
function smallBurst(px,py){sfx("boom",.22);sfx("crackle",.12);const x=px??FW.width*(.15+Math.random()*.7),y=py??FW.height*(.15+Math.random()*.45),h=Math.random()*360;
for(let i=0;i<(px?90:45);i++){const a=Math.random()*6.28,s=1+Math.random()*2.6;ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:70,m:70,c:`hsl(${h+Math.random()*30},95%,65%)`,g:.03})}}
function fwFrame(){const w=FW.width,h=FW.height,t=show++;
const rd=Math.floor((t-1)/520),rr=(t-1)%520,last=rd===3;if(rd<4){if(rr<140&&rr%22===0)smallBurst();if(rr===150){sfx("whoosh",.3);ps.push({rocket:1,nb:1,x:w/2,y:h,ty:h*.5,l:40,m:40})}
if(rr===190){sfx("big",.5);const L=last?1e9:230;pts.forEach(([x,y])=>ps.push({x:w/2,y:h*.5,tx:x,ty:y,l:L,m:L,txt:1,c:y<h*.52?"#ffe7a3":"#ffb6d3"}))}}
fc.globalCompositeOperation="destination-out";fc.fillStyle="rgba(0,0,0,.22)";fc.fillRect(0,0,w,h);fc.globalCompositeOperation="lighter";
const bursts=[];ps=ps.filter(p=>{p.l--;if(p.rocket){p.y-=(h-p.ty)/40;fc.fillStyle="#ffe9b0";fc.fillRect(p.x-1.5,p.y,3,12);if(p.l===0){if(!p.nb)bursts.push([p.x,p.y]);return false}return true}
if(p.txt){p.x+=(p.tx-p.x)*.07;p.y+=(p.ty-p.y)*.07;const tw=p.l>60?1:p.l/60;fc.globalAlpha=tw*(.88+Math.random()*.12);fc.fillStyle=p.c;fc.beginPath();fc.arc(p.x,p.y,RD,0,6.3);fc.fill();fc.globalAlpha=1;return p.l>0}
p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.98;fc.globalAlpha=p.l/p.m;fc.fillStyle=p.c;fc.beginPath();fc.arc(p.x,p.y,1.8,0,6.3);fc.fill();fc.globalAlpha=1;return p.l>0});bursts.forEach(b=>smallBurst(b[0],b[1]))}
function fwTick(){if(!show)return;fwFrame();requestAnimationFrame(fwTick)}
function startShow(){if(show)return;try{pts=textPoints()}catch(e){pts=[]}ps=[];show=1;requestAnimationFrame(fwTick)}
function stopShow(){show=0;ps=[];fc.clearRect(0,0,FW.width,FW.height)}
function say(m){const t=$("text");t.textContent=m;t.classList.remove("pop");void t.offsetWidth;t.classList.add("pop")}let at=0,wheelTo=0,spinTo=0,party=false,popped=0,ride=0,state=0,rideT=0,rideFrom=0,happy=0,camX=0,camY=5,camL=2.6,camZ=19;
const STOPS=[["Happy birthday, "+NAME,"I built you a pier. Walk it with me.",""],["Make a wish","Close your eyes, wish, then touch each flame.","Light them again"],["Pop the balloons","Touch a balloon. Each one holds something I love about you.","Refill balloons"],["The big wheel","Best seats are next to me.","Take a ride"],["Spin for a gift","Whatever it lands on, I owe you.","Spin"],["One last thing","Under all these lights, I wrote you something.","Read my letter"]];
function go(n){at=Math.max(0,Math.min(5,n));const s=STOPS[at];$("title").textContent=s[0];$("text").textContent=s[1];$("act").textContent=s[2];$("act").hidden=!s[2];$("act").disabled=false;$("back").disabled=!at;$("next").disabled=at===5;if(at<5)party=false;if(at<5&&track==="love")playTrack("bg");$("text").classList.remove("pop");wished=false;stopShow();if(at===1)flames.forEach(m=>m.visible=true)}
const X=()=>at<5?at*GAP:GAP*4+5;
$("back").onclick=()=>go(at-1);$("next").onclick=()=>go(at+1);
$("act").onclick=()=>{const t=$("text"),x=X();
if(at===1)go(1);
if(at===2){balloons.forEach(b=>b.visible=true);t.textContent=STOPS[2][1]}
if(at===3){if(!state){state=1;rideFrom=ride;t.textContent="Hop in, hold my paw…"}else{state=3;t.textContent="Going down, nice and slow…"}rideT=0;snd("hop",.25);snd("music",.16);["back","act","next"].forEach(i=>$(i).disabled=true)}
if(at===4){drawWheel();const i=Math.floor(Math.random()*6),turn=Math.PI*2;spinTo=Math.ceil(spinTo/turn)*turn+turn*4+Math.PI/2-(i+.5)*Math.PI/3;$("act").disabled=true;spinning=true;sfx("whoosh",.15);confetti(new T.Vector3(GAP*4,4.5,-1.5),60);t.textContent="Spinning…";setTimeout(()=>{if(at===4){spinning=false;snd("win",.25);confetti(new T.Vector3(GAP*4-2,5,-1.5),60);confetti(new T.Vector3(GAP*4+2,5,-1.5),60);loveHearts(new T.Vector3(GAP*4,4.5,-1.2));t.textContent="You won "+picks[i][0]+" "+picks[i][2]+"!";$("act").disabled=false}},3000)}
if(at===5){party=true;t.textContent=LETTER;if(track!=="love")playTrack("love")}};
// touch or swipe across candles and balloons
function loveNote(pos,msg){const p=pos.clone().project(cam),el=document.createElement("div");el.className="note";el.textContent=msg;el.style.left=Math.max(95,Math.min(innerWidth-95,(p.x+1)/2*innerWidth))+"px";el.style.top=Math.max(70,(1-p.y)/2*innerHeight-24)+"px";document.body.append(el);setTimeout(()=>el.remove(),3700)}
function touch(e){const list=at===1?flames:at===2?balloons:[];let best,near=Math.max(32,Math.min(60,Math.min(innerWidth,innerHeight)*.07)),pos;
for(const o of list){if(!o.visible)continue;const w=o.getWorldPosition(new T.Vector3()),p=w.clone().project(cam),d=Math.hypot((p.x+1)/2*innerWidth-e.clientX,(1-p.y)/2*innerHeight-e.clientY);if(d<near){near=d;best=o;pos=w}}
if(!best)return;best.visible=false;happy=50;if(navigator.vibrate)navigator.vibrate(30);
if(at===1){burst(pos,0xbbbbbb,12,.02)}
else{const bi=balloons.indexOf(best);say(REASONS[bi]);loveNote(pos,NOTES[bi]);try{pop(pos,best.material.color)}catch(err){console.error(err)}}}
let look=0,down=null;R.domElement.onpointerdown=e=>{down=e.clientX-look*100;touch(e)};addEventListener("pointerup",()=>down=null);addEventListener("pointercancel",()=>down=null);addEventListener("pointermove",e=>{if(down===null)return;if(at===1||at===2)touch(e);else look=Math.max(-5,Math.min(5,(e.clientX-down)/100))});
go(0);let f=0;
(function loop(){requestAnimationFrame(loop);f++;
fx=fx.filter(e=>{e.life--;if(e.ring)e.o.scale.addScalar(.09);else e.o.position.y+=.025;e.o.material.opacity=Math.min(1,e.life/30);if(e.life>0)return true;scene.remove(e.o);e.o.material.dispose()});
const riding=state>0,d=riding?0:X()-pair.position.x;pair.position.x+=d*.04;
if(happy)happy--;
bunnies.forEach((b,i)=>{b.position.y=Math.abs(d)>.2||happy?Math.abs(Math.sin(f*.2+i))*.3:Math.sin(f*.04+i)*.04;b.rotation.z=riding?Math.sin(f*.08+i*3)*.12:0});
let k=0;if(riding){if(state!==2)rideT++;k=state===2?1:Math.min(1,Math.max(0,(rideT-(state===1?70:0))/300));big.rotation.z=rideFrom+(state===3?Math.PI:0)+Math.PI*(1-Math.cos(k*Math.PI))/2}
else{wheelTo+=.003;ride+=.003;big.rotation.z=ride}
cars.forEach(c=>c.rotation.z=-big.rotation.z);
if(riding){big.updateMatrixWorld(true);const low=cars.map(c=>c.getWorldPosition(new T.Vector3())),i=Math.round((((-Math.PI/2-rideFrom-cars.length*0)/(Math.PI/4))%8+8)%8)%8;
const seat=low[i].add(new T.Vector3(0,-.5,.9)),ground=new T.Vector3(GAP*3,0,2),h=state===2?1:state===1?Math.min(1,rideT/70):Math.min(1,(370-rideT)/70);
pair.position.lerpVectors(ground,seat,h);pair.position.y+=Math.sin(h*Math.PI)*1.5;pair.scale.setScalar(1-.4*h);
if(state===1&&rideT>=370){state=2;snd("chime",.22);$("act").textContent="Bring us down";$("act").disabled=false;say("Top of the world. From here I can see every plan I want to make with you. 💕");boom(GAP*3-3);boom(GAP*3+3)}
if(rideT%25===0)burst(pair.position.clone().add(new T.Vector3(0,1.6,0)),0xff6f91,4,.02);
if(state===3&&rideT>=370){state=0;snd("chime",.22);pair.position.copy(ground);pair.scale.setScalar(1);go(3);$("text").textContent="Again? I’d ride it with you all night."}}
const far=Math.max(13,9.6/(.932*cam.aspect)),zoom=at===1||at===2?.68:riding?1.1:1;
camX+=((riding?GAP*3:pair.position.x)-camX)*.08;camZ+=(far*zoom-camZ)*.05;camY+=((riding?5.5:5)-camY)*.05;
cam.position.set(camX-look*1.5,camY,camZ);const tl=riding?4:at===4?3.2:wished?4.8:2.6;camL+=(tl-camL)*.05;cam.lookAt(camX,camL,-1);
spinner.rotation.z+=(spinTo-spinner.rotation.z)*.04;
const sg2=Math.floor(spinner.rotation.z/(Math.PI/3));if(sg2!==lastSeg){lastSeg=sg2;if(spinning)snd("tick",.12)}
if(spinning&&f%5===0){const a=Math.random()*6.283;burst(new T.Vector3(GAP*4+Math.cos(a)*2.5,3.8+Math.sin(a)*2.5,-1.7),COLS[f%6],3,.05)}
flames.forEach((m,i)=>m.scale.y=1.4+Math.sin(f*.3+i)*.3);
if(party&&f%30===0)boom(pair.position.x+Math.random()*10-5);
sparks=sparks.filter(m=>{m.position.add(m.v);m.v.y-=.0015;if(--m.life>0)return true;scene.remove(m);m.geometry.dispose();m.material.dispose()});
if(at===1&&!wished&&flames.every(m=>!m.visible)){wished=true;try{startShow();say("Happy birthday! I hope your wish comes true. 🎂")}catch(err){console.error(err)}}
R.render(scene,cam)})();
