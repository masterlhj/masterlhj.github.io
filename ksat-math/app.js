/*! © 2026 Lee Hong Jae. 무단 복제·변형·배포 금지 */
{const $=i=>document.getElementById(i),SUB={c:'공통',p:'확률과 통계',m:'미적분',g:'기하'},YS=[27,26,25],DATA={27:window.D27,26:window.D26,25:window.D25},
TABS=[['base','기초부터'],['sol','풀이'],['how','방법론'],['ex','유사예제'],['org','수식의 기원']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tx=t=>{try{return katex.renderToString(t,{throwOnError:false,strict:'ignore'})}catch(e){return esc(t)}};
const m=s=>String(s).split('$').map((x,i)=>i%2?tx(x):esc(x)).join('');
const id=(y,r)=>`y${y}-${r[0]}${r[1]}`,ALL=YS.flatMap(y=>DATA[y].map(r=>({y,r,id:id(y,r)}))),BY=Object.fromEntries(ALL.map(a=>[a.id,a]));
let mk={};try{mk=JSON.parse(localStorage.getItem('ksat-marks'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('ksat-marks',JSON.stringify(mk))}catch(e){}};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let S={y:27,el:'m',id:'y27-c1',tab:'base',shown:0,pick:'',view:'q'},exs=[];
const li=a=>a.map(x=>`<li>${m(x)}</li>`).join('');
const links=(k,skip)=>`<div class="lk">${ALL.filter(a=>a.r[3]==k&&a.id!=skip).map(a=>`<a href="#${a.id}">${a.y} ${SUB[a.r[0]]} ${a.r[1]}번</a>`).join('')||'<span>다른 문항이 없습니다.</span>'}</div>`;

function fig(f){const[x0,x1,y0,y1]=f.v,W=560,H=f.eq?Math.min(620,W*(y1-y0)/(x1-x0)):330,X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H,n=a=>a.toFixed(1);
 let s='';const N=400,cl=y=>Math.max(y0-(y1-y0),Math.min(y1+(y1-y0),y));
 if(f.a){const[a,b,l,r]=f.a,t=[...Array(101).keys()].map(i=>l+(r-l)*i/100);s+=`<path d="M${t.map(x=>n(X(x))+' '+n(Y(cl(a(x))))).join('L')}L${t.reverse().map(x=>n(X(x))+' '+n(Y(cl(b(x))))).join('L')}Z" fill="var(--line)" opacity=".4"/>`}
 if(y0<0&&y1>0)s+=`<path d="M0 ${n(Y(0))}H${W}" stroke="var(--soft)"/>`;if(x0<0&&x1>0)s+=`<path d="M${n(X(0))} 0V${H}" stroke="var(--soft)"/>`;
 (f.f||[]).forEach((g,k)=>{let d='',on=0,q=0;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=g(x);if(!isFinite(y)||y<y0-(y1-y0)||y>y1+(y1-y0)){on=0;continue}if(Math.abs(y-q)>.22*(y1-y0))on=0;q=y;d+=(on?'L':'M')+n(X(x))+' '+n(Y(y));on=1}s+=`<path d="${d}" fill="none" stroke="var(${k?'--ok':'--red'})" stroke-width="3" stroke-linejoin="round"/>`});
 (f.c||[]).forEach(([a,b,r])=>s+=`<ellipse cx="${n(X(a))}" cy="${n(Y(b))}" rx="${n(r*W/(x1-x0))}" ry="${n(r*H/(y1-y0))}" fill="none" stroke="var(--red)" stroke-width="3"/>`);
 (f.e||[]).forEach(([a,b,p,q])=>s+=`<ellipse cx="${n(X(a))}" cy="${n(Y(b))}" rx="${n(p*W/(x1-x0))}" ry="${n(q*H/(y1-y0))}" fill="none" stroke="var(--ok)" stroke-width="3"/>`);
 (f.s||[]).forEach(([a,b,c,d])=>s+=`<path d="M${n(X(a))} ${n(Y(b))}L${n(X(c))} ${n(Y(d))}" stroke="var(--ink)" stroke-width="1.8"/>`);
 (f.p||[]).forEach(([a,b,t])=>{const x=X(a),y=Y(b),e=x>W-90,u=y<26;s+=`<circle cx="${n(x)}" cy="${n(y)}" r="5" fill="var(--ink)"/><text x="${n(x+(e?-9:9))}" y="${n(u?y+22:y-9)}" text-anchor="${e?'end':'start'}" font-size="19" fill="var(--ink)" stroke="var(--bg)" stroke-width="5" paint-order="stroke">${esc(t)}</text>`});
 return `<div class="fig"><svg viewBox="0 0 ${W} ${n(H)}" role="img" aria-label="풀이 그림">${s}</svg></div>`}

const num=s=>{s=String(s).replace(/\s|,/g,'').replace(/[−–]/g,'-');const k=s.match(/^(-?\d*\.?\d+)(?:\/(-?\d*\.?\d+))?$/);return k?+k[1]/(k[2]?+k[2]:1):NaN};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mkEx=k=>{const[q,v,t,s]=GEN[k](rnd);return{k,q,v,t,s,open:0,fb:'',in:''}};

function nums(){const L=DATA[S.y],b=a=>{const i=id(S.y,a),k=mk[i];return`<button data-id="${i}" class="${k==1?'o':k==0?'x':''}" ${i==S.id?'aria-current="true"':''} aria-label="${SUB[a[0]]} ${a[1]}번${k==1?', 맞힘':k==0?', 틀림':''}">${a[1]}</button>`};
 $('nums').innerHTML='<b>공통 1~22</b>'+L.filter(r=>r[0]=='c').map(b).join('')+`<b>${SUB[S.el]} 23~30</b>`+L.filter(r=>r[0]==S.el).map(b).join('');
 $('yr').innerHTML=YS.map(y=>`<button data-y="${y}" aria-pressed="${S.y==y}">20${y}학년도</button>`).join('');
 $('el').innerHTML=['p','m','g'].map(e=>`<button data-e="${e}" aria-pressed="${S.el==e}">${e=='p'?'확통':SUB[e]}</button>`).join('')}

function prob(){const{y,r}=BY[S.id],c=CON[r[3]];
 $('pq').innerHTML=`<p class="meta">20${y}학년도 ${SUB[r[0]]} · ${r[2]}점 · <a href="#concept-${r[3]}">${c[0]}</a></p><div class="q m"><strong>${r[1]}</strong>${m(r[4])}</div>`+
 (r[5]?`<div class="ch">${r[5].map((t,i)=>`<button data-c="${i+1}" aria-pressed="${S.pick==i+1}"><i>${i+1}</i>${tx('\\displaystyle '+t)}</button>`).join('')}</div>`:'')+
 `<div class="row" style="margin-top:16px">${r[5]?'':`<label for="ans">답</label><input class="in" id="ans" inputmode="numeric" autocomplete="off" value="${esc(S.pick)}">`}<button class="btn" id="grade">채점</button><span class="fb" id="fb" role="status"></span></div>`}

function pane(){const{r}=BY[S.id],c=CON[r[3]];let h='';
 $('tabs').innerHTML=TABS.map(([k,t])=>`<button role="tab" data-t="${k}" aria-selected="${S.tab==k}">${t}</button>`).join('');
 if(S.tab=='base')h=`<div><h3>이 문제, 이렇게 읽어요</h3><ul>${li(r[7])}</ul></div><div><h3>먼저 알아 둘 개념: ${c[0]}</h3><ul>${li(c[2])}</ul></div><div class="row"><button class="btn" data-go="sol">풀이 시작</button><button class="btn2" data-go="ex">쉬운 숫자로 연습</button></div>`;
 if(S.tab=='sol'){const n=r[9].length,all=S.shown>=n;h=`<p class="key1">${m(r[8])}</p><ol class="sol">${li(r[9].slice(0,S.shown))}</ol>`+
  (all?(r[12]?fig(r[12]):'')+`<p class="big">정답 ${r[5]?`${'①②③④⑤'[r[6]-1]} ${tx('\\displaystyle '+r[5][r[6]-1])}`:tx(''+r[6])}</p><div><h3>실수하기 쉬운 곳</h3><p>${m(r[10])}</p></div><div class="row"><button class="btn" data-go="ex">비슷한 문제 풀기</button></div>`
  :`<div class="row"><button class="btn" id="more">${S.shown?'다음 단계':'첫 단계 보기'} (${S.shown}/${n})</button><button class="btn2" id="allst">모두 보기</button></div>`)}
 if(S.tab=='how')h=`<div class="two"><div><h3>${c[0]} 문제의 접근 순서</h3><ol>${li(c[3])}</ol></div><div><h3>이 문제에 적용하면</h3><p>${m(r[8])}</p></div></div><div class="big">${m(c[4])}</div><div><h3>같은 개념의 수능 문항</h3>${links(r[3],S.id)}</div>`;
 if(S.tab=='ex')h=`<p>숫자가 바뀌는 연습 문제입니다. 분수는 3/4처럼 쓰세요.</p><div class="exs">${exs.map(ex).join('')}</div>`;
 if(S.tab=='org')h=org(c);$('pane').innerHTML=h}
const org=c=>`<div class="big">${m(c[4])}</div><div class="two"><div><h3>어디서 왔나</h3><p>${esc(c[5])}</p></div><div><h3>왜 성립하나</h3><ol>${li(c[6])}</ol></div></div>`;
const ex=(e,i)=>`<div class="ex" data-i="${i}"><div class="q m">${m(e.q)}</div><div class="row"><label for="ex${i}">답</label><input class="in" id="ex${i}" autocomplete="off" value="${esc(e.in)}"><button class="btn" data-a="chk">확인</button><button class="btn2" data-a="sol">${e.open?'풀이 닫기':'풀이'}</button><button class="btn2" data-a="new">다른 숫자</button><span class="fb ${e.fb=='정답입니다'?'o':'x'}" role="status">${e.fb}</span></div>${e.open?`<ol class="sol">${li(e.s)}</ol><p>정답 ${tx(e.t)}</p>`:''}</div>`;

function open(i,keep){const a=BY[i];if(S.id!=i||!exs.length){exs=[a.r[11][0],a.r[11][0],a.r[11][1]].map(mkEx);if(!keep){S.tab='base';S.shown=0;S.pick=''}}S.id=i;S.y=a.y;put('ksat-last',i);if(a.r[0]!='c')S.el=a.r[0];nums();prob();pane()}
const seq=()=>DATA[S.y].filter(r=>r[0]=='c'||r[0]==S.el).map(r=>id(S.y,r));

function clist(q=''){q=q.trim();$('cl').innerHTML=Object.entries(CON).filter(([,c])=>!q||[c[0],c[1],c[5],...c[2]].join(' ').includes(q)).map(([k,c])=>`<details id="d-${k}"><summary>${c[0]}<span>${c[1]}</span></summary><div class="pt"><div class="two"><div><h3>기초</h3><ul>${li(c[2])}</ul></div><div><h3>접근 순서</h3><ol>${li(c[3])}</ol></div></div>${org(c)}<div><h3>수능 문항</h3>${links(k)}</div></div></details>`).join('')||'<p>찾는 개념이 없습니다.</p>'}

let arm=0;function record(){const n=ALL.filter(a=>a.id in mk),o=n.filter(a=>mk[a.id]==1),x=n.filter(a=>mk[a.id]==0),by={};n.forEach(a=>{const b=by[a.r[3]]??=[0,0];b[mk[a.id]?0:1]++});
 $('rec').innerHTML=`<h2>내 기록</h2>`+(n.length?`<div class="sum"><div><b>${n.length}</b>푼 문항 (전체 ${ALL.length})</div><div><b>${o.length}</b>맞힘</div><div><b>${x.length}</b>틀림</div></div>
 <div><h3>개념별 결과</h3>${Object.entries(by).sort((a,b)=>b[1][1]-a[1][1]).map(([k,[a,b]])=>`<div class="bar"><span>${CON[k][0]}</span><div><b style="width:${a/(a+b)*100}%"></b><u style="width:${b/(a+b)*100}%"></u></div><em>${a}/${a+b}</em></div>`).join('')}</div>
 <div><h3>다시 풀 문항</h3>${x.length?`<div class="lk">${x.map(a=>`<a href="#${a.id}">${a.y} ${SUB[a.r[0]]} ${a.r[1]}번</a>`).join('')}</div>`:'<p>틀린 문항이 없습니다.</p>'}</div><div><button class="btn2" id="reset">${arm?'한 번 더 누르면 모두 지웁니다':'기록 지우기'}</button></div>`:`<p>아직 채점한 문항이 없습니다. 답을 고르고 채점하면 맞힌 문항, 틀린 문항, 약한 개념이 여기에 모입니다.</p><div><a href="#y27-c1">2027학년도 1번부터 풀기</a></div>`)}

function route(){const h=location.hash.slice(1);let v='q';if(BY[h])open(h);else if(h.startsWith('concept-')&&CON[h.slice(8)]||h=='concepts')v='concepts';else if(h=='record'||h=='exam')v=h;
 S.view=v;for(const k of['q','exam','concepts','record'])$('v'+k).hidden=k!=v;document.querySelectorAll('#nav a').forEach(a=>a.dataset.v==v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v=='concepts'){if(!$('cl').children.length||h!='concepts'){$('cs').value='';clist()}const d=$('d-'+h.slice(8));if(d){d.open=true;d.scrollIntoView()}else scrollTo(0,0)}
 if(v=='exam'){exam();scrollTo(0,0)}
 if(v=='record'){arm=0;record();scrollTo(0,0)}
 if(v=='q'&&BY[h]&&route.ok)$('pq').scrollIntoView();route.ok=1}
const go=i=>{if(location.hash=='#'+i){open(i);$('pq').scrollIntoView()}else location.hash=i};

$('nums').onclick=e=>{const b=e.target.closest('[data-id]');b&&go(b.dataset.id)};
const swap=()=>{const s=seq(),n=BY[S.id].r;const t=s.find(i=>BY[i].r[1]==n[1]);route.ok=0;location.hash=='#'+t?open(t):location.hash=t;nums()};
$('yr').onclick=e=>{const b=e.target.closest('[data-y]');if(b){S.y=+b.dataset.y;swap()}};
$('el').onclick=e=>{const b=e.target.closest('[data-e]');if(b){S.el=b.dataset.e;swap()}};
$('prev').onclick=()=>{const s=seq(),i=s.indexOf(S.id);go(s[(i+s.length-1)%s.length])};$('next').onclick=()=>{const s=seq(),i=s.indexOf(S.id);go(s[(i+1)%s.length])};
const grade=()=>{const r=BY[S.id].r,f=$('fb'),v=r[5]?+S.pick:num(S.pick);if(!S.pick||isNaN(v)){f.className='fb x';f.textContent=r[5]?'답을 먼저 고르세요':'숫자로 답을 쓰세요';return}
 const k=v==r[6];mk[S.id]=k?1:0;save();nums();f.className='fb '+(k?'o':'x');f.textContent=k?'정답입니다':'다시 생각해 보세요. 아래 기초부터 읽어 보면 좋아요.'};
$('pq').onclick=e=>{const b=e.target.closest('[data-c]');if(b){S.pick=b.dataset.c;$('pq').querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('fb').textContent=''}if(e.target.id=='grade')grade()};
$('pq').oninput=e=>{if(e.target.id=='ans')S.pick=e.target.value};$('pq').onkeydown=e=>{if(e.key=='Enter'&&e.target.id=='ans')grade()};
const tab=t=>{S.tab=t;pane();if($('tabs').getBoundingClientRect().top<=0)$('tabs').parentNode.scrollIntoView()};
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');b&&tab(b.dataset.t)};
const chk=(i)=>{const e=exs[i],v=num(e.in);e.fb=isNaN(v)?'숫자로 쓰세요':Math.abs(v-e.v)<1e-6*Math.max(1,Math.abs(e.v))?'정답입니다':'다시 풀어 보세요';pane()};
$('pane').onclick=e=>{const t=e.target;if(t.dataset.go)return tab(t.dataset.go);if(t.id=='more'){S.shown++;pane();return $('more')?.focus({preventScroll:true})}if(t.id=='allst'){S.shown=99;return pane()}
 const a=t.dataset.a;if(a){const i=+t.closest('[data-i]').dataset.i;if(a=='chk')chk(i);if(a=='sol'){exs[i].open^=1;pane()}if(a=='new'){exs[i]=mkEx(exs[i].k);pane()}}};
$('pane').oninput=e=>{const x=e.target.closest('[data-i]');if(x)exs[+x.dataset.i].in=e.target.value};$('pane').onkeydown=e=>{const x=e.target.closest('[data-i]');if(x&&e.key=='Enter'&&e.target.tagName=='INPUT')chk(+x.dataset.i)};
$('cs').oninput=e=>clist(e.target.value);
$('rec').onclick=e=>{if(e.target.id=='reset'){if(arm){mk={};save();nums();arm=0}else arm=1;record()}};
addEventListener('hashchange',route);
// 모의고사
let X=get('ksat-exam')||null,E={y:27,el:'m'},sure=0;
const xl=()=>DATA[X.y].filter(r=>r[0]=='c'||r[0]==X.el),px=()=>put('ksat-exam',X),val=(r,a)=>a?(r[5]?+a:num(a)):NaN;
const left=()=>Math.max(0,Math.ceil((X.end-Date.now())/1000)),fmt=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;
function exam(){const T='<h2>모의고사</h2>';
 if(!X)return $('ex').innerHTML=`<section class="prob"><div class="w"><div>${T}<p class="meta">실제 수능처럼 30문항을 100분 동안 풀고 100점 만점으로 채점합니다. 중간에 닫아도 시간은 계속 흐르고 답은 남아 있습니다.</p></div><div class="row"><div class="seg" role="group" aria-label="학년도">${YS.map(y=>`<button data-xy="${y}" aria-pressed="${E.y==y}">20${y}학년도</button>`).join('')}</div><div class="seg" role="group" aria-label="선택과목">${['p','m','g'].map(e=>`<button data-xe="${e}" aria-pressed="${E.el==e}">${e=='p'?'확통':SUB[e]}</button>`).join('')}</div></div><div><button class="btn" data-x="go">100분 시작</button></div></div></section>`;
 const L=xl(),ok=r=>val(r,X.a[r[1]])==r[6];let h='';
 if(X.done){const s=L.reduce((t,r)=>t+(ok(r)?r[2]:0),0),n=L.filter(ok).length;h=`<section class="prob"><div class="w"><div>${T}<p class="meta">20${X.y}학년도 · ${SUB[X.el]}</p></div><div class="sum"><div><b>${s}점</b>100점 만점</div><div><b>${n}</b>맞힘</div><div><b>${30-n}</b>틀림 또는 빈칸</div></div><div><h3>틀린 문항의 풀이 보기</h3><div class="lk">${L.filter(r=>!ok(r)).map(r=>`<a href="#${id(X.y,r)}">${r[1]}번 · ${r[2]}점</a>`).join('')||'<span>모두 맞혔습니다.</span>'}</div></div><div><button class="btn" data-x="new">새 모의고사</button></div></div></section>`}
 else h=`<div class="clock"><div class="w"><b id="clk">${fmt(left())}</b><span id="cnt"></span><button class="btn" data-x="end">제출</button></div></div><section class="prob"><div class="w">${L.map(r=>`<div class="item" data-n="${r[1]}"><div class="q m"><strong>${r[1]}</strong>${m(r[4])} <small>[${r[2]}점]</small></div>${r[5]?`<div class="ch">${r[5].map((t,i)=>`<button data-k="${i+1}" aria-pressed="${X.a[r[1]]==i+1}"><i>${i+1}</i>${tx('\\displaystyle '+t)}</button>`).join('')}</div>`:`<div class="row" style="margin-top:14px"><label for="x${r[1]}">답</label><input class="in" id="x${r[1]}" inputmode="numeric" autocomplete="off" value="${esc(X.a[r[1]]||'')}"></div>`}</div>`).join('')}<div><button class="btn" data-x="end">제출하고 채점</button></div></div></section>`;
 $('ex').innerHTML=h;cnt()}
const cnt=()=>{const c=$('cnt');if(c)c.textContent=`${Object.values(X.a).filter(Boolean).length}/30`};
const finish=()=>{X.done=1;xl().forEach(r=>{if(X.a[r[1]])mk[id(X.y,r)]=val(r,X.a[r[1]])==r[6]?1:0});save();px();nums();exam();if(S.view=='exam')scrollTo(0,0)};
setInterval(()=>{if(X&&!X.done){const t=left();if($('clk'))$('clk').textContent=fmt(t);if(!t)finish()}},1000);
$('ex').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.xy){E.y=+d.xy;exam()}if(d.xe){E.el=d.xe;exam()}
 if(d.x=='go'){X={...E,end:Date.now()+6e6,a:{},done:0};px();exam();scrollTo(0,0)}if(d.x=='new'){X=null;px();exam()}
 if(d.x=='end'){if(!sure&&Object.values(X.a).filter(Boolean).length<30){sure=1;b.textContent='빈칸이 있습니다. 그래도 제출';setTimeout(()=>{sure=0;if(b.isConnected)b.textContent='제출'},4000)}else{sure=0;finish()}}
 if(d.k){const n=b.closest('[data-n]').dataset.n;X.a[n]=X.a[n]==d.k?'':d.k;px();b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==X.a[n]));cnt()}};
$('ex').oninput=e=>{const i=e.target.closest('[data-n]');if(i){X.a[i.dataset.n]=e.target.value.trim();px();cnt()}};
const start=d=>{const l=get('ksat-last');if(BY[l]&&!d?.S){S.id=l;S.y=BY[l].y;if(BY[l].r[0]!='c')S.el=BY[l].r[0]}if(d&&d.S&&BY[d.S.id]){S=d.S;if(d.exs)exs=d.exs}open(S.id,1);route()};
window.claude?.hot?.snapshot?.(()=>({S,exs}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
