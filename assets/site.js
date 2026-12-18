(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PHONE='919677296190',wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const link=(a,t)=>{a.href=wa(t);a.target='_blank';a.rel='noopener'};
$$('[data-wa]').forEach(a=>link(a,a.dataset.wa));

/* ---- season arches ---- */
const M=['January','February','March','April','May','June','July','August','September','October','November','December'];
// Typical seasons. Edit the month numbers here if JSR's own calendar differs.
const ALL=[1,2,3,4,5,6,7,8,9,10,11,12];
const F=[['Guava',ALL,'#4F9A45'],['Mango',[4,5,6,7],'#D98200'],['Watermelon',[2,3,4,5],'#C93A4B'],['Custard apple',[8,9,10,11],'#5E7F2E'],['Orange',[11,12,1,2,3],'#D2601A'],['Pomegranate',ALL,'#A3203A']];
const NS='http://www.w3.org/2000/svg',dial=$('#dial'),CX=500,CY=500;
const el=(n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;dial.append(e);return e};
const pt=(r,d)=>{const a=Math.PI-d*Math.PI/180;return[CX+r*Math.cos(a),CY-r*Math.sin(a)]};
const segs=[];
F.forEach(([n,ms,c],i)=>{const r=420-i*48;
  M.forEach((_,m)=>{const[x,y]=pt(r,m*15+.8),[X,Y]=pt(r,m*15+14.2),on=ms.includes(m+1);
    segs.push({m,on,p:el('path',{d:`M${x} ${y}A${r} ${r} 0 0 1 ${X} ${Y}`,fill:'none','stroke-width':on?30:5,stroke:on?c:'#A9BF97'})})})});
M.forEach((n,m)=>{const[x,y]=pt(466,m*15+7.5);el('text',{class:'ml',x,y:y+6,'text-anchor':'middle','font-size':20},n.slice(0,innerWidth<600?1:3))});
const hand=document.createElementNS(NS,'g');hand.id='hand';hand.innerHTML='<path d="M500 500H56" stroke="#12271F" stroke-width="3"/><circle cx="500" cy="500" r="12" fill="#12271F"/>';dial.append(hand);
// key: names beside their colour
const key=document.createElement('ul');key.className='key';key.innerHTML=F.map(f=>`<li><i style="background:${f[2]}"></i>${f[0]}</li>`).join('');dial.after(key);
const range=$('#month'),list=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a.at(-1);
const now=new Date().getMonth()+1;
function month(m){range.value=m;$('#mname').textContent=M[m-1];range.setAttribute('aria-valuetext',M[m-1]);
  const on=F.filter(f=>f[1].includes(m)).map(f=>f[0]);
  $('#mlist').textContent=`Usually in season: ${list(on).toLowerCase()}.`;
  [...key.children].forEach((li,i)=>li.classList.toggle('on',F[i][1].includes(m)));
  hand.style.transform=`rotate(${(m-1)*15+7.5}deg)`;
  segs.forEach(s=>s.p.style.opacity=s.m===m-1?1:s.on?.42:.8);
  link($('#mask'),m===now?'Hello JSR Fruits, what fruit do you have today?':`Hello JSR Fruits, what fruit will you have in ${M[m-1]}?`);
  $('#mask').textContent=m===now?'Ask for today’s stock':`Ask about ${M[m-1]}`}
month(now);
range.addEventListener('input',()=>month(+range.value));
const pick=e=>{const b=dial.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*1000-CX,y=CY-(e.clientY-b.top)/b.height*540;
  if(y<0||Math.hypot(x,y)<110)return;month(Math.min(12,Math.max(1,Math.floor((180-Math.atan2(y,x)*180/Math.PI)/15)+1)))};
// touch: only a real tap picks a month, so scrolling past the chart never changes it
dial.addEventListener('click',pick);dial.addEventListener('pointermove',e=>{if(e.buttons&&e.pointerType==='mouse')pick(e)});

/* ---- enquiry ---- */
const form=$('#form');
function msg(){const d=new FormData(form),f=d.getAll('f'),v=k=>(d.get(k)||'').trim();
  const t=['Hello JSR Fruits,',`I am looking for: ${f.length?list(f):'fruit'}`,`For: ${v('who')}`,v('qty')&&`Quantity: ${v('qty')}`,v('when')&&`Needed: ${v('when')}`,v('name')&&`Name: ${v('name')}`,'Please share availability and today’s rate.'].filter(Boolean).join('\n');
  $('#msg').textContent=t;link($('#send'),t)}
form.addEventListener('input',msg);form.addEventListener('submit',e=>{e.preventDefault();$('#send').click()});msg();

/* ---- scroll scenes ---- */
const root=document.documentElement,calmQ=matchMedia('(prefers-reduced-motion: reduce)');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),ez=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
const gate=$('#gate'),gimg=$('#gate img'),scene=$('#scene'),hero=$('#hero'),inside=$('.inside'),d1=$('.d1'),d2=$('.d2'),
 half=$('#half'),wl=$('#wl'),wr=$('#wr'),fruit=$('.fruit'),menu=$('.menu'),facts=$$('.fact'),arch=$('#arch'),ms=$('#mscene'),mt=$('#mtext'),vm=$('#vm'),vars=$$('#vars li'),cubes=$('.tip-l img'),bar=$('.top');
let W,H,ox,oy,hole,pins=[],small;
function size(){const st=$('.gate-sec .stage');W=st.clientWidth;H=st.clientHeight;if(root.classList.contains('calm'))H/=2;
  small=matchMedia('(max-aspect-ratio:1/1)').matches;const ar=small?.76/1.125:3048/1530,cx=small?.5:.6601,cy=small?.779:.56;
  let h=H,w=h*ar;if(w<W){w=W;h=w/ar}
  // phones and tablets: size the gate so its top always sits below the opening text
  if(small){const room=(H-84-hero.offsetTop-hero.offsetHeight)/.4714;h=Math.max(W/ar,H-66,Math.min(W*2.25,room));w=h*ar}
  const l=small?(W-w)/2:cl(W*.7-cx*w,W-w,0),t=H-h-(small?66:0);
  hole=small?[.125*w,(.779-.605)*h,(.954-.779)*h]:[.0848*w,(.56-.2098)*h,(.9072-.56)*h];
  Object.assign(gimg.style,{width:w+'px',height:h+'px',left:l+'px',top:t+'px'});
  ox=l+cx*w;oy=t+cy*h;gate.style.transformOrigin=`${ox}px ${oy}px`;
  pins=$$('[data-pin]').map(s=>({k:s.dataset.pin,t:s.offsetTop,l:s.offsetHeight-innerHeight}))}
const show=(e,o,y=0,x=0)=>{e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible';e.style.translate=`${x}px ${y}px`};
const draw={
 gate(p){const g=ez(seg(p,.05,.92)),s=Math.exp(Math.log(9)*g),c=ez(seg(p,.05,.7));
  gate.style.transform=`translate(${(W/2-ox)*c}px,${(H/2-oy)*c}px) scale(${s})`;
  const o=1-seg(p,.7,.92);gate.style.opacity=o;gate.style.visibility=o?'visible':'hidden';
  // the photo behind must always cover whatever the doorway reveals
  const tx=(ox-W/2)*(1-c),ty=(small?(oy-H/2)*.6:H*.06)*(1-c),sx=W/2+tx,sy=H/2+ty,gx=ox+(W/2-ox)*c,gy=oy+(H/2-oy)*c;
  const need=Math.max((Math.min(W,gx+hole[0]*s)-sx)/(W/2),(sx-Math.max(0,gx-hole[0]*s))/(W/2),(Math.min(H,gy+hole[2]*s)-sy)/(H/2),(sy-Math.max(0,gy-hole[1]*s))/(H/2));
  const k=Math.max(mix(small?.62:.7,1,g),need*1.02);scene.style.transform=`translate(${tx}px,${ty}px) scale(${k+seg(p,.7,1)*.06})`;
  const q=seg(p,.04,.26);show(hero,1-q,-70*q);
  // the words arrive as the pillars leave, so the screen is never left standing still
  const i=seg(p,.64,.82);show(inside,i,40*(1-ez(i)));
  d1.style.transform=`translate(${p*900}px,${-p*500}px) rotate(${p*200}deg)`;d2.style.transform=`translate(${-p*900}px,${p*300}px) rotate(${-p*160}deg)`},
 cut(p,e){
  // phones: the fruit starts lower and larger, then rises to make room for the facts
  const f=small?1-ez(seg(p,.12,.25)):0;fruit.style.translate=`0 ${f*H*.12}px`;fruit.style.scale=1+f*.22;
 // e: the guava straightens while it rolls in, so the cut starts as soon as the scene locks
 const a=ez(seg(p,.01,.27)),b=1-seg(p,.15,.29),r=(1-e)*-18,x=a*62;
  wl.style.transform=`translateX(${-x}%) rotate(${r-a*24}deg)`;wr.style.transform=`translateX(${x}%) rotate(${r+a*24}deg)`;wl.style.opacity=wr.style.opacity=b;
  half.style.opacity=seg(p,.01,.06);half.style.transform=`scale(${mix(.78,1.08,ez(seg(p,.01,.36)))}) rotate(${p*110}deg)`;
  const at=small?[[.22,.28,.46,.5],[.5,.54,.72,.76],[.76,.8,2,3]]:[[.25,.34,2,3],[.48,.57,2,3],[.71,.8,2,3]];
  facts.forEach((f,i)=>{const[q,w,e,z]=at[i],v=seg(p,q,w);show(f,v*(1-seg(p,e,z)),36*(1-ez(v)))})},
 mango(p){const a=ez(seg(p,0,.62)),iw=mix(small?.3:.4,0,a)*W,it=mix(.45,0,a)*H,r=mix((W-2*iw)/2,0,ez(seg(p,.4,.62)));
  arch.style.clipPath=a>=1?'none':`inset(${it}px ${iw}px 0 ${iw}px round ${r}px ${r}px 0 0)`;
  ms.style.transform=`scale(${mix(1.35,1,a)+seg(p,.6,1)*.05})`;
  const t=seg(p,.56,.74);show(mt,t,0,-40*(1-ez(t)))},
 vars(p){const i=Math.min(5,Math.floor(p*6));if(vm.dataset.i===String(i))return;vm.dataset.i=i;
  vars.forEach((v,k)=>v.classList.toggle('on',k===i));const d=vars[i].dataset;
  vm.style.filter=d.f;vm.style.transform=`translateY(-50%) rotate(${i*60-14}deg) scale(${d.s})`}
};
/* ---- scroll guide ---- */
const guide=$('#guide'),gtext=$('#gtext'),gfill=$('.g1');
// [scene, how far through it, what the next scroll does]: each line shows until that point is reached
const STEPS=[['gate',.1,'Scroll to walk through the gate'],['gate',.66,'Keep scrolling, the gate is opening'],['cut',.02,'Keep scrolling to cut a guava open'],
 ['cut',.27,'Keep scrolling, it is opening'],['cut',.78,'Keep scrolling for more guava facts'],['mango',.02,'Keep scrolling, mango is next'],['mango',.8,'Keep scrolling into mango season'],
 ['vars',.01,'Keep scrolling to meet six mangoes'],['vars',.835,'Scroll for the next mango'],['vars',1.2,'Scroll on for this month’s fruit']];
// a tap on the guide goes to the next of these resting points
const STOPS=[['gate',.88],['cut',.36],['cut',.59],['cut',.84],['mango',.82],...[0,1,2,3,4,5].map(i=>['vars',(i+.4)/6])];
const at=([k,f])=>{const q=pins.find(q=>q.k===k);return q.t+q.l*f};
let idle;
function guideAt(y){const last=pins[3],end=last.t+last.l;
  guide.classList.toggle('off',y>end+H*.35);guide.classList.toggle('small',y>pins[1].t-H*.1);
  const s=STEPS.find(s=>y<at(s))||STEPS.at(-1);if(gtext.textContent!==s[2])gtext.textContent=s[2];
  gfill.style.strokeDashoffset=1-cl(y/end);
  guide.classList.remove('nudge');clearTimeout(idle);idle=setTimeout(()=>guide.classList.add('nudge'),900)}
guide.addEventListener('click',()=>{const n=STOPS.map(at).find(t=>t>scrollY+H*.08);
  scrollTo({top:n??$('#seasons').offsetTop-60,behavior:'smooth'})});
let y=scrollY,run=false;
function frame(){const d=scrollY-y;y=Math.abs(d)<.4||Math.abs(d)>innerHeight*3?scrollY:y+d*.14;
  for(const q of pins)draw[q.k](cl((y-q.t)/q.l),cl((y-q.t+H)/H));
  guideAt(y);
  if(!small)cubes.style.transform=`rotate(${(y%3600)/60}deg)`;
  bar.classList.toggle('solid',y>H*.22);
  if(y!==scrollY)requestAnimationFrame(frame);else run=false}
const kick=()=>{if(!run){run=true;requestAnimationFrame(frame)}};
function start(){const calm=calmQ.matches;root.classList.toggle('calm',calm);guide.hidden=calm;size();
  if(calm){removeEventListener('scroll',kick);
    [gate,scene,hero,inside,half,fruit,arch,ms,mt,vm,...facts].forEach(e=>{for(const k of['transform','opacity','visibility','clipPath','translate','scale','filter'])e.style[k]=''});
    vars.forEach(v=>v.classList.add('on'));bar.classList.add('solid')}
  else{delete vm.dataset.i;addEventListener('scroll',kick,{passive:true});kick()}}
// "Guava" in the menu lands after the gate has opened, "Mango" once the arch is full
$$('a[href="#guava"],a[href="#mango"]').forEach(a=>a.addEventListener('click',e=>{if(calmQ.matches)return;e.preventDefault();
  const gv=a.hash==='#guava',q=pins.find(q=>q.k===(gv?'gate':'mango'));scrollTo({top:q.t+q.l*(gv?.88:.82),behavior:'smooth'})}));
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.firstElementChild.focus()}});
start();addEventListener('load',start);document.fonts?.ready.then(start);calmQ.addEventListener('change',start);
// ignore the small height changes phones make when the address bar hides
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth===lw&&Math.abs(innerHeight-lh)<130)return;lw=innerWidth;lh=innerHeight;start()});
})();
