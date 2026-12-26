'use strict';
/* 사랑의 온도 — AIQUANTUM RESEARCH CENTER, Made by Lee Hong-jae */
{
const $=i=>document.getElementById(i), ROUNDS=3, calm=(()=>{try{const v=localStorage.getItem('love-calm');if(v==='1')return true}catch{}return matchMedia('(prefers-reduced-motion:reduce)').matches})();
document.documentElement.classList.toggle('still',calm);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c<11172&&c%28?a:b)};
const load=k=>{try{return localStorage.getItem('love-'+k)||''}catch{return''}}, save=(k,v)=>{try{localStorage.setItem('love-'+k,v)}catch{}};

/* ---------- 하트 그림 ---------- */
const HEART=new Path2D('M0,.9C-.5,.5-1,.1-1,-.35C-1,-.75-.7,-.95-.45,-.95C-.22,-.95-.07,-.8 0,-.62C.07,-.8 .22,-.95 .45,-.95C.7,-.95 1,-.75 1,-.35C1,.1 .5,.5 0,.9Z');
const cv=$('cv'), g=cv.getContext('2d');
let W=0,H=0,cx=0,cy=0,R=0,hearts=[],raf=0,shown=0;
const slots=(()=>{ // 그릇을 아래부터 채울 자리
  const c=document.createElement('canvas').getContext('2d'), out=[];
  while(out.length<190){let best,bd=-1;
    for(let i=0;i<14;){const p=[Math.random()*2-1,Math.random()*2-1];if(!c.isPointInPath(HEART,p[0]/.93,p[1]/.93))continue;i++;
      let d=9;for(const q of out)d=Math.min(d,(p[0]-q[0])**2+(p[1]-q[1])**2);if(d>bd){bd=d;best=p}}
    out.push(best)}
  return out.sort((a,b)=>b[1]-a[1]);
})();
const RED=['#ee2650','#ff6480','#d3123f'], BLUE=['#4160ea','#7d95ff','#2f49c4'];
function one(x,y,s,rot,col){
  g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=col;g.fill(HEART);
  g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-.5,-.55,.2,.12,-.6,0,7);g.fill();g.restore();
}
function vessel(line){
  g.save();g.translate(cx,cy);g.scale(R,R);
  if(line){g.lineJoin='round';g.lineWidth=.085;g.strokeStyle='rgba(255,255,255,.96)';g.stroke(HEART);g.lineWidth=.014;g.strokeStyle='rgba(150,20,70,.3)';g.save();g.scale(1.045,1.045);g.stroke(HEART);g.restore();g.lineWidth=.05;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(-.45,-.42,.38,Math.PI*1.02,Math.PI*1.4);g.stroke()}
  else{g.save();g.shadowColor='rgba(120,10,60,.32)';g.shadowBlur=26;g.shadowOffsetY=12;const V=g.createLinearGradient(0,-1,0,1);V.addColorStop(0,'#fff');V.addColorStop(1,'#ffe3e8');g.fillStyle=V;g.fill(HEART);g.restore()}
  g.restore();
}
function draw(now){
  raf=0;if(!W||!H)return;g.clearRect(0,0,W,H);if(view==='near')return drawNear(now);if(view==='star')return drawStar(now);if(view==='tarot')return drawTarot(now);if(view==='moon')return drawMoon(now);if(view==='gua')return drawGua(now);if(view==='ohaeng')return drawOh(now);if(view==='saju')return drawJu(now);if(view==='wreath')return drawWr(now);if(view==='gauge')return drawCar(now);if(scene)drawSky(now);const dance=!calm&&$('eros').hidden&&$('fan').hidden,sw=swing(now);let moving=dance;const hot=boil?heatNow(now):0;if(boil)steam(now,hot);
  g.save();g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a);g.scale(1+sw.k,1-sw.k);g.translate(-cx,-cy);
  if(boil&&!calm&&hot>.5)g.translate(Math.sin(now/38)*R*.012*(hot-.5)*2,0);
  $('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a}rad)`;
  vessel(false);const fly=[];
  g.save();g.translate(cx,cy);g.scale(R,R);g.clip(HEART);g.scale(1/R,1/R);g.translate(-cx,-cy);
  if(soup){g.save();g.translate(cx,cy);g.rotate(-sw.a*1.5);g.translate(-cx,-cy);broth(now,hot);g.restore()}
  for(const h of hearts){const t=clamp((now-h.t0)/h.dur);if(t<1){moving=true;if(now>=h.t0)fly.push([h,t]);continue}
    one(cx+h.slot[0]*R,cy+h.slot[1]*R,h.s*R,h.rot+(calm?0:.22*Math.sin(now/270+h.slot[0]*4)),h.col)}
  g.restore();vessel(true);
  for(const[h,t]of fly){ // 양쪽에서 날아와 가운데서 부딪친 뒤 떨어진다
    let x,y;const mx=cx+h.jx*R,my=cy-R*.5+h.jy*R;
    if(t<.45){const u=(t/.45)**2;x=h.left?-30+(mx+30)*u:W+30+(mx-W-30)*u;y=h.y0*H+(my-h.y0*H)*u}
    else{const u=(t-.45)/.55;x=mx+(cx+h.slot[0]*R-mx)*u;y=my+(cy+h.slot[1]*R-my)*u*u-Math.sin(u*Math.PI)*R*.45}
    one(x,y,h.s*R*(1+.25*Math.sin(t*Math.PI)),h.rot+(1-t)*h.spin,h.col)}
  g.restore();
  if(moving)raf=requestAnimationFrame(draw);
}
/* 증기: 온도(heat 0~1)가 높을수록 많이, 크게, 높이 솟는다. 시간만으로 정해지는 그림이라 멈춰도 그대로 보인다. */
/* 스윙 춤: 좌우로 갸웃갸웃, 가운데를 지날 때마다 통통. {a:기울기, x,y:이동, k:눌림} */
const swing=(now,sp=1)=>{if(calm)return{a:0,x:0,y:0,k:0};const f=now/1000*3.7*sp,q=Math.sin(f)+.22*Math.sin(2*f);return{a:q*.18,x:Math.sin(f)*.05,y:-Math.abs(Math.cos(f))*.055,k:Math.cos(2*f)*.022}};
let boil=false, soup=false, heat=0, heatAt=0;
const heatNow=now=>heat*(calm?1:clamp((now-heatAt-300)/2200)**1.4);
const frac=x=>x-Math.floor(x), rnd=i=>frac(Math.sin(i*127.1+3.7)*43758.5);
function steam(now,h){
  const n=Math.round(10+44*h),top=cy-R*.72,rise=(top+R*.1)*(.3+.75*h),big=R*(.1+.3*h);
  for(let i=0;i<n;i++){
    const u=frac(now/(3000-1100*h)+rnd(i)),k=rnd(i+99),lobe=i%2?1:-1;
    const x=cx+lobe*R*(.18+.55*k)+Math.sin(u*5+k*9+now/900)*R*(.05+.14*u)+lobe*u*R*.22*h;
    const y=top-rise*u*(.65+.35*rnd(i+7)), s=big*(.35+u*.95)*(.6+.5*k);
    g.globalAlpha=.85*Math.min(1,u*7)*(1-u)**.8*clamp((y-s*.9)/(H*.1));g.fillStyle=i%3?'#fff':'#ffe6ea';
    g.beginPath();g.arc(x,y,s,0,7);g.arc(x+s*.8,y+s*.25,s*.65,0,7);g.arc(x-s*.75,y+s*.3,s*.6,0,7);g.fill();
  }
  g.globalAlpha=1;
}
function broth(now,h){ // 하트 냄비 안에서 끓는 국물
  const wide=1.6,y0=cy-R*(-.15+.75*h),amp=R*(.012+.05*h),c=h>.66?['#e5173f','#ff5a78']:h>.33?['#f2405f','#ff8a9f']:['#ff7f95','#ffb0bd'];
  for(const[j,col]of[[1,c[1]],[0,c[0]]]){g.fillStyle=col;g.beginPath();g.moveTo(cx-R*wide,cy+R*wide);
    for(let i=0;i<=40;i++){const x=cx-R*wide+R*2*wide*i/40;g.lineTo(x,y0-j*R*.06+Math.sin(i*.55+now/(j?260:190)+j*2)*amp+Math.sin(i*1.3-now/310)*amp*.6)}
    g.lineTo(cx+R*wide,cy+R*wide);g.fill()}
  for(let i=0,n=Math.round(6+30*h);i<n;i++){const u=frac(now/(2600-1500*h)+rnd(i+40)),x=cx+(rnd(i+11)*1.7-.85)*R,y=cy+R*.85-(cy+R*.85-y0)*u,q=R*(.02+.055*h)*(.5+rnd(i+5))*(.5+u*.7);
    g.fillStyle='rgba(255,255,255,.42)';g.beginPath();g.arc(x+Math.sin(u*9+i)*3,y,q,0,7);g.fill()}
}
function heatUp(v,s){boil=true;soup=s;heat=v;heatAt=performance.now();$('temp').classList.add('boil');layout();kick()}
function cool(){boil=soup=false;heat=0;$('temp').classList.remove('boil');layout()}
const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
function pour(n,size,at=false){
  const now=performance.now(), from=hearts.length;
  for(let i=0;i<n&&hearts.length<slots.length;i++){const left=i%2===0,pal=left?RED:BLUE;
    hearts.push({slot:slots[from+i],s:(.055+.15*size)*(.8+Math.random()*.4),col:pal[i%3],rot:Math.random()*.9-.45,spin:Math.random()*8-4,left,y0:.2+Math.random()*.6,jx:Math.random()*.4-.2,jy:Math.random()*.3-.15,t0:at||calm?-1e6:now+i*16,dur:1300})}
  kick();
}
const ro=new ResizeObserver(()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2.5);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);layout();draw(performance.now())});
function layout(){if(view==='gauge'){R=Math.min(W*.355,H*.445);cx=W/2;cy=H*.52;return}if(view==='wreath'){R=Math.min(W*.16,H*.3);cx=W/2;cy=H*.38;$('temp').style.top=cy-R*.08+'px';return}if(view==='saju'){R=Math.min(W*.18,H*.34);cx=W/2;cy=H*.54;$('temp').style.top=cy-R*.06+'px';return}if(view==='ohaeng'){R=Math.min(W*.17,H*.21);cx=W/2;cy=H*.52;$('temp').style.top=cy-R*.1+'px';return}if(view==='gua'){R=Math.min(W*.2,H*.235);cx=W/2;cy=H*.5;$('temp').style.top=cy-R*.1+'px';return}if(view==='moon'){R=Math.min(W*.27,H*.37);cx=W/2;cy=H*.5;$('temp').style.top=cy-R*.12+'px';return}if(view==='tarot'){R=Math.min(W*.3,H*.36);cx=W/2;cy=H*.44;$('temp').style.top=cy-R*.12+'px';return}if(view==='star'){R=Math.min(W*.33,H*.4);cx=W/2;cy=H*.54;$('temp').style.top=cy-R*.12+'px';return}R=boil?Math.min(W*.35,H*.32):Math.min(W*.41,H*.45);cx=W/2;cy=boil?H-R*1.08:H/2+R*.02;$('temp').style.top=(cy-R*(boil?.14:.12))+'px'}
ro.observe(cv);

/* ---------- 화면 ---------- */
const views=['get','gift','home','duo','wait','solo','mbti','star','tarot','moon','gua','ohaeng','saju','wreath','gauge','near','play'];
let view='', mode='', names=['',''], types=['',''], mTemp=0, bTemp=0, stars=[null,null], sTemp=0, tTemp=0, lTemp=0, gTemp=0, oTemp=0, jTemp=0, wTemp=0, cTemp=0, mem=[null,null], rounds=[], busy=false, pend=[null,null], timer=0;
let peer=null, conn=null, isHost=true, offset=0, bestRtt=1e9, sensorOn=false, lock=null;
let practice=false;
function show(v){if(['home','duo','solo','wait'].includes(v)||practice&&view==='near'&&v!=='near')nearStop();if(v==='home'||v==='duo'||v==='solo')practice=false;view=v;$('bell').hidden=true;for(const x of views)$(x).hidden=x!==v;$('back').hidden=v==='home'||v==='get';$('stage').hidden=v==='get'||v==='home';$('hero').hidden=v!=='home';$('by').hidden=v!=='home';if(v!=='home'&&v!=='get')guard();for(const d of document.querySelectorAll('dialog[open]'))d.close();$('who').hidden=!['play','mbti','star','tarot','moon','gua','ohaeng','saju','wreath','gauge'].includes(v);if(v==='home')mem=[null,null];setScene({play:'day',mbti:'dusk',star:'night',tarot:'tarot',moon:'moon',gua:'gua',ohaeng:'ohaeng',saju:'saju',wreath:'wreath',gauge:'gauge'}[v]||'');bar();kick();$('grade').hidden=true;erosOff();cool();
  if(!['play','mbti','star','tarot','moon','gua','ohaeng','saju','wreath','gauge'].includes(v))$('temp').hidden=true;
  if(['duo','wait','solo','gift'].includes(v)){hearts=[];pour(74,.55,true)}if(v==='home')drawPast();scrollTo(0,0)}
const say=t=>$('msg').textContent=t;
function bye(){clearTimeout(timer);nearStop();const c=conn,p=peer;conn=peer=null;setTimeout(()=>{try{c?.close()}catch{}try{p?.destroy()}catch{}},250);lock?.release?.().catch(()=>{});lock=null}
$('goDuo').onclick=()=>{$('linkMsg').textContent='';$('st').value='1';$('duo').classList.remove('inv');show('duo')};
let alone=false; // 혼자 연습하기로 들어왔는지
const soloForm=p=>{alone=p;show('solo');$('st1').lastElementChild.hidden=!p;$('ln1').textContent=p?'내 이름':'왼쪽 사람';$('ln2').textContent=p?'파트너 이름':'오른쪽 사람';$('st1').value=p?'2':'1';$('startSolo').textContent=p?'연습 시작하기':'시작하기'};
$('goSolo').onclick=()=>soloForm(false);
for(const i of['me','n1','n2']){$(i).value=load(i);$(i).oninput=e=>save(i,e.target.value)}
const TYPES=['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'], okType=t=>TYPES.includes(t)?t:'';
for(const i of['t1','t2']){$(i).innerHTML='<option value="">골라 주세요</option>'+TYPES.map(t=>`<option>${t}</option>`).join('');$(i).value=load(i);if($(i).selectedIndex<0)$(i).value='';$(i).onchange=e=>save(i,e.target.value)}
$('grid').innerHTML=TYPES.map(t=>`<button aria-pressed="false">${t}</button>`).join('');
const nm=(i,d)=>$(i).value.trim()||d;

/* ---------- 등급과 에로스 ---------- */
const GRADES=[[90,'A'],[80,'B'],[70,'C'],[60,'D'],[-1e9,'F']], gradeOf=t=>GRADES.find(x=>+t.toFixed(1)>=x[0])[1];
let eStop=null,eWait=0,eRun=0,eTemp=0,eStage=1;
function erosOff(){eRun++;clearTimeout(eWait);eStop?.();eStop=null;$('eros').hidden=true;kick()}
async function eros(temp){
  erosOff();const run=eRun,G=gradeOf(temp),miss=temp.toFixed(1)<80;
  try{const m=await import('./eros.js?v=30');if(run!==eRun)return;
    $('cap').textContent='';$('eros').hidden=false;$('chap').textContent=m.TITLES[eStage];$('chap').style.animation='none';void $('chap').offsetWidth;$('chap').style.animation='';
    eStop=m.play($('eros'),{stage:eStage,miss,still:calm?8.4:null,onHit:end=>{$('cap').textContent=miss?`${G}등급, ${end}`:`${G}등급, 사랑에 명중!`;buzz(miss?[30,60,30]:[60,40,140]);},onEnd:()=>{if(run===eRun)erosDone()}});$('skipE').focus({preventScroll:true})
  }catch(e){if(run===eRun)erosOff()}
}
let aOK=false, hush=false, nearNo=false, walked=false;
function award(temp,wait){erosOff();$('grade').hidden=true;eTemp=temp;eStage={play:1,mbti:2,star:3,tarot:4,moon:5,gua:6,ohaeng:7,saju:8,wreath:9,gauge:10}[view]||1;const G=gradeOf(temp),still=hush;hush=false;if(G==='A')aOK=true;
  eWait=setTimeout(()=>{$('grade').hidden=false;$('grade').classList.toggle('top',G==='A'||G==='B');$('grade').firstChild.textContent=G;$('grade').setAttribute('aria-label',G+'등급, 장면 다시 보기');if(G==='A'&&!still&&!nearNo&&!near.on&&mode==='duo'&&$('auto').checked)nearStart();bellShow();if(!still)eWait=setTimeout(()=>eros(temp),1100)},wait)}
$('grade').onclick=()=>eros(eTemp);$('skipE').onclick=()=>erosDone();
function erosDone(){erosOff();if(practice&&aOK&&!walked&&view==='mbti'){walked=true;$('bell').onclick();walk()}} // 연습도 A등급이면 자동으로 이어진다
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('eros').hidden)erosDone()});

/* ---------- MBTI 온도: 글자별 [같을 때, 다를 때] 점수와 말 ---------- */
const AXES=[[13,22,'둘의 에너지가 비슷해요','서로 끌어 주고 쉬게 해 줘요'],[40,8,'말이 척척 통해요','보는 눈이 달라 배울 게 많아요'],[20,13,'마음을 푸는 방식이 같아요','머리와 가슴이 서로 채워 줘요'],[11,18,'생활 리듬이 닮았어요','계획과 즉흥이 균형을 이뤄요']];
function match(a,b){const ax=AXES.map((x,i)=>{const same=a[i]===b[i];return{l:a[i]+' · '+b[i],p:x[same?0:1],m:Math.max(x[0],x[1]),t:x[same?2:3]}}),sum=ax.reduce((s,x)=>s+x.p,0);return{ax,temp:42+57*(sum-45)/55}}
const MB=[[90,'증기가 폭발해요! 천생연분급이에요'],[80,'보글보글, 잘 끓는 사이예요'],[60,'김이 모락모락 올라와요'],[0,'천천히 데우는 뚝배기 사이예요']];
let mText='';
const past=n=>[['1단계',bTemp],['2단계 MBTI',mTemp],['3단계 별점',sTemp],['4단계 타로',tTemp],['5단계 달 궁합',lTemp],['6단계 주역',gTemp],['7단계 음양오행',oTemp],['8단계 사주팔자',jTemp],['9단계 꽃화관',wTemp]].slice(0,n).filter(x=>x[1]).map(([k,t])=>`${k} ${t.toFixed(1)}°, `).join('');
const sumUp=(a,v)=>a.length>1?`${eStage}단계 종합 ${v.toFixed(1)}° · ${gradeOf(v)}등급${a.length<eStage?` (${a.length}개 평균)`:''}`:`${v.toFixed(1)}° · ${gradeOf(v)}등급`;
function who(){const t=i=>view==='gauge'?'':view==='wreath'?(wr[i]?BLOOM[wr[i].f[0]][0]+' 화관':''):view==='saju'?(ju[i]?TTI[ju[i][0]%12]+'띠':''):view==='ohaeng'?(oh[i]?dayName(i):''):view==='gua'?(yao[i].length===3?triName(i):''):view==='moon'?(moons[i]?NAK[moons[i].q>>2]+' 달':''):view==='tarot'?(tTemp?TAROT[drawn[i].id].name:''):view==='star'?(stars[i]?SIGN[stars[i][0]]+'자리':''):types[i];$('na').textContent=names[0]+(t(0)?' · '+t(0):'');$('nb').textContent=(t(1)?t(1)+' · ':'')+names[1]}
function turn(change){ // 지금 화면을 종이처럼 복사해 왼쪽으로 넘긴다
  document.getElementById('sheet')?.remove();
  if(calm)return change();
  const m=document.querySelector('main'),d=document.createElement('div'),c=m.cloneNode(true),k=c.querySelector('canvas');
  k.width=cv.width;k.height=cv.height;if(cv.width&&cv.height)k.getContext('2d').drawImage(cv,0,0);
  d.id='sheet';for(const v of['--ink','--paper','--a','--bg'])d.style.setProperty(v,getComputedStyle(m).getPropertyValue(v));d.setAttribute('aria-hidden','true');d.inert=true;if(scene){const q=sky.cloneNode();q.width=sky.width;q.height=sky.height;q.style.cssText='display:block;z-index:auto';if(q.width&&q.height)q.getContext('2d').drawImage(sky,0,0);d.append(q)}d.append(c);c.style.height='100%';c.style.marginTop=-scrollY+'px';
  document.body.append(d);change();scrollTo(0,0);
  const P='perspective(1400px) ';
  d.animate([{transform:P+'rotateY(0)'},{transform:P+'rotateY(-24deg) skewY(-1.5deg)',offset:.35},{transform:P+'rotateY(-100deg)'}],{duration:1000,easing:'cubic-bezier(.45,.05,.4,1)',fill:'forwards'}).finished.catch(()=>{}).then(()=>d.remove());
}
const mine=()=>isHost?0:1;
/* ---------- MBTI 알아보기: 글자마다 3문항이라 비기지 않는다 ---------- */
const QS=[
[0,'주말에 갑자기 시간이 비었어요','사람들에게 연락해 약속을 잡는다','집에서 혼자만의 시간을 즐긴다'],
[1,'새로운 요리를 해 볼 때 나는','적힌 양과 순서를 그대로 지킨다','느낌대로 이것저것 바꿔 본다'],
[2,'친구가 시험을 망쳤다고 해요','어디서 틀렸는지 같이 살펴본다','속상했겠다며 먼저 다독인다'],
[3,'여행을 가기 전 나는','시간별 일정과 예약을 정리해 둔다','숙소만 잡고 가서 정한다'],
[0,'처음 보는 사람이 많은 모임에서','먼저 말을 걸고 금방 섞인다','아는 사람 곁에서 천천히 살핀다'],
[1,'대화할 때 더 재미있는 이야기는','실제로 있었던 구체적인 이야기','만약에로 시작하는 상상 이야기'],
[2,'연인과 다투었을 때 먼저 필요한 것은','무엇이 문제였는지 정리하기','서로의 마음을 알아주기'],
[3,'마감이 일주일 남은 일이 있어요','미리 나눠서 차근차근 끝낸다','막판에 집중해서 해낸다'],
[0,'고민이 생기면 나는','누군가와 말하면서 정리한다','혼자 충분히 생각한 뒤 말한다'],
[1,'설명을 들을 때 더 편한 쪽은','실제 예시와 순서부터 듣기','큰 그림과 의미부터 듣기'],
[2,'더 기분 좋은 칭찬은','"판단이 정말 정확해"','"너는 참 따뜻한 사람이야"'],
[3,'내 책상이나 방은 대체로','물건마다 정해진 자리가 있다','어질러져 있어도 나는 다 찾는다']];
const NICK={ISTJ:'믿음직한 약속 지킴이',ISFJ:'조용히 챙겨 주는 수호자',INFJ:'속 깊은 이야기꾼',INTJ:'멀리 내다보는 설계자',ISTP:'침착한 해결사',ISFP:'다정한 감성 예술가',INFP:'마음 따뜻한 몽상가',INTP:'호기심 많은 탐구자',ESTP:'순간을 즐기는 모험가',ESFP:'분위기를 살리는 주인공',ENFP:'반짝이는 아이디어 요정',ENTP:'재치 넘치는 발명가',ESTJ:'든든한 살림꾼',ESFJ:'모두를 챙기는 다정왕',ENFJ:'응원을 아끼지 않는 길잡이',ENTJ:'앞장서는 대장'};
let ans=[], qSide=0, qAt=0, qType='';
const LET=['EI','SN','TF','JP'];
function panel(w){for(const i of['quiz','found'])$(i).hidden=i!==w;const main=!w;$('mMsg').hidden=!main;$('grid').hidden=!main||mode==='solo';$('dunno').hidden=!main||mode==='solo';$('pair').hidden=!main||mode!=='solo'}
function ask(){const i=ans.length,q=QS[i];$('qText').textContent=(mode==='solo'?names[qSide]+' · ':'')+`${i+1}/${QS.length}  ${q[1]}`;$('qa').textContent=q[2];$('qb').textContent=q[3];$('qBar').firstChild.style.width=i/QS.length*100+'%';$('qPrev').disabled=!i;heat=i/QS.length*.6;qAt=performance.now();kick()}
function quiz(side){qSide=side;ans=[];panel('quiz');for(const i of['quiz','grid'])$(i).style.setProperty('--mine',side?'var(--b)':'var(--a)');ask();$('qText').focus({preventScroll:true});if(mode==='duo')tell({k:'quiz'})}
function answer(v){if(performance.now()-qAt<250||ans.length>=QS.length)return;ans.push(v);ans.length<QS.length?ask():found()}
function found(){
  const n=LET.map((l,a)=>QS.reduce((t,q,i)=>t+(q[0]===a&&ans[i]===0),0));qType=LET.map((l,a)=>l[n[a]>=2?0:1]).join('');
  panel('found');$('fType').textContent=qType;$('fName').textContent=(mode==='solo'?names[qSide]+': ':'')+NICK[qType];
  $('fAx').innerHTML=LET.map((l,a)=>`<li><span>${l[0]} ${n[a]}</span><div><u style="width:${n[a]/3*100}%"></u></div><span>${l[1]} ${3-n[a]}</span></li>`).join('');heat=.6;kick();
}
$('qa').onclick=()=>answer(0);$('qb').onclick=()=>answer(1);
$('qPrev').onclick=()=>{ans.pop();ask()};
const leave=()=>{heat=0;panel('');kick()};
$('qQuit').onclick=()=>{leave();if(mode==='duo')tell({k:'quiz',off:1})};
$('reQuiz').onclick=()=>quiz(qSide);$('dunno').onclick=()=>quiz(mine());$('dun1').onclick=()=>quiz(0);$('dun2').onclick=()=>quiz(1);
$('useIt').onclick=()=>{leave();
  if(mode==='solo'){const i=qSide?'t2':'t1';$(i).value=qType;save(i,qType);$('mMsg').textContent=`${names[qSide]}: ${qType}로 골랐어요`}
  else choose(qType)};
function choose(t){for(const x of $('grid').children)x.setAttribute('aria-pressed',String(x.textContent===t));tell({k:'type',t});pickType(mine(),t)}
function stage2(){ // 2단계: MBTI 고르기
  types=['',''];mTemp=sTemp=tTemp=lTemp=gTemp=oTemp=jTemp=wTemp=cTemp=0;stars=[null,null];bTemp=rounds.length?rounds.reduce((t,x)=>t+x.temp,0)/rounds.length:0;
  const go=()=>{clearTimeout(timer);hearts=[];show('mbti');who();$('temp').hidden=true;$('mEnd').hidden=true;
    panel('');
    $('grid').style.setProperty('--mine',isHost?'var(--a)':'var(--b)');for(const b of $('grid').children)b.setAttribute('aria-pressed','false');
    $('mMsg').textContent=mode==='solo'?(practice?'연습: INFP와 ENFJ를 고르면 A등급이 나와요':'두 사람의 MBTI를 골라 주세요'):'내 MBTI를 고르세요';heatUp(0,true)};
  view==='play'?turn(go):go();
}
function pickType(side,t){types[side]=t;who();if(types[0]&&types[1])boilNow();else if(types[mine()])$('mMsg').textContent='상대가 고르기를 기다리고 있어요'
  else $('mMsg').textContent='상대는 골랐어요. 내 MBTI를 고르세요'}
$('grid').onclick=e=>{const b=e.target.closest('button');if(b)choose(b.textContent)};
$('boilIt').onclick=()=>{const a=okType($('t1').value),b=okType($('t2').value);if(!a||!b){$('mMsg').textContent='아직 고르지 않은 MBTI가 있어요';return}types=[a,b];who();boilNow()};
function boilNow(){
  const m=match(...types),w=MB.find(x=>m.temp>=x[0])[1];mTemp=m.temp;award(m.temp,2100);
  panel('');$('mMsg').textContent=w;$('grid').hidden=$('dunno').hidden=$('pair').hidden=true;$('mEnd').hidden=false;
  $('axes').innerHTML=m.ax.map(x=>`<li><b>${x.l}</b><span>${x.t}</span><span>+${x.p}</span></li>`).join('');
  mText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${bTemp?`1단계 폰 부딪치기 ${bTemp.toFixed(1)}°(${gradeOf(bTemp)}등급), `:''}2단계 MBTI(${types[0]}·${types[1]}) ${m.temp.toFixed(1)}°(${gradeOf(m.temp)}등급). ${w}`;
  heatUp((m.temp-36.5)/63.5,true);shown=36.5;count(m.temp);
}
$('next').onclick=$('rePick').onclick=()=>{tell({k:'next'});stage2()};
$('restart').onclick=()=>{tell({k:'again'});begin()};
/* ---------- 3단계 별점: 태어난 날 태양·금성·화성이 있던 별자리 ---------- */
const SIGN=['양','황소','쌍둥이','게','사자','처녀','천칭','전갈','사수','염소','물병','물고기'];
function planets(y,m,d){ // 한국 시각 정오의 황경(도). 행성 궤도 요소로 계산
  const D=Date.UTC(y,m-1,d,3)/864e5-10956, K=Math.PI/180, S=x=>Math.sin(x*K), C=x=>Math.cos(x*K);
  const orbit=(N,i,w,a,e,M)=>{M*=K;let E=M;for(let n=0;n<8;n++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));const X=a*(Math.cos(E)-e),Y=a*Math.sqrt(1-e*e)*Math.sin(E),r=Math.hypot(X,Y),v=Math.atan2(Y,X)/K+w;return[r*(C(N)*C(v)-S(N)*S(v)*C(i)),r*(S(N)*C(v)+C(N)*S(v)*C(i))]};
  const sun=orbit(0,0,282.9404+4.70935e-5*D,1,.016709-1.151e-9*D,356.047+.9856002585*D);
  const ven=orbit(76.6799+2.4659e-5*D,3.3946,54.891+1.38374e-5*D,.72333,.006773-1.302e-9*D,48.0052+1.6021302244*D);
  const mar=orbit(49.5574+2.11081e-5*D,1.8497,286.5016+2.92961e-5*D,1.523688,.093405+2.516e-9*D,18.6021+.5240207766*D);
  return[sun,[ven[0]+sun[0],ven[1]+sun[1]],[mar[0]+sun[0],mar[1]+sun[1]]].map(p=>(Math.atan2(p[1],p[0])/K+360)%360);
}
const signs=(y,m,d)=>planets(y,m,d).map(x=>Math.floor(x/30)%12);
// 두 별자리 사이 칸 수(0~6)마다 [점수, 말]
const ASPECT=[[88,'꼭 닮았어요'],[50,'서로 새로워요'],[82,'다정한 친구예요'],[45,'불꽃이 튀어요'],[100,'찰떡같이 맞아요'],[52,'알쏭달쏭해요'],[75,'자석처럼 끌려요']];
function horoscope(a,b){
  const rows=[['성격',a[0],b[0],.4],['애정',a[1],b[1],.2],['끌림',a[1],b[2],.2],['설렘',a[2],b[1],.2]].map(([l,x,y,w])=>{const k=Math.abs(x-y),g=ASPECT[Math.min(k,12-k)];return{l,x,y,p:g[0]*w,t:g[1]}});
  const v=rows.reduce((t,r)=>t+r.p,0);
  return{rows,temp:v<72?42+38*(v-45)/27:80+19*(v-72)/28} // 72점부터 B: 네 줄이 모두 좋으면 반드시 B 이상;
}

let sText='', starAt=0;
const thisYear=new Date().getFullYear(), opt=(a,b,u,step=1)=>{let h='';for(let i=a;step>0?i<=b:i>=b;i+=step)h+=`<option value="${i}">${i}${u}</option>`;return h};
for(const i of[0,1]){$('y'+i).innerHTML='<option value="">년</option>'+opt(thisYear-14,1930,'년',-1);$('m'+i).innerHTML='<option value="">월</option>'+opt(1,12,'월');$('d'+i).innerHTML='<option value="">일</option>'+opt(1,31,'일')}
const clearBirth=()=>{for(const i of['y0','m0','d0','y1','m1','d1'])$(i).value=''};
function birth(i){const y=+$('y'+i).value,m=+$('m'+i).value,d=+$('d'+i).value;if(!y||!m||!d)return null;const t=new Date(y,m-1,d);if(t.getMonth()!==m-1||t.getDate()!==d)return null;mem[i]=[y,m,d];return signs(y,m,d)}
function stage3(){ // 3단계: 밤하늘 별점
  const go=()=>{hearts=[];stars=[null,null];sTemp=tTemp=lTemp=gTemp=oTemp=jTemp=wTemp=cTemp=0;starAt=performance.now();show('star');who();$('temp').hidden=true;$('sEnd').hidden=true;$('birth').hidden=false;
    $('f0').firstChild.textContent=mode==='solo'?names[0]+'의 생년월일':'내 생년월일';$('f1').firstChild.textContent=names[1]+'의 생년월일';$('f1').hidden=mode!=='solo';
    $('bNote').textContent=mode==='duo'?'생일은 이 폰에만 있고, 상대에게는 별자리만 보내요.':'생일은 저장하지 않아요.';
    $('sMsg').textContent=practice?'연습: 1983년 10월 23일과 1979년 5월 23일은 A등급이에요':mode==='solo'?'두 사람이 태어난 날을 골라 주세요':'태어난 날의 별을 찾아볼까요?';kick()};
  view==='mbti'?turn(go):go();
}
const starMsg=t=>$('sMsg').textContent=t;
$('readIt').onclick=()=>{const a=birth(0);
  if(mode==='solo'){const b=birth(1);if(!a||!b)return starMsg('두 사람의 생년월일을 바르게 골라 주세요');stars=[a,b];who();return readStars()}
  if(!a)return starMsg('생년월일을 바르게 골라 주세요');tell({k:'star',s:a});pickStar(mine(),a)};
function pickStar(i,v){stars[i]=v;who();if(stars[0]&&stars[1])readStars();else starMsg(stars[mine()]?`나는 ${SIGN[stars[mine()][0]]}자리! 상대를 기다리고 있어요`:'상대는 별을 찾았어요. 내 생년월일을 골라 주세요')}
const STARB=[[90,'별들이 축하하는 인연이에요'],[80,'별빛이 포근하게 감싸는 사이예요'],[60,'천천히 밝아지는 별빛이에요'],[0,'아직은 서로를 찾아가는 별이에요']];
function readStars(){
  const h=horoscope(...stars),w=STARB.find(x=>h.temp>=x[0])[1];sTemp=h.temp;clearBirth();award(h.temp,2100);
  starMsg(w);$('birth').hidden=true;$('sEnd').hidden=false;
  $('axes3').innerHTML=h.rows.map(x=>`<li><b>${x.l}</b><span>${SIGN[x.x]}·${SIGN[x.y]}, ${x.t}</span><span>+${Math.round(x.p)}</span></li>`).join('');
  const all=[bTemp,mTemp,sTemp].filter(Boolean),avg=all.reduce((t,x)=>t+x,0)/all.length;
  $('total').textContent=sumUp(all,avg);
  sText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(2)}3단계 별점(${SIGN[stars[0][0]]}·${SIGN[stars[1][0]]}자리) ${sTemp.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${w}`;
  heat=(h.temp-36.5)/63.5;heatAt=starAt=performance.now();shown=36.5;count(h.temp);kick();
}
$('next3').onclick=$('reStar').onclick=()=>{tell({k:'next3'});stage3()};
$('restart3').onclick=()=>$('restart').onclick();
$('sSend').onclick=e=>give(sText,e.currentTarget);

/* 밤하늘: 은하수와 잔별은 한 번만 그려 두고, 밝은 별만 매 순간 반짝인다 */
const sky=$('sky'), sg=sky.getContext('2d');let skyBack=null, lights=[], SW=0, SH=0;
const glint=(()=>{const make=(col)=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),G=x.createRadialGradient(80,80,0,80,80,80);G.addColorStop(0,'#fff');G.addColorStop(.06,'#fff');G.addColorStop(.14,col+'cc');G.addColorStop(.4,col+'33');G.addColorStop(1,col+'00');x.fillStyle=G;x.fillRect(0,0,160,160);
  x.globalCompositeOperation='lighter';for(const[a,L,b]of[[0,80,2.4],[Math.PI/2,80,2.4],[Math.PI/4,40,1.4],[-Math.PI/4,40,1.4]]){x.save();x.translate(80,80);x.rotate(a);const g2=x.createLinearGradient(-L,0,L,0);g2.addColorStop(0,col+'00');g2.addColorStop(.5,'#fff');g2.addColorStop(1,col+'00');x.fillStyle=g2;x.beginPath();x.moveTo(-L,0);x.quadraticCurveTo(0,-b,L,0);x.quadraticCurveTo(0,b,-L,0);x.fill();x.restore()}return c};return['#9fc4ff','#ffffff','#ffe0a3','#ffb3c8'].map(make)})();
function skySize(){
  painted=scene;
  const d=Math.min(devicePixelRatio||1,2);SW=innerWidth;SH=innerHeight;if(!SW||!SH)return;sky.width=SW*d;sky.height=SH*d;sg.setTransform(d,0,0,d,0,0);
  skyBack=document.createElement('canvas');skyBack.width=sky.width;skyBack.height=sky.height;const x=skyBack.getContext('2d');x.scale(d,d);if(scene==='day')return paintDay(x);if(scene==='dusk')return paintDusk(x);if(scene==='tarot')return paintRoom(x);if(scene==='moon')return paintPond(x);if(scene==='gua')return paintInk(x);if(scene==='ohaeng')return paintPeaks(x);if(scene==='saju')return paintHall(x);if(scene==='wreath')return paintRiver(x);if(scene==='gauge')return paintRoad(x);
  const G=x.createLinearGradient(0,0,0,SH);G.addColorStop(0,'#04051a');G.addColorStop(.5,'#0c1244');G.addColorStop(.85,'#2a1b62');G.addColorStop(1,'#4d2470');x.fillStyle=G;x.fillRect(0,0,SW,SH);
  const L=Math.hypot(SW,SH);x.save();x.translate(SW*.5,SH*.42);x.rotate(-.95);x.globalCompositeOperation='lighter';
  for(let i=0;i<90;i++){const u=(rnd(i+400)-.5)*L*1.1,v=(rnd(i+500)+rnd(i+600)-1)*L*.1,q=L*(.05+.09*rnd(i+700)),c=['120,140,255','190,130,255','255,150,200','140,200,255'][i%4],g2=x.createRadialGradient(u,v,0,u,v,q);g2.addColorStop(0,`rgba(${c},.075)`);g2.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g2;x.fillRect(u-q,v-q,q*2,q*2)}
  const n=Math.round(SW*SH/190);for(let i=0;i<n;i++){const u=(rnd(i+1e4)-.5)*L*1.1,v=(rnd(i+2e4)+rnd(i+3e4)+rnd(i+4e4)-1.5)*L*.12;x.globalAlpha=.25+.65*rnd(i+5e4);x.fillStyle=['#fff','#cfe0ff','#ffe9c4'][i%3];const z=.35+.65*rnd(i+6e4)**3;x.fillRect(u,v,z*1.5,z*1.5)}x.restore();
  for(let i=0,m=Math.round(SW*SH/420);i<m;i++){x.globalAlpha=.35+.65*rnd(i+7e4);x.fillStyle=['#fff','#bcd2ff','#ffe3b0','#ffc9dc'][i%4];x.beginPath();x.arc(rnd(i+8e4)*SW,rnd(i+9e4)*SH,.35+1*rnd(i+1.1e5)**3,0,7);x.fill()}
  lights=Array.from({length:Math.round(clamp(SW*SH/2600,90,300))},(_,i)=>({x:rnd(i+1.2e5)*SW,y:rnd(i+1.3e5)*SH,s:i%11===0?30+30*rnd(i+1.4e5):7+13*rnd(i+1.4e5)**2,c:i%4,w:.9+2.6*rnd(i+1.5e5),p:rnd(i+1.6e5)*6.3}));
}
function drawSky(now){
  if(SW!==innerWidth||SH!==innerHeight||painted!==scene)skySize();if(!skyBack)return;
  sg.globalCompositeOperation='source-over';sg.globalAlpha=1;sg.drawImage(skyBack,0,0,SW,SH);if(scene==='day')return liveDay(now);if(scene==='dusk')return liveDusk(now);if(scene==='tarot')return liveRoom(now);if(scene==='moon')return livePond(now);if(scene==='gua')return liveInk(now);if(scene==='ohaeng')return livePeaks(now);if(scene==='saju')return liveHall(now);if(scene==='wreath')return liveRiver(now);if(scene==='gauge')return liveRoad(now);sg.globalCompositeOperation='lighter';
  for(const l of lights){const u=calm?.8:.5+.5*Math.sin(now/1000*l.w+l.p),b=.35+.65*u*u,z=l.s*(.7+.5*b);sg.globalAlpha=l.y>SH*.5?b*.5:b;sg.drawImage(glint[l.c],l.x-z,l.y-z,z*2,z*2)}
  if(!calm)for(let k=0;k<2;k++){const T=2600+1900*k,n=Math.floor(now/T),u=(now%T)/900;if(u>1)continue;const X=(.25+.9*rnd(n*7+k))*SW,Y=SH*.45*rnd(n*13+k),d=SW*.75*u,x=X-d,y=Y+d*.55,q=SW*.24*Math.sin(u*Math.PI),G=sg.createLinearGradient(x,y,x+q,y-q*.55);G.addColorStop(0,'#fff');G.addColorStop(1,'rgba(160,190,255,0)');sg.globalAlpha=Math.sin(u*Math.PI);sg.strokeStyle=G;sg.lineWidth=2.4;sg.lineCap='round';sg.beginPath();sg.moveTo(x,y);sg.lineTo(x+q,y-q*.55);sg.stroke();sg.drawImage(glint[1],x-16,y-16,32,32)}
}
var scene, painted;
function setScene(n){scene=n;const m=document.querySelector('main');for(const c of['day','dusk','night','tarot','moon','gua','ohaeng','saju','wreath','gauge'])document.documentElement.classList.toggle(c,c===n);m.classList.toggle('base',!n);m.classList.toggle('form',!n);m.classList.toggle('wreath',n==='wreath');m.classList.toggle('gauge',n==='gauge');m.classList.toggle('night',n==='gauge'||n==='wreath'||n==='night'||n==='tarot'||n==='moon');m.classList.toggle('moon',n==='moon');m.classList.toggle('gua',n==='gua');m.classList.toggle('ohaeng',n==='ohaeng');m.classList.toggle('saju',n==='saju');m.classList.toggle('tarot',n==='tarot');document.querySelector('meta[name=theme-color]').content={day:'#8fcfff',dusk:'#ff8a70',night:'#04051a',tarot:'#1a0826',moon:'#041a2c',gua:'#f5dfc6',ohaeng:'#2f8f9a',saju:'#134f48',wreath:'#141a4a',gauge:'#0a0a28'}[n]||'#5b1b5e'}
/* 1단계 낮: 벚꽃 날리는 봄 언덕 / 2단계 노을: 김이 오르는 온천. 멈춘 풍경은 한 번만 그린다 */
const grad=(x,y0,y1,...c)=>{const G=x.createLinearGradient(0,y0,0,y1);c.forEach(([o,k])=>G.addColorStop(o,k));return G};
function ridge(x,base,amp,seed,col,n=7){x.fillStyle=col;x.beginPath();x.moveTo(-9,SH);let px=-20,py=base-amp*rnd(seed);x.lineTo(px,py);for(let i=1;i<=n;i++){const X=-20+(SW+40)*i/n,Y=base-amp*rnd(seed+i);x.quadraticCurveTo(px,py,(px+X)/2,(py+Y)/2);px=X;py=Y}x.lineTo(px,py);x.lineTo(SW+9,SH);x.fill()}
function flower(x,X,Y,z,a,col){x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=col;for(let i=0;i<5;i++){x.rotate(1.2566);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-z*.62,-z*.45,-z*.42,-z*1.08,-z*.1,-z);x.lineTo(0,-z*.86);x.lineTo(z*.1,-z);x.bezierCurveTo(z*.42,-z*1.08,z*.62,-z*.45,0,0);x.fill()}x.fillStyle='#e5517c';x.beginPath();x.arc(0,0,z*.2,0,7);x.fill();x.fillStyle='#ffe08a';for(let i=0;i<5;i++){x.rotate(1.2566);x.beginPath();x.arc(0,-z*.36,z*.07,0,7);x.fill()}x.restore()}
function paintDay(x){
  x.fillStyle=grad(x,0,SH*.55,[0,'#7cc8ff'],[.55,'#bfe5ff'],[1,'#ffeaf0']);x.fillRect(0,0,SW,SH);
  const G=x.createRadialGradient(SW*.5,SH*.2,0,SW*.5,SH*.2,SW*.75);G.addColorStop(0,'rgba(255,255,240,.85)');G.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=G;x.fillRect(0,0,SW,SH);
  for(const[X,Y,k]of[[.2,.3,1],[.86,.25,1.15],[.55,.09,.8]]){x.fillStyle='rgba(255,255,255,.9)';for(const[a,b,c]of[[-.13,.012,.05],[-.05,-.01,.075],[.05,-.002,.062],[.13,.014,.042]]){x.beginPath();x.arc((X+a*k)*SW,Y*SH+b*SW*k,c*SW*k,0,7);x.fill()}x.fillRect((X-.13*k)*SW,Y*SH+.012*SW*k,.26*SW*k,.046*SW*k)}
  ridge(x,SH*.46,SH*.07,31,'#b9dccb');ridge(x,SH*.5,SH*.06,52,'#a5d3a9');
  // 멀리 보이는 벚나무
  for(let i=0;i<13;i++){const X=(i+.5+.5*(rnd(i+3)-.5))/13*SW,z=SW*(.035+.03*rnd(i+8)),Y=SH*(.475+.012*rnd(i));x.fillStyle='#8d5a56';x.fillRect(X-z*.09,Y,z*.18,z*1.1);for(let k=0;k<6;k++){x.fillStyle=['#ffc1d3','#ffaac4','#ffd6e2'][k%3];x.beginPath();x.arc(X+(rnd(i*7+k)-.5)*z*1.5,Y-z*.35+(rnd(i*9+k)-.5)*z*.9,z*.55,0,7);x.fill()}}
  x.fillStyle=grad(x,SH*.5,SH,[0,'#bfe0ac'],[.22,'#dcefcd'],[.5,'#fff0f2'],[1,'#ffdbe6']);x.beginPath();x.moveTo(0,SH*.525);x.quadraticCurveTo(SW*.3,SH*.495,SW*.6,SH*.518);x.quadraticCurveTo(SW*.85,SH*.535,SW,SH*.51);x.lineTo(SW,SH);x.lineTo(0,SH);x.fill();
  for(let i=0;i<110;i++){x.globalAlpha=.55;x.fillStyle=['#ffb3c9','#ffc9d8','#fff'][i%3];x.beginPath();x.ellipse(rnd(i+40)*SW,SH*(.53+.47*rnd(i+240)**.8),3.2,1.7,rnd(i+90)*3,0,7);x.fill()}x.globalAlpha=1;
  // 양쪽 위에서 드리운 벚꽃 가지
  x.lineCap='round';for(const[m,q]of[[1,1],[-1,.86]]){x.save();if(m<0){x.translate(SW,0);x.scale(-1,1)}const L=Math.min(SW,SH*.62)*q,twigs=[[[-.04,.02],[.16,.05],[.3,.13],[.42,.12]],[[.12,.045],[.17,.15],[.13,.27],[.17,.38]],[[-.04,.16],[.03,.26],[.02,.4],[.07,.52]],[[.24,.09],[.3,.05],[.38,.03],[.5,.035]]];
    twigs.forEach((t,n)=>{const P=t.map(([a,b])=>[a*L,b*L]);x.strokeStyle='#6b4038';x.lineWidth=L*(n?.011:.019);x.beginPath();x.moveTo(...P[0]);x.bezierCurveTo(...P[1],...P[2],...P[3]);x.stroke();
      for(let i=0;i<30;i++){const u=.12+.88*(i/29),v=1-u,X=v*v*v*P[0][0]+3*v*v*u*P[1][0]+3*v*u*u*P[2][0]+u*u*u*P[3][0],Y=v*v*v*P[0][1]+3*v*v*u*P[1][1]+3*v*u*u*P[2][1]+u*u*u*P[3][1],k=i+n*50+m*7+200;flower(x,X+(rnd(k)-.5)*L*.085,Y+(rnd(k+500)-.5)*L*.085,L*(.018+.02*rnd(k+900)),rnd(k+70)*6,['#ffd9e5','#ffc0d4','#fff0f4','#ffaec8'][i%4])}});x.restore()}
}
function paintDusk(x){
  x.fillStyle=grad(x,0,SH*.5,[0,'#f0637a'],[.35,'#ff8f6c'],[.72,'#ffc07c'],[1,'#ffe6a6']);x.fillRect(0,0,SW,SH);
  const X=SW*.5,Y=SH*.36,q=Math.min(SW*.36,SH*.2),G=x.createRadialGradient(X,Y,q*.6,X,Y,SW*.95);G.addColorStop(0,'rgba(255,246,196,.95)');G.addColorStop(1,'rgba(255,190,120,0)');x.fillStyle=G;x.fillRect(0,0,SW,SH*.5);x.fillStyle='#fff3bf';x.beginPath();x.arc(X,Y,q,0,7);x.fill();
  for(let i=0;i<7;i++){const y=SH*(.07+.045*i),w=SW*(.3+.4*rnd(i+61)),X=SW*(rnd(i+71)*1.2-.3);x.fillStyle=i%2?'rgba(255,214,190,.6)':'rgba(214,72,112,.28)';x.beginPath();x.ellipse(X+w/2,y,w/2,SH*.006+4*rnd(i),0,0,7);x.fill()}
  // 가운데가 트인 산
  for(const[c,h,k]of[['#d98495',.13,.42],['#b45f84',.105,.33],['#8a4274',.075,.24]])for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}const b=SH*.475,H=SH*h*(m?1.12:1);x.fillStyle=c;x.beginPath();x.moveTo(-9,b+4);x.lineTo(-9,b-H*.8);x.quadraticCurveTo(SW*k*.25,b-H*1.35,SW*k*.5,b-H*.72);x.quadraticCurveTo(SW*k*.75,b-H*.5,SW*k*1.25,b+4);x.fill();x.restore()}
  x.fillStyle=grad(x,SH*.47,SH,[0,'#ffbf8a'],[.12,'#ffd9b4'],[.4,'#ffeadd'],[1,'#ffd8d2']);x.fillRect(0,SH*.472,SW,SH);
  for(let i=0;i<16;i++){const u=i/16,w=q*(1.5-.8*u)*(.5+.6*rnd(i+5));x.fillStyle=`rgba(255,250,214,${.8-.6*u})`;x.beginPath();x.ellipse(X+(rnd(i+15)-.5)*q*.5,SH*(.482+.13*u),w*.5,2.2+u*2,0,0,7);x.fill()}
  // 온천 바위
  for(let i=0;i<16;i++){const m=i%2,u=(i>>1)/7,X=(m?1-u*.26:u*.26)*SW+(m?6:-6),z=SW*(.075-.045*u)*(1+.3*rnd(i+4)),Y=SH*.487+(1-u)*SH*.014;x.fillStyle='#6d4660';x.beginPath();x.ellipse(X,Y,z,z*.62,0,0,7);x.fill();x.fillStyle='#93647b';x.beginPath();x.ellipse(X+(m?-1:1)*z*.16,Y-z*.16,z*.7,z*.36,0,0,7);x.fill();x.fillStyle='rgba(255,225,190,.55)';x.beginPath();x.ellipse(X+(m?-1:1)*z*.34,Y-z*.28,z*.3,z*.12,0,0,7);x.fill()}
}
function paintRoom(x){ // 4단계: 촛불 켜진 점술 방
  x.fillStyle=grad(x,0,SH*.5,[0,'#1c0a35'],[1,'#4a1a5e']);x.fillRect(0,0,SW,SH);
  const G=x.createRadialGradient(SW/2,SH*.27,0,SW/2,SH*.27,SW*.8);G.addColorStop(0,'rgba(255,170,120,.42)');G.addColorStop(1,'rgba(120,40,140,0)');x.fillStyle=G;x.fillRect(0,0,SW,SH);
  x.strokeStyle='rgba(255,215,106,.34)';x.fillStyle='rgba(255,215,106,.5)';x.lineWidth=1.5;const cX=SW/2,cY=SH*.25,q=Math.min(SW*.44,SH*.22);for(const k of[1,.9]){x.beginPath();x.arc(cX,cY,q*k,0,7);x.stroke()}for(let i=0;i<24;i++){const a=i/24*6.2832;x.beginPath();x.moveTo(cX+Math.cos(a)*q*.9,cY+Math.sin(a)*q*.9);x.lineTo(cX+Math.cos(a)*q,cY+Math.sin(a)*q);x.stroke();if(i%2){x.beginPath();x.arc(cX+Math.cos(a)*q*1.08,cY+Math.sin(a)*q*1.08,2.2,0,7);x.fill()}}
  // 휘장
  for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}for(let i=0;i<5;i++){const a=SW*.052*i,b=SW*.052*(i+1),f=(5-i)/5;const g2=x.createLinearGradient(a,0,b,0);g2.addColorStop(0,'#5a0f45');g2.addColorStop(.5,'#b02868');g2.addColorStop(1,'#4a0c3c');x.fillStyle=g2;x.beginPath();x.moveTo(a*1.35,0);x.lineTo(b*1.35+1,0);x.bezierCurveTo(b*1.2,SH*.2,b*.45,SH*.3,b*.5,SH*.37);x.bezierCurveTo(b*.55,SH*.45,b*.8,SH*.5,b*.85+1,SH*.56);x.lineTo(a*.85,SH*.56);x.bezierCurveTo(a*.8,SH*.5,a*.55,SH*.45,a*.5,SH*.37);x.bezierCurveTo(a*.45,SH*.3,a*1.2,SH*.2,a*1.35,0);x.fill()}
    x.fillStyle='#ffd76a';x.beginPath();x.roundRect(-4,SH*.362,SW*.15,SH*.014,4);x.fill();x.restore()}
  const n=5;for(let i=0;i<n;i++){const a=SW*i/n,b=SW*(i+1)/n,g2=x.createLinearGradient(a,0,b,0);g2.addColorStop(0,'#6a1250');g2.addColorStop(.5,'#c23474');g2.addColorStop(1,'#6a1250');x.fillStyle=g2;x.beginPath();x.moveTo(a,0);x.lineTo(b,0);x.quadraticCurveTo((a+b)/2,SH*.15,a,0);x.fill();x.strokeStyle='#ffd76a';x.lineWidth=2.5;x.beginPath();x.moveTo(b,0);x.quadraticCurveTo((a+b)/2,SH*.15,a,0);x.stroke()}
  // 벨벳 탁자
  x.fillStyle=grad(x,SH*.45,SH,[0,'#7a1f6a'],[.14,'#551658'],[.6,'#34103f'],[1,'#1f0a2b']);x.beginPath();x.moveTo(0,SH*.485);x.quadraticCurveTo(SW/2,SH*.435,SW,SH*.485);x.lineTo(SW,SH);x.lineTo(0,SH);x.fill();x.strokeStyle='#ffd76a';x.lineWidth=3;x.beginPath();x.moveTo(0,SH*.485);x.quadraticCurveTo(SW/2,SH*.435,SW,SH*.485);x.stroke();x.lineWidth=1;x.globalAlpha=.6;x.beginPath();x.moveTo(0,SH*.497);x.quadraticCurveTo(SW/2,SH*.447,SW,SH*.497);x.stroke();x.globalAlpha=1;
  // 초
  for(const[X,Y,h]of CANDLE()){const w=Math.min(SW*.05,24);x.fillStyle='rgba(20,5,30,.45)';x.beginPath();x.ellipse(X+3,Y+2,w*.95,w*.28,0,0,7);x.fill();x.fillStyle='#d9a63a';x.beginPath();x.ellipse(X,Y,w*.85,w*.26,0,0,7);x.fill();const g2=x.createLinearGradient(X-w/2,0,X+w/2,0);g2.addColorStop(0,'#fff0d8');g2.addColorStop(.6,'#ffe0b8');g2.addColorStop(1,'#d9a588');x.fillStyle=g2;x.beginPath();x.roundRect(X-w/2,Y-h,w,h,4);x.fill();x.beginPath();x.ellipse(X-w*.3,Y-h*.72,w*.16,h*.24,0,0,7);x.fill();x.fillStyle='#ffd0a0';x.beginPath();x.ellipse(X,Y-h,w/2,w*.15,0,0,7);x.fill()}
}
const CANDLE=()=>[[SW*.085,SH*.488,SH*.075],[SW*.2,SH*.482,SH*.045],[SW*.915,SH*.488,SH*.085],[SW*.8,SH*.482,SH*.05]];
function liveRoom(now){const t=calm?3:now/1000;
  CANDLE().forEach(([X,Y,h],i)=>{const w=Math.min(SW*.05,24),b=1+.08*Math.sin(t*9+i*2)+.05*Math.sin(t*23+i),y=Y-h-2,lean=Math.sin(t*3.1+i)*w*.12;sg.globalCompositeOperation='lighter';const G=sg.createRadialGradient(X,y-w*.6,0,X,y-w*.6,w*4.6*b);G.addColorStop(0,'rgba(255,190,90,.62)');G.addColorStop(1,'rgba(255,120,60,0)');sg.fillStyle=G;sg.fillRect(X-w*5,y-w*5.6,w*10,w*10);sg.globalCompositeOperation='source-over';
    for(const[k,c]of[[1,'#ff9a2e'],[.68,'#ffd75a'],[.36,'#fffbe0']]){const z=w*1.25*k*b;sg.fillStyle=c;sg.beginPath();sg.moveTo(X,y);sg.bezierCurveTo(X-w*.5*k,y-z*.2,X-w*.32*k,y-z*.8,X+lean*k,y-z*1.35);sg.bezierCurveTo(X+w*.32*k,y-z*.8,X+w*.5*k,y-z*.2,X,y);sg.fill()}});
  sg.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const u=frac(rnd(i+800)+t*(.012+.02*rnd(i+810))),X=(rnd(i+820)+.03*Math.sin(t*.7+i))*SW,Y=SH*(1-u),z=3+7*rnd(i+830)**2;sg.globalAlpha=Math.sin(u*Math.PI)*(.35+.65*Math.sin(t*2+i)**2)*(Y>SH*.5?.45:.9);sg.drawImage(glint[i%5?2:3],X-z,Y-z,z*2,z*2)}sg.globalAlpha=1;sg.globalCompositeOperation='source-over'}
function lotus(x,X,Y,z,open=1){x.save();x.translate(X,Y);for(const[n,k,c]of[[4,1,'#d8568c'],[3,.86,'#ff8db4'],[2,.66,'#ffc2d6']])for(let i=0;i<n;i++){const a=(n>1?(i/(n-1)-.5)*2.2:0)*open;x.save();x.rotate(a);x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-z*.42*k,-z*.35*k,-z*.26*k,-z*.85*k,0,-z*k);x.bezierCurveTo(z*.26*k,-z*.85*k,z*.42*k,-z*.35*k,0,0);x.fill();x.restore()}x.restore()}
function paintPond(x){ // 5단계: 보름달이 비친 연꽃 연못
  const hz=SH*.45;x.fillStyle=grad(x,0,hz,[0,'#03132a'],[.6,'#0b3f5e'],[1,'#2b7f8c']);x.fillRect(0,0,SW,SH);
  for(let i=0;i<120;i++){x.globalAlpha=.25+.6*rnd(i+1500);x.fillStyle='#e9fbff';x.beginPath();x.arc(rnd(i+1600)*SW,rnd(i+1700)*hz*.85,.4+.9*rnd(i+1800)**2,0,7);x.fill()}x.globalAlpha=1;
  const X=SW/2,Y=SH*.255,q=Math.min(SW*.45,SH*.225),G=x.createRadialGradient(X,Y,q*.7,X,Y,q*2.4);G.addColorStop(0,'rgba(255,244,200,.6)');G.addColorStop(.35,'rgba(170,230,230,.24)');G.addColorStop(1,'rgba(120,200,220,0)');x.fillStyle=G;x.fillRect(0,0,SW,SH);
  const M=x.createRadialGradient(X-q*.3,Y-q*.35,q*.1,X,Y,q);M.addColorStop(0,'#fffbe6');M.addColorStop(.75,'#ffeeba');M.addColorStop(1,'#f0cf8e');x.fillStyle=M;x.beginPath();x.arc(X,Y,q,0,7);x.fill();x.save();x.clip();for(let i=0;i<15;i++){const a=rnd(i+1900)*6.3,d=q*Math.sqrt(rnd(i+1910))*.92,z=q*(.05+.15*rnd(i+1920)**2);x.fillStyle='rgba(205,165,105,.3)';x.beginPath();x.arc(X+Math.cos(a)*d,Y+Math.sin(a)*d,z,0,7);x.fill();x.fillStyle='rgba(255,250,225,.45)';x.beginPath();x.arc(X+Math.cos(a)*d+z*.18,Y+Math.sin(a)*d+z*.2,z*.8,0,7);x.fill()}x.restore();
  for(const[a,b,w,k]of[[.02,.1,.5,.34],[.6,.17,.48,.28],[.1,.36,.36,.22]]){x.fillStyle=`rgba(160,215,225,${k})`;x.beginPath();x.ellipse((a+w/2)*SW,b*SH,w*SW/2,SH*.008,0,0,7);x.fill()}
  // 물가 언덕과 인도풍 정자 그림자
  for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}const u=Math.min(SW,SH*.6);x.fillStyle='#0a3148';x.beginPath();x.moveTo(-5,hz+3);x.lineTo(-5,hz-u*.09);x.quadraticCurveTo(u*.18,hz-u*.13,u*.42,hz+3);x.fill();x.fillStyle='#051d30';
    const X=u*.115,b=hz-u*.02,z=u*(m?.15:.18);x.fillRect(X-z*.62,b-z*.1,z*1.24,z*.24);for(let i=-2;i<=2;i++)x.fillRect(X+i*z*.24-z*.03,b-z*.75,z*.06,z*.7);for(let i=-2;i<2;i++){x.beginPath();x.moveTo(X+i*z*.24,b-z*.5);x.quadraticCurveTo(X+i*z*.24+z*.02,b-z*.68,X+(i+.5)*z*.24,b-z*.74);x.quadraticCurveTo(X+(i+1)*z*.24-z*.02,b-z*.68,X+(i+1)*z*.24,b-z*.5);x.lineTo(X+(i+1)*z*.24,b-z*.8);x.lineTo(X+i*z*.24,b-z*.8);x.fill()}
    x.fillRect(X-z*.62,b-z*.84,z*1.24,z*.1);for(const[o,k]of[[0,1],[-.47,.36],[.47,.36]]){const c=X+o*z,h=z*k,t=b-z*.83;x.beginPath();x.moveTo(c-h*.36,t);x.bezierCurveTo(c-h*.58,t-h*.32,c-h*.2,t-h*.58,c,t-h*.78);x.bezierCurveTo(c+h*.2,t-h*.58,c+h*.58,t-h*.32,c+h*.36,t);x.fill();x.fillRect(c-1,t-h*.95,2,h*.25)}x.restore()}
  x.fillStyle=grad(x,hz,SH,[0,'#2f8791'],[.1,'#155a74'],[.45,'#0a3a55'],[1,'#052238']);x.fillRect(0,hz,SW,SH);
  for(let i=0;i<22;i++){const u=i/22,w=q*(1.5-.95*u)*(.5+.6*rnd(i+1950));x.fillStyle=`rgba(255,240,190,${.62*(1-u)**1.4})`;x.beginPath();x.ellipse(X+(rnd(i+1960)-.5)*q*.45,hz+4+SH*.2*u,w*.5,1.6+u*1.8,0,0,7);x.fill()}
  // 연잎과 연꽃
  for(const[a,b,k,f]of[[.07,.49,.7,1],[.22,.475,.45,0],[.93,.5,.8,1],[.79,.478,.5,1],[.02,.56,1,0],[.98,.585,1.05,1],[.05,.985,1.5,1],[.95,.99,1.4,0]]){const X=a*SW,Y=b*SH,z=Math.min(SW*.1,46)*k;x.fillStyle='rgba(2,20,34,.4)';x.beginPath();x.ellipse(X+3,Y+4,z,z*.36,0,0,7);x.fill();x.fillStyle='#1f7a62';x.beginPath();x.moveTo(X,Y);x.ellipse(X,Y,z,z*.36,0,.35,6.1);x.fill();x.strokeStyle='rgba(140,225,180,.45)';x.lineWidth=1;for(let i=0;i<7;i++){const t=.6+i*.8;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(t)*z*.88,Y+Math.sin(t)*z*.32);x.stroke()}if(f)lotus(x,X-z*.1,Y-z*.02,z*.72)}
}
function livePond(now){const t=calm?4:now/1000,hz=SH*.45;
  sg.lineCap='round';for(let i=0;i<24;i++){const u=rnd(i+2000),y=hz+(SH-hz)*(.03+.95*u),w=SW*(.05+.15*rnd(i+2010)),X=frac(rnd(i+2020)+t*.005*(i%2?1:-1))*SW,c=Math.max(0,1-Math.abs(X-SW/2)/(SW*.4));sg.globalAlpha=(.12+.4*c)*(.4+.6*Math.sin(t*1.2+i*2)**2);sg.strokeStyle=c>.35?'#ffeeb8':'#9fe0e6';sg.lineWidth=1.4+1.2*u;sg.beginPath();sg.moveTo(X-w/2,y);sg.quadraticCurveTo(X,y+3*Math.sin(t*1.5+i),X+w/2,y);sg.stroke()}
  for(let i=0;i<3;i++){const u=frac(t*.16+i/3),X=[.27,.7,.45][i]*SW,Y=[.56,.62,.8][i]*SH;sg.globalAlpha=.4*(1-u);sg.strokeStyle='#c8f4f4';sg.lineWidth=1.4;sg.beginPath();sg.ellipse(X,Y,SW*.13*u+2,SW*.045*u+1,0,0,7);sg.stroke()}
  sg.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const X=(rnd(i+2030)+.06*Math.sin(t*.45+i*1.7)+.03*Math.sin(t*1.1+i))*SW,Y=(.22+.7*rnd(i+2040)+.03*Math.sin(t*.7+i*2.3))*SH,b=Math.max(0,Math.sin(t*(.8+rnd(i))+i*2))**2,z=6+8*rnd(i+2050);sg.globalAlpha=b*(Y>SH*.5?.6:1);sg.drawImage(glint[2],X-z,Y-z,z*2,z*2)}sg.globalCompositeOperation='source-over';sg.globalAlpha=1}
function paintInk(x){ // 6단계: 해 뜨는 수묵 산수화
  x.fillStyle=grad(x,0,SH,[0,'#f1d9bd'],[.22,'#f8e6cd'],[.5,'#f6ecd9'],[1,'#f1e4cb']);x.fillRect(0,0,SW,SH);
  const X=SW*.5,Y=SH*.235,q=Math.min(SW*.37,SH*.185),G=x.createRadialGradient(X,Y,q*.8,X,Y,q*2.3);G.addColorStop(0,'rgba(240,96,60,.42)');G.addColorStop(1,'rgba(250,190,130,0)');x.fillStyle=G;x.fillRect(0,0,SW,SH);const S=x.createLinearGradient(0,Y-q,0,Y+q);S.addColorStop(0,'#e2462f');S.addColorStop(1,'#f49a66');x.fillStyle=S;x.beginPath();x.arc(X,Y,q,0,7);x.fill();
  for(let i=0;i<9;i++){const y=SH*(.09+.036*i),w=SW*(.22+.35*rnd(i+3001));x.fillStyle=`rgba(255,246,228,${.35+.3*rnd(i+3011)})`;x.beginPath();x.ellipse(SW*rnd(i+3021),y,w/2,3+5*rnd(i+3031),0,0,7);x.fill()}
  // 먹의 농담이 다른 봉우리: 아래로 갈수록 안개에 잠긴다
  const peaks=(base,h,seed,col,n)=>{x.beginPath();x.moveTo(-9,base+60);for(let i=0;i<=n;i++){const a=(i-.5)/n*SW*1.1-SW*.05,b=i/n*SW*1.1-SW*.05,side=.45+1.1*Math.abs(i/n-.5)*2*(.6+.4*rnd(seed+i)),t=base-h*side*(.75+.45*rnd(seed+i+40));x.bezierCurveTo(a-SW*.02,t+h*.5,b-SW*.055,t+h*.02,b,t);x.bezierCurveTo(b+SW*.03,t+h*.08,b+SW*.035,t+h*.42,b+SW*.06,t+h*.55)}x.lineTo(SW+9,base+60);x.closePath();const g2=x.createLinearGradient(0,base-h*1.3,0,base+20);g2.addColorStop(0,col);g2.addColorStop(1,'rgba(246,236,217,0)');x.fillStyle=g2;x.fill()};
  peaks(SH*.43,SH*.15,3100,'rgba(120,132,140,.55)',5);peaks(SH*.47,SH*.14,3200,'rgba(72,84,94,.7)',4);peaks(SH*.51,SH*.115,3300,'rgba(38,46,54,.82)',3);
  // 소나무 가지
  x.lineCap='round';for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}const u=Math.min(SW,SH*.6)*(m?.78:1);x.strokeStyle='#2c2621';for(const[a,b,c,d,w]of[[[-.02,.2],[.08,.17],[.13,.23],[.27,.2],.02],[[.1,.19],[.13,.13],[.18,.14],[.22,.11],.011],[[.05,.19],[.09,.27],[.13,.28],[.18,.31],.011]]){x.lineWidth=u*w;x.beginPath();x.moveTo(a[0]*u,a[1]*u);x.bezierCurveTo(b[0]*u,b[1]*u,c[0]*u,c[1]*u,d[0]*u,d[1]*u);x.stroke()}
    for(const[a,b,k]of[[.27,.19,1],[.2,.185,.9],[.22,.105,1],[.15,.12,.8],[.18,.3,1],[.11,.27,.8],[.05,.17,.9]])for(let i=0;i<34;i++){const t=Math.PI*(1.02+.96*i/33),z=u*.062*k*(.75+.4*rnd(i+a*900));x.strokeStyle=i%3?'rgba(34,62,52,.8)':'rgba(70,104,78,.75)';x.lineWidth=1.3;x.beginPath();x.moveTo(a*u,b*u);x.lineTo(a*u+Math.cos(t)*z*1.35,b*u+Math.sin(t)*z*.8);x.stroke()}x.restore()}
  x.fillStyle=grad(x,SH*.42,SH*.62,[0,'rgba(248,240,224,0)'],[1,'rgba(248,240,224,.92)']);x.fillRect(0,SH*.42,SW,SH);
  for(let i=0;i<500;i++){x.fillStyle=i%2?'rgba(140,110,70,.07)':'rgba(255,255,255,.22)';x.fillRect(rnd(i+3400)*SW,rnd(i+3500)*SH,2+14*rnd(i+3600),1)}
  // 붉은 낙관 대신 아래쪽 대나무
  for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}for(let k=0;k<2;k++){const X=SW*(.025+.05*k),top=SH*(.7+.07*k);x.strokeStyle='rgba(60,84,70,.3)';x.lineWidth=6-k*1.5;for(let y=SH;y>top;y-=SH*.062){x.beginPath();x.moveTo(X,y);x.lineTo(X+1.5,y-SH*.057);x.stroke()}x.fillStyle='rgba(60,84,70,.32)';for(let i=0;i<7;i++){const y=top+SH*.035*i,a=-.5+1.5*rnd(i+k*9+3700);x.save();x.translate(X+2,y);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(SW*.05,-5,SW*.115,0);x.quadraticCurveTo(SW*.05,5,0,0);x.fill();x.restore()}}x.restore()}
}
function crane(X,Y,z,f,dir){sg.save();sg.translate(X,Y);sg.scale(z*dir,z);sg.lineCap='round';sg.fillStyle='#fffdf8';sg.strokeStyle='rgba(60,60,66,.55)';sg.lineWidth=.03;for(const s of[.75,1]){const y=-f*.75*s;sg.beginPath();sg.moveTo(-.25,0);sg.quadraticCurveTo(-.3,y*.8,-.05-.35*s,y-.1);sg.quadraticCurveTo(.12,y*.55,.25,0);sg.fill();sg.stroke();sg.fillStyle='#26262b';sg.beginPath();sg.moveTo(-.05-.35*s,y-.1);sg.lineTo(-.27,y*.62);sg.lineTo(-.14,y*.7);sg.fill();sg.fillStyle='#fffdf8'}
  sg.beginPath();sg.ellipse(0,.02,.34,.11,0,0,7);sg.fill();sg.stroke();sg.strokeStyle='#26262b';sg.lineWidth=.035;sg.beginPath();sg.moveTo(-.3,.03);sg.lineTo(-.72,.1);sg.stroke();sg.lineWidth=.07;sg.beginPath();sg.moveTo(.3,0);sg.quadraticCurveTo(.5,-.02,.66,-.06);sg.stroke();sg.fillStyle='#fffdf8';sg.beginPath();sg.arc(.68,-.07,.05,0,7);sg.fill();sg.fillStyle='#e2302a';sg.beginPath();sg.arc(.68,-.105,.03,0,7);sg.fill();sg.strokeStyle='#b67a1c';sg.lineWidth=.025;sg.beginPath();sg.moveTo(.72,-.06);sg.lineTo(.86,-.04);sg.stroke();sg.restore()}
function liveInk(now){const t=calm?6:now/1000;
  for(let i=0;i<9;i++){const u=frac(rnd(i+3800)+t*.008*(i%2?1:-1)),q=SW*(.28+.3*rnd(i+3810));sg.globalAlpha=.55;sg.drawImage(mist,u*(SW+2*q)-2*q+q*.0,SH*(.36+.17*rnd(i+3820))-q*.2,q*2,q*.42)}sg.globalAlpha=1;
  for(const[i,v,y,z]of[[0,.03,.13,.085],[1,.024,.2,.06],[2,.027,.165,.05]]){const u=frac(t*v+i*.31),d=i===1?-1:1;crane(d>0?u*(SW*1.3)-SW*.15:SW*1.15-u*SW*1.3,SH*(y+.02*Math.sin(t*.7+i)),SW*z,Math.sin(t*4.2+i*2),d)}
  for(let i=0;i<14;i++){const u=frac(rnd(i+3900)+t*(.02+.015*rnd(i))),X=frac(rnd(i+3910)+.05*Math.sin(t*.6+i))*SW;sg.globalAlpha=.5*Math.sin(u*Math.PI);sg.fillStyle='#d9a02e';sg.beginPath();sg.arc(X,SH*(1-u*.7),1.6+1.4*rnd(i+3920),0,7);sg.fill()}sg.globalAlpha=1}
function paintHall(x){ // 8단계: 네 기둥(사주) 사이로 네 계절이 보이는 누각. 옛 책처럼 오른쪽이 봄
  const hz=SH*.45,B=[[0,.26,'#7f9cc8','#e6eefb'],[.26,.5,'#e08a4e','#ffe6b8'],[.5,.74,'#3f9fc0','#d3f2dc'],[.74,1,'#7fc0ee','#ffe3ec']];
  const M=[['#b9cbe6','#eef4fd'],['#c2502c','#e98b38'],['#2f8a5a','#63b56c'],['#8cc07a','#b8dc94']];
  B.forEach(([a,b,c,d],n)=>{x.save();x.beginPath();x.rect(a*SW,0,(b-a)*SW+1,hz+4);x.clip();x.fillStyle=grad(x,0,hz,[0,c],[1,d]);x.fillRect(a*SW,0,(b-a)*SW+1,hz+4);for(const[k,y,z]of[[0,.29,.10],[1,.36,.09]]){x.fillStyle=M[n][k];x.beginPath();x.moveTo(-9,hz+9);for(let i=0;i<=40;i++){const u=i/40;x.lineTo(u*SW,SH*(y-z*(.45+.55*Math.sin(u*(9+k*4)+k*2+1))*.9))}x.lineTo(SW+9,hz+9);x.fill()}x.restore()});
  // 계절 나무
  const tree=(X,Y,z,cs)=>{x.strokeStyle='#5b3527';x.lineCap='round';x.lineWidth=z*.13;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+z*.1,Y-z*.5,X,Y-z*.95);x.stroke();x.lineWidth=z*.07;for(const m of[-1,1]){x.beginPath();x.moveTo(X,Y-z*.55);x.lineTo(X+m*z*.45,Y-z*1.05);x.stroke()}for(let i=0;i<22;i++){const a=rnd(i+5000)*6.28,q=Math.sqrt(rnd(i+5020))*z*.75;x.fillStyle=cs[i%cs.length];x.beginPath();x.arc(X+Math.cos(a)*q,Y-z*1.3+Math.sin(a)*q*.72,z*(.17+.14*rnd(i+5040)),0,7);x.fill()}};
  const z=Math.min(SW*.12,58);tree(.15*SW,hz,z,['#ffffff','#e3ecfa','#cfdef5']);tree(.375*SW,hz,z,['#e2482a','#f58a2c','#ffc04a']);tree(.625*SW,hz,z,['#2f8f4c','#57b35a','#8fd070']);tree(.86*SW,hz,z,['#ff9fc0','#ffc4d8','#ffe2ec']);
  // 마루와 한지
  x.fillStyle=grad(x,hz,SH,[0,'#c98f5c'],[.05,'#e6bd8a'],[.13,'#f6e3c0'],[.3,'#fbf1dc'],[1,'#f7e8cc']);x.fillRect(0,hz,SW,SH);x.strokeStyle='rgba(120,70,30,.25)';x.lineWidth=1.2;for(let i=0;i<14;i++){const u=i/13;x.beginPath();x.moveTo(u*SW,hz);x.lineTo((u-.5)*SW*1.7+SW/2,hz+SH*.075);x.stroke()}
  // 난간, 네 기둥
  x.fillStyle='#1f7f70';x.fillRect(0,hz-SH*.036,SW,SH*.009);x.fillStyle='#b8352a';x.fillRect(0,hz-SH*.008,SW,SH*.012);for(let i=0;i<=26;i++){x.fillStyle='#1f7f70';x.fillRect(i/26*SW-1.5,hz-SH*.03,3,SH*.024)}
  const w=Math.max(13,Math.min(SW*.042,26));[.03,.262,.738,.97].forEach((u,i)=>{const X=u*SW,G=x.createLinearGradient(X-w/2,0,X+w/2,0);G.addColorStop(0,'#8e2219');G.addColorStop(.35,'#e0523c');G.addColorStop(1,'#8a1f18');x.fillStyle=G;x.fillRect(X-w/2,0,w,hz+SH*.012);x.fillStyle='#d8c8b0';x.beginPath();x.roundRect(X-w*.75,hz+SH*.006,w*1.5,SH*.013,4);x.fill();x.fillStyle='#17695c';x.fillRect(X-w*.62,SH*.092,w*1.24,SH*.02);x.fillStyle='#ffd45a';x.fillRect(X-w*.62,SH*.111,w*1.24,3)});
  // 단청 처마
  const e=SH*.074;x.fillStyle='#134f48';x.fillRect(0,0,SW,e);x.fillStyle='#1d7a6c';x.fillRect(0,e,SW,SH*.021);const n=Math.round(SW/26);for(let i=0;i<n;i++){const X=(i+.5)*SW/n,Y=e+SH*.0105,q=SH*.0085;for(const[c,k]of[['#ffd45a',1],['#e0452f',.76],['#fff3d6',.48],['#2b55c4',.28]]){x.fillStyle=c;x.beginPath();x.arc(X,Y,q*k,0,7);x.fill()}}x.fillStyle='#e0452f';x.fillRect(0,e-2.5,SW,2.5);x.fillStyle='#ffd45a';x.fillRect(0,e+SH*.021,SW,2);
}
function liveHall(now){const t=calm?4:now/1000,hz=SH*.45;
  for(let i=0;i<56;i++){const n=i%4,b=n*.25,v=[.05,.045,.03,.045][n]+.03*rnd(i+5100),y=frac(rnd(i+5110)+t*v),X=(b+.25*frac(rnd(i+5120)+.05*Math.sin(t*.9+i)))*SW,Y=SH*(.1+.4*y);sg.globalAlpha=Math.min(1,(1-y)*5)*.95;
    if(n===0){sg.fillStyle='#fff';sg.beginPath();sg.arc(X,Y,1.4+1.8*rnd(i+5130),0,7);sg.fill()}
    else if(n===2){const k=.5+.5*Math.sin(t*2.4+i);sg.globalAlpha=.35+.6*k;sg.fillStyle='#fff8a8';sg.beginPath();sg.arc(X,SH*(.18+.25*rnd(i+5110))+6*Math.sin(t+i),1.3+1.4*k,0,7);sg.fill()}
    else{sg.save();sg.translate(X,Y);sg.rotate(t*(.8+rnd(i))+i);sg.scale(1,.4+.6*Math.abs(Math.cos(t*1.6+i)));sg.fillStyle=n===1?['#ffb52e','#f0572a'][i>>2&1]:['#ff9fc0','#ffd0de'][i>>2&1];sg.beginPath();sg.ellipse(0,0,4.4,2.7,0,0,7);sg.fill();sg.restore()}}sg.globalAlpha=1;
  // 처마 끝 풍경
  for(const[u,p]of[[.145,0],[.855,1.7]]){const X=u*SW,Y=SH*.097,a=.16*Math.sin(t*1.5+p);sg.save();sg.translate(X,Y);sg.rotate(a);sg.strokeStyle='#7a5a20';sg.lineWidth=1.3;sg.beginPath();sg.moveTo(0,0);sg.lineTo(0,30);sg.stroke();sg.fillStyle='#d9a02e';sg.beginPath();sg.moveTo(-3,7);sg.quadraticCurveTo(-4,14,-7,18);sg.lineTo(7,18);sg.quadraticCurveTo(4,14,3,7);sg.fill();sg.translate(0,30);sg.rotate(a);sg.fillStyle='#e8c25a';sg.beginPath();sg.ellipse(0,4,7,3.4,0,0,7);sg.moveTo(6,4);sg.lineTo(12,0);sg.lineTo(12,8);sg.fill();sg.restore()}}
const ember=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),G=x.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,'rgba(255,240,190,.95)');G.addColorStop(.12,'rgba(255,200,100,.75)');G.addColorStop(.45,'rgba(255,130,50,.24)');G.addColorStop(1,'rgba(255,90,40,0)');x.fillStyle=G;x.fillRect(0,0,128,128);return c})();
function paintRiver(x){ // 9단계: 쿠팔라의 밤, 모닥불과 촛불 강
  const hz=SH*.2;x.fillStyle=grad(x,0,hz,[0,'#141a4a'],[.45,'#3b3378'],[.8,'#a3567f'],[1,'#f39a72']);x.fillRect(0,0,SW,hz+2);
  for(let i=0;i<70;i++){x.globalAlpha=.3+.6*rnd(i+6200);x.fillStyle='#fff6dc';x.beginPath();x.arc(rnd(i+6210)*SW,rnd(i+6220)*hz*.75,.6+1.1*rnd(i+6230),0,7);x.fill()}x.globalAlpha=1;
  for(const[c,y,z,s]of[['#4a3a74',0,.055,5],['#251f55',.006,.045,11]]){x.fillStyle=c;x.beginPath();x.moveTo(0,hz+6);for(let i=0;i<=60;i++){const u=i/60,e=.35+.65*Math.abs(u*2-1);x.lineTo(u*SW,hz+SH*y-SH*z*e*(.55+.45*rnd(i*s+6300)))}x.lineTo(SW,hz+6);x.fill()}
  x.fillStyle=grad(x,hz,SH,[0,'#d9806f'],[.05,'#7f4a80'],[.2,'#2f3578'],[.5,'#18235c'],[1,'#0d1638']);x.fillRect(0,hz,SW,SH);
  // 강둑과 갈대
  for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}x.fillStyle=grad(x,hz,SH*.75,[0,'#2c5a48'],[.4,'#17393f'],[1,'#0f2238']);x.beginPath();x.moveTo(0,hz-SH*.006);x.quadraticCurveTo(SW*.3,hz,SW*.27,hz+SH*.022);x.quadraticCurveTo(SW*.1,hz+SH*.05,SW*.045,hz+SH*.2);x.quadraticCurveTo(SW*.02,SH*.7,0,SH*.78);x.fill();x.lineCap='round';for(let i=0;i<16;i++){const Y=hz+SH*(.09+.034*i),X=SW*.05*(1-i/18)*rnd(i+6400+m*50),h=SH*(.035+.03*rnd(i+6420+m*50));x.strokeStyle=i%2?'#2f7a55':'#1f5b4a';x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+4,Y-h*.6,X+9*(rnd(i+6440)-.2),Y-h);x.stroke();if(i%3===0)x.drawImage(FLO[(i+m)%8===7?2:(i+m)%8],X-5,Y-h*.5,15,15)}x.restore()}
  // 모닥불 둘레에서 손잡고 춤추는 사람들
  const by=hz+SH*.012;x.fillStyle='#1a1440';x.strokeStyle='#1a1440';x.lineWidth=1.8;let last;for(let i=0;i<6;i++){const X=SW*(.055+.035*i+(i>2?.04:0)),h=SH*.03;x.beginPath();x.arc(X,by-h,h*.15,0,7);x.fill();x.beginPath();x.moveTo(X,by-h*.86);x.lineTo(X+h*.24,by);x.lineTo(X-h*.24,by);x.fill();if(last&&i!==3){x.beginPath();x.moveTo(last,by-h*.66);x.quadraticCurveTo((last+X)/2,by-h*.4,X,by-h*.66);x.stroke()}last=X}
}
function liveRiver(now){const t=calm?4:now/1000,hz=SH*.2,fx=SW*.163,fy=hz+SH*.012,b=1+.12*Math.sin(t*9)+.08*Math.sin(t*14.3);
  sg.globalCompositeOperation='lighter';sg.globalAlpha=.5*b;const q=SH*.085;sg.drawImage(ember,fx-q*1.5,fy-q*1.7,q*3,q*3);sg.globalAlpha=1;sg.globalCompositeOperation='source-over';
  for(const[c,k]of[['#f4522a',1],['#ffab2e',.68],['#fff2a8',.36]]){const h=SH*.036*k*b,w=SH*.012*k;sg.fillStyle=c;sg.beginPath();sg.moveTo(fx,fy-h);sg.bezierCurveTo(fx+w*1.6,fy-h*.45,fx+w,fy,fx,fy);sg.bezierCurveTo(fx-w,fy,fx-w*1.6,fy-h*.45,fx+Math.sin(t*7)*w*.3,fy-h);sg.fill()}
  for(let i=0;i<10;i++){const u=frac(t*.4+rnd(i+6500));sg.globalAlpha=1-u;sg.fillStyle='#ffc05a';sg.beginPath();sg.arc(fx+Math.sin(i*2+t)*SW*.03*u,fy-SH*(.03+.09*u),1.4,0,7);sg.fill()}
  // 물비늘
  sg.lineCap='round';for(let i=0;i<34;i++){const u=rnd(i+6510),Y=hz+SH*(.03+.75*u*u),w=SW*(.03+.13*rnd(i+6520))*(.5+u),X=SW*(.14+.72*rnd(i+6530))+Math.sin(t*.5+i)*9;sg.globalAlpha=(.12+.3*Math.sin(t*1.2+i*2)**2)*(1-u*.6);sg.strokeStyle=i%3?'#ffd6a0':'#ff9d88';sg.lineWidth=1.2+u;sg.beginPath();sg.moveTo(X-w/2,Y);sg.quadraticCurveTo(X,Y+2.5,X+w/2,Y);sg.stroke()}
  // 멀리 떠가는 촛불 화관들
  for(let i=0;i<13;i++){const u=frac(rnd(i+6540)+t*.012*(1+rnd(i+6550))),v=u*u,Y=hz+SH*(.03+.78*v),X=SW/2+(rnd(i+6560)-.5)*SW*(.4+.62*Math.min(1,v*2.4))+Math.sin(t*.4+i)*7,z=SW*(.009+.026*v),a=Math.min(1,u*8)*(1-u**6)*(Y>SH*.42?.6:1);sg.globalAlpha=a*.9;sg.fillStyle='#2b7a4c';sg.beginPath();sg.ellipse(X,Y,z,z*.45,0,0,7);sg.fill();for(let k=0;k<7;k++){const c=k/7*6.28;sg.fillStyle=['#ff7d9c','#fff','#ffd042','#7f9cff'][(k+i)%4];sg.beginPath();sg.arc(X+Math.cos(c)*z*.85,Y+Math.sin(c)*z*.38,z*.22,0,7);sg.fill()}sg.globalCompositeOperation='lighter';sg.globalAlpha=a*(.65+.2*Math.sin(t*8+i*2));sg.drawImage(ember,X-z*2.8,Y-z*3.3,z*5.6,z*5.6);sg.globalAlpha=a*.5;sg.drawImage(ember,X-z*.9,Y-z*.6,z*1.8,z*5.5);sg.globalCompositeOperation='source-over'}
  sg.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const k=Math.max(0,Math.sin(t*1.7+i*1.9)),X=(rnd(i+6570)+.03*Math.sin(t*.7+i))*SW,Y=SH*(.17+.75*rnd(i+6580))+9*Math.sin(t*.9+i*2);sg.globalAlpha=k*.75;sg.drawImage(glint[1],X-9,Y-9,18,18)}sg.globalAlpha=1;sg.globalCompositeOperation='source-over'}
function paintRoad(x){ // 10단계: 불빛 도시로 달리는 밤 고속도로
  const hz=SH*.44;x.fillStyle=grad(x,0,hz,[0,'#0a0a28'],[.5,'#2a1654'],[.82,'#7a2a78'],[1,'#ff7a8a']);x.fillRect(0,0,SW,hz+2);
  for(let i=0;i<90;i++){x.globalAlpha=.25+.65*rnd(i+7000);x.fillStyle='#fff6dc';x.beginPath();x.arc(rnd(i+7010)*SW,rnd(i+7020)*hz*.75,.6+1.1*rnd(i+7030),0,7);x.fill()}x.globalAlpha=1;
  for(const[c,k,h,w]of[['#43246e',0,.15,.075],['#1d1440',40,.105,.06]])for(let i=0;i<Math.ceil(1/w)+1;i++){const e=.4+.6*Math.abs(i*w*2-1),H2=SH*h*e*(.55+.5*rnd(i+k+7100)),X=i*w*SW-4;x.fillStyle=c;x.fillRect(X,hz-H2,w*SW*1.02,H2+2);if(k)for(let a=0;a<4;a++)for(let b=0;b<H2/9-1;b++)if(rnd(i*31+a*7+b*3+7200)>.55){x.fillStyle=['#ffd98a','#ff9ab8','#9fd0ff'][(a+b+i)%3];x.globalAlpha=.8;x.fillRect(X+4+a*w*SW*.23,hz-H2+5+b*9,2.6,3.6);x.globalAlpha=1}}
  x.fillStyle=grad(x,hz,SH,[0,'#4a2058'],[.12,'#221542'],[1,'#0d0b26']);x.fillRect(0,hz,SW,SH);
  x.fillStyle=grad(x,hz,SH,[0,'#5c3a70'],[.1,'#2b2348'],[.4,'#1b1836'],[1,'#13112b']);x.beginPath();x.moveTo(SW*.49,hz);x.lineTo(SW*.51,hz);x.lineTo(SW*1.22,SH);x.lineTo(-SW*.22,SH);x.fill();
}
function liveRoad(now){const dt=Math.min(.05,(now-(cLast||now))/1000);cLast=now;if(!calm)cPos+=dt*(.12+cNow*.022);const hz=SH*.44,D=SH-hz;
  const P=z=>1/(1+z*3.2); // z: 0 눈앞, 1 먼 곳
  for(const m of[-1,1]){sg.strokeStyle='rgba(255,120,160,.6)';sg.lineWidth=2;sg.beginPath();sg.moveTo(SW/2+m*SW*.012,hz);sg.lineTo(SW/2+m*SW*.7,SH);sg.stroke()}
  for(let i=0;i<14;i++){const u=frac(i/14-cPos*.28),y=q=>hz+D*(1-u+0)*0+D*Math.pow(q,2.6),a=1-u,b=Math.min(1,a+.035),Y0=y(a),Y1=y(b),w0=1+11*Math.pow(a,2.6),w1=1+11*Math.pow(b,2.6);sg.globalAlpha=.3;sg.fillStyle='#fff0c8';sg.beginPath();sg.moveTo(SW/2-w0/2,Y0);sg.lineTo(SW/2+w0/2,Y0);sg.lineTo(SW/2+w1/2,Y1);sg.lineTo(SW/2-w1/2,Y1);sg.fill()}
  // 하트 가로등
  for(let i=0;i<7;i++)for(const m of[-1,1]){const a=1-frac(i/7-cPos*.2),k=Math.pow(a,2.6),X=SW/2+m*SW*(.03+.86*k),Y=hz+D*k,h=D*(.03+.62*k),z=3+20*k;if(X<-40||X>SW+40)continue;sg.globalAlpha=Math.min(1,a*3)*(1-k*.45);sg.strokeStyle='#6a5a9a';sg.lineWidth=1+3.4*k;sg.beginPath();sg.moveTo(X,Y);sg.lineTo(X,Y-h);sg.stroke();sg.globalCompositeOperation='lighter';sg.drawImage(ember,X-z*2.6,Y-h-z*2.6,z*5.2,z*5.2);sg.globalCompositeOperation='source-over';sg.save();sg.translate(X,Y-h);sg.scale(z*.55,z*.55);sg.fillStyle='#ff6f94';sg.fill(HEART);sg.restore()}
  // 빠를수록 길어지는 빛줄기
  const f=clamp(cNow/100,0);if(f>.05&&!calm){sg.globalCompositeOperation='lighter';sg.lineCap='round';for(let i=0;i<22;i++){const a=rnd(i+7300)*6.283,u=frac(rnd(i+7310)+now/1000*(.35+f)),d=u*u*SH*.62,L=(8+70*u)*f;sg.globalAlpha=.4*u*f;sg.strokeStyle=['#ff9ab8','#ffd98a','#9fb8ff'][i%3];sg.lineWidth=1.6;sg.beginPath();sg.moveTo(SW/2+Math.cos(a)*d,hz+Math.sin(a)*d);sg.lineTo(SW/2+Math.cos(a)*(d+L),hz+Math.sin(a)*(d+L));sg.stroke()}sg.globalCompositeOperation='source-over'}sg.globalAlpha=1}
function paintPeaks(x){ // 7단계: 해와 달, 다섯 봉우리(일월오봉도)
  const hz=SH*.47;x.fillStyle=grad(x,0,hz,[0,'#1f7f92'],[.6,'#5cb5b4'],[1,'#cdebd8']);x.fillRect(0,0,SW,SH);
  for(const[X,c,d,h]of[[.17,'#fdfdf4','#cfe2e0','rgba(255,255,255,.55)'],[.83,'#e8432e','#c22a1c','rgba(255,120,80,.55)']]){const Y=SH*.2,q=Math.min(SW*.095,42),G=x.createRadialGradient(X*SW,Y,q*.7,X*SW,Y,q*2.4);G.addColorStop(0,h);G.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=G;x.fillRect(X*SW-q*3,Y-q*3,q*6,q*6);x.fillStyle=c;x.beginPath();x.arc(X*SW,Y,q,0,7);x.fill();x.strokeStyle=d;x.lineWidth=2.5;x.stroke()}
  // 다섯 봉우리: 가운데가 가장 높다
  for(const[X,w,h,a,b]of[[.02,.36,.19,'#1f7a5c','#8fcf9c'],[.98,.36,.19,'#1f7a5c','#8fcf9c'],[.25,.36,.235,'#1b6a72','#8ad0b4'],[.75,.36,.235,'#1b6a72','#8ad0b4'],[.5,.44,.315,'#1a5a86','#93d3d6']]){const cx=X*SW,W2=w*SW,H2=h*SH,top=hz-H2;const shape=k=>{x.beginPath();x.moveTo(cx-W2*.62*k,hz+4);x.bezierCurveTo(cx-W2*.44*k,hz-H2*.3*k,cx-W2*.33*k,top+H2*(1-k)+H2*.12*k,cx,top+H2*(1-k));x.bezierCurveTo(cx+W2*.33*k,top+H2*(1-k)+H2*.12*k,cx+W2*.44*k,hz-H2*.3*k,cx+W2*.62*k,hz+4);x.closePath()};
    shape(1);x.fillStyle=grad(x,top,hz,[0,a],[1,b]);x.fill();x.strokeStyle='#f3e2a2';x.lineWidth=2.5;x.stroke();x.lineWidth=1.3;for(const k of[.84,.67,.5,.33]){shape(k);x.strokeStyle=`rgba(243,226,162,${.7*k})`;x.stroke()}}
  // 붉은 줄기 소나무
  for(const m of[0,1]){x.save();if(m){x.translate(SW,0);x.scale(-1,1)}const u=Math.min(SW,SH*.55);x.strokeStyle='#a8452e';x.lineCap='round';x.lineWidth=u*.03;x.beginPath();x.moveTo(u*.03,hz+SH*.03);x.bezierCurveTo(u*.09,hz-u*.12,-u*.01,hz-u*.2,u*.07,hz-u*.33);x.stroke();x.lineWidth=u*.014;x.beginPath();x.moveTo(u*.045,hz-u*.16);x.quadraticCurveTo(u*.1,hz-u*.2,u*.15,hz-u*.19);x.stroke();
    for(const[a,b,k]of[[.07,.36,1.1],[.15,.21,.85],[-.01,.27,.95],[.02,.15,.7]]){const X=a*u,Y=hz-b*u,z=u*.085*k;for(const[c,q]of[['#17573f',1],['#2f8a5a',.72]]){x.fillStyle=c;x.beginPath();x.ellipse(X,Y,z*q,z*.52*q,0,0,7);x.fill()}x.strokeStyle='rgba(214,240,180,.55)';x.lineWidth=1;for(let i=0;i<9;i++){const t=Math.PI*(1+i/8);x.beginPath();x.moveTo(X,Y+z*.1);x.lineTo(X+Math.cos(t)*z*.8,Y+z*.1+Math.sin(t)*z*.45);x.stroke()}}x.restore()}
  x.fillStyle=grad(x,hz,SH,[0,'#7cc7c4'],[.12,'#c3e6d6'],[.35,'#eef8ec'],[1,'#dff0e2']);x.fillRect(0,hz,SW,SH);
}
function livePeaks(now){const t=calm?2:now/1000,hz=SH*.47;
  for(const m of[.375,.625]){const X=m*SW,w=SW*.034,a=hz-SH*.105,G=sg.createLinearGradient(0,a,0,hz);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(1,'rgba(235,250,250,.85)');sg.fillStyle=G;sg.beginPath();sg.moveTo(X-w*.4,a);sg.lineTo(X+w*.4,a);sg.lineTo(X+w*.75,hz+4);sg.lineTo(X-w*.75,hz+4);sg.fill();sg.strokeStyle='rgba(80,160,180,.6)';sg.lineWidth=1.3;for(let i=0;i<7;i++){const u=frac(i/7+t*.55),y=a+(hz-a)*u,q=w*(.3+.3*u);sg.beginPath();sg.moveTo(X-q,y);sg.quadraticCurveTo(X,y+5,X+q,y);sg.stroke()}for(let i=0;i<4;i++){sg.globalAlpha=.5;const q=w*(1.1+.3*Math.sin(t*2+i));sg.drawImage(mist,X-q+(i-1.5)*w*.5,hz-q*.5,q*2,q);sg.globalAlpha=1}}
  // 비늘 모양 물결
  const w=Math.max(34,SW/9);for(let r=0;r<4;r++){const y=hz+SH*(.018+.026*r),o=(r%2)*w/2+Math.sin(t*.8+r)*5;for(let i=-1;i<SW/w+2;i++){const X=i*w+o,Y=y+2.5*Math.sin(t*1.6+i+r);for(const[k,c]of[[.5,['#2f93a0','#4aa9ae','#6bbdbb','#93d1c8'][r]],[.36,'rgba(255,255,255,.75)'],[.29,['#46a6ad','#62b8b8','#85cbc4','#abdcd0'][r]],[.13,'rgba(255,255,255,.7)']]){sg.fillStyle=c;sg.beginPath();sg.arc(X,Y+w*.2,w*k*1.04,Math.PI,0);sg.fill()}}}
  const G=sg.createLinearGradient(0,hz+SH*.085,0,hz+SH*.16);G.addColorStop(0,'rgba(226,243,230,0)');G.addColorStop(1,'rgba(232,245,234,1)');sg.fillStyle=G;sg.fillRect(0,hz+SH*.085,SW,SH*.08);sg.fillStyle='#e8f5ea';sg.fillRect(0,hz+SH*.16-1,SW,SH);
  for(let i=0;i<5;i++){const u=frac(rnd(i+4100)+t*.01*(i%2?1:-1)),X=u*SW*1.4-SW*.2,Y=SH*(.09+.055*i),z=SW*.055;sg.globalAlpha=.85;for(const[a,b,k]of[[-1.3,.1,.55],[-.5,-.12,.8],[.45,-.02,.7],[1.25,.14,.5]]){sg.fillStyle=['#ffffff','#ffe3e0','#fff3cf','#dff3e4','#dfe8fb'][i];sg.beginPath();sg.arc(X+a*z,Y+b*z,z*k,0,7);sg.fill()}}sg.globalAlpha=1;
  sg.globalCompositeOperation='source-over';for(let i=0;i<20;i++){const u=frac(rnd(i+4200)+t*(.02+.015*rnd(i))),X=(rnd(i+4210)+.03*Math.sin(t*.8+i))*SW;sg.globalAlpha=.75*Math.sin(u*Math.PI);sg.fillStyle=ELC[i%5];sg.beginPath();sg.arc(X,SH*(1-u*.95),2+2.2*rnd(i+4220),0,7);sg.fill()}sg.globalAlpha=1}
function lamp(x,X,Y,z,b){ // 온천 등불
  const G=x.createRadialGradient(X,Y,0,X,Y,z*3.4);G.addColorStop(0,`rgba(255,226,130,${.75*b})`);G.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=G;x.fillRect(X-z*4,Y-z*4,z*8,z*8);
  x.fillStyle='#4a2540';x.fillRect(X-z*.09,Y+z*.6,z*.18,z*2);x.fillRect(X-z*.62,Y+z*.58,z*1.24,z*.16);x.beginPath();x.moveTo(X-z*.95,Y-z*.62);x.quadraticCurveTo(X,Y-z*.86,X,Y-z*1.25);x.quadraticCurveTo(X,Y-z*.86,X+z*.95,Y-z*.62);x.fill();
  x.fillStyle='#ffefad';x.fillRect(X-z*.5,Y-z*.62,z,z*1.2);x.strokeStyle='#4a2540';x.lineWidth=z*.1;x.strokeRect(X-z*.5,Y-z*.62,z,z*1.2);x.beginPath();x.moveTo(X,Y-z*.62);x.lineTo(X,Y+z*.58);x.moveTo(X-z*.5,Y);x.lineTo(X+z*.5,Y);x.stroke()}
const mist=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),G=x.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,'rgba(255,255,255,.8)');G.addColorStop(.5,'rgba(255,255,255,.32)');G.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=G;x.fillRect(0,0,128,128);return c})();
function liveDay(now){const t=calm?7:now/1000;for(let i=0;i<34;i++){const v=.045+.05*rnd(i+300),y=frac(rnd(i+310)+t*v)*1.1-.05,X=frac(rnd(i+320)+t*.018*(1+rnd(i))+Math.sin(t*.9+i)*.02)*1.1-.05,z=5+6*rnd(i+330),a=t*(.8+rnd(i))+i;sg.save();sg.translate(X*SW,y*SH);sg.rotate(a);sg.scale(1,.45+.55*Math.abs(Math.cos(t*1.7+i)));sg.globalAlpha=y>.52?.6:.95;sg.fillStyle=['#ffb0c8','#ffd0de','#ff98b8'][i%3];sg.beginPath();sg.moveTo(0,z);sg.bezierCurveTo(-z*1.1,z*.2,-z*.7,-z,-z*.15,-z*.85);sg.lineTo(0,-z*.6);sg.lineTo(z*.15,-z*.85);sg.bezierCurveTo(z*.7,-z,z*1.1,z*.2,0,z);sg.fill();sg.restore()}sg.globalAlpha=1}
function liveDusk(now){const t=calm?5:now/1000;
  sg.lineCap='round';for(let i=0;i<26;i++){const u=rnd(i+410),y=SH*(.5+.5*u),w=SW*(.05+.16*rnd(i+420))*(.6+.6*u),X=frac(rnd(i+430)+t*.006*(i%2?1:-1))*SW;sg.globalAlpha=.28+.32*Math.sin(t*1.3+i*2)**2;sg.strokeStyle=i%3?'#fffdf0':'#ffae92';sg.lineWidth=1.4+1.6*u;sg.beginPath();sg.moveTo(X-w/2,y);sg.quadraticCurveTo(X,y+3*Math.sin(t*1.6+i),X+w/2,y);sg.stroke()}sg.globalAlpha=1;
  const z=Math.min(SW*.042,19);lamp(sg,SW*.085,SH*.435,z,.8+.2*Math.sin(t*5.1));lamp(sg,SW*.915,SH*.43,z,.8+.2*Math.sin(t*4.3+2));
  for(let i=0;i<14;i++){const u=frac(t*(.05+.03*rnd(i+440))+rnd(i+450)),q=SW*(.13+.2*u)*(.7+.6*rnd(i+460));sg.globalAlpha=.6*Math.sin(u*Math.PI);sg.drawImage(mist,(rnd(i+470)+.05*Math.sin(t*.5+i))*SW-q,SH*(.52-.3*u)-q*.7,q*2,q*1.4)}sg.globalAlpha=1}
// 별자리 모양 [점들, 잇는 선]
const ZOD=[
[[[.05,.62],[.5,.32],[.82,.42],[.95,.6]],[[0,1],[1,2],[2,3]]],
[[[0,.08],[.38,.42],[.55,.6],[.68,.5],[.98,.2],[.6,.78],[.75,.98]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]]],
[[[.25,.05],[.7,.1],[.27,.35],[.7,.38],[.05,.42],[.95,.45],[.2,.68],[.12,.95],[.72,.68],[.85,.95]],[[0,2],[1,3],[2,3],[2,4],[3,5],[2,6],[6,7],[3,8],[8,9]]],
[[[.5,.05],[.5,.4],[.48,.58],[.12,.92],[.9,.85]],[[0,1],[1,2],[2,3],[2,4]]],
[[[.3,.08],[.14,.16],[.12,.36],[.27,.46],[.28,.7],[.8,.5],[1,.72],[.78,.74]],[[0,1],[1,2],[2,3],[3,4],[3,5],[5,6],[6,7],[7,4]]],
[[[.05,.2],[.3,.28],[.5,.42],[.72,.28],[.82,.05],[.45,.68],[.7,.82],[.95,.75],[.25,.95]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[5,8]]],
[[[.5,.05],[.12,.38],[.85,.36],[.18,.9],[.88,.85]],[[0,1],[0,2],[1,2],[1,3],[2,4]]],
[[[.98,.08],[1,.28],[.9,.45],[.72,.3],[.6,.4],[.48,.68],[.3,.88],[.1,.82],[.05,.62],[.18,.55]],[[0,3],[1,3],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]],
[[[.2,.1],[.35,.35],[.3,.68],[.62,.3],[.8,.5],[.6,.72],[.05,.45],[.95,.25],[.45,.95]],[[0,1],[1,2],[1,3],[3,4],[4,5],[5,2],[6,1],[6,2],[3,7],[2,8]]],
[[[.02,.2],[.15,.28],[.5,.38],[.98,.3],[.78,.72],[.5,.92],[.28,.62]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]]],
[[[.02,.38],[.25,.2],[.42,.3],[.52,.18],[.65,.28],[.62,.55],[.82,.75],[.7,.98],[.35,.62]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[2,8]]],
[[[.05,.05],[.2,.12],[.12,.28],[.3,.5],[.45,.92],[.62,.75],[.8,.62],[.93,.68],[.97,.84],[.84,.88]],[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,6]]]];
const RIM=Array.from({length:26},(_,i)=>{const t=i/26*2*Math.PI,x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[x/16,-y/15-.08]});
function drawStar(now){
  drawSky(now);
  const age=calm?9:(now-starAt)/1000, hot=sTemp?heatNow(now):0, sw=swing(now), spr=(k,x,y,z,a)=>{g.globalAlpha=a;g.drawImage(glint[k],x-z,y-z,z*2,z*2)};
  g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
  // 두 사람의 별자리
  for(const i of[0,1]){if(!stars[i])continue;const[P,E]=ZOD[stars[i][0]],q=Math.min(W*.36,H*.42),ox=i?W-q-10:10,oy=H*.3+(calm?0:Math.sin(now/900+i*2)*4),at=n=>[ox+P[n][0]*q,oy+P[n][1]*q];
    E.forEach(([a,b],n)=>{const u=sTemp?1:clamp(age>=0?1:0),A=at(a),B=at(b);g.globalAlpha=.75*u;g.strokeStyle=i?'#8fa8ff':'#ff9db8';g.lineWidth=1.6;g.beginPath();g.moveTo(...A);g.lineTo(...B);g.stroke()});
    P.forEach((_,n)=>{const[x,y]=at(n);spr(i?0:3,x,y,13+5*(calm?0:Math.sin(now/300+n*2)),1)})}
  // 별로 이은 춤추는 하트
  g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a);g.scale(1+sw.k,1-sw.k);
  g.save();g.scale(R,R);g.globalCompositeOperation='source-over';g.globalAlpha=sTemp?.78:.45;g.fillStyle='#120f45';g.beginPath();RIM.forEach(([x,y],n)=>n?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
  if(hot){g.clip();const G=g.createLinearGradient(0,1,0,-1);G.addColorStop(0,'rgba(255,70,130,.95)');G.addColorStop(.55,'rgba(255,120,120,.75)');G.addColorStop(1,'rgba(255,205,100,.55)');g.globalAlpha=.35+.65*hot;g.fillStyle=G;g.fillRect(-1.2,1.1-2.25*hot,2.4,3)}
  g.restore();
  const N=Math.round(slots.length*(sTemp?hot:.12));for(let i=0;i<N;i++){const[x,y]=slots[i],b=calm?.8:.5+.5*Math.sin(now/1000*(1.5+2*rnd(i))+i);spr([2,1,3,0][i%4],x*R*.93,y*R*.93,R*(.05+.1*rnd(i+30))*(.7+.5*b),.35+.6*b)}
  g.globalAlpha=.9;g.strokeStyle='#ffe3a0';g.lineWidth=2;g.beginPath();RIM.forEach(([x,y],n)=>n?g.lineTo(x*R,y*R):g.moveTo(x*R,y*R));g.closePath();g.stroke();
  RIM.forEach(([x,y],n)=>spr(2,x*R,y*R,(n%3?9:17)*(1+.35*(calm?0:Math.sin(now/230+n*1.7))),1));
  g.restore();
  $('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a}rad)`;
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
addEventListener('resize',()=>{if(scene)kick()});
/* ---------- 4단계 타로: 같은 씨앗으로 섞으면 두 폰의 카드 순서가 같다 ---------- */
let seed=0, turnNo=0, deck=[], picks=[null,null], drawn=[], tText='';
function shuffle(n){let a=n>>>0;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const d=TAROT.map((_,id)=>({id,rev:f()<.3}));for(let i=21;i>0;i--){const j=Math.floor(f()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
function stage4(sd,no){
  seed=sd;turnNo=no;deck=shuffle(sd);picks=[null,null];drawn=[];tTemp=lTemp=gTemp=oTemp=jTemp=wTemp=cTemp=0;
  const go=()=>{hearts=[];starAt=performance.now();show('tarot');who();$('temp').hidden=true;$('tEnd').hidden=true;$('tPick').hidden=false;
    $('fan22').innerHTML=[0,1].map(r=>'<div>'+Array.from({length:11},(_,i)=>`<button class="back" data-n="${r*11+i}" aria-label="${r*11+i+1}번째 카드" style="--i:${r*11+i};--ro:${(i-5)*2.6}deg;--dy:${((i-5)**2*.55).toFixed(1)}px"></button>`).join('')+'</div>').join('');tSay();kick()};
  view==='star'?turn(go):go();
}
const tSay=t=>$('tMsg').textContent=t||(mode==='solo'?`${names[picks[0]===null?0:1]}: 마음이 끌리는 카드를 한 장 고르세요`:picks[mine()]===null?(picks[1-mine()]===null?'서로를 떠올리며 카드를 한 장 고르세요':'상대는 골랐어요. 내 카드를 고르세요'):'상대가 고르기를 기다리고 있어요');
$('fan22').onclick=e=>{const b=e.target.closest('.back');if(!b||b.disabled)return;const n=+b.dataset.n,side=mode==='solo'?(picks[0]===null?0:1):mine();if(picks[side]!==null)return;if(mode==='duo')tell({k:'card',p:n,s:seed});pickCard(side,n)};
function pickCard(side,n){if(picks[side]!==null)return;picks[side]=n;buzz(20);
  const b=$('fan22').querySelector(`[data-n="${n}"]`);if(b){b.disabled=true;b.style.animation='none';b.classList.add(side?'other':'mine')}
  if(picks[0]===null||picks[1]===null)return tSay();
  {let[a,c]=picks;if(a===c)c=(c+1)%22;let f=(a+c+11)%22;while(f===a||f===c)f=(f+1)%22;drawn=[deck[a],deck[c],deck[f]]}
  tSay('카드를 펼칠게요…');const at=seed;setTimeout(()=>{if(view==='tarot'&&at===seed&&drawn.length)readCards()},900);
}
const TBAND=[[90,'카드가 입을 모아 축복해요'],[80,'아주 따뜻한 카드가 나왔어요'],[70,'좋은 흐름이 다가오고 있어요'],[60,'천천히 살피면 더 좋아져요'],[0,'카드는 서로를 더 알아보래요']];
function readCards(){
  const fast=hush||calm,v=drawn.map(c=>{const t=TAROT[c.id];return c.rev?[t.down,t.downText]:[t.up,t.upText]});
  tTemp=42+57*clamp((v[0][0]*.3+v[1][0]*.3+v[2][0]*.4-46)/50);who();award(tTemp,fast?0:4300);
  $('tPick').hidden=true;$('tEnd').hidden=false;const w=TBAND.find(x=>tTemp>=x[0])[1];$('tMsg').textContent=fast?w:'카드를 펼칠게요…';$('who').hidden=true;
  $('spread').innerHTML=drawn.map((c,i)=>`<div class="card" style="--w:${fast?-1:.3+i*.75}s"><div class="flip"><div class="rear"></div><div class="front${c.rev?' rev':''}">${TAROT[c.id].svg}</div></div><b>${TAROT[c.id].name}</b><span class="lab"></span></div>`).join('');
  ['의 마음','의 마음'].forEach((t,i)=>$('spread').children[i].lastChild.textContent=names[i]+t);$('spread').children[2].lastChild.textContent='둘의 앞날';
  for(const i of['means','tTotal']){const e=$(i);e.style.setProperty('--w',fast?'-1s':'2.3s');e.style.animation='none';void e.offsetWidth;e.style.animation=''}
  $('means').innerHTML=drawn.map((c,i)=>`<li>${v[i][1]}${c.rev?' (거꾸로)':''}</li>`).join('');
  const all=[bTemp,mTemp,sTemp,tTemp].filter(Boolean),avg=all.reduce((t,x)=>t+x,0)/all.length;
  $('tTotal').textContent=all.length>1?`타로 ${tTemp.toFixed(1)}° · ${sumUp(all,avg)}`:`타로 ${sumUp(all,avg)}`;
  tText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(3)}4단계 타로(${drawn.map(c=>TAROT[c.id].name).join('·')}) ${tTemp.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${w}`;
  heat=(tTemp-36.5)/63.5;heatAt=performance.now()+(fast?0:2200);const go=tTemp;shown=36.5;$('temp').hidden=true;setTimeout(()=>{if(view==='tarot'&&tTemp===go){shown=36.5;count(go);$('tMsg').textContent=w}},fast?0:2200);kick();
}
$('next4').onclick=$('reTarot').onclick=()=>{const s=crypto.getRandomValues(new Uint32Array(1))[0],n=turnNo+1;tell({k:'next4',s,n});stage4(s,n)};
$('restart4').onclick=()=>$('restart').onclick();
$('tSend').onclick=e=>give(tText,e.currentTarget);
function drawTarot(now){ // 수정 하트: 안개가 돌고, 온도만큼 밝게 차오른다
  drawSky(now);const hot=tTemp?heatNow(now):0,sw=swing(now,.8),t=calm?3:now/1000;
  g.save();const by=cy+R*1.16;g.fillStyle='rgba(20,5,30,.4)';g.beginPath();g.ellipse(cx,by+R*.26,R*.62,R*.1,0,0,7);g.fill();
  const S=g.createLinearGradient(cx-R*.5,0,cx+R*.5,0);S.addColorStop(0,'#a8701c');S.addColorStop(.4,'#fff0a8');S.addColorStop(1,'#a8701c');g.fillStyle=S;g.beginPath();g.moveTo(cx-R*.3,by-R*.05);g.quadraticCurveTo(cx,by+R*.12,cx+R*.3,by-R*.05);g.quadraticCurveTo(cx+R*.16,by+R*.14,cx+R*.5,by+R*.25);g.lineTo(cx-R*.5,by+R*.25);g.quadraticCurveTo(cx-R*.16,by+R*.14,cx-R*.3,by-R*.05);g.fill();
  const A=g.createRadialGradient(cx,cy,R*.3,cx,cy,R*1.9);A.addColorStop(0,`rgba(255,${150+60*hot|0},${220-90*hot|0},${.35+.45*hot})`);A.addColorStop(1,'rgba(200,90,255,0)');g.globalCompositeOperation='lighter';g.fillStyle=A;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a*.8);g.scale(R*(1+sw.k),R*(1-sw.k));
  g.save();g.clip(HEART);const B=g.createRadialGradient(-.3,-.4,.05,0,0,1.15);B.addColorStop(0,'#e9b8ff');B.addColorStop(.4,'#9a4fe0');B.addColorStop(1,'#35126e');g.fillStyle=B;g.fillRect(-1.1,-1.1,2.2,2.2);
  if(hot){const y=1-2.05*hot,F=g.createLinearGradient(0,-1,0,1);F.addColorStop(0,'#ffd36a');F.addColorStop(.5,'#ff6f91');F.addColorStop(1,'#e5173f');g.globalAlpha=.88;g.fillStyle=F;g.beginPath();g.moveTo(-1.2,1.2);for(let i=0;i<=24;i++)g.lineTo(-1.2+i*.1,y+.05*Math.sin(i*.6+t*3));g.lineTo(1.2,1.2);g.fill();g.globalAlpha=1}
  for(let i=0;i<9;i++){const a=t*(.35+.1*(i%3))*(i%2?1:-1)+i*.7,q=.55+.2*rnd(i+9);g.globalAlpha=.3;g.drawImage(mist,Math.cos(a)*.5-q,Math.sin(a*1.2)*.4-q*.6,q*2,q*1.2)}
  g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const a=t*.5+i*2.4,d=.15+.75*rnd(i+60),b=.5+.5*Math.sin(t*3+i),z=.05+.09*rnd(i+70);g.globalAlpha=b;g.drawImage(glint[i%4],Math.cos(a)*d-z,Math.sin(a*.8+i)*d*.8-.1-z,z*2,z*2)}g.restore();
  g.lineWidth=.05;g.strokeStyle='#ffd76a';g.lineJoin='round';g.stroke(HEART);g.strokeStyle='rgba(255,255,255,.85)';g.lineCap='round';g.beginPath();g.arc(-.45,-.42,.38,Math.PI*1.02,Math.PI*1.4);g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(.62,-.62,.1,.05,.7,0,7);g.fill();
  g.restore();$('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a*.8}rad)`;
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
/* ---------- 5단계 달 궁합: 인도의 구나 밀란(36점) ---------- */
const NAK=['아슈비니','바라니','크리티카','로히니','므리가시라','아르드라','푸나르바수','푸쉬야','아슐레샤','마가','푸르바팔구니','우타라팔구니','하스타','치트라','스바티','비샤카','아누라다','제슈타','물라','푸르바아샤다','우타라아샤다','슈라바나','다니슈타','샤타비샤','푸르바바드라','우타라바드라','레바티'];
function moonAt(y,m,d,h){ // 한국 시각. [항성 황경, 태양과의 각도]
  const D=(Date.UTC(y,m-1,d,h-9))/864e5-10956+0, K=Math.PI/180, S=x=>Math.sin(x*K), C=x=>Math.cos(x*K);
  const N=125.1228-.0529538083*D,i=5.1454,w=318.0634+.1643573223*D,a=60.2666,e=.0549,M=115.3654+13.0649929509*D,Ms=356.047+.9856002585*D,ws=282.9404+4.70935e-5*D;
  let E=M*K;for(let n=0;n<8;n++)E-=(E-e*Math.sin(E)-M*K)/(1-e*Math.cos(E));
  const X=a*(Math.cos(E)-e),Y=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(Y,X)/K+w,x=C(N)*C(v)-S(N)*S(v)*C(i),z=S(N)*C(v)+C(N)*S(v)*C(i);
  const L=N+w+M,d2=L-(Ms+ws),F=L-N;
  const lon=Math.atan2(z,x)/K-1.274*S(M-2*d2)+.658*S(2*d2)-.186*S(Ms)-.059*S(2*M-2*d2)-.057*S(M-2*d2+Ms)+.053*S(M+2*d2)+.046*S(2*d2-Ms)+.041*S(M-Ms)-.035*S(d2)-.031*S(M+Ms)-.015*S(2*F-2*d2)+.011*S(M-4*d2);
  const sun=ws+Ms+1.915*S(Ms)+.02*S(2*Ms), ay=23.857+(D-1.5)/365.2422*.0139697;
  return[((lon-ay)%360+360)%360,((lon-sun)%360+360)%360];
}
const YONI=[0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1]; // 말 코끼리 양 뱀 개 고양이 쥐 소 물소 호랑이 사슴 원숭이 몽구스 사자
const YT=['42232221013321','24332222312320','23421213312031','33242111122202','22124212210211','22212402213321','22111042222212','12312224303221','03312223412221','11121120141121','32220323214221','33022322212432','22301212222342','10121121111224'];
const GANA=[0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0], LORD=[2,5,3,1,0,3,5,2,4,6,6,4];
const MAIT=[[5,5,5,4,5,0,0],[5,5,4,1,4,.5,.5],[5,4,5,.5,5,3,.5],[4,1,.5,5,.5,5,4],[5,4,5,.5,5,.5,3],[0,.5,3,5,.5,5,5],[0,.5,.5,4,3,5,5]];
const VASH=[[2,1,1,.5,1],[1,2,.5,0,1],[1,.5,2,.5,1],[.5,0,.5,2,0],[1,1,1,0,2]];
function guna(p,q){ // p,q: 황경을 108칸으로 나눈 번호. 남녀 순서를 따지는 항목은 두 방향의 평균
  const a=p>>2,b=q>>2,r=Math.floor(p/9),s=Math.floor(q/9);
  const va=x=>{const g=Math.floor(x/9),late=x%9>=4.5;return[0,0,1,2,3,1,1,4,late?0:1,late?2:0,1,2][g]};
  const tara=(x,y)=>[2,4,6].includes(((y-x+27)%27)%9)?0:1.5, el=x=>x%4, k=Math.min((r-s+12)%12,(s-r+12)%12), nadi=x=>[0,1,2,2,1,0][x%6], gx=GANA[a],gy=GANA[b];
  return[['기질',el(r)===el(s)?1:.5,1],['이끌림',VASH[va(p)][va(q)],2],['행운',tara(a,b)+tara(b,a),3],['교감',+YT[YONI[a]][YONI[b]],4],['대화',MAIT[LORD[r]][LORD[s]],5],['성품',gx===gy?6:gx+gy===1?5.5:gx+gy===2?.5:0,6],['정',[1,4,5].includes(k)?0:7,7],['리듬',nadi(a)===nadi(b)?0:8,8]];
}

let moons=[null,null], lText='';
for(const i of[0,1]){$('ly'+i).innerHTML=$('y'+i).innerHTML;$('lm'+i).innerHTML=$('m'+i).innerHTML;$('ld'+i).innerHTML=$('d'+i).innerHTML;$('lh'+i).innerHTML='<option value="">시각</option>'+opt(0,23,'시')}
function born(i){const y=+$('ly'+i).value,m=+$('lm'+i).value,d=+$('ld'+i).value,h=$('lh'+i).value;if(!y||!m||!d)return null;const t=new Date(y,m-1,d);if(t.getMonth()!==m-1||t.getDate()!==d)return null;mem[i]=[y,m,d,h];const[a,p]=moonAt(y,m,d,h===''?12:+h);return{q:Math.floor(a/360*108)%108,p:Math.round(p/360*16)%16}}
function stage5(){
  const go=()=>{hearts=[];moons=[null,null];lTemp=gTemp=oTemp=jTemp=wTemp=cTemp=0;starAt=performance.now();show('moon');who();$('temp').hidden=true;$('lEnd').hidden=true;$('lBirth').hidden=false;
    $('lf0').firstChild.textContent=(mode==='solo'?names[0]+'의 ':'내 ')+'생년월일과 시간';$('lf1').firstChild.textContent=names[1]+'의 생년월일과 시간';$('lf1').hidden=mode!=='solo';
    for(const i of[0,1])['ly','lm','ld','lh'].forEach((k,n)=>$(k+i).value=(mode==='solo'||!i)&&mem[i]?.[n]!==undefined?mem[i][n]:'');
    $('lNote').textContent=mode==='duo'?'시각은 몰라도 돼요. 상대에게는 달의 위치만 보내요.':'태어난 시각을 모르면 비워 두세요. 낮 12시로 계산해요.';
    $('lMsg').textContent=practice?'연습: 1985년 3월 25일과 1987년 1월 8일은 33.5점이에요':'태어난 밤, 달은 어디에 있었을까요?';kick()};
  view==='tarot'?turn(go):go();
}
const lSay=t=>$('lMsg').textContent=t;
$('moonIt').onclick=()=>{const a=born(0);
  if(mode==='solo'){const b=born(1);if(!a||!b)return lSay('두 사람의 생년월일을 바르게 골라 주세요');moons=[a,b];return readMoon()}
  if(!a)return lSay('생년월일을 바르게 골라 주세요');tell({k:'moon',q:a.q,p:a.p});pickMoon(mine(),a)};
function pickMoon(i,v){moons[i]=v;who();if(moons[0]&&moons[1])readMoon();else lSay(moons[mine()]?`내 달은 ${NAK[moons[mine()].q>>2]}에 있었어요. 상대를 기다려요`:'상대는 달을 찾았어요. 내 생년월일을 골라 주세요')}
const LBAND=[[27.5,'달님도 반한 천생연분이에요'],[23,'보름달 같은 인연이에요'],[18,'달빛이 비추는 좋은 인연이에요'],[0,'막 차오르는 초승달이에요']];
function readMoon(){
  const k=guna(moons[0].q,moons[1].q),sum=k.reduce((t,x)=>t+x[1],0),w=LBAND.find(x=>sum>=x[0])[1];lTemp=sum<18?42+38*sum/18:80+19*(sum-18)/18; // 18점(좋은 인연)이 80°, B등급의 시작
  who();award(lTemp,2100);
  lSay(`36점 만점에 ${sum}점! ${w}`);$('lBirth').hidden=true;$('lEnd').hidden=false;
  $('koota').innerHTML=k.map(([n,v,m])=>`<li><span>${n}</span><i><u style="width:${v/m*100}%"></u></i><b>${v}/${m}</b></li>`).join('');
  const all=[bTemp,mTemp,sTemp,tTemp,lTemp].filter(Boolean),avg=all.reduce((t,x)=>t+x,0)/all.length;
  $('lTotal').textContent=sumUp(all,avg);
  lText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(4)}5단계 달 궁합 ${sum}/36점 ${lTemp.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${w}`;
  heat=(lTemp-36.5)/63.5;heatAt=performance.now();shown=36.5;count(lTemp);kick();
}
$('next5').onclick=$('reMoon').onclick=()=>{tell({k:'next5'});stage5()};
$('restart5').onclick=()=>$('restart').onclick();
$('lSend').onclick=e=>give(lText,e.currentTarget);
function phaseMoon(X,Y,z,ph,tint){ // 태어난 날의 실제 달 모양. ph: 0 삭, 8 보름
  const e=ph/16*2*Math.PI,k=Math.cos(e),wax=ph<8;g.save();g.translate(X,Y);const G=g.createRadialGradient(0,0,z*.8,0,0,z*2.1);G.addColorStop(0,tint+'88');G.addColorStop(1,tint+'00');g.fillStyle=G;g.fillRect(-z*2.2,-z*2.2,z*4.4,z*4.4);
  g.fillStyle='#17445c';g.beginPath();g.arc(0,0,z,0,7);g.fill();if(!wax)g.scale(-1,1);g.fillStyle='#fff3c8';g.beginPath();g.arc(0,0,z,-Math.PI/2,Math.PI/2);g.ellipse(0,0,z*Math.abs(k),z,0,Math.PI/2,-Math.PI/2,k>0);g.fill();
  g.restore();g.strokeStyle=tint;g.lineWidth=2;g.beginPath();g.arc(X,Y,z+3,0,7);g.stroke()}
function drawMoon(now){ // 하트 달: 온도만큼 초승달에서 보름달로 차오른다
  drawSky(now);const hot=lTemp?heatNow(now):.12,sw=swing(now,.75),t=calm?4:now/1000;
  for(const i of[0,1])if(moons[i]){const z=Math.min(W*.075,30),bob=calm?0:Math.sin(t*1.6+i*2.6)*4;phaseMoon(i?W-z-22:z+22,H*.76+bob,z,moons[i].p,i?'#a9bcff':'#ff9db0')}
  g.save();g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a*.85);
  const A=g.createRadialGradient(0,0,R*.5,0,0,R*2);A.addColorStop(0,`rgba(255,235,170,${.25+.6*hot})`);A.addColorStop(1,'rgba(255,220,150,0)');g.globalCompositeOperation='lighter';g.fillStyle=A;g.fillRect(-R*2,-R*2,R*4,R*4);g.globalCompositeOperation='source-over';
  g.scale(R*(1+sw.k),R*(1-sw.k));g.save();g.clip(HEART);const F=g.createRadialGradient(-.25,-.45,.05,0,0,1.2);F.addColorStop(0,'#ffe9b0');F.addColorStop(.5,'#ff9d86');F.addColorStop(1,'#f0386b');g.fillStyle=F;g.fillRect(-1.1,-1.1,2.2,2.2);
  for(let i=0;i<13;i++){const x=rnd(i+2100)*1.7-.85,y=rnd(i+2110)*1.6-.9,z=.05+.13*rnd(i+2120)**2;g.fillStyle='rgba(214,128,120,.34)';g.beginPath();g.arc(x,y,z,0,7);g.fill();g.fillStyle='rgba(255,248,222,.6)';g.beginPath();g.arc(x+z*.2,y+z*.22,z*.78,0,7);g.fill()}
  g.fillStyle='rgba(8,38,62,.9)';g.beginPath();g.arc(-2.85*Math.min(1,hot*1.02),-.05,1.72,0,7);g.fill();
  g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const z=.05+.07*rnd(i+2130),b=.5+.5*Math.sin(t*2.6+i*1.9);g.globalAlpha=b*.9;g.drawImage(glint[2],rnd(i+2140)*1.6-.8-z,rnd(i+2150)*1.5-.85-z,z*2,z*2)}g.restore();
  g.lineJoin='round';g.lineWidth=.13;g.strokeStyle='#08263e';g.stroke(HEART);g.lineWidth=.05;g.strokeStyle='#fff0bd';g.stroke(HEART);g.restore();
  $('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a*.85}rad)`;
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
/* ---------- 6단계 주역: 동전 세 닢을 세 번 던져 팔괘 하나, 둘을 쌓아 64괘 ---------- */
let yao=[[],[]], gText='', tossing=false;
const COIN=()=>'<div class="coin"><b><span>通</span><span>寶</span></b><b><span>陰</span><span>陽</span></b></div>'.repeat(3);
const triName=i=>{const t=GUA.TRI[GUA.bits(yao[i])];return t[0]+'괘('+t[3]+')'};
const bars=(L,n,o=L)=>Array.from({length:n},(_,k)=>{const v=L[n-1-k],w=o[n-1-k];return v===undefined?'<i class="none"></i>':`<i class="${v%2?'':'y '}${w===6||w===9?'ch':''}"></i>`}).join('');
function stage6(){
  const go=()=>{hearts=[];yao=[[],[]];gTemp=oTemp=jTemp=wTemp=cTemp=0;tossing=false;starAt=performance.now();show('gua');who();$('temp').hidden=true;$('gEnd').hidden=true;$('gPick').hidden=false;$('coins').innerHTML=COIN();gDraw();kick()};
  view==='moon'?turn(go):go();
}
const gSide=()=>mode==='solo'?(yao[0].length<3?0:1):mine();
function gDraw(fresh=-1){[...$('yao').children].forEach((d,i)=>{d.firstChild.innerHTML=bars(yao[i],3);d.lastChild.textContent=yao[i].length===3?names[i]+': '+triName(i):names[i];if(fresh===i)d.firstChild.children[3-yao[i].length].classList.add('new')});who();
  const i=gSide(),n=yao[i].length;$('toss').disabled=tossing||n===3;$('toss').textContent=n===3?'다 던졌어요':`동전 던지기 ${n+1}/3`;
  $('gMsg').textContent=n===3?'상대가 던지기를 기다리고 있어요':mode==='solo'?i?`${names[1]} 차례예요. 폰을 건네고 직접 던지게 해 주세요`:`${names[0]} 차례예요. 마음을 모아 던져 보세요`:sensorOn?'서로를 떠올리며 폰을 흔들거나 버튼을 누르세요':'서로를 떠올리며 동전을 던지세요'}
function toss(){if(view!=='gua'||tossing||$('gPick').hidden)return;const i=gSide();if(yao[i].length>=3)return;
  tossing=true;const c=[...crypto.getRandomValues(new Uint8Array(3))].map(x=>x&1);[...$('coins').children].forEach((e,k)=>{e.classList.remove('go');void e.offsetWidth;e.style.setProperty('--r',c[k]?'0deg':'180deg');e.classList.add('go')});$('toss').disabled=true;buzz(25);
  const me=yao;setTimeout(()=>{if(view!=='gua'||yao!==me)return;tossing=false;buzz([15,40,15]);yao[i].push(6+c[0]+c[1]+c[2]);if(mode==='duo')tell({k:'gua',l:yao[i]});gDraw(i);gDone()},calm?200:1250)}
$('toss').onclick=toss;
function gDone(){if(yao[0].length<3||yao[1].length<3)return;const me=yao;$('gMsg').textContent='괘가 이루어졌어요…';setTimeout(()=>{if(view==='gua'&&yao===me)readGua()},1000)}
const GBAND=[[90,'하늘이 맺어 준 괘예요'],[80,'서로를 살리는 좋은 괘예요'],[70,'흐름이 순한 괘예요'],[60,'마음을 가다듬는 괘예요'],[0,'천천히 가라는 괘예요']];
function readGua(){
  const L=[...yao[0],...yao[1]],T=GUA.turned(L),[a,b]=yao.map(GUA.bits),[c,d]=[T.slice(0,3),T.slice(3)].map(GUA.bits),m=GUA.HEX[GUA.number(a,b)-1],n=GUA.HEX[GUA.number(c,d)-1],same=a===c&&b===d;
  let t=m[2]+(n[2]-m[2])*.25;if(m[2]>=80)t=Math.max(80,t);gTemp=t;const w=GBAND.find(x=>+t.toFixed(1)>=x[0])[1];who();award(t,2100);
  $('gMsg').textContent=w;$('gPick').hidden=true;$('gEnd').hidden=false;
  const box=(X,o,p,q,h,lab)=>`<div><span>${lab}</span><div class="gw"><div class="gw" style="--c:#2746d8">${bars(X.slice(3),3,o.slice(3))}</div><div class="gw" style="--c:#c9203f">${bars(X.slice(0,3),3,o.slice(0,3))}</div></div><b>${GUA.name(p,q)}</b><span>${h[1]}</span></div>`;
  $('hexs').innerHTML=box(L,L,a,b,m,'지금 우리')+'<em>→</em>'+(same?'<div><span>앞으로</span><b>변함없이<br>이대로</b></div>':box(T,[],c,d,n,'앞으로'));
  $('gText').innerHTML='';$('gText').append(m[3],document.createElement('br'),same?'이 마음이 그대로 이어져요':'앞으로는, '+n[3]);
  const all=[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp].filter(Boolean),avg=all.reduce((z,x)=>z+x,0)/all.length;
  $('gTotal').textContent=sumUp(all,avg);
  gText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(5)}6단계 주역 ${GUA.name(a,b)}괘 ${t.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${m[3]}`;
  heat=(t-36.5)/63.5;heatAt=performance.now();shown=36.5;count(t);kick();
}
$('next6').onclick=$('reGua').onclick=()=>{tell({k:'next6'});stage6()};
$('restart6').onclick=()=>$('restart').onclick();
$('gSend').onclick=e=>give(gText,e.currentTarget);
function drawGua(now){ // 태극 하트를 팔괘가 돌며 감싼다. 온도만큼 먹빛이 색으로 살아난다
  drawSky(now);const hot=gTemp?heatNow(now):0,sw=swing(now,.75),t=calm?3:now/1000,ring=R*1.86,ord=[5,0,3,7,2,4,1,6],own=yao.map(y=>y.length===3?GUA.bits(y):-1);
  g.save();g.translate(cx,cy);const P=g.createRadialGradient(0,0,R*.6,0,0,ring*1.15);P.addColorStop(0,'rgba(255,250,238,.96)');P.addColorStop(.86,'rgba(255,248,232,.86)');P.addColorStop(1,'rgba(255,248,232,0)');g.fillStyle=P;g.beginPath();g.arc(0,0,ring*1.15,0,7);g.fill();
  g.save();g.rotate(t*.12);ord.forEach((b,i)=>{g.save();g.rotate(i*Math.PI/4);const me=own.indexOf(b),two=own[0]===b&&own[1]===b;g.fillStyle=two?'#8a2a9a':me===0?'#c9203f':me===1?'#2746d8':'rgba(40,40,46,.72)';const k=me>=0?1.18+.07*Math.sin(t*4):1,w=R*.5*k,h=R*.085*k;for(let j=0;j<3;j++){const y=-ring*.8-j*R*.15*k;if(b>>j&1)g.fillRect(-w/2,y-h/2,w,h);else{g.fillRect(-w/2,y-h/2,w*.41,h);g.fillRect(w*.09,y-h/2,w*.41,h)}}g.restore()});g.restore();
  g.translate(sw.x*R,sw.y*R);g.rotate(sw.a);g.scale(R*(1+sw.k),R*(1-sw.k));g.fillStyle='rgba(60,40,20,.18)';g.save();g.translate(.05,.08);g.fill(HEART);g.restore();
  g.save();g.clip(HEART);const tg=(u,v)=>{g.save();g.translate(0,-.08);g.rotate(-.35);g.fillStyle=v;g.fillRect(-2,-2,4,4);g.fillStyle=u;g.beginPath();g.rect(-2,-2,4,2);g.fill();g.beginPath();g.arc(-.5,0,.5,0,7);g.fill();g.fillStyle=v;g.beginPath();g.arc(.5,0,.5,0,7);g.fill();g.restore()};
  tg('#8d8a86','#5c5b5e');if(hot){g.save();g.beginPath();g.moveTo(-1.2,1.1);const y=1.02-2.05*hot;for(let i=0;i<=24;i++)g.lineTo(-1.2+i*.1,y+.04*Math.sin(i*.7+t*3));g.lineTo(1.2,1.1);g.clip();tg('#e5173f','#2746d8');g.restore()}g.restore();
  g.lineWidth=.07;g.lineJoin='round';g.strokeStyle='#3a1c14';g.stroke(HEART);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.05;g.lineCap='round';g.beginPath();g.arc(-.45,-.42,.38,Math.PI*1.02,Math.PI*1.4);g.stroke();g.restore();
  $('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a}rad)`;
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
/* ---------- 7단계 음양오행: 태어난 때의 간지(년월일시)에 담긴 다섯 기운 ---------- */
const GAN='甲乙丙丁戊己庚辛壬癸', JI='子丑寅卯辰巳午未申酉戌亥', GANK='갑을병정무기경신임계', JIK='자축인묘진사오미신유술해';
const EL=['나무','불','흙','쇠','물'], ELH='木火土金水', ELC=['#2f9e5b','#e5382f','#dd9d15','#aab4bd','#2b4fae'];
const JIEL=[4,2,0,0,2,1,1,2,3,3,2,4];
function pillars(y,m,d,h){ // 간지 번호(0=갑자). 해는 입춘, 달은 절기에 바뀐다. 시각을 모르면 세 기둥만
  const t=h===''?12:+h, lon=(planets(y,m,d)[0]+.9856*(t-12+.5)/24+360)%360, day=Math.floor(Date.UTC(y,m-1,d)/864e5)+2440588;
  const Y=m<3&&lon>=270&&lon<315?y-1:y, yi=((Y-4)%60+60)%60, mo=Math.floor(((lon-315+360)%360)/30), D=(day+49)%60, out=[yi];
  const mg=((yi%5)*2+2+mo)%10, mj=(mo+2)%12;out.push([...Array(60).keys()].find(i=>i%10===mg&&i%12===mj),D);
  if(h!==''){const j=Math.floor((t+1)/2)%12, dg=(D%10+(t===23?1:0))%10, hg=((dg%5)*2+j)%10;out.push([...Array(60).keys()].find(i=>i%10===hg&&i%12===j))}
  return out;
}
function energy(y,m,d,h){const p=pillars(y,m,d,h),c=[0,0,0,0,0];for(const i of p){c[i%10>>1]++;c[JIEL[i%12]]++}return{d:p[2],c}} // 일주와 오행 개수만 상대에게 보낸다
function fiveMatch(a,b){
  const x=a.d%10,y=b.d%10,e=x>>1,f=y>>1,k=(f-e+5)%5,hap=(x+5)%10===y,p=a.d%12,q=b.d%12,g=Math.abs(p-q),six=(p+q)%12===1;
  const R=hap?[40,'하늘이 짝지은 천간합!']:k===0?[30,`같은 ${EL[e]}, 서로를 잘 알아요`]:k===1?[40,`${josa(EL[e],'이','가')} ${josa(EL[f],'을','를')} 살려요`]:k===4?[40,`${josa(EL[f],'이','가')} ${josa(EL[e],'을','를')} 살려요`]:[18,`${josa(EL[k===2?e:f],'과','와')} ${EL[k===2?f:e]}, 부딪치며 다듬어요`];
  const N=x%2!==y%2?[20,'음과 양이 만났어요']:[11,x%2?'둘 다 차분한 음이에요':'둘 다 활기찬 양이에요'];
  const J=six?[20,'꼭 맞물리는 육합이에요']:g===4||g===8?[18,'한편이 되는 삼합이에요']:g===6?[6,'마주 서서 티격태격해요']:p===q?[15,'같은 자리에 서 있어요']:[13,'무난하게 어울려요'];
  const n=a.c.map((v,i)=>v+b.c[i]).filter(Boolean).length,F=n===5?[20,'다섯 기운이 다 모였어요']:n===4?[14,'네 기운이 어우러져요']:[8,'몇 가지 기운이 몰려 있어요'];
  const rows=[['두 기운',...R],['음양',...N],['인연 자리',...J],['오행 채움',...F]],v=rows.reduce((t,r)=>t+r[1],0);
  return{rows,v,temp:v<77?42+38*(v-43)/34:80+19*(v-77)/23};
}

let oh=[null,null], oText='';
const dayName=i=>GANK[oh[i].d%10]+JIK[oh[i].d%12]+' · '+EL[oh[i].d%10>>1];
for(const i of[0,1])for(const[a,b]of[['oy','ly'],['om','lm'],['od','ld'],['oh','lh']])$(a+i).innerHTML=$(b+i).innerHTML;
function bornOh(i){const y=+$('oy'+i).value,m=+$('om'+i).value,d=+$('od'+i).value,h=$('oh'+i).value;if(!y||!m||!d)return null;const t=new Date(y,m-1,d);if(t.getMonth()!==m-1||t.getDate()!==d)return null;mem[i]=[y,m,d,h];return energy(y,m,d,h)}
function stage7(){
  const go=()=>{hearts=[];oh=[null,null];oTemp=jTemp=wTemp=cTemp=0;starAt=performance.now();show('ohaeng');who();$('temp').hidden=true;$('oEnd').hidden=true;$('oBirth').hidden=false;
    $('of0').firstChild.textContent=(mode==='solo'?names[0]+'의 ':'내 ')+'양력 생년월일과 시간';$('of1').firstChild.textContent=names[1]+'의 양력 생년월일과 시간';$('of1').hidden=mode!=='solo';
    for(const i of[0,1])['oy','om','od','oh'].forEach((k,n)=>$(k+i).value=(mode==='solo'||!i)&&mem[i]?.[n]!==undefined?mem[i][n]:'');
    $('oNote').textContent=mode==='duo'?'생일은 이 폰에만 있고, 상대에게는 오행만 보내요.':'태어난 시각을 모르면 비워 두세요.';
    $('oMsg').textContent=practice?'연습: 1971년 3월 23일과 1978년 12월 22일은 A등급이에요':'태어난 날에는 어떤 기운이 담겼을까요?';kick()};
  view==='gua'?turn(go):go();
}
const oSay=t=>$('oMsg').textContent=t;
$('ohIt').onclick=()=>{const a=bornOh(0);
  if(mode==='solo'){const b=bornOh(1);if(!a||!b)return oSay('두 사람의 생년월일을 바르게 골라 주세요');oh=[a,b];return readOh()}
  if(!a)return oSay('생년월일을 바르게 골라 주세요');tell({k:'oh',d:a.d,c:a.c});pickOh(mine(),a)};
function pickOh(i,v){oh[i]=v;who();if(oh[0]&&oh[1])readOh();else oSay(oh[mine()]?`나는 ${EL[oh[mine()].d%10>>1]}의 기운! 상대를 기다리고 있어요`:'상대는 기운을 찾았어요. 내 생년월일을 골라 주세요')}
const OBAND=[[90,'음양과 오행이 꼭 맞는 짝이에요'],[80,'서로를 살리는 좋은 기운이에요'],[70,'기운이 순하게 흐르는 사이예요'],[60,'조금씩 맞춰 가면 더 좋아져요'],[0,'서로 다른 기운을 배워 가요']];
function readOh(){
  const f=fiveMatch(...oh),t=f.temp,w=OBAND.find(x=>+t.toFixed(1)>=x[0])[1];oTemp=t;who();award(t,2100);oSay(w);$('oBirth').hidden=true;$('oEnd').hidden=false;
  $('five').innerHTML=EL.map((n,i)=>`<div style="--c:${ELC[i]}"><b>${ELH[i]}</b>${n}<span>${'<i></i>'.repeat(oh[0].c[i])+'<i class="o"></i>'.repeat(oh[1].c[i])}</span></div>`).join('');
  $('axes7').innerHTML=f.rows.map(([l,v,x])=>`<li><b>${l}</b><span>${x}</span><span>+${v}</span></li>`).join('');
  const all=[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp,oTemp].filter(Boolean),avg=all.reduce((z,x)=>z+x,0)/all.length;$('oTotal').textContent=sumUp(all,avg);
  oText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(6)}7단계 음양오행(${EL[oh[0].d%10>>1]}·${EL[oh[1].d%10>>1]}) ${t.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${w}`;
  heat=(t-36.5)/63.5;heatAt=performance.now();shown=36.5;count(t);kick();
}
$('next7').onclick=$('reOh').onclick=()=>{tell({k:'next7'});stage7()};
$('restart7').onclick=()=>$('restart').onclick();
$('oSend').onclick=e=>give(oText,e.currentTarget);
function drawOh(now){ // 다섯 기운이 하트를 돌며 서로를 살린다(상생). 별 모양 선은 상극
  drawSky(now);const hot=oTemp?heatNow(now):0,sw=swing(now,.8),t=calm?3:now/1000,q=R*1.95,cnt=EL.map((_,i)=>(oh[0]?.c[i]||0)+(oh[1]?.c[i]||0)),at=i=>[cx+Math.cos(-Math.PI/2+i*1.25664+Math.sin(t*.35)*.12)*q,cy+Math.sin(-Math.PI/2+i*1.25664+Math.sin(t*.35)*.12)*q*.97];
  const P=g.createRadialGradient(cx,cy,R*.5,cx,cy,q*1.28);P.addColorStop(0,'rgba(255,255,246,.95)');P.addColorStop(.8,'rgba(255,253,240,.72)');P.addColorStop(1,'rgba(255,253,240,0)');g.fillStyle=P;g.beginPath();g.arc(cx,cy,q*1.28,0,7);g.fill();
  g.save();g.lineCap='round';g.strokeStyle='rgba(90,60,40,.28)';g.lineWidth=1.6;g.setLineDash([3,6]);for(let i=0;i<5;i++){g.beginPath();g.moveTo(...at(i));g.lineTo(...at((i+2)%5));g.stroke()}g.setLineDash([]);
  for(let i=0;i<5;i++){const a=at(i),b=at((i+1)%5),m=[(a[0]+b[0])/2+((a[0]+b[0])/2-cx)*.26,(a[1]+b[1])/2+((a[1]+b[1])/2-cy)*.26],L=g.createLinearGradient(...a,...b);L.addColorStop(0,ELC[i]);L.addColorStop(1,ELC[(i+1)%5]);g.strokeStyle=L;g.lineWidth=4;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...m,...b);g.stroke();for(let k=0;k<2;k++){const u=calm?.5:frac(t*.33+k/2+i*.13),v=1-u,X=v*v*a[0]+2*v*u*m[0]+u*u*b[0],Y=v*v*a[1]+2*v*u*m[1]+u*u*b[1];g.fillStyle='#fff';g.beginPath();g.arc(X,Y,4.4,0,7);g.fill();g.fillStyle=ELC[i];g.beginPath();g.arc(X,Y,2.8,0,7);g.fill()}}
  for(let i=0;i<5;i++){const[X,Y]=at(i),z=R*(.32+.055*Math.min(5,cnt[i]))*(1+(calm?0:.05*Math.sin(t*3+i*1.3))),G=g.createRadialGradient(X-z*.35,Y-z*.4,z*.1,X,Y,z);G.addColorStop(0,'#fff');G.addColorStop(.35,ELC[i]);G.addColorStop(1,ELC[i]);g.globalAlpha=oh[0]||oh[1]?(cnt[i]?1:.35):.9;g.fillStyle='rgba(40,30,20,.2)';g.beginPath();g.arc(X+2,Y+3,z,0,7);g.fill();g.fillStyle=G;g.beginPath();g.arc(X,Y,z,0,7);g.fill();g.strokeStyle='#fff8dc';g.lineWidth=2;g.stroke();g.fillStyle='#fff';g.font=`${z*1.15}px serif`;g.textAlign='center';g.textBaseline='middle';g.strokeStyle='rgba(40,20,20,.55)';g.lineWidth=2.5;g.strokeText(ELH[i],X,Y+z*.06);g.fillText(ELH[i],X,Y+z*.06);g.globalAlpha=1;
    for(const k of[0,1])if(oh[k]&&(oh[k].d%10>>1)===i){g.strokeStyle=k?'#2746d8':'#c9203f';g.lineWidth=3.5;g.beginPath();g.arc(X,Y,z+5+k*5+(calm?0:1.5*Math.sin(t*4)),0,7);g.stroke()}}
  g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a);g.scale(R*(1+sw.k),R*(1-sw.k));g.save();g.clip(HEART);g.fillStyle='#efe6d2';g.fillRect(-1.1,-1.1,2.2,2.2);
  if(hot){g.beginPath();g.moveTo(-1.2,1.1);const y=1.02-2.05*hot;for(let i=0;i<=24;i++)g.lineTo(-1.2+i*.1,y+.04*Math.sin(i*.7+t*3));g.lineTo(1.2,1.1);g.clip();for(let i=0;i<5;i++){g.fillStyle=ELC[i];g.beginPath();g.moveTo(0,-.05);for(let k=0;k<=8;k++){const u=k/8,a=t*.4+i*1.25664+u*1.6;g.lineTo(Math.cos(a)*u*1.5,-.05+Math.sin(a)*u*1.5)}for(let k=8;k>=0;k--){const u=k/8,a=t*.4+(i+1)*1.25664+u*1.6;g.lineTo(Math.cos(a)*u*1.5,-.05+Math.sin(a)*u*1.5)}g.fill()}}
  g.restore();g.lineJoin='round';g.lineWidth=.08;g.strokeStyle='#3a1c14';g.stroke(HEART);g.lineWidth=.05;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-.45,-.42,.38,Math.PI*1.02,Math.PI*1.4);g.stroke();g.restore();
  $('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a}rad)`;
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
/* ---------- 8단계 사주팔자: 네 기둥 여덟 글자를 펼쳐 본다 ---------- */
const TTI=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
const TEN=[['비견','친구 같은 동반자'],['겁재','승부욕을 깨우는 사람'],['식신','돌봐 주고 싶은 사람'],['상관','재능을 깨워 주는 사람'],['편재','늘 설레게 하는 사람'],['정재','아껴 주고 싶은 사람'],['편관','두근두근 이끄는 사람'],['정관','믿고 기대는 든든한 사람'],['편인','영감을 주는 사람'],['정인','포근히 품어 주는 사람']];
const tenGod=(a,b)=>(((b>>1)-(a>>1)+5)%5)*2+(a%2===b%2?0:1); // a가 볼 때 b는
const branch=(p,q)=>{const g=Math.abs(p-q);return(p+q)%12===1?0:g===4||g===8?1:g===6?5:[7,5,7,5].includes(g)&&((p<q?[p,q]:[q,p])+'').match(/^(0,7|1,6|2,9|3,8|4,11|5,10)$/)?4:g===0?2:3}; // 육합 삼합 같음 보통 원진 충
function sajuMatch(P,Q){ // 기둥 순서: 년 월 일 (시)
  const x=P[2]%10,y=Q[2]%10,t=tenGod(x,y),u=tenGod(y,x);
  const T=branch(P[0]%12,Q[0]%12),D=branch(P[2]%12,Q[2]%12),s=i=>Math.floor(((i%12)+10)%12/3),a=s(P[1]),b=s(Q[1]),k=Math.abs(a-b);
  const cnt=X=>X.reduce((c,i)=>{c[i%10>>1]++;c[JIEL[i%12]]++;return c},[0,0,0,0,0]),A=cnt(P),B=cnt(Q),lack=[0,1,2,3,4].flatMap(i=>[...(A[i]?[]:[B[i]]),...(B[i]?[]:[A[i]])]),fill=lack.length?lack.filter(Boolean).length/lack.length:1;
  const pair=[14,12,21,20,13,25,13,25,21,20][t], SEA=['봄','여름','가을','겨울'];
  const rows=[
    ['띠 궁합',[20,18,15,13,7,5][T],`${TTI[P[0]%12]}띠·${TTI[Q[0]%12]}띠, `+['찰떡 육합!','든든한 삼합','닮은꼴이에요','무난해요','가끔 삐쳐요','티격태격해요'][T]],
    ['두 사람',pair,t===5||t===7?'하늘이 맺은 부부의 인연':t===2||t===8||t===3||t===9?'서로 북돋우는 사이':t<2?'나란히 걷는 동무':'긴장과 설렘이 있는 사이'],
    ['부부 자리',[25,22,17,15,9,7][D],['꼭 맞물려 포근해요','한뜻으로 뭉쳐요','같은 마음자리예요','편안하게 어울려요','속마음을 자주 물어요','다름을 아껴 주세요'][D]],
    ['태어난 철',k===2?15:k===0?9:12,k===2?(a%2?'여름과 겨울이 만나 알맞아요':'봄과 가을이 만나 향기로워요'):k===0?`둘 다 ${SEA[a]}, 결이 비슷해요`:`${SEA[Math.min(a,b)]}과 ${SEA[Math.max(a,b)]}, 자연스레 이어져요`],
    ['기운 보완',Math.round(6+9*fill),!lack.length?'둘 다 고루 갖췄어요':fill===1?'빈 곳을 서로 꽉 채워요':fill>=.5?'빈 곳을 절반쯤 채워 줘요':'함께 채워 갈 곳이 있어요']];
  const v=rows.reduce((z,r)=>z+r[1],0);const floor=pair>=20&&D<2?72:0,z=Math.max(v,floor); // 두 사람과 부부 자리가 모두 좋으면 B등급부터
  return{rows,t,u,v,temp:z<72?42+38*(z-39)/33:80+19*(z-72)/28};
}
let ju=[null,null], jText='';
for(const i of[0,1])for(const[a,b]of[['jy','ly'],['jm','lm'],['jd','ld'],['jh','lh']])$(a+i).innerHTML=$(b+i).innerHTML;
function bornJu(i){const y=+$('jy'+i).value,m=+$('jm'+i).value,d=+$('jd'+i).value,h=$('jh'+i).value;if(!y||!m||!d)return null;const t=new Date(y,m-1,d);if(t.getMonth()!==m-1||t.getDate()!==d)return null;mem[i]=[y,m,d,h];return pillars(y,m,d,h)}
function stage8(){
  const go=()=>{hearts=[];ju=[null,null];jTemp=wTemp=cTemp=0;starAt=performance.now();show('saju');who();$('temp').hidden=true;$('jEnd').hidden=true;$('jBirth').hidden=false;
    $('jf0').firstChild.textContent=(mode==='solo'?names[0]+'의 ':'내 ')+'양력 생년월일과 시간';$('jf1').firstChild.textContent=names[1]+'의 양력 생년월일과 시간';$('jf1').hidden=mode!=='solo';
    for(const i of[0,1])['jy','jm','jd','jh'].forEach((k,n)=>$(k+i).value=(mode==='solo'||!i)&&mem[i]?.[n]!==undefined?mem[i][n]:'');
    $('jNote').textContent=mode==='duo'?'상대에게는 생일 대신 사주 글자를 보내요.':'태어난 시각을 모르면 비워 두세요. 여섯 글자로 봐요.';
    $('jMsg').textContent=practice?'연습: 1987년 9월 14일과 1994년 3월 26일은 A등급이에요':'네 기둥에 새겨진 여덟 글자를 펼쳐 볼까요?';kick()};
  view==='ohaeng'?turn(go):go();
}
const jSay=t=>$('jMsg').textContent=t;
$('jIt').onclick=()=>{const a=bornJu(0);
  if(mode==='solo'){const b=bornJu(1);if(!a||!b)return jSay('두 사람의 생년월일을 바르게 골라 주세요');ju=[a,b];return readJu()}
  if(!a)return jSay('생년월일을 바르게 골라 주세요');tell({k:'ju',p:a});pickJu(mine(),a)};
function pickJu(i,v){ju[i]=v;who();if(ju[0]&&ju[1])readJu();else jSay(ju[mine()]?`나는 ${TTI[ju[mine()][0]%12]}띠! 상대를 기다리고 있어요`:'상대는 사주를 펼쳤어요. 내 생년월일을 골라 주세요');kick()}
const JBAND=[[90,'하늘이 미리 맺어 둔 인연이에요'],[80,'함께할수록 복이 쌓이는 사주예요'],[70,'다정하게 어울리는 사주예요'],[60,'서로 배우며 가까워지는 사주예요'],[0,'다름을 아껴 주면 빛나는 사이예요']];
function readJu(){
  const f=sajuMatch(...ju),t=f.temp,w=JBAND.find(x=>+t.toFixed(1)>=x[0])[1];jTemp=t;who();award(t,2100);jSay(w);$('jBirth').hidden=true;$('jEnd').hidden=false;
  $('eight').innerHTML=ju.map((p,k)=>`<div style="--w:${k?'#2746d8':'#c9203f'}" role="img" aria-label="${names[k].replace(/["&<>]/g,'')}의 사주: ${p.map((v,i)=>GANK[v%10]+JIK[v%12]+['년','월','일','시'][i]).join(' ')}">${['시','일','월','년'].map(x=>`<span>${x}</span>`).join('')}${[0,1].map(r=>[3,2,1,0].map(i=>{const v=p[i];if(v===undefined)return'<b class="n">?</b>';const e=r?JIEL[v%12]:v%10>>1;return`<b${i===2?' class="d"':''} style="--c:${['#2a9152','#d9362c','#b87706','#717e8b','#2b4fae'][e]}">${r?JI[v%12]:GAN[v%10]}</b>`}).join('')).join('')}</div>`).join('');
  $('jTen').textContent=`${names[0]}에게 ${josa(names[1],'은','는')} ${TEN[f.t][1]}(${TEN[f.t][0]}), ${names[1]}에게 ${josa(names[0],'은','는')} ${TEN[f.u][1]}(${TEN[f.u][0]})`;
  $('axes8').innerHTML=f.rows.map(([l,v,x])=>`<li><b>${l}</b><span>${x}</span><span>+${v}</span></li>`).join('');
  const all=[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp,oTemp,jTemp].filter(Boolean),avg=all.reduce((z,x)=>z+x,0)/all.length;$('jTotal').textContent=sumUp(all,avg);
  jText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(7)}8단계 사주팔자(${TTI[ju[0][0]%12]}띠·${TTI[ju[1][0]%12]}띠) ${t.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${w}`;
  heat=(t-36.5)/63.5;heatAt=performance.now();shown=36.5;count(t);kick();
}
$('next8').onclick=$('reSaju').onclick=()=>{tell({k:'next8'});stage8()};
$('restart8').onclick=()=>$('restart').onclick();
$('jSend').onclick=e=>give(jText,e.currentTarget);
function drawJu(now){ // 두 사람의 일주 족자를 붉은 실이 하트를 지나 잇는다
  drawSky(now);const hot=jTemp?heatNow(now):0,sw=swing(now,.8),t=calm?3:now/1000,w=Math.min(W*.17,66),h=Math.min(H*.6,w*1.95),dx=Math.min(W*.355,170),at=k=>[cx+(k?dx:-dx),cy+(calm?0:3*Math.sin(t*1.3+k*2))];
  const P=g.createRadialGradient(cx,cy,R*.4,cx,cy,R*2.1);P.addColorStop(0,'rgba(255,250,230,.95)');P.addColorStop(1,'rgba(255,250,230,0)');g.fillStyle=P;g.fillRect(cx-R*2.2,cy-R*2.2,R*4.4,R*4.4);
  const thread=(front)=>{const[a,b]=at(0),[c,d]=at(1),wv=calm?0:Math.sin(t*1.6)*R*.12;g.save();g.lineCap='round';g.setLineDash(ju[0]&&ju[1]?[]:[2,8]);for(const[c2,l]of[['rgba(120,10,30,.35)',5.5],['#e0203f',3.2]]){g.strokeStyle=c2;g.lineWidth=l;g.beginPath();if(!front){g.moveTo(a+w*.5,b);g.bezierCurveTo(cx-R*1.5,cy-R*1.5+wv,cx-R*.6,cy-R*1.5,cx,cy-R*.5);g.moveTo(c-w*.5,d);g.bezierCurveTo(cx+R*1.5,cy-R*1.5-wv,cx+R*.6,cy-R*1.5,cx,cy-R*.5)}g.stroke()}g.restore()};if(jTemp){g.save();g.lineCap='round';for(const[c2,l]of[['rgba(120,10,30,.35)',5.5],['#e0203f',3.2]]){g.strokeStyle=c2;g.lineWidth=l;for(const m of[-1,1]){const v=calm?0:Math.sin(t*1.6+m)*R*.12;g.beginPath();g.moveTo(cx,cy-R*.5);g.bezierCurveTo(cx+m*R*.7,cy-R*1.6,cx+m*(R*1.9+v),cy-R*.6,cx+m*(R*1.35-v),cy+R*.35);g.quadraticCurveTo(cx+m*R*1.05,cy+R*.95,cx+m*W*.27,H+4);g.stroke()}}g.restore()}else thread(false);
  if(!jTemp)for(const k of[0,1]){const[X,Y]=at(k),v=ju[k]?.[2],col=k?'#2746d8':'#c9203f';g.save();g.translate(X,Y);if(!calm)g.rotate(.03*Math.sin(t*1.1+k*3));g.fillStyle='rgba(50,20,10,.22)';g.fillRect(-w/2+4,-h/2+6,w,h);g.fillStyle='#fff8e6';g.fillRect(-w/2,-h/2,w,h);g.strokeStyle=col;g.lineWidth=2.5;g.strokeRect(-w/2,-h/2,w,h);g.fillStyle='#6b3420';for(const y of[-h/2,h/2]){g.beginPath();g.roundRect(-w/2-6,y-4.5,w+12,9,4.5);g.fill();g.fillStyle='#e9b949';for(const x of[-w/2-6,w/2+3]){g.beginPath();g.arc(x+1.5,y,4.5,0,7);g.fill()}g.fillStyle='#6b3420'}
    g.textAlign='center';g.textBaseline='middle';g.font=`${w*.72}px serif`;for(const r of[0,1]){g.fillStyle=v===undefined?'#cdbfa6':ELC[r?JIEL[v%12]:v%10>>1];g.strokeStyle='rgba(40,20,20,.6)';g.lineWidth=1;const s=v===undefined?'?':r?JI[v%12]:GAN[v%10],y=(r?.235:-.225)*h;g.fillText(s,0,y);if(v!==undefined)g.strokeText(s,0,y)}g.restore()}
  g.save();g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a);g.scale(R*(1+sw.k),R*(1-sw.k));g.save();g.clip(HEART);g.fillStyle='#f0e4cc';g.fillRect(-1.1,-1.1,2.2,2.2);
  if(hot){g.beginPath();g.moveTo(-1.2,1.1);const y=1.02-2.05*hot;for(let i=0;i<=24;i++)g.lineTo(-1.2+i*.1,y+.04*Math.sin(i*.7+t*3));g.lineTo(1.2,1.1);g.clip();const G=g.createLinearGradient(0,-1,0,1);G.addColorStop(0,'#ff6a7c');G.addColorStop(1,'#b3122f');g.fillStyle=G;g.fillRect(-1.2,-1.2,2.4,2.4);
    g.strokeStyle='rgba(255,226,140,.55)';g.lineWidth=.03;for(let i=0;i<4;i++)for(let k=0;k<3;k++){const X=-.75+i*.5,Y=-.5+k*.55+(i%2)*.25;for(let a=0;a<5;a++){const q=a*1.2566+t*.3;g.beginPath();g.arc(X+Math.cos(q)*.09,Y+Math.sin(q)*.09,.07,0,7);g.stroke()}}}
  g.restore();g.lineJoin='round';g.lineWidth=.08;g.strokeStyle='#4a1420';g.stroke(HEART);g.lineWidth=.05;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-.45,-.42,.38,Math.PI*1.02,Math.PI*1.4);g.stroke();
  // 매듭
  g.translate(0,-.62);g.fillStyle='#e0203f';g.strokeStyle='#7d0a22';g.lineWidth=.035;for(const m of[-1,1]){g.beginPath();g.moveTo(0,0);g.bezierCurveTo(m*.12,-.3,m*.5,-.28,m*.42,-.02);g.bezierCurveTo(m*.38,.16,m*.12,.1,0,0);g.fill();g.stroke()}g.beginPath();g.arc(0,0,.085,0,7);g.fill();g.stroke();g.restore();
  $('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a}rad)`;
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
/* ---------- 9단계 꽃화관: 쿠팔라의 밤, 강에 띄운 두 화관이 만나는지 본다 ---------- */
// [이름, 꽃말, 마음(열정·다정·믿음·기쁨)]
const BLOOM=[['장미','열렬한 사랑',[5,2,1,2]],['수레국화','행복',[1,3,2,5]],['데이지','순수한 마음',[1,4,3,3]],['양귀비','위로',[3,5,1,1]],['해바라기','일편단심',[3,1,5,3]],['제비꽃','진실한 사랑',[2,3,5,1]],['물망초','나를 잊지 마세요',[3,3,4,0]],['은방울꽃','다시 찾은 행복',[0,4,2,5]]];
function wreathMatch(a,b){ // f 꽃 셋, p 미는 힘(0~1), r 강물의 운(폰마다 하나씩)
  const sum=f=>[0,1,2,3].map(i=>f.reduce((z,k)=>z+BLOOM[k][2][i]-[2.25,3.125,2.875,2.5][i],0)),x=sum(a.f),y=sum(b.f),dot=(p,q)=>p.reduce((z,v,i)=>z+v*q[i],0),c=dot(x,y)/(Math.sqrt(dot(x,x)*dot(y,y))||1);
  const same=a.f.filter(k=>b.f.includes(k)).length,d=Math.abs(a.p-b.p),w=rnd((a.r^b.r)%65521+17),P=v=>Math.round(v*100);
  const rows=[
    ['꽃말',Math.round(18+8.5*(c+1)),c>.6?'두 화관의 마음이 닮았어요':c>-.1?'서로 다른 마음이 어울려요':'정반대 매력이 만났어요'],
    ['같은 꽃',[12,17,20,20][same],same>1?`${['두','세'][same-2]} 송이를 똑같이 골랐어요`:same?`${josa(BLOOM[a.f.find(k=>b.f.includes(k))][0],'을','를')} 함께 골랐어요`:'여섯 가지 꽃이 모였어요'],
    ['미는 힘',Math.round(25-17*Math.min(1,d/.6)),`${P(a.p)}%와 ${P(b.p)}%, `+(d<.12?'손발이 척척!':d<.3?'제법 비슷해요':'힘이 달랐어요')],
    ['강물',Math.round(10+10*w),w>.66?'물살이 두 화관을 모아 줘요':w>.33?'물살이 잔잔해요':'물살이 장난을 쳤어요']];
  const v=rows.reduce((z,r)=>z+r[1],0);return{rows,v,temp:v<72?42+38*Math.max(0,v-46)/26:80+19*(v-72)/28};
}
const blossom=(x,k,z)=>{ // 꽃 한 송이를 (0,0)에 반지름 z로
  const pet=(n,L,w,c,off=0,tip)=>{for(let i=0;i<n;i++){x.save();x.rotate(i/n*6.2832+off);x.fillStyle=c[i%c.length];x.beginPath();if(tip){x.moveTo(0,0);x.quadraticCurveTo(w,-L*.55,0,-L);x.quadraticCurveTo(-w,-L*.55,0,0)}else x.ellipse(0,-L*.55,w,L*.47,0,0,7);x.fill();x.strokeStyle='rgba(60,20,40,.18)';x.lineWidth=z*.03;x.stroke();x.restore()}},dot=(r,c,X=0,Y=0)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
  if(k===0){pet(6,z,z*.42,['#f0446e','#e2325e']);pet(5,z*.74,z*.34,['#ff6d8e','#f65078'],.4);pet(4,z*.5,z*.25,['#ff92aa'],.2);x.strokeStyle='#b81c46';x.lineWidth=z*.07;x.beginPath();for(let a=0;a<9;a+=.3)x.lineTo(Math.cos(a)*a*z*.028,Math.sin(a)*a*z*.028);x.stroke()}
  if(k===1){for(let i=0;i<10;i++){x.save();x.rotate(i*.62832);x.fillStyle=i%2?'#3d62f0':'#5b80ff';x.beginPath();x.moveTo(0,0);x.lineTo(-z*.25,-z*.86);x.lineTo(-z*.1,-z*.76);x.lineTo(0,-z);x.lineTo(z*.1,-z*.76);x.lineTo(z*.25,-z*.86);x.fill();x.restore()}pet(8,z*.45,z*.08,['#6b34b8','#8d56e0'])}
  if(k===2){pet(13,z,z*.15,['#ffffff','#f1f0ff']);dot(z*.3,'#ffc928');dot(z*.17,'#f3a61a')}
  if(k===3){pet(4,z*1.02,z*.55,['#ff5a34','#f2401f']);dot(z*.27,'#2c1420');dot(z*.13,'#8fae4a')}
  if(k===4){pet(15,z,z*.2,['#ffb91f','#ffd042'],0,1);pet(15,z*.85,z*.18,['#ffca2e'],.21,1);dot(z*.42,'#6d3a18');dot(z*.25,'#4a2410')}
  if(k===5){pet(5,z,z*.36,['#8b49d8','#7434c4']);pet(3,z*.5,z*.06,['#ffffff'],Math.PI);dot(z*.13,'#ffd23e')}
  if(k===6){for(const[a,b]of[[-.42,.28],[.44,.3],[0,-.42]]){x.save();x.translate(a*z,b*z);for(let i=0;i<5;i++)dot(z*.25,i%2?'#7cc4ff':'#93d2ff',Math.cos(i*1.2566)*z*.27,Math.sin(i*1.2566)*z*.27);dot(z*.13,'#fff3b0');dot(z*.06,'#f2a81e');x.restore()}}
  if(k===7){x.strokeStyle='#5fae58';x.lineWidth=z*.1;x.lineCap='round';x.beginPath();x.moveTo(-z*.75,z*.75);x.quadraticCurveTo(-z*.6,-z*.8,z*.75,-z*.6);x.stroke();for(const[a,b]of[[-.42,-.18],[.12,-.38],[.66,-.3]]){x.fillStyle='#ffffff';x.strokeStyle='rgba(80,110,90,.5)';x.lineWidth=z*.04;x.beginPath();x.moveTo(a*z,(b-.14)*z);x.bezierCurveTo((a-.36)*z,(b-.05)*z,(a-.2)*z,(b+.4)*z,(a-.32)*z,(b+.56)*z);x.quadraticCurveTo(a*z,(b+.42)*z,(a+.32)*z,(b+.56)*z);x.bezierCurveTo((a+.2)*z,(b+.4)*z,(a+.36)*z,(b-.05)*z,a*z,(b-.14)*z);x.fill();x.stroke();dot(z*.07,'#ffd23e',a*z,(b+.52)*z)}}
};
const FLO=BLOOM.map((_,k)=>{const c=document.createElement('canvas');c.width=c.height=112;const x=c.getContext('2d');x.translate(56,56);blossom(x,k,50);return c}), FLU=FLO.map(c=>c.toDataURL());

let wr=[null,null], wSel=[[],[]], wAt=0, wTimer=0, wText='', wNow=0;
$('bloom').innerHTML=BLOOM.map(([n,m],k)=>`<button type="button" class="link" data-k="${k}" aria-pressed="false" aria-label="${n}, ${m}"><img src="${FLU[k]}" alt="">${n}</button>`).join('');
const wSay=t=>$('wMsg').textContent=t;
function wDraw(){for(const b of $('bloom').children)b.setAttribute('aria-pressed',wSel[wNow].includes(+b.dataset.k));$('wGo').lastChild.textContent=wSel[wNow].length<3?`꽃 ${3-wSel[wNow].length}송이를 더 골라 주세요`:'꾹 눌렀다 떼어 화관 띄우기';kick()}
$('bloom').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,s=wSel[wNow],i=s.indexOf(k);if(i>=0)s.splice(i,1);else{if(s.length>2)s.shift();s.push(k)}wSay(i>=0?'다른 꽃을 골라 보세요':`${BLOOM[k][0]}, “${BLOOM[k][1]}”`);wDraw()};
function stage9(){
  const go=()=>{clearTimeout(wTimer);hearts=[];wr=[null,null];wSel=[[],[]];wAt=wTemp=cTemp=0;busy=false;wNow=mode==='solo'?0:mine();starAt=performance.now();show('wreath');who();$('temp').hidden=true;$('wEnd').hidden=true;$('wPick').hidden=false;
    wSay(mode==='solo'?`${names[0]}의 화관에 엮을 꽃 세 송이를 골라 주세요`:'내 화관에 엮을 꽃 세 송이를 골라 주세요');$('wNote').textContent=practice?'연습: 두 화관에 같은 꽃을 고르고 비슷한 힘으로 밀어 보세요.':'두 사람이 비슷한 힘으로 밀수록 화관이 잘 만나요.';wDraw()};
  view==='saju'?turn(go):go();
}
pad($('wGo'),(t,f)=>{
  if(view!=='wreath'||wSel[wNow].length<3||wr[wNow])return;
  const v={f:wSel[wNow].slice(),p:Math.round(f*100)/100,r:crypto.getRandomValues(new Uint16Array(1))[0]};
  if(mode==='solo'){wr[wNow]=v;who();if(!wNow){wNow=1;wSay(`이제 ${names[1]}의 화관이에요. 꽃 세 송이를 골라 주세요`);return wDraw()}return wFloat()}
  tell({k:'flo',...v});pickWr(mine(),v)});
function pickWr(i,v){wr[i]=v;who();if(wr[0]&&wr[1])return wFloat();if(wr[mine()]){$('wPick').hidden=true;wSay('내 화관이 상대의 화관을 기다리고 있어요')}else wSay('상대가 화관을 띄웠어요. 내 화관도 엮어 주세요');kick()}
function wFloat(){$('wPick').hidden=true;wSay('두 화관이 강물을 따라 흘러가요');wAt=performance.now();kick();wTimer=setTimeout(()=>{if(view==='wreath'&&wr[0]&&wr[1])readWr()},calm?700:5600)}
const WBAND=[[90,'두 화관이 꼭 붙어 함께 흘러가요'],[80,'두 화관이 강에서 만났어요'],[70,'손 닿을 듯 가까이 흘러가요'],[60,'같은 물길을 따라가고 있어요'],[0,'물길이 갈렸어요. 다시 띄워 볼까요?']];
function readWr(){
  const f=wreathMatch(...wr),t=f.temp,w=WBAND.find(x=>+t.toFixed(1)>=x[0])[1];wTemp=t;wAt=0;who();award(t,1900);wSay(w);$('wPick').hidden=true;$('wEnd').hidden=false;
  $('six').innerHTML=wr.map((v,k)=>`<div style="--w:${k?'#a9bcff':'#ff9db0'}">${v.f.map(i=>`<span><img src="${FLU[i]}" alt="">${BLOOM[i][0]}</span>`).join('')}</div>`).join('');
  $('axes9').innerHTML=f.rows.map(([l,v,x])=>`<li><b>${l}</b><span>${x}</span><span>+${v}</span></li>`).join('');
  const all=[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp,oTemp,jTemp,wTemp].filter(Boolean),avg=all.reduce((z,x)=>z+x,0)/all.length;$('wTotal').textContent=sumUp(all,avg);
  wText=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도! ${past(8)}9단계 꽃화관 ${t.toFixed(1)}°. 종합 ${avg.toFixed(1)}°, ${gradeOf(avg)}등급! ${w}`;
  heat=(t-36.5)/63.5;heatAt=performance.now();shown=36.5;count(t);kick();
}
$('next9').onclick=$('reWr').onclick=()=>{tell({k:'next9'});stage9()};
$('restart9').onclick=()=>$('restart').onclick();
$('wSend').onclick=e=>give(wText,e.currentTarget);
function garland(X,Y,q,fl,i,t,lit=1){ // 물에 뜬 화관 하나. i=0 빨강 리본, 1 파랑 리본
  const e=.5,a0=calm?0:t*.22*(i?-1:1);g.save();g.translate(X,Y+(calm?0:Math.sin(t*1.8+i*2)*q*.04));
  g.strokeStyle='rgba(255,236,190,.35)';g.lineWidth=1.4;for(let k=0;k<3;k++){const u=calm?.3+k*.2:frac(t*.35+k/3+i*.2);g.globalAlpha=(1-u)*.8;g.beginPath();g.ellipse(0,q*.12,q*(1.05+.6*u),q*(1.05+.6*u)*e,0,0,7);g.stroke()}g.globalAlpha=1;
  g.strokeStyle=i?'#7f9cff':'#ff6f8e';g.lineWidth=q*.09;g.lineCap='round';for(const m of[-.16,.16]){g.beginPath();g.moveTo(m*q,q*e*.95);g.quadraticCurveTo(m*q*3+Math.sin(t*2+m*9)*q*.1,q*.8,m*q*2.2+Math.sin(t*2.3+i)*q*.16,q*1.02);g.stroke()}
  if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=.62+.1*Math.sin(t*9+i*3);g.drawImage(ember,-q*1.5,-q*2,q*3,q*3);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  const it=[];for(let k=0;k<20;k++){const a=a0+k/20*6.2832;it.push([Math.sin(a),a,-1,k])}for(let k=0;k<9;k++)if(fl.length){const a=a0+k/9*6.2832+.17;it.push([Math.sin(a)+.01,a,fl[k%fl.length],k])}it.push([0,0,-2,0]);it.sort((p,s)=>p[0]-s[0]);
  for(const[s,a,k,n]of it){if(k===-2){g.fillStyle='#fff3d8';g.fillRect(-q*.09,-q*.42,q*.18,q*.5);if(lit){g.fillStyle='#ffb52e';g.beginPath();const h=q*(.34+.03*Math.sin(t*13+i));g.moveTo(0,-q*.42-h);g.quadraticCurveTo(q*.15,-q*.5,0,-q*.42);g.quadraticCurveTo(-q*.15,-q*.5,0,-q*.42-h);g.fill();g.fillStyle='#fff8d0';g.beginPath();g.ellipse(0,-q*.52,q*.04,q*.09,0,0,7);g.fill()}continue}
    const x=Math.cos(a)*q*.8,y=s*q*.8*e;if(k<0){g.save();g.translate(x,y);g.rotate(a*2.3+n);g.fillStyle=['#2f8a4a','#4fae58','#237242'][n%3];g.beginPath();g.ellipse(0,0,q*.25,q*.1,0,0,7);g.fill();g.restore()}else{const z=q*(k===6||k===7?.29:.26)*(1+.12*s);g.drawImage(FLO[k],x-z,y-z*1.05,z*2,z*1.9)}}
  g.restore();
}
function drawWr(now){
  drawSky(now);const hot=wTemp?heatNow(now):0,t=calm?3:now/1000,sw=swing(now,.8),own=k=>wr[k]?wr[k].f:wSel[k];let q=Math.min(W*.155,H*.26),on=wr[0]&&wr[1];
  if(!wAt&&!wTemp){const dx=Math.min(W*.24,120);q=Math.min(W*.18,H*.3);for(const k of[0,1]){g.globalAlpha=mode==='solo'?(k===wNow||wr[k]?1:.55):1;garland(cx+(k?dx:-dx),H*.56,q,own(k),k,t,!!wr[k]);g.globalAlpha=1}}
  else{const T=wTemp||wreathMatch(...wr).temp,meet=T>=79.95,end=meet?q*(T>=89.95?.62:.8):Math.min(W*.36,q*(1.3+(80-T)*.045)),u=wTemp?1:calm?1:clamp((now-wAt)/5400,0),z=1-(1-u)**1.6,far=Math.min(W*.3,150),wob=Math.sin(u*8.5)*(1-u)*q*.9,k1=.5+.5*z,gap=(far*(1-z)+end*z)+wob*.8;
    const Y=wTemp?H*.8:H*(.2+.55*z),drift=Math.sin(u*5)*(1-u)*W*.09;for(const k of[0,1])garland(cx+drift+(k?gap:-gap)*(wTemp?1:.55+.45*z),Y+(k?1:-1)*(1-u)*Math.sin(u*7)*H*.05,q*k1,own(k),k,t,1);
    if(meet&&(wTemp||u>.97)&&!calm){g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const v=frac(t*.45+rnd(i+6000)),a=rnd(i+6010)*6.28;g.globalAlpha=Math.sin(v*Math.PI);const s=8+9*rnd(i+6020);g.drawImage(ember,cx+Math.cos(a)*q*1.5*v-s,Y-q*.3-v*q*1.4*rnd(i+6030)-s,s*2,s*2)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
  if(wTemp){g.save();g.translate(cx+sw.x*R,cy+sw.y*R);g.rotate(sw.a);g.scale(R*(1+sw.k),R*(1-sw.k));g.save();g.clip(HEART);g.fillStyle='#2a2558';g.fillRect(-1.1,-1.1,2.2,2.2);
    if(hot){g.beginPath();g.moveTo(-1.2,1.1);const y=1.02-2.05*hot;for(let i=0;i<=24;i++)g.lineTo(-1.2+i*.1,y+.04*Math.sin(i*.7+t*3));g.lineTo(1.2,1.1);g.clip();const G=g.createLinearGradient(0,-1,0,1);G.addColorStop(0,'#ff7a9a');G.addColorStop(1,'#d0174a');g.fillStyle=G;g.fillRect(-1.2,-1.2,2.4,2.4);for(let i=0;i<11;i++){const s=.17+.06*rnd(i+6100),a=t*.25+i;g.save();g.globalAlpha=.85;g.translate(-.85+1.7*rnd(i+6110),-.75+1.5*rnd(i+6120));g.rotate(a);g.drawImage(FLO[own(i%2)[i%3]],-s,-s,s*2,s*2);g.restore()}}
    g.restore();g.lineJoin='round';g.lineWidth=.08;g.strokeStyle='#fff0c8';g.stroke(HEART);g.lineWidth=.05;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-.45,-.42,.38,Math.PI*1.02,Math.PI*1.4);g.stroke();g.restore();$('temp').style.transform=calm?'':`translate(${sw.x*R}px,calc(-50% + ${sw.y*R}px)) rotate(${sw.a}rad)`}
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
/* ---------- 10단계 종합 계기판: 해 본 단계의 온도를 모두 모아 평균을 낸다 ---------- */
const GC={A:'#ffcf3d',B:'#ff86a6',C:'#ffa757',D:'#74b9ff',F:'#a9b0cc'}, LEG=['폰 톡','MBTI','별점','타로','달 궁합','주역','오행','사주','꽃화관'];
const legs=()=>[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp,oTemp,jTemp,wTemp].map((t,i)=>[i,t]).filter(x=>x[1]);
let cAt=0, cTimer=0, cText='', cNow=0, cLit=-1, cPos=0, cLast=0, demo=0;
const cSay=t=>$('cMsg').textContent=t;
function cList(){const m=new Map(legs());$('nine').innerHTML=LEG.map((n,i)=>`<li style="--c:${m.has(i)?GC[gradeOf(m.get(i))]:'#888'}"><span>${i+1} ${n}</span><b>${m.has(i)?m.get(i).toFixed(1)+'°':'안 함'}</b></li>`).join('');cLit=-1}
function stage10(){
  const go=()=>{clearTimeout(cTimer);hearts=[];cAt=cTemp=cNow=0;show('gauge');who();$('temp').hidden=true;$('cEnd').hidden=true;$('cGo').hidden=false;$('cGo').style.visibility='';cList();const n=legs().length;
    cSay(demo?'연습용 예시 점수예요. 시동을 걸어 보세요':n===9?'아홉 단계를 모두 지나왔어요. 시동을 걸어 볼까요?':`지나온 ${n}개 단계를 모아 달려 볼까요?`);$('cNote').textContent=demo?'예시 점수는 다시 달릴 때마다 바뀌어요.':n===9?'아홉 단계 온도의 평균이에요.':`해 본 ${n}개 단계 온도의 평균이에요.`;kick()};
  view==='wreath'?turn(go):go();
}
function rollDemo(){const base=[94,85,68][demo++%3];[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp,oTemp,jTemp,wTemp]=Array.from({length:9},()=>Math.min(99,Math.round((base+(Math.random()-.5)*9)*10)/10))}
const LAP=.62, cLong=()=>1.5+legs().length*LAP+.7;
function needle(s){ // 시동 뒤 s초의 바늘: 끝까지 한 번 치솟고, 단계를 하나씩 더한 평균으로 오른다
  const L=legs(),E=u=>{u=clamp(u,0);return u*u*(3-2*u)};if(s<1.5)return[100*(s<.75?E(s/.7):1-E((s-.8)/.6)),0];
  let sum=0,prev=0,q=(s-1.5)/LAP;for(let i=0;i<L.length;i++){sum+=L[i][1];const a=sum/(i+1);if(q<i+1)return[prev+(a-prev)*E((q-i)*1.35),i+(q-i>.25?1:0)];prev=a}return[prev,L.length]}
function drive(){if(cAt||!legs().length)return;$('cGo').style.visibility='hidden';$('cEnd').hidden=true;cTemp=0;cLit=-1;$('grade').hidden=true;$('bell').hidden=true;erosOff();cSay('부릉! 사랑의 온도를 모두 모으는 중이에요');buzz([40,60,40,60,120]);cAt=performance.now();kick();clearTimeout(cTimer);cTimer=setTimeout(()=>{if(view==='gauge'&&cAt)readCar()},calm?600:cLong()*1000)}
$('cGo').onclick=()=>{tell({k:'go10'});drive()};
$('reCar').onclick=()=>{if(demo){rollDemo();cList()}tell({k:'go10'});cAt=0;drive()};
const CBAND={A:'사랑의 고속도로를 시원하게 달려요',B:'순풍을 타고 신나게 달려요',C:'경치를 즐기며 나란히 달려요',D:'천천히 예열하는 중이에요',F:'시동부터 다시 걸어 볼까요?'};
function readCar(){
  const L=legs(),t=L.reduce((z,x)=>z+x[1],0)/L.length,G=gradeOf(t),w=CBAND[G],s=[...L].sort((a,b)=>b[1]-a[1]),nm=x=>`${x[0]+1}단계 ${LEG[x[0]]} ${x[1].toFixed(1)}°`;
  if(cAt&&!demo)keep(t,L.length);cAt=0;cTemp=t;cNow=t;who();cList();award(t,1100);cSay(w);$('cGo').hidden=true;$('cEnd').hidden=false;
  $('cBest').textContent=L.length>1?`가장 뜨거운 단계: ${nm(s[0])}\n더 데워 볼 단계: ${nm(s[s.length-1])}`:'';$('cBest').style.whiteSpace='pre-line';
  $('cTotal').textContent=`${demo?'예시 ':''}최종 사랑의 온도 ${t.toFixed(1)}° · ${G}등급`;$('cTotal').hidden=false;
  cText=`${demo?'[연습 예시] ':''}${josa(names[0],'과','와')} ${names[1]}의 최종 사랑의 온도! ${past(9)}${L.length}개 단계 종합 ${t.toFixed(1)}°, ${G}등급! ${w}`;kick();
}
$('next10').onclick=()=>{tell({k:'next10'});stage10()};
$('restart10').onclick=()=>$('restart').onclick();
$('cSend').onclick=e=>give(cText,e.currentTarget);
function drawCar(now){
  let lit=0,v=0;const s=(now-cAt)/1000;
  if(cAt){if(calm){v=0}else[v,lit]=needle(s);if(!calm&&v>3)v+=.5*Math.sin(now/31)+.35*Math.sin(now/17)}else if(cTemp){v=cTemp+(calm?0:.35*Math.sin(now/90)*Math.sin(now/410));lit=9}else v=calm?0:0;
  cNow=v;if(lit!==cLit){cLit=lit;const on=legs().slice(0,lit).map(x=>x[0]);[...$('nine').children].forEach((e,i)=>e.classList.toggle('on',on.includes(i)))}
  drawSky(now);const r=R,A0=Math.PI*.75,A=x=>A0+Math.PI*1.5*clamp(x/100,0),run=cAt||cTemp,sh=cAt&&!calm?Math.sin(now/19)*.8:0;
  g.save();g.translate(cx+sh,cy);
  // 테두리와 판
  let G=g.createLinearGradient(-r,-r,r,r);G.addColorStop(0,'#fdf6ff');G.addColorStop(.3,'#8d86b8');G.addColorStop(.55,'#f4ecff');G.addColorStop(1,'#5a5388');g.shadowColor='rgba(255,90,150,.55)';g.shadowBlur=run?26:10;g.fillStyle=G;g.beginPath();g.arc(0,0,r*1.09,0,7);g.fill();g.shadowBlur=0;
  G=g.createRadialGradient(0,-r*.2,r*.1,0,0,r*1.03);G.addColorStop(0,'#3a2a68');G.addColorStop(.7,'#191338');G.addColorStop(1,'#0c0922');g.fillStyle=G;g.beginPath();g.arc(0,0,r*1.02,0,7);g.fill();
  // 등급 구간
  g.lineCap='butt';for(const[a,b,k]of[[0,60,'F'],[60,70,'D'],[70,80,'C'],[80,90,'B'],[90,100,'A']]){const hit=run&&v>=a&&(v<b||b===100);g.strokeStyle=GC[k];g.globalAlpha=hit?1:.55;g.lineWidth=r*(hit?.1:.07);g.beginPath();g.arc(0,0,r*.94,A(a)+.012,A(b)-.012);g.stroke();g.globalAlpha=1;const m=A((a+b)/2),q=r*.55;g.fillStyle=hit?GC[k]:'rgba(255,246,226,.5)';g.font=`${hit?700:400} ${r*(hit?.17:.13)}px Pretendard,"Apple SD Gothic Neo",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(k,Math.cos(m)*q,Math.sin(m)*q)}
  // 눈금과 숫자
  for(let i=0;i<=50;i++){const a=A(i*2),big=i%5===0,c=Math.cos(a),n=Math.sin(a);g.strokeStyle=big?'#fff6e2':'rgba(255,246,226,.5)';g.lineWidth=big?2.6:1.2;g.beginPath();g.moveTo(c*r*.885,n*r*.885);g.lineTo(c*r*(big?.79:.84),n*r*(big?.79:.84));g.stroke();if(big){g.fillStyle='#fff6e2';g.font=`${r*.105}px system-ui,sans-serif`;g.fillText(i*2,c*r*.7,n*r*.7)}}
  // 디지털 온도계
  g.fillStyle='#07051a';g.strokeStyle='rgba(255,134,166,.6)';g.lineWidth=1.5;g.beginPath();g.roundRect(-r*.4,r*.42,r*.8,r*.33,r*.07);g.fill();g.stroke();const K=GC[gradeOf(Math.max(0,v))];g.fillStyle=run?K:'#6d6694';g.shadowColor=K;g.shadowBlur=run?10:0;g.font=`700 ${r*.25}px ui-monospace,Menlo,monospace`;g.fillText((cTemp&&!cAt?cTemp:Math.max(0,v)).toFixed(1)+'°',0,r*.595);g.shadowBlur=0;
  g.fillStyle='rgba(255,246,226,.75)';g.font=`${r*.1}px Pretendard,"Apple SD Gothic Neo",sans-serif`;g.fillText('사랑의 온도',0,r*.87);
  // 바늘과 하트 축
  g.save();g.rotate(A(v));g.shadowColor='#ff2d63';g.shadowBlur=14;g.fillStyle='#ff3d6e';g.beginPath();g.moveTo(-r*.2,-r*.032);g.lineTo(r*.8,-r*.008);g.lineTo(r*.83,0);g.lineTo(r*.8,r*.008);g.lineTo(-r*.2,r*.032);g.fill();g.shadowBlur=0;g.fillStyle='#ffd7e0';g.fillRect(r*.05,-r*.006,r*.72,r*.008);g.restore();
  const b=r*.155*(1+(calm?0:.09*Math.abs(Math.sin(now/(cAt?130:380)))));g.save();g.scale(b,b);g.fillStyle='#ff2456';g.fill(HEART);g.strokeStyle='#fff0c8';g.lineWidth=.13;g.stroke(HEART);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.1;g.lineCap='round';g.beginPath();g.arc(-.45,-.42,.36,Math.PI*1.02,Math.PI*1.4);g.stroke();g.restore();
  // 유리 반사
  g.globalAlpha=.1;g.fillStyle='#fff';g.beginPath();g.arc(0,0,r,Math.PI*1.08,Math.PI*1.86);g.quadraticCurveTo(0,-r*.42,-r*.96,-r*.25);g.fill();g.globalAlpha=1;g.restore();
  if(!calm&&$('eros').hidden&&$('fan').hidden)raf=requestAnimationFrame(draw);
}
$('mSend').onclick=e=>give(mText,e.currentTarget);

function begin(){
  demo=0;
  if(view!=='play')navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});
  types=['',''];bTemp=mTemp=sTemp=tTemp=lTemp=gTemp=oTemp=jTemp=wTemp=cTemp=0;stars=[null,null];import('./eros.js?v=30').catch(()=>{});show('play');who();
  $('pm').classList.toggle('guest',!isHost);reset();
}
function reset(){
  clearTimeout(timer);rounds=[];pend=[null,null];busy=false;hearts=[];aOK=nearNo=false;nearStop();$('bell').hidden=$('grade').hidden=true;erosOff();cool();kick();shown=36.5;$('temp').hidden=true;$('log').innerHTML='';
  $('end').hidden=true;controls(true);prompt_();
}
function controls(on){$('pads').hidden=!on||mode!=='solo';$('pm').hidden=!on||mode!=='duo'||sensorOn;$('sensor').hidden=!on||mode!=='duo'||sensorOn}
function prompt_(){
  const n=rounds.length+1;
  say(mode==='solo'?`${n}번째 하트: 둘이 함께 꾹 눌렀다가 가득 찼을 때 동시에 떼세요`:sensorOn?`${n}번째 하트: 두 폰을 톡 부딪쳐 보세요`:'센서를 켜고 두 폰을 톡 부딪쳐 보세요');
}

/* ---------- 측정: 세기 → 하트 크기, 타이밍과 균형 → 하트 양 ---------- */
function score(a,b){
  const dt=Math.abs(a.t-b.t), size=(a.f+b.f)/2, amount=.6*Math.exp(-dt/220)+.4*(1-Math.abs(a.f-b.f));
  return{size,n:Math.round(8+52*amount),temp:36.5+63.5*(.5*size+.5*amount),dt:Math.round(dt)};
}
function bump(side,t,f){ // 방장(또는 한 폰 모드)만 계산한다
  if(busy||rounds.length>=ROUNDS)return;
  pend[side]={t,f};const[a,b]=pend;
  if(a&&b&&Math.abs(a.t-b.t)<900){clearTimeout(timer);pend=[null,null];const r=score(a,b);tell({k:'round',r});land(r);return}
  clearTimeout(timer);
  timer=setTimeout(()=>{pend=[null,null];tell({k:'miss'});miss()},1300);
}
const miss=()=>{if(!busy&&view==='play'&&rounds.length<ROUNDS)say(mode==='solo'?'한 사람만 뗐어요. 둘이 함께 다시 해 보세요':'한쪽 폰에서만 느껴졌어요. 다시 한번 톡!')};
function land(r){
  if(view!=='play')return;
  busy=true;rounds.push(r);const last=rounds.length>=ROUNDS,mean=rounds.reduce((s,x)=>s+x.temp,0)/rounds.length;
  buzz([40,40,Math.round(60+200*r.size)]);
  say(r.dt<60?'완벽하게 통했어요!':r.dt<250?'마음이 거의 동시에 닿았어요':'조금 엇갈렸지만 닿았어요');
  pour(r.n,r.size);count(mean);
  const li=document.createElement('li');
  li.innerHTML=`<span>${rounds.length}번째</span><div>크기 ${Math.round(r.size*100)}<u style="width:${Math.max(4,r.size*100)}%"></u></div><div>양 ${r.n}개<u style="width:${r.n/60*100}%"></u></div><span class="num">${r.temp.toFixed(1)}°</span>`;
  $('log').append(li);
  if(last)controls(false);
  setTimeout(()=>{if(view!=='play'||!rounds.includes(r))return;busy=false;if(last)finish(mean);else prompt_()},calm?900:2500);
}
function count(to){
  const el=$('temp'),from=shown,t0=performance.now();shown=to;el.hidden=false;
  const f=n=>{const u=calm?1:clamp((n-t0-500)/1500);if(shown!==to)return;el.textContent=(from+(to-from)*(1-(1-u)**3)).toFixed(1)+'°';if(u<1)requestAnimationFrame(f)};f(t0);
}
const BANDS=[[90,'펄펄 끓어요. 지금 바로 안아 주세요'],[80,'뜨겁게 타오르는 사이예요'],[70,'따끈따끈, 자꾸 생각나는 사이예요'],[60,'기분 좋게 데워지는 중이에요'],[0,'은은한 온기예요. 한 번 더 부딪쳐 볼까요?']];
let result='';
function finish(m){const b=BANDS.find(x=>m>=x[0])[1];
  say(`${josa(names[0],'과','와')} ${names[1]}: ${b}`);
  result=`${josa(names[0],'과','와')} ${names[1]}의 사랑의 온도는 ${m.toFixed(1)}°, ${gradeOf(m)}등급! ${b}. 하트 ${rounds.reduce((s,r)=>s+r.n,0)}개`; 
  heatUp(clamp((m-36.5)/63.5),false);
  $('end').hidden=false;award(m,0)}
$('again').onclick=()=>{tell({k:'again'});reset()};
async function give(text,btn,url){
  if(!url)return shareCard(text);
  if(navigator.share){try{await navigator.share(url?{title:text,url}:{text});return}catch(e){if(e.name==='AbortError')return}}
  const old=btn.textContent;try{await navigator.clipboard.writeText(url||text);btn.textContent='복사했어요'}catch{btn.textContent='복사하지 못했어요'}
  setTimeout(()=>btn.textContent=old,1800)}
$('send').onclick=e=>give(result,e.currentTarget);

/* ---------- 꾹 누르기 ---------- */
function pad(el,fire,key){
  let t0=0,fr=0;const val=()=>{const x=((performance.now()-t0)/1100)%2;return x<1?x:2-x};
  const tick=()=>{el.style.setProperty('--f',val());fr=requestAnimationFrame(tick)};
  const down=()=>{if(t0||busy)return;t0=performance.now();tick()};
  const up=ok=>{if(!t0)return;const f=val();t0=0;cancelAnimationFrame(fr);el.style.setProperty('--f',0);if(ok)fire(Date.now(),clamp(f,.05))};
  el.onpointerdown=e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch{}down()};
  el.onpointerup=()=>up(true);el.onpointercancel=()=>up(false);el.oncontextmenu=e=>e.preventDefault();
  const mine=e=>!el.hidden&&el.offsetParent&&(e.target===el&&(e.key===' '||e.key==='Enter')||key&&e.code===key&&e.target.tagName!=='INPUT');
  addEventListener('keydown',e=>{if(mine(e)){e.preventDefault();if(!e.repeat)down()}});
  addEventListener('keyup',e=>{if(mine(e)){e.preventDefault();up(true)}});
}
const local=(t,f)=>{if(busy)return;if(isHost)bump(0,t,f);else tell({k:'bump',t:t+offset,f})};
pad($('pa'),(t,f)=>bump(0,t,f),'KeyF');pad($('pb'),(t,f)=>bump(1,t,f),'KeyJ');pad($('pm'),local);
$('startSolo').onclick=()=>{mode='solo';isHost=true;names=[nm('n1',alone?'나':'왼쪽'),nm('n2',alone?'파트너':'오른쪽')];if(alone){practice=true;walked=false;wake()}jump(+$('st1').value||1)};
function jump(n,sd=crypto.getRandomValues(new Uint32Array(1))[0]){ // 고른 단계부터 시작한다
  demo=0;if(n<=1)return begin();
  navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});import('./eros.js?v=30').catch(()=>{});
  clearTimeout(timer);rounds=[];types=['',''];stars=[null,null];bTemp=mTemp=sTemp=tTemp=lTemp=gTemp=oTemp=jTemp=wTemp=cTemp=0;aOK=nearNo=false;nearStop();turnNo=0;$('pm').classList.toggle('guest',!isHost);
  if(n===10)rollDemo();
  [0,0,stage2,stage3,()=>stage4(sd,1),stage5,stage6,stage7,stage8,stage9,stage10][n]();
}

/* ---------- 충격 센서 ---------- */
let peak=0,hit=0,quiet=0,got=false;const grav=[0,0,0];
function motion(e){
  let a=e.acceleration,m;
  if(a&&a.x!=null)m=Math.hypot(a.x,a.y,a.z);
  else{a=e.accelerationIncludingGravity;if(!a||a.x==null)return;const v=[a.x,a.y,a.z];m=Math.hypot(...v.map((x,i)=>{grav[i]=got?grav[i]*.9+x*.1:x;return x-grav[i]}))}
  if(!got){got=sensorOn=true;if(view==='play'&&rounds.length<ROUNDS){controls(true);if(!busy)prompt_()}}
  const now=Date.now();
  if(view==='gua'&&m>11&&now>quiet){quiet=now+1500;toss();return}
  if(view!=='play'||mode!=='duo'||busy||now<quiet)return;
  if(!hit){if(m>7){hit=now;peak=m;setTimeout(()=>{const t=hit,p=peak;hit=0;quiet=Date.now()+500;local(t,clamp((p-6)/34,.05))},130)}}
  else peak=Math.max(peak,m);
}
$('sensor').onclick=async()=>{
  try{if(typeof DeviceMotionEvent==='undefined')throw 0;
    if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')throw 1;
    addEventListener('devicemotion',motion);say('센서를 확인하는 중…');
    setTimeout(()=>{if(!got)say('이 기기에서는 센서가 잡히지 않아요. 아래 버튼을 꾹 눌렀다 떼세요')},900);
  }catch(e){say(e===1?'센서 사용이 거부됐어요. 앱을 완전히 닫았다 열면 다시 물어봐요. 아래 버튼으로도 할 수 있어요':'이 기기에서는 센서를 쓸 수 없어요. 아래 버튼을 꾹 눌렀다 떼세요')}
};

/* ---------- 두 폰 연결 (WebRTC) ---------- */
const PRE='love-ondo-kr-', tell=m=>{if(conn?.open)conn.send(m)};
const mk=id=>id?new Peer(id,window.PEER_OPTS||{}):new Peer(window.PEER_OPTS||{});
const WHY={'peer-unavailable':'그 숫자의 방이 없어요. 상대 폰에 숫자가 떠 있는지 확인하세요','unavailable-id':'잠시 후 다시 방을 만들어 주세요','browser-incompatible':'이 브라우저는 폰끼리 연결할 수 없어요'};
function fail(t){if(!peer&&!conn)return;bye();show('duo');$('linkMsg').textContent=t}
const num=v=>typeof v==='number'&&isFinite(v);
let code='', key='', startSeed=0;
function wire(c,back=false){
  conn=c;
  const hi=()=>{tell({k:'hi',name:nm('me',isHost?'하나':'둘'),key:isHost?key:undefined,...(isHost&&!back?{st:+$('st').value||1,sd:startSeed=crypto.getRandomValues(new Uint32Array(1))[0]}:{})});if(back)tell({k:'near',on:near.on});if(!isHost){bestRtt=1e9;for(let i=0;i<8;i++)setTimeout(()=>tell({k:'ping',t:Date.now()}),i*180)}};
  if(c.open)hi();else c.on('open',hi);
  c.on('data',m=>{
    if(c!==conn||!m)return;near.seen=Date.now();
    if(m.k==='hi'&&back)nearSay();
    else if(m.k==='near'){near.peer=!!m.on;if(!near.peer)near.you=null;else if(near.on)sendLoc();if(view==='near')nearSay();else bellShow()}
    else if(m.k==='loc'&&near.on&&near.peer&&num(m.la)&&num(m.lo)&&num(m.ac)){near.you={la:m.la,lo:m.lo,ac:m.ac};measure()}
    else if(m.k==='fan'&&near.on&&near.peer&&near.armed)fanfare();
    else if(m.k==='hi'){if(!isHost)key=String(m.key||'');const o=String(m.name||'상대').slice(0,10),me=nm('me',isHost?'하나':'둘');names=isHost?[me,o]:[o,me];types=['',''];mode='duo';if(isHost)jump(+$('st').value||1,startSeed);else jump(Number.isInteger(m.st)&&m.st>=1&&m.st<=9?m.st:1,num(m.sd)?m.sd>>>0:1)}
    else if(m.k==='next'&&(view==='mbti'||(view==='play'||view==='near')&&rounds.length>=ROUNDS))stage2();
    else if(m.k==='quiz'&&view==='mbti'&&!types[isHost?1:0])$('mMsg').textContent=m.off?(types[mine()]?'상대가 고르기를 기다리고 있어요':'내 MBTI를 고르세요'):types[mine()]?'상대가 MBTI를 알아보는 중이에요. 잠깐만 기다려 주세요':'상대는 MBTI를 알아보는 중이에요. 내 MBTI를 고르세요';
    else if(m.k==='type'&&view==='mbti'&&okType(m.t))pickType(isHost?1:0,m.t);
    else if(m.k==='ping'&&num(m.t))tell({k:'pong',t:m.t,h:Date.now()});
    else if(m.k==='pong'&&num(m.t)&&num(m.h)){const n=Date.now(),rtt=n-m.t;if(rtt<bestRtt){bestRtt=rtt;offset=m.h-(m.t+n)/2}}
    else if(m.k==='bump'&&isHost&&num(m.t)&&num(m.f))bump(1,m.t,clamp(m.f));
    else if(m.k==='round'&&!isHost&&m.r&&['size','n','temp','dt'].every(k=>num(m.r[k])))land({size:clamp(m.r.size),n:clamp(Math.round(m.r.n),0,60),temp:m.r.temp,dt:m.r.dt});
    else if(m.k==='miss'&&!isHost)miss();
    else if(m.k==='next3'&&(view==='mbti'&&mTemp||view==='star'||view==='near'&&mTemp))stage3();
    else if(m.k==='star'&&view==='star'&&Array.isArray(m.s)&&m.s.length===3&&m.s.every(x=>Number.isInteger(x)&&x>=0&&x<12))pickStar(isHost?1:0,m.s);
    else if(m.k==='next4'&&num(m.s)&&num(m.n)&&sTemp&&['star','tarot','near'].includes(view)&&(view!=='tarot'||m.n>turnNo||m.n===turnNo&&m.s<seed))stage4(m.s>>>0,m.n);
    else if(m.k==='card'&&view==='tarot'&&m.s===seed&&Number.isInteger(m.p)&&m.p>=0&&m.p<22)pickCard(isHost?1:0,m.p);
    else if(m.k==='next5'&&tTemp&&['tarot','moon','near'].includes(view))stage5();
    else if(m.k==='moon'&&view==='moon'&&Number.isInteger(m.q)&&m.q>=0&&m.q<108&&Number.isInteger(m.p)&&m.p>=0&&m.p<16)pickMoon(isHost?1:0,{q:m.q,p:m.p});
    else if(m.k==='next6'&&lTemp&&['moon','gua','near'].includes(view))stage6();
    else if(m.k==='gua'&&view==='gua'&&Array.isArray(m.l)&&m.l.length<=3&&m.l.every(x=>x===6||x===7||x===8||x===9)){const i=isHost?1:0;if(m.l.length>yao[i].length){yao[i].splice(0,3,...m.l);gDraw(i);gDone()}}
    else if(m.k==='next7'&&gTemp&&['gua','ohaeng','saju','wreath','gauge','near'].includes(view))stage7();
    else if(m.k==='oh'&&view==='ohaeng'&&Number.isInteger(m.d)&&m.d>=0&&m.d<60&&Array.isArray(m.c)&&m.c.length===5&&m.c.every(x=>Number.isInteger(x)&&x>=0&&x<=8))pickOh(isHost?1:0,{d:m.d,c:m.c});
    else if(m.k==='next8'&&oTemp&&['ohaeng','saju','wreath','gauge','near'].includes(view))stage8();
    else if(m.k==='ju'&&view==='saju'&&Array.isArray(m.p)&&(m.p.length===3||m.p.length===4)&&m.p.every(x=>Number.isInteger(x)&&x>=0&&x<60))pickJu(isHost?1:0,m.p.slice());
    else if(m.k==='next9'&&jTemp&&['saju','wreath','gauge','near'].includes(view))stage9();
    else if(m.k==='flo'&&view==='wreath'&&!wr[isHost?1:0]&&Array.isArray(m.f)&&m.f.length===3&&new Set(m.f).size===3&&m.f.every(x=>Number.isInteger(x)&&x>=0&&x<8)&&num(m.p)&&m.p>=0&&m.p<=1&&Number.isInteger(m.r)&&m.r>=0&&m.r<65536)pickWr(isHost?1:0,{f:m.f.slice(),p:m.p,r:m.r});
    else if(m.k==='next10'&&wTemp&&['wreath','gauge','near'].includes(view))stage10();
    else if(m.k==='goto'&&(stageNo()||view==='near')&&Number.isInteger(m.n)&&m.n>=1&&m.n<=10&&num(m.s))goTo(m.n,m.s>>>0);
    else if(m.k==='go10'&&view==='gauge')drive();
    else if(m.k==='again'&&['play','mbti','near','star','tarot','moon','gua','ohaeng','saju','wreath','gauge'].includes(view))begin();
  });
  c.on('close',()=>{if(c===conn&&near.on){conn=null;nearSay()}else if(c===conn)fail('상대 폰과 연결이 끊겼어요. 다시 연결해 주세요')});
}
function watch(p){
  p.on('error',e=>{if(p===peer&&!near.on&&!(conn?.open))fail(WHY[e.type]||'연결하지 못했어요. 인터넷을 확인하고 다시 해 보세요')});
  p.on('disconnected',()=>{if(p===peer&&!p.destroyed)try{p.reconnect()}catch{}});
}
function openHost(){
  const p=peer=mk(PRE+code);watch(p);
  p.on('open',()=>{if(p===peer&&!conn)$('waitMsg').textContent='상대를 기다리고 있어요'});
  p.on('connection',c=>{const back=!!key&&c.metadata?.key===key;
    if(p!==peer||!back&&(conn||near.on)){c.on('open',()=>c.close());return}
    if(conn){const o=conn;conn=null;o.close()}wire(c,back)});
}
$('make').onclick=()=>{
  bye();isHost=true;key=Array.from(crypto.getRandomValues(new Uint32Array(3)),x=>x.toString(36)).join('');code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
  $('code').textContent=code;$('waitMsg').textContent='방을 여는 중';show('wait');roomQR();
  openHost();
};
$('join').onclick=()=>{
  code=$('inCode').value.replace(/\D/g,'');if(code.length!==6){$('linkMsg').textContent='입장 숫자 6자리를 적어 주세요';return}
  bye();isHost=false;$('linkMsg').textContent='연결하는 중…';const p=peer=mk();watch(p);
  p.on('open',()=>{if(p===peer&&!conn)wire(p.connect(PRE+code,{reliable:true}))});
  setTimeout(()=>{if(p===peer&&!conn?.open)fail('연결이 오래 걸려요. 두 폰을 같은 와이파이에 연결하고 다시 해 보세요')},15000);
};
$('inCode').onkeydown=e=>{if(e.key==='Enter')$('join').click()};
$('goGift').onclick=()=>show('gift');
$('share').onclick=e=>give('사랑의 온도',e.currentTarget,location.href.split('#')[0]);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(view==='play'||view==='near'))navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{})});

/* ---------- 가까워지면 팡파레: A등급인 두 사람이 모두 허락했을 때만 ---------- */
const NEAR=30, FAR=80; // m. 한 번 울리면 FAR보다 멀어졌다가 와야 다시 울린다
var near={on:false,peer:false,me:null,you:null,armed:false,far:0,level:0,watch:null,beat:0,seen:0}, actx=null;
function bellShow(){const on=near.on&&!practice,ok=aOK&&(practice||mode==='duo'&&(on||!!conn?.open))&&(view==='play'&&rounds.length>=ROUNDS||view==='mbti'&&!!mTemp||view==='star'&&!!sTemp||view==='tarot'&&!!tTemp||view==='moon'&&!!lTemp||view==='gua'&&!!gTemp||view==='ohaeng'&&!!oTemp||view==='saju'&&!!jTemp||view==='wreath'&&!!wTemp||view==='gauge'&&!!cTemp);$('bell').hidden=!ok;$('bell').classList.toggle('call',near.peer||on);$('bell').lastChild.innerHTML=on?(near.peer?'팡파레<br>켜짐':'상대 허락<br>기다림'):near.peer?'상대가<br>기다려요':'가까워지면<br>팡파레'}
function nearUI(){const on=near.on;$('autoPL').hidden=!practice;$('nTell').hidden=on;$('nTry').hidden=$('nYes').hidden=practice&&on;$('nYes').textContent=on?'켜 둔 채 결과로 돌아가기':practice?'파트너 걸어오게 하기':'허락하고 자동으로 켜기';$('nNo').textContent=on?'멈추고 결과로 돌아가기':'결과로 돌아가기'}
$('bell').onclick=()=>{erosOff();show('near');$('temp').hidden=true;
  $('nTell').textContent=practice?'연습이라 내 위치는 쓰지 않아요. 파트너가 멀리 갔다가 다시 걸어오는 걸 흉내 내요. 미디어 음량을 올려 두세요.':TELL;nearUI();nearSay();kick()};
const TELL=$('nTell').textContent;
function nearSay(t){if(view!=='near')return;
  $('nMsg').textContent=t||(!near.on?(near.peer?'상대는 허락했어요. 나도 허락할까요?':'서로 가까이 오면 팡파레를 울릴까요?')
    :!conn?.open&&!practice?'상대 폰을 다시 찾는 중이에요':!near.peer?'상대의 허락을 기다리고 있어요':!near.me||!near.you?'서로의 위치를 찾는 중이에요'
    :near.level===4?(near.armed?'바로 곁이에요!':'지금 함께 있네요. 멀어졌다 다시 가까워지면 울려요'):['','아직 멀리 있어요','같은 동네쯤에 있어요','꽤 가까워졌어요'][near.level]||'위치 신호가 약해요. 하늘이 보이는 곳이 좋아요')}
function wake(){ // 소리는 손가락이 닿은 순간에만 켤 수 있다
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  try{actx=actx||new (window.AudioContext||webkitAudioContext)();actx.resume()}catch{}
}
$('nYes').onclick=()=>{
  wake();
  if(near.on)return back();
  if(practice)return walk();
  setAuto(true);nearStart();
};
const setAuto=on=>{$('auto').checked=$('autoP').checked=on;save('auto',on?'1':'')}; // 연습과 실제가 함께 쓰는 설정 하나
setAuto(load('auto')==='1');
$('auto').onchange=$('autoP').onchange=e=>{const on=e.target.checked,note=t=>{if(view==='near')nearSay(t);else $('linkMsg').textContent=t||''};setAuto(on);note();if(!on)return;wake();
  if(!navigator.geolocation){setAuto(false);note('이 기기에서는 위치를 쓸 수 없어요');return}
  navigator.geolocation.getCurrentPosition(()=>{},x=>{if(x.code===1){setAuto(false);note('위치 사용이 거부됐어요. 폰 설정에서 이 앱의 위치를 허용해 주세요')}},{timeout:20000})};
addEventListener('pointerup',()=>{if($('auto').checked&&mode==='duo'&&conn)wake()}); // 자동으로 울릴 소리를 미리 준비
function nearStart(){
  if(!navigator.geolocation)return nearSay('이 기기에서는 위치를 쓸 수 없어요');
  Object.assign(near,{on:true,me:null,armed:false,far:0,level:0,seen:Date.now()});tell({k:'near',on:true});
  nearUI();nearSay();bellShow();
  near.watch=navigator.geolocation.watchPosition(x=>{near.me={la:x.coords.latitude,lo:x.coords.longitude,ac:x.coords.accuracy};sendLoc();measure()},
    e=>{if(e.code!==1)return near.me||nearSay('위치를 찾는 중이에요. 하늘이 보이는 곳이 좋아요');nearStop();nearUI();bellShow();nearSay('위치 사용이 거부됐어요. 폰 설정에서 이 앱의 위치를 허용해 주세요')},
    {enableHighAccuracy:true,maximumAge:2000,timeout:20000});
  near.beat=setInterval(pulse,3000);
};
function nearStop(){if(!near.on)return;near.on=false;clearTimeout(near.sim);near.watch!==null&&navigator.geolocation?.clearWatch(near.watch);near.watch=null;if(practice)near.peer=false;clearInterval(near.beat);near.me=near.you=null;near.armed=false;near.level=0;tell({k:'near',on:false})}
function walk(){ // 연습: 파트너가 멀어졌다가 돌아온다
  Object.assign(near,{on:true,peer:true,me:{},you:{},armed:false,level:4});nearUI();
  const road=[4,3,2,1,1,2,3,4];let i=0;
  const step=()=>{near.level=road[i];near.armed=i>=3;nearSay();kick();
    if(++i<road.length)near.sim=setTimeout(step,1800);
    else{fanfare();near.sim=setTimeout(()=>{nearStop();nearUI();$('nYes').textContent='한 번 더 출발시키기';nearSay('팡파레가 잘 울렸나요?');kick()},8200)}};step();
}
$('goAlone').onclick=()=>soloForm(true);
function sendLoc(){if(near.on&&near.peer&&near.me)tell({k:'loc',...near.me})}
function pulse(){ // 3초마다 안부를 보내고, 끊겼으면 다시 잇는다
  if(conn?.open&&near.peer&&Date.now()-near.seen>13000){const c=conn;conn=null;near.you=null;try{c.close()}catch{}}
  if(conn?.open){near.peer&&near.me?sendLoc():tell({k:'near',on:true});return}
  nearSay();
  if(!peer||peer.destroyed){if(isHost)openHost();else{peer=mk();watch(peer)}}
  else if(peer.disconnected)try{peer.reconnect()}catch{}
  else if(!isHost&&peer.open){if(conn&&Date.now()-near.tried<8000)return;const o=conn;conn=null;try{o?.close()}catch{}near.tried=Date.now();wire(peer.connect(PRE+code,{reliable:true,metadata:{key}}),true)}
}
function metres(a,b){const k=Math.PI/180,x=Math.sin((b.la-a.la)*k/2),y=Math.sin((b.lo-a.lo)*k/2);return 12742000*Math.asin(Math.min(1,Math.sqrt(x*x+Math.cos(a.la*k)*Math.cos(b.la*k)*y*y)))}
function measure(){
  const{me,you}=near;if(!near.on||!near.peer||!me||!you)return;
  if(Math.max(me.ac,you.ac)>120){near.level=0;nearSay();return}
  const d=metres(me,you)-Math.min(15,(me.ac+you.ac)/4);near.level=d<=NEAR?4:d<=FAR?3:d<=300?2:1;
  near.far=d>FAR?near.far+1:0;if(near.far>=2)near.armed=true;
  if(near.armed&&near.level===4){tell({k:'fan'});fanfare()}else nearSay();kick();
}
$('nNo').onclick=()=>{nearStop();nearNo=true;back()};
function back(){hush=true;
  if(cTemp){show('gauge');return readCar()}
  if(wTemp){show('wreath');return readWr()}
  if(jTemp){show('saju');return readJu()}
  if(oTemp){show('ohaeng');return readOh()}
  if(gTemp){show('gua');return readGua()}
  if(lTemp){show('moon');return readMoon()}
  if(tTemp){show('tarot');return readCards()}
  if(sTemp){show('star');who();return readStars()}
  if(types[0]&&types[1]){show('mbti');who();boilNow()}
  else{show('play');who();controls(false);$('temp').hidden=false;finish(rounds.reduce((t,x)=>t+x.temp,0)/rounds.length)}}
function drawNear(now){ // 가까울수록 두 하트가 모인다
  const n=near,gap=[.3,.3,.26,.21,.13][n.on&&n.peer?n.level:0]*Math.min(W,440),y=H*.52,b=1+(calm?0:.05*Math.sin(now/260)),s=Math.min(W,H)*.14,lit=n.on&&n.peer&&(practice||conn?.open);
  n.x=n.x===undefined||calm?gap:n.x+(gap-n.x)*.05;
  for(const[d,c,on]of[[-1,'#e5173f',isHost?n.on:n.peer],[1,'#2746d8',isHost?n.peer:n.on]]){const x=W/2+d*n.x;
    if(on)for(let i=0;i<3;i++){const u=calm?(i+1)/4:frac(now/2600+i/3);g.globalAlpha=(1-u)*.55;g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(x,y,s*(1+u*1.5),0,7);g.stroke()}
    g.globalAlpha=on?1:.35;one(x,y,s*(on?b:1),calm?0:.17*Math.sin(now/270)*(on?1:.5)*-d,c)}
  g.globalAlpha=1;if(lit){g.strokeStyle='#ffc83a';g.lineWidth=5;g.lineCap='round';g.setLineDash([1,13]);g.lineDashOffset=calm?0:-now/40;g.beginPath();g.moveTo(W/2-n.x+s,y);g.quadraticCurveTo(W/2,y-H*.32,W/2+n.x-s,y);g.stroke();g.setLineDash([])}
  if(!calm)raf=requestAnimationFrame(draw);
}
let brassOut=null;
function brass(){ // 직접 지은 짧은 팡파레
  if(!actx)return;actx.resume?.();const T=actx.currentTime+.06,out=actx.createDynamicsCompressor(),vol=actx.createGain();vol.gain.value=1.15;brassOut?.disconnect();brassOut=vol;out.connect(vol).connect(actx.destination);booms(out,T-.06);
  const note=(m,t,d,v=.16)=>{const f=440*2**((m-69)/12),lp=actx.createBiquadFilter(),a=actx.createGain();lp.type='lowpass';lp.Q.value=1.2;lp.frequency.setValueAtTime(f*1.5,T+t);lp.frequency.linearRampToValueAtTime(f*6,T+t+.05);lp.frequency.linearRampToValueAtTime(f*3,T+t+d);
    a.gain.setValueAtTime(0,T+t);a.gain.linearRampToValueAtTime(v,T+t+.025);a.gain.setValueAtTime(v*.8,T+t+d*.75);a.gain.linearRampToValueAtTime(0,T+t+d);lp.connect(a).connect(out);
    for(const x of[-6,5]){const o=actx.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=x;o.connect(lp);o.start(T+t);o.stop(T+t+d+.02)}};
  const chord=(ms,t,d,v)=>ms.forEach(m=>note(m,t,d,v));
  [0,.14,.28].forEach(t=>chord([67,60],t,.12));chord([72,64],.42,.4);chord([67,60],.84,.13);chord([72,64],.98,.13);chord([76,67],1.12,.46);
  [1.62,1.76,1.9].forEach(t=>chord([74,71,67],t,.12));chord([79,76,72,60,48],2.06,1.5,.13);
  [84,88,91,96,100].forEach((m,i)=>{const o=actx.createOscillator(),a=actx.createGain(),t=T+2.1+i*.09;o.frequency.value=440*2**((m-69)/12);a.gain.setValueAtTime(.09,t);a.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(a).connect(out);o.start(t);o.stop(t+1.25)});
}
// 폭죽: [터지는 때(초), 가로, 세로, 크기, 색, 하트 모양인지]
const SHELLS=[[.9,.24,.27,1,'#ffc83a',0],[1.35,.78,.33,.9,'#ff6f9f',0],[1.9,.5,.2,1.25,'#ff3d63',1],[2.5,.16,.42,.85,'#7f9bff',0],[2.8,.84,.18,1,'#ffe48a',0],[3.4,.36,.3,1,'#ff9ad0',0],[3.75,.7,.4,1.05,'#ffc83a',1],[4.3,.2,.2,1.1,'#ff6f6f',0],[4.7,.62,.24,.95,'#9fd0ff',0],[5.3,.3,.36,1.1,'#ff3d63',1],[5.45,.74,.28,1.15,'#ffc83a',0],[5.6,.5,.16,1.4,'#ffffff',0]];
function sparks(x,t,w,h,m){
  x.save();x.globalCompositeOperation='lighter';x.lineCap='round';
  SHELLS.forEach(([T,X,Y,S,col,love],k)=>{const cx=X*w,cy=Y*h,q=t-T;
    if(q<0&&q>-.75){const u=1+q/.75,py=v=>h+(cy-h)*(1-(1-v)**2),px=v=>cx+Math.sin(v*9+k)*4;const G=x.createLinearGradient(0,py(u),0,py(Math.max(0,u-.25)));G.addColorStop(0,'#fff3c0');G.addColorStop(1,'rgba(255,170,60,0)');x.strokeStyle=G;x.lineWidth=3.5;x.beginPath();x.moveTo(px(u),py(u));x.lineTo(px(u-.25),py(Math.max(0,u-.25)));x.stroke();return}
    if(q<0||q>1.9)return;
    if(q<.22){const G=x.createRadialGradient(cx,cy,0,cx,cy,m*.5*S);G.addColorStop(0,'rgba(255,250,225,'+(1-q/.22)*.9+')');G.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=G;x.fillRect(0,0,w,h)}
    const N=love?54:72,at=(i,z)=>{let dx,dy;const a=i/N*6.2832;if(love){const c=Math.sin(a);dx=16*c*c*c/17;dy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17}else{const v=i%3===0?.55:.86+.2*rnd(i+k*91);dx=Math.cos(a)*v;dy=Math.sin(a)*v}const e=(1-Math.exp(-3*z))*m*.42*S;return[cx+dx*e,cy+dy*e+h*.075*z*z]};
    const fade=clamp(1-q/1.9)**1.3,tail=.16+.16*q;
    for(const[wd,al,c]of[[7,.22,col],[2.6,.95,col],[1.1,.9,'#fffbe8']]){x.beginPath();for(let i=0;i<N;i++){if(q>1&&rnd(i+Math.floor(t*18))<.35)continue;const a=at(i,q),b=at(i,Math.max(0,q-tail));x.moveTo(b[0],b[1]);x.lineTo(a[0],a[1])}x.globalAlpha=al*fade;x.lineWidth=wd*S;x.strokeStyle=c;x.stroke()}
    x.globalAlpha=1});
  x.restore();
}
function booms(out,T0){ // 폭죽 터지는 소리: 쿵 + 타닥타닥
  const n=actx.sampleRate*2,buf=actx.createBuffer(1,n,actx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  SHELLS.forEach(([T,,,S],k)=>{const t=T0+T;
    const a=actx.createBufferSource(),f=actx.createBiquadFilter(),g1=actx.createGain();a.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(1800,t);f.frequency.exponentialRampToValueAtTime(140,t+.45);g1.gain.setValueAtTime(.0001,t);g1.gain.exponentialRampToValueAtTime(.42*S,t+.008);g1.gain.exponentialRampToValueAtTime(.001,t+.6);a.connect(f).connect(g1).connect(out);a.start(t,rnd(k));a.stop(t+.65);
    const o=actx.createOscillator(),g2=actx.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.3);g2.gain.setValueAtTime(.4*S,t);g2.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g2).connect(out);o.start(t);o.stop(t+.42);
    const c=actx.createBufferSource(),hp=actx.createBiquadFilter(),g3=actx.createGain();c.buffer=buf;hp.type='highpass';hp.frequency.value=3200;g3.gain.setValueAtTime(0,t);for(let i=0;i<16;i++){const z=t+.3+rnd(i+k*17)*.9;g3.gain.setValueAtTime(.13*(1-i/22),z);g3.gain.setTargetAtTime(0,z+.004,.008)}c.connect(hp).connect(g3).connect(out);c.start(t+.28,.2);c.stop(t+1.35)});
}
let fanRun=0;
function fanfare(test=false){
  if(!test){near.armed=false;near.far=0;erosOff()}
  const id=++fanRun,box=$('fan'),c=box.querySelector('canvas'),x=c.getContext('2d'),t0=performance.now();
  box.querySelector('p').textContent=test?'이렇게 울려요!':`${josa(names[0],'과','와')} ${names[1]},\n지금 곁에 있어요!`;box.hidden=false;brass();
  buzz([90,50,90,50,90,50,400]);
  const d=Math.min(devicePixelRatio||1,2),w=box.clientWidth,h=box.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
  const heart=(X,Y,s,a,col)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);x.fillStyle=col;x.fill(HEART);x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-.5,-.55,.2,.12,-.6,0,7);x.fill();x.restore()};
  const horn=(X,Y,a,m,k)=>{x.save();x.translate(X,Y);x.scale(m,1);x.rotate(a);x.scale(k,k);x.lineJoin='round';x.lineWidth=.07;x.strokeStyle='#4b0a1e';
    for(const q of['M-1.5-.07H.45C.8-.1 1-.25 1.15-.5V.5C1 .25 .8.1 .45.07H-1.5Z','M-1.62-.13h.14v.26h-.14Z']){const P=new Path2D(q);x.fillStyle='#ffc83a';x.fill(P);x.stroke(P)}
    x.beginPath();x.roundRect(-.95,.07,1.05,.3,.15);x.lineWidth=.2;x.stroke();x.lineWidth=.08;x.strokeStyle='#ffc83a';x.stroke();x.restore()};
  const f=n=>{if(id!==fanRun||box.hidden)return;const t=calm?2.6:(n-t0)/1000,cx=w/2,cy=h*.58,m=Math.min(w,h*.6);
    const sky=x.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#190528');sky.addColorStop(.6,'#5a0f45');sky.addColorStop(1,'#c02a5a');x.fillStyle=sky;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,120,140,.09)';for(let i=0;i<14;i++){const a=i/14*6.2832+t*.25;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,h,a,a+.224);x.fill()}
    const G=x.createRadialGradient(cx,cy,0,cx,cy,m*.75);sparks(x,t,w,h,m);G.addColorStop(0,'rgba(255,215,110,.7)');G.addColorStop(1,'rgba(255,200,58,0)');x.fillStyle=G;x.fillRect(0,0,w,h);
    const near1=1-(1-clamp(t/.9))**3,b=1+.07*Math.sin(t*9);heart(cx+(w*.7*(1-near1)+m*.1),cy-m*.02,m*.18*b,.14+.19*Math.sin(t*5.6),'#2746d8');heart(cx-(w*.7*(1-near1)+m*.09),cy+m*.02,m*.2*b,-.12-.19*Math.sin(t*5.6),'#ff2d55');
    const puff=1+.05*Math.sin(t*26);horn(w*.17,h*.82,-.75,1,m*.17*puff);horn(w*.83,h*.82,-.75,-1,m*.17*puff);
    for(let i=0;i<90;i++){const L=i%2?1:-1,q=t-.3-rnd(i)*2.4;if(q<0)continue;const v=.55+.75*rnd(i+50),X=cx-L*w*.3+L*w*q*(.1+.32*rnd(i+90))*.8,Y=h*.74-h*v*q*.95+h*.42*q*q;if(Y>h+30)continue;heart(X,Y,m*(.016+.03*rnd(i+20)),q*(3+4*rnd(i+7)),['#ffc83a','#ffe48a','#ffffff','#ffb0bd'][i%4])}
    if(!calm)requestAnimationFrame(f)};
  requestAnimationFrame(f);setTimeout(()=>{if(id===fanRun)fanOff()},8000);nearSay();
}
const fanOff=()=>{fanRun++;$('fan').hidden=true;kick();brassOut?.disconnect();brassOut=null};
$('fanX').onclick=fanOff;$('nTry').onclick=()=>{wake();fanfare(true)};

/* ---------- 앱 틀: 단계 정보, 창, 알림, 기록, 공유 이미지 ---------- */
const STG=[null,['하트 범핑','폰을 톡 부딪쳐 재는 첫 온도','두 폰을 가볍게 부딪치면 세기와 타이밍이 하트가 되어 쏟아져요. 세 번 부딪친 평균이 첫 온도예요.'],
['MBTI 궁합','열여섯 유형으로 보는 우리','두 사람의 MBTI를 고르면 에너지, 대화, 마음, 생활 네 가지가 얼마나 맞는지 봐요. 모르면 12문항으로 먼저 알아볼 수 있어요.'],
['별점','생일 별자리의 만남','태어난 날의 별자리로 두 사람의 기질과 끌림을 봐요. 은하수가 흐르는 밤하늘에서 펼쳐져요.'],
['타로','세 장의 카드가 하는 말','각자 한 장씩 고르면 셋째 카드가 두 사람의 앞날을 이야기해요.'],
['달 궁합','인도의 전통 궁합, 구나 밀란','태어난 날의 달 자리로 여덟 가지를 견주는 인도 궁합이에요. 36점 가운데 18점부터 좋은 인연으로 봐요.'],
['주역 팔괘','동전을 던져 얻는 64괘','동전 세 개를 번갈아 던져 괘를 쌓아요. 지금의 우리와 앞으로의 우리를 읽어 줘요.'],
['음양오행','나무, 불, 흙, 쇠, 물의 어울림','태어난 날의 기운이 서로를 살리는지, 부족한 기운을 채워 주는지 봐요.'],
['사주팔자','네 기둥, 여덟 글자의 인연','태어난 해, 달, 날, 시의 여덟 글자를 펼쳐 서로에게 어떤 사람인지 읽어 줘요.'],
['꽃화관','한여름 밤 강에 띄우는 마음','꽃 세 송이로 화관을 엮어 강에 띄워요. 두 화관이 물 위에서 만나면 좋은 인연이라는 풍습이에요.'],
['종합 계기판','모든 온도를 모은 결과','지나온 단계의 온도를 모두 모아 자동차 계기판의 바늘로 보여 줘요.']];
const VIEWS=[null,'play','mbti','star','tarot','moon','gua','ohaeng','saju','wreath','gauge'], stageNo=()=>Math.max(0,VIEWS.indexOf(view));
const buzz=p=>{if(load('buzz')!=='0')try{navigator.vibrate?.(p)}catch{}};
let toastT=0;
function toast(t,label,act){clearTimeout(toastT);const e=$('toast');e.replaceChildren(Object.assign(document.createElement('span'),{textContent:t}));if(label){const b=Object.assign(document.createElement('button'),{textContent:label});b.onclick=()=>{e.hidden=true;act()};e.append(b)}e.hidden=false;if(!label)toastT=setTimeout(()=>e.hidden=true,2400)}
const openD=id=>{const d=$(id);if(!d.open){d.showModal();d.scrollTop=0}};
for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()})}
function sure(title,text,yes,act){$('askT').textContent=title;$('askP').textContent=text;$('askY').textContent=yes;$('askY').onclick=()=>{$('ask').close();act()};openD('ask')}
// 위쪽 막대: 단계 이름과 진행
$('prog').innerHTML='<i></i>'.repeat(10);
function bar(){const n=stageNo();$('ttl').textContent=n?STG[n][0]:{duo:'둘이 시작하기',wait:'상대 기다리기',solo:alone?'혼자 연습하기':'한 폰으로 함께',gift:'앱 보내기',near:'가까워지면 팡파레'}[view]||'';
  $('prog').hidden=!n;$('prog').setAttribute('aria-valuenow',n);[...$('prog').children].forEach((e,i)=>e.classList.toggle('on',i<n));$('mapB').hidden=!n;$('setB').hidden=view!=='home';document.title=n?`${STG[n][0]} · 사랑의 온도`:'사랑의 온도'}
// 단계 지도: 건너뛰거나 되돌아가기
$('mapB').onclick=()=>{const T=[bTemp,mTemp,sTemp,tTemp,lTemp,gTemp,oTemp,jTemp,wTemp,cTemp],c=stageNo();
  $('stages').innerHTML=STG.slice(1).map(([n,d],i)=>`<li><button data-s="${i+1}"${i+1===c?' aria-current="step"':''}${i===9&&!legs().length?' disabled':''}><img src="film/${i+1}.webp" alt="" loading="lazy" width="44" height="46"><span>${i+1}. ${n}<small>${d}</small></span><b>${T[i]?T[i].toFixed(1)+'°':''}</b></button></li>`).join('');openD('map')};
$('stages').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.s;$('map').close();if(n===stageNo())return;const s=crypto.getRandomValues(new Uint32Array(1))[0];tell({k:'goto',n,s});goTo(n,s)};
function goTo(n,s){clearTimeout(timer);clearTimeout(wTimer);busy=false;if(n===1)return begin();if(n===10&&!legs().length)return;[0,0,stage2,stage3,()=>stage4(s,turnNo+1),stage5,stage6,stage7,stage8,stage9,stage10][n]()}
// 홈: 열 가지 단계 카드, 지난 기록
$('reel').innerHTML=STG.slice(1).map(([n,d],i)=>`<button data-s="${i+1}"><img src="film/${i+1}.webp" alt="" loading="lazy" width="132" height="164"><span>${i+1}. ${n}<small>${d}</small></span></button>`).join('');
let infoN=1;
$('reel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=infoN=+b.dataset.s,[t,d,p]=STG[n];$('infoI').src=`film/${n}.webp`;$('infoT').textContent=`${n}단계 ${t}`;$('infoP').textContent=p;$('infoDuo').hidden=n===10;$('infoSolo').textContent=n===10?'예시 점수로 미리 보기':'한 폰으로 해 보기';openD('info')};
$('infoDuo').onclick=()=>{$('info').close();$('goDuo').click();$('st').value=infoN};
$('infoSolo').onclick=()=>{$('info').close();soloForm(infoN===10);$('st1').value=infoN};
const diary=()=>{try{const a=JSON.parse(load('log')||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.t==='number'):[]}catch{return[]}};
function keep(t,n){if(load('keep')==='0')return;save('log',JSON.stringify([{a:names[0],b:names[1],t:+t.toFixed(1),n,d:Date.now()},...diary()].slice(0,30)))}
function drawPast(){const a=diary();$('past').hidden=!a.length;$('past').lastElementChild.replaceChildren(...a.slice(0,3).map(x=>{const li=document.createElement('li'),s=document.createElement('span'),m=document.createElement('small'),b=document.createElement('b'),d=new Date(x.d);s.textContent=`${x.a} · ${x.b}`;m.textContent=`${d.getMonth()+1}월 ${d.getDate()}일, ${x.n}개 단계`;b.textContent=x.t.toFixed(1)+'°';s.append(m);li.append(s,b);return li}))}
// 설정
$('setB').onclick=()=>{$('sBuzz').checked=load('buzz')!=='0';$('sKeep').checked=load('keep')!=='0';$('sCalm').checked=calm;openD('set')};
$('sBuzz').onchange=e=>{save('buzz',e.target.checked?'1':'0');buzz(40)};$('sKeep').onchange=e=>save('keep',e.target.checked?'1':'0');
$('sCalm').onchange=e=>{save('calm',e.target.checked?'1':'0');location.reload()};
$('sWipe').onclick=()=>{$('set').close();sure('기록과 이름을 지울까요?','이 폰에 남은 지난 결과, 이름, MBTI, 설정을 모두 지워요. 되돌릴 수 없어요.','모두 지우기',()=>{try{for(const k of Object.keys(localStorage))if(k.startsWith('love-'))localStorage.removeItem(k)}catch{}for(const i of['me','n1','n2','t1','t2'])$(i).value='';setAuto(false);drawPast();toast('모두 지웠어요')})};
// 공유 이미지 1080×1350
const pic=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function poster(n,t,line){
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),im=await pic(`film/${n}.webp`);await Promise.all([document.fonts.load('600 80px Hahmlet','사랑°'),document.fonts.load('700 40px Pretendard','사랑')]).catch(()=>{});
  x.drawImage(im,0,0,1080,1350);const G=x.createLinearGradient(0,430,0,1350);G.addColorStop(0,'rgba(38,6,38,0)');G.addColorStop(.42,'rgba(38,6,38,.78)');G.addColorStop(1,'rgba(38,6,38,.97)');x.fillStyle=G;x.fillRect(0,430,1080,920);
  const list=n===10?legs():[],up=list.length>1?150:0,fit=(s,w,size,f)=>{let z=size;do{x.font=f.replace('$',z);z-=2}while(x.measureText(s).width>w&&z>24)};x.textBaseline='alphabetic';x.fillStyle='#ffe3d3';x.textAlign='left';x.font='600 38px Hahmlet,Pretendard,serif';x.fillText('사랑의 온도',72,840-up);
  x.fillStyle='#fff';fit(`${names[0]} · ${names[1]}`,936,58,'700 $px Pretendard,sans-serif');x.fillText(`${names[0]} · ${names[1]}`,72,920-up);x.font='600 232px Hahmlet,Pretendard,serif';x.letterSpacing='-10px';x.fillText(t.toFixed(1)+'°',60,1130-up);x.letterSpacing='0px';
  const g=gradeOf(t),top=t.toFixed(1)>=80;x.beginPath();x.arc(916,1056-up,88,0,7);x.fillStyle=top?'#ffcf4a':'#fff';x.fill();x.lineWidth=8;x.strokeStyle='#fff4cf';x.stroke();x.fillStyle=top?'#7a3200':'#5a4058';x.textAlign='center';x.font='600 104px Hahmlet,serif';x.fillText(g,916,1093-up);x.textAlign='left';
  x.fillStyle='#ffe3d3';fit(line,936,40,'600 $px Pretendard,sans-serif');x.fillText(line,72,1200-up);
  if(up)list.forEach(([i,v],k)=>{const w=936/list.length,X=72+k*w,h=8+62*Math.max(0,(v-30)/70);x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.roundRect(X,1106,w-12,70,10);x.fill();x.fillStyle=GC[gradeOf(v)];x.beginPath();x.roundRect(X,1176-h,w-12,h,10);x.fill();x.fillStyle='#fff';x.font=`600 ${list.length>7?21:26}px Pretendard,sans-serif`;x.textAlign='center';x.fillText(LEG[i],X+(w-12)/2,1212);x.textAlign='left'});
  x.fillStyle='rgba(255,255,255,.72)';x.font='600 25px Pretendard,sans-serif';x.fillText(n===10?(demo?'연습용 예시 점수':`${list.length}개 단계의 평균`):`${n}단계 ${STG[n][0]}`,72,1286);x.textAlign='right';x.fillText('AIQUANTUM RESEARCH CENTER',1008,1286);
  return new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))}
let cardFile=null, cardText='', cardUrl='';
async function shareCard(text){
  const n=eStage,t=eTemp,line=(document.querySelector(`#${VIEWS[n]}>[role=status]`)?.textContent||'').split(': ').pop();cardText=text;cardFile=null;$('cardI').removeAttribute('src');$('cardGo').hidden=true;$('cardSave').hidden=true;openD('card');
  try{const b=await poster(n,t,line);cardFile=new File([b],'love-temperature.jpg',{type:'image/jpeg'});URL.revokeObjectURL(cardUrl);cardUrl=URL.createObjectURL(b);$('cardI').src=cardUrl;$('cardSave').href=cardUrl;$('cardSave').hidden=false;$('cardGo').hidden=!navigator.canShare?.({files:[cardFile]})}catch{toast('이미지를 만들지 못했어요. 글로 보내 주세요')}}
$('cardGo').onclick=async()=>{try{await navigator.share({files:[cardFile],text:cardText})}catch(e){if(e.name!=='AbortError')toast('보내지 못했어요. 이미지를 저장해 보세요')}};
$('cardCopy').onclick=async()=>{try{await navigator.clipboard.writeText(cardText);toast('글을 복사했어요')}catch{toast('복사하지 못했어요')}};
// 초대: QR이나 링크로 바로 들어오기
const roomLink=()=>location.href.split(/[?#]/)[0]+'#'+code;
function roomQR(){try{const q=qrcode(0,'M');q.addData(roomLink());q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+3} ${r+3}h1v1h-1z`;$('roomQ').setAttribute('viewBox',`0 0 ${n+6} ${n+6}`);$('roomQ').innerHTML=`<path fill="#33102f" d="${d}"/>`;$('roomQ').toggleAttribute('hidden',false)}catch{$('roomQ').toggleAttribute('hidden',true)}}
$('invite').onclick=async()=>{const url=roomLink(),text=`${nm('me','상대')}의 초대예요. 사랑의 온도를 함께 재 볼까요? 입장 숫자 ${code}`;
  if(navigator.share){try{await navigator.share({title:'사랑의 온도',text,url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text+'\n'+url);toast('초대 링크를 복사했어요')}catch{toast('복사하지 못했어요. 숫자를 알려 주세요')}};
const invited=()=>(location.hash.match(/^#(\d{6})$/)||[])[1];
function acceptInvite(){const c=invited();if(!c)return false;history.replaceState(null,'',location.pathname+location.search);show('duo');$('duo').classList.add('inv');$('inCode').value=c;$('linkMsg').textContent='초대를 받았어요. 이름을 적고 들어가세요';if(!$('me').value)$('me').focus({preventScroll:true});return true}
addEventListener('hashchange',()=>{if(!['play','mbti'].includes(view)&&!stageNo())acceptInvite()});
// 뒤로 가기: 열린 창 → 영화 → 이전 화면 순서로 닫는다
const goBack=()=>{const go=()=>{bye();show('home')};if(stageNo()&&(rounds.length||legs().length||mode==='duo'))sure('여기서 그만할까요?',mode==='duo'?'상대와의 연결이 끊기고 지금까지의 결과가 사라져요.':'지금까지의 결과가 사라져요.','그만하기',go);else go()};
$('back').onclick=()=>view==='near'?$('nNo').click():goBack();
function guard(){if(history.state?.g!==1)try{history.pushState({g:1},'')}catch{}}
addEventListener('popstate',()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){d.close();return guard()}if(!$('fan').hidden){fanOff();return guard()}if(!$('eros').hidden){erosDone();return guard()}if(view==='home'||view==='get')return;goBack();if(view!=='home')guard()});

/* ---------- 설치 ---------- */
const UA=navigator.userAgent, iOS=/iPhone|iPad|iPod/.test(UA)||(/Mac/.test(UA)&&navigator.maxTouchPoints>1), phone=iOS||/Android/.test(UA);
const installed=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
const inApp=/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(UA);
const ICON={share:'<path d="M12 15V3m-4 4 4-4 4 4M7 11H5v10h14V11h-2"/>',plus:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8m-4-4h8"/>',ok:'<path d="m4 13 5 5L20 6"/>',menu:'<path d="M12 5v.01M12 12v.01M12 19v.01"/>',out:'<path d="M14 4h6v6m0-6-9 9M10 5H4v15h15v-6"/>'};
const steps=a=>{$('how').hidden=false;$('how').innerHTML='<h2>하트 앱을 폰에 담는 법</h2>'+a.map(([i,t])=>`<p><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i]}</svg><span>${t}</span></p>`).join('')+'<button class="sub">알겠어요</button>';$('how').lastElementChild.onclick=()=>$('how').hidden=true};
if(!calm)for(let i=0;i<12;i++){const p=document.createElement('span');p.className='pet';p.style.cssText=`left:${8+rnd(i+3)*104}%;animation-duration:${9+rnd(i+20)*8}s;animation-delay:-${rnd(i+40)*16}s;scale:${.7+rnd(i+60)*.9}`;$('get').append(p)}
let ev=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;$('how').hidden=true});
addEventListener('appinstalled',()=>{ev=null;$('heartTxt').textContent='다 받았어요';steps([['ok','홈 화면에서 하트 앱을 눌러 시작하세요']])});
$('heart').onclick=async()=>{
  if(ev){const e=ev;ev=null;await e.prompt();const c=await e.userChoice;if(c.outcome==='accepted')$('heartTxt').textContent='받는 중이에요';return}
  if(/KAKAOTALK/i.test(UA)){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);steps([['out',`새로 열린 ${iOS?'Safari':'Chrome'}에서 하트를 다시 누르세요`]]);return}
  if(inApp){steps([['menu','이 화면의 메뉴를 누르세요'],['out',`‘${iOS?'Safari':'Chrome'}에서 열기’를 고른 뒤 하트를 다시 누르세요`]]);return}
  if(iOS)steps([['share','화면의 공유 버튼을 누르세요 (안 보이면 ··· 버튼 안에 있어요)'],['plus','‘홈 화면에 추가’를 누르세요'],['ok','‘추가’를 누르면 하트 앱이 생겨요']]);
  else if(phone)steps([['menu','브라우저 메뉴를 누르세요'],['plus','‘홈 화면에 추가’나 ‘앱 설치’를 누르세요'],['ok','이미 받았다면 홈 화면의 하트 앱을 누르세요']]);
  else show('gift');
};
$('skip').onclick=()=>show('home');
if('serviceWorker'in navigator&&/^http/.test(location.protocol)){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;if(view==='get'||view==='home')location.reload();else toast('새 버전이 준비됐어요','새로 고침',()=>location.reload())})}
if(!acceptInvite())show(installed?'home':'get');
}
