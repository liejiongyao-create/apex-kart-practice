window.__apexLaunch=function(apexScene){
(()=>{var me=(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1||matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))&&Math.min(innerWidth,innerHeight)<=1024,gs=document.body;gs.toggleAttribute("data-handset",me);var Yh=!1,la=()=>gs.hasAttribute("data-wide");function af(){Yh=!Yh}function co(){if(!me)return;let n=gs.dataset.screen==="race",t=innerHeight>innerWidth,e=n&&t&&Yh;gs.toggleAttribute("data-wide",e),gs.toggleAttribute("data-sideways",n&&(!t||e)),gs.toggleAttribute("data-portrait",t);let i=e?innerHeight:innerWidth,s=e?innerWidth:innerHeight;gs.style.setProperty("--pw",i+"px"),gs.style.setProperty("--ph",s+"px"),gs.style.setProperty("--pu",Math.min(s*.01,i*.015)+"px");let r=document.getElementById("flip-screen");r&&(r.hidden=!t,r.querySelector("span").textContent=e?"竖屏":"横屏",r.setAttribute("aria-label",e?"恢复竖屏":"横屏驾驶"))}co();var rf=`<svg class="steering-dial" viewBox="0 0 140 140" aria-hidden="true">
 <defs>
  <linearGradient id="hub-metal" x1=".15" y1="0" x2=".6" y2="1">
   <stop stop-color="#fff"/><stop offset=".32" stop-color="#96a9ba"/><stop offset=".51" stop-color="#4d6176"/>
   <stop offset=".63" stop-color="#bfcfdb"/><stop offset=".82" stop-color="#7d94a6"/><stop offset="1" stop-color="#cee0ed"/>
  </linearGradient>
  <radialGradient id="rim-grip">
   <stop offset=".72" stop-color="#0b1116"/><stop offset=".79" stop-color="#1c2732"/>
   <stop offset=".9" stop-color="#455565"/><stop offset=".96" stop-color="#222e3a"/><stop offset="1" stop-color="#0a141e"/>
  </radialGradient>
  <linearGradient id="rim-marker">
   <stop stop-color="#b6eb18"/><stop offset=".48" stop-color="#f6ff8c"/><stop offset="1" stop-color="#bfed00"/>
  </linearGradient>
  <path id="rim-spokes" d="M17 55 53 62Q70 57 87 62L123 55 123 69 90 77Q82 81 80 93L77 122H63L60 93Q58 81 50 77L17 69Z"/>
  <g id="hub-fastener">
   <circle cx="70" cy="57.5" r="1.8" fill="#d2dce4" stroke="#172532" stroke-width=".65"/>
   <circle cx="70" cy="57.5" r=".84" fill="#2a3844"/>
  </g>
 </defs>
 <circle cx="70" cy="70" r="67" fill="#0a1522ac" stroke="#081320" stroke-width="3.5"/>
 <circle class="rim-edge" cx="70" cy="70" r="67" fill="none" stroke="url(#hub-metal)" stroke-width="1.8"/>
 <g class="wheel-rotor">
  <use href="#rim-spokes" fill="#071421" stroke="#020812" transform="translate(0 2)"/>
  <use href="#rim-spokes" fill="url(#hub-metal)" stroke="#c7d7e2" stroke-width=".85"/>
  <path d="M27 62 48 67M113 62 92 67M70 94V115" stroke="#f8ffff9c" stroke-width="5.8" transform="translate(0 1)"/>
  <path d="M27 62 48 67M113 62 92 67M70 94V115" stroke="#0b1724" stroke-width="5.4"/>
  <path fill="url(#rim-grip)" stroke="#0a101a" stroke-width="1.6" fill-rule="evenodd"
    d="M70 5a65 65 0 1 0 0 130a65 65 0 1 0 0-130ZM70 23a47 47 0 1 0 0 94a47 47 0 1 0 0-94Z"/>
  <circle cx="70" cy="70" r="49" stroke="#96aabbad" stroke-dasharray="1.8 2.6" stroke-width="1.1"/>
  <path d="M21 40Q12 54 12 70T21 100M119 40Q128 54 128 70T119 100" stroke="#08111b99" stroke-width="8"/>
  <path d="M21 40Q12 54 12 70T21 100M119 40Q128 54 128 70T119 100" stroke="#677988a8" stroke-dasharray=".2 3.8" stroke-width="6"/>
  <path fill="url(#rim-marker)" d="M63 5Q70 4 77 5L76 24Q70 23 64 24Z"/>
  <path d="M31 21Q42 12 55 10M109 21Q98 12 85 10" stroke="#e5efff91" stroke-width="2"/>
  <circle cx="70" cy="72" r="18.8" fill="#0d151f" stroke="url(#hub-metal)" stroke-width="1.3"/>
  <circle cx="70" cy="72" r="11.4" fill="#213343" stroke="#52697d" stroke-width=".9"/>
  ${Array.from({length:6},(n,t)=>`<use href="#hub-fastener" transform="rotate(${t*60} 70 72)"/>`).join("")}
  <path fill="#d9ff43" d="M60.5 77 69 65.7h3.3L64 77zm5 0 7.8-10.5L81 77H71l1.8-3h2.8l-2.4-3.1-4.4 6.1z"/>
 </g>
 <path stroke="#fff" stroke-width="2.8" d="m17 64-6 6 6 6m106-12 6 6-6 6"/>
</svg>`,of=(n,t,e,i)=>`<button type="button" data-pad="${n}" class="pedal ${n}" aria-label="${t}" aria-keyshortcuts="${i}">
  <span class="plate" aria-hidden="true">
   <span class="ridges">${"<i></i>".repeat(e)}</span>
   <b>${t}</b><kbd>${i}</kbd>
   <span class="pressure"><i></i></span>
  </span>
 </button>`;function Zh(n=!1){return`<div class="hand-controls" id="driving-inputs${n?"-two":""}">
    <button type="button" class="wheel-pad" aria-label="左右滑动转向，松手回正" data-pad="wheel" aria-keyshortcuts="${n?"ArrowLeft ArrowRight":"A D"}">
     ${n?rf.replace(/(hub-|rim-)/g,"second-$1"):rf}<kbd aria-hidden="true">${n?"←":"A"}</kbd><kbd aria-hidden="true">${n?"→":"D"}</kbd>
    </button>
    <div class="dir-pad">
      <button data-pad="left" aria-label="左转"><svg viewBox="0 0 24 24"><path d="m16 4-8 8 8 8"/></svg></button>
      <button data-pad="right" aria-label="右转"><svg viewBox="0 0 24 24"><path d="m8 4 8 8-8 8"/></svg></button>
    </div>
    <div class="pedals">${of("brake","刹车",3,n?"↓":"S")}${of("gas","油门",5,n?"↑":"W")}</div>
   </div>`}var qh=new WeakMap;function ul(n,t=!1){let e=document.getElementById(t?"driving-inputs-two":"driving-inputs");if(!e)return;qh.has(e)||qh.set(e,{wheel:e.querySelector(".wheel-pad"),pedals:["gas","brake"].map(r=>({name:r,element:e.querySelector(".pedal."+r)}))});let i=qh.get(e),s=Math.round(((n==null?void 0:n.steer)||0)*100);s!==i.angle&&(i.angle=s,i.wheel.style.setProperty("--spin",s+"deg"),i.wheel.classList.toggle("left-turn",s<-5),i.wheel.classList.toggle("right-turn",s>5));for(let r of i.pedals){let o=Math.round(((n==null?void 0:n[r.name])||0)*100);o!==r.pressure&&(r.pressure=o,r.element.style.setProperty("--travel",o/100),r.element.classList.toggle("depressed",o>2))}}function lf(){return'<button data-a="flip" id="flip-screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 13 10-10 8 8-10 10zM13 16l2-2M3 3v5m0-5h5m13 18v-5m0 5h-5"/></svg><span>横屏</span></button>'}function cf(n,t){let e=t.touchArrows?"左手按键转向":"左手滑动方向盘";return`<small>${n}　·　${t.assist?"新手辅助":"自主驾驶"}</small>
  <b>按住右侧油门起步</b>
  <span>${e}　·　松手回正</span>`}function hf(n){return`<p class="howto">${n.assist?"新手辅助已开启，按住油门就能沿赛道练习。":"自主驾驶时需要自行转向，入弯前注意减速。"}</p>
    <div class="phone-instructions"><b>转向</b><span>${n.touchArrows?"按住左侧方向键，松开回正。":"在左侧方向盘上左右滑动，幅度越大转向越多，松开回正。"}</span>
    <b>加减速</b><span>右手按住油门加速，滑到刹车减速。停稳后持续按住刹车可倒车。</span>
    <b>选弯</b><span>轻点小地图即可暂停并查看路线，选一个弯道就能单独练习。</span>
    <b>横屏</b><span>可以直接转动手机。若屏幕锁定，进场后点「横屏」再把手机向左转。</span></div>`}function Jh(n,t,e=!1){let i=e?"#driving-inputs-two [data-pad]":"#driving-inputs [data-pad]",s=new Map,r={gas:!1,brake:!1,steer:0},o=h=>la()?h.clientY:h.clientX,a=h=>{let d=h.getBoundingClientRect();return la()?{start:d.top,length:d.height}:{start:d.left,length:d.width}};function c(){let h=0,d=new Set;for(let p of s.values())d.add(p.key),p.key==="wheel"&&(h=p.value),p.key==="left"&&(h-=1),p.key==="right"&&(h+=1);r.brake=d.has("brake"),r.gas=!r.brake&&d.has("gas"),r.steer=Math.max(-1,Math.min(1,h));for(let p of document.querySelectorAll(i)){let m=d.has(p.dataset.pad)&&(p.dataset.pad!=="gas"||r.gas);p.classList.toggle("held",m),p.dataset.pad==="wheel"&&p.style.setProperty("--drag-angle",Math.round(r.steer*100)+"deg")}}function l(h,d){let p=o(h);if(d.key==="wheel"){let m=(p-d.mid)/(d.size*.38);d.value=Math.sign(m)*Math.min(1,Math.pow(Math.max(0,Math.abs(m)-.08)/.92,1.3))}else{let m=p<d.mid;d.key=d.pedal?m?"brake":"gas":m?"left":"right"}c()}function u(h){s.delete(h.pointerId)&&c()}document.addEventListener("pointerdown",h=>{let d=h.target.closest(i);if(!d||h.button!==0||!n())return;h.preventDefault(),t();let p=d.dataset.pad,m={key:p,pedal:p==="gas"||p==="brake",value:0};if(p==="wheel"){if([...s.values()].some(g=>g.key==="wheel"))return;let x=a(d);m.mid=x.start+x.length/2,m.size=x.length}else{let x=a(d.parentElement.firstElementChild),g=a(d.parentElement.lastElementChild);m.mid=(x.start+x.length+g.start)*.5}d.setPointerCapture(h.pointerId),s.set(h.pointerId,m),l(h,m)}),document.addEventListener("pointermove",h=>{let d=s.get(h.pointerId);d&&n()&&l(h,d)});for(let h of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(h,u,!0);return{state:r,clear(){s.size&&(s.clear(),c()),ul(null),instruments=null}}}var dl=(n,t,e,i)=>({name:n,width:t,venue:e,nodes:i.map(([s,r])=>({x:s,z:r}))}),es=[dl("湖畔公园",8,"park",[[-19,55],[36,55],[74,49],[94,24],[90,-4],[68,-20],[39,-17],[16,-25],[-3,-49],[-31,-59],[-66,-53],[-89,-30],[-94,1],[-80,30],[-54,50]]),dl("环场高速",10,"arena",[[-20,47],[42,47],[77,42],[99,24],[105,0],[99,-24],[77,-42],[42,-47],[-42,-47],[-77,-42],[-99,-24],[-105,0],[-99,24],[-77,42],[-42,47]]),dl("山谷连弯",8,"park",[[0,67],[66,67],[96,60],[112,39],[111,15],[91,-1],[66,0],[43,20],[21,23],[8,7],[18,-10],[44,-23],[51,-43],[38,-62],[9,-70],[-23,-66],[-48,-46],[-74,-50],[-99,-40],[-114,-19],[-109,5],[-87,15],[-64,7],[-48,-6],[-27,-4],[-23,14],[-43,31],[-47,51],[-31,65]]),dl("折返挑战",7,"arena",[[-44,66],[65,66],[100,62],[114,42],[113,0],[99,-14],[84,-9],[73,21],[54,31],[36,24],[28,8],[36,-10],[86,-37],[91,-55],[75,-68],[20,-68],[-5,-49],[-17,7],[-37,22],[-58,10],[-52,-12],[-38,-36],[-44,-58],[-65,-67],[-97,-64],[-113,-43],[-113,35],[-97,59]])],ts=n=>n*n,Ke=(n,t,e)=>Math.max(t,Math.min(e,n)),ho=(n,t)=>ts(t.x-n.x)+ts(t.z-n.z),_n=(n,t)=>Math.sqrt(ho(n,t)),Js=(n,t,e)=>n+(t-n)*e,Zs=n=>({...n,nodes:n.nodes.map(({x:t,z:e})=>({x:t,z:e}))}),df=128;function Pm(n){let t=n.length,e=[{...n[0],s:0,part:0}],i=0,s=r=>n[(r+t)%t];for(let r=0;r<t;++r){let o=s(r-1),a=s(r),c=s(r+1),l=s(r+2),u=Math.sqrt(_n(o,a)),h=Math.sqrt(_n(a,c)),d=Math.sqrt(_n(c,l)),p=h*((a.x-o.x)/u-(c.x-o.x)/(u+h)+(c.x-a.x)/h),m=h*((a.z-o.z)/u-(c.z-o.z)/(u+h)+(c.z-a.z)/h),x=h*((c.x-a.x)/h-(l.x-a.x)/(h+d)+(l.x-c.x)/d),g=h*((c.z-a.z)/h-(l.z-a.z)/(h+d)+(l.z-c.z)/d),f=Math.max(12,Math.ceil(h*h/.6));for(let M=1;M<=f;M++){let S=M/f,_=S*S,E=_*(3-2*S),T=S*ts(1-S),I=_*(S-1),A={x:Js(a.x,c.x,E)+p*T+x*I,z:Js(a.z,c.z,E)+m*T+g*I,part:r};i+=_n(e[e.length-1],A),e.push({...A,s:i})}}return e}function ff(n,t,e){let i=n[n.length-1].s/t,s=[],r=1;for(let o=0;o<t;++o){let a=i*o;for(;r<n.length-1&&n[r].s<a;)r++;let c=n[r-1],l=n[r],u=(a-c.s)/Math.max(1e-9,l.s-c.s);s.push({x:Js(c.x,l.x,u),z:Js(c.z,l.z,u),s:a}),e&&(e[o]=l.part)}return s}function Lm(n,t,e){let i=t+2.3,s=new Map,r=ts(i-.06),o;for(let a=0;a<n.length;++a){let c=n[a],l=Math.floor(c.x/i),u=Math.floor(c.z/i);for(let d=l-1;d<=l+1;++d)for(let p=u-1;p<=u+1;++p){let m=s.get(1024*d+p);if(m)for(let x of m){if(Math.min(a-x,n.length-a+x)*e<1.57*i)continue;let g=ho(n[x],c);g<r&&(r=g,o={x:(n[x].x+c.x)*.5,z:(n[x].z+c.z)*.5})}}let h=1024*l+u;s.has(h)||s.set(h,[]),s.get(h).push(a)}return o}function fl(n,t){let e=Ke(Number(n==null?void 0:n.width)||8,5,12),i={width:e,points:[],length:0,step:1.25,error:""};function s(m,x){return i.error=m,x&&(i.problem={x:x.x,z:x.z}),i}let r=n==null?void 0:n.nodes;if(!Array.isArray(r)||r.length<4)return s("至少需要 4 个控制点");if(r.length>df)return s("控制点数量过多，请简化路线");for(let m=0;m<r.length;++m){let x=r[m],g=r[(m+1)%r.length];if(!x||!g||!Number.isFinite(x.x)||!Number.isFinite(x.z)||Math.abs(x.x)>125.01||Math.abs(x.z)>85.01)return s("控制点须在场地范围内");if(ho(x,g)<ts(.75))return s("相邻控制点过近，请拖开或删除",x)}let o=Pm(r),a=i.length=o[o.length-1].s;if(a>3e3)return s("路线过长，请简化赛道");let c=Math.max(16,Math.round(a/1.25)),l=i.step=a/c,u=i.points=ff(o,c,t);for(let m=0;m<c;m++){let x=u[(m+c-1)%c],g=u[(m+1)%c],f=_n(x,g)||1;u[m].tx=(g.x-x.x)/f,u[m].tz=(g.z-x.z)/f}let h=u[0],d=-1;for(let m=0;m<c;m++){let x=u[(m+c-1)%c],g=u[(m+1)%c],f=u[m].k=Math.atan2(x.tx*g.tz-x.tz*g.tx,x.tx*g.tx+x.tz*g.tz)/(l*2);Math.abs(f)>d&&(d=Math.abs(f),h=u[m])}if(a<65)return s("路线太短，至少画出 65 米");let p=Lm(u,e,l);return p?s("两段赛道重叠，请拉开间距或减小路宽",p):d>1/(e*.5+1.3)?s("弯道过急，请拉大弯道半径或减小路宽",h):i}function Di(n){return fl(n)}function Dm(n,t){if(n.length<3)return null;let e=n.concat(n[0]).map(o=>({...o,s:0}));for(let o=1;o<e.length;o++)e[o].s=e[o-1].s+_n(e[o-1],e[o]);let i=e[e.length-1].s;if(i<65)return null;let s=Ke(Math.round(i/Math.max(12,t*1.28)),6,90),r=ff(e,s);for(let o=0;o<7&&(r=r.map((a,c)=>{let l=r[(c+s-1)%s],u=r[(c+1)%s],h=((a.x-l.x)*(u.x-a.x)+(a.z-l.z)*(u.z-a.z))/(_n(a,l)*_n(a,u)||1),d=o===0?.14:Ke((.78-h)*.24,0,.21);return{x:a.x*(1-2*d)+d*(l.x+u.x),z:a.z*(1-2*d)+d*(l.z+u.z)}}),!!fl({nodes:r,width:t}).error);o++);return r.map(({x:o,z:a})=>({x:Math.round(o*10)/10,z:Math.round(a*10)/10}))}var Qi="#d9ff43",ji="#101a24",uf="#ff7566";function Um(n,t,e,i,s){var Z,X;let{w:r,h:o,ox:a,oz:c,scale:l,dpr:u}=t,{mode:h,stroke:d,active:p,hover:m,preview:x,tip:g}=s,{nodes:f}=e,M=i.points,S=i.width*l,_=$=>a+$*l,E=$=>c+$*l,T=($,H=!0)=>{n.beginPath();for(let tt of $)n.lineTo(_(tt.x),E(tt.z));H&&n.closePath()},I=($,H,tt=[])=>{n.strokeStyle=$,n.lineWidth=H,n.setLineDash(tt),n.stroke(),n.setLineDash([])},A=($,H,tt,it,Mt)=>{n.beginPath(),n.arc(_($.x),E($.z),H,0,Math.PI*2),tt&&(n.fillStyle=tt,n.fill()),it&&I(it,Mt)};n.setTransform(u,0,0,u,0,0),n.fillStyle=ji,n.fillRect(0,0,r,o),n.lineCap="butt",n.lineJoin="round";let v={x:_(-130),y:E(-90),w:260*l,h:180*l};n.fillStyle="#14212d",n.fillRect(v.x,v.y,v.w,v.h);let b=s.overlay;if((Z=b==null?void 0:b.img)!=null&&Z.naturalWidth){n.save(),n.beginPath(),n.rect(v.x,v.y,v.w,v.h),n.clip();let{img:$,widthMeters:H,centerX:tt,centerZ:it}=b,Mt=H*l,St=Mt*$.naturalHeight/$.naturalWidth;n.globalAlpha=s.ruler?.88:.55,n.drawImage($,_(tt)-Mt/2,E(it)-St/2,Mt,St),n.restore()}if(n.save(),b&&(n.globalAlpha=.44),l>=7){n.beginPath();for(let $=-130;$<=130;++$)$%5&&(n.moveTo(_($),v.y),n.lineTo(_($),v.y+v.h));for(let $=-90;$<=90;++$)$%5&&(n.moveTo(v.x,E($)),n.lineTo(v.x+v.w,E($)));I(s.snap?"#2b4050":"#1e303f",.8)}for(let $ of[!1,!0]){n.beginPath();for(let H=-130;H<=130;H+=5)H%20===0===$&&(n.moveTo(_(H),v.y),n.lineTo(_(H),v.y+v.h));for(let H=-90;H<=90;H+=5)H%20===0===$&&(n.moveTo(v.x,E(H)),n.lineTo(v.x+v.w,E(H)));I($?"#293e4e":"#1e303f",$?1:.8)}n.restore(),n.strokeStyle="#395161",n.strokeRect(v.x,v.y,v.w,v.h);for(let $ of[-1,1])for(let H of[-1,1])n.beginPath(),n.moveTo(_($*130)-$*9,E(H*90)),n.lineTo(_($*130),E(H*90)),n.lineTo(_($*130),E(H*90)-H*9),I("#6c8595",1.6);if(n.save(),h==="draw"&&(n.globalAlpha=d!=null&&d.length?.23:.53),s.ruler&&(n.globalAlpha=b?.21:.8),M.length){T(M),I("#0a121bc9",S+Math.max(4,l*2.3)),I("#8396a7",S+Math.max(2,l*.7)),I("#495966",S),I("#d9e2e8",Math.max(S*.9,S-2)),I("#475867",Math.max(2,S-Math.max(2.4,l*1.1))),I("#e0ecf256",1,[l*2,l*2]);let $=-21;for(let _t of M){if(_t.s-$<43||i.length-_t.s<9||f.some(Ft=>ho(_t,Ft)<ts(Math.max(4.2,10/l))))continue;n.save(),n.translate(_(_t.x),E(_t.z)),n.rotate(Math.atan2(_t.tz,_t.tx));let ft=Ke(S*.33,3.3,7);n.beginPath(),n.moveTo(-ft,-ft*.8),n.lineTo(ft,0),n.lineTo(-ft,ft*.8),n.lineTo(-ft*.43,0),n.closePath(),n.fillStyle="#e9f0f4",n.fill(),n.restore(),$=_t.s}let H=M[0],tt=-H.tz,it=H.tx;n.save(),n.translate(_(H.x),E(H.z)),n.rotate(Math.atan2(H.tz,H.tx));let Mt=Math.max(12,S+2),St=Mt/6;for(let _t=0;_t<6;_t++)for(let ft=0;ft<2;ft++)n.fillStyle=(_t+ft)%2?"#fafafa":"#0c1520",n.fillRect((ft-1)*St,(_t-3)*St,St+.2,St+.2);n.restore();let It=S*.5+20,Nt=_t=>[_(H.x)+tt*It*_t,E(H.z)+it*It*_t],at=([_t,ft])=>_t<23||_t>r-23||ft<13||ft>o-13?-1:Math.min(...M.map(Ft=>Math.hypot(_(Ft.x)-_t,E(Ft.z)-ft))),st=Nt(1),dt=Nt(-1);if(_(H.x)>=0&&_(H.x)<=r&&E(H.z)>=0&&E(H.z)<=o){let[_t,ft]=at(st)>=at(dt)?st:dt;_t=Ke(_t,22,r-22),ft=Ke(ft,12,o-12),n.beginPath(),n.moveTo(_(H.x),E(H.z)),n.lineTo(_t,ft),I(Qi,1.5),n.fillStyle=Qi,n.fillRect(_t-18,ft-9,36,18),n.textAlign="center",n.textBaseline="middle",n.fillStyle=ji,n.font='bold 11px "Microsoft YaHei",sans-serif',n.fillText("起点",_t,ft)}}else T(f),I(uf,2,[6,5]);if(h==="edit"){for(let $=f.length-1;$>=0;$--){let H=f[$],tt=p===$||m===$,it=Ke(l*1.9,3.2,5.7);tt&&A(H,it+5,"#d9ff4333",Qi,1.5),A(H,it+(tt?1:0),$===0||tt?Qi:"#172432",ji,3),A(H,it,null,Qi,1.6)}if(x&&(A(x,7,Qi,ji,1.5),n.fillStyle=ji,n.fillRect(_(x.x)-4,E(x.z)-.85,8,1.7),n.fillRect(_(x.x)-.85,E(x.z)-4,1.7,8)),i.problem&&A(i.problem,Math.max(S*.8,15),"#ff55452a",uf,2.5),s.dragging&&f[p]){let $=f[p],H="X "+$.x.toFixed(1)+"   Z "+$.z.toFixed(1)+" m";n.font="12px Consolas,monospace",n.textBaseline="middle",n.textAlign="center";let tt=n.measureText(H).width+20,it=Ke(_($.x),tt*.5+5,r-tt*.5-5),Mt=E($.z)+(E($.z)<54?34:-34);n.fillStyle="#09121df5",n.fillRect(it-tt*.5,Mt-12,tt,24),n.fillStyle="#e7f7ff",n.fillText(H,it,Mt)}}if(n.restore(),h==="draw"&&(d!=null&&d.length)&&(n.lineCap="round",T(d,!1),I("#0e1721",S+3),I("#55686f",S),I(Qi,2),T([d[0],d[d.length-1]],!1),I(Qi,1.5,[4,5]),A(d[0],6,Qi,ji,2),A(d[d.length-1],4,"#fff",ji,1.5)),(X=s.ruler)!=null&&X.a){let{a:$,b:H,hover:tt}=s.ruler,it=H||tt,Mt="#66ebff";if(n.save(),it){T([$,it],!1),I("#06121c",4),I(Mt,2,H?[]:[6,4]);let St=_n($,it).toFixed(2)+" m";n.textAlign="center",n.textBaseline="middle",n.font="bold 13px Consolas,monospace";let It=n.measureText(St).width+16,Nt=_(($.x+it.x)/2),at=E(($.z+it.z)/2)-20;n.fillStyle=Mt,n.fillRect(Nt-It/2,at-11,It,22),n.fillStyle=ji,n.fillText(St,Nt,at),A(it,5,ji,Mt,2)}A($,5,ji,Mt,2),n.restore()}let L=[1,2,5,10,20,50,100].find($=>$*l>=(r<600?23:39))||100,C=l*L,B=15,z=o-(o<380?12:25);if(n.save(),n.lineCap="butt",n.fillStyle="#101a24db",n.fillRect(B-6,z-12,C+51,20),n.beginPath(),n.moveTo(B,z-5),n.lineTo(B,z),n.lineTo(B+C,z),n.lineTo(B+C,z-5),I("#bdd0db",1.5),n.textAlign="left",n.textBaseline="middle",n.font="11px Consolas,monospace",n.fillStyle="#bdd0db",n.fillText(L+" m",B+C+8,z-2),n.restore(),g){n.textAlign="center",n.textBaseline="middle",n.font='bold 13px "Microsoft YaHei",sans-serif';let $=n.measureText(g).width+28;n.fillStyle="#101a24f5",n.fillRect((r-$)*.5,18,$,32),n.fillStyle=Qi,n.fillText(g,r*.5,34)}}function Nm(n){let t=document.createElement("div");return t.className="editor-toolbar",t.innerHTML=`
    <div class="editor-tools" role="group" aria-label="地图工具">
      <button type="button" data-tool="out" aria-label="缩小" title="缩小">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>
      </button>
      <button type="button" data-tool="fit" aria-label="全图居中" title="全图居中">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4M8 12h8m-4-4v8"/></svg>
        <span id="ed-zoom">100%</span>
      </button>
      <button type="button" data-tool="in" aria-label="放大" title="放大">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>
      </button>
      <i></i>
      <button type="button" data-tool="pan" aria-label="平移" title="平移 · 也可按住空格或中键拖动">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/></svg><span>平移</span>
      </button>
      <button type="button" data-tool="snap" aria-label="吸附 1 m" title="吸附 1 m 网格 · 按住 Shift 吸附 5 m">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4ZM4 12h16M12 4v16"/></svg><span>吸附</span>1 m
      </button>
      <button type="button" data-tool="measure" aria-label="测距" title="测距 · 点两处或拖动量取直线距离">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 15 15 2l7 7L9 22ZM6 11l3 3m0-6 2 2m1-5 3 3"/></svg>测距
      </button>
    </div>
    <div class="editor-readout" hidden>
      <div><output id="ed-readout"></output><button type="button" data-tool="exit" aria-label="退出测距" title="退出测距 Esc">×</button></div>
      <form class="editor-calibration" hidden>
        <label>实际距离 <input id="ed-distance" type="number" inputmode="decimal" required min="0.01" step="any" placeholder="米" autocomplete="off"> m</label>
        <button type="submit">校准底图</button>
      </form>
    </div>`,n.after(t),t}function pf(n,t,e=()=>{},i){let s=n.getContext("2d"),r=[],o=[],a=Zs(t),c=[],l=fl(a,c),u,h,d,p=-1/0,m={mode:"edit",stroke:null,active:-1,hover:-1,preview:null,tip:"",overlay:null,snap:!1,tool:"",ruler:null},x=Nm(n),g=n.closest(".workleft"),f=document.createElement("div");f.className="guide",g==null||g.append(f);let M=R=>x.querySelector('[data-tool="'+R+'"]'),S=x.querySelector(".editor-readout"),_=x.querySelector("#ed-readout"),E=x.querySelector("form"),T=x.querySelector("#ed-distance"),I=12,A=1,v=0,b=0,L=!1,C={tab:n.getAttribute("tabindex"),cursor:n.style.cursor,touch:n.style.touchAction};n.style.touchAction="none",n.tabIndex=0;let B=()=>{u&&Um(s,u,a,l,m)};function z(){u&&(v=Ke(v,-130,130),b=Ke(b,-90,90),u.scale=u.fit*A,u.ox=u.w/2-v*u.scale,u.oz=u.h/2-b*u.scale,x.querySelector("#ed-zoom").textContent=Math.round(A*100)+"%",M("out").disabled=A<=1,M("in").disabled=A>=I,B())}function Z(R,F={x:v,z:b}){if(!u||h)return;let W=Ke(A*R,1,I);v=Js(F.x,v,A/W),b=Js(F.z,b,A/W),A=W,Nt(),z()}function X(){st(),A=1,v=b=0,Nt(),z()}function $(){let R=n.clientWidth,F=n.clientHeight;if(!R||!F)return;let W=Math.min(2.5,window.devicePixelRatio||1),q=Math.min((R-14)/260,(F-14)/180);q<=0||(u={w:R,h:F,fit:q,dpr:W},n.width=Math.round(R*W),n.height=Math.round(F*W),z())}let H=new ResizeObserver($);H.observe(n),$();function tt(R){clearTimeout(d),m.tip=R,B(),d=setTimeout(()=>{m.tip="",B()},1900)}function it(){c=[],l=fl(a,c),B()}let Mt=()=>({mode:m.mode,canUndo:!!r.length,canRedo:!!o.length,snap:m.snap,tool:m.tool,zoom:A}),St=()=>e(Zs(a),Mt());function It(R,F=!1){F||r.push(R),r.length>75&&r.shift(),o.length=0}function Nt(){m.hover=-1,m.preview=null,m.dragging=!1,n.style.cursor=m.tool==="pan"||L?"grab":m.ruler||m.mode==="draw"?"crosshair":"default",m.ruler&&(m.ruler.hover=null)}function at(){h.original&&(a=h.original,m.active=-1),h.ruler&&(m.ruler=h.ruler),m.stroke=null,Nt(),dt(),it()}function st(){if(!h)return;let{id:R,second:F}=h;at(),h=null,n.hasPointerCapture(R)&&n.releasePointerCapture(R),F!=null&&n.hasPointerCapture(F)&&n.releasePointerCapture(F)}function dt(){let R=m.ruler;if(S.hidden=!R,!R)return;let{a:F,b:W}=R;E.hidden=!(W&&i&&m.overlay),W||(T.value=""),_.textContent=W?_n(F,W).toFixed(2)+" m · 点击可重测":F?"点选终点":"点选两处或拖动测距"}function _t(R){m.tool=R,m.ruler=R==="measure"?{}:null;for(let F of["pan","measure"])M(F).setAttribute("aria-pressed",F===R);M("snap").setAttribute("aria-pressed",m.snap),g==null||g.classList.toggle("ed-aux",!!R),f.hidden=!R,f.textContent=R==="pan"?document.body.hasAttribute("data-handset")?"双指缩放 · 点百分比回到全图 · 再点平移退出":"拖动画布平移 · 滚轮或双指缩放 · 点击百分比回到全图 · 再点平移或按 Esc 退出":document.body.hasAttribute("data-handset")?"点两处测距 · 载入底图可校准 · 再点测距退出":"点选两处或拖动测距 · 导入底图后可按已知距离校准 · 再点测距或按 Esc 退出",m.tip="",dt(),Nt(),B()}function ft(R){R.preventDefault();let F=m.overlay,W=m.ruler;if(!F||!(W!=null&&W.b)||!i)return;let{a:q,b:U}=W,J=pt=>Math.abs(pt.x-F.centerX)<=F.widthMeters/2&&Math.abs(pt.z-F.centerZ)<=F.widthMeters*F.img.naturalHeight/F.img.naturalWidth/2;if(!J(q)||!J(U)){_.textContent="请在底图范围内重测";return}let y=pt=>Math.round(pt*10)/10,w=y(F.widthMeters*T.valueAsNumber/_n(q,U));if(!Number.isFinite(w)||w<15||w>520){_.textContent="校准后图宽须为 15–520 m";return}let D=w/F.widthMeters,G=Ke(y(Js(q.x,F.centerX,D)),-130,130),nt=Ke(y(Js(q.z,F.centerZ,D)),-90,90),Q=pt=>({x:G+(pt.x-F.centerX)*D,z:nt+(pt.z-F.centerZ)*D});i({meters:w,x:G,z:nt}),m.ruler={a:Q(q),b:Q(U)},E.hidden=!0,_.textContent="已校准 · 图宽 "+w+" m",n.focus({preventScroll:!0}),B()}E.addEventListener("submit",ft),x.addEventListener("click",R=>{var W;let F=(W=R.target.closest("[data-tool]"))==null?void 0:W.dataset.tool;!F||h||(n.focus({preventScroll:!0}),F==="fit"?X():F==="in"||F==="out"?Z(F==="in"?1.4:1/1.4):F==="snap"?(m.snap=!m.snap,M(F).setAttribute("aria-pressed",m.snap),Nt(),B()):_t(m.tool===F||F==="exit"?"":F))}),_t("");function Ft(R){st(),m.mode=R==="draw"?"draw":"edit",m.active=-1,_t("")}function lt(R){if(st(),JSON.stringify(a)===JSON.stringify(R))return;let F=a.width!==R.width&&JSON.stringify({...a,width:R.width})===JSON.stringify(R),W=performance.now();It(a,F&&r.length&&W-p<600),p=F?W:-1/0,a=Zs(R),m.active=-1,Nt(),it()}function mt(R,F){return st(),R.length?(F.push(a),a=R.pop(),p=-1/0,m.mode="edit",m.active=-1,Nt(),it(),St(),!0):!1}let k=()=>mt(r,o),yt=()=>mt(o,r);function Tt(R){let F=n.getBoundingClientRect();return{x:(R.clientX-F.left)*u.w/F.width,z:(R.clientY-F.top)*u.h/F.height}}let Ut=R=>({x:(R.x-u.ox)/u.scale,z:(R.z-u.oz)/u.scale}),Lt=R=>Ut(Tt(R));function re(R,F){let W=F.shiftKey?5:m.snap?1:0;return W?{x:Math.round(R.x/W)*W,z:Math.round(R.z/W)*W}:R}let Dt=(R,F)=>{let W=F.shiftKey?.2:m.snap?1:10;return{x:Ke(Math.round(R.x*W)/W,-125,125),z:Ke(Math.round(R.z*W)/W,-85,85)}};function Jt(R,F){let W=-1,q=ts(Math.max(.75,(F.pointerType==="touch"?16:10)/u.scale));return a.nodes.forEach((U,J)=>{let y=ho(R,U);y<q&&(q=y,W=J)}),W}function ne(R){let F=null,W=ts(Math.max(8/u.scale,l.width*.5+.8));for(let[q,U]of l.points.entries()){let J=(q+1)%l.points.length,y=l.points[J],w=y.x-U.x,D=y.z-U.z,G=Ke(((R.x-U.x)*w+(R.z-U.z)*D)/(w*w+D*D||1),0,1),nt=U.x+G*w,Q=U.z+G*D,pt=ts(R.x-nt)+ts(R.z-Q);if(pt<W){W=pt;let ot=a.nodes[c[J]],gt=c[q]!==c[J]&&(nt-ot.x)*w+(Q-ot.z)*D>0?c[J]:c[q];F={x:nt,z:Q,index:gt+1}}}return F}function le(R){if(!(R<0||R>=a.nodes.length)){if(a.nodes.length<=4)return tt("至少保留四个控制点");It(Zs(a)),p=-1/0,a.nodes.splice(R,1),m.active=-1,Nt(),it(),St()}}let V=(R,F)=>({x:(R.x+F.x)/2,z:(R.z+F.z)/2});function P(R){let{touch:F,id:W}=h;at();let q=Tt(R);h={id:W,second:R.pointerId,touch:F,other:q,zoom:A,span:Math.max(1,_n(F,q)),anchor:Ut(V(F,q))},n.setPointerCapture(R.pointerId)}let K=null;function rt(R){if(!u)return;if(h){h.touch&&h.second==null&&R.pointerType==="touch"&&R.pointerId!==h.id&&P(R);return}if(R.isPrimary===!1||![0,1,2].includes(R.button))return;n.focus({preventScroll:!0}),m.tip="";let F=Lt(R);if(R.button===2&&(L||m.tool)){_t("");return}if(R.button===1||m.tool==="pan"||L)R.preventDefault(),Nt(),h={id:R.pointerId,pan:!0,p:F},n.style.cursor="grabbing";else if(m.ruler){let W=re(F,R),{a:q,b:U}=m.ruler;h={id:R.pointerId,ruler:m.ruler,p:F},m.ruler=q&&!U?{a:q,hover:W}:{a:W},dt(),B()}else if(m.mode==="edit"){let W=Jt(F,R);if(R.button===2){le(W);return}let q=W<0?ne(F):null;if(W<0&&!q){m.active=-1,(A>1||R.pointerType==="touch")&&(h={id:R.pointerId,pan:!0,p:F},R.pointerType==="touch"&&(h.touch=Tt(R)),n.setPointerCapture(R.pointerId),n.style.cursor="grabbing"),B();return}if(q&&a.nodes.length>=df)return tt("控制点已达上限");let U=q?q.index:W;if(h={id:R.pointerId,index:U,p:F,original:Zs(a),moved:!1},R.pointerType==="touch"&&!q){h.tapped=performance.now();let J=h;setTimeout(()=>{h===J&&!J.moved&&tt("松手删除控制点，拖动可取消删除")},550)}q&&a.nodes.splice(U,0,Dt(q,R)),m.active=U,m.hover=-1,m.preview=null,n.style.cursor="grabbing",q?it():B()}else{if(R.button!==0||Math.abs(F.x)>130||Math.abs(F.z)>90)return;h={id:R.pointerId,original:Zs(a)},m.stroke=[Dt(F,R)],B()}R.pointerType==="touch"&&(h.touch=Tt(R)),n.setPointerCapture(R.pointerId)}function wt(R){var W;if(!u)return;if((h==null?void 0:h.second)!=null){if(R.pointerId===h.id)h.touch=Tt(R);else if(R.pointerId===h.second)h.other=Tt(R);else return;let q=V(h.touch,h.other);A=Ke(h.zoom*_n(h.touch,h.other)/h.span,1,I),v=h.anchor.x-(q.x-u.w/2)/(A*u.fit),b=h.anchor.z-(q.z-u.h/2)/(A*u.fit),z();return}if(R.isPrimary===!1||h&&R.pointerId!==h.id)return;let F=Lt(R);if(!h){if(m.tool==="pan"||L)return;if(m.ruler){m.ruler.a&&!m.ruler.b&&(m.ruler.hover=re(F,R),B());return}if(m.mode!=="edit")return;let q=Jt(F,R),U=q<0?ne(F):null;if(q===m.hover&&!U&&!m.preview)return;m.hover=q,m.preview=U&&Dt(U,R),n.style.cursor=q!==-1||!U&&A>1?"grab":U?"copy":"default",B();return}if(h.touch&&(h.touch=Tt(R)),h.pan){v+=h.p.x-F.x,b+=h.p.z-F.z,z();return}if(h.ruler){(m.ruler.hover||_n(F,h.p)*u.scale>=4)&&(m.ruler.hover=re(F,R),B());return}if(m.stroke){let q=(W=R.getCoalescedEvents)==null?void 0:W.call(R);for(let U of q!=null&&q.length?q:[R]){let J=Dt(Lt(U),U);ho(J,m.stroke[m.stroke.length-1])>.64&&m.stroke.length<5e3&&m.stroke.push(J)}B();return}!h.moved&&_n(F,h.p)*u.scale<(h.tapped?7:2)||(h.tapped&&(m.tip=""),h.moved=!0,m.dragging=!0,a.nodes[h.index]=Dt(F,R),it())}function ut(R){if((h==null?void 0:h.second)!=null&&[h.id,h.second].includes(R.pointerId))return st();if(!h||h.id!==R.pointerId)return;wt(R);let{original:F,pan:W,ruler:q,tapped:U,moved:J,index:y}=h;if(h=null,n.releasePointerCapture(R.pointerId),U&&!J){let w=performance.now();if(w-U>=550){K=null,m.tip="",le(y);return}if(K&&w-K.time<360&&K.index===y&&K.node===a.nodes[y]){K=null,Gt(R);return}K={time:w,index:y,node:a.nodes[y]}}else K=null;if(W||q){if(q){let{a:w,hover:D}=m.ruler;D&&_n(w,D)>.01&&(m.ruler.b=D),dt()}Nt(),B();return}if(m.stroke){let w=Dm(m.stroke,Number(a.width));if(m.stroke=null,!w)return tt("路线太短，请按住并画出更大的环线");a.nodes=m.snap?w.map(D=>Dt(D,R)):w,m.mode="edit",m.active=-1}Nt(),it(),JSON.stringify(F)!==JSON.stringify(a)&&(It(F),p=-1/0,St())}function Gt(R){if(h||!u||m.tool||L||m.mode!=="edit")return;let F=Jt(Lt(R),R);F<=0||(It(Zs(a)),p=-1/0,a.nodes=a.nodes.slice(F).concat(a.nodes.slice(0,F)),m.active=0,Nt(),it(),St())}function At(R){var F;if(!(!n.isConnected||((F=document.getElementById("cover"))==null?void 0:F.hidden)===!1||R.defaultPrevented)){if(R.key==="Escape"&&h)st();else if(R.key==="Escape"&&m.tool&&(R.target===n||x.contains(R.target)||R.target===document.body))_t(""),n.focus({preventScroll:!0});else if(R.code==="Space"&&!h&&(R.target===n||R.target===document.body))L=!0,Nt(),B();else{if(R.target!==n)return;if(!h&&!m.tool&&(R.key==="Delete"||R.key==="Backspace"))le(m.active);else if(!R.ctrlKey&&!R.metaKey&&["+","=","-","0"].includes(R.key))R.key==="0"?X():Z(R.key==="-"?1/1.4:1.4);else if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="z")R.shiftKey?yt():k();else if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="y")yt();else return}R.preventDefault(),R.stopPropagation()}}function zt(R){!L||R&&R.code!=="Space"||(L=!1,h||(Nt(),B()))}function Ot(){zt(),st()}function Et(R){h&&[h.id,h.second].includes(R.pointerId)&&st()}let O={pointerdown:rt,pointermove:wt,pointerup:ut,pointercancel:Et,lostpointercapture:Et,dblclick:Gt,wheel(R){if(!u||R.ctrlKey||R.metaKey)return;R.preventDefault();let F=R.deltaY*(R.deltaMode===1?16:R.deltaMode===2?u.h:1);Z(Math.exp(-Ke(F,-300,300)*.0025),Lt(R))},contextmenu:R=>R.preventDefault(),pointerleave:()=>{h||(Nt(),B())}};for(let[R,F]of Object.entries(O))n.addEventListener(R,F);return document.addEventListener("keydown",At),document.addEventListener("keyup",zt),window.addEventListener("blur",Ot),{getData:()=>Zs(a),getState:Mt,setMode:Ft,setData:lt,undo:k,redo:yt,fit:X,setOverlay(R,F,W=0,q=0){m.overlay=R?{img:R,widthMeters:Ke(+F||240,1,3e3),centerX:+W||0,centerZ:+q||0}:null,m.ruler&&(m.ruler={},dt()),B()},destroy(){clearTimeout(d),H.disconnect();for(let[R,F]of Object.entries(O))n.removeEventListener(R,F);document.removeEventListener("keydown",At),document.removeEventListener("keyup",zt),window.removeEventListener("blur",Ot),st(),g==null||g.classList.remove("ed-aux"),f.remove(),x.remove(),n.style.cursor=C.cursor,n.style.touchAction=C.touch,C.tab===null?n.removeAttribute("tabindex"):n.setAttribute("tabindex",C.tab)}}}var{abs:xs,min:ca,max:ns,sin:po,cos:mo,atan2:ml,sqrt:mf,hypot:Fm,PI:Bm,exp:uo}=Math,Yt=(n,t,e)=>ns(t,ca(e,n)),fo=(n,t,e)=>n+(t-n)*e,Om=(n,t)=>(n%t+t)%t,pl=n=>ml(po(n),mo(n)),Sr={sport:{name:"RS-2 竞技型",code:"RS–2",grip:11.8,power:6.9,drag:.0065},classic:{name:"GT-4 休闲型",code:"GT–4",grip:9.8,power:5,drag:.009},electric:{name:"E-48 电动型",code:"E–48",grip:10.5,power:7.5,drag:.008}},go=class{constructor(t,e,i=()=>{},s=null){this.track=t,this.cfg=e,this.emit=i,this.n=t.points.length,this.lap=1,this.last=0,this.laps=[],this.cuts=[],this.progress=0,this.seconds=0,this.invalid=!1,this.started=!1,this.gate=1,this.impact=0,this.idle=0,this.keys=0,this.drill=s,this.finished=!1,this.bumps=0,this.place((s==null?void 0:s.index)??0)}place(t){let e=this.track.points[t];Object.assign(this,{x:e.x,z:e.z,yaw:ml(e.tx,-e.tz),i:t,s:e.s,off:0,speed:0,steer:0,cmd:0,rpm:1450,gas:0,brake:0,lat:0,slip:0,yawRate:0,side:0,grass:!1,wrong:!1,reverseTimer:0,assistBrake:!1})}respawn(){this.place(this.i),this.invalid=!0,this.emit("reset")}nearest(){let t=this.track.points,e=this.n,i=1e10,s=this.i,r=0,o=0;for(let a=-6;a<=6;a++){let c=Om(this.i+a,e),l=t[c],u=t[(c+1)%e],h=u.x-l.x,d=u.z-l.z,p=this.x-l.x,m=this.z-l.z,x=h*h+d*d||1,g=Yt((h*p+d*m)/x,0,1),f=p-g*h,M=m-g*d,S=f*f+M*M;S<i&&(i=S,s=c,r=g,o=(-d*p+h*m)/mf(x))}return this.i=s,this.off=o,this.s=(s+r)*this.track.step,t[s]}tick(t,e){if(this.finished)return;let i=this.track,s=this.cfg,r=Sr[s.style],o=i.points,a=i.step,c=this.s;this.impact=ns(0,this.impact-t);let l=e.gas,u=e.brake,h=this.speed,d=xs(h),p=s.limit/3.6,m=s.assist,x=!!e.reverse;u>.6&&h<.1&&x&&l<.1?this.reverseTimer+=t:this.reverseTimer=0;let g=this.reverseTimer>.43&&h<.1;this.assistBrake=!1;let f=l>0||u>0;if(!this.started&&f&&(this.started=!0),!this.started)return;this.seconds+=t;let M=p;if(m&&!g&&h>0){for(let H=0;H*a<48;H+=2){let tt=o[(this.i+H)%this.n],it=ns(1e-4,xs(tt.k));M=ca(M,mf(6.3/it+2*5.8*ns(0,H*a-3.3)))}h>M+.08&&(l=0,u=ns(u,Yt((h-M)*1.65,0,1)),this.assistBrake=!0)}this.cmd=fo(this.cmd,e.steer,1-uo(-t*(e.steer?7.3:10.8)));let S=r.grip*(this.grass?.58:1),_=ca(.48,S*1.4/(h*h+9)),E=this.cmd;if(m&&h>=0&&!g){let H=Yt(3+h*.49,3,12),tt=o[(this.i+Math.round(H/a))%this.n],it=this.assistOffset||0,Mt=tt.x-tt.tz*it-this.x,St=tt.z+tt.tx*it-this.z,It=pl(ml(Mt,-St)-this.yaw),Nt=Yt(2*1.06*po(Yt(It,-1.45,1.45))/ns(1,Fm(Mt,St))/_,-1,1);E=Yt(Nt*(1-xs(this.cmd)*.8)+this.cmd*.83,-1,1)}this.steer=fo(this.steer,E,1-uo(-t*14));let T=Math.tan(_*this.steer)/1.06,I=T*h*h,A=S*(1-.2*u),v=Yt(T*h,-A/ns(d,.05),A/ns(d,.05));this.yawRate=fo(this.yawRate,v,1-uo(-t*17)),this.lat=fo(this.lat,h*this.yawRate,1-uo(-t*8)),this.slip=Yt((xs(I)-A*.87)/A*1.6+u*d*.019,0,1),this.side=fo(this.side,-this.yawRate*d*.036*(1+this.slip*3),1-uo(-t*7));let b=r.power*s.accel/100,L=10.4*s.braking/100,C=.49+r.drag*d*d+this.slip*1.36+(this.grass?2.45:0);if(g)h=ns(-4.5,h-u*3.6*t);else if(h<0)h=ca(0,h+(C+l*L)*t);else{let H=l*b*(1-.25*Yt(h/p,0,1));h=Yt(h+(H-C-u*L)*t,0,p)}this.gas=l,this.brake=u,this.speed=h,this.rpm=fo(this.rpm,ca(13400,1450+xs(h)*480+l*1300),1-uo(-t*11)),this.yaw=pl(this.yaw+this.yawRate*t);let B=m&&this.assistOffset?1-this.assistOffset*o[this.i].k*(1-xs(this.cmd)):1;this.x+=(po(this.yaw)*h*B+mo(this.yaw)*this.side)*t,this.z+=(-mo(this.yaw)*h*B+po(this.yaw)*this.side)*t;let z=this.nearest(),Z=i.width*.5+.41;this.grass=xs(this.off)>i.width*.5;let X=xs(this.off)>Z;if(X&&!this.onBarrier&&!this.contactCooldown&&(this.bumps++,this.contactCooldown=.72),this.onBarrier=X,this.contactCooldown=ns(0,(this.contactCooldown||0)-t),X){let H=Math.sign(this.off),tt=this.off-H*Z;this.x+=z.tz*tt,this.z-=z.tx*tt,this.off=H*Z;let it=ml(z.tx,-z.tz),Mt=pl(this.yaw-it);H*po(Mt)*h>0&&(!this.impact&&xs(h)>2&&(this.emit("bump"),this.impact=.72,this.speed*=.58),this.yaw=pl(it+(mo(Mt)<0?Bm:0)-H*Math.sign(h)*.105*(mo(Mt)<0?-1:1)),this.side=this.yawRate=0)}this.wrong=po(this.yaw)*z.tx-mo(this.yaw)*z.tz<-.28;let $=this.s-c;if($<-i.length*.5&&($+=i.length),$>i.length*.5&&($-=i.length),this.progress+=$,this.drill){this.progress>=this.drill.length&&(this.finished=!0,this.emit("finish",this.bumps,this.seconds));return}this.progress>=this.gate*i.length/3&&(this.gate<3?(this.cuts.push(this.seconds),this.emit("sector",this.gate,this.seconds-(this.cuts[this.cuts.length-2]||0)),this.gate++):(this.last=this.seconds,this.laps.push({time:this.last,valid:!this.invalid}),this.emit("lap",this.lap,this.last,this.invalid),this.gate=1,this.cuts=[],this.lap++,this.progress-=i.length,this.seconds=0,this.invalid=!1))}};function pn(n){return n?Math.floor(n/60)+":"+(Math.floor(n%60)+"").padStart(2,"0")+"."+(Math.floor(n*1e3)%1e3+"").padStart(3,"0"):"0:00.000"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kf=0,Lu=1,Vf=2;var Du=1,fc=2,as=3,Es=0,gn=1,Te=2,Ls=0,Cr=1,Uu=2,Nu=3,Fu=4,Hf=5,sr=100,Gf=101,Wf=102,Xf=103,$f=104,qf=200,Yf=201,Zf=202,Jf=203,Ol=204,zl=205,Kf=206,Qf=207,jf=208,t0=209,e0=210,n0=211,i0=212,s0=213,r0=214,pc=0,mc=1,gc=2,Ir=3,xc=4,vc=5,yc=6,_c=7,Mc=0,o0=1,a0=2,Ds=0,l0=1,c0=2,h0=3,u0=4,d0=5,f0=6,bc=7;var Bu=300,zr=301,kr=302,Sc=303,wc=304,za=306,zn=1e3,ss=1001,kl=1002,kn=1003,p0=1004;var ka=1005;var Fe=1006,Tc=1007;var ri=1008,Ou=1008,oi=1009,zu=1010,ku=1011,Bo=1012,Ec=1013,hr=1014,Ln=1015,Dn=1016,Ac=1017,Rc=1018,Oo=1020,Vu=35902,Hu=1021,Gu=1022,Gn=1023,Lo=1026,zo=1027,ko=1028,Cc=1029,Wu=1030,Ic=1031;var Pc=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Fc=36196,Bc=37492,Oc=37496,zc=37808,kc=37809,Vc=37810,Hc=37811,Gc=37812,Wc=37813,Xc=37814,$c=37815,qc=37816,Yc=37817,Zc=37818,Jc=37819,Kc=37820,Qc=37821,Xa=36492,jc=36494,th=36495,Xu=36283,eh=36284,nh=36285,ih=36286;var _a=2300,Vl=2301,Bl=2302,bu=2400,Su=2401,wu=2402;var m0=3200,g0=3201;var sh=0,x0=1,ai="",Ne="srgb",As="srgb-linear",Ma="linear",we="srgb";var Rr=7680;var Tu=519,v0=512,y0=513,_0=514,$u=515,M0=516,b0=517,S0=518,w0=519,Eu=35044,rh=35048;var qu="300 es",Bi=2e3,ba=2001;var Rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,ga=Math.PI/180,Do=180/Math.PI;function Vo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Yu(n,t){return(n%t+t)%t}function zm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function km(n,t,e){return n!==t?(e-n)/(t-n):0}function xa(n,t,e){return(1-e)*n+e*t}function Vm(n,t,e,i){return xa(n,t,1-Math.exp(-e*i))}function Hm(n,t=1){return t-Math.abs(Yu(n,t*2)-t)}function Gm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $m(n,t){return n+Math.random()*(t-n)}function qm(n){return n*(.5-Math.random())}function Ym(n){n!==void 0&&(gf=n);let t=gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zm(n){return n*ga}function Jm(n){return n*Do}function Km(n){return(n&n-1)===0&&n!==0}function Qm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Io(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bi={DEG2RAD:ga,RAD2DEG:Do,generateUUID:Vo,clamp:ce,euclideanModulo:Yu,mapLinear:zm,inverseLerp:km,lerp:xa,damp:Vm,pingpong:Hm,smoothstep:Gm,smootherstep:Wm,randInt:Xm,randFloat:$m,randFloatSpread:qm,seededRandom:Ym,degToRad:Zm,radToDeg:Jm,isPowerOfTwo:Km,ceilPowerOfTwo:Qm,floorPowerOfTwo:jm,setQuaternionFromProperEuler:tg,normalize:In,denormalize:Io},Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(h!==x||c!==d||l!==p||u!==m){let g=1-a,f=c*d+l*p+u*m+h*x,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let E=Math.sqrt(S),T=Math.atan2(E,f*M);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}let _=a*M;if(c=c*g+d*_,l=l*g+p*_,u=u*g+m*_,h=h*g+x*_,g===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*p-l*d,t[e+1]=c*m+u*d+l*h-a*p,t[e+2]=l*m+u*p+a*d-c*h,t[e+3]=u*m-a*h-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"YZX":this._x=d*u*h+l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h-d*p*m;break;case"XZY":this._x=d*u*h-l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kh.copy(this).projectOnVector(t),this.sub(Kh)}reflect(t){return this.sub(Kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kh=new Y,xf=new Vn,ae=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],m=i[8],x=s[0],g=s[3],f=s[6],M=s[1],S=s[4],_=s[7],E=s[2],T=s[5],I=s[8];return r[0]=o*x+a*M+c*E,r[3]=o*g+a*S+c*T,r[6]=o*f+a*_+c*I,r[1]=l*x+u*M+h*E,r[4]=l*g+u*S+h*T,r[7]=l*f+u*_+h*I,r[2]=d*x+p*M+m*E,r[5]=d*g+p*S+m*T,r[8]=d*f+p*_+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,m=e*h+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*l-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qh.makeScale(t,e)),this}rotate(t){return this.premultiply(Qh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new ae;function Zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){let n=Sa("canvas");return n.style.display="block",n}var vf={};function Pr(n){n in vf||(vf[n]=!0,console.warn(n))}function E0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[As]:{primaries:t,whitePoint:i,transfer:Ma,toXYZ:yf,fromXYZ:_f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:we,toXYZ:yf,fromXYZ:_f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}var xe=eg();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xo,Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xo===void 0&&(xo=Sa("canvas")),xo.width=t.width,xo.height=t.height;let s=xo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Vo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ig=0,tu=new Y,je=class n extends Rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ss,s=ss,r=Fe,o=ri,a=Gn,c=oi,l=n.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Vo(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zn:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zn:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Bu;je.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],m=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(p+1)/2,E=(f+1)/2,T=(u+d)/4,I=(h+x)/4,A=(m+g)/4;return S>_&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=I/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wa=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(t.matrixWorld),this.union(gl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ha),xl.subVectors(this.max,ha),vo.subVectors(t.a,ha),yo.subVectors(t.b,ha),_o.subVectors(t.c,ha),Ks.subVectors(yo,vo),Qs.subVectors(_o,yo),wr.subVectors(vo,_o);let e=[0,-Ks.z,Ks.y,0,-Qs.z,Qs.y,0,-wr.z,wr.y,Ks.z,0,-Ks.x,Qs.z,0,-Qs.x,wr.z,0,-wr.x,-Ks.y,Ks.x,0,-Qs.y,Qs.x,0,-wr.y,wr.x,0];return!eu(e,vo,yo,_o,xl)||(e=[1,0,0,0,1,0,0,0,1],!eu(e,vo,yo,_o,xl))?!1:(vl.crossVectors(Ks,Qs),e=[vl.x,vl.y,vl.z],eu(e,vo,yo,_o,xl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ui=new Y,gl=new vi,vo=new Y,yo=new Y,_o=new Y,Ks=new Y,Qs=new Y,wr=new Y,ha=new Y,xl=new Y,vl=new Y,Tr=new Y;function eu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Tr.fromArray(n,r);let a=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),c=t.dot(Tr),l=e.dot(Tr),u=i.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var sg=new vi,ua=new Y,nu=new Y,rs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(nu)),this.expandByPoint(ua.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ys=new Y,iu=new Y,yl=new Y,js=new Y,su=new Y,_l=new Y,ru=new Y,Xl=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){iu.copy(t).add(e).multiplyScalar(.5),yl.copy(e).sub(t).normalize(),js.copy(this.origin).sub(iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yl),a=js.dot(this.direction),c=-js.dot(yl),l=js.lengthSq(),u=Math.abs(1-o*o),h,d,p,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(iu).addScaledVector(yl,d),p}intersectSphere(t,e){ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,s,r){su.subVectors(e,t),_l.subVectors(i,t),ru.crossVectors(su,_l);let o=this.direction.dot(ru),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;js.subVectors(this.origin,t);let c=a*this.direction.dot(_l.crossVectors(js,_l));if(c<0)return null;let l=a*this.direction.dot(su.cross(js));if(l<0||c+l>o)return null;let u=-a*js.dot(ru);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class n{constructor(t,e,i,s,r,o,a,c,l,u,h,d,p,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,d,p,m,x,g)}set(t,e,i,s,r,o,a,c,l,u,h,d,p,m,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),r=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,m=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,p=c*h,m=l*u,x=l*h;e[0]=d+x*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,p=c*h,m=l*u,x=l*h;e[0]=d-x*a,e[4]=-o*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,p=o*h,m=a*u,x=a*h;e[0]=c*u,e[4]=m*l-p,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=x-d*h,e[8]=m*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*c,p=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+x,e[5]=o*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,og)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),tr.crossVectors(i,ei),tr.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),tr.crossVectors(i,ei)),tr.normalize(),Ml.crossVectors(ei,tr),s[0]=tr.x,s[4]=Ml.x,s[8]=ei.x,s[1]=tr.y,s[5]=Ml.y,s[9]=ei.y,s[2]=tr.z,s[6]=Ml.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],M=i[3],S=i[7],_=i[11],E=i[15],T=s[0],I=s[4],A=s[8],v=s[12],b=s[1],L=s[5],C=s[9],B=s[13],z=s[2],Z=s[6],X=s[10],$=s[14],H=s[3],tt=s[7],it=s[11],Mt=s[15];return r[0]=o*T+a*b+c*z+l*H,r[4]=o*I+a*L+c*Z+l*tt,r[8]=o*A+a*C+c*X+l*it,r[12]=o*v+a*B+c*$+l*Mt,r[1]=u*T+h*b+d*z+p*H,r[5]=u*I+h*L+d*Z+p*tt,r[9]=u*A+h*C+d*X+p*it,r[13]=u*v+h*B+d*$+p*Mt,r[2]=m*T+x*b+g*z+f*H,r[6]=m*I+x*L+g*Z+f*tt,r[10]=m*A+x*C+g*X+f*it,r[14]=m*v+x*B+g*$+f*Mt,r[3]=M*T+S*b+_*z+E*H,r[7]=M*I+S*L+_*Z+E*tt,r[11]=M*A+S*C+_*X+E*it,r[15]=M*v+S*B+_*$+E*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],p=t[14],m=t[3],x=t[7],g=t[11],f=t[15];return m*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*p-i*c*p)+x*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+g*(+e*l*h-e*a*p-r*o*h+i*o*p+r*a*u-i*l*u)+f*(-s*a*u-e*c*h+e*a*d+s*o*h-i*o*d+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],p=t[11],m=t[12],x=t[13],g=t[14],f=t[15],M=h*g*l-x*d*l+x*c*p-a*g*p-h*c*f+a*d*f,S=m*d*l-u*g*l-m*c*p+o*g*p+u*c*f-o*d*f,_=u*x*l-m*h*l+m*a*p-o*x*p-u*a*f+o*h*f,E=m*h*c-u*x*c-m*a*d+o*x*d+u*a*g-o*h*g,T=e*M+i*S+s*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=M*I,t[1]=(x*d*r-h*g*r-x*s*p+i*g*p+h*s*f-i*d*f)*I,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*f+i*c*f)*I,t[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*p-i*c*p)*I,t[4]=S*I,t[5]=(u*g*r-m*d*r+m*s*p-e*g*p-u*s*f+e*d*f)*I,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*f-e*c*f)*I,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*p+e*c*p)*I,t[8]=_*I,t[9]=(m*h*r-u*x*r-m*i*p+e*x*p+u*i*f-e*h*f)*I,t[10]=(o*x*r-m*a*r+m*i*l-e*x*l-o*i*f+e*a*f)*I,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*p-e*a*p)*I,t[12]=E*I,t[13]=(u*x*s-m*h*s+m*i*d-e*x*d-u*i*g+e*h*g)*I,t[14]=(m*a*s-o*x*s-m*i*c+e*x*c+o*i*g-e*a*g)*I,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,m=r*h,x=o*u,g=o*h,f=a*h,M=c*l,S=c*u,_=c*h,E=i.x,T=i.y,I=i.z;return s[0]=(1-(x+f))*E,s[1]=(p+_)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(d+f))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+S)*I,s[9]=(g-M)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Mo.set(s[0],s[1],s[2]).length(),o=Mo.set(s[4],s[5],s[6]).length(),a=Mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ni.copy(this);let l=1/r,u=1/o,h=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,e.setFromRotationMatrix(Ni),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Bi,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Bi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ba)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bi,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Bi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ba)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mo=new Y,Ni=new be,rg=new Y(0,0,0),og=new Y(1,1,1),tr=new Y,Ml=new Y,ei=new Y,Mf=new be,bf=new Vn,Hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ag=0,Sf=new Y,bo=new Vn,_s=new be,bl=new Y,da=new Y,lg=new Y,cg=new Vn,wf=new Y(1,0,0),Tf=new Y(0,1,0),Ef=new Y(0,0,1),Af={type:"added"},hg={type:"removed"},So={type:"childadded",child:null},ou={type:"childremoved",child:null},Ve=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new Hn,i=new Vn,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ae}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(wf,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(Ef,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wf,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(Ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bl.copy(t):bl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(da,bl,this.up):_s.lookAt(bl,da,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(_s),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Af),So.child=t,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Af),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new Y(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new Y,Ms=new Y,au=new Y,bs=new Y,wo=new Y,To=new Y,Rf=new Y,lu=new Y,cu=new Y,hu=new Y,uu=new ke,du=new ke,fu=new ke,ir=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),Ms.subVectors(i,e),au.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(Ms),c=Fi.dot(au),l=Ms.dot(Ms),u=Ms.dot(au),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bs.x),c.addScaledVector(o,bs.y),c.addScaledVector(a,bs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return uu.setScalar(0),du.setScalar(0),fu.setScalar(0),uu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,i),fu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),Ms.subVectors(t,e),Fi.cross(Ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Fi.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,i),To.subVectors(r,i),lu.subVectors(t,i);let c=wo.dot(lu),l=To.dot(lu);if(c<=0&&l<=0)return e.copy(i);cu.subVectors(t,s);let u=wo.dot(cu),h=To.dot(cu);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(wo,o);hu.subVectors(t,r);let p=wo.dot(hu),m=To.dot(hu);if(m>=0&&p<=m)return e.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(To,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Rf.subVectors(r,s),a=(h-u)/(h-u+(p-m)),e.copy(s).addScaledVector(Rf,a);let f=1/(g+x+d);return o=x*f,a=d*f,e.copy(i).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function pu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Yu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pu(o,r,t+1/3),this.g=pu(o,r,t),this.b=pu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=A0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return xe.workingToColorSpace(bn.copy(this),t),Math.round(ce(bn.r*255,0,255))*65536+Math.round(ce(bn.g*255,0,255))*256+Math.round(ce(bn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ne){xe.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(Sl);let i=xa(er.h,Sl.h,e),s=xa(er.s,Sl.s,e),r=xa(er.l,Sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Zt;Zt.NAMES=A0;var ug=0,Cs=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Vo(),this.name="",this.type="Material",this.blending=Cr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=zl,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(i.blending=this.blending),this.side!==Es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ol&&(i.blendSrc=this.blendSrc),this.blendDst!==zl&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ws=dg();function dg(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function fg(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ce(n,-65504,65504),ws.floatView[0]=n;let t=ws.uint32View[0],e=t>>23&511;return ws.baseTable[e]+((t&8388607)>>ws.shiftTable[e])}function pg(n){let t=n>>10;return ws.uint32View[0]=ws.mantissaTable[ws.offsetTable[t]+(n&1023)]+ws.exponentTable[t],ws.floatView[0]}var rr=class{static toHalfFloat(t){return fg(t)}static fromHalfFloat(t){return pg(t)}},Ye=new Y,wl=new Wt,mg=0,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Eu,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wl.fromBufferAttribute(this,e),wl.applyMatrix3(t),this.setXY(e,wl.x,wl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Io(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Io(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Io(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Io(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Io(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eu&&(t.usage=this.usage),t}};var Ea=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},gg=0,gi=new be,mu=new Ve,Eo=new Y,ni=new vi,fa=new vi,an=new Y,Ce=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?Aa:Ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(ni.min,fa.min),ni.expandByPoint(an),an.addVectors(ni.max,fa.max),ni.expandByPoint(an)):(ni.expandByPoint(fa.min),ni.expandByPoint(fa.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)an.fromBufferAttribute(a,l),c&&(Eo.fromBufferAttribute(t,l),an.add(Eo)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new Y,c[A]=new Y;let l=new Y,u=new Y,h=new Y,d=new Wt,p=new Wt,m=new Wt,x=new Y,g=new Y;function f(A,v,b){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,b),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),p.sub(d),m.sub(d);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(L),a[A].add(x),a[v].add(x),a[b].add(x),c[A].add(g),c[v].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,v=M.length;A<v;++A){let b=M[A],L=b.start,C=b.count;for(let B=L,z=L+C;B<z;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new Y,_=new Y,E=new Y,T=new Y;function I(A){E.fromBufferAttribute(s,A),T.copy(E);let v=a[A];S.copy(v),S.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(T,v);let L=_.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,L)}for(let A=0,v=M.length;A<v;++A){let b=M[A],L=b.start,C=b.count;for(let B=L,z=L+C;B<z;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,h=new Y;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let f=0;f<u;f++)d[m++]=l[p++]}return new qe(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=t(d,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new be,Er=new Xl,Tl=new rs,If=new Y,El=new Y,Al=new Y,Rl=new Y,gu=new Y,Cl=new Y,Pf=new Y,Il=new Y,pe=class extends Ve{constructor(t=new Ce,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Cl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gu.fromBufferAttribute(h,t),o?Cl.addScaledVector(gu,u):Cl.addScaledVector(gu.sub(e),u))}e.add(Cl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(r),Er.copy(t.ray).recast(t.near),!(Tl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Tl,If)===null||Er.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),Er.copy(t.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,E=S;_<E;_+=3){let T=a.getX(_),I=a.getX(_+1),A=a.getX(_+2);s=Pl(this,f,t,i,l,u,h,T,I,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let M=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);s=Pl(this,o,t,i,l,u,h,M,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,E=S;_<E;_+=3){let T=_,I=_+1,A=_+2;s=Pl(this,f,t,i,l,u,h,T,I,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let M=g,S=g+1,_=g+2;s=Pl(this,o,t,i,l,u,h,M,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xg(n,t,e,i,s,r,o,a){let c;if(t.side===gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Es,a),c===null)return null;Il.copy(a),Il.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Il);return l<e.near||l>e.far?null:{distance:l,point:Il.clone(),object:n}}function Pl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,El),n.getVertexPosition(c,Al),n.getVertexPosition(l,Rl);let u=xg(n,t,e,i,El,Al,Rl,Pf);if(u){let h=new Y;ir.getBarycoord(Pf,El,Al,Rl,h),s&&(u.uv=ir.getInterpolatedAttribute(s,a,c,l,h,new Wt)),r&&(u.uv1=ir.getInterpolatedAttribute(r,a,c,l,h,new Wt)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,c,l,h,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new Y,materialIndex:0};ir.getNormal(El,Al,Rl,d.normal),u.face=d,u.barycoord=h}return u}var mn=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function m(x,g,f,M,S,_,E,T,I,A,v){let b=_/I,L=E/A,C=_/2,B=E/2,z=T/2,Z=I+1,X=A+1,$=0,H=0,tt=new Y;for(let it=0;it<X;it++){let Mt=it*L-B;for(let St=0;St<Z;St++){let It=St*b-C;tt[x]=It*M,tt[g]=Mt*S,tt[f]=z,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[f]=T>0?1:-1,u.push(tt.x,tt.y,tt.z),h.push(St/I),h.push(1-it/A),$+=1}}for(let it=0;it<A;it++)for(let Mt=0;Mt<I;Mt++){let St=d+Mt+Z*it,It=d+Mt+Z*(it+1),Nt=d+(Mt+1)+Z*(it+1),at=d+(Mt+1)+Z*it;c.push(St,It,at),c.push(It,Nt,at),H+=6}a.addGroup(p,H,v),p+=H,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function vg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var R0={clone:Vr,merge:Tn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ra=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new Y,Lf=new Wt,Df=new Wt,Sn=class extends Ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Df),e.subVectors(Df,Lf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ao=-90,Ro=1,$l=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Ao,Ro,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Ao,Ro,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Ao,Ro,t,e);o.layers=this.layers,this.add(o);let a=new Sn(Ao,Ro,t,e);a.layers=this.layers,this.add(a);let c=new Sn(Ao,Ro,t,e);c.layers=this.layers,this.add(c);let l=new Sn(Ao,Ro,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ca=class extends je{constructor(t=[],e=zr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ql=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Ls});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=Fe),new $l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Qe=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ll=new Y,Uf=new Y,Pa=class extends Ve{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,s=e.length;i<s;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let r=e[i].distance;if(e[i].object.visible&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Ll.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ll);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ll.setFromMatrixPosition(t.matrixWorld),Uf.setFromMatrixPosition(this.matrixWorld);let i=Ll.distanceTo(Uf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),i>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let i=this.levels;for(let s=0,r=i.length;s<r;s++){let o=i[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Oi=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=kn,u=kn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Co=new be,Nf=new be,Dl=[],Ff=new vi,bg=new be,pa=new pe,ma=new rs,Is=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),Ff.copy(t.boundingBox).applyMatrix4(Co),this.boundingBox.union(Ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),ma.copy(t.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),Nf.multiplyMatrices(i,Co),pa.matrixWorld=Nf,pa.raycast(t,Dl);for(let o=0,a=Dl.length;o<a;o++){let c=Dl[o];c.instanceId=r,c.object=this,e.push(c)}Dl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,ko,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xu=new Y,Sg=new Y,wg=new ae,is=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xu.subVectors(i,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wg.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new rs,Tg=new Wt(.5,.5),Ul=new Y,ar=class{constructor(t=new is,e=new is,i=new is,s=new is,r=new is,o=new is){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],M=r[12],S=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,p-u,f-m,E-M).normalize(),s[1].setComponents(l+o,p+u,f+m,E+M).normalize(),s[2].setComponents(l+a,p+h,f+x,E+S).normalize(),s[3].setComponents(l-a,p-h,f-x,E-S).normalize(),i)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,p-d,f-g,E-_).normalize();else if(s[4].setComponents(l-c,p-d,f-g,E-_).normalize(),e===Bi)s[5].setComponents(l+c,p+d,f+g,E+_).normalize();else if(e===ba)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=Tg.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ul.x=s.normal.x>0?t.max.x:t.min.x,Ul.y=s.normal.y>0?t.max.y:t.min.y,Ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yi=class extends je{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends je{constructor(t,e,i=hr,s,r,o,a=kn,c=kn,l,u=Lo,h=1){if(u!==Lo&&u!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var os=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],m=0,x=[],g=i/2,f=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function M(){let _=new Y,E=new Y,T=0,I=(e-t)/i;for(let A=0;A<=r;A++){let v=[],b=A/r,L=b*(e-t)+t;for(let C=0;C<=s;C++){let B=C/s,z=B*c+a,Z=Math.sin(z),X=Math.cos(z);E.x=L*Z,E.y=-b*i+g,E.z=L*X,h.push(E.x,E.y,E.z),_.set(Z,I,X).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-b),v.push(m++)}x.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=x[v][A],L=x[v+1][A],C=x[v+1][A+1],B=x[v][A+1];(t>0||v!==0)&&(u.push(b,L,B),T+=3),(e>0||v!==r-1)&&(u.push(L,C,B),T+=3)}l.addGroup(f,T,0),f+=T}function S(_){let E=m,T=new Wt,I=new Y,A=0,v=_===!0?t:e,b=_===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),m++;let L=m;for(let C=0;C<=s;C++){let z=C/s*c+a,Z=Math.cos(z),X=Math.sin(z);I.x=v*X,I.y=g*b,I.z=v*Z,h.push(I.x,I.y,I.z),d.push(0,b,0),T.x=Z*.5+.5,T.y=X*.5*b+.5,p.push(T.x,T.y),m++}for(let C=0;C<s;C++){let B=E+C,z=L+C;_===!0?u.push(z,z+1,B):u.push(z+1,z,B),A+=3}l.addGroup(f,A,_===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Wt:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Y,s=[],r=[],o=[],a=new Y,c=new be;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new Y)}r[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},La=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends La{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Nl=new Y,vu=new Ku,yu=new Ku,_u=new Ku,Mi=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Y){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),l=Nl);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),vu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,g),yu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,g),_u.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),yu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),_u.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(vu.calc(c),yu.calc(c),_u.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Eg(n,t){let e=1-n;return e*e*t}function Ag(n,t){return 2*(1-n)*n*t}function Rg(n,t){return n*n*t}function va(n,t,e,i){return Eg(n,t)+Ag(n,e)+Rg(n,i)}function Cg(n,t){let e=1-n;return e*e*e*t}function Ig(n,t){let e=1-n;return 3*e*e*n*t}function Pg(n,t){return 3*(1-n)*n*n*t}function Lg(n,t){return n*n*n*t}function ya(n,t,e,i,s){return Cg(n,t)+Ig(n,e)+Pg(n,i)+Lg(n,s)}var Zl=class extends _i{constructor(t=new Wt,e=new Wt,i=new Wt,s=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends _i{constructor(t=new Y,e=new Y,i=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y),ya(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends _i{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends _i{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends _i{constructor(t=new Wt,e=new Wt,i=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(va(t,s.x,r.x,o.x),va(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends _i{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(va(t,s.x,r.x,o.x),va(t,s.y,r.y,o.y),va(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Bf(a,c.x,l.x,u.x,h.x),Bf(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Wt().fromArray(s))}return this}},Dg=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Mi,CubicBezierCurve:Zl,CubicBezierCurve3:Jl,EllipseCurve:La,LineCurve:Kl,LineCurve3:Ql,QuadraticBezierCurve:jl,QuadraticBezierCurve3:Da,SplineCurve:tc});var Ua=class n extends Ce{constructor(t=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,h=new Y,d=new Wt,p=new Y,m=new Y,x=new Y,g=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let M=0;M<=e;M++){let S=i+M*u*s,_=Math.sin(S),E=Math.cos(S);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*_,h.y=t[T].y,h.z=t[T].x*E,o.push(h.x,h.y,h.z),d.x=M/e,d.y=T/(t.length-1),a.push(d.x,d.y);let I=c[3*T+0]*_,A=c[3*T+1],v=c[3*T+0]*E;l.push(I,A,v)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let _=S+M*t.length,E=_,T=_+t.length,I=_+t.length+1,A=_+1;r.push(E,T,A),r.push(I,A,T)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var wn=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,p=[],m=[],x=[],g=[];for(let f=0;f<u;f++){let M=f*d-o;for(let S=0;S<l;S++){let _=S*h-r;m.push(_,-M,0),x.push(0,0,1),g.push(S/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){let S=M+l*f,_=M+l*(f+1),E=M+1+l*(f+1),T=M+1+l*f;p.push(S,_,T),p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class n extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Y,d=new Y,p=[],m=[],x=[],g=[];for(let f=0;f<=i;f++){let M=[],S=f/i,_=0;f===0&&o===0?_=.5/e:f===i&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let T=E/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-S),M.push(l++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){let S=u[f][M+1],_=u[f][M],E=u[f+1][M],T=u[f+1][M+1];(f!==0||o>0)&&p.push(S,_,T),(f!==i-1||c<Math.PI)&&p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ki=class n extends Ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new Y,h=new Y,d=new Y;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let x=m/s*r,g=p/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let x=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,M=(s+1)*p+m;o.push(x,g,M),o.push(g,f,M)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ur=class n extends Ce{constructor(t=new Da(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,c=new Y,l=new Wt,u=new Y,h=[],d=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),M(),f()}function g(S){u=t.getPointAt(S/e,u);let _=o.normals[S],E=o.binormals[S];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,A=Math.sin(I),v=-Math.cos(I);c.x=v*_.x+A*E.x,c.y=v*_.y+A*E.y,c.z=v*_.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let E=(s+1)*(S-1)+(_-1),T=(s+1)*S+(_-1),I=(s+1)*S+_,A=(s+1)*(S-1)+_;m.push(E,T,A),m.push(T,I,A)}}function M(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)l.x=S/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Dg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var tn=class extends Cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ps=class extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Nr=class extends Cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ec=class extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ug(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends Fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Su:r=t,a=2*e-i;break;case wu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Su:o=t,c=2*i-e;break;case wu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,f=-d*g+2*d*x-d*m,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-p)*g+(1.5+p)*x+.5*m,_=p*g-p*x;for(let E=0;E!==a;++E)r[E]=f*o[u+E]+M*o[l+E]+S*o[c+E]+_*o[h+E];return r}},sc=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},rc=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fl(e,this.TimeBufferType),this.values=Fl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fl(t.times,Array),values:Fl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case Vl:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ug(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,d=h-i,p=h+i;for(let m=0;m!==i;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Vl;var lr=class extends si{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=_a;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="color";var ac=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};ac.prototype.ValueTypeName="number";var lc=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Na=class extends si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends si{constructor(t,e,i){super(t,e,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=_a;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="vector";var Au={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},hc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},C0=new hc,Fo=class{constructor(t){this.manager=t!==void 0?t:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss={},Ru=class extends Error{constructor(t,e){super(t),this.response=e}},uc=class extends Fo{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Au.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ss[t]!==void 0){Ss[t].push({onLoad:e,onProgress:i,onError:s});return}Ss[t]=[],Ss[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ss[t],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,x=0,g=new ReadableStream({start(f){M();function M(){h.read().then(({done:S,value:_})=>{if(S)f.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let T=0,I=u.length;T<I;T++){let A=u[T];A.onProgress&&A.onProgress(E)}f.enqueue(_),M()}},S=>{f.error(S)})}}});return new Response(g)}else throw new Ru(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(m=>p.decode(m))}}}).then(l=>{Au.add(`file:${t}`,l);let u=Ss[t];delete Ss[t];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Ss[t];if(u===void 0)throw this.manager.itemError(t),l;delete Ss[t];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fa=class extends Fo{constructor(t){super(t)}load(t,e,i,s){let r=this,o=new Oi,a=new uc(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ss,o.wrapT=l.wrapT!==void 0?l.wrapT:ss,o.magFilter=l.magFilter!==void 0?l.magFilter:Fe,o.minFilter=l.minFilter!==void 0?l.minFilter:Fe,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=ri),l.mipmapCount===1&&(o.minFilter=Fe),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},i,s),o}};var Ba=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oa=class extends Ba{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Mu=new be,Of=new Y,zf=new Y,Cu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zf),e.updateMatrixWorld(),Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Br=class extends Ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends Cu{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dc=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qu="\\[\\]\\.:\\/",Ng=new RegExp("["+Qu+"]","g"),ju="[^"+Qu+"]",Fg="[^"+Qu.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",ju),Og=/(WCOD+)?/.source.replace("WCOD",Fg),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Vg=new RegExp("^"+Bg+Og+zg+kg+"$"),Hg=["material","materials","bones","map"],Pu=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Pu;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W2=new Float32Array(1);function td(n,t,e,i){let s=Gg(i);switch(e){case Hu:return n*t;case ko:return n*t/s.components*s.byteLength;case Cc:return n*t/s.components*s.byteLength;case Wu:return n*t*2/s.components*s.byteLength;case Ic:return n*t*2/s.components*s.byteLength;case Gu:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Pc:return n*t*4/s.components*s.byteLength;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Nc:return Math.max(n,16)*Math.max(t,8)/4;case Lc:case Uc:return Math.max(n,8)*Math.max(t,8)/2;case Fc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xa:case jc:case th:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xu:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(n){switch(n){case oi:case zu:return{byteLength:1,components:1};case Bo:case ku:case Dn:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case hr:case Ec:case Ln:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Jg(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,s1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,h1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,u1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,b1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,G1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Z1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,J1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ox=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ev=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Rv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Kg,alphahash_pars_fragment:Qg,alphamap_fragment:jg,alphamap_pars_fragment:t1,alphatest_fragment:e1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:s1,batching_pars_vertex:r1,batching_vertex:o1,begin_vertex:a1,beginnormal_vertex:l1,bsdfs:c1,iridescence_fragment:h1,bumpmap_pars_fragment:u1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:x1,color_pars_vertex:v1,color_vertex:y1,common:_1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:b1,displacementmap_pars_vertex:S1,displacementmap_vertex:w1,emissivemap_fragment:T1,emissivemap_pars_fragment:E1,colorspace_fragment:A1,colorspace_pars_fragment:R1,envmap_fragment:C1,envmap_common_pars_fragment:I1,envmap_pars_fragment:P1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:G1,envmap_vertex:D1,fog_vertex:U1,fog_pars_vertex:N1,fog_fragment:F1,fog_pars_fragment:B1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:z1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:V1,lights_pars_begin:H1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:$1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:K1,lights_fragment_end:Q1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:vx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Tx,premultiplied_alpha_fragment:Ex,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:Bx,skinning_vertex:Ox,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Vx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:$x,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:Kx,backgroundCube_vert:Qx,backgroundCube_frag:jx,cube_vert:tv,cube_frag:ev,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:sv,distanceRGBA_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:lv,linedashed_frag:cv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:dv,meshlambert_frag:fv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:vv,meshphong_frag:yv,meshphysical_vert:_v,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Tv,shadow_vert:Ev,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},kt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ls={basic:{uniforms:Tn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Tn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Tn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Tn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Tn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Tn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Tn([kt.points,kt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Tn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Tn([kt.common,kt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Tn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Tn([kt.sprite,kt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Tn([kt.common,kt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Tn([kt.lights,kt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ls.physical={uniforms:Tn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var oh={r:0,b:0,g:0},Hr=new Hn,Iv=new be;function Pv(n,t,e,i,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function m(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,E=m(S);E===null?f(a,c):E&&E.isColor&&(f(E,1),_=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,_){let E=m(_);E&&(E.isCubeTexture||E.mapping===za)?(u===void 0&&(u=new pe(new mn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Vr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hr.copy(_.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Hr)),u.material.toneMapped=xe.getTransfer(E.colorSpace)!==we,(h!==E||d!==E.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,p=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pe(new wn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Vr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(E.colorSpace)!==we,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,p=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,_){S.getRGB(oh,Ju(n)),i.buffers.color.setClear(oh.r,oh.g,oh.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(a,c)},render:x,addToRenderList:g,dispose:M}}function Lv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,L,C,B,z){let Z=!1,X=h(B,C,L);r!==X&&(r=X,l(r.object)),Z=p(b,B,C,z),Z&&m(b,B,C,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(b,L,C,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,L,C){let B=C.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let Z=z[L.id];Z===void 0&&(Z={},z[L.id]=Z);let X=Z[B];return X===void 0&&(X=d(c()),Z[B]=X),X}function d(b){let L=[],C=[],B=[];for(let z=0;z<e;z++)L[z]=0,C[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:B,object:b,attributes:{},index:null}}function p(b,L,C,B){let z=r.attributes,Z=L.attributes,X=0,$=C.getAttributes();for(let H in $)if($[H].location>=0){let it=z[H],Mt=Z[H];if(Mt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function m(b,L,C,B){let z={},Z=L.attributes,X=0,$=C.getAttributes();for(let H in $)if($[H].location>=0){let it=Z[H];it===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(it=b.instanceColor));let Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),z[H]=Mt,X++}r.attributes=z,r.attributesNum=X,r.index=B}function x(){let b=r.newAttributes;for(let L=0,C=b.length;L<C;L++)b[L]=0}function g(b){f(b,0)}function f(b,L){let C=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;C[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),z[b]!==L&&(n.vertexAttribDivisor(b,L),z[b]=L)}function M(){let b=r.newAttributes,L=r.enabledAttributes;for(let C=0,B=L.length;C<B;C++)L[C]!==b[C]&&(n.disableVertexAttribArray(C),L[C]=0)}function S(b,L,C,B,z,Z,X){X===!0?n.vertexAttribIPointer(b,L,C,z,Z):n.vertexAttribPointer(b,L,C,B,z,Z)}function _(b,L,C,B){x();let z=B.attributes,Z=C.getAttributes(),X=L.defaultAttributeValues;for(let $ in Z){let H=Z[$];if(H.location>=0){let tt=z[$];if(tt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){let it=tt.normalized,Mt=tt.itemSize,St=t.get(tt);if(St===void 0)continue;let It=St.buffer,Nt=St.type,at=St.bytesPerElement,st=Nt===n.INT||Nt===n.UNSIGNED_INT||tt.gpuType===Ec;if(tt.isInterleavedBufferAttribute){let dt=tt.data,_t=dt.stride,ft=tt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<H.locationSize;Ft++)f(H.location+Ft,dt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)g(H.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Ft=0;Ft<H.locationSize;Ft++)S(H.location+Ft,Mt/H.locationSize,Nt,it,_t*at,(ft+Mt/H.locationSize*Ft)*at,st)}else{if(tt.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)f(H.location+dt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<H.locationSize;dt++)g(H.location+dt);n.bindBuffer(n.ARRAY_BUFFER,It);for(let dt=0;dt<H.locationSize;dt++)S(H.location+dt,Mt/H.locationSize,Nt,it,Mt*at,Mt/H.locationSize*dt*at,st)}}else if(X!==void 0){let it=X[$];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(H.location,it);break;case 3:n.vertexAttrib3fv(H.location,it);break;case 4:n.vertexAttrib4fv(H.location,it);break;default:n.vertexAttrib1fv(H.location,it)}}}}M()}function E(){A();for(let b in i){let L=i[b];for(let C in L){let B=L[C];for(let z in B)u(B[z].object),delete B[z];delete L[C]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let C in L){let B=L[C];for(let z in B)u(B[z].object),delete B[z];delete L[C]}delete i[b.id]}function I(b){for(let L in i){let C=i[L];if(C[b.id]===void 0)continue;let B=C[b.id];for(let z in B)u(B[z].object),delete B[z];delete C[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Dv(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=u[m];e.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Uv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Gn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let A=I===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==oi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ln&&!A)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function Nv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new is,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let M=r?0:i,S=M*4,_=f.clippingState||null;c.value=_,_=u(m,d,S,p);for(let E=0;E!==S;++E)_[E]=e[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let f=p+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,_=p;S!==x;++S,_+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fv(n){let t=new WeakMap;function e(o,a){return a===Sc?o.mapping=zr:a===wc&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sc||a===wc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ql(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Go=4,I0=[.125,.215,.35,.446,.526,.582],Xr=20,ed=new Br,P0=new Zt,nd=null,id=0,sd=0,rd=!1,Wr=(1+Math.sqrt(5))/2,Ho=1/Wr,L0=[new Y(-Wr,Ho,0),new Y(Wr,Ho,0),new Y(-Ho,0,Wr),new Y(Ho,0,Wr),new Y(0,Wr,-Ho),new Y(0,Wr,Ho),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Bv=new Y,ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Bv}=r;nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nd,id,sd),this._renderer.xr.enabled=rd,t.scissorTest=!1,ah(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Dn,format:Gn,colorSpace:As,depthBuffer:!1},s=D0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=D0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=zv(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,ed)}_sceneToCubeUV(t,e,i,s,r){let c=new Sn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(P0),h.toneMapping=Ds,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new ii({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new pe(new mn,x),f=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,f=!0):(x.color.copy(P0),f=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let E=this._cubeSize;ah(s,_*E,S>2?E:0,E,E),h.setRenderTarget(s),f&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zr||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ah(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ed)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=L0[(s-r-1)%L0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pe(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Xr;g>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xr}`);let f=[],M=0;for(let I=0;I<Xr;++I){let A=I/x,v=Math.exp(-A*A/2);f.push(v),I===0?M+=v:I<g&&(M+=2*v)}for(let I=0;I<f.length;I++)f[I]=f[I]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-i;let _=this._sizeLods[s],E=3*_*(s>S-Go?s-S+Go:0),T=4*(this._cubeSize-_);ah(e,E,T,3*_,2*_),c.setRenderTarget(e),c.render(h,ed)}};function Ov(n){let t=[],e=[],i=[],s=n,r=n-Go+1+I0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Go?c=I0[o-n+Go-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,x=3,g=2,f=1,M=new Float32Array(x*m*p),S=new Float32Array(g*m*p),_=new Float32Array(f*m*p);for(let T=0;T<p;T++){let I=T%3*2/3-1,A=T>2?0:-1,v=[I,A,0,I+2/3,A,0,I+2/3,A+1,0,I,A,0,I+2/3,A+1,0,I,A+1,0];M.set(v,x*m*T),S.set(d,g*m*T);let b=[T,T,T,T,T,T];_.set(b,f*m*T)}let E=new Ce;E.setAttribute("position",new qe(M,x)),E.setAttribute("uv",new qe(S,g)),E.setAttribute("faceIndex",new qe(_,f)),t.push(E),s>Go&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function D0(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ah(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function zv(n,t,e){let i=new Float32Array(Xr),s=new Y(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function U0(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function N0(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function md(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sc||c===wc,u=c===zr||c===kr;if(l||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ur(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new ur(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,t,e,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,m=h.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let S=0,_=M.length;S<_;S+=3){let E=M[S+0],T=M[S+1],I=M[S+2];d.push(E,T,T,I,I,E)}}else if(m!==void 0){let M=m.array;x=m.version;for(let S=0,_=M.length/3-1;S<_;S+=3){let E=S+0,T=S+1,I=S+2;d.push(E,T,T,I,I,E)}}else return;let g=new(Zu(d)?Aa:Ea)(d,1);g.version=x;let f=r.get(h);f&&t.remove(f),r.set(h,g)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Gv(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function l(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*o,m),e.update(p,i,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function h(d,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,m);let f=0;for(let M=0;M<m;M++)f+=p[M]*x[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,t,e){let i=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let v=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*E*4*h),I=new wa(T,_,E,h);I.type=Ln,I.needsUpdate=!0;let A=S*4;for(let b=0;b<h;b++){let L=g[b],C=f[b],B=M[b],z=_*E*4*b;for(let Z=0;Z<L.count;Z++){let X=Z*A;p===!0&&(s.fromBufferAttribute(L,Z),T[z+X+0]=s.x,T[z+X+1]=s.y,T[z+X+2]=s.z,T[z+X+3]=0),m===!0&&(s.fromBufferAttribute(C,Z),T[z+X+4]=s.x,T[z+X+5]=s.y,T[z+X+6]=s.z,T[z+X+7]=0),x===!0&&(s.fromBufferAttribute(B,Z),T[z+X+8]=s.x,T[z+X+9]=s.y,T[z+X+10]=s.z,T[z+X+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new Wt(_,E)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $v(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var tp=new je,F0=new Dr(1,1),ep=new wa,np=new Wl,ip=new Ca,B0=[],O0=[],z0=new Float32Array(16),k0=new Float32Array(9),V0=new Float32Array(4);function Xo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uh(n,t){let e=O0[t];e===void 0&&(e=new Int32Array(t),O0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;V0.set(i),n.uniformMatrix2fv(this.addr,!1,V0),nn(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;k0.set(i),n.uniformMatrix3fv(this.addr,!1,k0),nn(e,i)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;z0.set(i),n.uniformMatrix4fv(this.addr,!1,z0),nn(e,i)}}function ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(F0.compareFunction=$u,r=F0):r=tp,e.setTexture2D(t||r,s)}function cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||np,s)}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ip,s)}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ep,s)}function dy(n){switch(n){case 5126:return qv;case 35664:return Yv;case 35665:return Zv;case 35666:return Jv;case 35674:return Kv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(n,t){n.uniform1fv(this.addr,t)}function py(n,t){let e=Xo(t,this.size,2);n.uniform2fv(this.addr,e)}function my(n,t){let e=Xo(t,this.size,3);n.uniform3fv(this.addr,e)}function gy(n,t){let e=Xo(t,this.size,4);n.uniform4fv(this.addr,e)}function xy(n,t){let e=Xo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vy(n,t){let e=Xo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yy(n,t){let e=Xo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _y(n,t){n.uniform1iv(this.addr,t)}function My(n,t){n.uniform2iv(this.addr,t)}function by(n,t){n.uniform3iv(this.addr,t)}function Sy(n,t){n.uniform4iv(this.addr,t)}function wy(n,t){n.uniform1uiv(this.addr,t)}function Ty(n,t){n.uniform2uiv(this.addr,t)}function Ey(n,t){n.uniform3uiv(this.addr,t)}function Ay(n,t){n.uniform4uiv(this.addr,t)}function Ry(n,t,e){let i=this.cache,s=t.length,r=uh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tp,r[o])}function Cy(n,t,e){let i=this.cache,s=t.length,r=uh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||np,r[o])}function Iy(n,t,e){let i=this.cache,s=t.length,r=uh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ip,r[o])}function Py(n,t,e){let i=this.cache,s=t.length,r=uh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ep,r[o])}function Ly(n){switch(n){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return vy;case 35676:return yy;case 5124:case 35670:return _y;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return wy;case 36294:return Ty;case 36295:return Ey;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Py}}var ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},od=/(\w+)(\])?(\[|\.)?/g;function H0(n,t){n.seq.push(t),n.map[t.id]=t}function Dy(n,t,e){let i=n.name,s=i.length;for(od.lastIndex=0;;){let r=od.exec(i),o=od.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){H0(e,l===void 0?new ad(a,n,t):new ld(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new cd(a),H0(e,h)),e=h}}}var Wo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function G0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Uy=37297,Ny=0;function Fy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var W0=new ae;function By(n){xe._getMatrix(W0,xe.workingColorSpace,n);let t=`mat3( ${W0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Ma:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function X0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Fy(n.getShaderSource(t),a)}else return r}function Oy(n,t){let e=By(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zy(n,t){let e;switch(t){case l0:e="Linear";break;case c0:e="Reinhard";break;case h0:e="Cineon";break;case u0:e="ACESFilmic";break;case f0:e="AgX";break;case bc:e="Neutral";break;case d0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new Y;function ky(){xe.getLuminanceCoefficients(lh);let n=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Hy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $a(n){return n!==""}function $0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function q0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(n){return n.replace(Wy,$y)}var Xy=new Map;function $y(n,t){let e=oe[t];if(e===void 0){let i=Xy.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hd(e)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y0(n){return n.replace(qy,Yy)}function Yy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===as&&(t="SHADOWMAP_TYPE_VSM"),t}function Jy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case kr:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ky(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function Qy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case o0:t="ENVMAP_BLENDING_MIX";break;case a0:t="ENVMAP_BLENDING_ADD";break}return t}function jy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function t_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Zy(e),l=Jy(e),u=Ky(e),h=Qy(e),d=jy(e),p=Vy(e),m=Hy(r),x=s.createProgram(),g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($a).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($a).join(`
`),f.length>0&&(f+=`
`)):(g=[Z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),f=[Z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ds?"#define TONE_MAPPING":"",e.toneMapping!==Ds?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ds?zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),o=hd(o),o=$0(o,e),o=q0(o,e),a=hd(a),a=$0(a,e),a=q0(a,e),o=Y0(o),a=Y0(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=M+g+o,_=M+f+a,E=G0(s,s.VERTEX_SHADER,S),T=G0(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(T)||"",Z=C.trim(),X=B.trim(),$=z.trim(),H=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,T);else{let it=X0(s,E,"vertex"),Mt=X0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+it+`
`+Mt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||$==="")&&(tt=!1);tt&&(L.diagnostics={runnable:H,programLog:Z,vertexShader:{log:X,prefix:g},fragmentShader:{log:$,prefix:f}})}s.deleteShader(E),s.deleteShader(T),A=new Wo(s,x),v=Gy(s,x)}let A;this.getUniforms=function(){return A===void 0&&I(this),A};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Uy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ny++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var e_=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dd(t),e.set(t,i)),i}},dd=class{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}};function n_(n,t,e,i,s,r,o){let a=new Ta,c=new ud,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,L,C,B){let z=C.fog,Z=B.geometry,X=v.isMeshStandardMaterial?C.environment:null,$=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),H=$&&$.mapping===za?$.image.height:null,tt=m[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let it=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=it!==void 0?it.length:0,St=0;Z.morphAttributes.position!==void 0&&(St=1),Z.morphAttributes.normal!==void 0&&(St=2),Z.morphAttributes.color!==void 0&&(St=3);let It,Nt,at,st;if(tt){let ot=ls[tt];It=ot.vertexShader,Nt=ot.fragmentShader}else It=v.vertexShader,Nt=v.fragmentShader,c.update(v),at=c.getVertexShaderID(v),st=c.getFragmentShaderID(v);let dt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),ft=B.isInstancedMesh===!0,Ft=B.isBatchedMesh===!0,lt=!!v.map,mt=!!v.matcap,k=!!$,yt=!!v.aoMap,Tt=!!v.lightMap,Ut=!!v.bumpMap,Lt=!!v.normalMap,re=!!v.displacementMap,Dt=!!v.emissiveMap,Jt=!!v.metalnessMap,ne=!!v.roughnessMap,le=v.anisotropy>0,V=v.clearcoat>0,P=v.dispersion>0,K=v.iridescence>0,rt=v.sheen>0,wt=v.transmission>0,ut=le&&!!v.anisotropyMap,Gt=V&&!!v.clearcoatMap,At=V&&!!v.clearcoatNormalMap,zt=V&&!!v.clearcoatRoughnessMap,Ot=K&&!!v.iridescenceMap,Et=K&&!!v.iridescenceThicknessMap,O=rt&&!!v.sheenColorMap,R=rt&&!!v.sheenRoughnessMap,F=!!v.specularMap,W=!!v.specularColorMap,q=!!v.specularIntensityMap,U=wt&&!!v.transmissionMap,J=wt&&!!v.thicknessMap,y=!!v.gradientMap,w=!!v.alphaMap,D=v.alphaTest>0,G=!!v.alphaHash,nt=!!v.extensions,Q=Ds;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Q=n.toneMapping);let pt={shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:It,fragmentShader:Nt,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&B._colorsTexture!==null,instancing:ft,instancingColor:ft&&B.instanceColor!==null,instancingMorph:ft&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:As,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:mt,envMap:k,envMapMode:k&&$.mapping,envMapCubeUVHeight:H,aoMap:yt,lightMap:Tt,bumpMap:Ut,normalMap:Lt,displacementMap:d&&re,emissiveMap:Dt,normalMapObjectSpace:Lt&&v.normalMapType===x0,normalMapTangentSpace:Lt&&v.normalMapType===sh,metalnessMap:Jt,roughnessMap:ne,anisotropy:le,anisotropyMap:ut,clearcoat:V,clearcoatMap:Gt,clearcoatNormalMap:At,clearcoatRoughnessMap:zt,dispersion:P,iridescence:K,iridescenceMap:Ot,iridescenceThicknessMap:Et,sheen:rt,sheenColorMap:O,sheenRoughnessMap:R,specularMap:F,specularColorMap:W,specularIntensityMap:q,transmission:wt,transmissionMap:U,thicknessMap:J,gradientMap:y,opaque:v.transparent===!1&&v.blending===Cr&&v.alphaToCoverage===!1,alphaMap:w,alphaTest:D,alphaHash:G,combine:v.combine,mapUv:lt&&x(v.map.channel),aoMapUv:yt&&x(v.aoMap.channel),lightMapUv:Tt&&x(v.lightMap.channel),bumpMapUv:Ut&&x(v.bumpMap.channel),normalMapUv:Lt&&x(v.normalMap.channel),displacementMapUv:re&&x(v.displacementMap.channel),emissiveMapUv:Dt&&x(v.emissiveMap.channel),metalnessMapUv:Jt&&x(v.metalnessMap.channel),roughnessMapUv:ne&&x(v.roughnessMap.channel),anisotropyMapUv:ut&&x(v.anisotropyMap.channel),clearcoatMapUv:Gt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:At&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:O&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:R&&x(v.sheenRoughnessMap.channel),specularMapUv:F&&x(v.specularMap.channel),specularColorMapUv:W&&x(v.specularColorMap.channel),specularIntensityMapUv:q&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:J&&x(v.thicknessMap.channel),alphaMapUv:w&&x(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Lt||le),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(lt||w),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Te,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:nt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&v.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function f(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(M(b,v),S(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function M(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function S(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let b=m[v.type],L;if(b){let C=ls[b];L=R0.clone(C.uniforms)}else L=v.uniforms;return L}function E(v,b){let L;for(let C=0,B=u.length;C<B;C++){let z=u[C];if(z.cacheKey===b){L=z,++L.usedTimes;break}}return L===void 0&&(L=new t_(n,b,v,r),u.push(L)),L}function T(v){if(--v.usedTimes===0){let b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function I(v){c.remove(v)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:A}}function i_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function J0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function K0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,p,m,x,g){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=x,f.group=g),t++,f}function a(h,d,p,m,x,g){let f=o(h,d,p,m,x,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(h,d,p,m,x,g){let f=o(h,d,p,m,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(h,d){e.length>1&&e.sort(h||s_),i.length>1&&i.sort(d||J0),s.length>1&&s.sort(d||J0)}function u(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function r_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new K0,n.set(i,[o])):s>=r.length?(o=new K0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function o_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Zt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function a_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var l_=0;function c_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h_(n){let t=new o_,e=a_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Y);let s=new Y,r=new be,o=new be;function a(l){let u=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,M=0,S=0,_=0,E=0,T=0,I=0;l.sort(c_);for(let v=0,b=l.length;v<b;v++){let L=l[v],C=L.color,B=L.intensity,z=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=C.r*B,h+=C.g*B,d+=C.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],B);I++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,H=e.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=L.shadow.matrix,M++}i.directional[p]=X,p++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(C).multiplyScalar(B),X.distance=z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[x]=X;let $=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,$.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=$.matrix,L.castShadow){let H=e.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=Z,_++}x++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(C).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=X,g++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let $=L.shadow,H=e.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[f]=X,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,A.directionalLength=p,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=I,i.version=l_++)}function c(l,u){let h=0,d=0,p=0,m=0,x=0,g=u.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let S=l[f];if(S.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(S.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Q0(n){let t=new h_(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function u_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Q0(n),t.set(s,[a])):r>=o.length?(a=new Q0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function p_(n,t,e){let i=new ar,s=new Wt,r=new Wt,o=new ke,a=new ec({depthPacking:g0}),c=new nc,l={},u=e.maxTextureSize,h={[Es]:gn,[gn]:Es,[Te]:Te},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let f=this.type;this.render=function(T,I,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ls),C.buffers.depth.getReversed()?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=f!==as&&this.type===as,z=f===as&&this.type!==as;for(let Z=0,X=T.length;Z<X;Z++){let $=T[Z],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();if(s.multiply(tt),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y)),H.map===null||B===!0||z===!0){let Mt=this.type!==as?{minFilter:kn,magFilter:kn}:{};H.map!==null&&H.map.dispose(),H.map=new xi(s.x,s.y,Mt),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let it=H.getViewportCount();for(let Mt=0;Mt<it;Mt++){let St=H.getViewport(Mt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),C.viewport(o),H.updateMatrices($,Mt),i=H.getFrustum(),_(I,A,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===as&&M(H,A),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(v,b,L)};function M(T,I){let A=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(I,null,A,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(I,null,A,p,x,null)}function S(T,I,A,v){let b=null,L=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=b.uuid,B=I.uuid,z=l[C];z===void 0&&(z={},l[C]=z);let Z=z[B];Z===void 0&&(Z=b.clone(),z[B]=Z,I.addEventListener("dispose",E)),b=Z}if(b.visible=I.visible,b.wireframe=I.wireframe,v===as?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:h[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=n.properties.get(b);C.light=A}return b}function _(T,I,A,v,b){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===as)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let B=t.update(T),z=T.material;if(Array.isArray(z)){let Z=B.groups;for(let X=0,$=Z.length;X<$;X++){let H=Z[X],tt=z[H.materialIndex];if(tt&&tt.visible){let it=S(T,tt,v,b);T.onBeforeShadow(n,T,I,A,B,it,H),n.renderBufferDirect(A,null,B,it,T,H),T.onAfterShadow(n,T,I,A,B,it,H)}}}else if(z.visible){let Z=S(T,z,v,b);T.onBeforeShadow(n,T,I,A,B,Z,null),n.renderBufferDirect(A,null,B,Z,T,null),T.onAfterShadow(n,T,I,A,B,Z,null)}}let C=T.children;for(let B=0,z=C.length;B<z;B++)_(C[B],I,A,v,b)}function E(T){T.target.removeEventListener("dispose",E);for(let A in l){let v=l[A],b=T.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var m_={[pc]:mc,[gc]:yc,[xc]:_c,[Ir]:vc,[mc]:pc,[yc]:gc,[_c]:xc,[vc]:Ir};function g_(n,t){function e(){let U=!1,J=new ke,y=null,w=new ke(0,0,0,0);return{setMask:function(D){y!==D&&!U&&(n.colorMask(D,D,D,D),y=D)},setLocked:function(D){U=D},setClear:function(D,G,nt,Q,pt){pt===!0&&(D*=Q,G*=Q,nt*=Q),J.set(D,G,nt,Q),w.equals(J)===!1&&(n.clearColor(D,G,nt,Q),w.copy(J))},reset:function(){U=!1,y=null,w.set(-1,0,0,0)}}}function i(){let U=!1,J=!1,y=null,w=null,D=null;return{setReversed:function(G){if(J!==G){let nt=t.get("EXT_clip_control");G?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),J=G;let Q=D;D=null,this.setClear(Q)}},getReversed:function(){return J},setTest:function(G){G?dt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(G){y!==G&&!U&&(n.depthMask(G),y=G)},setFunc:function(G){if(J&&(G=m_[G]),w!==G){switch(G){case pc:n.depthFunc(n.NEVER);break;case mc:n.depthFunc(n.ALWAYS);break;case gc:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case yc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}w=G}},setLocked:function(G){U=G},setClear:function(G){D!==G&&(J&&(G=1-G),n.clearDepth(G),D=G)},reset:function(){U=!1,y=null,w=null,D=null,J=!1}}}function s(){let U=!1,J=null,y=null,w=null,D=null,G=null,nt=null,Q=null,pt=null;return{setTest:function(ot){U||(ot?dt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(ot){J!==ot&&!U&&(n.stencilMask(ot),J=ot)},setFunc:function(ot,gt,xt){(y!==ot||w!==gt||D!==xt)&&(n.stencilFunc(ot,gt,xt),y=ot,w=gt,D=xt)},setOp:function(ot,gt,xt){(G!==ot||nt!==gt||Q!==xt)&&(n.stencilOp(ot,gt,xt),G=ot,nt=gt,Q=xt)},setLocked:function(ot){U=ot},setClear:function(ot){pt!==ot&&(n.clearStencil(ot),pt=ot)},reset:function(){U=!1,J=null,y=null,w=null,D=null,G=null,nt=null,Q=null,pt=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,M=null,S=null,_=null,E=null,T=null,I=new Zt(0,0,0),A=0,v=!1,b=null,L=null,C=null,B=null,z=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=$>=2);let tt=null,it={},Mt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),It=new ke().fromArray(Mt),Nt=new ke().fromArray(St);function at(U,J,y,w){let D=new Uint8Array(4),G=n.createTexture();n.bindTexture(U,G),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<y;nt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,w,0,n.RGBA,n.UNSIGNED_BYTE,D):n.texImage2D(J+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,D);return G}let st={};st[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(n.DEPTH_TEST),o.setFunc(Ir),Ut(!1),Lt(Lu),dt(n.CULL_FACE),yt(Ls);function dt(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function _t(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function ft(U,J){return h[U]!==J?(n.bindFramebuffer(U,J),h[U]=J,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=J),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Ft(U,J){let y=p,w=!1;if(U){y=d.get(J),y===void 0&&(y=[],d.set(J,y));let D=U.textures;if(y.length!==D.length||y[0]!==n.COLOR_ATTACHMENT0){for(let G=0,nt=D.length;G<nt;G++)y[G]=n.COLOR_ATTACHMENT0+G;y.length=D.length,w=!0}}else y[0]!==n.BACK&&(y[0]=n.BACK,w=!0);w&&n.drawBuffers(y)}function lt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let mt={[sr]:n.FUNC_ADD,[Gf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};mt[Xf]=n.MIN,mt[$f]=n.MAX;let k={[qf]:n.ZERO,[Yf]:n.ONE,[Zf]:n.SRC_COLOR,[Ol]:n.SRC_ALPHA,[e0]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[t0]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[n0]:n.CONSTANT_COLOR,[i0]:n.ONE_MINUS_CONSTANT_COLOR,[s0]:n.CONSTANT_ALPHA,[r0]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(U,J,y,w,D,G,nt,Q,pt,ot){if(U===Ls){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(dt(n.BLEND),x=!0),U!==Hf){if(U!==g||ot!==v){if((f!==sr||_!==sr)&&(n.blendEquation(n.FUNC_ADD),f=sr,_=sr),ot)switch(U){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,E=null,T=null,I.set(0,0,0),A=0,g=U,v=ot}return}D=D||J,G=G||y,nt=nt||w,(J!==f||D!==_)&&(n.blendEquationSeparate(mt[J],mt[D]),f=J,_=D),(y!==M||w!==S||G!==E||nt!==T)&&(n.blendFuncSeparate(k[y],k[w],k[G],k[nt]),M=y,S=w,E=G,T=nt),(Q.equals(I)===!1||pt!==A)&&(n.blendColor(Q.r,Q.g,Q.b,pt),I.copy(Q),A=pt),g=U,v=!1}function Tt(U,J){U.side===Te?_t(n.CULL_FACE):dt(n.CULL_FACE);let y=U.side===gn;J&&(y=!y),Ut(y),U.blending===Cr&&U.transparent===!1?yt(Ls):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let w=U.stencilWrite;a.setTest(w),w&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Lt(U){U!==kf?(dt(n.CULL_FACE),U!==L&&(U===Lu?n.cullFace(n.BACK):U===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),L=U}function re(U){U!==C&&(X&&n.lineWidth(U),C=U)}function Dt(U,J,y){U?(dt(n.POLYGON_OFFSET_FILL),(B!==J||z!==y)&&(n.polygonOffset(J,y),B=J,z=y)):_t(n.POLYGON_OFFSET_FILL)}function Jt(U){U?dt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function ne(U){U===void 0&&(U=n.TEXTURE0+Z-1),tt!==U&&(n.activeTexture(U),tt=U)}function le(U,J,y){y===void 0&&(tt===null?y=n.TEXTURE0+Z-1:y=tt);let w=it[y];w===void 0&&(w={type:void 0,texture:void 0},it[y]=w),(w.type!==U||w.texture!==J)&&(tt!==y&&(n.activeTexture(y),tt=y),n.bindTexture(U,J||st[U]),w.type=U,w.texture=J)}function V(){let U=it[tt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(U){It.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),It.copy(U))}function R(U){Nt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Nt.copy(U))}function F(U,J){let y=l.get(J);y===void 0&&(y=new WeakMap,l.set(J,y));let w=y.get(U);w===void 0&&(w=n.getUniformBlockIndex(J,U.name),y.set(U,w))}function W(U,J){let w=l.get(J).get(U);c.get(J)!==w&&(n.uniformBlockBinding(J,w,U.__bindingPointIndex),c.set(J,w))}function q(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},tt=null,it={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,M=null,S=null,_=null,E=null,T=null,I=new Zt(0,0,0),A=0,v=!1,b=null,L=null,C=null,B=null,z=null,It.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:_t,bindFramebuffer:ft,drawBuffers:Ft,useProgram:lt,setBlending:yt,setMaterial:Tt,setFlipSided:Ut,setCullFace:Lt,setLineWidth:re,setPolygonOffset:Dt,setScissorTest:Jt,activeTexture:ne,bindTexture:le,unbindTexture:V,compressedTexImage2D:P,compressedTexImage3D:K,texImage2D:Ot,texImage3D:Et,updateUBOMapping:F,uniformBlockBinding:W,texStorage2D:At,texStorage3D:zt,texSubImage2D:rt,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Gt,scissor:O,viewport:R,reset:q}}function x_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,P){return p?new OffscreenCanvas(V,P):Sa("canvas")}function x(V,P,K){let rt=1,wt=le(V);if((wt.width>K||wt.height>K)&&(rt=K/Math.max(wt.width,wt.height)),rt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ut=Math.floor(rt*wt.width),Gt=Math.floor(rt*wt.height);h===void 0&&(h=m(ut,Gt));let At=P?m(ut,Gt):h;return At.width=ut,At.height=Gt,At.getContext("2d").drawImage(V,0,0,ut,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+ut+"x"+Gt+")."),At}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),V;return V}function g(V){return V.generateMipmaps}function f(V){n.generateMipmap(V)}function M(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(V,P,K,rt,wt=!1){if(V!==null){if(n[V]!==void 0)return n[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ut=P;if(P===n.RED&&(K===n.FLOAT&&(ut=n.R32F),K===n.HALF_FLOAT&&(ut=n.R16F),K===n.UNSIGNED_BYTE&&(ut=n.R8)),P===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ut=n.R8UI),K===n.UNSIGNED_SHORT&&(ut=n.R16UI),K===n.UNSIGNED_INT&&(ut=n.R32UI),K===n.BYTE&&(ut=n.R8I),K===n.SHORT&&(ut=n.R16I),K===n.INT&&(ut=n.R32I)),P===n.RG&&(K===n.FLOAT&&(ut=n.RG32F),K===n.HALF_FLOAT&&(ut=n.RG16F),K===n.UNSIGNED_BYTE&&(ut=n.RG8)),P===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ut=n.RG8UI),K===n.UNSIGNED_SHORT&&(ut=n.RG16UI),K===n.UNSIGNED_INT&&(ut=n.RG32UI),K===n.BYTE&&(ut=n.RG8I),K===n.SHORT&&(ut=n.RG16I),K===n.INT&&(ut=n.RG32I)),P===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),K===n.UNSIGNED_INT&&(ut=n.RGB32UI),K===n.BYTE&&(ut=n.RGB8I),K===n.SHORT&&(ut=n.RGB16I),K===n.INT&&(ut=n.RGB32I)),P===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),K===n.UNSIGNED_INT&&(ut=n.RGBA32UI),K===n.BYTE&&(ut=n.RGBA8I),K===n.SHORT&&(ut=n.RGBA16I),K===n.INT&&(ut=n.RGBA32I)),P===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),P===n.RGBA){let Gt=wt?Ma:xe.getTransfer(rt);K===n.FLOAT&&(ut=n.RGBA32F),K===n.HALF_FLOAT&&(ut=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ut=Gt===we?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(V,P){let K;return V?P===null||P===hr||P===Oo?K=n.DEPTH24_STENCIL8:P===Ln?K=n.DEPTH32F_STENCIL8:P===Bo&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===hr||P===Oo?K=n.DEPTH_COMPONENT24:P===Ln?K=n.DEPTH_COMPONENT32F:P===Bo&&(K=n.DEPTH_COMPONENT16),K}function E(V,P){return g(V)===!0||V.isFramebufferTexture&&V.minFilter!==kn&&V.minFilter!==Fe?Math.log2(Math.max(P.width,P.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?P.mipmaps.length:1}function T(V){let P=V.target;P.removeEventListener("dispose",T),A(P),P.isVideoTexture&&u.delete(P)}function I(V){let P=V.target;P.removeEventListener("dispose",I),b(P)}function A(V){let P=i.get(V);if(P.__webglInit===void 0)return;let K=V.source,rt=d.get(K);if(rt){let wt=rt[P.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&v(V),Object.keys(rt).length===0&&d.delete(K)}i.remove(V)}function v(V){let P=i.get(V);n.deleteTexture(P.__webglTexture);let K=V.source,rt=d.get(K);delete rt[P.__cacheKey],o.memory.textures--}function b(V){let P=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(P.__webglFramebuffer[rt]))for(let wt=0;wt<P.__webglFramebuffer[rt].length;wt++)n.deleteFramebuffer(P.__webglFramebuffer[rt][wt]);else n.deleteFramebuffer(P.__webglFramebuffer[rt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[rt])}else{if(Array.isArray(P.__webglFramebuffer))for(let rt=0;rt<P.__webglFramebuffer.length;rt++)n.deleteFramebuffer(P.__webglFramebuffer[rt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let rt=0;rt<P.__webglColorRenderbuffer.length;rt++)P.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[rt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let K=V.textures;for(let rt=0,wt=K.length;rt<wt;rt++){let ut=i.get(K[rt]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(K[rt])}i.remove(V)}let L=0;function C(){L=0}function B(){let V=L;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),L+=1,V}function z(V){let P=[];return P.push(V.wrapS),P.push(V.wrapT),P.push(V.wrapR||0),P.push(V.magFilter),P.push(V.minFilter),P.push(V.anisotropy),P.push(V.internalFormat),P.push(V.format),P.push(V.type),P.push(V.generateMipmaps),P.push(V.premultiplyAlpha),P.push(V.flipY),P.push(V.unpackAlignment),P.push(V.colorSpace),P.join()}function Z(V,P){let K=i.get(V);if(V.isVideoTexture&&Jt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&K.__version!==V.version){let rt=V.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(K,V,P);return}}else V.isExternalTexture&&(K.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+P)}function X(V,P){let K=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){st(K,V,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+P)}function $(V,P){let K=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){st(K,V,P);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+P)}function H(V,P){let K=i.get(V);if(V.version>0&&K.__version!==V.version){dt(K,V,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+P)}let tt={[zn]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},it={[kn]:n.NEAREST,[p0]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Fe]:n.LINEAR,[Tc]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},Mt={[v0]:n.NEVER,[w0]:n.ALWAYS,[y0]:n.LESS,[$u]:n.LEQUAL,[_0]:n.EQUAL,[S0]:n.GEQUAL,[M0]:n.GREATER,[b0]:n.NOTEQUAL};function St(V,P){if(P.type===Ln&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Fe||P.magFilter===Tc||P.magFilter===ka||P.magFilter===ri||P.minFilter===Fe||P.minFilter===Tc||P.minFilter===ka||P.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,tt[P.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,tt[P.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,tt[P.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,it[P.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,it[P.minFilter]),P.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,Mt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===kn||P.minFilter!==ka&&P.minFilter!==ri||P.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function It(V,P){let K=!1;V.__webglInit===void 0&&(V.__webglInit=!0,P.addEventListener("dispose",T));let rt=P.source,wt=d.get(rt);wt===void 0&&(wt={},d.set(rt,wt));let ut=z(P);if(ut!==V.__cacheKey){wt[ut]===void 0&&(wt[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),wt[ut].usedTimes++;let Gt=wt[V.__cacheKey];Gt!==void 0&&(wt[V.__cacheKey].usedTimes--,Gt.usedTimes===0&&v(P)),V.__cacheKey=ut,V.__webglTexture=wt[ut].texture}return K}function Nt(V,P,K){return Math.floor(Math.floor(V/K)/P)}function at(V,P,K,rt){let ut=V.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,K,rt,P.data);else{ut.sort((Et,O)=>Et.start-O.start);let Gt=0;for(let Et=1;Et<ut.length;Et++){let O=ut[Gt],R=ut[Et],F=O.start+O.count,W=Nt(R.start,P.width,4),q=Nt(O.start,P.width,4);R.start<=F+1&&W===q&&Nt(R.start+R.count-1,P.width,4)===W?O.count=Math.max(O.count,R.start+R.count-O.start):(++Gt,ut[Gt]=R)}ut.length=Gt+1;let At=n.getParameter(n.UNPACK_ROW_LENGTH),zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Et=0,O=ut.length;Et<O;Et++){let R=ut[Et],F=Math.floor(R.start/4),W=Math.ceil(R.count/4),q=F%P.width,U=Math.floor(F/P.width),J=W,y=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,q),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,q,U,J,y,K,rt,P.data)}V.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,At),n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function st(V,P,K){let rt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(rt=n.TEXTURE_3D);let wt=It(V,P),ut=P.source;e.bindTexture(rt,V.__webglTexture,n.TEXTURE0+K);let Gt=i.get(ut);if(ut.version!==Gt.__version||wt===!0){e.activeTexture(n.TEXTURE0+K);let At=xe.getPrimaries(xe.workingColorSpace),zt=P.colorSpace===ai?null:xe.getPrimaries(P.colorSpace),Ot=P.colorSpace===ai||At===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Et=x(P.image,!1,s.maxTextureSize);Et=ne(P,Et);let O=r.convert(P.format,P.colorSpace),R=r.convert(P.type),F=S(P.internalFormat,O,R,P.colorSpace,P.isVideoTexture);St(rt,P);let W,q=P.mipmaps,U=P.isVideoTexture!==!0,J=Gt.__version===void 0||wt===!0,y=ut.dataReady,w=E(P,Et);if(P.isDepthTexture)F=_(P.format===zo,P.type),J&&(U?e.texStorage2D(n.TEXTURE_2D,1,F,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,F,Et.width,Et.height,0,O,R,null));else if(P.isDataTexture)if(q.length>0){U&&J&&e.texStorage2D(n.TEXTURE_2D,w,F,q[0].width,q[0].height);for(let D=0,G=q.length;D<G;D++)W=q[D],U?y&&e.texSubImage2D(n.TEXTURE_2D,D,0,0,W.width,W.height,O,R,W.data):e.texImage2D(n.TEXTURE_2D,D,F,W.width,W.height,0,O,R,W.data);P.generateMipmaps=!1}else U?(J&&e.texStorage2D(n.TEXTURE_2D,w,F,Et.width,Et.height),y&&at(P,Et,O,R)):e.texImage2D(n.TEXTURE_2D,0,F,Et.width,Et.height,0,O,R,Et.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){U&&J&&e.texStorage3D(n.TEXTURE_2D_ARRAY,w,F,q[0].width,q[0].height,Et.depth);for(let D=0,G=q.length;D<G;D++)if(W=q[D],P.format!==Gn)if(O!==null)if(U){if(y)if(P.layerUpdates.size>0){let nt=td(W.width,W.height,P.format,P.type);for(let Q of P.layerUpdates){let pt=W.data.subarray(Q*nt/W.data.BYTES_PER_ELEMENT,(Q+1)*nt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,Q,W.width,W.height,1,O,pt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,W.width,W.height,Et.depth,O,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,D,F,W.width,W.height,Et.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,W.width,W.height,Et.depth,O,R,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,D,F,W.width,W.height,Et.depth,0,O,R,W.data)}else{U&&J&&e.texStorage2D(n.TEXTURE_2D,w,F,q[0].width,q[0].height);for(let D=0,G=q.length;D<G;D++)W=q[D],P.format!==Gn?O!==null?U?y&&e.compressedTexSubImage2D(n.TEXTURE_2D,D,0,0,W.width,W.height,O,W.data):e.compressedTexImage2D(n.TEXTURE_2D,D,F,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?y&&e.texSubImage2D(n.TEXTURE_2D,D,0,0,W.width,W.height,O,R,W.data):e.texImage2D(n.TEXTURE_2D,D,F,W.width,W.height,0,O,R,W.data)}else if(P.isDataArrayTexture)if(U){if(J&&e.texStorage3D(n.TEXTURE_2D_ARRAY,w,F,Et.width,Et.height,Et.depth),y)if(P.layerUpdates.size>0){let D=td(Et.width,Et.height,P.format,P.type);for(let G of P.layerUpdates){let nt=Et.data.subarray(G*D/Et.data.BYTES_PER_ELEMENT,(G+1)*D/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,G,Et.width,Et.height,1,O,R,nt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,O,R,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Et.width,Et.height,Et.depth,0,O,R,Et.data);else if(P.isData3DTexture)U?(J&&e.texStorage3D(n.TEXTURE_3D,w,F,Et.width,Et.height,Et.depth),y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,O,R,Et.data)):e.texImage3D(n.TEXTURE_3D,0,F,Et.width,Et.height,Et.depth,0,O,R,Et.data);else if(P.isFramebufferTexture){if(J)if(U)e.texStorage2D(n.TEXTURE_2D,w,F,Et.width,Et.height);else{let D=Et.width,G=Et.height;for(let nt=0;nt<w;nt++)e.texImage2D(n.TEXTURE_2D,nt,F,D,G,0,O,R,null),D>>=1,G>>=1}}else if(q.length>0){if(U&&J){let D=le(q[0]);e.texStorage2D(n.TEXTURE_2D,w,F,D.width,D.height)}for(let D=0,G=q.length;D<G;D++)W=q[D],U?y&&e.texSubImage2D(n.TEXTURE_2D,D,0,0,O,R,W):e.texImage2D(n.TEXTURE_2D,D,F,O,R,W);P.generateMipmaps=!1}else if(U){if(J){let D=le(Et);e.texStorage2D(n.TEXTURE_2D,w,F,D.width,D.height)}y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,O,R,Et)}else e.texImage2D(n.TEXTURE_2D,0,F,O,R,Et);g(P)&&f(rt),Gt.__version=ut.version,P.onUpdate&&P.onUpdate(P)}V.__version=P.version}function dt(V,P,K){if(P.image.length!==6)return;let rt=It(V,P),wt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+K);let ut=i.get(wt);if(wt.version!==ut.__version||rt===!0){e.activeTexture(n.TEXTURE0+K);let Gt=xe.getPrimaries(xe.workingColorSpace),At=P.colorSpace===ai?null:xe.getPrimaries(P.colorSpace),zt=P.colorSpace===ai||Gt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Ot=P.isCompressedTexture||P.image[0].isCompressedTexture,Et=P.image[0]&&P.image[0].isDataTexture,O=[];for(let G=0;G<6;G++)!Ot&&!Et?O[G]=x(P.image[G],!0,s.maxCubemapSize):O[G]=Et?P.image[G].image:P.image[G],O[G]=ne(P,O[G]);let R=O[0],F=r.convert(P.format,P.colorSpace),W=r.convert(P.type),q=S(P.internalFormat,F,W,P.colorSpace),U=P.isVideoTexture!==!0,J=ut.__version===void 0||rt===!0,y=wt.dataReady,w=E(P,R);St(n.TEXTURE_CUBE_MAP,P);let D;if(Ot){U&&J&&e.texStorage2D(n.TEXTURE_CUBE_MAP,w,q,R.width,R.height);for(let G=0;G<6;G++){D=O[G].mipmaps;for(let nt=0;nt<D.length;nt++){let Q=D[nt];P.format!==Gn?F!==null?U?y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt,0,0,Q.width,Q.height,F,Q.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt,q,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt,0,0,Q.width,Q.height,F,W,Q.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt,q,Q.width,Q.height,0,F,W,Q.data)}}}else{if(D=P.mipmaps,U&&J){D.length>0&&w++;let G=le(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,w,q,G.width,G.height)}for(let G=0;G<6;G++)if(Et){U?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,O[G].width,O[G].height,F,W,O[G].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,q,O[G].width,O[G].height,0,F,W,O[G].data);for(let nt=0;nt<D.length;nt++){let pt=D[nt].image[G].image;U?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt+1,0,0,pt.width,pt.height,F,W,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt+1,q,pt.width,pt.height,0,F,W,pt.data)}}else{U?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,F,W,O[G]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,q,F,W,O[G]);for(let nt=0;nt<D.length;nt++){let Q=D[nt];U?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt+1,0,0,F,W,Q.image[G]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,nt+1,q,F,W,Q.image[G])}}}g(P)&&f(n.TEXTURE_CUBE_MAP),ut.__version=wt.version,P.onUpdate&&P.onUpdate(P)}V.__version=P.version}function _t(V,P,K,rt,wt,ut){let Gt=r.convert(K.format,K.colorSpace),At=r.convert(K.type),zt=S(K.internalFormat,Gt,At,K.colorSpace),Ot=i.get(P),Et=i.get(K);if(Et.__renderTarget=P,!Ot.__hasExternalTextures){let O=Math.max(1,P.width>>ut),R=Math.max(1,P.height>>ut);wt===n.TEXTURE_3D||wt===n.TEXTURE_2D_ARRAY?e.texImage3D(wt,ut,zt,O,R,P.depth,0,Gt,At,null):e.texImage2D(wt,ut,zt,O,R,0,Gt,At,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,wt,Et.__webglTexture,0,re(P)):(wt===n.TEXTURE_2D||wt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,wt,Et.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(V,P,K){if(n.bindRenderbuffer(n.RENDERBUFFER,V),P.depthBuffer){let rt=P.depthTexture,wt=rt&&rt.isDepthTexture?rt.type:null,ut=_(P.stencilBuffer,wt),Gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=re(P);Dt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,ut,P.width,P.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,ut,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ut,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Gt,n.RENDERBUFFER,V)}else{let rt=P.textures;for(let wt=0;wt<rt.length;wt++){let ut=rt[wt],Gt=r.convert(ut.format,ut.colorSpace),At=r.convert(ut.type),zt=S(ut.internalFormat,Gt,At,ut.colorSpace),Ot=re(P);K&&Dt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,zt,P.width,P.height):Dt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,zt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,zt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(V,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(P.depthTexture);rt.__renderTarget=P,(!rt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),Z(P.depthTexture,0);let wt=rt.__webglTexture,ut=re(P);if(P.depthTexture.format===Lo)Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,wt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,wt,0);else if(P.depthTexture.format===zo)Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,wt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function lt(V){let P=i.get(V),K=V.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==V.depthTexture){let rt=V.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),rt){let wt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,rt.removeEventListener("dispose",wt)};rt.addEventListener("dispose",wt),P.__depthDisposeCallback=wt}P.__boundDepthTexture=rt}if(V.depthTexture&&!P.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let rt=V.texture.mipmaps;rt&&rt.length>0?Ft(P.__webglFramebuffer[0],V):Ft(P.__webglFramebuffer,V)}else if(K){P.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[rt]),P.__webglDepthbuffer[rt]===void 0)P.__webglDepthbuffer[rt]=n.createRenderbuffer(),ft(P.__webglDepthbuffer[rt],V,!1);else{let wt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,ut)}}else{let rt=V.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ft(P.__webglDepthbuffer,V,!1);else{let wt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,ut)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(V,P,K){let rt=i.get(V);P!==void 0&&_t(rt.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&lt(V)}function k(V){let P=V.texture,K=i.get(V),rt=i.get(P);V.addEventListener("dispose",I);let wt=V.textures,ut=V.isWebGLCubeRenderTarget===!0,Gt=wt.length>1;if(Gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=P.version,o.memory.textures++),ut){K.__webglFramebuffer=[];for(let At=0;At<6;At++)if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer[At]=[];for(let zt=0;zt<P.mipmaps.length;zt++)K.__webglFramebuffer[At][zt]=n.createFramebuffer()}else K.__webglFramebuffer[At]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer=[];for(let At=0;At<P.mipmaps.length;At++)K.__webglFramebuffer[At]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Gt)for(let At=0,zt=wt.length;At<zt;At++){let Ot=i.get(wt[At]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(V.samples>0&&Dt(V)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let At=0;At<wt.length;At++){let zt=wt[At];K.__webglColorRenderbuffer[At]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[At]);let Ot=r.convert(zt.format,zt.colorSpace),Et=r.convert(zt.type),O=S(zt.internalFormat,Ot,Et,zt.colorSpace,V.isXRRenderTarget===!0),R=re(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,R,O,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,K.__webglColorRenderbuffer[At])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(K.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),St(n.TEXTURE_CUBE_MAP,P);for(let At=0;At<6;At++)if(P.mipmaps&&P.mipmaps.length>0)for(let zt=0;zt<P.mipmaps.length;zt++)_t(K.__webglFramebuffer[At][zt],V,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt);else _t(K.__webglFramebuffer[At],V,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(P)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let At=0,zt=wt.length;At<zt;At++){let Ot=wt[At],Et=i.get(Ot),O=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(O=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Et.__webglTexture),St(O,Ot),_t(K.__webglFramebuffer,V,Ot,n.COLOR_ATTACHMENT0+At,O,0),g(Ot)&&f(O)}e.unbindTexture()}else{let At=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(At=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,rt.__webglTexture),St(At,P),P.mipmaps&&P.mipmaps.length>0)for(let zt=0;zt<P.mipmaps.length;zt++)_t(K.__webglFramebuffer[zt],V,P,n.COLOR_ATTACHMENT0,At,zt);else _t(K.__webglFramebuffer,V,P,n.COLOR_ATTACHMENT0,At,0);g(P)&&f(At),e.unbindTexture()}V.depthBuffer&&lt(V)}function yt(V){let P=V.textures;for(let K=0,rt=P.length;K<rt;K++){let wt=P[K];if(g(wt)){let ut=M(V),Gt=i.get(wt).__webglTexture;e.bindTexture(ut,Gt),f(ut),e.unbindTexture()}}}let Tt=[],Ut=[];function Lt(V){if(V.samples>0){if(Dt(V)===!1){let P=V.textures,K=V.width,rt=V.height,wt=n.COLOR_BUFFER_BIT,ut=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=i.get(V),At=P.length>1;if(At)for(let Ot=0;Ot<P.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let zt=V.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Ot=0;Ot<P.length;Ot++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(wt|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(wt|=n.STENCIL_BUFFER_BIT)),At){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ot]);let Et=i.get(P[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,K,rt,0,0,K,rt,wt,n.NEAREST),c===!0&&(Tt.length=0,Ut.length=0,Tt.push(n.COLOR_ATTACHMENT0+Ot),V.depthBuffer&&V.resolveDepthBuffer===!1&&(Tt.push(ut),Ut.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ut)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),At)for(let Ot=0;Ot<P.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ot]);let Et=i.get(P[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let P=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function re(V){return Math.min(s.maxSamples,V.samples)}function Dt(V){let P=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Jt(V){let P=o.render.frame;u.get(V)!==P&&(u.set(V,P),V.update())}function ne(V,P){let K=V.colorSpace,rt=V.format,wt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||K!==As&&K!==ai&&(xe.getTransfer(K)===we?(rt!==Gn||wt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),P}function le(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=C,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=mt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Dt}function v_(n,t){function e(i,s=ai){let r,o=xe.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.BYTE;if(i===ku)return n.SHORT;if(i===Bo)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===Gn)return n.RGBA;if(i===Lo)return n.DEPTH_COMPONENT;if(i===zo)return n.DEPTH_STENCIL;if(i===ko)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Wu)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Va||i===Ha||i===Ga||i===Wa)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Uc||i===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Bc||i===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fc||i===Bc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zc||i===kc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===$c||i===qc||i===Yc||i===Zc||i===Jc||i===Kc||i===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===jc||i===th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xa)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xu||i===eh||i===nh||i===ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ch=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ch(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pn({vertexShader:y_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends Rs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,m=null,x=new fd,g={},f=e.getContextAttributes(),M=null,S=null,_=[],E=[],T=new Wt,I=null,A=new Sn;A.viewport=new ke;let v=new Sn;v.viewport=new ke;let b=[A,v],L=new dc,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let st=_[at];return st===void 0&&(st=new No,_[at]=st),st.getTargetRaySpace()},this.getControllerGrip=function(at){let st=_[at];return st===void 0&&(st=new No,_[at]=st),st.getGripSpace()},this.getHand=function(at){let st=_[at];return st===void 0&&(st=new No,_[at]=st),st.getHandSpace()};function z(at){let st=E.indexOf(at.inputSource);if(st===-1)return;let dt=_[st];dt!==void 0&&(dt.update(at.inputSource,at.frame,l||o),dt.dispatchEvent({type:at.type,data:at.inputSource}))}function Z(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",X);for(let at=0;at<_.length;at++){let st=E[at];st!==null&&(E[at]=null,_[at].disconnect(st))}C=null,B=null,x.reset();for(let at in g)delete g[at];t.setRenderTarget(M),p=null,d=null,h=null,s=null,S=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",X),f.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(s,e)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,_t=null,ft=null;f.depth&&(ft=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=f.stencil?zo:Lo,_t=f.stencil?Oo:hr);let Ft={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=h.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new xi(d.textureWidth,d.textureHeight,{format:Gn,type:oi,depthTexture:new Dr(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new xi(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(at){for(let st=0;st<at.removed.length;st++){let dt=at.removed[st],_t=E.indexOf(dt);_t>=0&&(E[_t]=null,_[_t].disconnect(dt))}for(let st=0;st<at.added.length;st++){let dt=at.added[st],_t=E.indexOf(dt);if(_t===-1){for(let Ft=0;Ft<_.length;Ft++)if(Ft>=E.length){E.push(dt),_t=Ft;break}else if(E[Ft]===null){E[Ft]=dt,_t=Ft;break}if(_t===-1)break}let ft=_[_t];ft&&ft.connect(dt)}}let $=new Y,H=new Y;function tt(at,st,dt){$.setFromMatrixPosition(st.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);let _t=$.distanceTo(H),ft=st.projectionMatrix.elements,Ft=dt.projectionMatrix.elements,lt=ft[14]/(ft[10]-1),mt=ft[14]/(ft[10]+1),k=(ft[9]+1)/ft[5],yt=(ft[9]-1)/ft[5],Tt=(ft[8]-1)/ft[0],Ut=(Ft[8]+1)/Ft[0],Lt=lt*Tt,re=lt*Ut,Dt=_t/(-Tt+Ut),Jt=Dt*-Tt;if(st.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Jt),at.translateZ(Dt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),ft[10]===-1)at.projectionMatrix.copy(st.projectionMatrix),at.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ne=lt+Dt,le=mt+Dt,V=Lt-Jt,P=re+(_t-Jt),K=k*mt/le*ne,rt=yt*mt/le*ne;at.projectionMatrix.makePerspective(V,P,K,rt,ne,le),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function it(at,st){st===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(st.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let st=at.near,dt=at.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),L.near=v.near=A.near=st,L.far=v.far=A.far=dt,(C!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,B=L.far),L.layers.mask=at.layers.mask|6,A.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let _t=at.parent,ft=L.cameras;it(L,_t);for(let Ft=0;Ft<ft.length;Ft++)it(ft[Ft],_t);ft.length===2?tt(L,A,v):L.projectionMatrix.copy(A.projectionMatrix),Mt(at,L,_t)};function Mt(at,st,dt){dt===null?at.matrix.copy(st.matrixWorld):(at.matrix.copy(dt.matrixWorld),at.matrix.invert(),at.matrix.multiply(st.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(st.projectionMatrix),at.projectionMatrixInverse.copy(st.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Do*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(at){c=at,d!==null&&(d.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(at){return g[at]};let St=null;function It(at,st){if(u=st.getViewerPose(l||o),m=st,u!==null){let dt=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let _t=!1;dt.length!==L.cameras.length&&(L.cameras.length=0,_t=!0);for(let mt=0;mt<dt.length;mt++){let k=dt[mt],yt=null;if(p!==null)yt=p.getViewport(k);else{let Ut=h.getViewSubImage(d,k);yt=Ut.viewport,mt===0&&(t.setRenderTargetTextures(S,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(S))}let Tt=b[mt];Tt===void 0&&(Tt=new Sn,Tt.layers.enable(mt),Tt.viewport=new ke,b[mt]=Tt),Tt.matrix.fromArray(k.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(k.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(yt.x,yt.y,yt.width,yt.height),mt===0&&(L.matrix.copy(Tt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),_t===!0&&L.cameras.push(Tt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let mt=h.getDepthInformation(dt[0]);mt&&mt.isValid&&mt.texture&&x.init(mt,s.renderState)}if(ft&&ft.includes("camera-access")&&(t.state.unbindTexture(),h))for(let mt=0;mt<dt.length;mt++){let k=dt[mt].camera;if(k){let yt=g[k];yt||(yt=new ch,g[k]=yt);let Tt=h.getCameraImage(k);yt.sourceTexture=Tt}}}for(let dt=0;dt<_.length;dt++){let _t=E[dt],ft=_[dt];_t!==null&&ft!==void 0&&ft.update(_t,st,l||o)}St&&St(at,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let Nt=new j0;Nt.setAnimationLoop(It),this.setAnimationLoop=function(at){St=at},this.dispose=function(){}}},Gr=new Hn,M_=new be;function b_(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Ju(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,M,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,M,S):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===gn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===gn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=t.get(f),S=M.envMap,_=M.envMapRotation;S&&(g.envMap.value=S,Gr.copy(_),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),g.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(Gr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=S*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let _=S.program;i.uniformBlockBinding(M,_)}function l(M,S){let _=s[M.id];_===void 0&&(m(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(M,E);let T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function u(M){let S=h();M.__bindingPointIndex=S;let _=n.createBuffer(),E=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],_=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,I=_.length;T<I;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,b=A.length;v<b;v++){let L=A[v];if(p(L,T,v,E)===!0){let C=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],z=0;for(let Z=0;Z<B.length;Z++){let X=B[Z],$=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,C+z,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,S,_,E){let T=M.value,I=S+"_"+_;if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:E[I]=T.clone(),!0;{let A=E[I];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[I]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(M){let S=M.uniforms,_=0,E=16;for(let I=0,A=S.length;I<A;I++){let v=Array.isArray(S[I])?S[I]:[S[I]];for(let b=0,L=v.length;b<L;b++){let C=v[b],B=Array.isArray(C.value)?C.value:[C.value];for(let z=0,Z=B.length;z<Z;z++){let X=B[z],$=x(X),H=_%E,tt=H%$.boundary,it=H+tt;_+=tt,it!==0&&E-it<$.storage&&(_+=E-it),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=$.storage}}}let T=_%E;return T>0&&(_+=E-T),M.__size=_,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var hh=class{constructor(t={}){let{canvas:e=T0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Ne;let T=0,I=0,A=null,v=-1,b=null,L=new ke,C=new ke,B=null,z=new Zt(0),Z=0,X=e.width,$=e.height,H=1,tt=null,it=null,Mt=new ke(0,0,X,$),St=new ke(0,0,X,$),It=!1,Nt=new ar,at=!1,st=!1,dt=new be,_t=new Y,ft=new ke,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function mt(){return A===null?H:1}let k=i;function yt(N,j){return e.getContext(N,j)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"179"}`),e.addEventListener("webglcontextlost",y,!1),e.addEventListener("webglcontextrestored",w,!1),e.addEventListener("webglcontextcreationerror",D,!1),k===null){let j="webgl2";if(k=yt(j,N),k===null)throw yt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Tt,Ut,Lt,re,Dt,Jt,ne,le,V,P,K,rt,wt,ut,Gt,At,zt,Ot,Et,O,R,F,W,q;function U(){Tt=new Vv(k),Tt.init(),F=new v_(k,Tt),Ut=new Uv(k,Tt,t,F),Lt=new g_(k,Tt),Ut.reversedDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),re=new Wv(k),Dt=new i_,Jt=new x_(k,Tt,Lt,Dt,Ut,F,re),ne=new Fv(_),le=new kv(_),V=new Jg(k),W=new Lv(k,V),P=new Hv(k,V,re,W),K=new $v(k,P,V,re),Et=new Xv(k,Ut,Jt),At=new Nv(Dt),rt=new n_(_,ne,le,Tt,Ut,W,At),wt=new b_(_,Dt),ut=new r_,Gt=new u_(Tt),Ot=new Pv(_,ne,le,Lt,K,p,c),zt=new p_(_,K,Ut),q=new S_(k,re,Ut,Lt),O=new Dv(k,Tt,re),R=new Gv(k,Tt,re),re.programs=rt.programs,_.capabilities=Ut,_.extensions=Tt,_.properties=Dt,_.renderLists=ut,_.shadowMap=zt,_.state=Lt,_.info=re}U();let J=new pd(_,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=Tt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Tt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(N){N!==void 0&&(H=N,this.setSize(X,$,!1))},this.getSize=function(N){return N.set(X,$)},this.setSize=function(N,j,ct=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=N,$=j,e.width=Math.floor(N*H),e.height=Math.floor(j*H),ct===!0&&(e.style.width=N+"px",e.style.height=j+"px"),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(X*H,$*H).floor()},this.setDrawingBufferSize=function(N,j,ct){X=N,$=j,H=ct,e.width=Math.floor(N*ct),e.height=Math.floor(j*ct),this.setViewport(0,0,N,j)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(Mt)},this.setViewport=function(N,j,ct,ht){N.isVector4?Mt.set(N.x,N.y,N.z,N.w):Mt.set(N,j,ct,ht),Lt.viewport(L.copy(Mt).multiplyScalar(H).round())},this.getScissor=function(N){return N.copy(St)},this.setScissor=function(N,j,ct,ht){N.isVector4?St.set(N.x,N.y,N.z,N.w):St.set(N,j,ct,ht),Lt.scissor(C.copy(St).multiplyScalar(H).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(N){Lt.setScissorTest(It=N)},this.setOpaqueSort=function(N){tt=N},this.setTransparentSort=function(N){it=N},this.getClearColor=function(N){return N.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,ct=!0){let ht=0;if(N){let et=!1;if(A!==null){let Ct=A.texture.format;et=Ct===Pc||Ct===Ic||Ct===Cc}if(et){let Ct=A.texture.type,Ht=Ct===oi||Ct===hr||Ct===Bo||Ct===Oo||Ct===Ac||Ct===Rc,qt=Ot.getClearColor(),Xt=Ot.getClearAlpha(),ee=qt.r,ie=qt.g,Kt=qt.b;Ht?(m[0]=ee,m[1]=ie,m[2]=Kt,m[3]=Xt,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=ee,x[1]=ie,x[2]=Kt,x[3]=Xt,k.clearBufferiv(k.COLOR,0,x))}else ht|=k.COLOR_BUFFER_BIT}j&&(ht|=k.DEPTH_BUFFER_BIT),ct&&(ht|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",y,!1),e.removeEventListener("webglcontextrestored",w,!1),e.removeEventListener("webglcontextcreationerror",D,!1),Ot.dispose(),ut.dispose(),Gt.dispose(),Dt.dispose(),ne.dispose(),le.dispose(),K.dispose(),W.dispose(),q.dispose(),rt.dispose(),J.dispose(),J.removeEventListener("sessionstart",xt),J.removeEventListener("sessionend",bt),Vt.stop()};function y(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function w(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let N=re.autoReset,j=zt.enabled,ct=zt.autoUpdate,ht=zt.needsUpdate,et=zt.type;U(),re.autoReset=N,zt.enabled=j,zt.autoUpdate=ct,zt.needsUpdate=ht,zt.type=et}function D(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function G(N){let j=N.target;j.removeEventListener("dispose",G),nt(j)}function nt(N){Q(N),Dt.remove(N)}function Q(N){let j=Dt.get(N).programs;j!==void 0&&(j.forEach(function(ct){rt.releaseProgram(ct)}),N.isShaderMaterial&&rt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,ct,ht,et,Ct){j===null&&(j=Ft);let Ht=et.isMesh&&et.matrixWorld.determinant()<0,qt=ll(N,j,ct,ht,et);Lt.setMaterial(ht,Ht);let Xt=ct.index,ee=1;if(ht.wireframe===!0){if(Xt=P.getWireframeAttribute(ct),Xt===void 0)return;ee=2}let ie=ct.drawRange,Kt=ct.attributes.position,fe=ie.start*ee,Re=(ie.start+ie.count)*ee;Ct!==null&&(fe=Math.max(fe,Ct.start*ee),Re=Math.min(Re,(Ct.start+Ct.count)*ee)),Xt!==null?(fe=Math.max(fe,0),Re=Math.min(Re,Xt.count)):Kt!=null&&(fe=Math.max(fe,0),Re=Math.min(Re,Kt.count));let We=Re-fe;if(We<0||We===1/0)return;W.setup(et,ht,qt,ct,Xt);let Le,Pe=O;if(Xt!==null&&(Le=V.get(Xt),Pe=R,Pe.setIndex(Le)),et.isMesh)ht.wireframe===!0?(Lt.setLineWidth(ht.wireframeLinewidth*mt()),Pe.setMode(k.LINES)):Pe.setMode(k.TRIANGLES);else if(et.isLine){let jt=ht.linewidth;jt===void 0&&(jt=1),Lt.setLineWidth(jt*mt()),et.isLineSegments?Pe.setMode(k.LINES):et.isLineLoop?Pe.setMode(k.LINE_LOOP):Pe.setMode(k.LINE_STRIP)}else et.isPoints?Pe.setMode(k.POINTS):et.isSprite&&Pe.setMode(k.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let jt=et._multiDrawStarts,Oe=et._multiDrawCounts,ye=et._multiDrawCount,jn=Xt?V.get(Xt).bytesPerElement:1,lo=Dt.get(ht).currentProgram.getUniforms();for(let ti=0;ti<ye;ti++)lo.setValue(k,"_gl_DrawID",ti),Pe.render(jt[ti]/jn,Oe[ti])}else if(et.isInstancedMesh)Pe.renderInstances(fe,We,et.count);else if(ct.isInstancedBufferGeometry){let jt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Oe=Math.min(ct.instanceCount,jt);Pe.renderInstances(fe,We,Oe)}else Pe.render(fe,We)};function pt(N,j,ct){N.transparent===!0&&N.side===Te&&N.forceSinglePass===!1?(N.side=gn,N.needsUpdate=!0,Ki(N,j,ct),N.side=Es,N.needsUpdate=!0,Ki(N,j,ct),N.side=Te):Ki(N,j,ct)}this.compile=function(N,j,ct=null){ct===null&&(ct=N),f=Gt.get(ct),f.init(j),S.push(f),ct.traverseVisible(function(et){et.isLight&&et.layers.test(j.layers)&&(f.pushLight(et),et.castShadow&&f.pushShadow(et))}),N!==ct&&N.traverseVisible(function(et){et.isLight&&et.layers.test(j.layers)&&(f.pushLight(et),et.castShadow&&f.pushShadow(et))}),f.setupLights();let ht=new Set;return N.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ct=et.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let qt=Ct[Ht];pt(qt,ct,et),ht.add(qt)}else pt(Ct,ct,et),ht.add(Ct)}),f=S.pop(),ht},this.compileAsync=function(N,j,ct=null){let ht=this.compile(N,j,ct);return new Promise(et=>{function Ct(){if(ht.forEach(function(Ht){Dt.get(Ht).currentProgram.isReady()&&ht.delete(Ht)}),ht.size===0){et(N);return}setTimeout(Ct,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ot=null;function gt(N){ot&&ot(N)}function xt(){Vt.stop()}function bt(){Vt.start()}let Vt=new j0;Vt.setAnimationLoop(gt),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(N){ot=N,J.setAnimationLoop(N),N===null?Vt.stop():Vt.start()},J.addEventListener("sessionstart",xt),J.addEventListener("sessionend",bt),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(j),j=J.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,j,A),f=Gt.get(N,S.length),f.init(j),S.push(f),dt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Nt.setFromProjectionMatrix(dt,Bi,j.reversedDepth),st=this.localClippingEnabled,at=At.init(this.clippingPlanes,st),g=ut.get(N,M.length),g.init(),M.push(g),J.enabled===!0&&J.isPresenting===!0){let Ct=_.xr.getDepthSensingMesh();Ct!==null&&he(Ct,j,-1/0,_.sortObjects)}he(N,j,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(tt,it),lt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,lt&&Ot.addToRenderList(g,N),this.info.render.frame++,at===!0&&At.beginShadows();let ct=f.state.shadowsArray;zt.render(ct,N,j),at===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=g.opaque,et=g.transmissive;if(f.setupLights(),j.isArrayCamera){let Ct=j.cameras;if(et.length>0)for(let Ht=0,qt=Ct.length;Ht<qt;Ht++){let Xt=Ct[Ht];Me(ht,et,N,Xt)}lt&&Ot.render(N);for(let Ht=0,qt=Ct.length;Ht<qt;Ht++){let Xt=Ct[Ht];Se(g,N,Xt,Xt.viewport)}}else et.length>0&&Me(ht,et,N,j),lt&&Ot.render(N),Se(g,N,j);A!==null&&I===0&&(Jt.updateMultisampleRenderTarget(A),Jt.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(_,N,j),W.resetDefaultState(),v=-1,b=null,S.pop(),S.length>0?(f=S[S.length-1],at===!0&&At.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function he(N,j,ct,ht){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)ct=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Nt.intersectsSprite(N)){ht&&ft.setFromMatrixPosition(N.matrixWorld).applyMatrix4(dt);let Ht=K.update(N),qt=N.material;qt.visible&&g.push(N,Ht,qt,ct,ft.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Nt.intersectsObject(N))){let Ht=K.update(N),qt=N.material;if(ht&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ft.copy(N.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),ft.copy(Ht.boundingSphere.center)),ft.applyMatrix4(N.matrixWorld).applyMatrix4(dt)),Array.isArray(qt)){let Xt=Ht.groups;for(let ee=0,ie=Xt.length;ee<ie;ee++){let Kt=Xt[ee],fe=qt[Kt.materialIndex];fe&&fe.visible&&g.push(N,Ht,fe,ct,ft.z,Kt)}}else qt.visible&&g.push(N,Ht,qt,ct,ft.z,null)}}let Ct=N.children;for(let Ht=0,qt=Ct.length;Ht<qt;Ht++)he(Ct[Ht],j,ct,ht)}function Se(N,j,ct,ht){let et=N.opaque,Ct=N.transmissive,Ht=N.transparent;f.setupLightsView(ct),at===!0&&At.setGlobalState(_.clippingPlanes,ct),ht&&Lt.viewport(L.copy(ht)),et.length>0&&Ge(et,j,ct),Ct.length>0&&Ge(Ct,j,ct),Ht.length>0&&Ge(Ht,j,ct),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Me(N,j,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ht.id]===void 0&&(f.state.transmissionRenderTarget[ht.id]=new xi(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?Dn:oi,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Ct=f.state.transmissionRenderTarget[ht.id],Ht=ht.viewport||L;Ct.setSize(Ht.z*_.transmissionResolutionScale,Ht.w*_.transmissionResolutionScale);let qt=_.getRenderTarget(),Xt=_.getActiveCubeFace(),ee=_.getActiveMipmapLevel();_.setRenderTarget(Ct),_.getClearColor(z),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),lt&&Ot.render(ct);let ie=_.toneMapping;_.toneMapping=Ds;let Kt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),f.setupLightsView(ht),at===!0&&At.setGlobalState(_.clippingPlanes,ht),Ge(N,ct,ht),Jt.updateMultisampleRenderTarget(Ct),Jt.updateRenderTargetMipmap(Ct),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Re=0,We=j.length;Re<We;Re++){let Le=j[Re],Pe=Le.object,jt=Le.geometry,Oe=Le.material,ye=Le.group;if(Oe.side===Te&&Pe.layers.test(ht.layers)){let jn=Oe.side;Oe.side=gn,Oe.needsUpdate=!0,Rn(Pe,ct,ht,jt,Oe,ye),Oe.side=jn,Oe.needsUpdate=!0,fe=!0}}fe===!0&&(Jt.updateMultisampleRenderTarget(Ct),Jt.updateRenderTargetMipmap(Ct))}_.setRenderTarget(qt,Xt,ee),_.setClearColor(z,Z),Kt!==void 0&&(ht.viewport=Kt),_.toneMapping=ie}function Ge(N,j,ct){let ht=j.isScene===!0?j.overrideMaterial:null;for(let et=0,Ct=N.length;et<Ct;et++){let Ht=N[et],qt=Ht.object,Xt=Ht.geometry,ee=Ht.group,ie=Ht.material;ie.allowOverride===!0&&ht!==null&&(ie=ht),qt.layers.test(ct.layers)&&Rn(qt,j,ct,Xt,ie,ee)}}function Rn(N,j,ct,ht,et,Ct){N.onBeforeRender(_,j,ct,ht,et,Ct),N.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),et.onBeforeRender(_,j,ct,ht,N,Ct),et.transparent===!0&&et.side===Te&&et.forceSinglePass===!1?(et.side=gn,et.needsUpdate=!0,_.renderBufferDirect(ct,j,ht,et,N,Ct),et.side=Es,et.needsUpdate=!0,_.renderBufferDirect(ct,j,ht,et,N,Ct),et.side=Te):_.renderBufferDirect(ct,j,ht,et,N,Ct),N.onAfterRender(_,j,ct,ht,et,Ct)}function Ki(N,j,ct){j.isScene!==!0&&(j=Ft);let ht=Dt.get(N),et=f.state.lights,Ct=f.state.shadowsArray,Ht=et.state.version,qt=rt.getParameters(N,et.state,Ct,j,ct),Xt=rt.getProgramCacheKey(qt),ee=ht.programs;ht.environment=N.isMeshStandardMaterial?j.environment:null,ht.fog=j.fog,ht.envMap=(N.isMeshStandardMaterial?le:ne).get(N.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,ee===void 0&&(N.addEventListener("dispose",G),ee=new Map,ht.programs=ee);let ie=ee.get(Xt);if(ie!==void 0){if(ht.currentProgram===ie&&ht.lightsStateVersion===Ht)return oa(N,qt),ie}else qt.uniforms=rt.getUniforms(N),N.onBeforeCompile(qt,_),ie=rt.acquireProgram(qt,Xt),ee.set(Xt,ie),ht.uniforms=qt.uniforms;let Kt=ht.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Kt.clippingPlanes=At.uniform),oa(N,qt),ht.needsLights=ao(N),ht.lightsStateVersion=Ht,ht.needsLights&&(Kt.ambientLightColor.value=et.state.ambient,Kt.lightProbe.value=et.state.probe,Kt.directionalLights.value=et.state.directional,Kt.directionalLightShadows.value=et.state.directionalShadow,Kt.spotLights.value=et.state.spot,Kt.spotLightShadows.value=et.state.spotShadow,Kt.rectAreaLights.value=et.state.rectArea,Kt.ltc_1.value=et.state.rectAreaLTC1,Kt.ltc_2.value=et.state.rectAreaLTC2,Kt.pointLights.value=et.state.point,Kt.pointLightShadows.value=et.state.pointShadow,Kt.hemisphereLights.value=et.state.hemi,Kt.directionalShadowMap.value=et.state.directionalShadowMap,Kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Kt.spotShadowMap.value=et.state.spotShadowMap,Kt.spotLightMatrix.value=et.state.spotLightMatrix,Kt.spotLightMap.value=et.state.spotLightMap,Kt.pointShadowMap.value=et.state.pointShadowMap,Kt.pointShadowMatrix.value=et.state.pointShadowMatrix),ht.currentProgram=ie,ht.uniformsList=null,ie}function fi(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Wo.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function oa(N,j){let ct=Dt.get(N);ct.outputColorSpace=j.outputColorSpace,ct.batching=j.batching,ct.batchingColor=j.batchingColor,ct.instancing=j.instancing,ct.instancingColor=j.instancingColor,ct.instancingMorph=j.instancingMorph,ct.skinning=j.skinning,ct.morphTargets=j.morphTargets,ct.morphNormals=j.morphNormals,ct.morphColors=j.morphColors,ct.morphTargetsCount=j.morphTargetsCount,ct.numClippingPlanes=j.numClippingPlanes,ct.numIntersection=j.numClipIntersection,ct.vertexAlphas=j.vertexAlphas,ct.vertexTangents=j.vertexTangents,ct.toneMapping=j.toneMapping}function ll(N,j,ct,ht,et){j.isScene!==!0&&(j=Ft),Jt.resetTextureUnits();let Ct=j.fog,Ht=ht.isMeshStandardMaterial?j.environment:null,qt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:As,Xt=(ht.isMeshStandardMaterial?le:ne).get(ht.envMap||Ht),ee=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ie=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Kt=!!ct.morphAttributes.position,fe=!!ct.morphAttributes.normal,Re=!!ct.morphAttributes.color,We=Ds;ht.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(We=_.toneMapping);let Le=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Pe=Le!==void 0?Le.length:0,jt=Dt.get(ht),Oe=f.state.lights;if(at===!0&&(st===!0||N!==b)){let Cn=N===b&&ht.id===v;At.setState(ht,N,Cn)}let ye=!1;ht.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Oe.state.version||jt.outputColorSpace!==qt||et.isBatchedMesh&&jt.batching===!1||!et.isBatchedMesh&&jt.batching===!0||et.isBatchedMesh&&jt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&jt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&jt.instancing===!1||!et.isInstancedMesh&&jt.instancing===!0||et.isSkinnedMesh&&jt.skinning===!1||!et.isSkinnedMesh&&jt.skinning===!0||et.isInstancedMesh&&jt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&jt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&jt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&jt.instancingMorph===!1&&et.morphTexture!==null||jt.envMap!==Xt||ht.fog===!0&&jt.fog!==Ct||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==At.numPlanes||jt.numIntersection!==At.numIntersection)||jt.vertexAlphas!==ee||jt.vertexTangents!==ie||jt.morphTargets!==Kt||jt.morphNormals!==fe||jt.morphColors!==Re||jt.toneMapping!==We||jt.morphTargetsCount!==Pe)&&(ye=!0):(ye=!0,jt.__version=ht.version);let jn=jt.currentProgram;ye===!0&&(jn=Ki(ht,j,et));let lo=!1,ti=!1,aa=!1,ze=jn.getUniforms(),pi=jt.uniforms;if(Lt.useProgram(jn.program)&&(lo=!0,ti=!0,aa=!0),ht.id!==v&&(v=ht.id,ti=!0),lo||b!==N){Lt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ze.setValue(k,"projectionMatrix",N.projectionMatrix),ze.setValue(k,"viewMatrix",N.matrixWorldInverse);let On=ze.map.cameraPosition;On!==void 0&&On.setValue(k,_t.setFromMatrixPosition(N.matrixWorld)),Ut.logarithmicDepthBuffer&&ze.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ze.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,ti=!0,aa=!0)}if(et.isSkinnedMesh){ze.setOptional(k,et,"bindMatrix"),ze.setOptional(k,et,"bindMatrixInverse");let Cn=et.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),ze.setValue(k,"boneTexture",Cn.boneTexture,Jt))}et.isBatchedMesh&&(ze.setOptional(k,et,"batchingTexture"),ze.setValue(k,"batchingTexture",et._matricesTexture,Jt),ze.setOptional(k,et,"batchingIdTexture"),ze.setValue(k,"batchingIdTexture",et._indirectTexture,Jt),ze.setOptional(k,et,"batchingColorTexture"),et._colorsTexture!==null&&ze.setValue(k,"batchingColorTexture",et._colorsTexture,Jt));let mi=ct.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Et.update(et,ct,jn),(ti||jt.receiveShadow!==et.receiveShadow)&&(jt.receiveShadow=et.receiveShadow,ze.setValue(k,"receiveShadow",et.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(pi.envMap.value=Xt,pi.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&j.environment!==null&&(pi.envMapIntensity.value=j.environmentIntensity),ti&&(ze.setValue(k,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&Xh(pi,aa),Ct&&ht.fog===!0&&wt.refreshFogUniforms(pi,Ct),wt.refreshMaterialUniforms(pi,ht,H,$,f.state.transmissionRenderTarget[N.id]),Wo.upload(k,fi(jt),pi,Jt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Wo.upload(k,fi(jt),pi,Jt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ze.setValue(k,"center",et.center),ze.setValue(k,"modelViewMatrix",et.modelViewMatrix),ze.setValue(k,"normalMatrix",et.normalMatrix),ze.setValue(k,"modelMatrix",et.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Cn=ht.uniformsGroups;for(let On=0,$h=Cn.length;On<$h;On++){let br=Cn[On];q.update(br,jn),q.bind(br,jn)}}return jn}function Xh(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function ao(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,j,ct){let ht=Dt.get(N);ht.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Dt.get(N.texture).__webglTexture=j,Dt.get(N.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ct,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let ct=Dt.get(N);ct.__webglFramebuffer=j,ct.__useDefaultFramebuffer=j===void 0};let Li=k.createFramebuffer();this.setRenderTarget=function(N,j=0,ct=0){A=N,T=j,I=ct;let ht=!0,et=null,Ct=!1,Ht=!1;if(N){let Xt=Dt.get(N);if(Xt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(k.FRAMEBUFFER,null),ht=!1;else if(Xt.__webglFramebuffer===void 0)Jt.setupRenderTarget(N);else if(Xt.__hasExternalTextures)Jt.rebindTextures(N,Dt.get(N.texture).__webglTexture,Dt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Kt=N.depthTexture;if(Xt.__boundDepthTexture!==Kt){if(Kt!==null&&Dt.has(Kt)&&(N.width!==Kt.image.width||N.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(N)}}let ee=N.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ht=!0);let ie=Dt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ie[j])?et=ie[j][ct]:et=ie[j],Ct=!0):N.samples>0&&Jt.useMultisampledRTT(N)===!1?et=Dt.get(N).__webglMultisampledFramebuffer:Array.isArray(ie)?et=ie[ct]:et=ie,L.copy(N.viewport),C.copy(N.scissor),B=N.scissorTest}else L.copy(Mt).multiplyScalar(H).floor(),C.copy(St).multiplyScalar(H).floor(),B=It;if(ct!==0&&(et=Li),Lt.bindFramebuffer(k.FRAMEBUFFER,et)&&ht&&Lt.drawBuffers(N,et),Lt.viewport(L),Lt.scissor(C),Lt.setScissorTest(B),Ct){let Xt=Dt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Xt.__webglTexture,ct)}else if(Ht){let Xt=j;for(let ee=0;ee<N.textures.length;ee++){let ie=Dt.get(N.textures[ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ee,ie.__webglTexture,ct,Xt)}}else if(N!==null&&ct!==0){let Xt=Dt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xt.__webglTexture,ct)}v=-1},this.readRenderTargetPixels=function(N,j,ct,ht,et,Ct,Ht,qt=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Dt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ht!==void 0&&(Xt=Xt[Ht]),Xt){Lt.bindFramebuffer(k.FRAMEBUFFER,Xt);try{let ee=N.textures[qt],ie=ee.format,Kt=ee.type;if(!Ut.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-ht&&ct>=0&&ct<=N.height-et&&(N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qt),k.readPixels(j,ct,ht,et,F.convert(ie),F.convert(Kt),Ct))}finally{let ee=A!==null?Dt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(N,j,ct,ht,et,Ct,Ht,qt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Dt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ht!==void 0&&(Xt=Xt[Ht]),Xt)if(j>=0&&j<=N.width-ht&&ct>=0&&ct<=N.height-et){Lt.bindFramebuffer(k.FRAMEBUFFER,Xt);let ee=N.textures[qt],ie=ee.format,Kt=ee.type;if(!Ut.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.bufferData(k.PIXEL_PACK_BUFFER,Ct.byteLength,k.STREAM_READ),N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qt),k.readPixels(j,ct,ht,et,F.convert(ie),F.convert(Kt),0);let Re=A!==null?Dt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,Re);let We=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await E0(k,We,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ct),k.deleteBuffer(fe),k.deleteSync(We),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,ct=0){let ht=Math.pow(2,-ct),et=Math.floor(N.image.width*ht),Ct=Math.floor(N.image.height*ht),Ht=j!==null?j.x:0,qt=j!==null?j.y:0;Jt.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,ct,0,0,Ht,qt,et,Ct),Lt.unbindTexture()};let cl=k.createFramebuffer(),hl=k.createFramebuffer();this.copyTextureToTexture=function(N,j,ct=null,ht=null,et=0,Ct=null){Ct===null&&(et!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=et,et=0):Ct=0);let Ht,qt,Xt,ee,ie,Kt,fe,Re,We,Le=N.isCompressedTexture?N.mipmaps[Ct]:N.image;if(ct!==null)Ht=ct.max.x-ct.min.x,qt=ct.max.y-ct.min.y,Xt=ct.isBox3?ct.max.z-ct.min.z:1,ee=ct.min.x,ie=ct.min.y,Kt=ct.isBox3?ct.min.z:0;else{let mi=Math.pow(2,-et);Ht=Math.floor(Le.width*mi),qt=Math.floor(Le.height*mi),N.isDataArrayTexture?Xt=Le.depth:N.isData3DTexture?Xt=Math.floor(Le.depth*mi):Xt=1,ee=0,ie=0,Kt=0}ht!==null?(fe=ht.x,Re=ht.y,We=ht.z):(fe=0,Re=0,We=0);let Pe=F.convert(j.format),jt=F.convert(j.type),Oe;j.isData3DTexture?(Jt.setTexture3D(j,0),Oe=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Jt.setTexture2DArray(j,0),Oe=k.TEXTURE_2D_ARRAY):(Jt.setTexture2D(j,0),Oe=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let ye=k.getParameter(k.UNPACK_ROW_LENGTH),jn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),lo=k.getParameter(k.UNPACK_SKIP_PIXELS),ti=k.getParameter(k.UNPACK_SKIP_ROWS),aa=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Le.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Le.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ee),k.pixelStorei(k.UNPACK_SKIP_ROWS,ie),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let ze=N.isDataArrayTexture||N.isData3DTexture,pi=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let mi=Dt.get(N),Cn=Dt.get(j),On=Dt.get(mi.__renderTarget),$h=Dt.get(Cn.__renderTarget);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,On.__webglFramebuffer),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,$h.__webglFramebuffer);for(let br=0;br<Xt;br++)ze&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,et,Kt+br),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(j).__webglTexture,Ct,We+br)),k.blitFramebuffer(ee,ie,Ht,qt,fe,Re,Ht,qt,k.DEPTH_BUFFER_BIT,k.NEAREST);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(et!==0||N.isRenderTargetTexture||Dt.has(N)){let mi=Dt.get(N),Cn=Dt.get(j);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,cl),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,hl);for(let On=0;On<Xt;On++)ze?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mi.__webglTexture,et,Kt+On):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mi.__webglTexture,et),pi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Cn.__webglTexture,Ct,We+On):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Cn.__webglTexture,Ct),et!==0?k.blitFramebuffer(ee,ie,Ht,qt,fe,Re,Ht,qt,k.COLOR_BUFFER_BIT,k.NEAREST):pi?k.copyTexSubImage3D(Oe,Ct,fe,Re,We+On,ee,ie,Ht,qt):k.copyTexSubImage2D(Oe,Ct,fe,Re,ee,ie,Ht,qt);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pi?N.isDataTexture||N.isData3DTexture?k.texSubImage3D(Oe,Ct,fe,Re,We,Ht,qt,Xt,Pe,jt,Le.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Oe,Ct,fe,Re,We,Ht,qt,Xt,Pe,Le.data):k.texSubImage3D(Oe,Ct,fe,Re,We,Ht,qt,Xt,Pe,jt,Le):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ct,fe,Re,Ht,qt,Pe,jt,Le.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ct,fe,Re,Le.width,Le.height,Pe,Le.data):k.texSubImage2D(k.TEXTURE_2D,Ct,fe,Re,Ht,qt,Pe,jt,Le);k.pixelStorei(k.UNPACK_ROW_LENGTH,ye),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,lo),k.pixelStorei(k.UNPACK_SKIP_ROWS,ti),k.pixelStorei(k.UNPACK_SKIP_IMAGES,aa),Ct===0&&j.generateMipmaps&&k.generateMipmap(Oe),Lt.unbindTexture()},this.copyTextureToTexture3D=function(N,j,ct=null,ht=null,et=0){return Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,j,ct,ht,et)},this.initRenderTarget=function(N){Dt.get(N).__webglFramebuffer===void 0&&Jt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Jt.setTextureCube(N,0):N.isData3DTexture?Jt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Jt.setTexture2DArray(N,0):Jt.setTexture2D(N,0),Lt.unbindTexture()},this.resetState=function(){T=0,I=0,A=null,Lt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var gd=new WeakMap,dh=(n,t)=>{let e=n%t;return e<0?(e+t)%t:e||0};function dr(n,t){let{length:e,points:i,step:s}=n;if(!i.length||!e)return null;t=dh(t,e);let r=t/s,o=Math.min(Math.floor(r),i.length-1),a=i[o],c=i[(o+1)%i.length],l=r-o,u=a.tx+(c.tx-a.tx)*l,h=a.tz+(c.tz-a.tz)*l,d=Math.hypot(u,h)||1;return{x:a.x+(c.x-a.x)*l,z:a.z+(c.z-a.z)*l,tx:u/d,tz:h/d,s:t}}function sp(n){let t=n.length,e=Math.max(0,n.findIndex((s,r)=>s!==n[(r+t-1)%t])),i=[];for(let s=e;s<e+t;){let r=s,o=n[s%t];for(;s<e+t&&n[s%t]===o;)s++;i.push({start:r,end:s,value:o})}return i}function w_(n){let{length:t,points:e,step:i}=n,s=e.length,r=[],o=0;if(n.error||!t||!s)return{length:t,turns:r,longestStraight:o};let a=Math.max(1,Math.round(7.5/i)),c=e.map((u,h)=>{let d=0;for(let p=1-a;p<a;++p)d+=(a-Math.abs(p))*e[dh(h+p,s)].k;return d/(a*a)}),l=c.map(u=>Math.abs(u)<1/85?0:Math.sign(u));for(let{start:u,end:h,value:d}of sp(l)){if(d||(h-u)*i>12)continue;let p=l[(u+s-1)%s];if(p===l[h%s])for(let m=u;m<h;++m)l[m%s]=p}for(let{start:u,end:h,value:d}of sp(l)){let p=(h-u)*i;if(!d){o=Math.max(o,p);continue}let m=(f,M)=>{let S=0;for(let _=f;_<M;++_)S+=c[_%s];return Math.abs(S)*i*180/Math.PI},x=m(u,h);if(x<22)continue;let g=h-u===s?4:Math.max(1,Math.round(Math.min(p/67,x/90)));for(let f=0;f<g;++f){let M=u+Math.round((h-u)*f/g),S=u+Math.round((h-u)*(f+1)/g),_=0,E=M;for(let A=M;A<S;++A){let v=(A-M+.5)/(S-M),b=Math.min(1,8*v,8*(1-v)),L=Math.abs(c[A%s])*(.1+v*(1-v))*b;L>_&&(_=L,E=A)}let T=e[E%s],I=E-E%s;r.push({s:T.s,x:T.x,z:T.z,start:(M-.5-I)*i,end:(S-.5-I)*i,direction:d>0?"right":"left",angle:m(M,S),radius:1/Math.abs(c[E%s])})}}return r.sort((u,h)=>u.s-h.s),r.forEach((u,h)=>{u.id=h+1,u.label="T"+String(u.id).padStart(2,"0")}),{length:t,turns:r,longestStraight:o}}function $r(n){return gd.has(n)||gd.set(n,w_(n)),gd.get(n)}function fh({length:n,turns:t},e){if(!t.length)return null;let i=dh(e,n),s=t.find(r=>r.s>=i)||t[0];return{turn:s,distance:dh(s.s-i,n)}}function rp(n,t,e,i,s,r){let o=[],a=[],c=[],l=Math.max(2,Math.ceil((e-t)*5));for(let p=0;p<=l;p++){let m=p/l,x=dr(n,t+(e-t)*m);for(let f of[i,s])o.push(x.x-f*x.tz,.014,x.z+f*x.tx);a.push(0,m,1,m);let g=2*p;p<l&&c.push(g,g+1,g+2,g+2,g+1,g+3)}let u=new Ce;u.setAttribute("position",new Qt(o,3)),u.setAttribute("uv",new Qt(a,2)),u.setIndex(c),u.computeVertexNormals();let h=new tn({map:r,transparent:!0,depthWrite:!1,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-1.8,polygonOffsetUnits:-1,opacity:.94}),d=new pe(u,h);return d.receiveShadow=!0,d}function op(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new yi(i);return s.colorSpace=Ne,s.anisotropy=8,s}function ap(n,t){let e=t.start+t.length,i=n.width/2-.27,s=t.turn.direction==="left"?-1:1,r=new Qe,o=op(1024,128,l=>{l.fillStyle="#101923",l.fillRect(0,0,1024,128),l.fillStyle="#e7ff69",l.fillRect(0,0,1024,12),l.fillRect(0,116,1024,12),l.fillStyle="#f2f4ef";for(let u=0;u<24;u++)l.fillRect(u*1024/24,20+u%2*44,1024/24,44)});r.add(rp(n,e-.36,e+.36,-i,i,o));let a=op(256,512,l=>{l.fillStyle="#101923",l.fillRect(0,0,256,512),l.fillStyle="#ddff50",l.fillRect(0,0,256,17),l.fillRect(0,495,256,17),l.textAlign="center",l.font="italic 900 105px Arial",l.fillText(t.turn.label,124,238,220);for(let u of[300,392])l.beginPath(),l.moveTo(35,u+33),l.lineTo(128,u-13),l.lineTo(221,u+33),l.strokeStyle="#fafbf5",l.lineWidth=28,l.stroke()}),c=s*(i-.58);return r.add(rp(n,t.turn.s-1.65,t.turn.s+1.65,c-.52,c+.52,a)),r}var ph=class extends Fa{constructor(t){super(t),this.type=Dn}parse(t){let o=function(A,v){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(v||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(v||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(v||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(v||""))}},h=function(A,v,b){v=v||1024;let C=A.pos,B=-1,z=0,Z="",X=String.fromCharCode.apply(null,new Uint16Array(A.subarray(C,C+128)));for(;0>(B=X.indexOf(`
`))&&z<v&&C<A.byteLength;)Z+=X,z+=X.length,C+=128,X+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(C,C+128)));return-1<B?(b!==!1&&(A.pos+=z+B+1),Z+X.slice(0,B)):!1},d=function(A){let v=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,z={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},Z,X;for((A.pos>=A.byteLength||!(Z=h(A)))&&o(1,"no header found"),(X=Z.match(v))||o(3,"bad initial token"),z.valid|=1,z.programtype=X[1],z.string+=Z+`
`;Z=h(A),Z!==!1;){if(z.string+=Z+`
`,Z.charAt(0)==="#"){z.comments+=Z+`
`;continue}if((X=Z.match(b))&&(z.gamma=parseFloat(X[1])),(X=Z.match(L))&&(z.exposure=parseFloat(X[1])),(X=Z.match(C))&&(z.valid|=2,z.format=X[1]),(X=Z.match(B))&&(z.valid|=4,z.height=parseInt(X[1],10),z.width=parseInt(X[2],10)),z.valid&2&&z.valid&4)break}return z.valid&2||o(3,"missing format specifier"),z.valid&4||o(3,"missing image size specifier"),z},p=function(A,v,b){let L=v;if(L<8||L>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);L!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");let C=new Uint8Array(4*v*b);C.length||o(4,"unable to allocate buffer space");let B=0,z=0,Z=4*L,X=new Uint8Array(4),$=new Uint8Array(Z),H=b;for(;H>0&&z<A.byteLength;){z+4>A.byteLength&&o(1),X[0]=A[z++],X[1]=A[z++],X[2]=A[z++],X[3]=A[z++],(X[0]!=2||X[1]!=2||(X[2]<<8|X[3])!=L)&&o(3,"bad rgbe scanline format");let tt=0,it;for(;tt<Z&&z<A.byteLength;){it=A[z++];let St=it>128;if(St&&(it-=128),(it===0||tt+it>Z)&&o(3,"bad scanline data"),St){let It=A[z++];for(let Nt=0;Nt<it;Nt++)$[tt++]=It}else $.set(A.subarray(z,z+it),tt),tt+=it,z+=it}let Mt=L;for(let St=0;St<Mt;St++){let It=0;C[B]=$[St+It],It+=L,C[B+1]=$[St+It],It+=L,C[B+2]=$[St+It],It+=L,C[B+3]=$[St+It],B+=4}H--}return C},m=function(A,v,b,L){let C=A[v+3],B=Math.pow(2,C-128)/255;b[L+0]=A[v+0]*B,b[L+1]=A[v+1]*B,b[L+2]=A[v+2]*B,b[L+3]=1},x=function(A,v,b,L){let C=A[v+3],B=Math.pow(2,C-128)/255;b[L+0]=rr.toHalfFloat(Math.min(A[v+0]*B,65504)),b[L+1]=rr.toHalfFloat(Math.min(A[v+1]*B,65504)),b[L+2]=rr.toHalfFloat(Math.min(A[v+2]*B,65504)),b[L+3]=rr.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let f=d(g),M=f.width,S=f.height,_=p(g.subarray(g.pos),M,S),E,T,I;switch(this.type){case Ln:I=_.length/4;let A=new Float32Array(I*4);for(let b=0;b<I;b++)m(_,b*4,A,b*4);E=A,T=Ln;break;case Dn:I=_.length/4;let v=new Uint16Array(I*4);for(let b=0;b<I;b++)x(_,b*4,v,b*4);E=v,T=Dn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:S,data:E,header:f.string,gamma:f.gamma,exposure:f.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,i,s){function r(o,a){switch(o.type){case Ln:case Dn:o.colorSpace=As,o.minFilter=Fe,o.magFilter=Fe,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,i,s)}};var lp=apexScene.sky;var xd=153*Math.PI/180,cp=16.4*Math.PI/180,fr=new Y(Math.cos(xd),Math.tan(cp),Math.sin(xd)).normalize();function hp(n,t){let e=document.body.hasAttribute("data-handset"),i=!e||n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),{data:s,width:r,height:o}=new ph().parse(lp.buffer),a=new Oi(s,r,o,Gn,Dn);a.wrapS=zn,a.flipY=!0,a.magFilter=Fe,a.minFilter=i?ri:Fe,a.generateMipmaps=i,a.needsUpdate=!0;let c=new Pn({side:gn,depthWrite:!1,uniforms:{pano:{value:a},sun:{value:fr},probe:{value:!1},offset:{value:1228.5/2048-xd/(2*Math.PI)},lift:{value:Math.tan((.5-296.5/1024)*Math.PI)/Math.tan(cp)}},vertexShader:`varying vec3 dir;
      void main(){ dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D pano;
      uniform vec3 sun;
      uniform float offset,lift;
      uniform bool probe;
      varying vec3 dir;
      void main(){
        vec3 r=normalize(dir);
        vec3 p=normalize(vec3(r.x,r.y*lift,r.z));
        vec2 uv=vec2(atan(p.z,p.x)*.159154943+offset,.5+asin(clamp(p.y,-1.,1.))*.318309886);
        vec3 hdr=textureLod(pano,uv,probe?1.6:0.35).rgb;
        float cosA=max(dot(r,sun),0.);
        vec3 col;
        if(probe){
          // Suppress the hot solar disc: direct light is calculated separately.
          vec3 sky=min(hdr*vec3(1.04,1.18,1.33),vec3(2.5));
          vec3 earth=mix(vec3(.11,.104,.105),vec3(.074,.089,.065),smoothstep(-.52,-.05,r.y));
          col=mix(earth,sky,smoothstep(-.01,.07,r.y));
        }else{
          vec3 sky=hdr*vec3(1.53,1.90,2.45);
          sky*=1.35/(1.+.49*max(sky.r,max(sky.g,sky.b)));
          sky=mix(sky,vec3(1.35,1.53,1.82),.72*(1.-smoothstep(-.016,.14,r.y)));
          col=sky+vec3(1.,.97,.93)*(.30*pow(cosA,12.)+1.06*pow(cosA,155.)+5.*pow(cosA,3300.)+35.*pow(cosA,51000.));
        }
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=new pe(new zi(620,48,24),c);l.renderOrder=1e3;let u=new Lr;u.add(l);let h=()=>{if(!i)return;let p=new ur(n);c.uniforms.probe.value=!0;let m=e?64:128;t.environment=p.fromScene(u,0,.1,1e3,{size:m}).texture,p.dispose(),c.uniforms.probe.value=!1};h();let d=new pe(l.geometry,c);return d.renderOrder=1e3,t.add(d),n.domElement.addEventListener("webglcontextrestored",h),d}var mh=class{constructor(){this.material=new Pn({uniforms:{image:{value:null},zBuffer:{value:null},clip:{value:new Wt},resolution:{value:new Wt},focus:{value:4},flare:{value:new Y},motion:{value:0},origin:{value:new Wt}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D image,zBuffer;
      uniform vec2 clip,resolution,origin;
      uniform vec3 flare;
      uniform float focus,motion;
      varying vec2 vUv;
      float linearZ(vec2 uv){
        float a=clip.x,b=clip.y;
        return a*b/(b-textureLod(zBuffer,uv,0.).r*(b-a));
      }
      float obscurance(vec2 uv,float z) {
        // Symmetric taps reject slopes. Radius and falloff are in metres.
        if (z>29.) return 1.;
        float radius=clamp(.056*resolution.y/z,2.,.027*resolution.y);
        float span=clamp(.12*z,.055,.72);
        vec2 stepUV=vec2(.89,.456);
        float occlusion=0.;
        for(int i=0;i<6;i++){
          vec2 delta=stepUV*radius*(.18+.158*float(i))/resolution;
          vec2 gap=(z-vec2(linearZ(uv+delta),linearZ(uv-delta)))/span;
          vec2 weight=1.-smoothstep(vec2(.26),vec2(1.),abs(gap));
          vec2 side=weight*clamp(gap*6.,-1.,1.);
          occlusion+=max(0.,side.x+side.y-.046);
          stepUV=mat2(-.73737,-.67549,.67549,-.73737)*stepUV;
        }
        return 1.-min(.42,.074*occlusion)*(1.-smoothstep(14.,29.,z));
      }
      vec3 shoulder(vec3 c){
        // Keep a linear midrange, then compress in proportion to peak light.
        float v=max(max(c.r,c.g),c.b);
        if(v<.57)return c;
        float peak=1.-.1849/(v-.14);
        return mix(c*(peak/v),vec3(peak),.75*(1.-exp(-.32*(v-peak))));
      }
      void main(){
        float z=linearZ(vUv);
        float blur=focus>0.?smoothstep(.85,7.1,z-focus)*resolution.y*.0062:0.;
        vec3 col=texture2D(image,vUv).rgb;
        if(blur>.35){
          vec2 ray=vec2(0.,1.);
          float wt=1.;
          for(int i=1;i<=24;i++){
            ray=mat2(-.73737,-.67549,.67549,-.73737)*ray;
            vec2 uv=vUv+ray*sqrt(float(i)/24.)*blur/resolution;
            float amount=smoothstep(.72,1.8,linearZ(uv)-focus);
            col+=amount*textureLod(image,uv,0.).rgb;
            wt+=amount;
          }
          col/=wt;
        }else if (motion>.0001 && z>1.55 && z<55.) {
          vec2 shift=(vUv-origin)*motion*smoothstep(1.55,4.,z)*(1.-smoothstep(9.,55.,z));
          vec3 sum=col;
          for(int i=1;i<=2;i++){
            sum+=texture2D(image,vUv+float(i)*shift).rgb;
            sum+=texture2D(image,vUv-float(i)*shift).rgb;
          }
          col=sum*.2;
        }
        col*=obscurance(vUv,z);
        if(flare.z>0.){
          vec2 diff=(vUv-flare.xy)*vec2(resolution.x/resolution.y,1.);
          float r=length(diff);
          float visible=smoothstep(55.,185.,linearZ(flare.xy));
          float haze=flare.z*mix(.18,1.,visible)*(.037*exp(-1.8*r)+.148*exp(-5.*r)+.68*exp(-13.*r));
          col+=vec3(1.,.91,.81)*haze*(.43+.57*smoothstep(.3,3.,z));
        }
        float lum=dot(col,vec3(.2126,.7152,.0722));
        col=mix(vec3(lum),col,.946);
        col*=mix(vec3(.90,.976,1.075),vec3(1.026,1.006,.987),smoothstep(.008,.42,lum));
        vec2 v=vUv-.5;
        // A little exposure compensation for the recessed cockpit.
        float cab = 1. - smoothstep(1.3,2.3,z);
        col*=(1.102-.26*dot(v,v))*(1.+.26*cab);
        if (focus>0.) col*=1.08;
        col+=vec3(.0018,.0031,.0060);
        col=shoulder(max(vec3(0.),col));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}),this.camera=new Br(-1,1,1,-1,0,2),this.screen=new pe(new wn(2,2),this.material),this.screen.frustumCulled=!1}dispose(){this.target&&(this.target.dispose(),this.target=null)}draw(t,e,i,s,r,o){let a=t.getDrawingBufferSize(new Wt);(!this.target||this.target.width!==a.x||this.target.height!==a.y)&&(this.dispose(),this.target=new xi(a.x,a.y,{depthTexture:new Dr(a.x,a.y),samples:Math.min(4,t.capabilities.maxSamples),type:t.extensions.has("EXT_color_buffer_float")?Dn:oi}));let c=this.material.uniforms;c.focus.value=s,c.clip.value.set(i.near,i.far),c.resolution.value.copy(a),c.image.value=this.target.texture,c.zBuffer.value=this.target.depthTexture;let l=i.getWorldDirection(new Y).dot(fr),u=i.position.clone().add(fr).project(i);c.flare.value.set(.5+.5*u.x,.5+.5*u.y,bi.smoothstep(l,.34,.84)),c.motion.value=o?bi.clamp((r-6)*18e-5,0,.0036):0,c.origin.value.set(.5,o?.72:.62),t.setRenderTarget(this.target),t.render(e,i),t.setRenderTarget(null),t.render(this.screen,this.camera)}};var qa=oe.lights_fragment_begin,vd=qa.indexOf("directionalLight = directionalLights[ i ];"),mp=qa.lastIndexOf("}",qa.indexOf("#pragma unroll_loop_end",vd)),up=qa.slice(vd,mp),dp=n=>`getShadow( directionalShadowMap[ ${n} ], directionalLightShadows[ ${n} ].shadowMapSize, directionalLightShadows[ ${n} ].shadowIntensity, directionalLightShadows[ ${n} ].shadowBias, directionalLightShadows[ ${n} ].shadowRadius, vDirectionalShadowCoord[ ${n} ] )`;if(vd<0||mp<0)throw new Error("Shadow shader needs Three.js r179");oe.lights_fragment_begin=qa.replace(up,`
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX < 2
    #if UNROLLED_LOOP_INDEX == 0
      directionalLight = directionalLights[ 0 ];
      getDirectionalLightInfo( directionalLight, directLight );
      if ( directLight.visible && receiveShadow ) {
        vec2 edge = abs(vDirectionalShadowCoord[ 0 ].xy - .5);
        float fade = smoothstep(.35,.485,max(edge.x,edge.y));
        float localShade = fade<1. ? ${dp(0)} : 1.;
        float distantShade = fade>0. ? ${dp(1)} : 1.;
        vec2 limits = abs(vDirectionalShadowCoord[ 1 ].xy - .5);
        distantShade = mix(distantShade,1.,smoothstep(.38,.49,max(limits.x,limits.y)));
        directLight.color *= mix(localShade,distantShade,fade);
      }
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    #endif
  #else
    ${up}
  #endif
`);var gp=new Y().crossVectors(new Y(0,1,0),fr).normalize(),T_=new Y().crossVectors(fr,gp);function fp(n,t,e,i,s,r){let o=new Or(16774892,6.15);o.castShadow=!0;let a=o.shadow;return a.mapSize.set(i,i),Object.assign(a.camera,{near:1,far:239,left:-t,right:t,bottom:-e,top:e}),a.camera.updateProjectionMatrix(),a.bias=s,a.normalBias=r,n.add(o,o.target),o}function pp(n,t){let e=n.target.position.copy(t),i=n.shadow;for(let[s,r]of[[gp,i.camera.right],[T_,i.camera.top]]){let o=2*r/i.mapSize.width,a=e.dot(s);e.addScaledVector(s,Math.round(a/o)*o-a)}n.position.copy(e).addScaledVector(fr,120)}var gh=class{constructor(t){this.close=fp(t,5.6,3.72,2048,-12e-6,.0026),this.far=fp(t,53,25,2048,-34e-5,.024)}update(t,e,i){if(this.far.visible=!i,pp(this.close,t),!i){let s=t.clone();e!==null&&(s.x+=Math.sin(e)*14,s.z-=Math.cos(e)*14),pp(this.far,s)}}};var{PI:xp,sin:sn,cos:Ya,abs:E_,pow:A_}=Math,xh=xp*2,yd=new WeakMap;function R_({mapTexture:n,scarlet:t,dark:e,graphite:i}){let o="#761619",a="#bd2522",c="#e6e0d4",l=n(1024,1024,h=>{h.fillStyle=e,h.fillRect(0,0,1024,1024);let d=(f,M)=>{let S=new Path2D(f);return h.fillStyle=M,h.fill(S),S},p=(f,M,S=1)=>{let _=new Path2D(f);h.save(),h.lineCap="round",h.lineJoin="round",h.strokeStyle="#1b0e1180",h.lineWidth=9*S,h.stroke(_),h.strokeStyle="#fff4e736",h.translate(0,-2*S),h.lineWidth=4*S,h.stroke(_),h.translate(0,2*S),h.strokeStyle=M,h.setLineDash([8*S,6*S]),h.lineWidth=2.7*S,h.stroke(_),h.restore()},m=h.createLinearGradient(200,20,830,410);m.addColorStop(0,o),m.addColorStop(.44,a),m.addColorStop(.76,t),m.addColorStop(1,"#841219"),d("M205 0H807L913 348L806 502H242L123 407Z",m),d("M137 12L391 6Q283 142 373 223Q489 365 422 516H154Z",o),d("M96 2L348 6Q244 149 349 243Q467 374 389 518H115Z",i),d("M78 3L318 9Q237 132 312 228Q411 354 351 512H57Z",e),d("M169 469C417 327 478 387 635 303S766 150 899 131L982 374L814 510L194 513Z","#272930"),d("M129 499C405 358 521 398 666 310S779 178 940 161L850 505Z",e),d("M138 440C364 310 510 391 653 241Q718 157 748 74L800 130C716 302 602 343 513 359Q323 382 150 466Z",c),d("M214 0H810L788 96Q723 158 612 112Q483 53 390 172L295 246L202 160Z",c),d("M214 0H810L769 51Q699 84 610 53Q482 13 349 153L256 220L230 142Z",t),p("M316 230Q412 354 351 490","#cb5649"),p("M394 174Q486 58 611 118Q723 164 788 103","#edbcaa"),p("M382 162Q484 40 614 104Q724 151 774 91","#a7a298"),p("M725 62Q689 187 617 249Q504 342 333 353","#f59479"),p("M196 460Q339 393 509 374Q678 350 758 215","#d8d4c9"),p("M181 480Q331 407 507 388Q687 363 775 225","#5f6062");let x=h.createLinearGradient(404,138,632,296);x.addColorStop(0,"#781613"),x.addColorStop(.55,"#9b211f"),x.addColorStop(1,"#6a1517"),d("M368 224Q487 94 612 144L682 166L673 206Q521 176 401 281Z",x),p("M375 226Q478 106 621 156L677 175","#d95643",.8);for(let f=0;f<5;f++){h.save(),h.translate(5*f,9*f);let M=new Path2D("M388 237Q492 127 623 168L661 179");h.strokeStyle="#5910118f",h.lineWidth=7,h.stroke(M),h.translate(0,-2),h.strokeStyle="#f0674a9a",h.lineWidth=3,h.stroke(M),h.restore()}d("M454 320L526 241L612 225L558 249L506 308Z",c),d("M522 304L568 254L608 241L570 290Z","#deab94");for(let f=0;f<3;f++)for(let M=0;M<4;M++)h.beginPath(),h.arc(407+12*f+6*M,274+M*12-f*5,3.3,0,xh),h.fillStyle="#521815",h.fill();function g(f,M,S,_,E){for(let T=0;T<S;T++)for(let I=0;I<_;I++)h.beginPath(),h.arc(f+T*E*4.2,M+(I+T%2/2)*E*4.6,E,0,xh),h.fillStyle="#77777b77",h.fill()}g(23,60,6,26,3.2),g(942,60,5,26,3.2);for(let f=0;f<2;f++)h.save(),h.translate(f*512,512),h.beginPath(),h.rect(0,0,512,512),h.clip(),h.fillStyle=e,h.fillRect(0,0,512,512),d("M72 55Q199 -9 346 49L479 463V512H53Z",i),d("M126 83Q264 18 375 97Q374 238 409 392L392 512H80Q123 397 128 282Z",f?a:t),d("M99 256Q120 206 132 114Q254 49 366 106L375 189Q286 113 167 172L138 274Z",f?c:o),f?(d("M177 172Q289 114 375 196L389 228Q291 179 264 220L169 301Z","#792520"),d("M177 177Q289 123 371 194L382 213Q287 166 251 207L167 276Z",i),p("M171 270L247 199Q292 163 374 204","#dfa48a",.86),d("M125 420Q204 355 271 280Q300 248 394 237L390 259Q305 273 277 317L176 458Z",o),p("M126 436Q200 372 275 287Q304 253 389 244","#ec8b7b")):(d("M140 123Q255 60 365 111L370 140Q290 99 175 145L140 231Z",c),d("M135 344Q219 303 384 336L394 419Q250 381 126 417Z",c),p("M144 355Q220 317 382 348","#a68d80"),p("M142 404Q237 369 386 408","#b49883")),p("M115 446Q144 334 139 115Q254 50 368 108Q372 236 400 400","#f5a389"),p("M106 419Q133 310 126 97Q260 26 380 98L418 415","#ada7a1"),g(17,63,4,20,3.7),g(453,63,3,20,3.7),h.restore()}),u=n(1024,1024,h=>{let d=l.image.getContext("2d"),p=d.getImageData(0,0,1024,1024),m=h.createImageData(1024,1024),x=38147;for(let g=0;g<1024;g++)for(let f=0;f<1024;f++){x=Math.imul(1664525,x)+1013904223>>>0;let M=(g*1024+f)*4,S=x/4294967296-.5,_=(f+(g>>1)&3)===0?1:-.33,E=p.data[M]/255,T=_*(g&1?1:-1),I=.907+S*.21+T*.1;for(let A=0;A<3;A++)p.data[M+A]*=I,m.data[M+A]=109+S*88+T*34+E*46;m.data[M+3]=255}d.putImageData(p,0,0),h.putImageData(m,0,0)});return u.colorSpace=ai,new tn({side:Te,vertexColors:!0,metalness:0,roughness:.93,map:l,bumpMap:u,bumpScale:32e-5})}function vp(n){let{hand:t,s:e,put:i,surface:s,fabric:r,pipe:o}=n;yd.has(r)||yd.set(r,R_(n));let a=yd.get(r);function c(M,S,_,E,T="#ffffff"){let I=s(M,S,(v,b)=>{let[L,C,B]=E(v,b);return[e*L*.001,C*.001,B*.001]}),A=I.attributes.uv;for(let v=0;v<A.count;v++){let b=.014+A.getX(v)*.972,L=.014+A.getY(v)*.972;A.setXY(v,_===0?b:(b+_-1)*.5,(L+(_===0?1:0))*.5)}i(t,I,T,a)}function l(M,S,_,E){let T=Array.from({length:S+1},(I,A)=>{let[v,b,L]=M(A/S);return[e*v*.001,b*.001,L*.001]});o(t,r,_,E*.001,T,S)}let u=[[-48,8,37,8,6],[-39,6,33,26,14],[-29,5,31,34,18],[-17,5,28,37,20],[-5,9,25,37,22],[7,11,22,35,23],[18,9,19,34,23],[29,6,17,33,23],[39,2,16,30,21],[47,-5,14,25,17],[52,-8,13,17,13],[55,-10,11,.2,.2]],h=Array.from({length:5},(M,S)=>new Mi(u.map((_,E)=>new Y(E,_[S],0)),!1,"catmullrom",.34)),d=new Map,p=M=>(d.has(M)||d.set(M,h.map(S=>S.getPoint(M).y)),d.get(M)),m=M=>Math.exp(-M*M);function x(M,S){let _=xh*(M-.5),[E,T,I,A,v]=p(S),b=sn(xp*S),L=m((S-.448)/.235),C=sn(65*S+3.4*sn(_)-.9*Ya(4*_))*.77+sn(44*S-3*sn(_*2))*.66,B=m((sn(_)-.64)/.46)*sn(E*.29-.4*Ya(_))*2.6,z=m((S-.55-.086*sn(_))/.022)*1.3,Z=m((S-.6-.092*sn(_))/.073)*.62*sn((S-.087*sn(_))*175),X=b*(L*C*1.22+B-z+Z+.61*sn(_*6+12*S)),$=(H,tt)=>Math.sign(H)*A_(E_(H),tt);return[T+(A+X)*$(sn(_),.89),E,I+(v+X)*$(Ya(_),.84)]}c(34,42,0,x),l(M=>x(.39+.256*M,.595+.164*sn(M*2.77)-.018*M),24,"#83191a",.49);function g(M,S,_,E){let T=new Mi(M.map(L=>new Y(...L)),!1,"catmullrom",.48),I=_?new Y(-1,-.2,0):new Y(0,1,0),A=new Map,v=L=>{if(A.has(L))return A.get(L);let C=T.getPoint(L),B=T.getTangent(L),z=new Y().crossVectors(B,I).normalize(),Z=new Y().crossVectors(z,B).normalize(),X=L*(S.length-1),$=Math.min(Math.floor(X),S.length-2),H=bi.lerp(S[$],S[$+1],X-$),tt={p:C,radial:z,side:Z,r:H};return A.set(L,tt),tt},b=(L,C)=>{let{p:B,radial:z,side:Z,r:X}=v(C),$=(L-.5)*xh,H=.64*sn(57*C+sn($)*1.35+E)*m((C-.49)/.24),tt=m((C-.39-.026*sn($))/.021)+.65*m((C-.67+.019*sn($))/.024),it=(X+H-tt)*(Ya($)>0?1.09:.91);return B.clone().addScaledVector(z,Ya($)*it).addScaledVector(Z,sn($)*X*.93).toArray()};c(_?20:14,_?24:18,_?2:1,b,E===3?"#dfcbc5":"#ffffff"),l(L=>b(_?.735:.725,.16+L*.72),15,_?"#772224":"#681915",.48)}[[42,-17,11.9],[21,-5.6,12.2],[.3,1.6,11.4],[-19,3.3,10.3]].forEach(([M,S,_],E)=>{let T=E===3?.92:1,I=[[14,0,19],[27,1,14],[32,1,4],[29,1,-11],[21,.6,-24],[9,0,-31],[-4,0,-32],[-16,-.5,-28],[-23,-1,-19],[-26,-1,-12],[-26,-1,-8]].map(([A,v,b])=>[S+T*A,M+v+(E-1.5)*.033*b,T*b]);g(I,[.36,.99,1,.95,1,.91,.88,.96,.9,.69,.018].map(A=>A*_),!1,E)}),g([[-8,-22,28],[-16,-13,31],[-22,-4,30],[-28,6,27],[-32,15,22],[-37,24,17],[-40,31,10],[-40,34,3],[-37,35,-4],[-34,34,-8]],[12.2,17.7,17,16,15.5,15.2,13.6,12,8.4,.2],!0,-1)}var{sin:Wn,cos:wi,abs:$o,PI:qr,exp:C_,sqrt:t3,max:Si,min:Yr}=Math,I_=qr*2,En=(n,t,e)=>new Y(n,t,e),P_=(n,t,e)=>n+(t-n)*e,Za=(n,t,e)=>bi.smoothstep(e,n,t),Xe=(n,t)=>C_(-((n/t)**2)),_h=(n,t)=>Math.sign(n)*$o(n)**t,_d=new Map,vh=new Map,yp;function L_(){let t=new Float32Array(65536),e=553860,i=()=>((e=Math.imul(1664525,e)+1013904223|0)>>>0)/4294967296,s=(c,l)=>(c&255)+(l&255)*256,r=Array.from({length:256},()=>i()-.5);for(let c=0;c<256*256;c++){let l=c%256,u=c>>8,h=wi(l*qr/2),d=wi(u*qr/2),p=Wn((l+u)*qr/8+.23);t[c]=(h+d)*.2+p*(h-d)*.27+(i()-.5)*.32+.2*(r[l]+r[u])}let o=new Uint8Array(256*256*4);for(let c=0;c<t.length;c++){let l=c%256,u=c>>8,h=En(t[s(l-1,u)]-t[s(l+1,u)],t[s(l,u-1)]-t[s(l,u+1)],1.85).normalize();o[4*c]=128+126*h.x,o[4*c+1]=128+126*h.y,o[4*c+2]=128+126*h.z,o[4*c+3]=255}let a=new Oi(o,256,256);return a.wrapS=a.wrapT=zn,a.minFilter=Ou,a.magFilter=Fe,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function D_(n,t,e,i,s,r,o,a){n.scale(t/1e3,e/1e3),n.fillStyle=i,n.fillRect(0,0,1e3,1e3);let c=(m,x)=>{n.fillStyle=x,n.fill(new Path2D(m))},l=(m,x,g,f=[])=>{n.lineWidth=g,n.strokeStyle=x,n.setLineDash(f),n.stroke(new Path2D(m))};return{fill:c,line:l,seam:(m,x,g=6)=>{l(m,"rgba(4,6,12,.56)",g+6),l(m,x||"rgba(255,255,255,.13)",g),l(m,"rgba(255,252,229,.65)",1.45,[3,2.1])},stitch:m=>{l(m,"rgba(0,0,0,.37)",4),l(m,"rgba(235,232,209,.7)",1.15,[3,2.25])},logo:(m,x,g,f=0,M=!1)=>{n.save(),n.translate(m,x),a<0&&n.scale(-1,1),n.rotate(f),n.scale(g/165,g/165*t/e),n.transform(1,0,-.19,1,0,0),n.fillStyle=s,n.fillRect(-80,-17,7,34),n.fillRect(-69,-17,3,34),n.fillStyle=r,n.font="italic 1000 44px Arial Black,Arial",n.textBaseline="middle",n.textAlign="center",n.fillText("APEX",6,2,129),M&&(n.font="700 11px Arial",n.fillText("M O T O R S P O R T",0,27,134)),n.restore()},grid:(m,x,g,f,M)=>{n.save(),n.beginPath(),n.rect(m,x,g,f),n.clip();for(let S=-f;S<g+f;S+=M)l("M"+(m+S)+" "+x+"l"+-f*e/t+" "+f,"rgba(5,9,13,.37)",3),l("M"+(m+S+1)+" "+x+"l"+-f*e/t+" "+f,"rgba(199,208,217,.29)",1,[3,1.7]);n.restore()}}}function U_(n,t,e,i,s,r){let o="#e8e9e2",a="#131821",c="#3c444d",[l,u,h,d]={body:[1536,768,11,5],arm:[1024,1536,4.1,7.7],leg:[896,1536,5,9],shoe:[640,640,3,2.6]}[n],p=n+r;if(yp!==e&&(yp=e,vh.clear()),!vh.has(p)){let S=i(l,u,_=>{let{fill:E,line:T,seam:I,stitch:A,logo:v,grid:b}=D_(_,l,u,"transparent",e,o,a,r);if(n==="body"){E("M0 790H1000V905H0Z",a),b(0,793,1e3,108,31);for(let B=0;B<2;B++)_.save(),B&&(_.translate(1e3,0),_.scale(-1,1)),E("M207 100 Q310 118 348 270 Q399 430 374 622 L351 832 L150 828 L177 297Z",a),E("M212 78 Q324 128 358 246 L402 566 L361 796 L332 799 Q398 451 324 241 Q276 138 194 129Z",e),I("M194 125Q306 134 337 271Q386 424 348 810",o,5),T("M336 815Q367 595 348 428",c,4),A("M397 647 Q415 442 362 231"),I("M138 534 Q175 317 110 76",e,13),A("M154 544 Q189 310 127 86"),_.restore();for(let B of[488,512])A("M"+B+" 100V825");T("M500 95V853",a,13),T("M500 95V853","#8e949d",2.6,[2.4,3.8]),E("M438 85H563L555 153H443Z",a),I("M444 140H553",e,7),E("M385 310H615V428H385Z",a),A("M388 314H612V424H388Z"),v(500,370,184);for(let B of[419,554])E("M"+B+" 230h39v39h-39Z",o),T("M"+(B+6)+" 239h28",e,9),T("M"+(B+6)+" 256h28",a,5);for(let B of[0,1e3])v(B,222,148,0,!0);I("M0 788H1000",e,8),A("M0 903H1000")}if(n==="arm"){E("M0 80H228Q390 382 212 751L119 913H0Z",a),E("M965 120H1000V944H824Q966 711 916 532Z",a),E("M200 25L355 32Q492 143 603 83L748 35L844 129Q670 217 464 179Q302 159 200 25Z",e),I("M292 117Q492 273 831 129",o,13),A("M255 113 Q483 309 838 143"),I("M349 150 C382 272 313 386 333 507 C346 619 407 718 390 835",e,15),A("M363 176 C397 272 329 390 350 507 C364 605 429 713 415 829"),I("M695 177 C640 357 727 431 627 651 Q586 739 655 823",o,5.3),T("M686 178 C623 346 716 431 614 651 Q574 740 644 823",e,13),E("M414 218H596Q603 218 603 224V289H412V219Z",a),A("M418 222H598V286H418Z"),v(510,250,161,0,!0),A("M252 397C479 349 558 380 677 450"),E("M268 427 Q442 387 540 437L559 528Q401 491 269 528Z","rgba(4,9,17,.28)"),A("M267 427 Q442 387 540 437L559 528Q401 491 269 528"),T("M722 525Q761 660 791 767",c,4),A("M731 533Q770 647 799 773"),E("M0 767 Q236 776 450 746 T1000 767V806Q728 767 511 784T0 806Z",e),I("M0 767 Q236 776 450 746 T1000 767",o,5.5),E("M0 804Q223 812 457 783T1000 804V1000H0Z",a),E("M0 797Q223 805 457 776T1000 797V870Q713 835 506 859T0 870Z","#dcdedb"),A("M0 804Q223 812 457 783T1000 804"),I("M0 873Q192 882 444 858T1000 873",e,10),E("M0 901H1000V1000H0Z","#191c20");for(let B=899;B<980;B+=5.6)T("M0 "+B+"H1000","#383c40",2.8);for(let B of[287,715])E("M"+B+" 875h134v65h-134Z",a),A("M"+(B+3)+" 879h128v57h-128Z"),v(B+67,905,114,qr);I("M0 963H1000",e,15),E("M0 971H1000V1000H0Z",e)}if(n==="leg"){E("M96 41L268 23Q407 440 255 1000H34Z",a),E("M284 0 L332 0 Q448 317 446 478 T317 984L252 1000Q392 732 387 519T284 0Z",e),I("M335 0Q450 304 450 477T321 1000",o,6),A("M349 0Q469 304 464 477T335 1000"),A("M654 0Q589 369 645 459Q705 589 639 1000"),E("M564 417 Q700 363 864 399L895 513 Q738 489 592 562Z","rgba(5,10,22,.26)"),A("M564 417 Q700 363 864 399L895 513 Q738 489 592 562Z");for(let B=0;B<4;B++)A("M605 "+(570+B*11)+"Q749 "+(503+B*11)+" 884 "+(523+B*11));v(528,658,155,qr/2,!0),E("M0 938H1000V1000H0Z",a),I("M0 943H1000",e,11)}if(n==="shoe"){E("M0 0H1000V178H0Z",a),E("M0 607L214 725Q279 702 416 561L491 491Q378 857 151 968L0 950Z",a),E("M0 266Q259 397 454 219Q560 667 210 775L0 642Z",o),I("M22 509 Q254 492 434 364",e,47),E("M598 0L594 550 Q749 707 900 550L925 0Z",a);for(let B=0;B<6;B++){let z=210+B*55;T("M575 "+z+"l329 41",c,27),T("M575 "+z+"l329 41",o,13),T("M575 "+(z+42)+"l329 -43",c,27),T("M575 "+(z+42)+"l329 -43",o,13)}A("M385 916Q497 741 655 728H963"),v(486,194,159)}_.setTransform(1,0,0,1,0,0);let L=38476,C=()=>((L=Math.imul(1664525,L)+1013904223|0)>>>0)/4294967296;for(let B=0;B<u;B+=2)_.fillStyle="rgba(15,12,16,"+(.035+C()*.065)+")",_.fillRect(0,B,l,1);_.setLineDash([]),_.lineWidth=.95,_.strokeStyle="rgba(255,255,255,.068)",_.beginPath();for(let B=-u;B<l;B+=3)_.moveTo(B,0),_.lineTo(B+u,u);_.stroke();for(let B=0;B<l*u/26;B++)_.fillStyle=C()>.6?"rgba(231,224,212,.092)":"rgba(0,3,10,.118)",_.fillRect(C()*l,C()*u,1+C()*2.3,1)});vh.set(p,S.image),S.dispose()}let m=vh.get(p),x=i(l,u,()=>{}),g=S=>{let _=x.image.getContext("2d");_.fillStyle=S,_.fillRect(0,0,l,u),_.drawImage(m,0,0),x.needsUpdate=!0};g(t),x.anisotropy=8;let f=s.clone();f.repeat.set(h,d),f.needsUpdate=!0;let M=new Ps({map:x,normalMap:f,normalScale:new Wt(.71,.71),vertexColors:!0,roughness:n==="shoe"?.71:.92,metalness:0,sheen:n==="shoe"?.11:.37,sheenRoughness:.84,sheenColor:8950428,specularIntensity:.19,side:Te});return M.userData.cut=p,n!=="shoe"&&(M.userData.dye=g),M}function yh(n,t,e,i,s,r,o=[],a=!1){function c(p){let m=new pe(p,t);return m.castShadow=m.receiveShadow=!0,n.add(m),m}if(_d.has(t.userData.cut))return c(_d.get(t.userData.cut));let l=[],u=[];for(let p=0;p<=i;p++)for(let m=0;m<=e;m++){if(u.push(a?1-m/e:m/e,a?p/i:1-p/i),p===i||m===e)continue;let x=p*(e+1)+m,g=x+e+1;s?l.push(x,g,x+1,x+1,g,g+1):l.push(x,x+1,g,g,x+1,g+1)}function h(p){let m=new Ce,x=[],g=[],f=r(p);for(let S=0;S<=i;S++){let _=f(S/i);for(let E=0;E<=e;E++){let[T,I]=_(I_*(E/e-.5));x.push(T.x,T.y,T.z),g.push(I,I,I)}}m.setIndex(l),m.setAttribute("position",new Qt(x,3)),m.setAttribute("color",new Qt(g,3)),m.computeVertexNormals();let M=m.attributes.normal;for(let S=0;S<=i;S++){let _=S*(e+1),E=_+e,T=En().fromBufferAttribute(M,_).add(En().fromBufferAttribute(M,E)).normalize();M.setXYZ(_,T.x,T.y,T.z),M.setXYZ(E,T.x,T.y,T.z)}return m}let d=h(0);if(d.setAttribute("uv",new Qt(u,2)),o.length){let p=o.map(h);for(let m of["position","normal","color"])d.morphAttributes[m]=p.map(x=>x.attributes[m])}return _d.set(t.userData.cut,d),c(d)}function Md(n,t){let e=0;for(;e+2<n.length&&t>n[e+1][0];)e++;let i=n[e],s=n[e+1],r=s[0]-i[0],o=Yr(1,Si(0,(t-i[0])/r)),a=n[Si(0,e-1)],c=n[Yr(n.length-1,e+2)];return i.slice(1).map((l,u)=>{let h=u+1,d=(i[h]-a[h])*(s[h]-i[h])<=0?0:(s[h]-a[h])/(s[0]-a[0])*r,p=(c[h]-s[h])*(s[h]-i[h])<=0?0:(c[h]-i[h])/(c[0]-i[0])*r;return P_(i[h],s[h],o*o*(3-2*o))+o*(1-o)*((1-o)*d-o*p)})}function N_(n,t){let e=n/t;return e<-3.8||e>4.2?0:.84*Xe(e+.81,1.21)-1.08*Xe(e-.37,.59)+.35*Xe(e-1.2,.94)}function Mp(n,t,e,i){let s=0;for(let[r,o,a,c,l,u]of e){if($o(r-t)>.2)continue;let h=n-o,d=Si(0,1-(1-wi(h))*a),p=t-r-c*Wn(h)-.011*Wn(h*3+6*t)-.004*wi(h*5+i);s+=d*u*N_(p,l)}return s}var F_=[[0,.153,.12,.158],[.13,.159,.133,.17],[.26,.151,.133,.184],[.42,.15,.138,.198],[.64,.179,.145,.215],[.76,.19,.129,.221],[.84,.188,.102,.215],[.915,.148,.081,.202],[.967,.093,.082,.189],[1,.074,.068,.182]],B_=[[.22,.2,.61,-.043,.024,.012],[.268,-.55,.56,.048,.023,.016],[.326,.68,.61,-.12,.02,.014],[.38,-.8,.79,.095,.034,.013],[.43,.69,1.21,-.13,.026,.013],[.479,-.8,1.1,.095,.025,.009],[.5,1.14,1.53,-.17,.022,.012],[.57,-1.19,1.23,.195,.024,.009],[.69,1.06,1.68,-.12,.022,.009],[.73,-1.08,1.63,.15,.021,.011],[.797,.6,1.6,-.12,.019,.007],[.829,-.68,1.9,.135,.016,.008],[.69,2.68,1.4,-.084,.025,.009],[.767,-2.32,.93,.07,.023,.01],[.842,qr,1.32,.033,.025,.008]];function O_(){return n=>{let[t,e,i]=Md(F_,n);return s=>{let r=Xe(n-.835,.128),o=Si(0,wi(s)),a=Wn(s),c=$o(a),l=Xe(s,.066),u=Xe($o(s)-.088,.023),h=Mp(s,n,B_,.52)*(1-.73*l)*(.94-.25*Xe(n-.63,.13)),d=Wn(4.9*n+2*s)*.0018+.00165*wi(7*s-5*n)*Wn(26*n+4*s),p=.0035*Xe(n-.093,.014)+.005*Xe(n-.203,.011),m=h+d+p+l*.004-u*.0028,x=.008*r*(.35+c),g=(t+m)*_h(a,.88),f=.221+.49*n-.025*c*r+.005*Wn(s*2)*Xe(n-.65,.3),M=.01*Xe($o(s)-.53,.39)*Xe(n-.704,.15),S=En(g,f,i-(e+m+x+M)*_h(wi(s),.85)),_=.42*c**6*Xe(n-.515,.26)+.44*Xe(n-.97,.143)*o,E=(.56+.44*Za(.032,.46,n))*(1-_)*Si(.39,.98+Yr(0,h*48)-.22*u);return[S,E]}}}var z_=[[0,.001,.001],[.028,.054,.054],[.078,.079,.084],[.144,.083,.085],[.263,.077,.073],[.354,.07,.069],[.457,.069,.069],[.541,.066,.068],[.65,.066,.062],[.753,.055,.056],[.811,.052,.05],[.86,.047,.046],[.899,.043,.043],[.92,.042,.042],[.958,.044,.044],[.982,.043,.042],[1,.037,.036]],k_=[[0,.078,.069],[.1,.088,.08],[.22,.081,.077],[.36,.076,.073],[.428,.075,.074],[.491,.075,.071],[.57,.07,.069],[.69,.067,.065],[.806,.058,.062],[.924,.052,.052],[.976,.05,.051],[1,.04,.042]],V_=[[.109,.7,.65,.039,.014,.004],[.163,-.25,.9,.047,.014,.006],[.228,1.77,.98,-.074,.018,.009],[.269,-.54,.66,.063,.017,.008],[.316,.66,.73,-.072,.021,.011],[.347,-.28,.64,.068,.016,.009],[.367,1.29,.69,-.092,.017,.013],[.389,1.56,.71,.058,.014,.014],[.411,.8,1.06,-.06,.015,.011],[.443,1.42,.84,-.022,.013,.011],[.475,1.44,.76,.046,.016,.014],[.509,.29,.93,-.064,.016,.009],[.527,1.39,.81,.095,.016,.012],[.57,2,.96,.052,.016,.008],[.558,-.89,.87,-.057,.019,.008],[.611,.53,.73,.068,.018,.009],[.666,1.108,.84,-.066,.014,.009],[.719,.3,.97,.048,.013,.006],[.716,2.46,1.04,-.061,.017,.006],[.773,1.9,.82,-.043,.013,.006],[.811,1.53,.59,.039,.012,.008],[.855,.88,.7,-.015,.012,.006],[.875,2.25,.87,-.036,.009,.004]],H_=[[.108,1.95,.79,.082,.017,.012],[.172,.52,.91,-.084,.014,.01],[.216,1.24,.75,.082,.021,.01],[.286,-.23,.65,.047,.016,.012],[.33,.99,.69,-.11,.022,.012],[.369,-.41,.55,.083,.021,.013],[.405,-.87,.72,-.076,.021,.015],[.464,-1.51,1.04,.025,.017,.013],[.534,-1.15,.72,-.12,.017,.016],[.575,-.42,.97,.084,.021,.011],[.654,.67,.61,-.098,.02,.012],[.766,-.72,.73,.072,.014,.009],[.791,1.01,.66,-.051,.019,.009],[.851,.74,.63,.061,.017,.012],[.879,-.56,.77,-.045,.013,.01],[.911,2.2,.71,-.031,.011,.009],[.928,.29,.74,.018,.014,.01]];function _p(n,t){return e=>{let i=En(.151*n,-.014,.028).applyAxisAngle(En(0,0,1),-e*.555).applyAxisAngle(En(1,0,0),-.736).add(En(0,.437,-.201)),s=i.y-.445,r=t?En(n*.17+.008*e,.596-.004*n*e,.205):En(n*.1,.215,.169),o=t?En(n*(.266+s*.115)-.011*e,.361+s*.48,.145+s*.26):En(n*.164,.267,-.252),a=t?i:En(n*.122,.173,-.579),c=o.clone().sub(r),l=a.clone().sub(o),u=t?.18:.124,h=t?.456:.478,d=t?.091:0,p=t?1.01-.19*n*e:.97;return m=>{let x=m-h,g=Yr(1,Si(0,(x+u)/(2*u))),f=x<=-u?0:x>=u?x:u*g*g,M=1+(x-f)/(h-d),S=f/(1-h),_=r.clone().addScaledVector(c,M).addScaledVector(l,S);t&&m<d&&(_.x-=n*.033*(1-m/d)**2,_.z-=.022*(1-m/d));let E=c.clone().multiplyScalar((1-g)/(h-d)).addScaledVector(l,g/(1-h)).normalize(),T=En(1,0,0).addScaledVector(E,-E.x).normalize(),I=En().crossVectors(T,E),[A,v]=Md(t?z_:k_,m),b=Xe(x,t?.17:.16),L=t?Za(.867,.925,m):Za(.92,.971,m),C=t?.95:1;return B=>{let z=Wn(B),Z=wi(B),X=z*(t?1:-1),$=b*(.51+.49*X),H=.008*Wn(3*B+m*10+n)*(.25+b)+.011*n*e*$,tt=Mp(B,m+H,t?V_:H_,n*.63)*p*(1-.53*b*Si(0,-X)),it=Wn(7*B+5*m+.67*n+Wn(2*B-5*m)*2)*.0026+wi(11*B-m*5+Wn(m*13)*.7)*.00165+Wn(13*B+4*m)*9e-4,Mt=t?.0033*Xe(m-.871,.008)+.0024*Xe(m-.912,.009)+.0012*Xe(m-.954,.007)+.0023*Xe(m-.97,.006)+.0025*Xe(m-.156+.03*wi(B),.009):.0025*Xe(m-.937,.01),St=(tt*(t?.78:.72)+it*(.67+.45*$))*(1-.84*L)+Mt,It=_.clone().addScaledVector(T,n*Z*(A+St)).addScaledVector(I,z*(v+St)*(1-.077*Si(0,X)*b)),Nt=(.98-.13*Si(0,-Z)-.18*Si(0,-z)-.19*$)*Si(.36,1+Yr(0,tt*52))*(t?1:.55+.45*Za(.06,.3,m));return[It,Nt*C]}}}}function G_(n){let t=[[0,.044,.051],[.13,.05,.066],[.28,.049,.058],[.48,.045,.046],[.7,.05,.039],[.83,.049,.035],[.94,.036,.026],[1,.006,.007]];return()=>e=>{let[i,s]=Md(t,e);return r=>{let o=.003*Xe(e-.32-.035*wi(r),.033);return[En(n*(.126+_h(wi(r),.81)*(i-o)),.086+.196*e,-.612-.062*e+(s-o)*_h(Wn(r),.76)),.58+.42*Za(0,.65,e)]}}}function bp({root:n,driver:t,suit:e,suitTrim:i,mapTexture:s}){let r=L_(),o=[],a=(u,h=1)=>{let d=U_(u,u==="shoe"?"#a5221a":e,i,s,r,h);return d.userData.dye&&o.push(d.userData.dye),d};yh(t,a("body"),96,90,!0,O_,[],!0);let c=[];for(let u of[-1,1]){yh(n,a("leg",u),54,106,u===1,_p(u,!1)).name="trouser",yh(n,a("shoe",u),32,25,u===1,G_(u));let h=yh(n,a("arm",u),60,118,u===1,_p(u,!0),[-1,-.5,.5,1]);h.name="sleeve",c.push(h)}r.dispose();let l=u=>{let h=Yr(2,$o(u)*2);for(let d of c){let p=u>0?2:1;d.morphTargetInfluences.fill(0),d.morphTargetInfluences[p]=Yr(h,2-h),d.morphTargetInfluences[u>0?3:0]=Si(0,h-1)}};return l.dye=u=>o.forEach(h=>h(u)),l}var Ja=new Y;function Ti(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ja.copy(t),Ja[i]=0,Ja.normalize();let l=.5*o/(o+a),u=1-Ja.angleTo(n)/c;return Math.sign(Ja[e])===1?u*l:a/(o+a)+l+l*(1-u)}var Mh=class n extends mn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new Y,l=new Y,u=new Y(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,x=new Y,g=.5/o;for(let f=0,M=0;f<h.length;f+=3,M+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*r,h[f+1]=u.y*Math.sign(c.y)+l.y*r,h[f+2]=u.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/m)){case 0:x.set(1,0,0),p[M+0]=Ti(x,l,"z","y",r,i),p[M+1]=1-Ti(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[M+0]=1-Ti(x,l,"z","y",r,i),p[M+1]=1-Ti(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[M+0]=1-Ti(x,l,"x","z",r,t),p[M+1]=Ti(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),p[M+0]=1-Ti(x,l,"x","z",r,t),p[M+1]=1-Ti(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),p[M+0]=1-Ti(x,l,"x","y",r,t),p[M+1]=1-Ti(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[M+0]=Ti(x,l,"x","y",r,t),p[M+1]=1-Ti(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function bh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ce,l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0,h=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Sp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][d]);let m=Sp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Sp(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new qe(o,e,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let d=0,p=u.count;d<p;d++)for(let m=0;m<e;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:Ue,sin:ge,cos:He,abs:bd}=Math,ln=Ue*2,W_=new Y(0,1,0);function Xn(n,t=0,e=0,i=0){let s=new Qe;return n.add(s),s.position.set(t,e,i),s}function ci(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new yi(i);return s.colorSpace=Ne,s.anisotropy=4,s}function Be(n,t,e){let i=new Ce,s=[],r=[],o=[];for(let a=0;a<=t;a++)for(let c=0;c<=n;c++){let l=c/n,u=a/t;if(s.push(...e(l,u,a,c)),r.push(l,u),c<n&&a<t){let h=c+a*(n+1),d=h+n+1;o.push(h,h+1,d,h+1,d+1,d)}}return i.setIndex(o),i.setAttribute("position",new Qt(s,3)),i.setAttribute("uv",new Qt(r,2)),i.computeVertexNormals(),i}function cn(n,t,e,i,s,r,o="center",a="italic 900"){n.fillStyle=r,n.font=a+" "+s+"px Arial, sans-serif",n.textAlign=o,n.textBaseline="middle",n.fillText(t,e,i)}function hn(n,t,...e){n.beginPath(),n.moveTo(...e.shift());for(let i of e)n.lineTo(...i);n.closePath(),n.fillStyle=t,n.fill()}var Bt="#171a1e",_e="#363b42",Ei="#e6e7e5",ve="#929ca5",Ee="#d3dade",Ka="#c3985b",qo="#bc2320";function wp(n,t,e,i){let s=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,r=ci(n,t,o=>{let a=o.createImageData(n,t);for(let c=0;c<t;c++)for(let l=0;l<n;l++){let u=(c*n+l)*4,h=i(l,c,s);a.data[u]=a.data[u+1]=a.data[u+2]=h,a.data[u+3]=255}o.putImageData(a,0,0)});return r.wrapS=r.wrapT=zn,r.colorSpace=ai,r}function Tp(n={}){let{color:t="#e2e5e6",suit:e="#192c48",helmet:i="#edfaff",number:s=27,style:r="sport"}=n,o=new Qe,a=r==="electric",c=r==="classic",l=a?"E  /  48":c?"GT  /  4":"RS  /  2",u=new Zt(t),h=u.g>.52&&u.b>.52&&u.r>.52,d=h?qo:t,p=h?"#d82e21":a?"#77dfd2":c?"#ebc483":"#e5e7ec",m=h?qo:t,x=(y,w)=>new tn({vertexColors:!0,roughness:y,metalness:w,side:Te}),g=new Ps({vertexColors:!0,roughness:.29,metalness:.08,clearcoat:.65,clearcoatRoughness:.17,side:Te}),f=x(.255,.83),M=x(.84,0),S=x(.55,.035),_=x(.86,.01),E=wp(256,256,73,(y,w,D)=>203+21*ge((y+w)*Ue*.5)+12*He((y-w)*Ue*.25)+32*D());E.repeat.set(2,2),Object.assign(M,{map:E,bumpMap:E,bumpScale:28e-5});let T=Array.from({length:256},(y,w)=>ge(w*38.453)*He(w*27.13)),I=wp(1024,256,87,(y,w,D)=>{let G=T[w]*.74+T[(w+1)%256]*.23,nt=(D()+D()-1)*33,Q=He(w*.135+1.6*ge(y*.037))*.48+ge(w*.039+y*.012)*.28;return 187+36*G+nt+20*Q+(D()<.012?-50:0)});Object.assign(_,{map:I,roughnessMap:I,bumpMap:I,bumpScale:35e-5});let A=new Map;function v(y,w,D,G=g,nt=0,Q=0,pt=0,ot=0,gt=0,xt=0){w.index&&(w=w.toNonIndexed()),(ot||gt||xt)&&w.applyMatrix4(new be().makeRotationFromEuler(new Hn(ot,gt,xt))),w.translate(nt,Q,pt);let bt=new Zt(D),Vt=new Float32Array(w.attributes.position.count*3);for(let Se=0;Se<Vt.length;Se+=3){let Me=Se/3,Ge=w.attributes.position.getY(Me),Rn=w.attributes.normal.getY(Me),fi=(y===o?.4+.6*bi.smoothstep(Ge,.045,.25):1)*(G===M?.88+.12*Rn:1);Vt[Se]=bt.r*fi,Vt[Se+1]=bt.g*fi,Vt[Se+2]=bt.b*fi}w.setAttribute("color",new qe(Vt,3)),A.has(y)||A.set(y,new Map);let he=A.get(y);he.has(G)||he.set(G,[]),he.get(G).push(w)}let b=(y,w,D,G,nt,Q,pt,ot,gt,xt=.01,...bt)=>v(y,xt?new Mh(pt,ot,gt,1,xt):new mn(pt,ot,gt),D,w,G,nt,Q,...bt),L=(y,w,D,G,nt,Q,pt,ot,gt,...xt)=>v(y,new zi(1,16,10).scale(pt,ot,gt),D,w,G,nt,Q,...xt);function C(y,w,D,G,nt,Q,pt=Q,ot=12){let gt=new Y(...G),xt=new Y(...nt),bt=xt.clone().sub(gt),Vt=new os(pt,Q,bt.length(),ot);Vt.applyQuaternion(new Vn().setFromUnitVectors(W_,bt.normalize())),gt.lerp(xt,.5),v(y,Vt,D,w,gt.x,gt.y,gt.z)}function B(y,w,D,G,nt,Q=14){let pt=new Mi(nt.map(ot=>new Y(...ot)));v(y,new Ur(pt,Q,G,8,!1),D,w)}function z(y,w,D,G=.36,nt=.09){let Q=new tn({map:D,roughness:G,metalness:nt,side:Te}),pt=new pe(w,Q);return y.add(pt),pt.receiveShadow=!0,pt}let Z=(y,w,D,G,nt,Q,pt,ot=0,gt=0,xt=0)=>{let bt=z(y,new wn(Q,pt),w);return bt.position.set(D,G,nt),bt.rotation.set(ot,gt,xt),bt},X=String(s).padStart(2,"0"),$=ci(512,256,y=>{y.fillStyle=h?"#f1d263":"#ecd46c",y.fillRect(0,0,512,256),hn(y,Bt,[0,0],[87,0],[30,256],[0,256]),hn(y,Bt,[512,256],[425,256],[482,0],[512,0]),cn(y,X,244,143,256,"#121823")}),H=ci(768,128,y=>{y.fillStyle=Bt,y.fillRect(0,0,768,128);for(let w=0;w<3;w++){let D=12+39*w;hn(y,w===2?Ei:d,[D,114],[D+32,114],[D+68,14],[D+36,14])}cn(y,"APEX",308,73,113,Ei),cn(y,l,608,68,62,Ei)});b(o,f,_e,0,.082,-.035,.595,.018,1.31,.007),C(o,f,ve,[-.575,.15,.544],[.575,.15,.544],.026);for(let y of[-1,1]){let w=y;B(o,g,d,.017,[[w*.305,.12,.696],[w*.312,.106,.42],[w*.361,.099,.23],[w*.339,.1,-.112],[w*.227,.132,-.49],[w*.221,.121,-.75],[w*.15,.112,-.83]]),B(o,f,Ee,.015,[[w*.34,.108,.266],[w*.59,.114,.231],[w*.595,.119,-.26],[w*.275,.123,-.395]]),C(o,g,d,[w*.203,.122,-.554],[w*.409,.139,-.527],.017),C(o,g,d,[w*.262,.114,-.395],[w*.404,.136,-.536],.014);for(let D of[.099,.173])b(o,f,ve,w*.418,D,-.531,.063,.009,.044,.004);C(o,f,Ee,[w*.431,.09,-.534],[w*.431,.183,-.534],.011),C(o,f,Ka,[w*.431,.179,-.534],[w*.431,.192,-.534],.014,.014,6),C(o,f,Bt,[w*.431,.19,-.534],[w*.431,.194,-.534],.006,.006,6),C(o,f,Ee,[w*.413,.14,-.53],[w*.523,.14,-.53],.021,.014,24),C(o,f,ve,[w*.431,.139,-.527],[w*.416,.143,-.436],.011),C(o,f,Ee,[w*.015,.152,-.305],[w*.415,.159,-.436],.006),C(o,f,ve,[w*.067,.154,-.322],[w*.36,.158,-.418],.008,.008,8),C(o,f,Ka,[w*.361,.158,-.418],[w*.376,.158,-.423],.01,.01,6),C(o,f,ve,[w*.415,.142,-.436],[w*.415,.17,-.436],.013),C(o,f,Ee,[w*.415,.17,-.436],[w*.415,.177,-.436],.009,.009,6);for(let D of[-.61,.54])C(o,f,ve,[0,.08,D],[w*.27,.122,D],.016);b(o,f,Bt,w*.336,.16,.54,.055,.17,.163,.01),C(o,f,Ka,[w*.308,.15,.54],[w*.374,.15,.54],.052)}let tt=Xn(o,-.248,.15,.544);C(tt,f,Ee,[-.005,0,0],[.005,0,0],.099,.099,40),C(tt,f,_e,[-.008,0,0],[.008,0,0],.064,.064,32),C(tt,f,Ka,[-.033,0,0],[.033,0,0],.04,.04,24);for(let y=0;y<24;y++){let w=y*ln/24,D=y%2?.089:.078;C(tt,f,Bt,[-.0055,D*ge(w),D*He(w)],[.0055,D*ge(w),D*He(w)],.0032,.0032,6),y%4===0&&C(tt,f,Ee,[-.011,.052*ge(w),.052*He(w)],[.011,.052*ge(w),.052*He(w)],.005,.005,6)}b(tt,f,"#992318",0,.051,.065,.069,.068,.053,.011,-.62),B(o,S,Bt,.005,[[-.245,.234,.58],[-.276,.256,.55],[-.27,.14,.261],[-.301,.124,-.13],[-.18,.14,-.63]]);let it=[],Mt=ci(512,512,y=>{y.translate(256,256),y.fillStyle="#19191b",y.fillRect(-256,-256,512,512);for(let w of[171,177,184,244,248])y.strokeStyle=w===184?"#141417":"#313135",y.lineWidth=w===184?4:2,y.beginPath(),y.arc(0,0,w,0,ln),y.stroke();for(let w=0;w<2;w++){let D=w?"M 2   •   1 1 × 4 . 5 0":"A P E X     R A C I N G";for(let G=0;G<D.length;G++)y.save(),y.rotate((G-(D.length-1)/2)*.075),cn(y,D[G],0,-217,w?18:24,w?"#6f6b61":"#b0a887"),y.restore();y.rotate(Ue)}});for(let y of[!0,!1]){let w=y?.141:.153,D=y?.134:.195;for(let G of[-1,1]){let nt=Xn(o,G*.548,w,y?-.53:.544),Q=Xn(nt);it.push({front:y,s:G,pivot:nt,w:Q,R:w});let pt=[[.49,.563],[.517,.69],[.509,.83],[.495,.889],[.469,.945],[.434,.974],[.373,.991],[.298,.998],[.18,1],[0,1.001],[-.18,1],[-.298,.998],[-.373,.991],[-.434,.974],[-.469,.945],[-.495,.889],[-.509,.83],[-.517,.69],[-.49,.563]],ot=Be(52,pt.length-1,(xt,bt,Vt)=>[pt[Vt][0]*D,w*pt[Vt][1]*ge(xt*ln),w*pt[Vt][1]*He(xt*ln)]),gt=ot.attributes.normal;for(let xt=0;xt<pt.length;xt++){let bt=xt*53,Vt=bt+52,he=new Y().fromBufferAttribute(gt,bt).add(new Y().fromBufferAttribute(gt,Vt)).normalize();for(let Se of[bt,Vt])gt.setXYZ(Se,he.x,he.y,he.z)}v(Q,ot,"#28282a",_);for(let xt of[-1,1]){let bt=xt*D*.514;if(y||G===xt){let Vt=Be(44,4,(Se,Me)=>[bt*(.973+.044*ge(Ue*(Me+.055))),w*(.57+.291*Me)*ge(Se*ln),w*(.57+.291*Me)*He(Se*ln)]),he=Vt.attributes.uv;for(let Se=0;Se<he.count;Se++){let Me=he.getX(Se)*ln,Ge=.33+he.getY(Se)*.17;he.setXY(Se,.5+Ge*He(Me)*-xt,.5+Ge*ge(Me))}z(Q,Vt,Mt,.82,.01)}v(Q,new ki(w*.562,.0034,6,40),Ee,f,bt,0,0,0,Ue/2),v(Q,new ki(w*.531,.002,5,36),ve,f,bt*.91,0,0,0,Ue/2),v(Q,new os(.56*w,.516*w,D*.26,36,1,!0),ve,f,bt*.735,0,0,0,0,-xt*Ue/2),C(Q,f,ve,[bt*.44,0,0],[bt*.97,0,0],.033,.025,20),C(Q,f,Ee,[bt*.95,0,0],[bt*1.09,0,0],.022,.022,20),C(Q,f,_e,[bt*1.04,0,0],[bt*1.12,0,0],.016,.016,6);for(let Vt=0;Vt<6;Vt++){let he=Vt*ln/6;C(Q,f,ve,[bt*.88,.021*ge(he),.021*He(he)],[bt*.63,w*.536*ge(he+.18),w*.536*He(he+.18)],.011,.008,6),C(Q,f,Vt%2?Ee:Ka,[bt*.85,.03*ge(he),.03*He(he)],[bt*1.014,.03*ge(he),.03*He(he)],.0042,.0042,6)}}C(Q,f,Bt,[-D*.263,0,0],[D*.263,0,0],w*.547,w*.547,32)}}let St=[];for(let y of[-1,1]){let w=y*(a?.657:.632),D=c?.172:.202,G=Xn(o,w,.091,-.016);St.push(G);let nt=ci(1024,320,ot=>{ot.fillStyle=t,ot.fillRect(0,0,1024,320),ot.save(),y>0&&(ot.translate(1024,0),ot.scale(-1,1)),hn(ot,Ei,[0,320],[0,242],[226,60],[787,60],[1e3,0],[1024,320]),hn(ot,Bt,[0,320],[0,262],[246,79],[813,79],[1024,4],[1024,320]),hn(ot,p,[0,320],[0,304],[255,102],[285,102],[30,320]),hn(ot,t,[280,320],[486,254],[941,254],[1024,138],[1024,320]),ot.restore(),ot.drawImage(H.image,236,115,537,98)}),Q=(ot,gt)=>{let xt=(y>0?.5-ot:ot-.5)*.677,bt=bd(xt)/.3385;return[-y*(.003+.071*bt**6+.012*(2*gt-1)**4),D*gt+.015*(xt+.25),xt]};z(G,Be(32,9,Q),nt);for(let ot of[0,1])v(G,Be(32,5,(gt,xt)=>{let bt=Q(gt,ot);return[bt[0]-y*xt*(.178+.036*gt),bt[1]+(ot?1:-1)*.016*ge(xt*Ue)-.03*xt*ot,bt[2]*(1-.15*xt)]}),ot?t:Bt,g),v(G,Be(8,6,(gt,xt)=>{let bt=Q(ot,xt);return[bt[0]-y*gt*(.178+.036*ot),bt[1]-.03*gt*xt,bt[2]*(1-.15*gt)]}),Bt,g);v(G,Be(32,6,(ot,gt)=>{let xt=Q(ot,gt);return[xt[0]-y*(.178+.036*ot),xt[1]-.03*gt,xt[2]*.85]}),Bt,g);let pt=(ot,gt,xt=.001)=>{let bt=Q(ot,1);return[bt[0]-y*gt*(.178+.036*ot),bt[1]+.016*ge(gt*Ue)-.03*gt+xt,bt[2]*(1-.15*gt)]};for(let[ot,gt,xt]of[[.06,.048,d],[.136,.023,Bt],[.904,.044,Bt]])v(G,Be(32,3,(bt,Vt)=>pt(bt,ot+gt*Vt)),xt,g);for(let ot of[.112,.89])for(let gt of[.214,.745]){let[xt,bt,Vt]=pt(ot,gt);C(G,f,ve,[xt,bt-.004,Vt],[xt,bt+.002,Vt],.006,.006,12),C(G,f,Bt,[xt,bt+.002,Vt],[xt,bt+.003,Vt],.003,.003,6)}b(G,S,Bt,-y*.099,D+.002,.124,.13,.011,.153,.005,0,y*.19),b(G,g,Bt,-y*.215,.09,0,.085,.162,.599,.035),b(G,g,Bt,-y*.1,-.011,0,.2,.034,.66,.015);for(let ot=0;ot<3;ot++)b(G,g,Bt,-y*.095,D+.011,.073+ot*.045,.101,.014,.021,.006,0,y*.19,0);a&&b(G,g,p,-y*.048,D+.008,-.157,.024,.01,.221,.004)}let It=c?.571:.61,Nt=ci(2048,512,y=>{y.fillStyle=t,y.fillRect(0,0,2048,512),y.fillStyle=Bt,y.fillRect(0,306,2048,206);for(let w=0;w<2;w++)y.save(),w&&(y.translate(2048,0),y.scale(-1,1)),hn(y,Bt,[0,98],[25,134],[86,205],[315,302],[430,365],[0,365]),hn(y,d,[49,0],[78,0],[135,161],[334,259],[624,362],[554,369],[118,184]),hn(y,h?"#d9a147":Ei,[83,0],[97,0],[153,146],[315,233],[142,158]),hn(y,d,[0,340],[600,352],[378,374],[0,380]),y.restore();y.drawImage(H.image,796,318,456,64);for(let w=1;w<=720;w++){let D=1024+1024*ge(w*14.79),G=394+77*He(w*75.533);y.fillStyle=w%3===0?"#48484955":"#16141444",y.fillRect(D,G,1+14*bd(ge(w*1.32)),w%4+1)}}),at=[[.084,-.874],[.073,-.943],[.076,-.976],[.089,-.993],[.12,-.989],[.144,-.971],[.15,-.949],[.149,-.91],[.137,-.861],[.123,-.842],[.104,-.842],[.084,-.874]],st=(y,w)=>{let D=y*y;return[y*It,at[w][0]-.018+.009*D+.052*D**4,at[w][1]+.04+.099*D+.025*D**3]},dt=Be(64,at.length-1,(y,w,D)=>st(1-2*y,D));z(o,dt,Nt,.34,.065).castShadow=!0;for(let y of[-1,1]){v(o,Be(4,at.length-1,(w,D,G)=>{let[nt,Q,pt]=st(y,G);return[nt+y*.011*ge(w*Ue/2),Q*(1-w)+.17*w,pt*(1-w)-.753*w]}),Bt,S);for(let w of[-.802,-.726])C(o,f,Ee,[y*(It+.008),.17,w],[y*(It+.014),.17,w],.005,.005,6);B(o,f,ve,.011,[[y*.211,.121,-.695],[y*.24,.119,-.78],[y*.321,.116,-.856]]),C(o,f,Bt,[y*.173,.13,-.747],[y*.082,.305,-.535],.009)}let _t=ci(512,1024,(y,w,D)=>{y.fillStyle=t,y.fillRect(0,0,w,D);for(let G=0;G<2;G++)y.save(),G&&(y.translate(w,0),y.scale(-1,1)),hn(y,Bt,[0,0],[56,0],[28,560],[90,811],[79,1024],[0,1024]),hn(y,d,[68,0],[97,0],[50,492],[146,866],[115,1024],[93,1024],[117,851],[36,533]),y.restore();y.drawImage($.image,92,124,328,210),y.drawImage(H.image,64,383,384,77)}),ft=(y,w)=>{let D=1-2*y,G=.071+.035*(1-w)**4+.065*w**4;return[D*G,.158+w*.384-.043*ge(w*Ue)-(.012+.016*w**5)*D*D,-.887+.391*w+.033*D*D-.026*ge(w*Ue)]};z(o,Be(32,24,ft),_t,.32,.06).castShadow=!0,v(o,Be(32,24,(y,w)=>{let[D,G,nt]=ft(y,w);return[D,G-.012,nt+.023]}),t,g);for(let y of[0,1])v(o,Be(24,5,(w,D)=>{let[G,nt,Q]=ft(y,w);return[G+(1-2*y)*.004*ge(D*Ue),nt-.012*D,Q+.023*D]}),d,g),v(o,Be(32,8,(w,D)=>{let[G,nt,Q]=ft(w,y);return[G,nt-.012*D+.006*ge(D*Ue),Q+.023*D]}),t,g);for(let y of[-1,1]){B(o,f,Ee,.0055,[[y*.036,.42,-.274],[y*.069,.438,-.362],[y*.077,.482,-.429],[y*.079,.508,-.476]]),B(o,f,_e,.004,[[y*.118,.179,-.55],[y*.097,.325,-.497],[y*.083,.452,-.434],[y*.078,.482,-.43]]);for(let[w,D]of[[.503,-.463],[.454,-.382]])b(o,f,ve,y*.074,w,D,.021,.024,.021,.003,-.47),C(o,f,Ee,[y*.074,w,D],[y*.074,w+.009,D+.015],.006,.006,6),C(o,f,Bt,[y*.074,w+.009,D+.014],[y*.074,w+.009,D+.016],.003,.003,6);for(let w of[.468,.488])C(o,f,ve,[y*.004,w,-.504],[y*.069,w,-.485],.004)}B(o,f,ve,.007,[[-.071,.47,-.422],[-.041,.478,-.442],[0,.479,-.445],[.041,.478,-.442],[.071,.47,-.422]]);for(let y of[.105,.227])B(o,S,Bt,.026,[[-.622,y,.694],[-.61,y,.784],[-.466,y,.824],[0,y,.85],[.466,y,.824],[.61,y,.784],[.622,y,.694]],24);for(let y of[-1,1]){for(let w of[.266,.548])b(o,S,Bt,y*w,.16,.854-.125*w*w,.087,.171,.058,.02);C(o,f,ve,[y*.277,.132,.605],[y*.273,.164,.823],.022)}if(b(o,g,Bt,0,.207,.861,.278,.173,.044,.02),Z(o,$,0,.206,.884,.255,.138),a){b(o,f,_e,0,.236,.608,.791,.194,.23,.022),b(o,f,"#707d85",0,.319,.608,.798,.009,.238,.004),b(o,S,Bt,0,.332,.608,.793,.018,.234,.006),b(o,g,t,0,.349,.608,.781,.024,.216,.011),b(o,S,_e,0,.361,.608,.388,.012,.16,.007),Z(o,H,0,.368,.608,.351,.063,-Ue/2);for(let y=-8;y<=8;y++)b(o,f,ve,.041*y,.228,.725,.009,.118,.025,.003),y%2===0&&C(o,f,Ee,[.041*y,.302,.721],[.041*y,.302,.728],.005,.005,6);for(let y of[-1,1]){for(let w of[.234,.34]){b(o,f,_e,y*w,.362,.608,.023,.009,.214,.003),b(o,f,_e,y*w,.344,.716,.023,.042,.008,.003);for(let D of[.52,.69])C(o,f,Ee,[y*w,.365,D],[y*w,.372,D],.006,.006,6),C(o,f,Bt,[y*w,.372,D],[y*w,.373,D],.003,.003,6)}for(let w=0;w<6;w++)b(o,S,Bt,.285*y,.362,.544+w*.025,.055,.006,.01,.003);C(o,f,ve,[y*.291,.278,.508],[y*.291,.278,.482],.027,.027,6),C(o,S,Bt,[y*.291,.278,.482],[y*.311,.278,.448],.021,.018,14),B(o,S,"#d7551c",.011,[[y*.301,.278,.459],[y*.364,.313,.395],[y*.404,.248,.31],[y*.414,.204,.231]]),B(o,S,Bt,.007,[[y*.271,.263,.502],[y*.344,.3,.395],[y*.386,.24,.31],[y*.399,.204,.231]])}}else{b(o,f,"#5e656b",.303,.236,.389,.208,.184,.221,.038);let y=Xn(o,.304,.285,.4);y.rotation.x=.23;for(let w=0;w<9;w++)b(y,f,w===8?Bt:ve,0,.021*w,0,.159,.014,.174,.007);C(y,f,_e,[0,-.05,0],[0,.148,0],.079,.071,22);for(let w of[-.056,.056])for(let D of[-.064,.064])C(y,f,Bt,[w,0,D],[w,.177,D],.006),C(y,f,Ee,[w,.176,D],[w,.181,D],.009,.009,6),C(y,f,_e,[w,.181,D],[w,.182,D],.004,.004,6);C(y,f,Ee,[0,.151,0],[0,.185,0],.018,.016,6),C(y,f,Ei,[0,.185,0],[0,.199,0],.011),C(y,S,Bt,[0,.199,0],[0,.21,0],.014),C(o,f,ve,[.36,.198,.372],[.408,.198,.372],.093,.079,32),C(o,f,_e,[.407,.198,.372],[.415,.198,.372],.062,.062,28),C(o,f,Ee,[.415,.198,.372],[.426,.198,.372],.029,.024,18);for(let w=0;w<10;w++){let D=ln*w/10;for(let[G,nt]of[[.043,Bt],[.071,Ee]]){let Q=G<.061?.416:.408;C(o,f,nt,[Q-.002,.198+G*ge(D),.372+G*He(D)],[Q+.002,.198+G*ge(D),.372+G*He(D)],G<.061?.01:.004,G<.061?.01:.004,8)}}for(let w of[-1,1]){C(o,S,_e,[.304+w*.034,.277,.197],[.304+w*.034,.339,.312],.028,.024,18);for(let D=0;D<5;D++)C(o,f,D===0||D===4?ve:Bt,[.304+w*.034,.304+D*.006,.25+D*.011],[.304+w*.034,.307+D*.006,.255+D*.011],.029,.029,16)}B(y,S,Bt,.006,[[.071,.08,.06],[.095,.019,.031],[.093,-.008,-.083],[.053,.037,-.136],[-.066,.043,-.133]]),B(y,f,"#c2aa85",.004,[[-.071,.07,-.06],[-.086,.097,-.14],[-.107,.043,-.15],[-.14,-.07,-.18]]);for(let w of[-1,1])B(o,f,ve,.008,[[w*.203,.193,.565],[w*.192,.227,.665],[w*.174,.238,.682]]);for(let w of[-.246,-.233,.14,.153])v(o,new ki(c?.05:.061,.0025,6,30),Ee,f,w,.284,.683,0,Ue/2);C(o,f,"#63503d",[-.321,.284,.682],[-.265,.284,.682],.026,c?.044:.058,28),C(o,f,"#63503d",[.176,.284,.682],[.261,.284,.682],c?.047:.054,.028,28),v(o,new ki(.024,.0025,6,30),ve,f,-.359,.284,.682,0,Ue/2),B(y,g,Bt,.009,[[0,.18,0],[0,.223,.036],[.06,.192,.06],[.05,.041,.067]]),B(o,f,ve,.032,[[.31,.346,.413],[.387,.32,.555],[.364,.29,.674],[.129,.286,.706],[-.135,.29,.678]]),C(o,f,c?_e:"#826b57",[-.265,.284,.682],[.176,.285,.683],c?.044:.061,.054,22),C(o,f,Ee,[-.356,.284,.682],[-.263,.284,.682],.026),C(o,f,Bt,[-.359,.284,.682],[-.353,.284,.682],.021);for(let w of[-.224,.13])C(o,f,Ee,[w-.012,.284,.683],[w+.012,.284,.683],c?.055:.063);if(c){b(o,f,_e,-.298,.17,.375,.182,.051,.287,.012),b(o,g,t,-.298,.246,.378,.17,.165,.267,.037),b(o,S,Bt,-.298,.233,.378,.174,.008,.271,.004);for(let w of[.291,.465])B(o,f,_e,.005,[[-.379,.172,w],[-.388,.288,w],[-.375,.318,w],[-.345,.331,w],[-.252,.331,w],[-.215,.313,w],[-.211,.195,w]],20),C(o,f,Ee,[-.39,.222,w],[-.399,.222,w],.008,.008,6);C(o,f,ve,[-.298,.32,.378],[-.298,.339,.378],.043,.039,26),C(o,S,Bt,[-.298,.339,.378],[-.298,.357,.378],.034,.034,24);for(let w=0;w<14;w++){let D=-.298+.034*ge(w*ln/14),G=.378+.034*He(w*ln/14);C(o,S,_e,[D,.341,G],[D,.356,G],.003,.003,6)}B(o,S,Bt,.005,[[-.298,.352,.378],[-.298,.384,.39],[-.271,.392,.421],[-.23,.356,.455],[-.179,.238,.483]]),Z(o,H,-.384,.272,.378,.126,.028,0,-Ue/2)}else{let w=Xn(o,-.297,.345,.352);w.rotation.set(-.26,-.13,.12),b(w,f,_e,0,0,0,.167,.296,.047,.008);for(let D of[-1,1])b(w,f,ve,0,.146*D,0,.189,.034,.068,.009);for(let D=-6;D<=6;D++)b(w,f,ve,.012*D,0,.001,.003,.246,.056,0);B(o,g,Bt,.017,[[-.24,.501,.342],[-.198,.406,.492],[0,.306,.522],[.244,.336,.419]])}b(o,S,Bt,.297,.272,.141,.144,.13,.217,.043),b(o,S,_e,.297,.265,.139,.149,.006,.22,.003);for(let w of[-1,1])C(o,S,_e,[.297+w*.032,.281,.047],[.297+w*.032,.29,.005],.024,.026,20),C(o,S,Bt,[.297+w*.032,.29,.006],[.297+w*.032,.291,.002],.019,.019,20);Z(o,H,.297,.338,.132,.123,.028,-Ue/2)}let Ft=Xn(o);b(o,M,Bt,0,.203,.133,.361,.165,.415,.063),v(Ft,Be(32,20,(y,w)=>{let D=y*2-1;return[D*(.165+.017*ge(w*Ue)),.175+.388*w-.018*D*D*w,.36+.069*(w-.5)-.169*D**4]}),Bt,S),B(Ft,S,_e,.006,Array.from({length:13},(y,w)=>{let D=w/6-1;return[D*.165,.563-.018*D*D,.3945-.169*D**4]}));for(let y of[-1,1]){B(o,f,ve,.007,[[y*.321,.103,.315],[y*.265,.216,.336],[y*.127,.413,.328]]);for(let w of[.314,.43,.526]){let D=.365+.17*(w-.36)-.034;C(Ft,f,Ee,[y*.122,w,D-.025],[y*.122,w,D+.01],.009,.009,12),C(Ft,f,Bt,[y*.122,w,D+.01],[y*.122,w,D+.011],.004,.004,6)}}for(let y of[-1,1])L(Ft,g,Bt,y*.175,.322,.185,.045,.163,.173,.16),b(o,_,Bt,y*.125,.18,-.663,.096,.209,.024,.011,-.32),b(o,f,ve,y*.128,.185,-.682,.064,.121,.019,.007,-.32),C(o,f,_e,[y*.118,.081,-.69],[y*.128,.206,-.696],.012);let lt=Xn(Ft),mt=bp({root:o,driver:lt,suit:e,suitTrim:m,mapTexture:ci});C(lt,M,Bt,[0,.646,.199],[0,.76,.174],.077,.07,32),C(lt,M,m,[0,.688,.187],[0,.699,.185],.092,.09,36),C(lt,M,Ei,[0,.696,.185],[0,.6985,.184],.091,.091,36);function k(y,w){if(w<=y[0][0])return y[0];if(w>=y[y.length-1][0])return y[y.length-1];let D=y.findIndex(Q=>Q[0]>=w),G=y[D-1],nt=y[D];return G.map((Q,pt)=>Q+(nt[pt]-Q)*(w-G[0])/(nt[0]-G[0]))}b(Ft,S,Bt,0,.455,.381,.219,.139,.015,.007,-.17),Z(Ft,$,0,.456,.391,.196,.115,-.17);let yt=Xn(Ft,0,.823,.162);yt.rotation.x=-.085;let Tt=[[-.128,.09,.107,-.019],[-.106,.116,.132,-.021],[-.044,.127,.15,-.014],[.016,.132,.146,-.004],[.067,.126,.138,0],[.105,.105,.117,0],[.131,.074,.082,0],[.146,.038,.044,0],[.15,.001,.001,0]],Ut=(y,w,D=1,G=0)=>{let[nt,Q,pt,ot]=w;return[D*Q*ge(y),nt+G,ot-D*pt*He(y)]},Lt=Array.from({length:4},(y,w)=>new Mi(Tt.map((D,G)=>new Y(G,D[w],0)),!1,"catmullrom",.43)),re=Array.from({length:41},(y,w)=>Lt.map(D=>D.getPoint(w/40).y));function Dt(y,w,D,G=i){y.fillStyle=G,y.fillRect(0,0,w,D);for(let nt=0;nt<2;nt++)y.save(),nt&&(y.translate(w,0),y.scale(-1,1)),hn(y,Bt,[180,0],[280,0],[276,215],[404,322],[702,406],[433,386],[173,264]),hn(y,d,[293,0],[323,0],[354,202],[502,313],[719,392],[488,326],[301,217]),hn(y,Bt,[0,432],[252,516],[556,550],[739,597],[699,634],[310,612],[0,532]),hn(y,d,[0,540],[310,621],[704,645],[745,680],[216,659],[0,587]),hn(y,Ei,[0,491],[260,559],[557,578],[288,574],[0,499]),y.restore();y.fillStyle=Bt,y.fillRect(0,718,w,50),y.fillStyle=_e,y.fillRect(0,714,w,5)}let Jt=ci(1536,768,Dt),ne=z(yt,Be(64,40,(y,w,D)=>Ut((.5-y)*ln,re[D])),Jt,.2,.12);ne.material.dispose(),ne.material=new Ps({map:Jt,roughness:.24,clearcoat:.79,clearcoatRoughness:.14,side:Te}),ne.castShadow=!0,C(yt,M,Bt,[0,-.127,-.011],[0,-.108,-.011],.099,.109,26);for(let y of[-1,1]){for(let w of[-.08,-.071,-.062])b(yt,S,Bt,.087*y,w,-.118,.033,.004,.007,.002,0,-y*.83,-y*.31);for(let w of[.072,.089])L(yt,S,Bt,y*.057,.099-(w-.072),w,.01,.005,.015,-.61,0,y*.16);C(yt,f,ve,[.127*y,.005,-.021],[.139*y,.005,-.021],.015,.015,20),C(yt,f,Bt,[.139*y,.005,-.021],[.14*y,.005,-.021],.007,.007,6),b(yt,g,Bt,.014*y,.114,-.097,.02,.012,.045,.005,-.69,0,.15*y)}let le=(y,w,D)=>{let G=(y-.5)*2.89,nt=D+.006*ge(Ue*w);return[(.136+nt)*ge(G),(-.049+.1*w)*(1-.44*(2*y-1)**2)+.01,-.009-(.158+nt)*He(G)]};v(yt,Be(40,8,(y,w)=>le(y,w,0)),Bt,S);let V=new Ps({vertexColors:!0,metalness:.57,roughness:.085,clearcoat:.84,clearcoatRoughness:.095,side:Te});v(yt,Be(40,12,(y,w)=>le(.972-y*.944,.061+.846*w,.002)),a?"#144448":"#193452",V);for(let y of[.06,.89])v(yt,Be(40,2,(w,D)=>le(.034+.932*w,y+.018*D,.003)),_e,f);for(let y of[-1,1])C(yt,f,Ee,[y*.108,.022,-.109],[y*.113,.022,-.115],.004,.004,12),C(yt,S,Bt,[y*.104,.022,-.104],[y*.112,.022,-.114],.007,.007,12);b(yt,g,Bt,0,-.083,-.164,.061,.033,.012,.006,-.15);for(let y of[-.075,-.083,-.091])b(yt,g,_e,0,y,-.171,.05,.003,.006,.001);for(let y of[!0,!1])z(yt,Be(16,4,(w,D)=>{let G=k(re,(y?.028:.068)+.024*D);return Ut((y?Ue:0)+(.5-w)*1.02,G,1.009)}),H);C(o,f,ve,[0,.109,-.471],[0,.437,-.201],.016);for(let y of[-1,1])C(o,f,Bt,[y*.123,.117,-.263],[0,.351,-.289],.014);let P=Xn(o,0,.437,-.201);P.rotation.x=-.736;let K=Xn(P),rt=ci(576,372,()=>{}),wt=Z(K,rt,0,-.004,.0282,.171,.11);wt.material.dispose(),wt.material=new ii({map:rt,toneMapped:!1});let ut=ci(1024,192,(y,w,D)=>{y.fillStyle="#ebe8df",y.fillRect(0,0,w,D),cn(y,"APEX",268,105,143,"#282d31"),cn(y,"RACING",712,104,108,"#323639","center","italic 600");for(let G of[16,980])y.fillStyle=qo,y.fillRect(G,0,15,192);y.setLineDash([9,5]),y.strokeStyle="#92857e",y.lineWidth=3,y.strokeRect(6,9,w-12,D-18)}),Gt=(y,w,D)=>[(.152+D*He(w))*ge(y),(.116+D*He(w))*He(y),D*ge(w)];v(K,Be(72,12,(y,w)=>Gt(y*ln,w*ln,.0175)),Bt,M),v(K,Be(28,12,(y,w)=>Gt((y-.5)*1.85,w*ln,.019)),Ei,M),z(K,Be(18,8,(y,w)=>Gt((y-.5)*1.05,Ue/2+(.5-w)*1.68,.0197)),ut,.73,0);for(let y of[-1,1]){for(let[w,D]of[[.553,qo],[.64,Bt],[.818,qo]])v(K,Be(3,12,(G,nt)=>Gt(y*(w+.052*G),nt*ln,.0199)),D,M);for(let w of[-.065,-.028])b(K,f,_e,y*.09,w,-.011,.111,.018,.009,.004,0,0,y*.09),C(K,f,Ee,[y*.056,w,-.005],[y*.125,w+.004,-.005],.0025);b(K,f,Bt,y*.024,-.089,-.015,.016,.072,.01,.004,0,0,y*.31),C(K,f,Ee,[y*.029,-.08,-.008],[y*.029,-.08,.001],.008,.008,12),C(K,f,Bt,[y*.029,-.08,-.001],[y*.029,-.08,.002],.004,.004,6),B(K,S,Bt,.004,[[y*.069,-.036,-.026],[y*.077,-.074,-.032],[y*.033,-.083,-.056],[0,-.037,-.072]])}C(K,f,ve,[0,-.051,-.044],[0,-.051,-.002],.041,.041,32),C(K,f,Bt,[0,-.051,-.009],[0,-.051,.001],.036,.036,32),C(K,f,Ee,[0,-.051,.001],[0,-.051,.004],.021,.021,24),C(K,f,_e,[0,-.051,.004],[0,-.051,.007],.013,.013,6),b(K,S,Bt,0,-.004,0,.19,.129,.047,.012),b(K,f,ve,0,-.004,.019,.185,.124,.013,.006),b(K,S,Bt,0,-.004,.023,.181,.12,.01,.005);for(let y of[-1,1]){for(let D of[-.054,.046])C(K,f,Ee,[y*.086,D,.026],[y*.086,D,.03],.003,.003,12),C(K,f,Bt,[y*.086,D,.029],[y*.086,D,.0305],.0016,.0016,6);for(let D of[.028,.062])b(K,S,Ei,y*D,-.048,.03,.018,.008,.005,.002),b(K,S,_e,y*D,-.048,.033,.008,.001,.001,0);let w=Xn(K,y*.149,.009,.004);w.name="glove",w.rotation.z=-y*.105,vp({hand:w,s:y,put:v,ball:L,pipe:B,rod:C,box:b,surface:Be,fabric:M,scarlet:qo,dark:Bt,white:Ei,graphite:_e,suitTrim:m,mapTexture:ci})}for(let[y,w]of A)for(let[D,G]of w){let nt=bh(G),Q=new pe(nt,D);Q.castShadow=!0,Q.receiveShadow=!0,y.add(Q);for(let pt of G)pt.dispose()}A.clear();let At=ci(256,256,y=>{y.scale(128,128),y.translate(1,1);let w=(D,G,nt,Q,pt)=>{y.save(),y.translate(D,G),y.scale(nt,Q);let ot=y.createRadialGradient(0,0,0,0,0,1);ot.addColorStop(0,"rgba(0,0,0,"+pt+")"),ot.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=ot,y.fillRect(-1,-1,2,2),y.restore()};w(0,0,.98,1,.8),w(0,.32,.73,.69,.55);for(let D of[-1,1])w(.61*D,.446,.19,.131,1),w(.61*D,-.455,.23,.15,1)}),zt=new pe(new wn(1.8,2.38),new ii({map:At,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));zt.rotation.x=-Ue/2,zt.position.y=.008,o.add(zt);let Ot=Xn(o),Et=new ii({colorWrite:!1,depthWrite:!1,side:Te}),O=[];for(let y of[Ft,lt,yt]){let w=Xn(Ot);O.push([y,w]);for(let D of y.children){if(!D.isMesh||!D.castShadow)continue;let G=new pe(D.geometry,Et);G.castShadow=!0,G.position.copy(D.position),G.quaternion.copy(D.quaternion),G.scale.copy(D.scale),w.add(G)}}let R=new Y(0,.86,.3),F=new Y(0,-.31,-3.7),W=-1,q=-1;function U({steer:y=0,speed:w=0,rpm:D=0,first:G=!1,time:nt=0,dt:Q=0}={}){Ft.visible=!G,Ot.visible=G;for(let bt of St)bt.visible=!G;yt.rotation.y=-y*.23,yt.rotation.z=-y*.09,lt.rotation.z=-.024*y,lt.position.x=-.006*y,yt.position.x=.015*y,K.rotation.z=-y*.555;for(let{front:bt,pivot:Vt,w:he,R:Se,s:Me}of it)bt&&(Vt.rotation.y=-y*(.417+.055*y*Me)),he.rotation.x=(he.rotation.x-w*Q/Se)%ln;if(mt(y),G)for(let[bt,Vt]of O)Vt.position.copy(bt.position),Vt.quaternion.copy(bt.quaternion),Vt.scale.copy(bt.scale);let pt=Math.round(bd(w)*3.6),ot=Math.round(D/10)*10;if(W===pt&&q===ot)return;W=pt,q=ot;let gt=rt.image.getContext("2d");gt.fillStyle="#15171b",gt.fillRect(0,0,576,372),cn(gt,"APEX",66,25,32,Ei),cn(gt,l,505,25,22,"#abb2b8");for(let bt=0;bt<8;bt++){let Vt=ot>(bt+1)*1440;gt.fillStyle=Vt?bt<4?"#75ee87":bt<6?"#ffcd61":"#fa4433":"#394043",gt.shadowColor=gt.fillStyle,gt.shadowBlur=Vt?14:0,gt.beginPath(),gt.arc(157+bt*37,26,14,0,ln),gt.fill()}gt.shadowBlur=0;let xt=gt.createLinearGradient(0,54,0,291);xt.addColorStop(0,"#aab9ab"),xt.addColorStop(.21,"#e5e8d6"),xt.addColorStop(1,"#c7d1c3"),gt.fillStyle=xt,gt.fillRect(52,56,472,237),gt.fillStyle="#39433e",gt.fillRect(54,219,468,4),gt.fillRect(337,97,4,119);for(let bt=0;bt<46;bt++)gt.fillStyle=bt*282<ot?"#25302b":"#9da893",gt.fillRect(61+10*bt,68,7,22);cn(gt,"RPM",198,115,31,_e,"center","600"),cn(gt,"KM/H",432,115,31,_e,"center","600"),cn(gt,ot,196,174,88,Bt,"center","bold"),cn(gt,pt,434,174,92,Bt,"center","bold"),cn(gt,"No. "+X,139,259,42,_e,"center","600"),cn(gt,a?"EV":c?"GT":"RS",461,259,39,_e),cn(gt,"●",27,151,48,"#76e7b0"),cn(gt,"+",549,136,36,"#b6bcc0"),cn(gt,"−",549,205,36,"#b6bcc0"),cn(gt,"REC",287,336,26,"#df695c"),rt.needsUpdate=!0}U();function J(y,w){if(y==="suit"&&mt.dye(w),y==="helmet"){let D=Jt.image;Dt(D.getContext("2d"),D.width,D.height,w),Jt.needsUpdate=!0}}return{root:o,eye:R,look:F,update:U,recolor:J}}var{abs:Sh,sin:An,cos:Us,PI:hs}=Math,{smoothstep:Sd}=bi,us=(n,t,e)=>new Y(n,t,e),ds=2*hs,pr=[-1,1],un=1513502,X_=2368294,xn=9937068,Jo=13882843,cs=1844792,Vi=15330801,Yo=[.26,.09],hi=[.62,.02],Un=[.84,0],Ie=[.3,.76],Zr=[33,33,0,0],Zo=[95,33,0,0],wd=[155,10,184,94],Td=[356,12,144,42],$_=[10,132,198,78],q_=[10,224,198,18],Y_=[226,132,275,112];function Z_(n){let t=document.createElement("canvas");t.width=512,t.height=256*n.length;let e=t.getContext("2d");function i(c,l,u,h,d){e.fillStyle=c,e.fillRect(l,u,h,d)}function s(c,l,u,h,d,p){e.beginPath(),e.moveTo(l,u),e.lineTo(l+h,u),e.lineTo(l+h+p,u+d),e.lineTo(l+p,u+d),e.closePath(),e.fillStyle=c,e.fill()}let r="#101727",o="#f3f1e9";e.textBaseline="middle",e.textAlign="center";for(let{color:c,number:l}of n){i(r,0,0,512,256),i("#fff",0,0,64,80),i(c,64,0,68,80),i("#ffdb54",151,6,192,102),s(r,147,6,27,102,-19),s(r,339,6,22,102,-19),e.font="italic 900 100px Arial, sans-serif",e.fillStyle="#0c1018",e.fillText(String(l).padStart(2,"0"),244,60,144);for(let[u,h]of[[352,8],[24,147]]){for(let d=0;d<3;d++)s(d===2?o:c,u+18+d*10,h+9,6,26,-10);e.font="italic 900 38px Arial, sans-serif",e.fillStyle=o,e.fillText("APEX",u+94,h+25,98)}s(o,-2,125,224,23,-12),s(c,-2,124,224,16,-12),s(o,64,194,154,21,-32),s(c,93,198,125,17,-32),i(c,0,220,216,26);for(let u=0;u<3;u++)s(o,30+u*18,220,12,26,-13);i(c,222,127,286,123);for(let u of pr)e.save(),e.translate(364,129),e.scale(u,1),s(r,-16,-1,58,113,50),s(o,4,-1,9,113,49),s(o,20,-1,4,113,49),e.restore();i(r,222,228,286,12),i(o,222,239,286,3),e.fillStyle=o,e.font="italic 900 13px Arial",e.fillText("APEX",364,211,34);for(let u of pr)s(r,358+u*15,181,11,6,3*u),i(o,357+u*15,187,12,1);e.translate(0,256)}let a=new yi(t);return a.colorSpace=Ne,a.anisotropy=2,a}function J_(){let n=document.createElement("canvas");n.width=128,n.height=160;let t=n.getContext("2d");function e(i,s,r,o,a){t.save(),t.translate(64+i*64,80+s*64),t.scale(r*64,o*64);let c=t.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"rgba(3,6,12,"+a+")"),c.addColorStop(.5,"rgba(3,6,12,"+a*.6+")"),c.addColorStop(1,"rgba(3,6,12,0)"),t.fillStyle=c,t.fillRect(-1,-1,2,2),t.restore()}e(0,0,.89,1.22,.84),e(0,.34,.66,.68,.61);for(let i of pr)e(.548*i,.544,.245,.18,1),e(.548*i,-.53,.205,.16,1);return new ii({map:new yi(n),transparent:!0,opacity:.94,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}function K_(n){let t=new tn({map:Z_(n),vertexColors:!0,side:Te,envMapIntensity:1.26});return t.onBeforeCompile=e=>{e.vertexShader=`
      attribute vec2 finish;
      attribute vec2 kit;
      varying vec3 surfaceData;
    `+e.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      surfaceData=vec3(finish,kit.y);
      vMapUv.y -= kit.x*mapTransform[1][1];
    `),e.fragmentShader=`varying vec3 surfaceData;
    `+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
      if(surfaceData.z<0.999 && fract(dot(floor(gl_FragCoord.xy),vec2(0.754878,0.56984))) > surfaceData.z) discard;
      float roughnessFactor=surfaceData.x;
    `).replace("#include <metalnessmap_fragment>","float metalnessFactor=surfaceData.y;")},t.map.repeat.y=1/n.length,t.map.offset.y=1-t.map.repeat.y,t}function Nn(n,t,e){let i=new wn(1,1,n,t),{position:s,uv:r}=i.attributes;for(let l=0;l<s.count;l++)s.setXYZ(l,...e(r.getX(l),r.getY(l)));i.computeVertexNormals();let o=i.attributes.normal,a=us(),c=us();for(let l=0;l<s.count;l+=n+1){let u=l+n;a.fromBufferAttribute(s,l).distanceToSquared(c.fromBufferAttribute(s,u))>1e-10||(a.fromBufferAttribute(o,l).add(c.fromBufferAttribute(o,u)).normalize(),o.setXYZ(l,a.x,a.y,a.z),o.setXYZ(u,a.x,a.y,a.z))}return i}function Ed(){let n=[];function t(a,c,l=hi,u=Zr){let{position:h,uv:d}=a.attributes,p=h.count,m=new Zt(c),x=new Float32Array(3*p),g=new Float32Array(2*p);for(let f=0;f<p;f++)m.toArray(x,f*3),g.set(l,2*f),d.setXY(f,(u[0]+d.getX(f)*u[2])/512,1-(u[1]+(1-d.getY(f))*u[3])/256);a.setAttribute("color",new qe(x,3)),a.setAttribute("finish",new qe(g,2)),n.push(a)}function e(a,c,l,u,h,d,p,m,x,g=0,f=0,M=0){t(new mn(u,h,d).rotateX(g).rotateY(f).rotateZ(M).translate(a,c,l),p,m,x)}function i(a,c,l,u,h,d=l,p=8){let m=us(...a),x=us(...c),g=x.clone().sub(m),f=new os(d,l,g.length(),p);f.applyQuaternion(new Vn().setFromUnitVectors(us(0,1,0),g.normalize()));let M=m.lerp(x,.5);t(f.translate(M.x,M.y,M.z),u,h)}function s(a,c,l,u,h){let d=new Mi(a.map(p=>us(...p)));t(new Ur(d,h,c,6),l,u)}function r(a,c,l,u,h,d,p,m,x){t(new zi(1,10,7).scale(u,h,d).translate(a,c,l),p,m,x)}function o(a,c,l,u,h,d,p=0,m=0){t(new wn(u,h).rotateX(p).rotateY(m).translate(a,c,l),16777215,hi,d)}return{add:t,box:e,rod:i,pipe:s,ball:r,decal:o,build:()=>bh(n)}}function Q_(){let{add:n,box:t,rod:e,pipe:i,ball:s,decal:r,build:o}=Ed();t(0,.087,-.041,.63,.032,1.35,un,hi),e([-.55,.15,.544],[.55,.15,.544],.024,xn,Ie);for(let d of[.106,.224])i([[-.62,d,.697],[-.59,d,.8],[-.46,d,.824],[0,d,.85],[.46,d,.824],[.59,d,.8],[.62,d,.697]],.028,un,hi,16);for(let d of pr){for(let m of[.246,.539])t(d*m,.165,.85-.13*m*m,.079,.167,.059,un);t(.405*d,.225,.853,.247,.041,.018,Vi,Yo,q_,0,d*.118),e([d*.29,.126,.54],[d*.249,.162,.82],.018,xn,Ie),e([d*.226,.124,-.537],[d*.545,.142,-.526],.022,xn,Ie),e([0,.161,-.314],[d*.446,.152,-.47],.009,Jo,Ie),e([d*.426,.14,-.533],[d*.446,.152,-.47],.012,xn,Ie),i([[d*.267,.117,.664],[d*.326,.11,.294],[d*.326,.097,-.133],[d*.208,.126,-.527],[d*.19,.103,-.838]],.021,10758437,Yo,10);let p=(m,x)=>[d*(.636-.062*(m*2-1)**6-.014*(x*2-1)**4),.092+.197*x+.011*m,d*(.5-m)*.674-.012];n(Nn(10,4,p),16777215,Yo,$_),n(Nn(10,3,(m,x)=>{let[g,f,M]=p(m,1);return[g-d*.207*x,f+An(hs*x)*.02-.026*x,M*(1-.15*x)]}),Vi,Yo,Zo);for(let m of[0,1])n(Nn(3,4,(x,g)=>{let[f,M,S]=p(m,g);return[f-d*.207*x,M-.026*x*g,S*(1-.15*x)]}),cs);t(.509*d,.087,-.01,.204,.034,.62,un),t(.517*d,.289,.11,.122,.017,.143,un);for(let m=0;m<3;m++)t(.517*d,.302,.07+m*.039,.104,.014,.014,cs);e([d*.196,.121,-.8],[d*.071,.477,-.489],.008,xn,Ie)}t(0,.21,.86,.329,.194,.044,un),r(0,.211,.884,.302,.159,wd);let a=[[.055,-.86],[.073,-.94],[.112,-.948],[.143,-.902],[.125,-.811],[.068,-.815],[.055,-.86]];n(Nn(16,a.length-1,(d,p)=>{let m=1-2*d,[x,g]=a[Math.round(p*(a.length-1))];return[m*.61,x+.058*m**8,g+.132*m*m]}),Vi,Yo,Zo);let c=(d,p)=>{let m=1-2*d;return[m*(.084+.038*p**4),.133+p*.401-.039*An(hs*p)-.016*m*m,-.884+.392*p+.031*m*m-.027*An(hs*p)]};n(Nn(10,10,c),Vi,Yo,Zo),n(Nn(8,3,(d,p)=>c(.1+.8*d,.67+.2*p)).translate(0,.002,-.002),Vi,hi,wd),n(Nn(8,2,(d,p)=>c(.1+.8*d,.44+.09*p)).translate(0,.002,-.002),Vi,hi,Td),t(.302,.242,.388,.205,.171,.226,6251626,Ie),e([.3,.267,.388],[.3,.454,.43],.074,un,Ie);for(let d=0;d<7;d++)t(.3,.293+.025*d,.391+.005*d,.178,.014,.176,d===6?un:xn,Ie,Zr,.19);e([.3,.438,.421],[.3,.486,.432],.015,Jo,Ie),i([[.3,.48,.43],[.37,.502,.421],[.393,.416,.352],[.327,.31,.262]],.009,un,hi,8),t(-.296,.342,.369,.172,.298,.047,cs,Ie,Zr,-.22);for(let d of pr)t(-.296,.342+d*.137,.369-d*.032,.185,.028,.067,xn,Ie,Zr,-.22);for(let d=-4;d<=4;d++)t(-.296+d*.018,.342,.37,.004,.251,.056,xn,Ie,Zr,-.22);i([[-.27,.46,.33],[-.214,.406,.492],[0,.31,.52],[.264,.357,.443]],.014,un,hi,9),i([[.311,.345,.408],[.386,.316,.547],[.358,.284,.661],[.125,.285,.682]],.034,xn,Ie,9),e([-.261,.285,.682],[.175,.285,.682],.061,9596754,Ie,.052,14),e([-.315,.285,.682],[-.261,.285,.682],.024,xn,Ie,.061,12),e([.175,.285,.682],[.253,.285,.682],.052,xn,Ie,.033,12),e([-.361,.285,.682],[-.315,.285,.682],.026,Jo,Ie),e([-.365,.285,.682],[-.36,.285,.682],.02,un);for(let d of[-.202,.133])e([d-.012,.285,.682],[d+.012,.285,.682],.064,Jo,Ie,.064,14);let l=[[.187,.132,.1,.115],[.295,.158,.112,.147],[.368,.138,.112,.16],[.515,.178,.129,.202],[.589,.196,.115,.206],[.643,.165,.101,.206],[.68,.083,.076,.194]],u=(d,p)=>{let[m,x,g,f]=l[Math.round(p*(l.length-1))];return[An(d*ds)*x,m,f+Us(d*ds)*g]};n(Nn(16,l.length-1,u),14737892,Un,Zo),n(Nn(8,3,(d,p)=>u(.37+.26*d,.333333+p*.5)).translate(0,0,-.006),cs,Un),r(0,.551,.073,.144,.042,Td,-.111,hs),n(Nn(12,4,(d,p)=>{let m=2*d-1;return[m*(.166+.016*An(p*hs)),.174+.388*p-.016*m*m*p,.356+.069*(p-.5)-.159*m**4]}),un,hi),t(0,.445,.386,.239,.141,.025,un,hi,Zr,-.172),r(0,.445,.402,.22,.119,wd,-.172),r(0,.59,.322,.163,.048,Td,-.25),e([0,.647,.202],[0,.77,.179],.081,cs,Un,.073,12),e([0,.674,.19],[0,.688,.188],.094,Vi,Un,.093,12),e([0,.131,-.441],[0,.443,-.19],.016,xn,Ie),n(new ki(.148,.016,6,18).rotateX(-.48).translate(0,.438,-.2),un,hi),t(0,.444,-.211,.126,.081,.044,cs,hi,Zr,-.48);function h(d,p,m){let x=us(...d),g=us(...p).sub(x),f=new Vn().setFromUnitVectors(us(0,1,0),g.clone().normalize()),M=Nn(10,m.length-1,(S,_)=>{let E=S*ds,T=m[Math.round(_*(m.length-1))];return[T*An(E),g.length()*_+.006*An(E+_*11),T*Us(E)]});n(M.applyQuaternion(f).translate(...d),cs,Un)}for(let d of pr){let p=[d*.174,.579,.201],m=[d*.259,.38,.028],x=[d*.18,.43,-.138];e([d*.287,.123,.34],[d*.147,.453,.34],.011,xn,Ie),s(...p,.08,.069,.082,Vi,Un,Zo),h(p,m,[.065,.074,.072,.066,.071,.059,.065,.056]),e([d*.195,.53,.158],[d*.201,.516,.147],.077,Vi,Un,.078,10),s(...m,.056,.056,.056,cs,Un),h(m,x,[.052,.057,.05,.061,.056,.053,.045,.047,.042]),e(x,[d*.16,.443,-.179],.046,un,Un,.043,10),s(d*.149,.443,-.186,.048,.051,.058,Vi,Un,Zo),e([d*.114,.224,.139],[d*.156,.313,-.243],.098,cs,Un,.072,10),e([d*.156,.313,-.243],[d*.13,.129,-.555],.074,cs,Un,.043,10),s(d*.13,.168,-.591,.052,.098,.073,un,Un)}return o()}function j_(){let{add:n,rod:t,build:e}=Ed(),i=[[-.128,.09,.107,-.019],[-.105,.117,.137,-.021],[-.043,.128,.151,-.014],[.017,.132,.147,-.004],[.067,.126,.138,0],[.105,.105,.117,0],[.131,.074,.082,0],[.146,.038,.044,0],[.15,.001,.001,0]];n(Nn(24,i.length-1,(s,r)=>{let[o,a,c,l]=i[Math.round(r*(i.length-1))];return[-a*An(ds*s),o,l-c*Us(ds*s)]}),Vi,[.21,.19],Y_),n(Nn(18,5,(s,r)=>{let o=(s-.5)*3.16,a=.13+.006*An(hs*r);return[a*An(o),-.047+.103*r+.012*(1-r)*Sh(An(o)),r*.012-.016-(a+.022)*Us(o)]}),2503238,[.117,.69]);for(let s of pr)t([s*.121,.011,-.005],[s*.14,.011,-.005],.018,xn,Ie);return e()}function t2(){let{add:n,rod:t,build:e}=Ed(),i=[[.47,.56],[.516,.8],[.46,.954],[.36,.994],[0,1],[-.36,.994],[-.46,.954],[-.516,.8],[-.47,.56]];n(Nn(20,i.length-1,(s,r)=>{let[o,a]=i[Math.round(r*(i.length-1))];return[o,a*An(ds*s),a*Us(ds*s)]}),X_,Un),t([-.48,0,0],[.395,0,0],.56,un,hi,.56,20),t([.395,0,0],[.535,0,0],.243,xn,Ie,.171,12),t([.534,0,0],[.574,0,0],.118,Jo,Ie,.118,6),t([.574,0,0],[.58,0,0],.082,un,Ie,.082,6),t([-.479,0,0],[-.5,0,0],.415,xn,Ie,.415,12),n(new ki(.561,.032,4,20).rotateY(hs/2).translate(.495,0,0),Jo,Ie);for(let s=0;s<5;s++){let r=s*ds/5;t([.466,.166*An(r),.166*Us(r)],[.407,.535*An(r+.17),.535*Us(r+.17)],.065,xn,Ie,.043,5)}return n(Nn(9,1,(s,r)=>{let o=.28+s*.98;return[.518,(.687+r*.101)*An(o),(.687+r*.101)*Us(o)]}),11249800,Un),e()}function Ep(n){let t=new Qe,e=K_(n),i=[];function s(f,M=1,S=e){let _=n.length*M,E=new Is(f,S,_);if(E.frustumCulled=!1,E.castShadow=E.receiveShadow=S===e,E.instanceMatrix.setUsage(rh),S===e){let T=new or(new Float32Array(_*2),2);T.setUsage(rh),f.setAttribute("kit",T)}return t.add(E),i.push(E),E}let r=s(Q_()),o=s(j_()),a=s(t2(),4),c=s(new wn(2,2.5).rotateX(-hs/2).translate(0,.008,0),1,J_()),l=new be,u=new Ve,h=new ar,d=new rs(us(),1.31),p=new be,m=n.map(()=>[0,0]);function x(f,M,S,_){u.updateMatrix(),u.matrix.premultiply(l),f.setMatrixAt(M,u.matrix),f.geometry.attributes.kit.setXY(M,S,_)}function g(f,M,S,_){M.updateMatrixWorld(),h.setFromProjectionMatrix(p.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let E=M.matrixWorld.elements,T=An(f.yaw),I=Us(f.yaw),A=0;for(let v=0;v<n.length;v++){let b=n[v];if(b.retired||(m[v][0]=(m[v][0]-b.speed*_/.141)%ds,m[v][1]=(m[v][1]-b.speed*_/.153)%ds,d.center.set(b.x,.42,b.z),!h.intersectsSphere(d)))continue;let L=b.x-f.x,C=b.z-f.z,B=Sh(L*I+C*T),z=L*T-C*I,Z=Sd(Math.max(B/1.24,Sh(z)/1.82),.64,1);if(!S&&z<0){let $=Sh(E[0]*L+E[2]*C);Z*=1-(1-Sd($,.19,1.21))*Sd(-z,.56,1.94)}if(Z<=.02)continue;l.makeRotationY(-b.yaw).setPosition(b.x,.008,b.z),r.setMatrixAt(A,l),r.geometry.attributes.kit.setXY(A,v,Z),c.setMatrixAt(A,l),u.position.set(.015*b.steer,.823,.162),u.scale.setScalar(1),u.rotation.set(-.085,-.23*b.steer,-.09*b.steer),x(o,A,v,Z);let X=4*A;for(let $=0;$<2;$++){let H=$?.153:.141;for(let tt of pr){let it=$?0:-b.steer*(.417+.055*b.steer*tt);u.position.set(tt*.548,H,$?.544:-.53),u.rotation.set(m[v][$]*tt,it+(tt<0?hs:0),0,"YXZ"),u.scale.set($?.195:.134,H,H),x(a,X++,v,Z)}}A++}for(let v of i)v.count=v===a?4*A:A,v.visible=!!A,A&&(v.instanceMatrix.needsUpdate=!0,v.geometry.attributes.kit&&(v.geometry.attributes.kit.needsUpdate=!0))}return{root:t,bots:n,update:g}}var Rp=-.03,Ap=(n,t)=>[n.x-n.tz*t,n.z+n.tx*t];function e2(n,t,e,i,s){let r=1;for(let d=0;d<n;d++){let p=e(d);r=Math.max(r,Math.abs(p.x),Math.abs(p.z))}let o=1/(2*(r+t+3)),a=s*o,c=new Uint8Array(s*s),l=Math.ceil(.45*a);function u(d,p){let m=s/2-.5+a*d[0],x=s/2-.5+a*d[1],g=(p[0]-d[0])*a,f=(p[1]-d[1])*a,M=g*g+f*f||1,S=Math.floor(m+Math.min(0,g))-l,_=Math.ceil(m+Math.max(0,g))+l,E=Math.floor(x+Math.min(0,f))-l,T=Math.ceil(x+Math.max(0,f))+l;for(let I=E;I<=T;++I)for(let A=S;A<=_;++A){let v=Math.max(0,Math.min(1,((A-m)*g+(I-x)*f)/M)),b=(A-m-v*g)**2+(I-x-v*f)**2,L=Math.round(255*(1-Math.sqrt(b)/(.45*a))),C=I*s+A;L>c[C]&&(c[C]=L)}}for(let d=0;d<n;d++){let p=e(d),m=e(d+1),x=t+(i(d)?.685:.3);for(let g of[-1,1])u(Ap(p,g*x),Ap(m,g*x))}let h=new Oi(c,s,s,ko);return h.generateMipmaps=!0,h.minFilter=ri,h.magFilter=Fe,h.anisotropy=4,h.needsUpdate=!0,{map:h,scale:o}}function n2(n,t,e){let i=new tn({map:n,metalness:0,roughness:1,color:e?"#f1f1dc":"#ffffff"});return i.shoulderMask=t.map,i.onBeforeCompile=s=>{s.uniforms.edgeField={value:t.map},s.uniforms.fieldScale={value:t.scale},s.fragmentShader=`uniform sampler2D edgeField; uniform float fieldScale;
`+s.fragmentShader.replace("#include <map_fragment>",`
        // UV maps once across the entire field. Scale each different octave in metres.
        vec2 turf = (vMapUv-.5)*1600.;
        vec2 axis = mat2(.886,.464,-.464,.886)*turf;
        vec3 seeds = texture2D(map,turf*.411).rgb;
        vec3 thatch = texture2D(map,axis*.112).rgb;
        vec3 roots = texture2D(map,axis.yx*.039).rgb;
        vec3 drainage = texture2D(map,turf*.0104).rgb;
        float edgeCov = texture2D(edgeField,.5+turf*vec2(1.,-1.)*fieldScale).r;
        float stretch = length(fwidth(turf));
        float closeCut = 1.-smoothstep(.06,.42,stretch);
        float pasture = clamp((drainage.g-.116)*9. + (roots.g-.116)*7.,-.67,.67);
        float dry = clamp((roots.r-roots.g-.043)*5.4 + (thatch.r-thatch.g-.043)*3.9, -.5,.8);
        float straw = clamp((seeds.r-seeds.g-.043)*4.6,-.55,.65);
        float wear = smoothstep(.16,.92,edgeCov + straw*.28 + dry*.19)*smoothstep(.01,.2,edgeCov);
        // Subtle ripples in the mower lanes. Soften before the stripes alias.
        float lane = axis.x*.93+.21*sin(axis.y*.16)+.014*axis.y;
        float stripe = clamp(5.*sin(lane),-1.,1.)*(1.-smoothstep(.5,3.6,stretch));
        float lay = 1.+stripe*.084;
        float fleck = texture2D(map,axis*vec2(1.76,1.03)).g-.116;
        float scatter = clamp((seeds.g-.116)*3.8 + (thatch.g-.116)*2.7 + fleck*closeCut*3.8, -.43,.5);
        vec3 deep = vec3(.091,.203,.057);
        vec3 hay = vec3(.231,.307,.085);
        vec3 meadow = mix(deep,hay,clamp(.42+dry+straw*.4,0.,1.));
        vec3 dirt = mix(vec3(.098,.068,.034),vec3(.253,.182,.101),clamp(.39+straw+scatter,0.,1.));
        vec3 worn = mix(meadow,dirt,wear*.81);
        float value = (1.+scatter+pasture*.39) * mix(lay, .88, wear);
        diffuseColor.rgb *= worn * max(.24,value) * (1.-.075*closeCut);
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        // A rough, fibrous surface has no continuous specular sheet at grazing angles.
        reflectedLight.directSpecular *= .075;
        reflectedLight.indirectSpecular *= .12;
      `)},i}function i2(n){let t=new Ce,e=[],i=[],s=[],r=[];for(let o=0;o<n;o++){let M=function(S,_,E){e.push(c*d+x*S*u-_*g*h,S*p,l*d+g*S*u+_*x*h),i.push(x*.127,.992,g*.127),s.push(E*(.92+S*.21),E,E*(.87+S*.04))},a=o*2.39996,c=Math.cos(a),l=Math.sin(a),u=.014+Math.sin(o*1.53)*.013,h=.0038+Math.cos(o*5.27)*.0012,d=.059*Math.sqrt(o/n),p=.052+.018*Math.sin(3.71*o)-d*.15,m=a+Math.sin(o*5.93)*1.85,x=Math.cos(m),g=Math.sin(m),f=e.length/3;M(0,-1,.49),M(0,1,.55),M(1,0,1.57+.31*Math.cos(o*5.68)),r.push(f,f+1,f+2)}return t.setAttribute("position",new Qt(e,3)),t.setAttribute("normal",new Qt(i,3)),t.setAttribute("color",new Qt(s,3)),t.setIndex(r),t}function s2(){let n=new Nr({side:Te,vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 base = (modelMatrix * instanceMatrix[3]).xyz;
      float range = distance(cameraPosition,base);
      transformed.y *= 1.-smoothstep(7.,16.,range);
    `),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      // Both sides scatter light, especially when backlit.
      normal *= faceDirection;
    `)},n}function r2(n,t,e,i,s,r,o){let a=37034,c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l=i2(o?10:21),u=s2(),h=new Y,d=new Ve,p=new Zt,m=Math.ceil(17/s);for(let x=0;x<t;x+=m){let g=Math.min(t,x+m),f=[],M=i(x+g>>1);h.set(M.x,Rp-.001,M.z);for(let E=x;E<g;E++){let T=i(E),I=i(E+1),v=(r(E)?.685:.3)+.093,b=1.017,L=b-v,C=!r(E)&&r(E-1),B=!r(E)&&r(E+1);for(let z of[-1,1]){let Z=z*(e+(v+b)*.5),X=Math.hypot(I.x-T.x-(I.tz-T.tz)*Z,I.z-T.z+(I.tx-T.tx)*Z),$=Math.floor(X*L*(o?42:161)+c());for(let H=0;H<$;H++){let tt=c(),it=c(),Mt=z*(e+v+L*it);if(C&&tt*X<.13||B&&(1-tt)*X<.13)continue;let St=T.x-T.tz*Mt+tt*(I.x-T.x-(I.tz-T.tz)*Mt),It=T.z+T.tx*Mt+tt*(I.z-T.z+(I.tx-T.tx)*Mt),Nt=.49+.26*Math.sin(St*2.17+It*1.52)+.2*Math.sin(St*4.21-It*3.76);if(c()>.54+.48*Nt||c()>it*2.5+.29)continue;let at=(.66+c()*.62)*(.64+Nt*.73)*Math.min(1,.46+it*1.6),st=Math.min(1,Math.max(0,.68-Nt+.47*c()+.3*(1-it)));f.push(St-h.x,It-h.z,at,st)}}}if(!f.length)continue;let S=new Is(l,u,f.length/4);S.receiveShadow=!0;for(let E=0,T=0;E<f.length;E+=4,T++){let I=f[E+3];d.position.set(f[E],0,f[E+1]),d.rotation.y=c()*Math.PI*2;let A=.75+c()*.35;d.scale.set(A,f[E+2],A),d.updateMatrix(),S.setMatrixAt(T,d.matrix),p.setRGB(.109+.133*I,.252+.057*I,.059+.037*I).multiplyScalar(.84+c()*.44),S.setColorAt(T,p)}let _=new Pa;_.position.copy(h),_.addLevel(S,0),_.addLevel(new Qe,16+(g-x)*s*.5+e+2),n.add(_)}}function Cp({root:n,ground:t,arena:e,N:i,H:s,at:r,curb:o,step:a}){let c=!!n.userData.handset,l=e2(i,s,r,o,c?1024:2048),u=new pe(new wn(1600,1600),n2(t,l,e));u.rotation.x=-Math.PI/2,u.position.y=Rp,u.receiveShadow=!0,n.add(u),r2(n,i,s,r,a,o,c)}var Ad=apexScene.images["pavement_asphalt.jpg"];var Rd=apexScene.images["pavement_nor_gl.jpg"];var Cd=apexScene.images["pavement_rough.jpg"];var Id=apexScene.images["pavement_lawn.jpg"];var Pd=new Map;function Ip(n){if(!Pd.has(n)){let t=new Image;t.src=n,Pd.set(n,t)}return Pd.get(n)}async function Pp(){await Promise.all([Ad,Rd,Cd,Id].map(n=>Ip(n).decode()))}function wh(n,t=!0){let e=Ip(n),i=new je(e);return i.wrapS=i.wrapT=zn,t&&(i.colorSpace=Ne),i.anisotropy=8,e.complete?i.needsUpdate=!0:e.addEventListener("load",()=>{i.needsUpdate=!0},{once:!0}),i}function o2(n,t){let e=n({map:wh(Ad),normalMap:wh(Rd,!1),roughnessMap:wh(Cd,!1),normalScale:new Wt(.66,.66),roughness:.81,metalness:0});return e.onBeforeCompile=i=>{i.uniforms.halfRoad={value:t},i.vertexShader=`attribute vec4 aRoute; varying vec4 vRoute;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRoute = aRoute;`),i.fragmentShader=`uniform float halfRoad; varying vec4 vRoute;
`+i.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        // Broad tonal mottling and infrequent aggregate patches at different scales.
        vec2 uvCoarse = mat2(.8,.6,-.6,.8) * vMapUv;
        float mottling = clamp((texture2D(map,uvCoarse*.124).g-.064)*23.,-1.,1.);
        float patchTone = clamp((texture2D(map,uvCoarse*.041).g-.064)*24.,-1.,1.);
        float stone = clamp((diffuseColor.g-.064)*10.,-.6,1.3);
        float edge = abs(vRoute.x)-halfRoad;
        float along = vRoute.y;
        float slip = vRoute.x-vRoute.z*.77;
        float loadTurn = vRoute.w;
        float groove = abs(abs(slip)-.535);
        float beside = abs(abs(slip+.30+patchTone*.22)-.55);
        float faint = 1.-smoothstep(.025,.42,beside);
        float rubber = (.21*(1.-smoothstep(.05,1.85,abs(slip))) +
                       .23*(1.-smoothstep(.04,.48,groove)) + .13*faint) * loadTurn;
        // Uneven streaks left by locking a pair of wheels when approaching a bend.
        float tread = abs(abs(slip+.72+.16*sin(.32*along)+patchTone*.14)-.535);
        float drag = smoothstep(.22,.93,loadTurn)*smoothstep(-.1,.66,sin(.34*along)+mottling*.58);
        float aa = max(.002,fwidth(vRoute.x));
        float fade = .15/(.15+aa);
        rubber += drag * (.24+.08*stone) * (1.-smoothstep(.035,.124+aa,tread)) * fade;
        // A wider second entry line sits outside the ideal apex and occasionally locks.
        float missed = abs(abs(vRoute.x-.15*vRoute.z+.21*sin(.17*along))-.59);
        float brake = smoothstep(-.22,.60,patchTone+.54*sin(.19*along));
        rubber += (.08+.11*brake)*loadTurn * (1.-smoothstep(.005,.39+aa,missed)) * sqrt(fade);
        rubber += (.05+.08*mottling)*loadTurn * (1.-smoothstep(.045,.114+aa,missed)) * fade;
        rubber = min(rubber,.68);
        // Slight join in the paving, patched in places. Fade narrow details at distance.
        float joint = abs(vRoute.x-halfRoad*.39 + .011*mottling+.015*patchTone);
        float seam = (1.-smoothstep(.002,.017+aa,joint))*.02/(.02+aa);
        float grit = smoothstep(-.6,.25,edge+stone*.075+mottling*.16);
        float wear = 1. + stone*.39 + mottling*.20 + patchTone*.17;
        diffuseColor.rgb = vec3(.175,.172,.181)*wear*(1.-rubber)*(1.-seam*(.16+.16*patchTone));
        diffuseColor.rgb *= 1.-grit*vec3(.09,.13,.18);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - rubber*.09 + grit*.13 + patchTone*.04,.44,.91);
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        // Flatten the bright specular lobe on dry aggregate at low sun angles.
        vec3 glint = reflectedLight.directSpecular;
        reflectedLight.directSpecular *= (.46 - rubber*.27)/(1. + glint.g*.51);
      `)},e}function a2(n){return n("kerb-weathering",256,1024,(t,e,i,s)=>{t.fillStyle="#f6f6f6",t.fillRect(0,0,e,i);for(let r=0;r<480;r++){let o=s()*e,a=s()*i;t.fillStyle="rgba(49,46,47,"+(.018+s()*.08)+")",t.fillRect(o,a,1+s()*6,5+s()*180)}for(let r=0;r<32;r++){let o=s()*e*.8,a=s()*i,c=s()*130+10,l=s()*66-33;for(let u=0;u<35;u++){let h=o+(s()+s()-1)*20,d=a+s()*60;t.beginPath(),t.moveTo(h,d),t.lineTo(h+l,d+c),t.strokeStyle="rgba(31,29,32,"+(.025+s()*.16)+")",t.lineWidth=s()*2,t.stroke()}}for(let r=0;r<4;r++)t.fillStyle="rgba(36,27,26,.54)",t.fillRect(0,r*256,e,2),t.fillStyle="rgba(240,238,229,.35)",t.fillRect(0,r*256+2,e,1);for(let r=0;r<23500;r++){let o=s()*e,a=s()*i,c=o<11||o>e-11||a%256<4;t.fillStyle="rgba(46,42,40,"+(c?s()*.48:s()*.22)+")",t.fillRect(o,a,s()*(c?8:3),s()*(c?9:3))}},!0)}function l2(n,t,e,i,s,r){function o(x){let g=0;for(let f=-5;f<=5;f++)g+=e(x+f*1.6).k*(6-Math.abs(f));return g/36}let a=[],c=[],l=[];for(let x=0;x<n;x++){let g=x*t,f=o(g),M=0;for(let T=0;T<=16;T+=2)M=Math.max(M,Math.abs(o(g+T))*(1-T/29));let S=Math.tanh(f*55),_=Math.tanh(43*o(g+21)+37*o(g+42)+23*o(g+61)),E=1-s((Math.abs(e(g).k)*i-.156)*9,0,1);a.push((i-.79)*E*r(-_*.75,S,s((Math.abs(f)-.003)*55,0,1))),c.push(s((Math.max(Math.abs(f),M)-.003)*34,.055,1)),l.push(s((M-.006)*103,0,2.999))}let u=5+i,h=Array.from({length:41},(x,g)=>Math.exp(-.5*((g-20)*t/u)**2)),d=h.reduce((x,g)=>x+g,0),p=a.map((x,g)=>h.reduce((f,M,S)=>f+M*a[(g+S-20+2*n)%n],0)/d);function m(x,g){let f=g/t,M=Math.floor(f);return r(x[(M+n)%n],x[(M+1+n)%n],f-M)}return{line:p,load:c,urgency:l,interpolate:m}}function Lp({root:n,guide:t,N:e,H:i,W:s,L:r,step:o,at:a,sample:c,paint:l,Quads:u,solid:h,basic:d,dbl:p,arena:m,shift:x,clamp:g,mix:f}){let M=new u,S=new u,_=new u,E=new u,T=[],{line:I,load:A,urgency:v,interpolate:b}=l2(e,o,c,i,g,f),L=(st,dt,_t,ft,Ft,lt,mt,k,yt=0,Tt=1,Ut=1)=>{st.face(x(dt,ft,lt),x(dt,Ft,mt),x(_t,Ft,mt),x(_t,ft,lt),k,0,yt,Ut,Tt)},C=st=>Math.max(Math.abs(a(st-2).k),Math.abs(a(st).k),Math.abs(a(st+2).k))>.016&&st*o>4&&(e-st)*o>4,B=[[0,.003],[.115,.023],[.51,.042],[.586,.029],[.685,-.029]];for(let st=0;st<e;st++){let dt=a(st),_t=a(st+1),ft=st*o,Ft=(st+1)%e,lt=i+.205;L(M,dt,_t,-lt,lt,0,0,16777215),T.push(-lt,ft,I[st],A[st],lt,ft,I[st],A[st],lt,ft+o,I[Ft],A[Ft],-lt,ft+o,I[Ft],A[Ft]);for(let mt of[-1,1]){let k=st/8;if(L(S,dt,_t,mt*(i-.168),mt*(i-.044),.005,.005,"#edece2",k,k+.125),C(st)){let yt=Math.floor(st/2)%2===0,Tt=yt?"#e2dfd4":m?"#ca353d":"#c84549",Ut=yt?"#beb8aa":"#9b3b3b";for(let Lt=1;Lt<B.length;Lt++){let[re,Dt]=B[Lt-1],[Jt,ne]=B[Lt];_.face(x(dt,mt*(i+re),Dt),x(dt,mt*(i+Jt),ne),x(_t,mt*(i+Jt),ne),x(_t,mt*(i+re),Dt),Lt===4?Ut:Tt,re/.685,k,Jt/.685,k+.125);for(let le of[-1,1])if(!C(st+le)){let V=le===1?_t:dt;_.face(x(V,mt*(i+re),-.03),x(V,mt*(i+re),Dt),x(V,mt*(i+Jt),ne),x(V,mt*(i+Jt),-.03),Ut)}}}L(E,dt,_t,mt*(i+.51),mt*(i+1.94),-.016,-.016,16777215)}}for(let st=0,dt=0;st<M.p.length;st+=3,dt+=2)M.t[dt]=M.p[st]/2.1,M.t[dt+1]=-M.p[st+2]/2.1;M.addTo(n,o2(h,i)).geometry.setAttribute("aRoute",new Qt(T,4));let Z=new u;for(let st=0;st<e;st++)for(let dt of[-1,1])L(Z,a(st),a(st+1),dt*(i+.205),dt*(i+.3),0,-.03,"#5a554e",st/8,(st+1)/8);let X=a2(l);Z.addTo(n,h({map:X,side:p})),S.addTo(n,h({map:X,side:p,roughness:.84,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),_.addTo(n,h({map:X.clone(),side:p,roughness:.81}));let $=l("tyre-contact",64,16,(st,dt,_t)=>{let ft=st.createLinearGradient(0,0,dt,0);ft.addColorStop(0,"rgba(5,8,11,0)"),ft.addColorStop(.32,"rgba(5,8,11,.17)"),ft.addColorStop(.52,"rgba(5,8,11,.74)"),ft.addColorStop(.79,"rgba(5,8,11,.47)"),ft.addColorStop(1,"rgba(5,8,11,0)"),st.fillStyle=ft,st.fillRect(0,0,dt,_t)});E.addTo(n,d({map:$,transparent:!0,depthWrite:!1,side:p}),!1,!1),Cp({root:n,ground:wh(Id),arena:m,N:e,H:i,at:a,curb:C,step:o});let H=new u,tt=new Zt,it=["#00f377","#b6ff24","#ff9611","#ff2718"].map(st=>new Zt(st)),Mt=Math.max(1,Math.floor(r/1.95)),St=r/Mt,It=g(s*.078,.46,.78);for(let st=0;st<Mt;st++){let dt=(st+.5)*St,_t=b(v,dt);tt.copy(it[Math.floor(_t)]).lerp(it[Math.floor(_t)+1],_t%1);let ft=(Ft,lt)=>{let mt=dt+St*lt,k=c(mt);return x(k,b(I,mt)+Ft,.018)};H.face(ft(-It,-.53),ft(0,-.23),ft(0,.51),ft(-It,.21),tt),H.face(ft(0,-.23),ft(It,-.53),ft(It,.21),ft(0,.51),tt)}let Nt=l("arrow-fade",16,128,(st,dt,_t)=>{let ft=st.createLinearGradient(0,0,0,_t);ft.addColorStop(0,"rgba(255,255,255,.95)"),ft.addColorStop(.3,"rgba(255,255,255,.89)"),ft.addColorStop(1,"rgba(255,255,255,.36)"),st.fillStyle=ft,st.fillRect(0,0,dt,_t)}),at=d({map:Nt,transparent:!0,opacity:.65,toneMapped:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3});return at.onBeforeCompile=st=>{st.fragmentShader=st.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      diffuseColor.a *= mix(.27,1.,smoothstep(.75,4.25,1./gl_FragCoord.w));
    `)},H.addTo(t,at,!1,!1),{strip:L}}var Dp=apexScene.images["scenery-trees.webp"];var Th=2*Math.PI,{sin:Ah,cos:Rh,sqrt:c2}=Math,Eh=(n,t,e)=>new Y(n,t,e),ui=(n,t,e)=>Eh(Rh(n)*t,e,Ah(n)*t);function h2(n,t){return t("twig-clusters",1024,512,(e,i,s,r)=>{let o=[[171,234,205],[305,252,168],[210,390,142],[357,447,171],[926,251,144],[1034,405,131],[2554,495,156],[2704,529,165]],a=document.createElement("canvas");a.width=a.height=256;let c=a.getContext("2d");for(let l=0;l<o.length;l++){c.clearRect(0,0,256,256),c.save(),c.translate(128,128),c.fillStyle="#fff";for(let p=0;p<24;p++){let m=p*2.4+r()*.5,x=43+r()*60;for(let g=0;g<9;g++){let f=m+(r()-.5)*.59,M=x*(.47+r()*.54),S=M*Rh(f),_=M*Ah(f),E=3+r()*11;c.beginPath();for(let T=0;T<8;T++){let I=S+(r()-.5)*E*2,A=_+(r()-.5)*E*1.53;c.moveTo(I,A),c.ellipse(I,A,2+r()*5,1.1+r()*2.5,f+r()*2,0,Th)}c.fill()}}c.globalCompositeOperation="source-in";let[u,h,d]=o[l];c.drawImage(n,u,h,d,d,-128,-128,256,256),c.restore(),e.drawImage(a,l%4*256,(l>>2)*256)}})}var Ch=class{positions=[];normals=[];colors=[];uv=[];indices=[];vertex(t,e,i,s,r,o){this.positions.push(t.x,t.y,t.z),this.normals.push(e.x,e.y,e.z),this.colors.push(i.r*s,i.g*s,i.b*s),this.uv.push(r,o)}finish(t,e,i){var o;if(!this.indices.length){(o=e.map)==null||o.dispose(),e.dispose();return}let s=new Ce;s.setIndex(this.indices);for(let[a,c,l]of[["position",this.positions,3],["normal",this.normals,3],["color",this.colors,3],["uv",this.uv,2]])s.setAttribute(a,new Qt(c,l));let r=new pe(s,e);r.castShadow=r.receiveShadow=!0,r.name=i,t.add(r)}};function Up(n,t,e){let i=new Ch,s=new Ch,r=new Zt("#cabdaa");function o(u,h,d,p,m=5){let x=h.clone().sub(u),g=x.length();x.normalize();let f=Eh(0,0,1).cross(x).normalize(),M=x.clone().cross(f),S=i.positions.length/3;for(let _=0;_<=m;_++){let E=_*Th/m,T=f.clone().multiplyScalar(Rh(E)).addScaledVector(M,Ah(E)),I=.68+e()*.28;if(i.vertex(u.clone().addScaledVector(T,d),T,r,I*(u.y<.1?.41:.89),2*_/m,0),i.vertex(h.clone().addScaledVector(T,p),T,r,I,2*_/m,g*.84),_){let A=S+(_-1)*2;i.indices.push(A,A+2,A+1,A+1,A+2,A+3)}}}function a(u,h,d,p,m,x,g=3){let f=e()*Th;for(let M=0;M<g;M++){let S=f+2.4*M,_=(M===0?1.02:-.47)+e()*.74,E=ui(S,h,(e()-.5)*d*.61),T=ui(S+Math.PI/2,Ah(_)*h,Rh(_)*d),I=u.clone().add(ui(S,h*.23,(e()-.5)*d*.54)),A=m.clone().add(ui(S,.19,.19)),v=E.clone().cross(T).normalize().multiplyScalar(h*.24),b=(x===3?6:x===1?4:0)+Math.floor(e()*(x===0?4:2)),L=e()<.5?1:-1,C=s.positions.length/3,B=(.78+e()*.29)*(.94+.21*m.y);for(let z=0;z<4;z++){let Z=z===1||z===2?1:-1,X=z<2?-1:1,$=I.clone().addScaledVector(E,Z).addScaledVector(T,X).addScaledVector(v,Z*X),H=A.clone().addScaledVector(E,.68*Z/h).addScaledVector(T,.68*X/d).normalize();s.vertex($,H,p,B*(1+.18*H.y),(b%4+.5+Z*L*.46)*.25,((b>>2)+.5+X*.46)*.5)}s.indices.push(C,C+1,C+2,C+2,C+3,C)}}function c(u,h,d,p,m){let x=m===3,g=m===2,f=m===1,M=new Zt(g?"#bed4d2":x?"#b5c5a8":f?"#cfd8b9":"#e0e7cf");M.multiplyScalar((.78+e()*.53)*(x?1:1.18)),M.r*=.83+e()*.45;let S=e()*Th,_=Eh(u,-.09,h);if(x){for(let C=0;C<8;C++){let B=S+C*2.4,z=C<6?.3:.09,Z=(C<6?.28:.58)+e()*.21,X=_.clone().add(ui(B,p*z,Z*d)),$=p*(.253+e()*.126);a(X,$,d*.49,M,ui(B,.8,Z),m,2)}return}let E=d*(f?.017:g?.026:.023),T=ui(S,d*e()*(g?.135:.063),0),I=[_],A=_,v=E*1.46;for(let C=1;C<7;C++){let B=C/6,z=_.clone().addScaledVector(T,B);z.y+=d*(.064+(C-1)*.157),z.add(ui(S+C*3.01,B*E*(g?2.89:1.35),0));let Z=E*(1.12-B*.95);o(A,z,v,Z,C<4?9:6),I.push(z),A=z,v=Z}for(let C=0;C<4;C++){let B=_.clone().add(ui(S+C*1.57,E*(2.06+e()*1.23),-E*.34));o(I[1],B,E*.67,E*.38,4)}let b=g?11:15,L=p*(f?.33:.36);for(let C=0;C<b;C++){let B=(C+e()*.6)/b,z=2.06+B*3.29,Z=I[Math.floor(z)].clone().lerp(I[Math.ceil(z)],z%1),X=S+C*2.4+e()*.62,$=g?1.12-B*.69:c2(Math.max(.05,1-(B*1.3-.37)**2)),H=L*$*(.74+e()*.38),tt=d*(g?.091:f?.187:.155)*(.71+e()*.47),it=Z.clone().add(ui(X-.11,H*.51,tt*(g?.75:.43))),Mt=E*(.58-B*.31);o(Z,it,Mt,Mt*.57);for(let St of[-1,1]){let It=X+St*(.39+e()*.57),Nt=it.clone().add(ui(It,H*(.46+e()*.22),tt*(g?.39:.82)*(St===1?.65:1.08)));o(it,Nt,Mt*.59,Mt*.15,4);let at=p*(f?.257:.215)*(.72+e()*.55),st=ui(X+St*.31,$,B-.17);a(Nt,at,at*(g?.52:f?1.21:.84),M,st,m)}C%2===0&&a(it,p*.159,d*(g?.063:.139),M,ui(X,.55,B),m,2)}a(A,p*.231,d*.14,M,Eh(0,1,0),m,4)}function l(u){let h=t("tree-bark",128,256,(p,m,x)=>{p.drawImage(n,332,677,48,84,0,0,m,x)},!0);i.finish(u,new tn({map:h,vertexColors:!0,roughness:.99}),"Boughs");let d=new Nr({map:h2(n,t),vertexColors:!0,side:Te,alphaTest:.42});d.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;
 diffuseColor.rgb *= .68;`),p.fragmentShader=p.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.48,.53,.59);`)},s.finish(u,d,"Foliage")}return{plant:c,finish:l}}var Ko=Math.PI*2,u2="#101a24",Np="#eef0ea",$n="#96a3a9",d2=(n,t,e)=>Math.max(t,Math.min(e,n)),Yn=(n,t,e)=>n+(t-n)*e;function Ud(n){let t=n|0;return()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296}var Ld=new Map;function Ri(n,t,e,i,s=!1){if(!Ld.has(n)){let o=document.createElement("canvas");o.width=t,o.height=e,i(o.getContext("2d",{willReadFrequently:!0}),t,e,Ud(1628+n.length*13)),Ld.set(n,o)}let r=new yi(Ld.get(n));return r.colorSpace=Ne,s&&(r.wrapS=r.wrapT=zn),r.anisotropy=8,r}function f2(n){return Ri(n?"field":"asphalt",512,512,(t,e,i,s)=>{let r=t.createImageData(e,i),o=r.data,a=[4,8,32,128].map(c=>{let l=Float32Array.from({length:c*c},()=>s()-.5);return(u,h)=>{let d=u/e*c,p=h/i*c,m=Math.floor(d),x=Math.floor(p),g=(f,M)=>l[f%c+M%c*c];return Yn(Yn(g(m,x),g(m+1,x),d-m),Yn(g(m,x+1),g(m+1,x+1),d-m),p-x)}});for(let c=0;c<i;c++)for(let l=0;l<e;l++){let u=(l+c*e)*4,h=a[0](l,c)*.7+a[1](l,c)*.4,d=a[2](l,c)*.6+a[3](l,c),p=s()-.5;if(n){let m=Math.floor(l/64)%2*6+d*23+h*31+p*39;o[u]=102+m,o[u+1]=125+m,o[u+2]=70+m*.61}else{let m=d*14+h*11+p*35+(s()<.04?s()*45:0);o[u]=93+m,o[u+1]=96+m,o[u+2]=102+m}o[u+3]=255}if(t.putImageData(r,0,0),n)for(let c=0;c<26e3;c++)t.fillStyle=s()>.5?"rgba(83,95,38,.28)":"rgba(225,224,128,.34)",t.fillRect(s()*e,s()*i,1,1+s()*2.4)},!0)}function p2(n){return Ri("sign"+n,1024,128,(t,e,i,s)=>{t.fillStyle=n?"#17232c":"#1d3e43",t.fillRect(0,0,e,i),t.textBaseline="middle",t.textAlign="center",t.fillStyle="#e4e7df",t.font="italic 900 94px Arial Black, sans-serif",t.fillText("APEX",285,69),t.fillStyle="#b9cd8e",t.fillRect(481,26,4,76),t.font="bold 44px Arial, sans-serif",t.fillStyle="#eae9dd",t.fillText(n?"P I T    L A N E":"START   /   FINISH",720,68);for(let r=0;r<e;r++)t.fillStyle="rgba(23,30,35,"+(.02+s()*.08)+")",t.fillRect(r,0,1,i);for(let r of[8,i-8])for(let o=12;o<=e;o+=100)t.fillStyle="#9ca6a4",t.fillRect(o,r,4,4)})}var Fp=[[0,628,59,714,288],[635,1023,0,717,815],[1037,1584,77,718,1260],[1618,2171,313,723,1882]],Gi;async function Bp(){let n=new Image;n.src=Dp,await n.decode(),Gi=document.createElement("canvas"),Gi.width=4*768,Gi.height=832;let t=Gi.getContext("2d");for(let[e,[i,s]]of Fp.entries()){let r=64+e*768,o=s-i;t.drawImage(n,i,0,o,n.height,r,56,o,n.height)}}var qn=class{constructor(){this.p=[],this.t=[],this.i=[],this.c=[],this.tmp=new Zt}face(t,e,i,s,r=16777215,o=0,a=0,c=1,l=1){let u=this.p.length/3;this.p.push(...t,...e,...i,...s),this.t.push(o,a,c,a,c,l,o,l);let{r:h,g:d,b:p}=this.tmp.set(r);for(let m=0;m<4;m++)this.c.push(h,d,p);this.i.push(u,u+1,u+2,u,u+2,u+3)}addTo(t,e,i=!1,s=!0){var a;if(!this.i.length){(a=e.map)==null||a.dispose(),e.dispose();return}let r=new Ce;r.setIndex(this.i),r.setAttribute("position",new Qt(this.p,3)),r.setAttribute("uv",new Qt(this.t,2)),r.setAttribute("color",new Qt(this.c,3)),r.computeVertexNormals(),e.vertexColors=!0;let o=new pe(r,e);return o.castShadow=i,o.receiveShadow=s,t.add(o),o}},Ai=n=>new tn({roughness:.82,metalness:.02,...n}),Jr=n=>new ii(n),Qa=Te;function Kr(n,t,e,i,s=!0){if(!i.length){t.dispose(),e.dispose();return}let r=new Is(t,e,i.length),o=new Ve,a=new Zt;for(let c=0;c<i.length;c++){let[l,u,h,d,p,m,x,g,f=0,M=0]=i[c];o.position.set(l,u,h),o.rotation.set(f,x,M,"YXZ"),o.scale.set(d,p,m),o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,a.set(g))}return r.castShadow=s,r.receiveShadow=!0,n.add(r),r}function fs(n,t,e,i){return{x:n,z:t,angle:Math.atan2(e,i),at:(s,r,o)=>[n+s*i+o*e,r,t-s*e+o*i]}}function Dd(n,t,e){return fs(n.x-n.tz*e*t,n.z+n.tx*e*t,n.tz*t,-n.tx*t)}function Hi(n,t,e=0){return[n.x-n.tz*t,e,n.z+n.tx*t]}function Op(n,t={}){let{points:e,length:i,width:s,step:r}=n,o=s/2,a=e.length,c=t.venue==="arena",l=Ud(617+a),u=new Qe,h=new Qe;u.name="APEX • Circuit",u.userData.handset=!!t.handset,h.name="Driving line",u.add(h);let d=[],p=[],m=[],x=[],g=[[],[],[]],f=[],M=[],S=[new qn,new qn],_=new qn,E=new qn,T=[],I=O=>(R,F,W,q,U,J,y,w,D=0,G=0)=>O.push([...R.at(F,W,q),U,J,y,R.angle,w,D,G]),A=I(d),v=I(p),b=I(m),L=I(f),C=(O,R,F,W,q,U,J)=>x.push([...O.at(R,F,W),q,U,q,O.angle,J]),B=(O,R,F,W,q,U,J)=>S[J].face(O.at(R-q/2,F-U/2,W),O.at(R+q/2,F-U/2,W),O.at(R+q/2,F+U/2,W),O.at(R-q/2,F+U/2,W)),z=(O,R,F,W=0)=>_.face(O.at(-R/2,-.013,F/2+W),O.at(R/2,-.013,F/2+W),O.at(R/2,-.013,-F/2+W),O.at(-R/2,-.013,-F/2+W)),Z=O=>e[(O%a+a)%a],X=O=>{let R=O/r,F=Math.floor(R),W=Z(F),q=Z(F+1),U=R-F,J=Yn(W.tx,q.tx,U),y=Yn(W.tz,q.tz,U),w=Math.hypot(J,y)||1;return{x:Yn(W.x,q.x,U),z:Yn(W.z,q.z,U),tx:J/w,tz:y/w,k:Yn(W.k,q.k,U)}},$=new Map,H=12;e.forEach(O=>{let R=Math.floor(O.x/H)*4096+Math.floor(O.z/H);$.has(R)||$.set(R,[]),$.get(R).push(O)});function tt(O,R,F){let W=Math.floor((O-F)/H),q=Math.floor((O+F)/H),U=Math.floor((R-F)/H),J=Math.floor((R+F)/H);for(let y=W;y<=q;y++)for(let w=U;w<=J;w++){let D=$.get(y*4096+w);if(D){for(let G of D)if((G.x-O)**2+(G.z-R)**2<F*F)return!1}}return!0}function it(O,R,F){return T.every(W=>(W.x-O)**2+(W.z-R)**2>(W.r+F)**2)}Lp({root:u,guide:h,N:a,H:o,W:s,L:i,step:r,at:Z,sample:X,paint:Ri,Quads:qn,solid:Ai,basic:Jr,dbl:Qa,arena:c,shift:Hi,clamp:d2,mix:Yn});let Mt=new qn,St=e[0],It=fs(St.x,St.z,-St.tx,-St.tz),Nt=(O,R,F,W,q)=>{let U=X(O-W*.5),J=X(O+W*.5),y=R-F*.5,w=R+F*.5;Mt.face(Hi(U,y,.012),Hi(U,w,.012),Hi(J,w,.012),Hi(J,y,.012),q)};for(let O=0;O<Math.min(12,Math.floor(i/9));O++){let R=-3-O*3,F=s*.215*(O%2?1:-1);Nt(R,F,1.61,.1,Np);for(let W of[-1,1])Nt(R-.39,F+W*.76,.09,.77,Np)}let at=Math.round(s/.34),st=s/at;for(let O=0;O<at;O++)for(let R=0;R<3;R++)Nt((R-1)*st,-o+(O+.5)*st,st,st,(O+R)%2?"#2d343b":"#f5f6ef");Mt.addTo(u,Ai({polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1}));let dt=s+3.5,_t="#9da6aa",ft="#38454a",Ft="#bdbdb7";for(let O of[-1,1]){let R=O*dt/2;A(It,R,.33,0,.79,.71,.92,Ft),v(It,R,.7,0,.6,.037,.8,ft);for(let F of[-.26,.26])v(It,R,2.58,F,.14,3.8,.16,_t),v(It,R-O*.44,3.37,F,.103,1.38,.126,_t,0,O*.78);for(let F=0;F<6;F++)v(It,R,1+F*.63,0,.067,.82,.065,_t,F%2?.69:-.69);for(let F of[-.3,.3])for(let W of[-.23,.23])C(It,R+W,.758,F,.05,.091,ft)}for(let O of[-.26,.26]){for(let W of[3.81,4.46])v(It,0,W,O,dt+.18,.09,.105,_t);let R=Math.ceil(dt/.54),F=dt/R;for(let W=0;W<R;W++)v(It,-dt/2+(W+.5)*F,4.13,O,.052,Math.hypot(.65,F),.06,_t,0,(W%2?1:-1)*Math.atan2(F,.65))}let lt=Math.min(7,dt*.68);for(let O of[It,fs(St.x,St.z,St.tx,St.tz)])v(O,0,4.13,.33,lt+.06,.91,.062,ft),B(O,0,4.13,.366,lt,.85,0);v(It,0,3.47,0,1.87,.53,.25,u2);for(let O of[-.75,.75])v(It,O,3.73,0,.047,.19,.046,ft);for(let O=-2;O<=2;O++)for(let R of[3.37,3.58]){let F=O*.36;v(It,F,R+.095,.2,.23,.025,.15,"#20272c",.12),M.push([...It.at(F,R,.137),.163,.163,.067,It.angle,"#46f28e"])}T.push({x:St.x,z:St.z,r:o+2});let mt=new qn,k=-Math.sign(e.reduce((O,R)=>O+R.x*R.tz-R.z*R.tx,0))||1;for(let O of[-1,1]){let R=e.map((q,U)=>{if(O===k||q.k*O>.074||q.k*O<-.007)return 0;let[J,,y]=Hi(q,(o+4.52)*O);return tt(J,y,o+4.25)?3.06:0});for(let q of[-1,1])for(let U=0;U<a+12;U++){let J=(q*U+2*a)%a;R[J]=Math.min(R[J],R[(J+a-q)%a]+r*.24)}let F=0,W={x:1/0,z:1/0};for(let q=0;q<a;q++){let U=e[q],J=Z(q+1),y=q*r,w=Hi(U,(o+1.46)*O),D=Hi(J,(o+1.46)*O),G=D[0]-w[0],nt=D[2]-w[2],Q=Math.hypot(G,nt);if(Q<.01)continue;if(O===k&&Math.min(y,i-y)<Math.min(27,i*.078)){let Me=fs((w[0]+D[0])/2,(w[2]+D[2])/2,nt/Q*O,-G/Q*O),Ge=new Zt((q<a/2?q:q-a)%2?"#b9303a":"#e6e6dc");Ge.multiplyScalar(.81+l()*.23),L(Me,0,.326,0,Q-.012,.706,.586,Ge);for(let Rn of[-.39,.39])v(Me,Rn*Q,.39,.299,.032,.56,.022,Ge);F=.26;continue}let pt=-O*(Z(q-4).k+U.k*2+Z(q+4).k)*.25,ot=R[q],gt=R[(q+1)%a],xt=ot>0||gt>0;if(xt){let Me=fs((w[0]+D[0])/2,(w[2]+D[2])/2,nt/Q*O,-G/Q*O);A(Me,0,.029,.21,Q+.009,.118,.2,q%7?"#838674":"#90947d")}let bt=Hi(U,(o+1.46+ot)*O),Vt=Hi(J,(o+1.46+gt)*O),he=Math.hypot(bt[0]-Vt[0],bt[2]-Vt[2]);if(xt){let Me=(Ge,Rn)=>Hi(Ge,(o+1.46+Rn)*O,-.016);mt.face(Me(U,ot-.77),Me(U,ot+.77),Me(J,gt+.77),Me(J,gt-.77))}let Se=pt>.019||c&&pt>.01?3:pt<-.057&&!xt?1:2;for(;F<he;F+=.599){let Me=F/he,Ge=Yn(bt[0],Vt[0],Me),Rn=Yn(bt[2],Vt[2],Me);if(Math.hypot(W.x-Ge,W.z-Rn)<.4)continue;W.x=Ge,W.z=Rn;let Ki=(O===k?1.19:.94)*(.76+l()*.49),fi=new Zt("#454746").multiplyScalar(Ki);g[Se-1].push([Ge,-.028,Rn,1,.99+l()*.025,1,l()*Ko,fi])}F-=he}}let yt=Ri("setback",64,16,(O,R,F)=>{let W=O.createLinearGradient(0,0,R,0);W.addColorStop(0,"rgba(9,15,10,0)"),W.addColorStop(.44,"rgba(9,15,10,.69)"),W.addColorStop(.59,"rgba(9,15,10,.68)"),W.addColorStop(1,"rgba(10,17,10,0)"),O.fillStyle=W,O.fillRect(0,0,R,F)});mt.addTo(u,Jr({map:yt,transparent:!0,side:Qa,depthWrite:!1,forceSinglePass:!0}),!1,!1);let Tt=Ri("moulding",256,128,(O,R,F,W)=>{for(let q=0;q<F;q++){let U=251-(q/F)**6*68-Math.min(.5,q/F)*11;O.fillStyle="rgb("+U+","+U+","+U+")",O.fillRect(0,q,R,1)}for(let q=0;q<5;q++){let U=41+42*q;O.fillStyle="rgba(49,47,43,.18)",O.fillRect(U,21,6,90),O.fillStyle="rgba(255,255,248,.6)",O.fillRect(U+5,21,3,87)}for(let q=0;q<7200;q++)O.fillStyle="rgba(24,25,26,"+W()**3*.34+")",O.fillRect(W()*R,F*(1-W()**2),q<50?5+W()*41:1,1)});Kr(u,new mn,Ai({map:Tt,roughness:.62}),f);let Ut=(O,R,F,W)=>{let q=O.createImageData(R,F);for(let U=0;U<F;U++)for(let J=0;J<R;J++){let y=U%19,D=1-.56*(Math.abs(U/F-.5)*2)**7,G=y<2?83:y<3?-25:(J+Math.abs(U%38-19)*.41)%17<1.8?32:0,nt=(212+W()*48-G-(W()<.04?50:0))*D;q.data.set([nt,nt,nt,255],(J+U*R)*4)}O.putImageData(q,0,0)};g.forEach((O,R)=>{if(!O.length)return;let F=(R+1)*.208,W=[[.285,0,0,.47]];for(let y=0;y<=R;y++)W.push([.315,y*.208+.101,y+.5,1.2]),y!==R&&W.push([.298,(y+1)*.208,y+1,.62]);W.push([.306,F-.026,R+.87,1.07],[.258,F,R+.59,1.26],[.186,F,R+.57,.92],[.165,F-.047,R+.19,.34],[.001,F-.171,R+.03,.03]),t.handset&&W.splice(0,W.length,[.305,0,0,.55],[.315,F-.022,R+.94,1.09],[.255,F,R+.6,1.3],[.178,F-.012,R+.5,.63],[.001,F-.09,R+.07,.04]);let q=new Ua(W.map(([y,w])=>new Wt(y,w)),t.handset?6:i>800?7:9),U=[];for(let y=0;y<q.attributes.position.count;y++){let[,,w,D]=W[y%W.length];q.attributes.uv.setY(y,w),U.push(D,D,D)}q.setAttribute("color",new Qt(U,3));let J=Ri("tread",512,96,Ut,!0);Kr(u,q,Ai({map:J,vertexColors:!0,roughness:.88}),O,!1)});function Lt(O,R,F,W,q){let U=X(O);for(let J of[0,3,7,13,21]){let y=Dd(U,R,o+(q?10.6:5.8)+W*.5+J),w=!0;for(let G=-F/2;G<=F/2+.01;G+=1.5){for(let nt=-W/2;nt<=W/2+.01;nt+=1.5){let[Q,,pt]=y.at(G,0,nt);if(!tt(Q,pt,o+3.23)||!it(Q,pt,.42)){w=!1;break}}if(!w)break}if(!w)continue;T.push({x:y.x,z:y.z,r:Math.hypot(F,W)*.51});let D=W+2.9;A(y,0,-.052,.51,F+2,.068,D,"#747b7d");for(let G=-F*.5+1;G<=F*.5;G+=3.85)A(y,G,-.014,W*.5+1.43,.087,.008,.84,"#eceadf");return z(y,F*1.51,W*2.45),q?Dt(y,F,W):re(y,F,W),!0}return!1}function re(O,R,F){let W=F/2,q=Math.floor(R/4.5),U=R/q;A(O,0,1.51,-.77,R,3.09,F-1.54,"#59636a"),A(O,0,.022,W-.57,R,.09,2.3,"#8c9190");let J=new qn;for(let Q of[-1,1]){let[pt,,ot]=O.at(Q*(R*.5+.146),0,-.18),gt=fs(pt,ot,Q*Math.cos(O.angle),-Q*Math.sin(O.angle)),xt=W-.17;J.face(gt.at(-xt,0,0),gt.at(xt,0,0),gt.at(xt,3.107,0),gt.at(-xt,3.107,0)),v(gt,0,.075,.024,xt*2,.15,.072,ft),v(gt,0,3.076,.033,xt*2,.083,.086,$n);for(let bt of[-xt,xt])v(gt,bt,1.54,.044,.089,3.11,.078,$n);for(let bt=-xt+.2;bt<xt;bt+=1.0825)v(gt,bt,1.54,.018,.034,3.06,.041,"#79878d");v(gt,2.48,1.137,.069,1.42,2.31,.078,ft),v(gt,2.48,1.118,.117,1.29,2.21,.047,"#66747c"),v(gt,2.93,.97,.18,.21,.04,.07,$n),b(gt,2.48,1.67,.156,.93,.53,.061,"#253942"),v(gt,2.48,2.56,.131,1.69,.105,.35,ft),A(gt,2.48,2.51,.274,1.27,.043,.049,"#dfded4"),C(gt,3.96,1.541,.114,.138,3.125,_t);for(let bt of[.32,1.53,2.82])v(gt,3.96,bt,.104,.22,.047,.18,ft)}let y=Ri("pit siding",1024,368,(Q,pt,ot,gt)=>{Q.fillStyle="#687781",Q.fillRect(0,0,pt,ot),Q.fillStyle="#435260",Q.fillRect(0,ot*.78,pt,ot),Q.fillStyle="#e2e6df",Q.fillRect(0,ot*.776,pt,4),Q.textBaseline="middle",Q.font="900 184px Arial, sans-serif",Q.fillText("01",92,175),Q.fillStyle="#27333b",Q.font="italic 900 72px Arial Black, sans-serif",Q.fillText("APEX",361,126),Q.font="bold 32px Arial, sans-serif",Q.fillText("P I T   L A N E",370,205);for(let xt=0;xt<pt;xt+=16){Q.fillStyle="rgba(20,27,31,.21)",Q.fillRect(xt,0,3,ot),Q.fillStyle="rgba(249,248,236,.19)",Q.fillRect(xt+4,0,2,ot);for(let bt of[16,128,239,344])Q.fillStyle="rgba(32,34,36,.43)",Q.fillRect(xt+9,bt,3,3)}for(let xt=0;xt<pt;xt++){let bt=gt()**4;Q.fillStyle="rgba(26,26,22,"+bt*.31+")",Q.fillRect(xt,0,1,18+bt*86),Q.fillRect(xt,ot,1,-bt*45)}});J.addTo(u,Ai({map:y,roughness:.64,metalness:.22}));let w=new qn;for(let Q=0;Q<q;Q++){let pt=-R/2+(Q+.5)*U,ot=W-1.48,gt=Q===1||Q===q-2,xt=gt?2.13:.13;if(A(O,pt,1.47,ot,U-.17,2.85,.08,"#141d21"),gt){A(O,pt,.54,ot+.59,1.46,.93,.59,"#48312f"),v(O,pt,1.03,ot+.59,1.51,.063,.62,"#909698");for(let Vt=.33;Vt<.9;Vt+=.17)v(O,pt,Vt,ot+.91,1.26,.026,.031,$n)}let bt=U*.5-.18;if(w.face(O.at(pt-bt,xt,ot+.09),O.at(pt+bt,xt,ot+.09),O.at(pt+bt,2.91,ot+.09),O.at(pt-bt,2.91,ot+.09),Q%3?"#a9b2b4":"#9aa2a5",0,0,1,(2.91-xt)*1.4),!gt){b(O,pt,1.7,ot+.11,U-.72,.35,.04,"#334047");for(let Vt=-1;Vt<2;Vt++)v(O,pt+Vt*.95,1.7,ot+.14,.06,.36,.02,$n)}v(O,pt,xt,ot+.1,U-.35,.069,.08,"#31383d"),v(O,pt,2.94,W+.25,1.46,.045,.13,"#e2e5da")}let D=Ri("shutters",128,128,(Q,pt,ot,gt)=>{for(let xt=0;xt<ot;xt++){let bt=xt%16/16,Vt=218-100*bt**7+Math.sin(bt*Ko)*16+gt()*12;Q.fillStyle="rgb("+Vt+","+Vt+","+Vt+")",Q.fillRect(0,xt,pt,1)}},!0);w.addTo(u,Ai({map:D,roughness:.51,metalness:.27}));for(let Q=0;Q<=q;Q++){let pt=-R/2+Q*U;A(O,pt,1.51,W-.94,.26,3.06,1.24,"#989e9d"),v(O,pt,1.51,W+.28,.11,3.12,.14,$n),v(O,pt,2.59,W+.67,.067,1.08,.07,$n,.78),v(O,pt,3.07,W+.21,.12,.095,2.87,ft),A(O,pt,.27,W+.27,.28,.56,.3,"#929795")}v(O,0,3.19,.48,R+1,.17,F+2.24,"#b9bdbb"),v(O,0,3.24,W+1.57,R+1.06,.24,.1,ft);for(let Q of[3.51,3.85,4.19])v(O,0,Q,W+.85,R,.045,.044,ft);for(let Q=-R/2;Q<=R/2;Q+=U/2)v(O,Q,3.74,W+.85,.056,.98,.056,ft);let G=Math.min(R*.47,13),nt=R*.19;A(O,nt,4.31,-.32,G,2.18,5.4,"#848d8f"),b(O,nt,4.42,2.41,G-.2,1.56,.11,"#354b55");for(let Q of[-1,1]){let pt=nt+Q*G/2;b(O,pt,4.42,.57,.085,1.56,3.56,"#364950");for(let ot=0;ot<=4;ot++)v(O,pt+Q*.064,4.42,-1.21+.89*ot,.065,1.59,.065,ft)}for(let Q=0;Q<=9;Q++)v(O,nt-G/2+G*Q/9,4.42,2.51,.061,1.74,.12,ft);v(O,nt,5.45,-.18,G+1.11,.14,6.44,"#d2d4cd"),v(O,nt,5.51,3.09,G+1.22,.211,.11,ft),v(O,nt,3.57,2.53,G+.12,.13,.17,$n),B(O,-R*.19,3.762,W+.912,6.59,.83,1);for(let Q=0;Q<2;Q++){let pt=Q*2-R*.4;A(O,pt,3.72,-1.69,1.54,.91,1.28,"#afb5b4");for(let ot=0;ot<6;ot++)v(O,pt,3.5+ot*.102,-1.036,1.21,.045,.04,ft)}C(O,nt,6.32,-2.2,.061,1.82,$n)}function Dt(O,R,F){let q=(F-1.5)/6,U=Math.floor(R/.56);for(let J=0;J<6;J++){let y=.41*J+.49,w=F/2-.79-q*J;A(O,0,y/2-.03,w,R,y+.04,q,"#949b99"),v(O,0,y-.05,w+q/2,R,.12,.06,"#646e70");for(let D=0;D<U;D++){if(D%12<2)continue;let G=-R*.5+(D+.6)*.56,nt=new Zt(J%4<2?"#314750":"#566b73").multiplyScalar(.81+l()*.32);A(O,G,y+.09,w,.47,.125,.41,nt),A(O,G,y+.264,w-.19,.466,.38,.084,nt,-.19)}}for(let J of[-.5,-.25,0,.25,.5]){let y=R*J;v(O,y,2.51,-F*.43,.14,5.19,.21,$n),v(O,y,5.32,0,.14,.2,F+1,ft,-.096),v(O,y,4.78,-1.34,.094,.13,4.1,"#607176",-.324)}v(O,0,5.53,0,R+1,.15,F+1.51,"#bec3c1",-.096),v(O,0,5.97,F/2+.72,R+1,.29,.11,ft);for(let J=0;J<F+1;J+=1.08)v(O,0,5.38+(J-F/2)*.096,J-F/2,R,.073,.07,"#687478");for(let J of[-1,1]){let y=R/2*J,w=F/2-.79-q*2.5;for(let D=0;D<6;D++)C(O,y,.91+D*.41,F/2-.79-q*D,.051,1.1,_t);for(let D of[2.07,2.49])v(O,y,D,w,.052,.046,Math.hypot(q,.41)*5.5,$n,Math.atan2(.41,q))}for(let J of[.88,1.24])v(O,0,J,F/2-.14,R,.045,.045,$n);for(let J=-R/2;J<=R/2;J+=1.8)C(O,J,.61,F/2-.14,.044,1.29,_t)}let Jt=!1;for(let O=0;O<18&&!Jt;O++)for(let R of[k,-k])if(Jt=Lt(11+i*O/18,R,39,9,!1),Jt)break;let ne=0;for(let O of[i*.44,i*.69,i*.24,i*.82]){if(ne>=(c?3:1))break;Lt(O,k,27,7.5,!0)&&ne++}let le=e.slice().sort((O,R)=>O.x-R.x||O.z-R.z);function V(O){let R=[];for(let F of O){for(;R.length>1;){let W=R[R.length-2],q=R[R.length-1];if((q.x-W.x)*(F.z-W.z)-(F.x-W.x)*(q.z-W.z)>0)break;R.pop()}R.push(F)}return R.pop(),R}let P=[...V(le),...V(le.reverse())],K=P.map((O,R)=>{let F=P[(R+P.length-1)%P.length],W=P[(R+1)%P.length],q=(o+(c?6.7:10.8))/Math.hypot(W.z-F.z,W.x-F.x);return[O.x+(W.z-F.z)*q,O.z-(W.x-F.x)*q]}),rt=c?2.65:2.19;function wt(O,R){let F=R[0]-O[0],W=R[1]-O[1],q=Math.hypot(F,W);if(q<.1)return;let U=fs((O[0]+R[0])/2,(O[1]+R[1])/2,-W/q,F/q);if(!it(U.x,U.z,q*.5))return;let J=-q/2,y=q/2;E.face(U.at(J,.07,0),U.at(y,.07,0),U.at(y,rt,0),U.at(J,rt,0),16777215,0,0,q/1.47,rt/1.47),C(U,J,rt/2,0,.079,rt+.12,$n),v(U,0,rt,0,q+.024,.046,.048,ft),v(U,0,.084,0,q+.024,.064,.064,ft),c&&(v(U,J,rt+.21,.13,.058,.51,.065,$n,.55),v(U,0,rt+.42,.265,q+.025,.034,.037,ft),E.face(U.at(J,rt,0),U.at(y,rt,0),U.at(y,rt+.42,.265),U.at(J,rt+.42,.265),16777215,0,0,q/1.47,.34))}let ut=K[0];for(let O=1;O<=K.length;O++){let R=K[O%K.length],F=Math.hypot(R[0]-ut[0],R[1]-ut[1]);if(F<3.5&&O!==K.length)continue;let W=Math.ceil(F/4.9),q=ut;for(let U=1;U<=W;U++){let J=[Yn(q[0],R[0],U/W),Yn(q[1],R[1],U/W)];wt(ut,J),ut=J}}let Gt=Ri("mesh",256,256,(O,R,F)=>{O.lineWidth=1.02,O.strokeStyle="#424944",O.beginPath();for(let W=-16;W<32;W++)O.moveTo(W*16,0),O.lineTo((W+16)*16,256),O.moveTo(W*16,0),O.lineTo((W-16)*16,256);O.stroke()},!0);E.addTo(u,Jr({map:Gt,side:Qa,transparent:!0,opacity:.68,depthWrite:!1,forceSinglePass:!0}),!1,!1);let At=c?35:55;for(let O=25;O<i;O+=At){let R=(O-25)%(At*4)===0?-k:k,F=Dd(X(O),R,o+7.8);if(!it(F.x,F.z,1.32)||!tt(F.x,F.z,o+5))continue;let W=c?13:10.8;A(F,0,.24,0,.51,.54,.51,Ft),C(F,0,W/2,0,.145,W,"#d5d8d3"),C(F,0,1.14,0,.214,1.37,"#9da5a7"),v(F,0,W-.09,0,1.82,.088,.09,ft);for(let q=-1;q<=1;q++)v(F,.59*q,W,.16,.54,.44,.23,ft,.5),A(F,.59*q,W-.069,.272,.463,.365,.024,"#d7dbce",.5);T.push({x:F.x,z:F.z,r:.87})}let zt=Math.max(68,...e.map(O=>Math.hypot(O.x,O.z)));if(Gi){let F=function(U,J,y,w,D){let[G,nt,Q,pt,ot]=Fp[w],gt=y/(pt-Q)*(.84+l()*.37),xt=(nt-G)*gt;if(!D){if(!tt(U,J,o+11+xt*.38)||!it(U,J,xt*.26))return;T.push({x:U,z:J,r:xt*.18});let j=fs(U,J,0,1);z(j,xt*1.92,xt*1.61),w!==3&&z(j,y*.35,y*.36),R.plant(U,J,y,xt,w);return}let bt=l()>.5,Vt=(bt?ot-nt:G-ot)*gt,he=Vt+xt,Se=(64+w*768)/Gi.width,Me=(nt-G)/Gi.width,Ge=bt?Se+Me:Se,Rn=bt?Se:Se+Me,Ki=1-(pt+56)/Gi.height,fi=1-(Q+56)/Gi.height,oa=new Zt(l()>.4?"#e4fbff":"#fff8e0").multiplyScalar(.72+l()*.61),ll=Math.atan2(J,U)+(l()-.5)*.87,Xh=Math.sin(U*.73+J*.31),ao=y*Xh*(w===3?.21:.058),Li=fs(U,J,Math.cos(ll),Math.sin(ll));z(Li,xt*1.91,xt*1.58);let cl=w===3?-y*.36:-.39;O.face(Li.at(Vt*1.12,cl,0),Li.at(he*1.12,cl,0),Li.at(he*1.12+ao,y,xt*.09),Li.at(Vt*1.12+ao,y,xt*.09),oa,Ge,Ki,Rn,fi);for(let j=O.c.length-12;j<O.c.length-6;j++)O.c[j]*=.31;let hl=Vt*1.08+ao*.67,N=he*1.08+ao*.67;O.face(Li.at(hl,y*.51,xt*.48),Li.at(N,y*.54,xt*.5),Li.at(N,y*.75,-xt*.43),Li.at(hl,y*.7,-xt*.4),oa,Ge,Yn(Ki,fi,.25),Rn,fi)},O=new qn,R=Up(Gi,Ri,Ud(9327+a));for(let U=0;U<(c?7:15);U++){let J=Dd(X((U+l())/(c?7:15)*i),k,o+17+l()*10),y=l()<.55?0:1;for(let w=0;w<7;w++){let[D,,G]=J.at(l()*21-10.5,0,l()*9),nt=w>3?3:w===0&&l()<.46?2:y;F(D,G,nt===3?1.4+l()*2.5:5.2+l()*6.5,nt,!1)}}let W=Math.round(Ko*(zt+45)/3.1);for(let U=0;U<W;U++){let J=(U+l()*.72)*Ko/W,y=8*Math.cos(7*J)+3.8*Math.sin(14*J),w=zt+41+y+l()*18,D=5.5+1.85*Math.sin(J*5)+1.39*Math.sin(J*12)+l()*3.2;F(Math.cos(J)*w,Math.sin(J)*w,D,l()>.22?0:1,!0);let G=zt+34+y+l()*5;F(Math.cos(J)*G,Math.sin(J)*G,1.4+.26*D+l()*1.3,3,!0)}for(let U=0;U<K.length;U++){let J=K[U],y=K[(U+1)%K.length],w=y[0]-J[0],D=y[1]-J[1],G=Math.hypot(w,D),nt=9+1.8*Math.sin(J[0]*.15+J[1]*.31);for(let Q=l()*2.2;Q<G;Q+=2.15){let pt=J[0]+(w*Q+D*nt)/G,ot=J[1]+(D*Q-w*nt)/G,gt=Math.sin(pt*.28+ot*.072)+Math.sin(ot*.24-pt*.034);gt<-1.14||!it(pt,ot,1.54)||F(pt,ot,1.65+.62*gt+l()*1.1,3,!1)}}R.finish(u);let q=new je(Gi);q.colorSpace=Ne,q.anisotropy=4,q.needsUpdate=!0,O.addTo(u,Jr({map:q,side:Qa,alphaTest:.42}),!0,!1)}let Ot;if(!c){let F=[],W=[],q=[],U=[],J=f2(!0);for(let w=0;w<=8;w++){let D=w/8;for(let G=0;G<560;G++){let nt=Ko*G/560,Q=zt+53+106*D,pt=Math.cos(nt)*Q,ot=Math.sin(nt)*Q,gt=6.6+2.8*Math.sin(nt*3)+2.2*Math.cos(nt*7)+Math.sin(nt*27)*.57+Math.sin(nt*65)*.33+l()*.38,xt=Math.sin(Math.PI*D)*(gt+.71*Math.sin(ot*.44+pt*.13))-.33;F.push(pt,xt,ot),W.push(pt/51,ot/51);let bt=(.57+D*.63)*(.92+.16*l());U.push(bt*.34,bt*.51,bt*.98);let Vt=w*560+G,he=w*560+(G+1)%560;w<8&&q.push(Vt,he,Vt+560,he,he+560,Vt+560)}}let y=new Ce;y.setIndex(q),y.setAttribute("position",new Qt(F,3)),y.setAttribute("uv",new Qt(W,2)),y.setAttribute("color",new Qt(U,3)),y.computeVertexNormals(),Ot=new pe(y,Ai({map:J,vertexColors:!0,roughness:1})),u.add(Ot)}if(c){let O=[new qn,new qn];for(let R=0;R<24;R++){let F=R*Ko/24,W=zt+68+l()*52,q=9+l()**2*22,U=fs(W*Math.cos(F),W*Math.sin(F),-Math.cos(F),-Math.sin(F)),J=10+l()*12,y=R%2?"#788999":"#869499",w=O[R%2],D=Math.max(3,Math.round(q/3.1));A(U,0,q/2,0,J,q,13,y);for(let G of[-1,1]){let nt=G*6.57,Q=G*(J*.5+.08);w.face(U.at(-J/2+.1,.25,nt),U.at(J/2-.1,.25,nt),U.at(J/2-.1,q-.38,nt),U.at(-J/2+.1,q-.38,nt),16777215,0,0,Math.ceil(J/1.5)/8,D/12),w.face(U.at(Q,.25,-6.4),U.at(Q,.25,6.4),U.at(Q,q-.38,6.4),U.at(Q,q-.38,-6.4),"#acbbcc",0,0,1,D/12)}A(U,0,q+.71,0,J*.45,1.5,7.5,"#9eaab1"),R%5===0&&C(U,0,q+2.3,0,.16,5,"#5b6d81")}O.forEach((R,F)=>{let W=Ri("office"+".".repeat(F),256,576,(q,U,J,y)=>{q.fillStyle=F?"#abbac2":"#466072",q.fillRect(0,0,U,J);let w=["#456477","#405b6e","#587485","#3d5972","#628197"];for(let D=0;D<12;D++)for(let G=0;G<8;G++){let nt=G*32,Q=D*48;q.fillStyle=w[Math.floor(y()*w.length)],q.fillRect(nt+2,Q+3,F?27:30,F?30:43),q.fillStyle="#8aa2ab",q.fillRect(nt+2,Q+3,F?27:30,2),q.fillStyle="rgba(192,210,226,.3)",q.fillRect(nt+5,Q+6,23,4+y()*10),q.fillStyle="rgba(36,55,74,.5)",q.fillRect(nt+2,Q+6,2,24)}},!0);R.addTo(u,Jr({map:W,side:Qa}),!1,!1)})}let Et=Ri("shade",64,64,(O,R,F)=>{let W=O.createRadialGradient(32,32,0,32,32,32);W.addColorStop(0,"rgba(8,21,14,.61)"),W.addColorStop(.55,"rgba(11,23,17,.28)"),W.addColorStop(1,"rgba(8,16,11,0)"),O.fillStyle=W,O.fillRect(0,0,R,F)});return _.addTo(u,Jr({map:Et,transparent:!0,depthWrite:!1}),!1,!1),S.forEach((O,R)=>O.addTo(u,Ai({map:p2(R),roughness:.63}),!1)),Kr(u,new mn,Ai(),d),Kr(u,new mn,Ai({metalness:.5,roughness:.39}),p),Kr(u,new mn,Ai({metalness:.54,roughness:.16,envMapIntensity:1.3}),m),Kr(u,new os(.45,.54,1,9),Ai({metalness:.43,roughness:.42}),x),Kr(u,new zi(.5,12,8),Jr({toneMapped:!1}),M,!1),{root:u,guide:h,hills:Ot}}var{sin:Ns,cos:Fs,PI:Nd,max:Bs,min:Qr,atan2:zp,abs:kp,exp:m2}=Math,Os=(n=0,t=0,e=0)=>new Y(n,t,e);function Gp(n,t=!1){let e=new Set;n.traverse(i=>{if(i.material){for(let s of[].concat(i.material))if(!e.has(s)){e.add(s);for(let r of Object.values(s)){if(!(r!=null&&r.isTexture)||e.has(r))continue;e.add(r),r.anisotropy=Qr(r.anisotropy,2);let o=r.image;if(!t||!(o!=null&&o.width)||r.isDataTexture||o.width*o.height<9e5)continue;let a=document.createElement("canvas");a.width=Math.ceil(o.width/2),a.height=Math.ceil(o.height/2);let c=a.getContext("2d");c&&(c.drawImage(o,0,0,a.width,a.height),r.image=a,r.needsUpdate=!0)}}}})}function ja(n){if(!n)return;n.removeFromParent();let t=new Set;n.traverse(e=>{if(e.isInstancedMesh&&t.add(e),e.geometry&&t.add(e.geometry),e.material)for(let i of[].concat(e.material)){t.add(i);for(let s of Object.values(i))s!=null&&s.isTexture&&!s.isRenderTargetTexture&&t.add(s)}}),t.forEach(e=>e.dispose())}function Vp(n,t){let e=Tp(n);return t&&Gp(e.root),e.eye.set(0,.846,.304),e.look.set(0,-.225,-3.7),e}function Hp(n){return Object.assign(Object.create(n),{number:n.cfg.number,color:n.cfg.color})}var Ih=class{constructor(t,e){this.cfg=e,this.handset=document.body.hasAttribute("data-handset"),this.lens=new mh,this.renderer=new hh({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});let i=this.renderer;i.shadowMap.enabled=!0,i.shadowMap.type=fc,i.toneMapping=bc,this.scene=new Lr,this.fill=new Or(15201023,.71),this.scene.add(this.fill,this.fill.target);let s=this.scene;this.sky=hp(i,s),t.addEventListener("webglcontextrestored",()=>this.dropProbe()),s.fog=new Ia(13031143,44,310),s.environmentIntensity=.92,s.add(new Oa(14806527,11971483,.43)),this.sun=new gh(s),this.handset&&(this.sun.close.shadow.mapSize.set(1024,1024),this.sun.far.shadow.mapSize.set(1024,1024)),this.camera=new Sn(65,1,.024,735),this.angle=-.75,this.pitch=.155,this.dist=3.85,this.overAngle=0,this.overPitch=1.1,this.zoom=1,this.time=0,this.resize()}resize(){let t=this.handset&&document.body.hasAttribute("data-wide");this.w=t?innerHeight:innerWidth,this.h=t?innerWidth:innerHeight,this.ratio=Qr(devicePixelRatio,1.75,Math.sqrt(35e5/(this.w*this.h)));let e=this.cfg.low?455e3:92e4,i=Qr(this.ratio,Math.sqrt(e/(this.w*this.h)),this.cfg.low?1.25:1.65);this.renderer.setPixelRatio(this.handset?i:this.cfg.low?Qr(this.ratio,.82):this.ratio),this.renderer.setSize(this.w,this.h,!1),this.renderer.shadowMap.enabled=!this.cfg.low,this.camera.aspect=this.w/this.h,this.dirty=!0}changeTrack(t,e){var r;if(this.track===t&&this.venue===e)return;let i=Op(t,{venue:e,handset:this.handset});this.handset&&Gp(i.root,!0),this.dropProbe(),ja((r=this.world)==null?void 0:r.root),this.track=t,this.venue=e,this.world=i,this.scene.add(i.root);let s=new vi().setFromPoints(t.points.map(o=>Os(o.x,0,o.z)));this.middle=s.getCenter(Os()),this.span=s.getSize(Os()),this.dirty=!0}changeCar(){var t;ja((t=this.kart)==null?void 0:t.root),this.kart=Vp(this.cfg,this.handset),this.assignedProbe=void 0,this.scene.add(this.kart.root),this.dirty=!0}dropProbe(){var t;(t=this.localProbe)==null||t.dispose(),this.localProbe=null,this.assignedProbe=void 0}reflectTrack(t){let e=this.kart.root;if(t&&!this.localProbe){let r=new ur(this.renderer),o=e.position.clone().add(Os(0,.78,0));e.visible=!1,this.fill.visible=!1,this.sky.position.copy(o),this.sky.material.uniforms.probe.value=!0;try{this.localProbe=r.fromScene(this.scene,0,.06,735,{size:128,position:o})}finally{r.dispose(),this.sky.material.uniforms.probe.value=!1,e.visible=!0,this.fill.visible=!0}}let i=t?this.localProbe.texture:null;if(this.assignedProbe===i)return;this.assignedProbe=i;let s=new Set;e.traverse(r=>{if(r.material)for(let o of[].concat(r.material))o.isMeshStandardMaterial&&s.add(o)});for(let r of s)r.envMap=i,r.envMapIntensity=r.roughness<.16?2.35:1.36,r.needsUpdate=!0}projection(t,e=0,i=0,s=this){let r=s.camera;r.fov===t&&s.vx===e&&s.vy===i&&s.vw===s.w&&s.vh===this.h||(r.fov=t,r.setViewOffset(s.w,this.h,-s.w*e,-this.h*i,s.w,this.h),s.vx=e,s.vy=i,s.vw=s.w,s.vh=this.h)}show(t,e,i=0){if(!this.dirty&&t!=="race")return;this.dirty=!1,this.time+=i;let s=t==="race"&&e.contest,r=s&&s.second;if(this.pair&&(this.pair.second!==r||this.pair.left.kart!==this.kart)&&(ja(this.pair.right.kart.root),this.pair=null,this.chase=null),!r)return this.drawView(t,e,i);if(!this.pair){let d=Vp(r.cfg,!1);this.scene.add(d.root),this.pair={second:r,left:{camera:this.camera.clone(),kart:this.kart},right:{camera:this.camera.clone(),kart:d},field:[...s.bots||[],Hp(e),Hp(r)]}}let{left:o,right:a}=this.pair,c=this.renderer,l=c.getPixelRatio(),u=c.domElement.width,h=c.domElement.height/l;o.w=Math.floor(u/2)/l,a.w=Math.ceil(u/2)/l,c.setScissorTest(!0);try{for(let d of[o,a]){let p=d===o?0:o.w;c.setViewport(p,0,d.w,h),c.setScissor(p,0,d.w,h),o.kart.root.visible=d===o,a.kart.root.visible=d===a,this.drawView(t,d===o?e:r,i,d)}}finally{c.setScissorTest(!1),c.setScissor(0,0,this.w,this.h),c.setViewport(0,0,this.w,this.h),o.kart.root.visible=!0,a.kart.root.visible=!1}}drawView(t,e,i,s=this){var _,E,T,I,A,v;let r=s!==this,o=t==="race",a=t==="preview",c=t==="garage",l=s.camera,u=s.kart,h=u.root,d=this.track,p=s.w/this.h,m=p<1.13,x=d.points[0],g=o?(_=e.drill)==null?void 0:_.turn:void 0;this.mark!==g&&(ja(this.marks),this.marks=null,this.mark=g,g&&(this.marks=ap(d,e.drill),this.scene.add(this.marks))),this.world.guide.visible=(o||a)&&this.cfg.guide,this.handset&&this.world.hills&&(this.world.hills.visible=!a),h.visible=!a,this.scene.fog.near=a?220:24,this.scene.fog.far=a?530:268;let f=o&&(r?e.cfg.first:this.cfg.first),M=a?1.75:f||c&&this.detail?.048:.16;if(l.near!==M&&(l.near=M,l.updateProjectionMatrix()),u.update({steer:o?e.steer:0,speed:o?e.speed:0,first:f,rpm:o?e.rpm:0,time:this.time,dt:i}),l.up.set(0,1,0),o){h.position.set(e.x,.008,e.z),h.rotation.y=-e.yaw;let b=kp(e.speed),L=(e.grass?.007:65e-5)*Qr(1,b/4)*(Ns(this.time*77)+Ns(this.time*59));if(f){let C=(this.handset||r)&&m,B=C?Yt(2*Math.atan((r?.78:.57)/p)*180/Nd,77,101):68+(p<1.28?8:0);this.projection(B+Qr(1.8,b*.074),0,C?r?-.027:-.055:0,s),l.position.copy(u.eye).applyQuaternion(h.quaternion).add(h.position),l.position.y+=L;let z=u.look.clone();z.x+=Yt(e.yawRate*.095,-.12,.12)*-z.z,l.lookAt(z.applyQuaternion(h.quaternion).add(h.position)),l.rotateZ(.009*e.lat/10)}else{this.projection((this.handset&&m?61:r?60:54)+b*.28,0,0,s),(s.chase==null||i===0)&&(s.chase=e.yaw),s.chase+=zp(Ns(e.yaw-s.chase),Fs(e.yaw-s.chase))*(1-m2(-i*11));let C=(p<1?r?4.8:5:3.85)+b*.025;l.position.set(e.x-C*Ns(s.chase),1.84+b*.022+L,e.z+C*Fs(s.chase)),l.lookAt(e.x+Ns(e.yaw)*3.85,.27,e.z-Fs(e.yaw)*3.85)}}else if(a){let b=this.handset&&p<1;this.projection(b?2*Math.atan(.405/p)*180/Nd:44);let L=(b?Bs(this.span.x,this.span.z,52)*1.52:Bs(this.span.x/p,this.span.z,52)*1.69)/this.zoom;this.handset&&(this.scene.fog.near=Bs(220,L-18),this.scene.fog.far=Bs(530,L+390)),l.position.copy(this.overTarget).add(Os(Ns(this.overAngle)*Fs(this.overPitch),Ns(this.overPitch),Fs(this.overAngle)*Fs(this.overPitch)).multiplyScalar(L)),l.lookAt(this.overTarget)}else{let b=d.points[Math.min(Math.round(17/d.step),Math.floor(d.points.length/10))];h.position.set(b.x,.009,b.z),h.rotation.y=-zp(b.tx,-b.tz);let L=this.angle,C=this.pitch,B=this.dist;if(this.handset){let Z=m?c?Bs(.34/p,.63):Bs(.298/p,.53):c?Bs(.58/p,.285):Bs(.55/p,.34);this.projection(2*Math.atan(Z)*180/Nd,m?-.012:.2,m?c?-.275:-.13:c?-.01:-.1)}else this.projection((c?35:34)*Bs(.82,Qr(2.35,1.65/p)),m?c?.03:.12:c?.16:.17,m?c?-.17:-.025:c?.015:-.101);let z=c&&this.detail?(this.detail==="glove"?Os(.104,.454,-.157):Os(0,.567,.036)).applyQuaternion(h.quaternion).add(h.position):h.position.clone().add(Os(0,.48,0));l.position.copy(z).add(Os(Ns(L)*Fs(C),Ns(C),-Fs(L)*Fs(C)).multiplyScalar(B).applyQuaternion(h.quaternion)),l.lookAt(z)}(!o||f)&&(s.chase=null);let S=r?this.pair.field:o&&((T=(E=e.contest)==null?void 0:E.bots)!=null&&T.length)?e.contest.bots:void 0;((I=this.rivals)==null?void 0:I.bots)!==S&&(ja((A=this.rivals)==null?void 0:A.root),this.rivals=S?Ep(S):null,this.rivals&&this.scene.add(this.rivals.root)),(v=this.rivals)==null||v.update(e,l,f,r&&s===this.pair.right?0:i),this.fill.visible=!a,this.fill.intensity=o?.38:1.46,this.fill.position.copy(l.position),this.fill.position.y+=1.9,this.fill.target.position.copy(h.position),this.sun.update(h.position,o?e.yaw:null,this.cfg.low),this.reflectTrack(!this.handset&&!o&&!a&&!this.cfg.low),this.sky.position.copy(l.position),!r&&!this.handset&&!a&&!this.cfg.low?this.lens.draw(this.renderer,this.scene,l,o?0:this.dist,o?kp(e.speed):0,f):(this.lens.dispose(),this.renderer.render(this.scene,l))}};function Wp(n,t,e){let{turns:i}=t,s=i.length,r=i.indexOf(e);if(r<0)return null;let o=i[(r+s-1)%s].s-(r===0?n.length:0),a=i[(r+1)%s].s+(r===s-1?n.length:0),c=Math.min((e.s-o)*.76,55,Math.max(30,e.s-e.start+12)),l=Math.min((a-e.s)*.64,41,Math.max(20,e.end-e.s+6)),u=Math.round((e.s-c)/n.step),h=(u+n.points.length)%n.points.length,d=u*n.step;return{turn:e,index:h,start:d,approach:e.s-d,length:e.s+l-d,attempt:1,best:0}}var Wi=["#d9ff43","#53c6ff","#ff916b"];function zs(n){return(n.direction==="left"?"左":"右")+(n.radius<14?"急弯":n.radius>=34?"缓弯":"弯")}function Xp(n){return n.angle>=140&&n.radius<25?"回头弯，提前收油，视线跟着出口移动。":n.radius<14?"弯前先减速，过弯心后逐渐回正。":n.radius>=34?"视线放远，保持平顺转向，留意外侧路肩。":"入弯前控制好速度，看向出口，回正后再加速。"}function $p(n,t,e){let i=$r(n).turns;t.innerHTML=i.map(a=>{let c=Wi[Math.min(2,Math.floor(3*a.s/n.length))];return`<button class="atlas-pin" data-a="pin:${a.id}" title="${a.label} · ${zs(a)} · 查看练习路段" style="--stripe:${c}">${a.label}</button>`}).join("");let s=Array.from(t.children),r=e.middle.clone(),o=document.querySelector(".previewbar");return()=>{if(t.hidden)return;let a=o.getBoundingClientRect(),c=innerWidth<660||innerHeight<500,l=c?16:23,u=c?23:34,h=[];i.forEach((d,p)=>{r.set(d.x,.09,d.z).project(e.camera);let m=(r.x+1)*e.w*.5,x=(1-r.y)*e.h*.5,g=r.z>1||r.z<-1||m<l||m>e.w-l||x<u+8||x>e.h-6||x-u<a.bottom+4&&m>a.left-l&&m<a.right+l||h.some(M=>Math.abs(M.x-m)<2*l&&Math.abs(M.y-x)<u),f=s[p];f.hidden=g,g||(f.style.left=Math.round(m)+"px",f.style.top=Math.round(x)+"px",h.push({x:m,y:x}))})}}var $e="#122636",Xi="#516673",g2="#cbd6d9",ks="#ffffff",Fd=["#7e9d12","#167eb0","#d95630"];var Vs=Math.round;function x2(n){function t(c,l,u,h,d=600,p=$e,m="left",x=1700){n.font=d+" "+h+'px Arial, "Microsoft YaHei", sans-serif',n.textBaseline="middle",n.textAlign=m,n.fillStyle=p,n.fillText(String(c),l,u,x)}function e(c,l,u,h,d){n.fillStyle=d,n.fillRect(c,l,u,h)}function i(c,l){n.strokeStyle=c,n.lineWidth=l,n.stroke()}function s(c,l,u,h,d=g2,p=1){n.beginPath(),n.moveTo(c,l),n.lineTo(u,h),i(d,p)}function r(c,l,u,h){n.fillStyle=h,n.beginPath(),n.arc(c,l,u,0,2*Math.PI),n.fill()}function o(c,l,u,h=0){n.save(),n.translate(c,l),n.rotate(h),n.scale(u,u),e(-1.7,-3.2,3.4,6.4,$e);for(let d=0;d<6;d++)for(let p=d%2;p<3;p+=2)e(p-1.5,d-3,1,1,ks);n.restore()}function a(c,l,u,h=0,d=$e){n.save(),n.translate(c,l),n.rotate(h),n.scale(u,u),n.fillStyle=d,n.fill(new Path2D("M-0.72 -0.82 L0.85 0 L-0.72 0.82 L-0.31 0 Z")),n.restore()}return{ctx:n,text:t,box:e,stroke:i,line:s,dot:r,flag:o,arrow:a}}function v2(n,t,e,i){let{ctx:s,box:r,text:o,line:a}=n;r(0,0,1754,1240,ks),s.save(),s.translate(64,46),s.scale(.67,.67),s.fillStyle=$e,s.fill(new Path2D("M0 34 23 2h12L12 34zm17 0L37 6l17 28H27l6-9h5l-2-4-9 13z")),s.restore(),o("APEX",107,59,26,900),a(200,46,200,70),o("赛道导览   /   CIRCUIT GUIDE",224,60,20,700,Xi),o(t,62,131,62,900,$e,"left",720),[["单圈全长",Vs(e.length)+" m"],["赛道宽度",+e.width.toFixed(1)+" m"],["最长直道",Vs(i.longestStraight)+" m"],["弯道数量",i.turns.length]].forEach(([l,u],h)=>{let d=1690-210*(3-h);h&&a(d-183,82,d-183,153),o(l,d,89,20,500,Xi,"right"),o(u,d,138,42,900,$e,"right",172)}),a(64,191,1690,191,$e,3)}function y2(n,t,e,i,s){let{ctx:r,box:o,text:a,line:c,dot:l,stroke:u}=n,h=[],d=e.length>36?15:e.length>20?18:21,p=(x,g,f)=>Math.max(g,Math.min(f,x));function m(x,g){let f=g?d:49,M=g?d:20,S=Math.atan2(x.tz,x.tx)+((g==null?void 0:g.direction)==="left"?1:-1)*Math.PI/2,_=1/0,E;for(let T=0;T<15;T++){let I=.5*i+M+16+T*12;for(let A=0;A<24;A++){let v=S+Math.ceil(A/2)*(A%2?1:-1)*Math.PI/12,b=p(x.x+I*Math.cos(v),64+f+10,s-f-10),L=p(x.y+I*Math.sin(v),212+M+10,1076-M-10),C=T*4+A*.3;if(C>=_)continue;for(let z of h)Math.abs(b-z.x)<f+z.hw+5&&Math.abs(L-z.y)<M+z.hh+5&&(C+=1e3);if(C>=_)continue;let B=i/2+6;for(let z of t){if(Math.abs(b-z.x)>f+B||Math.abs(L-z.y)>M+B)continue;let Z=Math.max(0,Math.abs(b-z.x)-f+M);if(Z*Z+(L-z.y)**2<(M+B)**2){C+=200;break}}C<_&&(E={x:b,y:L,hw:f,hh:M,p:x,turn:g},_=C)}if(_<=(T+1)*4)break}h.push(E)}m(t[0]);for(let x of e)m(t[Vs(x.s/t[1].s)%t.length],x);for(let{x,y:g,p:f}of h)c(f.x,f.y,x,g,ks,5),c(f.x,f.y,x,g,$e,2);for(let{x,y:g,p:f,turn:M,hw:S,hh:_}of h)M?(l(f.x,f.y,6,ks),l(f.x,f.y,3,$e),l(x,g,d,ks),u($e,2.5),a(M.label,x,g+1,d*.9,800,$e,"center",d*1.7)):(o(x-S,g-_,2*S,2*_,$e),a("起终点",x,g,21,700,ks,"center"))}function _2(n,t,e,i){let{box:s,line:r,text:o,dot:a,ctx:c,stroke:l,flag:u,arrow:h}=n,d=t.points.map(H=>H.x),p=t.points.map(H=>H.z),m=Math.min(...d),x=Math.max(...d),g=Math.min(...p),f=Math.max(...p),M=i-64,S=864,_=Math.min((M-156)/(x-m),(S-156)/(f-g)),E=t.points.map(H=>({...H,x:(64+i)/2+(H.x-(m+x)/2)*_,y:1288/2+(H.z-(g+f)/2)*_})),T=Math.max(10,Math.min(44,_*t.width));s(64,212,M,S,"#f5f8f8");let I=[1,2,5,10,20,25,50,100].find(H=>_*H>=105)||100,A=_*I/2;for(let H=64+A;H<i;H+=A)r(H,212,H,1076,"#e2e9eb");for(let H=212+A;H<1076;H+=A)r(64,H,i,H,"#e2e9eb");let v=E.length;function b(H){let tt=E[Math.floor(H)%v],it=E[(Math.floor(H)+1)%v],Mt=H%1;return{x:tt.x+Mt*(it.x-tt.x),y:tt.y+Mt*(it.y-tt.y)}}c.lineJoin="round",c.beginPath();for(let H of E)c.lineTo(H.x,H.y);c.closePath(),l($e,T+5),l(ks,T+1.5),Fd.forEach((H,tt)=>{let it=tt*v/3,Mt=(tt+1)*v/3,St=b(it),It=b(Mt);c.beginPath(),c.moveTo(St.x,St.y);for(let Nt=Math.floor(it)+1;Nt<Mt;Nt++)c.lineTo(E[Nt].x,E[Nt].y);c.lineTo(It.x,It.y),l(H,T-1.5)});let L=t.length*_,C=Math.max(1,Math.ceil(e.length*46/L)),B=e.filter((H,tt)=>tt%C===0),z=Math.max(6,Math.min(24,Vs(L/145)));for(let H=0;H<z;H++)for(let tt of[0,.1,-.1,.2,-.2,.3,-.3]){let it=E[Vs((H+.5+tt)*v/z)%v];if(!(Math.min(it.s,t.length-it.s)*_<32)&&!B.some(Mt=>Math.abs(Mt.s-it.s)*_<24)){h(it.x,it.y,Math.min(T*.41,14),Math.atan2(it.tz,it.tx),ks);break}}y2(n,E,B,T,i);let Z=E[0];u(Z.x,Z.y,(T+12)/6,Math.atan2(Z.tz,Z.tx));let X=1128;u(75,X,5.5),o("起终点",100,X,21),h(228,X,15),o("行驶方向",254,X,21),a(401,X,18,ks),l($e,2),o("T",401,X+1,20,700,$e,"center"),o("弯道编号",433,X,21);let $=_*I;s(i-$,X-4,$,8,$e);for(let H=0;H<=2;H++)s(i-$+H*$/2-2,X-10,4,20,$e);o(I+" m",i-$-16,X,21,700,$e,"right"),C>1&&o("弯道较密，图中仅标出部分弯号。完整列表见右侧。",794,1200,19,500,Xi)}function M2(n,{length:t,turns:e},i,s){let{ctx:r,line:o,text:a,box:c,stroke:l,arrow:u}=n,h=1690-i,d=Math.ceil(e.length/s),p=s>1,m=Math.min(90,570/Math.max(d,1)),x=Math.min(p?18:23,m*.68),g=(h+28)/s-28,f=p?16:20;a("弯道索引",i,238,29,800),a("单位  m",1690,240,19,600,Xi,"right");for(let _=0;_<s;_++){let E=i+_*(g+28),T=[E+14,E+.33*g,E+.69*g,E+g-6],I=318;c(E,I-47,g,47,"#eaf0f1"),["弯号","转向","弯心里程","半径"].forEach((A,v)=>{a(A,T[v],I-23,f,600,Xi,["left","center","right","right"][v])}),e.length||a("未识别到独立弯道",E,I+50,23,600,Xi),e.slice(_*d,(_+1)*d).forEach((A,v)=>{let b=I+(v+.5)*m,L=A.direction==="left"?-1:1,C=Math.min(2,Math.floor(A.s*3/t));o(E,b+m/2,E+g,b+m/2),c(E,b-x*.62,5,x*1.24,Fd[C]),a(A.label,T[0],b,x,800),r.save(),r.translate(T[1]-(p?x*.72:x*1.28),b),r.scale(L*x,x),r.beginPath(),r.moveTo(-.34,.5),r.lineTo(-.34,.02),r.quadraticCurveTo(-.34,-.32,.08,-.32),r.lineTo(.27,-.32),l($e,.13),u(.36,-.32,.32),r.restore(),a((L<0?"左":"右")+(p?"":"弯"),T[1]+x*.35,b,x*.92,600,$e,"center"),a(Vs(A.s),T[2],b,x,700,$e,"right"),a(Number.isFinite(A.radius)?Vs(A.radius):"—",T[3],b,x,500,Xi,"right")})}let M=Math.max(827,366+d*m),S=(1150-M-34)/3;a("赛段里程",i,M,29,800),a("单位  m",1690,M+1,19,600,Xi,"right"),Fd.forEach((_,E)=>{let T=M+37+S*(E+.5);E||o(i,T-S/2,1690,T-S/2),c(i,T-7,41,14,_),a("S"+(E+1),i+60,T,23,800),a("第"+"一二三"[E]+"段",i+126,T,21,600,Xi),a(Vs(E*t/3)+" – "+Vs((E+1)*t/3),1690,T,24,700,$e,"right")})}function qp(n,t,e=n==null?void 0:n.name){var u;if(!((u=n==null?void 0:n.points)!=null&&u.length)||n.error||!n.length)return!1;let i=String(e||"").trim()||"自建赛道",s=document.createElement("canvas");s.width=3508,s.height=2480;let r=s.getContext("2d");r.scale(2,2);let o=x2(r),a=t.turns.length>46?3:t.turns.length>20?2:1,c=1690-[0,466,634,888][a];v2(o,i,n,t),_2(o,n,t.turns,c-50),M2(o,t,c,a),o.line(64,1171,1690,1171),o.text("里程从起终点沿箭头方向累计。弯心位置与半径根据赛道中心线估算。",64,1200,19,500,Xi),o.text("模拟练习用图",1690,1200,19,700,Xi,"right");let l=document.createElement("a");return l.download=i.replace(/[\\/:*?"<>|\x00-\x1f]/g,"_")+"-赛道图.png",l.href=s.toDataURL("image/png"),l.click(),!0}var b2=Math.PI*2,Yp='Bahnschrift, Arial, "Microsoft YaHei", sans-serif',Bd=Wi[0],$i="#f6faff",jr="#091420";function Zp(n,t,e,i,s,r){let o=n.getContext("2d"),{points:a,length:c}=t,l=a.map(lt=>lt.x),u=a.map(lt=>lt.z),h=Math.min(...l),d=Math.max(...l),p=Math.min(...u),m=Math.max(...u),x={x:(h+d)/2,z:(p+m)/2},g={sectors:!0,numbers:!0},f,M,S,_,E,T,I,A=x.x,v=x.z,b=1,L,C,B=[],z,Z=lt=>({x:_+lt.x*T,y:E+lt.z*T}),X=lt=>Z(dr(t,lt)),$=(lt,mt)=>Math.hypot(lt.x-mt.x,lt.y-mt.y),H=lt=>{let mt=n.getBoundingClientRect();return document.body.hasAttribute("data-wide")?{x:lt.clientY-mt.top,y:mt.right-lt.clientX}:{x:lt.clientX-mt.left,y:lt.clientY-mt.top}};function tt(lt,mt,k,yt,Tt=1){o.beginPath(),o.arc(lt.x,lt.y,mt,0,b2),k&&(o.fillStyle=k,o.fill()),yt&&(o.strokeStyle=yt,o.lineWidth=Tt,o.stroke())}function it(lt,mt,k,yt=1){o.beginPath(),o.moveTo(lt.x,lt.y),o.lineTo(mt.x,mt.y),o.strokeStyle=k,o.lineWidth=yt,o.stroke()}function Mt(lt,mt){let k=new Path2D,yt=X(lt),Tt=X(mt);k.moveTo(yt.x,yt.y);for(let Ut=Math.floor(lt/t.step)+1;Ut*t.step<mt;Ut++){let Lt=Z(a[(Ut+a.length)%a.length]);k.lineTo(Lt.x,Lt.y)}return k.lineTo(Tt.x,Tt.y),k}function St(lt,mt,k){o.lineWidth=mt,o.strokeStyle=k,o.stroke(lt)}function It(lt,mt){let k=Z(lt);o.save(),o.translate(k.x,k.y),o.rotate(Math.atan2(lt.tz,lt.tx)),mt(),o.restore()}function Nt(){let lt=[.25,.5,1,2,5,10,20,50,100].find(k=>k*T>27)||100,mt=lt*T;o.clearRect(0,0,f,M);for(let k=Math.ceil(-_/mt);k*mt+_<f;k++){let yt=Math.floor(_+k*mt)+.5;it({x:yt,y:0},{x:yt,y:M},k%5?"#8bbdef0e":"#8bbdef1c");for(let Tt=Math.ceil(-E/mt);Tt*mt+E<M;Tt++){let Ut=Math.floor(E+Tt*mt)+.5;o.fillStyle="#9bc7ed44",o.fillRect(yt-1,Ut-1,2,2)}}for(let k=Math.ceil(-E/mt);k*mt+E<M;k++){let yt=Math.floor(E+k*mt)+.5;it({x:0,y:yt},{x:f,y:yt},k%5?"#8bbdef0e":"#8bbdef1c")}r(b,lt,mt)}function at(){o.lineJoin="round",o.lineCap="butt";let lt=Mt(0,c);if(lt.closePath(),St(lt,I+9,"#07111b88"),St(lt,I+3,"#8099ab"),St(lt,I+1,"#172634"),St(lt,I-3,"#314456"),L){let yt=Mt(L.start,L.start+L.length);St(yt,I+13,"#ecff6035"),St(yt,I+3,$i),St(yt,I,"#455457")}for(let yt=0;yt<3;yt++){let Tt=Mt(yt*c/3,(yt+1)*c/3),Ut=g.sectors?Wi[yt]:"#e3f2fc";St(Tt,Math.max(3.5,Math.min(I*.36,9)),Ut)}let mt=Math.max(4,Math.round(c/Math.max(25,105/T))),k=[...e.turns.map(yt=>yt.s),c/3,c*2/3];L&&k.push(L.start,L.start+L.length);for(let yt=0;yt<mt;yt++){let Tt=(yt+.5)*c/mt;k.some(Ut=>Math.abs(Tt-Ut-Math.round((Tt-Ut)/c)*c)*T<Math.max(12,I*.68))||It(dr(t,Tt),()=>{let Ut=Yt(I*.29,4,9);o.lineJoin="miter",o.beginPath(),o.moveTo(-Ut*.66,-Ut),o.lineTo(Ut*.6,0),o.lineTo(-Ut*.66,Ut),o.lineWidth=Ut*.89,o.strokeStyle="#152735",o.stroke(),o.lineWidth=Ut*.42,o.strokeStyle=$i,o.stroke()})}if(g.sectors)for(let yt=1;yt<=2;yt++)It(dr(t,yt*c/3),()=>{o.fillStyle=jr,o.fillRect(-2,-I*.65,4,I*1.3),o.fillStyle=$i,o.fillRect(-.85,-I*.64,1.7,I*1.28)});if(It(a[0],()=>{let yt=Math.max(4,Math.round(I/4.4)),Tt=(I+6)/yt;o.fillStyle=jr,o.fillRect(-Tt-1,-I/2-4,Tt*2+2,I+8),o.fillStyle=$i;for(let Ut=0;Ut<yt;Ut++)o.fillRect((Ut%2-1)*Tt,-I/2-3+Ut*Tt,Tt,Tt)}),L)for(let yt of[L.start,L.start+L.length])It(dr(t,yt),()=>{let Tt=I*.5+3;it({x:0,y:-Tt},{x:0,y:Tt},jr,4),it({x:0,y:-Tt},{x:0,y:Tt},$i,2);for(let Ut of[-1,1])tt({x:0,y:Tt*Ut},2.75,$i,jr)})}function st(){let lt=f<550||M<350,mt=lt?13:16,k=[],yt=a.map(Z),Tt=i?Z(i):null;Tt&&k.push({...Tt,r:18}),B=[];function Ut(ne,le,V){let P=Z(ne),K=Math.atan2(ne.tz,ne.tx)+le*Math.PI/2,rt=1/0,wt;for(let ut=0;ut<16;ut++){let Gt=K+Math.ceil(ut/2)*(ut%2?-1:1)*Math.PI/8;for(let At=0;At<3;At++){let zt=I*.5+V+(lt?6:13)+At*(lt?11:18),Ot={x:P.x+zt*Math.cos(Gt),y:P.y+zt*Math.sin(Gt),r:V},Et=ut*1.25+At*6;(Ot.x<V+3||Ot.x>f-V-3||Ot.y<V+3||Ot.y>M-V-3)&&(Et+=5e3);for(let R of k)Et+=Math.max(0,V+R.r+4-$(Ot,R))*80;if(Et>=rt)continue;let O=1/0;for(let R of yt)O=Math.min(O,(R.x-Ot.x)**2+(R.y-Ot.y)**2);if(Et+=Math.max(0,V+I/2+3-Math.sqrt(O))*24,Et<rt&&(wt=Ot,rt=Et),!Et)break}if(!rt)break}return k.push(wt),wt}let Lt=a[0],re=Z(Lt),Dt=Ut(Lt,Lt.k>0?-1:1,lt?14:19);o.textAlign="center",o.textBaseline="middle",it(re,Dt,"#f1f6ff99",1.25),o.fillStyle=jr,o.fillRect(Dt.x-19,Dt.y-10,38,20),o.font="bold 11px "+Yp,o.fillStyle=$i,o.fillText("起点",Dt.x,Dt.y+.5);let Jt=[...e.turns].sort((ne,le)=>+(le===(L==null?void 0:L.turn))-+(ne===(L==null?void 0:L.turn)));for(let ne of Jt){let le=ne===(L==null?void 0:L.turn);if(!g.numbers)continue;let V=Z(ne);if(V.x<-40||V.x>f+40||V.y<-40||V.y>M+40)continue;let P=dr(t,ne.s),K=Ut(P,ne.direction==="left"?1:-1,mt),rt=le||ne===z;it(V,K,rt?$i:"#99b1c4",rt?2:1),tt(V,rt?4:3,jr,$i,1.5),rt&&tt(K,mt+4,null,"#d9ff434f",2),tt(K,mt,rt?Bd:"#0d1b28",rt?Bd:"#9ab3c7",1.3),o.fillStyle=rt?jr:$i,o.font="bold "+(lt?10:12)+"px "+Yp,o.fillText(ne.label,K.x,K.y+1),B.push({a:V,b:K,t:ne})}if(Tt){o.save(),o.translate(Tt.x,Tt.y),o.rotate(i.yaw),tt({x:0,y:0},15,"#07111cf0",$i,1.5);let ne=new Path2D("M0 -12 L9 9 L0 5 L-9 9 Z");o.fillStyle=Bd,o.fill(ne),o.restore()}}function dt(){if(f=n.clientWidth,M=n.clientHeight,!f||!M)return;let lt=Math.min(devicePixelRatio||1,2),mt=Math.round(f*lt),k=Math.round(M*lt);(n.width!==mt||n.height!==k)&&(n.width=mt,n.height=k),o.setTransform(lt,0,0,lt,0,0);let yt=Yt(Math.min(f,M)*.2,54,116);S=Math.max(.01,Math.min((f-yt)/(d-h+t.width),(M-yt)/(m-p+t.width))),T=S*b,I=Yt(t.width*T,8,55),A=Yt(A,h-.22*f/T,d+.22*f/T),v=Yt(v,p-.22*M/T,m+.22*M/T),_=f/2-A*T,E=M/2-v*T,Nt(),at(),st()}function _t(lt,mt={x:f/2,y:M/2}){let k=Yt(b*lt,1,8),yt=(1-b/k)/T;A+=(mt.x-f/2)*yt,v+=(mt.y-M/2)*yt,b=k,b<=1&&(A=x.x,v=x.z),dt()}function ft(lt){let mt=B.find(Ut=>$(Ut.b,lt)<21||$(Ut.a,lt)<10);if(mt)return mt.t;let k,yt=I/2+11;for(let Ut of a){let Lt=$(Z(Ut),lt);Lt<yt&&(yt=Lt,k=Ut)}if(!k)return null;let Tt;yt=1/0;for(let Ut of e.turns){let Lt=Math.abs(Ut.s-k.s),re=Math.min(Lt,c-Lt);re<yt&&(Tt=Ut,yt=re)}return Tt}n.onwheel=lt=>{lt.ctrlKey||lt.metaKey||(lt.preventDefault(),_t(Math.exp(Yt(-lt.deltaY*.0018,-.45,.45)),H(lt)))},n.onpointerdown=lt=>{if(C&&lt.pointerType==="touch"&&C.id!==lt.pointerId&&!C.second){let mt=H(lt),k=C.last||C.p;C={id:C.id,second:lt.pointerId,a:k,b:mt,zoom:b,span:Math.max(1,$(k,mt)),anchor:{x:((k.x+mt.x)*.5-_)/T,z:((k.y+mt.y)*.5-E)/T}},n.setPointerCapture(lt.pointerId);return}C||lt.button!==0||(C={id:lt.pointerId,p:H(lt),oxWorld:A,ozWorld:v},n.setPointerCapture(lt.pointerId))},n.onpointermove=lt=>{let mt=H(lt);if(C!=null&&C.second){if(lt.pointerId===C.id)C.a=mt;else if(lt.pointerId===C.second)C.b=mt;else return;let{a:k,b:yt}=C;b=Yt(C.zoom*$(k,yt)/C.span,1,8),A=C.anchor.x-(k.x+yt.x-f)/(2*S*b),v=C.anchor.z-(k.y+yt.y-M)/(2*S*b),b<=1&&(A=x.x,v=x.z),dt();return}if(C&&(C.last=mt),C)C.id===lt.pointerId&&(C.moved||$(mt,C.p)>4)&&(C.moved=!0,n.style.cursor="grabbing",A=C.oxWorld-(mt.x-C.p.x)/T,v=C.ozWorld-(mt.y-C.p.y)/T,dt());else{let k=ft(mt);z!==k&&(z=k,n.style.cursor=k?"pointer":"grab",dt())}},n.onpointerleave=()=>{z&&(z=null,dt())},n.onlostpointercapture=n.onpointercancel=lt=>{lt.pointerId!==(C==null?void 0:C.id)&&lt.pointerId!==(C==null?void 0:C.second)||(C=null,n.style.cursor="grab")},n.onpointerup=lt=>{if(C!=null&&C.second){C=null;return}if((C==null?void 0:C.id)!==lt.pointerId)return;let mt=!C.moved&&ft(H(lt));C=null,mt&&s(mt)};let Ft=new ResizeObserver(dt);return Ft.observe(n),dt(),{setDrill(lt,mt=!1){L=lt,mt&&b>1&&lt&&(A=lt.turn.x,v=lt.turn.z),dt()},focus(lt){b=Math.max(b,2),A=lt.x,v=lt.z,dt()},toggle(lt){return g[lt]=!g[lt],dt(),g[lt]},zoom:_t,fit(){b=1,A=x.x,v=x.z,dt()},destroy(){Ft.disconnect()}}}var S2={minus:"M5 12h14",plus:"M5 12h14M12 5v14",fit:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6M8 12h8",locate:"M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 1v5M12 18v5M1 12h5m12 0h5M12 11v2",download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",close:"M5 5l14 14M19 5 5 19",left:"M20 20v-5a8 8 0 0 0-8-8H4m5-5L4 7l5 5",right:"M4 20v-5a8 8 0 0 1 8-8h8m-5-5 5 5-5 5",arrow:"M3 12h17m-7-7 7 7-7 7",flag:"M5 21V4q3-2 7 0t8 0v10q-4 2-8 0t-7 0"},Hs=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${S2[n]}"/></svg>`,Od=(n,t)=>`<button data-map="${n}" class="ic" title="${t}" aria-label="${t}">${Hs(n)}</button>`,to=n=>Math.round(n)+" m",Jp=(n,t)=>Math.min(2,Math.floor(n/t.length*3));function Kp(n,{track:t,turnId:e,name:i,run:s,back:r,planned:o,practice:a,exit:c}){var E;let l=$r(t),{turns:u,longestStraight:h}=l,d=s&&fh(l,s.s),p=u[e-1]||((E=s==null?void 0:s.drill)==null?void 0:E.turn)||(d==null?void 0:d.turn)||u[0],m;n.classList.add("has-map"),n.innerHTML=`<section class="atlas" aria-label="赛道地图" role="dialog" aria-modal="true">
    <div class="atlas-header">
      <div class="atlas-title"><div class="kicker"><em></em>赛道地图　/　CIRCUIT GUIDE</div><h2></h2></div>
      <div class="map-stats">
        <span>单圈全长<b>${to(t.length)}</b></span><span>赛道宽度<b>${t.width} m</b></span>
        <span>最长直道<b>${h>0?to(h):"—"}</b></span>
      </div>
      <button class="secondary sheet" data-map="export" title="导出 PNG 赛道图，适合 A4 横向打印">${Hs("download")}<span>导出赛道图</span> PNG</button>
      <button class="textbtn close-atlas" data-map="close">${r}${Hs("close")}</button>
    </div>
    <div class="chart">
      <div class="chart-bar">
        <div class="keystrip">${Wi.map((T,I)=>`<span style="--stripe:${T}">S${I+1}</span>`).join("")}</div>
        ${s?`<button class="mypos" data-map="locate" title="定位我的车">${Hs("locate")}我的车　${to(s.s)}</button>`:""}
        <div class="grow"></div>
        <button class="layer" data-map="sectors" aria-pressed="true">赛段</button>
        <button class="layer" data-map="numbers" aria-pressed="true">弯号</button>
      </div>
      <canvas id="atlas-plot" aria-label="赛道平面图，可从弯道列表选择训练路段"></canvas>
      <div class="chart-foot">
        <div class="zoomset">${Od("minus","缩小")}<b id="map-zoom"></b>${Od("plus","放大")}${Od("fit","显示全图")}</div>
        <span class="map-tip">${document.body.hasAttribute("data-handset")?"点选弯道　·　双指缩放":"点击选弯　·　滚轮缩放　·　拖动平移"}</span>
        <span id="map-scale"></span>
      </div>
    </div>
    <aside class="pace">
      <div class="index-title">弯道索引 <b>${u.length}</b><small>距起点</small></div>
      <div class="turns">${u.map(T=>`<button class="corner" data-turn="${T.id}" style="--stripe:${Wi[Jp(T.s,t)]}">
          <b>${T.label}</b>${Hs(T.direction)}<span>${zs(T)}</span><small>${to(T.s)}</small>
        </button>`).join("")}</div>
      <div class="stage"></div>
    </aside>
  </section>`;let x=T=>n.querySelector(T);x("h2").textContent=i;let g=x(".turns"),f=x(".stage"),M=Zp(x("canvas"),t,l,s,S,(T,I,A)=>{x("#map-zoom").textContent=Math.round(T*100)+"%",x("#map-scale").textContent=I+" m",x("#map-scale").style.width=A+"px",x('[data-map="minus"]').disabled=T<=1,x('[data-map="plus"]').disabled=T>=8});function S(T,I=!1){if(!T){f.textContent="没有识别到独立弯道，可以查看全图或导出赛道图。";return}p=T,m=Wp(t,l,T),M.setDrill(m,I);for(let b of g.children)b.setAttribute("aria-pressed",String(+b.dataset.turn===T.id));let A=x('[data-turn="'+T.id+'"]');A&&A.scrollIntoView({block:"nearest",inline:"nearest"});let v=Jp(T.s,t);f.innerHTML=`<div class="turn-focus"><strong>${T.label}</strong> ${zs(T)}
      <button data-map="focus" class="textbtn" title="放大所选弯道">${Hs("locate")}定位</button></div>
      <div class="turn-data"><b style="color:${Wi[v]}">S${v+1}</b>　半径约 ${to(T.radius)}　转角约 ${Math.round(T.angle)}°</div>
      <p>${Xp(T)}</p>
      <div class="drill-desc">弯心前 ${to(m.approach)} 起步　/　共 ${to(m.length)}</div>
      ${s!=null&&s.contest?`<button class="primary train" data-map="close">${r}${Hs("arrow")}</button>`:`<button class="primary train" data-map="train">${Hs("flag")}${o?"保存并练习":"练习"} ${T.label}${Hs("arrow")}</button>`}`}S(p);function _(T){let I=T.target.closest("button");if(!I||I.disabled)return;if(I.dataset.turn)return S(u[+I.dataset.turn-1],!0);let A=I.dataset.map;switch(A){case"plus":M.zoom(1.4);break;case"minus":M.zoom(1/1.4);break;case"fit":M.fit();break;case"locate":M.focus(s);break;case"focus":M.focus(p);break;case"numbers":case"sectors":{let v=M.toggle(A);I.setAttribute("aria-pressed",String(v)),A==="sectors"&&x(".keystrip").classList.toggle("off",!v);break}case"close":c();break;case"export":qp(t,l,i);break;case"train":a(m);break}}return n.addEventListener("click",_),x(".close-atlas").focus({preventScroll:!0}),()=>{n.removeEventListener("click",_),M.destroy(),n.classList.remove("has-map")}}var Qp=[["阿岚",16,"#24b5ec"],["陆川",58,"#ff7637"],["凌夏",32,"#995ef3"],["陈风",71,"#13bc92"],["小野",9,"#f53754"]],{abs:Ze,min:Zn,max:Jn,sqrt:Ph,atan2:jp,sin:zd,cos:tm,exp:kd}=Math,w2=(n,t)=>(n%t+t)%t,Qo=(n,t)=>n>t/2?n-t:n<-t/2?n+t:n,Gs=(n,t,e)=>n+(t-n)*e;function T2(n,t){let{points:e,step:i}=n,s=e.length,r=e.map(a=>({speed:Zn(t,Ph(6.3/Jn(1e-4,Ze(a.k)))),offset:0}));for(let a=2*s-1;a>=0;a--){let c=a%s,l=r[(c+1)%s];r[c].speed=Zn(r[c].speed,Ph(l.speed**2+2*5.8*i))}let o=Math.round(12/i);for(let a=0;a<s;a++){let c=(e[(a+s-2)%s].k+2*e[a].k+e[(a+2)%s].k)*.25,l=e[(a+o)%s].k+e[(a+s-o)%s].k;r[a].offset=Yt(11*c-6*l,-1,1)}return r}function em(n,t){let e=n.s/t.step,i=n.i=Math.min(Math.floor(e),t.points.length-1),s=t.points[i],r=t.points[(i+1)%t.points.length],o=e-i,a=Gs(s.tx,r.tx,o),c=Gs(s.tz,r.tz,o);n.x=Gs(s.x,r.x,o)-c*n.off,n.z=Gs(s.z,r.z,o)+a*n.off,n.yaw=jp(a,-c)+jp(n.lateral,Jn(1,n.speed)),n.steer=Yt(2.4*Gs(s.k,r.k,o)+.16*n.lateral,-1,1)}function E2(n,t){return n.finish||t.finish?(n.finish||1/0)-(t.finish||1/0):t.dist-n.dist}function tl(n,t,e){let i=n.track.points[n.i];n.off=t.off+=e,n.x-=i.tz*e,n.z+=i.tx*e}var Lh=class{constructor(t,{count:e=3,level:i=1,laps:s=1,pair:r=!1}={}){if(this.pair=r===!0,e=Yt(Math.round(e),this.pair?0:1,this.pair?4:Qp.length),this.level=Yt(Math.round(i),0,2),this.laps=Yt(Math.round(s),1,3),this.run=t,this.track=t.track,this.total=this.laps*this.track.length,this.time=0,this.done=!1,this.rank=e+1,this.planTimer=0,this.line=T2(this.track,t.cfg.limit/3.6),this.edge=this.track.width*.5-.78,this.player={player:!0,name:"你",dist:0,finish:0,off:0,s:0,speed:0},this.bots=Qp.slice(0,e).map(([o,a,c],l)=>{let u=l%2?1:-1,h=e===1?7:4+l*Zn(14/(e-1),7,this.track.length*.045),d=u*Zn(1.64,this.edge),p=(l+1)/e,m=[.937,.968,.998][this.level]-(1-p)*(this.level===2?.09:.075),x={name:o,color:c,number:a===Number(t.cfg.number)?a+1:a,dist:h,s:h,finish:0,retired:!1,grid:d,side:u,off:d,target:d,pace:m*(1-h/this.total),reaction:.32-p*.15,speed:0,brake:0,lateral:0};return em(x,this.track),x}),this.order=[...this.bots].reverse().concat(this.player),this.pair){let o=Number(t.cfg.number)===88?28:88;this.second=new go(this.track,{...t.cfg,number:o,color:"#17acff",suit:"#0e5288",helmet:"#0288ea"}),Object.assign(this.player,{name:"玩家 1",number:t.cfg.number,color:t.cfg.color}),this.player2={...this.player,second:!0,name:"玩家 2",number:o,color:this.second.cfg.color},this.order.push(this.player2),this.rank2=e+2,this.lane=this.track.width<7.4&&e?1.55:1,this.run.assistOffset=-this.lane,this.second.assistOffset=this.lane,tl(t,this.player,-this.lane),tl(this.second,this.player2,this.lane)}}plan(t){let{step:e,length:i}=this.track,s=(t.i+Math.round(t.speed*.28/e))%this.line.length,r=Gs(t.grid,this.line[s].offset+.38*t.side,Yt((t.dist-19)/24,0,1)),o=[],a=[r,t.target,-this.edge,this.edge];for(let h of this.order){if(h===t||h.retired)continue;let d=Qo(h.s-t.s,i),p=(t.speed-h.speed)*Math.sign(d);if(Ze(d)-Jn(0,p)*1.85>(h.player?this.pair?9:6.5:5)||!h.player&&d<-3.2&&p<.5)continue;let x=h.off+(h.player?Yt(h.lateral*.35,-.7,.7):0);o.push({other:h,d,predicted:x}),a.push(x-1.72,x+1.72)}let c=1/0,l=r,u=this.pair&&o.filter(h=>h.other.player).length===2;u&&a.push((this.player.off+this.player2.off)*.5);for(let h of a){let d=Yt(h,-this.edge,this.edge),p=Ze(d-r)+(o.length?.39:0)*Ze(d-t.target);for(let{other:m,d:x,predicted:g}of o){let f=d-g,M=(m.player?2:1)*Yt(7-Ze(x),1,6);p+=Jn(0,(u&&m.player?1.49:1.69)-Ze(f))*10*M,u&&m.player&&Ze(x)<8&&Ze(t.off)>1.2&&d*t.off<0&&(p+=150),Ze(x)<(t.speed<1?2.2:3)&&(d-m.off)*(t.off-m.off)<0&&(p+=500)}p<c&&(c=p,l=d)}t.target=l}drive(t,e){if(t.retired||this.time<t.reaction)return;let{length:i,points:s,step:r}=this.track,{cfg:o}=this.run,a=Sr[o.style],c=(t.i+Math.round(3/r))%this.line.length,l=this.line[c].speed*t.pace*(1+.012*zd(.6*this.time+t.number)),u=t.speed,d=o.accel*.01*a.power*(1-.25*u/(o.limit/3.6))*t.pace-.49-a.drag*u**2,p=Zn(Jn(l,u-8.5*e),u+d*e);for(let M of this.order){if(M===t||M.retired||Ze(t.off-M.off)>=1.51)continue;let S=Qo(M.s-t.s,i);if(S<=0||S>=30)continue;let _=Ph(Jn(0,M.speed)**2+2*7.8*Jn(0,S-2.65));p=Zn(p,_),S<2.65&&(p=Zn(p,Jn(0,M.speed+(S-2.65)*3)))}t.speed=Jn(0,p),t.brake=Yt((u-t.speed)/(8.5*e||1),0,1);let m=this.time-t.reaction>2?Yt(t.speed*.235,.85,2.3):Zn(t.speed*.235,2.3),x=Yt(3.4*(t.target-t.off),-m,m);t.lateral=Yt(Gs(t.lateral,x,1-kd(-e*10)),-m,m),t.off=Yt(t.off+e*t.lateral,-this.edge,this.edge);let g=Yt(1-s[t.i].k*t.off,.75,1.25),f=Ph(Jn(0,t.speed**2-t.lateral**2))*e/g;t.s=w2(t.s+f,i),t.finish?this.time-t.finish>2&&(this.player.finish||Ze(Qo(t.s-this.run.s,i))>Zn(32,i*.4))&&(!this.pair||this.player2.finish||Ze(Qo(t.s-this.second.s,i))>Zn(32,i*.4))&&(t.retired=!0):(t.dist+=f,t.dist>=this.total&&(t.finish=this.time-e*(t.dist-this.total)/(f||1),t.dist=this.total))}separate(t,e,i){if(e.retired||t.retired)return;let s=Ze(Qo(e.s-t.s,this.track.length));if(s>3.1||Ze(t.off-e.off)>=1.46||s>2.3&&t.speed<1&&Ze(e.speed)<1)return;let r=1.46*Yt((3.1-s)/1.04,0,1),o=Zn(8*i,r-Ze(t.off-e.off));if(o<=0)return;let a=Math.sign(t.off-e.off)||t.side;s>2.1&&Ze(t.off-e.off)<.3&&Ze(e.off+a*1.46)>this.edge&&(a=-a);let c=this.edge-a*t.off,l=Zn(c,o*(e.player?1:.5)),u=Zn(o-l,this.edge+a*e.off);l=Zn(c,o-Jn(0,u)),t.off+=a*l,!(u<=0)&&(e.player?tl(e.second?this.second:this.run,e,-a*u):e.off-=a*u)}pairLanes(t){let e=this.player,i=this.player2,s=Ze(Qo(e.s-i.s,this.track.length)),r=i.off-e.off,o=Math.sign(r)||1,a=e.finish||i.finish?0:o*Yt((10-s)/6,0,1)*this.lane;if(this.run.assistOffset=Gs(this.run.assistOffset,-a,1-kd(-t*4)),this.second.assistOffset=Gs(this.second.assistOffset,a,1-kd(-t*4)),e.finish||i.finish||s>3.2)return;let c=1.46*Yt((3.2-s)/1.1,0,1)-Ze(r);if(c<=0)return;let l=this.track.width*.5+.41,u=Yt(c*.5,Jn(0,c-(l-o*i.off)),l+o*e.off);tl(this.run,e,-o*u),tl(this.second,i,o*(c-u))}register(t,e,i){if(e.finish)return;e.s=t.s,e.off=t.off;let s=this.track.points[t.i];e.speed=t.speed*(zd(t.yaw)*s.tx-tm(t.yaw)*s.tz),e.lateral=t.speed*(-zd(t.yaw)*s.tz-tm(t.yaw)*s.tx)+t.side;let r=e.dist;if(e.dist=t.laps.length*this.track.length+t.progress,t.laps.length>=this.laps){let o=i*Yt((e.dist-this.total)/(e.dist-r||1),0,1);e.dist=this.total,e.finish=this.time-o,this.pair&&(e.retired=t.retired=!0)}}tick(t){var i;if(this.done)return;this.time+=t;let e=this.player;if(this.register(this.run,e,t),this.pair&&this.register(this.second,this.player2,t),e.finish&&(!this.pair||this.player2.finish)){let s=Jn(e.finish,((i=this.player2)==null?void 0:i.finish)||0);t=Jn(0,t-(this.time-s)),this.time=s,this.done=this.run.finished=!0,this.pair&&(this.second.finished=!0)}if(this.planTimer-=t,this.planTimer<=0){this.planTimer+=1/12;for(let s of this.bots)s.retired||this.plan(s)}for(let s of this.bots)this.drive(s,t);for(let s=0;s<this.bots.length;s++){let r=this.bots[s];for(let o=0;o<s;o++)this.separate(r,this.bots[o],t);this.separate(r,e,t),this.pair&&this.separate(r,this.player2,t)}this.pair&&this.pairLanes(t);for(let s of this.bots)s.retired||em(s,this.track);this.order.sort(E2),this.rank=this.order.indexOf(e)+1,this.pair&&(this.rank2=this.order.indexOf(this.player2)+1)}};var Vd=["新秀","进阶","高手"],mr=[{title:"初登赛场",track:0,count:2,laps:1,level:0,goal:2},{title:"直道争先",track:1,count:3,laps:1,level:1,goal:2},{title:"弯道追击",track:2,count:4,laps:1,level:1,goal:1},{title:"决胜折返",track:3,count:5,laps:2,level:2,goal:2}],Dh=n=>["","夺得冠军","进入前二","进入前三"][n],Hd=n=>String(n).padStart(2,"0"),nm=n=>n.pair?"同机双人":n.stage==null?"自由竞速":"第 "+(n.stage+1)+" 关 · "+n.title;function im({buttons:n,tracks:t,pos:e,records:i,cfg:s,open:r,start:o,stage:a=null,pair:c=!1}){let{btn:l,ib:u,icon:h,esc:d,map:p}=n,m=T=>i["grid-v1-"+T],x=T=>{var I;return!T||((I=m(T-1))==null?void 0:I.rank)<=mr[T-1].goal},g=c?"pair":a==null?"setup":"tour",f=a??mr.findIndex((T,I)=>{var A;return!(((A=m(I))==null?void 0:A.rank)<=T.goal)});(f<0||!x(f))&&(f=0);let M={track:e,count:s.gridCount||3,level:s.gridLevel??1,laps:s.gridLaps||1},S={track:e,count:s.pairCount??0,level:s.pairLevel??1,laps:s.pairLaps??1,pair:!0},_=(T,I,A,v)=>`<div class="set-field"><b>${A}</b><div>${v.map(([b,L])=>`<button type="button" data-pick="${I}" data-value="${b}" aria-pressed="${T[I]===b}">${L}</button>`).join("")}</div></div>`;function E(){let T=g==="tour",I=g==="pair",A=I?S:M,v=T?{...mr[f],stage:f}:A,b=t[v.track],L=Di(b),C=T?`<div class="rounds">${mr.map((z,Z)=>{var H;let X=((H=m(Z))==null?void 0:H.rank)<=z.goal,$=x(Z)?X?"最佳 P"+m(Z).rank:Dh(z.goal):"未解锁";return`<button data-round="${Z}" aria-pressed="${Z===f}" ${x(Z)?"":"disabled"}><i>${Hd(Z+1)}</i><b>${z.title}</b><span>${$}</span></button>`}).join("")}</div>`:_(A,"count","电脑对手",(I?[0,1,2,3,4]:[1,2,3,4,5]).map(z=>[z,z?z+" 台":"无"]))+(A.count?_(A,"level","难度",Vd.map((z,Z)=>[Z,z])):'<div class="pair-tips">双人对决 · 并排发车<br>选择电脑对手可一起参加混合赛</div>')+_(A,"laps","比赛圈数",[1,2,3].map(z=>[z,z+" 圈"]));r("meet",`<div class="meet-head"><div class="kicker"><em></em>竞速中心　/　RACE DAY</div>${u("close","close","关闭")}</div>
      <div class="meet-tabs"><button data-page="setup" aria-pressed="${g==="setup"}">自由竞速</button>${me?"":`<button data-page="pair" aria-pressed="${I}">同机双人</button>`}<button data-page="tour" aria-pressed="${T}">闯关挑战 <small>${mr.filter((z,Z)=>{var X;return((X=m(Z))==null?void 0:X.rank)<=z.goal}).length} / 4</small></button></div>
      <div class="meet-layout"><section class="circuit-well">
      <div class="track-stamp">${p(L)}<small>${Math.round(L.length)} m</small></div>
      ${T?`<h2>${d(b.name)}</h2>`:`<label class="pick-track"><select aria-label="选择比赛赛道" id="grid-track">${t.map((z,Z)=>`<option value="${Z}" ${Z===v.track?"selected":""}>${d(z.name)}</option>`).join("")}</select></label>`}
      <div class="grid-info">${v.count+(I?2:1)} 车同场 · ${v.count?Vd[v.level]:"双人"} · ${v.laps} 圈</div>
      </section><section class="meet-settings">${C}</section></div>
      <footer> <div><b>${I?"玩家 1　W A S D　　 玩家 2　↑ ← ↓ →":T?"第 "+(f+1)+" 关 · "+Dh(v.goal):"你与 "+v.count+" 位电脑车手"}</b>
      <small>${I?"同时按住 W 和 ↑ 发车 · R / 回车分别复位":T&&m(f)?"最佳 P"+m(f).rank+"　"+pn(m(f).time):"末位发车 · "+(s.assist?"新手辅助":"自主驾驶")}</small></div>
      <button class="primary" data-enter>${T?"开始闯关":"开始比赛"}${h("forward")}</button></footer>`);let B=document.querySelector("#cover .dialog");B.classList.add("meet"),B.setAttribute("role","dialog"),B.setAttribute("aria-label","竞速中心"),B.onchange=z=>{z.target.id==="grid-track"&&(A.track=Number(z.target.value),E())},B.onclick=z=>{let Z=z.target.closest("button");if(!Z||Z.disabled||Z.hasAttribute("data-a"))return;let X=Z.dataset;if(X.enter!=null){I?Object.assign(s,{pairCount:v.count,pairLevel:v.level,pairLaps:v.laps}):T||Object.assign(s,{gridCount:v.count,gridLevel:v.level,gridLaps:v.laps}),o({...v});return}X.page&&(g=X.page),X.round!=null&&(f=Number(X.round)),X.pick&&(A[X.pick]=Number(X.value)),E()}}E()}function sm(n,t){let e=n.contest=new Lh(n,t);e.settings=t,e.waiting=!0,e.lights=3}function rm(n,t){let e=n.settings;return`<div id="start-lights">
    <div class="lightbox"><i></i><i></i><i></i></div>
    <b id="grid-launch">${n.second?"同时按住 W 和 ↑":t?"按住油门":"按住 W 或 ↑"} 开始倒计时</b>
    <small>${nm(e)} · ${e.goal?Dh(e.goal):e.count?e.count+" 位电脑对手":"并排发车"}</small>
    </div><div id="positions"></div>${n.second?[1,2].map(i=>`<section class="duo-meter duo-${i}"><span>玩家 ${i}　·　№ ${Hd(i===1?n.run.cfg.number:n.second.cfg.number)}</span><div><b id="place${i}"></b><small id="count${i}"></small></div><div><b id="speed${i}"></b><small>KM/H</small></div></section><div class="ended duo-${i}" id="done${i}" hidden></div>`).join(""):""}`}function om(n,t,e,i){let s=n.contest;if(s.waiting){if(e.gas<.08||s.second&&e.two.gas<.08)return;s.waiting=!1,n.cfg.sound&&i.cue("count")}if(s.lights>0){let r=Math.ceil(s.lights);s.lights=Math.max(0,s.lights-t),Math.ceil(s.lights)!==r&&n.cfg.sound&&i.cue(s.lights?"count":"launch"),s.lights===0&&(n.started=!0,s.second&&(s.second.started=!0));return}s.player.finish||n.tick(t,e),s.second&&!s.player2.finish&&s.second.tick(t,e.two),s.tick(t)}function am(n,t=!1){return n.order.map((e,i)=>{let s=Math.round(Math.max(0,n.total-e.dist)),r=e.finish?pn(e.finish):t?"剩 "+s+" m":e.player?"本人":(e.dist>=n.player.dist?"+":"−")+Math.abs(e.dist-n.player.dist).toFixed(Math.abs(e.dist-n.player.dist)<1?1:0)+" m",o=e.second?n.second.cfg.number:e.player?n.run.cfg.number:e.number;return`<div class="pos-row${e.player?" is-you":""}"><i>${i+1}</i><u style="--badge:${e.second?"#44daff":e.player?"#d9ff43":e.color}">${Hd(o)}</u><b>${e.name}</b><span>${r}</span></div>`}).join("")}function lm(n,t,e){let i=n.contest;e("lap","P"+i.rank+" / "+i.order.length),e("sector",Math.min(n.lap,i.laps)+"/"+i.laps+" 圈"),e("chrono",pn(i.time)),document.getElementById("progress").firstChild.style.width=Math.max(0,i.player.dist/i.total*100)+"%",e("best",n.laps.length?pn(Math.min(...n.laps.map(o=>o.time))):"—"),e("last",n.last?pn(n.last):"—");let s=document.getElementById("start-lights");if(s.hidden=i.time>=.85||i.done,!s.hidden&&!i.waiting){let o=Math.ceil(i.lights);s.dataset.count!==String(o)&&(s.dataset.count=o,e("grid-launch",o?String(o):"出发！"),s.lastElementChild.hidden=!0)}let r=document.getElementById("cursor");i.dots||(i.dots=i.bots.map(o=>{let a=document.createElementNS("http://www.w3.org/2000/svg","circle");return Object.entries({r:"4.6",fill:o.color,stroke:"#0b1522","stroke-width":"1.6"}).forEach(([c,l])=>a.setAttribute(c,l)),r.before(a),a}));for(let[o,a]of i.bots.entries()){let c=i.dots[o];c.style.display=a.retired?"none":"",c.setAttribute("cx",t.mx(a.x)),c.setAttribute("cy",t.mz(a.z))}if(i.second){i.cursor2||(i.cursor2=r.cloneNode(),i.cursor2.id="cursor-two",i.cursor2.setAttribute("fill","#53dcff"),r.before(i.cursor2));let o=i.second;i.cursor2.setAttribute("transform",`translate(${t.mx(o.x)} ${t.mz(o.z)}) rotate(${o.yaw*180/Math.PI})`);for(let a of[1,2]){let c=a===1?n:o,l=a===1?i.player:i.player2,u=a===1?i.rank:i.rank2;e("place"+a,"P"+u+" / "+i.order.length),e("count"+a,Math.min(i.laps,c.lap)+"/"+i.laps+" 圈"),e("speed"+a,l.finish?"0":(c.speed<-.05?"R ":"")+Math.round(Math.abs(c.speed)*3.6)),l.finish&&(document.getElementById("done"+a).hidden=!1,e("done"+a,"P"+u+"  已冲线 · "+pn(l.finish)))}return}me||(!i.nextBoard||i.time>=i.nextBoard||i.boardRank!==i.rank)&&(i.nextBoard=i.time+.16,i.boardRank=i.rank,document.getElementById("positions").innerHTML=am(i))}function cm(n,t,e,{btn:i,icon:s}){let r=n.settings,o=r.stage!=null,a=o?n.rank<=r.goal:n.rank===1,c=o&&a&&r.stage+1<mr.length,l=o?a?c?"闯关成功":"全部通关":"再接再厉":a?"夺得冠军":"完成比赛";if(n.second&&(l=n.order[0].name+" 夺冠"),o){let h="grid-v1-"+r.stage,d=t[h];(!d||n.rank<d.rank||n.rank===d.rank&&n.time<d.time)&&(t[h]={rank:n.rank,time:n.time},e())}let u=document.querySelector(".hud .result");u.classList.add("grid-finish"),u.innerHTML=`<div class="summary-side">
    <div class="kicker"><em></em>${nm(r)}</div>
    <h2>${l}</h2><div class="grid-rank">${n.second?"P"+n.rank+"　/　P"+n.rank2:"P"+n.rank} <small>${n.second?"":"/ "+n.order.length}</small></div>
    <div class="grid-stat">${r.laps} 圈　${n.second?"两人相差 "+Math.abs(n.player.finish-n.player2.finish).toFixed(3)+" 秒":pn(n.time)}</div>
    <small>${o?"目标 · "+Dh(r.goal):r.count?Vd[r.level]+" · "+r.count+" 位电脑对手":"双人对决"}</small>
    </div><div class="grid-sheet"><div class="grid-caption">冲线时排名</div>${am(n,!0)}</div>
    <div class="grid-actions">
    ${i("home","大厅","textbtn")}
    ${i("meet",o?"选关":"设置","secondary")}
    ${c?i("restart","重赛","secondary"):""}
    ${c?i("advance","下一关"+s("forward"),"primary"):i("restart","再赛一场","primary","reset")}</div>`,u.hidden=!1,u.parentElement.classList.add("show-result")}function hm(n){let t=n.settings.stage+1;if(n.done&&n.rank<=n.settings.goal&&mr[t])return{...mr[t],stage:t}}var eo=n=>Math.min(1,Math.max(0,n)),{PI:um,abs:A2,exp:Gd,sin:Ci}=Math,Wd=716;function el(){return Wd=Math.imul(1664525,Wd)+1013904223>>>0,Wd/2147483648-1}function R2(n,t){let e=n.createBuffer(1,Math.ceil(n.sampleRate*t),n.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=el();return e}function C2(n,t){let i=t?57:104,s=n.createBuffer(1,Math.round(193*n.sampleRate/i),n.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<193;a++){let c=Math.round((a+1+(a===192?0:.013*el()))*r.length/193),l=.94+.075*el(),u=1+.037*el();for(let h=o;h<c;h++){let d=(h-o)/(c-o),p=d*2*um,m=.41*Ci(p)+.23*Ci(2*p)+.14*Ci(3*p)+.11*Ci(4*p),x=Gd(-d*(t?8:5))*(.93*Ci(p*u*(t?6:5))+.32*Ci(p*u*13)),g=(el()*.24+.14*Ci(p*17))*Gd(-d*6),f=d<(t?.59:.38)?0:d-(t?.59:.38),M=.46*Gd(-f*11)*Ci(f*2*um*u*(t?9:7));r[h]=Math.tanh(l*(m+x+g+M))}o=c}return{out:s,hz:i}}var Uh=class{constructor(){this.ctx=null,this.active=!1,this.pending=new Map}unlock(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;(!this.ctx||this.ctx.state==="closed")&&this._init(new t({latencyHint:"interactive"})),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{}}_init(t){this.ctx=t,this.pending.clear();let e=(d,p=0)=>{let m=t.createGain();return m.gain.value=p,m.connect(d),m},i=(d,p,m,x)=>{let g=t.createBiquadFilter();return g.type=p,g.frequency.value=m,g.Q.value=x,g.connect(d),g},s=(d,p)=>{let m=t.createBufferSource();return m.buffer=p,m.loop=!0,m.connect(d),m.start(),m},r=t.createDynamicsCompressor();r.threshold.value=-10,r.ratio.value=4,r.knee.value=4,r.attack.value=.003,r.release.value=.14,r.connect(t.destination);let o=this.out=e(r),a=i(o,"highpass",36,-2);this.engine=[],this.noise=R2(t,3.79);for(let d of[!1,!0]){let{out:p,hz:m}=C2(t,d),x=e(a),g=i(x,"peaking",d?310:525,1.15);g.gain.value=4.6;let f=i(g,"lowpass",630,-.4),M=s(f,p);this.engine.push({volume:x.gain,cutoff:f.frequency,speed:M.playbackRate,hz:m})}let c=t.createOscillator(),l=new Float32Array([0,.72,.16,.065,.09,.03,.08,.025,.02]);c.setPeriodicWave(t.createPeriodicWave(new Float32Array(l.length),l));let u=e(o);c.connect(u),c.start(),this.ev={level:u.gain,pitch:c.frequency};let h=(d,p,m,x)=>{let g=e(o),f=i(g,d,p,m),M=s(f,this.noise);return M.playbackRate.value=x,{level:g.gain,pitch:f.frequency,rate:M.playbackRate}};this.wind=h("lowpass",700,-1,1.03),this.road=h("bandpass",110,.91,.63),this.slide=h("bandpass",1150,11,.82),this.scrub=h("bandpass",780,42,.975),this.active=!1}_set(t,e,i=.045){this.pending.get(t)!==e&&(this.pending.set(t,e),t.setTargetAtTime(e,this.ctx.currentTime,i))}stop(){!this.ctx||!this.active||(this.active=!1,this._set(this.out.gain,0,.012))}update(t,e){if(!this.ctx)return;if(!e.sound||!t){this.stop();return}let i=e.style==="electric",s=e.style==="classic",r=Math.max(900,t.rpm||1450),o=eo(r/13e3),a=A2(t.speed||0),c=eo(a/24),l=eo(t.gas||0),u=this.ctx.currentTime,h=Ci(u*11.2)+.53*Ci(u*29.3)+.21*Ci(u*71.8),d=1+h*(.0027+.015*(1-o)**3);for(let[m,x]of this.engine.entries()){let g=!i&&s===!!m;this._set(x.volume,g?(.058+.065*o+.069*l)*(s?1.12:1):0,.045),g&&(this._set(x.speed,r*d/((s?120:60)*x.hz),.026),this._set(x.cutoff,(355+o*1800+l*1050)*(s?.79:1),.053))}this._set(this.ev.level,i?eo(a*.64)*(.026+.021*l+.018*c):0),i&&this._set(this.ev.pitch,(68+a*14.5)*d,.038),this._set(this.wind.level,.245*c**1.54),this._set(this.wind.pitch,490+1120*c),this._set(this.road.pitch,(t.grass?90:150)+c*150),this._set(this.road.level,eo(a*.52)*(t.grass?.49:.11+.12*c),.038),this._set(this.road.rate,.48+.66*c);let p=eo((t.slip||0)*1.14-.04)*eo((a-1)*.33)*(t.grass?.27:1);this._set(this.slide.level,.52*p,.036),this._set(this.scrub.level,.54*p**1.7,.042),p>0&&(this._set(this.slide.pitch,1120+310*c+65*h,.028),this._set(this.scrub.pitch,720+230*c+45*Ci(u*25)+90*p,.02)),this.active||(this.active=!0,this._set(this.out.gain,.64,.034))}cue(t){if(!this.active||!this.ctx)return;let e=this.ctx,i=e.currentTime,s=(r,o,a,c=0,l=r)=>{let u=e.createOscillator(),h=e.createGain(),d=i+c;u.frequency.setValueAtTime(r,d),u.frequency.exponentialRampToValueAtTime(l,d+a),h.gain.setValueAtTime(0,d),h.gain.linearRampToValueAtTime(o,d+.007),r>400&&h.gain.linearRampToValueAtTime(o*.62,d+a*.37),h.gain.exponentialRampToValueAtTime(1e-4,d+a),u.connect(h),h.connect(this.out),u.start(d),u.stop(d+a+.008),u.onended=()=>{u.disconnect(),h.disconnect()}};if(t==="count")s(554,.13,.16);else if(t==="launch")s(1109,.155,.4);else if(t==="bump"){s(165,.26,.246,0,39),s(98,.085,.215,.071,42);let r=e.createBufferSource(),o=e.createGain(),a=e.createBiquadFilter();r.buffer=this.noise,a.type="lowpass",a.frequency.value=1850,a.frequency.exponentialRampToValueAtTime(200,i+.23),o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.43,i+.004),o.gain.exponentialRampToValueAtTime(1e-4,i+.32),r.connect(a),a.connect(o),o.connect(this.out),r.start(i),r.stop(i+.33),r.onended=()=>{r.disconnect(),a.disconnect(),o.disconnect()}}else t==="lap"?(s(660,.113,.17),s(990,.117,.32,.108)):t==="sector"&&s(880,.071,.119)}};var se=n=>document.getElementById(n),Pi=se("app"),io=se("cover"),Vh=se("header"),Mr=se("view"),Qd=n=>JSON.parse(JSON.stringify(n)),Zi=n=>String(n).replace(/[&"<>']/g,t=>({"&":"&amp;",'"':"&quot;","'":"&#39;","<":"&lt;",">":"&gt;"})[t]),I2={trophy:"M7 3h10v5a5 5 0 0 1-10 0V3M7 5H3v2q0 5 6 5m8-7h4v2q0 5-6 5m-3 1v5m-5 3h10l-2-3H9z",atlas:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",sound:"M11 4 6 8H3v8h3l5 4z M15 8Q19 12 15 16M18 5Q25 12 18 19",mute:"M11 4 6 8H3v8h3l5 4z M16 9l6 6M22 9l-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",help:"M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.4 2.67Q12 12.5 12 14M12 17v.1",forward:"M3 12h17m-7-7 7 7-7 7",plus:"M12 4v16M4 12h16",close:"M5 5l14 14M19 5 5 19",flag:"M5 21V4q3-2 7 0t8 0v10q-4 2-8 0t-7 0",pen:"M4 16 17 3l4 4-13 13-5 1zM14 6l4 4",save:"M3 3h14l4 4v14H3zM7 3v6h9V3M7 20v-7h10v7",cube:"m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",undo:"M4 9h11a6 6 0 0 1 0 12h-3M10 3 4 9l6 6",redo:"M20 9H9a6 6 0 0 0 0 12h3M14 3l6 6-6 6",edit:"M4 3l16 10-8 1-4 7zM13 14l6 7",reset:"M3 10a9 9 0 1 1 2 8M3 4v6h6",pause:"M8 4v16M16 4v16",cam:"M2 6h5l2-3h6l2 3h5v14H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",route:"M5 21a2 2 0 1 1 0-4 2 2 0 1 1 0 4M7 19h10a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 1 1 0-7h10M19 7a2 2 0 1 1 0-4 2 2 0 1 1 0 4",wheel:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 11q10-5 20 0M3 13q7 0 7 8M21 13q-7 0-7 8M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0",settings:"M3 6h7m4 0h7M3 12h2m4 0h12M3 18h11m4 0h3M10 4v4h4V4zM5 10v4h4v-4zM14 16v4h4v-4z",drag:"M7 7l-5 5 5 5m10-10 5 5-5 5M2 12h20",tick:"M4 13l5 5L20 6",folder:"M2 5h7l2 2h11v13H2ZM2 10h20"},Qn=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${I2[n]}"/></svg>`,$t=(n,t,e="",i="")=>`<button data-a="${n}" class="${e}">${i?Qn(i):""}${t}</button>`,Ii=(n,t,e)=>`<button data-a="${n}" class="ic" title="${e}" aria-label="${e}">${Qn(t)}</button>`,rn=(n,t,e)=>$t("toggle:"+n,t+"<i></i>","switch "+(e?"on":"")),ms=(n,t=2)=>String(n).padStart(t,"0"),no=(n,t,e,i,s,r="",o=1)=>`<label class="range"><span>${t}<b id="v-${n}">${s} ${r}</b></span><input id="r-${n}" type="range" data-key="${n}" min="${e}" max="${i}" step="${o}" value="${s}" data-unit="${r}"></label>`,dm;function Kn(n){se("notice").textContent=n,se("notice").classList.add("shown"),clearTimeout(dm),dm=setTimeout(()=>se("notice").classList.remove("shown"),2400)}var gm="apex.trackLab.v1",ol={};try{ol=JSON.parse(localStorage.getItem(gm))||{}}catch{}var Rt={style:"sport",color:"#e2e5e6",suit:"#192c48",helmet:"#f0f4f5",number:27,assist:!0,first:!0,guide:!0,turnCue:!0,sound:!0,low:me,touchArrows:!1,limit:52,accel:100,braking:100,...ol.cfg};me&&!Rt.touchEdition&&(Rt.low=!0,Rt.touchEdition=!0);Rt.daylightEdition||(Rt.style==="sport"&&Rt.color==="#ed3f20"&&Rt.suit==="#192c48"&&Rt.helmet==="#d9ff43"&&Rt.number===27&&(Rt.color="#e2e5e6",Rt.helmet="#f0f4f5"),Rt.daylightEdition=!0);var de=[...es,...(ol.tracks||[]).filter(n=>!Di(n).error)],Ae=Yt(ol.pos||0,0,de.length-1),ra=ol.records||{},on=Di(de[Ae]),vt,te="",fn,ue,Je=-1,$s,xr,jo,di,yn=!1,ta=0,Fn="",jd=null,qi=0,vn=null,Nh=0,nl=0,xm="",vm=0,Pt=new Ih(Mr,Rt),Bn=new Uh;function Yi(){try{return localStorage.setItem(gm,JSON.stringify({cfg:Rt,pos:Ae,tracks:de.slice(es.length),records:ra})),!0}catch{return Kn("未能保存到此浏览器，自建赛道可导出备份"),!1}}function tf(){return JSON.stringify([de[Ae].nodes,on.width,Rt.style,Rt.assist,Rt.limit,Rt.accel,Rt.braking])}var P2='<button class="brand" data-a="home" aria-label="试驾大厅"><svg viewBox="0 0 55 36"><path fill="#d9ff43" stroke="none" d="M0 34 23 2h12L12 34zm17 0L37 6l17 28H27l6-9h5l-2-4-9 13z"/></svg><b>APEX</b></button>';function ym(){Vh.innerHTML=P2+`<nav>${[["home","试驾大厅"],["editor","赛道设计"],["garage","车辆与车手"]].map(([n,t])=>$t(n,t,n===te?"active":"")).join("")}</nav><div class="icons">${Ii("sound",Rt.sound?"sound":"mute",Rt.sound?"静音":"开启声音")}${Ii("help","help","驾驶帮助与设置")}${me?"":Ii("full","full","全屏")}</div>`}function L2(n){let t=n.points,e=1/0,i=1/0,s=-1/0,r=-1/0;for(let u of t)e=Math.min(e,u.x),i=Math.min(i,u.z),s=Math.max(s,u.x),r=Math.max(r,u.z);let o=Math.min(176/(s-e),91/(r-i)),a=u=>100+(u-(s+e)*.5)*o,c=u=>56+(u-(r+i)*.5)*o;return{path:"M"+t.filter((u,h)=>h%2===0).map(u=>a(u.x).toFixed(1)+" "+c(u.z).toFixed(1)).join("L")+"Z",mx:a,mz:c}}function ef(n,t=!1){let e=L2(n),i=n.points[0];t&&(jo=e);let s=t?Wi.map((r,o)=>`<path pathLength="3" d="${e.path}" stroke="${r}" stroke-width="4" stroke-dasharray="1 2" stroke-dashoffset="${-o}" stroke-linecap="butt"/>`).join(""):`<path d="${e.path}" stroke-width="4"/>`;return`<svg class="course" viewBox="0 0 200 112"><path opacity=".65" stroke="#0a101c" stroke-width="8" d="${e.path}"/>${s}<circle cx="${e.mx(i.x)}" cy="${e.mz(i.z)}" r="4.5" stroke="#0e1820" stroke-width="2" fill="${t?"white":"#d9ff43"}"/>${t?'<circle id="apex-mark" r="4.5" fill="#09141d" stroke="white" stroke-width="2.5"/><path id="cursor" d="M0 -12 L9 10 L0 6 L-9 10Z" fill="#d9ff43" stroke="#0d1822" stroke-width="2"/>':""}</svg>`}function Bh(n){return Ae=n,on=Di(de[n]),Pt.changeTrack(on,de[n].venue),Yi()}var Fh,ia;function so(){Fh&&(Fh(),Fh=ia=null,Vh.inert=Pi.inert=!1),io.hidden=!0,Fn="",io.innerHTML=""}function al(){Ji(),so(),fn==null||fn.destroy(),ea=null,fn=null,yn=!1,Bn.stop(),vn=null,qs.clear(),vt=null}function sa(n){if(vr=null,te=n,document.body.dataset.screen=n,me){let t=la();co(),t!==la()&&Pt.resize()}ym(),Pt.dirty=!0,Vh.hidden=["race","preview"].includes(te),Pi.innerHTML=""}function ps(){al(),sa("home"),Pt.changeTrack(on,de[Ae].venue),Pt.angle=.82,Pt.pitch=.18,Pt.dist=3.88;let n=de[Ae],t=ra[tf()];Pi.innerHTML=`<section class="intro">
 <div class="kicker"><em></em>试驾大厅 <span>/</span> PADDOCK</div>
 <h1 class="${n.name.length>6?"long":""}">${Zi(n.name)}</h1>
 <div class="stat"><span>全长 <b>${Math.round(on.length)} m</b></span><span>路宽 <b>${on.width} m</b></span><span>${n.venue==="park"?"公园场地":"赛车场地"}</span></div>
 <div class="assist">${$t("toggle:assist",Rt.assist?"新手辅助 · 开":"自主驾驶","pill "+(Rt.assist?"yes":""),"wheel")}${$t("toggle:first",Rt.first?"第一人称":"第三人称","pill","cam")}</div>
 <div class="go"><button class="secondary" data-a="race">自由试驾${Qn("forward")}</button>${$t("meet","竞速闯关","primary","trophy")}</div>
 <div class="sub">${t?"本机最佳　"+pn(t):me?Rt.touchArrows?"按住油门即可起步，左手按键转向":"按住油门即可起步，滑动方向盘转向":Rt.assist?"按住 W 前进，系统辅助转向和减速":"W 加速　S 刹车　A / D 转向"}</div>
 </section>
 <div class="bycar">${$t("garage","<b>№ "+ms(Rt.number)+"</b>　"+Sr[Rt.style].name+"　"+Rt.limit+" km/h　"+Qn("settings"),"carlabel")}</div>
 <section class="shelf"><div class="tracktitle"><b>选择赛道</b><small>${ms(Ae+1)} / ${ms(de.length)}</small><div class="grow"></div>${$t("atlas","赛道地图","textbtn map-link","atlas")}${$t("preview","俯瞰赛道","textbtn","cube")}${$t("editor","编辑当前赛道","textbtn","pen")}</div>
 <div id="choices">${de.map((s,r)=>{let o=r===Ae?on:Di(s);return $t("pick:"+r,ef(o)+"<span><strong>"+Zi(s.name)+"</strong><small>"+Math.round(o.length)+(me?" m / ":" m　/　")+(r>=es.length?"自建":["入门","高速","进阶","挑战"][r])+"</small></span>"+(r===Ae?Qn("tick"):""),"choice "+(r===Ae?"selected":""))}).join("")}${$t("drawnew","手绘新赛道","new","plus")}</div></section>`;let e=se("choices");e.scrollLeft=vm;let i=e.children[Ae];(i.offsetLeft+i.offsetWidth>e.scrollLeft+e.clientWidth||i.offsetLeft<e.scrollLeft)&&(e.scrollLeft=Math.max(0,i.offsetLeft-e.clientWidth*.35)),e.onwheel=s=>{e.scrollLeft+=s.deltaY}}function Xs(){te!=="garage"&&(al(),sa("garage"),Pt.changeTrack(on,de[Ae].venue),Pt.angle=.955,Pt.pitch=.185,Pt.dist=3.47,Pt.detail="",qi=0);let n=["#e2e5e6","#ed3f20","#ffb818","#d9ff43","#12cda1","#1473ef","#964dd8","#ee3975","#f0f4f5","#192c48","#191a1d"],t=(e,i)=>`<div class="field"><label>${i}</label><div class="colors">${n.map(s=>$t("paint:"+e+":"+s,'<i style="background:'+s+'" title="'+s+'"></i>',"swatch "+(s===Rt[e]?"active":""))).join("")}<input title="自选颜色" type="color" data-paint="${e}" value="${Rt[e]}"></div></div>`;Pi.innerHTML=`<section class="panel garage"><div class="kicker"><em></em> GARAGE　/　Nº ${ms(Rt.number)}</div><h2>车辆与车手</h2>
 <div class="segments">${["车型与涂装","动力调校","车手装备"].map((e,i)=>$t("tab:"+i,e,i===qi?"active":"")).join("")}</div>
 <div class="form">${qi===0?Object.entries(Sr).map(([e,i],s)=>$t("car:"+e,"<span><strong>"+i.name+"</strong><small>"+["高转速，过弯抓地力强","动力平缓，适合初次练习","低速响应快，电机驱动"][s]+"</small></span>"+Qn("tick"),"model "+(Rt.style===e?"active":""))).join("")+t("color","车身主色"):qi===1?no("limit","限速",25,90,Rt.limit,"km/h")+no("accel","加速力度",65,130,Rt.accel,"%")+no("braking","制动力度",75,130,Rt.braking,"%")+rn("assist","新手辅助转向与减速",Rt.assist)+rn("guide","赛道行车引导线",Rt.guide)+$t("defaults","恢复默认调校","textbtn","reset"):`<label class="block">车号　01 — 99<input id="number" type="number" min="1" max="99" value="${Rt.number}"></label>`+t("suit","赛车服")+t("helmet","头盔")}</div>
 <div class="actions">${$t("home","返回大厅","secondary")}${$t("race","开始试驾","primary","flag")}</div></section>
 <div class="orbitnote">${me?"":Qn("drag")+" 拖动旋转　滚轮缩放　"}${qi===2?$t("detail",Pt.detail==="glove"?"返回车手":"手套特写","textbtn","cam"):""}${$t("reframe","复位视角","textbtn","reset")}</div>`,Pt.dirty=!0}var ea=null,vr=null;function il(n){let{name:t,nodes:e,width:i,venue:s}=n;return{name:t,width:i,venue:s,nodes:e.map(({x:r,z:o})=>({x:r,z:o}))}}function fm(){return JSON.stringify(il(ue))!==JSON.stringify(il(de[Ae]))}function Oh(n="edit"){if(n==="back"&&ea){sa("editor"),Pi.replaceChildren(ea),ea=null,yr();return}n!=="back"&&(al(),ue=Qd(de[Ae]),Je=Ae>=es.length?Ae:-1,n==="new"&&(ue.name="自建赛道 "+ms(de.length-es.length+1),Je=-1),ue.origin=Je,xr=null,di={meters:240,x:0,z:0}),sa("editor"),Pi.innerHTML=`<section class="workbench">
 <div class="workleft"><div class="tools">${$t("points","控制点","tool","edit")}${$t("draw","自由手绘","tool","pen")}<div class="divider"></div>${Ii("undo","undo","撤销 Ctrl+Z")}${Ii("redo","redo","重做 Ctrl+Y")}${$t("reverse","反向","tool rev","reset")}<div class="grow"></div><button data-a="atlas" class="tool map-link" aria-label="赛道地图" title="赛道地图 V">${Qn("atlas")}<span>赛道地图</span></button>${$t("preview","3D 预览","secondary","cube")}</div>
 <div class="board"><canvas id="grid"></canvas></div><div class="guide" id="edhint"></div></div>
 <aside class="designer"><div class="form">
 <div class="kicker"><em></em> TRACK STUDIO</div><h2>赛道设计</h2>
 <label class="block">载入方案<select id="template"><option value="">选择预设或已保存的赛道</option>${de.map((t,e)=>`<option value="${e}">${e>=es.length?"自建 · ":""}${Zi(t.name)}</option>`).join("")}</select></label>
 <label class="block">赛道名称<input id="trackname" maxlength="16" value="${Zi(ue.name)}"></label>
 <div id="metres"></div>
 ${no("width","路面宽度",5,12,ue.width,"m",.5)}
 <div class="field"><label>场地风格</label><div class="segments">${$t("venue:park","公园绿地")}${$t("venue:arena","专业赛场")}</div></div>
 <details id="backdrop" ${xr?"open":""}><summary>按场地平面图描摹</summary><p class="hint">载入底图，用「测距」点选两处已知位置，输入实际距离校准。保存时仅保留路线。</p>
 <div class="actions">${$t("floor","载入底图","secondary","plus")}${$t("removefloor","移除","textbtn")}</div>
 <div id="under" ${xr?"":"hidden"}>${no("meters","图片宽度",15,520,di.meters,"m",.1)+no("x","左右偏移",-130,130,di.x,"m",.1)+no("z","上下偏移",-90,90,di.z,"m",.1)}</div></details>
 <div class="actions files">${$t("import","导入赛道","textbtn","folder")}${$t("export","导出赛道","textbtn","save")}${$t("delete","删除","textbtn danger")}</div>
 </div>
 <div id="savebox"><div id="verdict" role="status"></div><div class="actions">${$t("save","保存赛道","secondary","save")}${$t("saveRace","保存并试驾","primary","flag")}</div></div>
 </aside></section>`,fn=pf(se("grid"),ue,(t,e)=>{ue=t,yr()},t=>{Object.assign(di,t);for(let[e,i]of Object.entries(t))se("r-"+e).value=i,se("v-"+e).textContent=i+" m";sl()}),n==="new"&&fn.setMode("draw"),xr&&sl(),yr()}function sl(){fn.setOverlay(xr,di.meters,di.x,di.z),se("under").hidden=!xr}var Ws=n=>document.querySelector('[data-a="'+n+'"]');function yr(){if(!fn)return;Je=ue.origin??-1;let n=fn.getState(),t=n.mode==="draw";Ws("draw").classList.toggle("active",t),Ws("points").classList.toggle("active",!t),Ws("undo").disabled=!n.canUndo,Ws("redo").disabled=!n.canRedo,se("edhint").textContent=me?t?"用一根手指画一圈，松开自动闭合。双指缩放。":"拖点改线 · 双击设起点 · 长按松手删点 · 双指缩放":t?"按住左键沿赛道中心画一圈，松开自动闭合。新路线将替换画布上的路线，可撤销。":"拖动改线 · 点击路面加点 · 右键删点 · 双击控制点设起点 · Shift 吸附 5 m 网格",$s=Di(ue),se("metres").innerHTML=`<span>全长 <b>${Math.round($s.length)} m</b></span><span>控制点 <b>${ue.nodes.length}</b></span>`,se("trackname").value=ue.name,se("r-width").value=ue.width,se("v-width").textContent=ue.width+" m";for(let e of["park","arena"])Ws("venue:"+e).classList.toggle("active",ue.venue===e);se("verdict").classList.toggle("bad",!!$s.error),se("verdict").textContent=$s.error||"路线可用 · 护栏、路肩与场边设施随路线重排",Ws("delete").hidden=Je<0;for(let e of["save","preview","saveRace","export","atlas"])Ws(e).disabled=!!$s.error}function rl(n){ue=Qd(n),ue.origin=Je,fn.setData(ue),yr()}function _m(n,t=null){if($s.error)return Kn($s.error);ue.name=ue.name.trim()||"我的赛道",(Je<0||de[Je].name!==ue.name)&&(de.some(s=>s.name===ue.name)&&(ue.name=ue.name.slice(0,11)+" · "+ms(de.length+1)),Je=de.length);let e=de[Je],i=Ae;if(de[Je]=il(ue),!Bh(Je)){if(e?de[Je]=e:de.pop(),Je=ue.origin??-1,Ae=i,on=Di(de[Ae]),yr(),Kn("未能写入本机，请先导出赛道文件"),n){let s=il(ue);de.push(s),Ae=de.length-1,on=Di(s),ro(t),Kn("仅本次试驾有效，请导出赛道文件备份")}return}n?ro(t):(ps(),Kn("已保存并选中「"+ue.name+"」"))}function D2(){let n=new Blob([JSON.stringify({format:"apex-track-v1",...il(ue)},null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=ue.name.replace(/[<>:"\\|?*/]/g,"")+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1500)}function U2(n){let t=document.createElement("input");t.type="file",t.accept=n?"image/png,image/jpeg,image/webp":".json",t.onchange=async()=>{let e=t.files[0];if(!(!e||!fn))try{if(n){let o=new Image,a=URL.createObjectURL(e);try{o.src=a,await o.decode()}finally{URL.revokeObjectURL(a)}xr=o,di.meters=Math.round(Yt(170*o.width/o.height,15,250)),di.x=di.z=0;for(let[c,l]of Object.entries(di))se("r-"+c).value=l,se("v-"+c).textContent=l+" m";sl();return}if(e.size>5e5)throw Error();let i=JSON.parse(await e.text());if(!Array.isArray(i.nodes)||i.nodes.length>128||!Number.isFinite(i.width)||i.width<5||i.width>12)throw Error();let s={name:String(i.name||"导入赛道").slice(0,16),width:i.width,venue:i.venue==="arena"?"arena":"park",nodes:i.nodes.map(o=>({x:o.x,z:o.z}))},r=Di(s);if(r.error)return Kn(r.error);Je=-1,rl(s)}catch{Kn(n?"请选择有效的 PNG、JPEG 或 WebP 平面图":"无法读取，请选择导出的赛道 JSON 文件")}},t.click()}function Mm(){Pt.overAngle=0,Pt.overPitch=1.17,Pt.zoom=1,Pt.overTarget=Pt.middle.clone(),Pt.dirty=!0}function N2(){jd=te;let n=te==="editor",t=n?$s:on;if(t.error)return Kn(t.error);Pt.changeTrack(t,n?ue.venue:de[Ae].venue),Mm(),n?(ea=Pi.firstElementChild,ea.remove()):al(),sa("preview"),Pi.innerHTML=`<div class="previewbar"><strong>${Zi(n?ue.name:de[Ae].name)}　·　${Math.round(t.length)} m</strong>${$t("atlas","赛道地图","secondary map-link","atlas")}${$t("toggle:guide",Rt.guide?"隐藏路线":"显示路线","secondary","route")}${$t("pins","隐藏弯号","secondary")}${Ii("center","reset","恢复全景")}${$t("back","返回"+(n?"设计":"大厅"),"primary")}</div><div id="pins"></div><div class="orbitnote">${Qn("drag")} 拖动旋转　右键平移　滚轮缩放　点击弯号选段练习</div>`,vr=$p(t,se("pins"),Pt)}function bm(){te==="preview"&&jd==="editor"?Oh("back"):ps()}function _r(n,t){Fn=n,io.hidden=!1,io.innerHTML=`<section class="dialog">${t}</section>`}function Sm(){if(me)return _r("help",`<div class="row"><h2>触屏驾驶</h2>${Ii("close","close","关闭")}</div>
   ${hf(Rt)}
   ${rn("touchArrows","使用左右按键转向",Rt.touchArrows)}
   ${rn("turnCue","小地图弯道提示",Rt.turnCue)}
   ${rn("low","流畅模式",Rt.low)}
   ${rn("sound","发动机与环境声",Rt.sound)}
   ${location.protocol==="https:"?$t("share","复制游戏链接","rowbtn share-action","forward"):""}
   ${$t("close","知道了","primary wide")}`);_r("help",`<div class="row"><h2>驾驶与设置</h2>${Ii("close","close","关闭")}</div>
 <p>开启新手辅助后，按住油门即可沿线练习。手动转向会接管方向。关闭辅助后请自己控制方向和弯前制动。</p>
 <div class="keys"><div><b>加速</b><kbd>W / ↑</kbd></div><div><b>刹车 · 停稳后长按倒车</b><kbd>S / ↓</kbd></div>
 <div><b>左右转向</b><kbd>A D / ← →</kbd></div><div><b>切换视角</b><kbd>C</kbd></div><div><b>整圈复位</b><kbd>R</kbd></div><div><b>暂停 / 继续</b><kbd>Esc / P</kbd></div>
 <div><b>切换引导线</b><kbd>G</kbd></div><div><b>全屏</b><kbd>F</kbd></div><div><b>赛道地图</b><kbd>V</kbd></div><div><b>单弯重练</b><kbd>R</kbd></div></div>
 <p>标准手柄可用左摇杆转向、RT 给油、LT 刹车、Y 切换视角、X 复位、菜单键暂停。自由试驾时复位会取消当圈成绩。</p><p>同机双人用 WASD 和方向键分别操控，同时按住 W 和 ↑ 开始。R 和回车分别复位。竞速时复位继续计时。</p>
 ${rn("turnCue","小地图弯道提示",Rt.turnCue)}${rn("low","低画质模式",Rt.low)}${rn("sound","发动机与环境声",Rt.sound)}
 <p>此处使用示例车辆动力与平面赛道。手绘设计范围为 250 × 170 米，场地尺寸与实际驾驶感受需另行校准。</p>
 ${$t("close","知道了","primary wide")}</section>`)}var Hh=new Set,Gh=new Map,wm=()=>te==="race"&&!!vt&&!yn&&!vt.finished&&!Fn,Yd=Jh(()=>{var n;return wm()&&!((n=vt.contest)!=null&&n.player.finish)},Ys),Tm=Jh(()=>{var n;return wm()&&((n=vt.contest)==null?void 0:n.second)&&!vt.contest.player2.finish},Ys,!0),Xd=[],Em=!1;function Ji(){Hh.clear(),Gh.clear(),Yd.clear(),Tm.clear()}function Zd(n=0){let t=te==="editor"||te==="preview"&&jd==="editor",e=t?$s:on;if(e.error)return Kn(e.error);let i=yn,s=te==="race",r=s?i?"返回暂停":vt.finished?"返回结果":"继续驾驶":te==="editor"?"返回设计":te==="preview"?"返回俯瞰":"返回大厅";s&&(yn=!0,Bn.stop(),Ji()),vn=null,Fn="atlas",io.hidden=!1,Vh.inert=Pi.inert=!0,ia=()=>{so(),s&&(i?oo():Wh())},Fh=Kp(io,{track:e,turnId:n,name:t?ue.name.trim()||"我的赛道":de[Ae].name,run:s?vt:null,planned:t,back:r,exit:ia,practice(o){var a;so(),t?(te==="preview"&&Oh("back"),_m(!0,o)):((a=vt==null?void 0:vt.drill)==null?void 0:a.turn.id)===o.turn.id?nf():ro(o)}})}function nf(){vt!=null&&vt.drill&&ro({...vt.drill,attempt:vt.drill.attempt+1})}function zh(n=!1){var e,i,s,r;if(!(vt!=null&&vt.started)||vt.finished&&!vt.drill)return;let t=n?(e=vt.contest)==null?void 0:e.second:vt;if(!(!t||(r=n?(i=vt.contest)==null?void 0:i.player2:(s=vt.contest)==null?void 0:s.player)!=null&&r.finish))if(vt.drill)nf();else{let o=t.s;t.respawn(),vt.contest&&(t.progress+=t.s-o)}}var Am={btn:$t,ib:Ii,icon:Qn,esc:Zi,map:ef};function $d(n){Ae!==n.track?Bh(n.track):Yi(),ro(null,null,n)}function ro(n=null,t=null,e=null){var o;let i=n&&vt?vt.drill?vt.original:vt:null;al(),Pt.changeTrack(on,de[Ae].venue),sa("race"),ta=ra[tf()]||0,Nh=0,nl=0,n&&(n.turn=$r(on).turns[n.turn.id-1]),vt=t||new go(on,Rt,F2,n),vt.original=i,e&&sm(vt,e),vt.contest&&(vt.contest.dots=null);let s=n?"重练":"复位",r=n?n.turn.label+" "+zs(n.turn)+"　/　"+Math.round(n.length)+" m 单弯练习":Zi(de[Ae].name);Pi.innerHTML=`<div class="hud${n?" drilling":vt.contest?vt.contest.second?" in-grid head-to-head":" in-grid":""}">
 <div class="timing glass"><div class="row"><b id="lap">LAP 01</b><span id="sector">S1 / 3</span></div>
 <div id="chrono">0:00.000</div><div id="progress"><i></i></div>
 <div class="row"><span>${n?"本组最佳":vt.contest?"最快圈":"最佳"} <b id="best">—</b></span><span>${n?"剩余":"上圈"} <b id="last">—</b></span></div></div>
 <button class="radar" data-a="atlas" title="赛道地图" aria-label="查看赛道地图">
   ${ef(on,!0)}<span class="range-read"><b id="distance"></b>${me?"":"<kbd>V</kbd>"}</span>
   <span id="turn-cue" hidden><b></b><strong></strong><span></span></span>
 </button>
 <div class="hctrl">${Ii("toggle:first","cam",me?"切换视角":"切换视角 C")}${Ii("pause","pause",me?"暂停":"暂停 P")}</div>
 ${me?`<div class="drive-tools">${lf()}<button data-a="recover" id="recover" aria-label="${s}" title="${s}">${Qn("reset")}<span>${s}</span></button></div>`:""}
 <div class="messages"><div id="news" hidden></div><div id="caution" hidden></div></div>
 <div class="tele glass"><div><span>油门</span><u><i id="gas"></i></u><b id="gval"></b></div>
 <div><span>制动</span><u><i id="brake"></i></u><b id="bval"></b></div><div><span>转向</span><u class="axis"><i id="turn"></i></u><b id="tval"></b></div>
 <div id="wheels"><i></i><i></i><i></i><i></i></div>
 <div class="gforce"><span id="load"></span><span id="aided"></span></div></div>
 <div class="speed glass"><div id="revs"><i></i></div><div class="speedread"><b id="km">0</b><div><strong>KM/H</strong><span><em id="rpm">0</em> RPM</span></div></div></div>
 <div class="ignite" id="ignite">${me?cf(r,Rt):`<small>${r}　/　${Rt.assist?"新手辅助":"自主驾驶"}　/　${Rt.limit} km/h</small>
 <b>${Qn("flag")} 按住 W 或 ↑ 起步</b><span> A / D 转向　 S 刹车　 C 视角　 R ${s}　 V 地图　 P 暂停 </span>
 <p>${n?"从静止起步，驶过终点自动停表。单弯练习不计圈速。":Rt.assist?"辅助已开启，按住油门即可沿线练习":"自主驾驶，弯前请主动减速"}</p>`}</div>
 <div class="result" hidden></div>
 ${vt.contest?rm(vt.contest,me):""}${Zh()}${(o=vt.contest)!=null&&o.second?Zh(!0):""}</div>`,me&&(co(),document.body.toggleAttribute("data-buttons",Rt.touchArrows),se("recover").disabled=!vt.started),t&&gr("已返回原圈 · 继续驾驶",1.5),Pt.show(te,vt,0),sf(),kh=performance.now()}function F2(n,t,e,i){if(n==="finish"){let s=vt.drill;Bn.stop(),Rt.sound&&Bn.cue("sector"),!t&&(!s.best||e<s.best)&&(s.best=e);let r=Pi.querySelector(".result");r.innerHTML=`<div class="kicker"><em></em>${s.turn.label}　${zs(s.turn)}　/　第 ${s.attempt} 次练习</div>
      <strong>${pn(e)}</strong>
      <p>${t?"碰到护栏 "+t+" 次，本次不计最佳":"通过路段 "+Math.round(s.length)+" m　·　未碰护栏"}${s.best?"　/　本组最佳 "+pn(s.best):""}</p>
      <div class="actions">${$t("repeat",me?"再练一次":"再练一次　R","primary","reset")}${$t("atlas",me?"换个弯":"换个弯　V","secondary","atlas")}</div>
      <div class="actions">${vt.original?$t("returnLap","继续原圈","textbtn","forward"):$t("restart","从起点跑整圈","textbtn","flag")}${$t("home","返回大厅","textbtn")}</div>`,r.hidden=!1,r.parentElement.classList.add("show-result"),Ji();return}if(vt.contest&&(n==="lap"||n==="sector")){n==="lap"&&t<vt.contest.laps&&(Rt.sound&&Bn.cue("lap"),gr(t+1===vt.contest.laps?"最后一圈":"第 "+(t+1)+" 圈",1.8));return}if(Rt.sound&&Bn.cue(n),n==="reset"&&(Pt.chase=null,gr(vt.contest?"已复位 · 比赛继续计时":"已复位 · 当圈不计成绩")),n==="bump"&&gr(me?vt.drill?"碰到护栏 · 点重练可再试":"碰到护栏 · 点复位可回正":vt.drill?"碰到护栏 · 按 R 可重练":"碰到护栏 · 按 R 可回正"),n==="sector"&&gr("S"+t+"　"+e.toFixed(3)+" s"),n==="lap"){let s=!i&&(!ta||e<ta);s&&(ra[tf()]=ta=e,Yi()),gr("第 "+t+" 圈　"+pn(e)+(i?"　复位圈":s?"　本机最佳":""),3.2)}}function gr(n,t=2.1){xm=n,nl=t}function dn(n,t){let e=se(n);e.textContent!==t&&(e.textContent=t)}function sf(){var a,c;let n=vt,t=Math.round(Math.abs(n.speed*3.6));ul(n.finished||(a=n.contest)!=null&&a.player.finish?null:n),(c=n.contest)!=null&&c.second&&ul(n.contest.player2.finish?null:n.contest.second,!0),se("ignite").hidden=n.started||!!n.contest,me&&se("recover").disabled&&n.started&&(se("recover").disabled=!1),dn("km",(n.speed<-.05?"R ":"")+t);let e=n.drill;n.contest?lm(n,jo,dn):e?(dn("lap",e.turn.label+" 单弯练习"),dn("sector","第 "+e.attempt+" 次"),dn("best",e.best?pn(e.best):"—"),dn("last",Math.max(0,Math.ceil(e.length-n.progress))+" m"),se("progress").firstChild.style.width=Yt(n.progress/e.length*100,0,100)+"%"):(dn("lap","LAP "+ms(n.lap)),dn("sector","S"+n.gate+" / 3"),dn("best",ta?pn(ta):"—"),dn("last",n.last?n.laps[n.laps.length-1].valid?pn(n.last):"无效":"—"),se("progress").firstChild.style.width=Yt(n.progress/on.length*100,0,100)+"%"),n.contest||dn("chrono",pn(n.seconds)),dn("rpm",Math.round(n.rpm/10)*10+""),se("cursor").setAttribute("transform","translate("+jo.mx(n.x)+" "+jo.mz(n.z)+") rotate("+n.yaw*180/Math.PI+")"),dn("distance",Math.round(n.s)+" / "+Math.round(on.length)+" m");let i=se("turn-cue"),s=e?{turn:e.turn,distance:e.approach-n.progress}:fh($r(on),n.s);i.hidden=!Rt.turnCue||!s||n.wrong||n.speed<-.1||n.finished;let r=se("apex-mark");if(r.style.display=i.hidden||s.distance<0?"none":"",!i.hidden){let{turn:l,distance:u}=s,h=u<0,d=h?"出弯":zs(l);(i.children[0].textContent!==l.label||i.children[1].textContent!==d)&&(i.children[0].textContent=l.label,i.children[1].textContent=d,i.dataset.side=h?"exit":l.direction,r.setAttribute("cx",jo.mx(l.x)),r.setAttribute("cy",jo.mz(l.z)));let p=Math.max(0,Math.ceil(h?e.length-n.progress:u))+" m";i.children[2].textContent!==p&&(i.children[2].textContent=p)}se("revs").firstChild.style.width=Yt(n.rpm/132,0,100)+"%";for(let[l,u,h]of[["gas","gval",n.gas],["brake","bval",n.brake],["turn","tval",n.steer]]){let d=Math.round(Math.abs(h)*100)+"%";dn(u,d),se(l).style[l==="turn"?"left":"width"]=l==="turn"?50+h*47+"%":d}dn("load","横向 "+(Math.abs(n.lat)/9.81).toFixed(2)+" G"),dn("aided",Rt.assist?"新手辅助":"自主驾驶"),se("wheels").className=n.slip>.56?"red":n.slip>.24||n.brake>.6?"amber":"",se("news").hidden=nl<=0,nl>0&&dn("news",xm);let o=n.wrong?me?e?"逆行 · 点重练":"逆行 · 点复位":e?"逆行 · 按 R 重练":"逆行 · 按 R 回正":n.slip>.63?"轮胎滑移":n.grass?"驶出路面":n.assistBrake?"辅助减速":"";se("caution").hidden=!o,o&&dn("caution",o)}function oo(){var n;if(te==="race"){if(yn=!0,Bn.stop(),Ji(),me){let t=vt.drill?vt.drill.turn.label+" 单弯练习":"LAP "+ms(vt.lap);_r("pause",`<div class="phone-pause">
       <div class="pause-col"><div class="kicker"><em></em>已暂停　/　${t}</div>
       <h2>${Zi(de[Ae].name)}</h2>
       ${$t("resume",vt.finished?"查看结果":"继续驾驶","primary wide")}
       ${$t("atlas","赛道地图","rowbtn","atlas")}
       ${vt.drill?$t("repeat","重练 "+vt.drill.turn.label,"rowbtn","reset"):""}
       ${vt.original?$t("returnLap","回到原圈","rowbtn","forward"):""}
       ${$t("restart",vt.contest?"重新比赛":"回到发车格","rowbtn","flag")}
       ${$t("home","返回试驾大厅","rowbtn","route")}</div>
       <div class="pause-col">${rn("first","第一人称视角",Rt.first)}
       ${rn("touchArrows","使用左右按键转向",Rt.touchArrows)}
       ${rn("guide","行车引导线",Rt.guide)}
       ${rn("turnCue","弯道提示",Rt.turnCue)}
       ${rn("low","流畅模式",Rt.low)}
       ${rn("sound","声音",Rt.sound)}
       </div></div>`);return}_r("pause",`<div class="kicker"><em></em>${Zi(de[Ae].name)}　/　${vt.drill?vt.drill.turn.label+" 单弯练习":"LAP "+ms(vt.lap)}</div>
 <h1>已暂停</h1><p>№ ${ms(Rt.number)}　${Sr[Rt.style].name}　·　${Rt.limit} km/h</p>
 ${$t("resume",(vt.finished?"查看结果":"继续驾驶")+Qn("forward"),"primary wide")}
 ${$t("atlas","赛道地图　V","rowbtn","atlas")}
 ${vt.drill?$t("repeat","重练 "+vt.drill.turn.label+"　R","rowbtn","reset"):""}${vt.original?$t("returnLap","回到原圈","rowbtn","forward"):""}
 ${$t("restart",vt.contest?"重新比赛":"回到发车格","rowbtn","flag")}${$t("home","返回试驾大厅","rowbtn","route")}
 ${rn("first","第一人称视角",Rt.first)}${rn("guide","赛道行车引导线",Rt.guide)}${rn("turnCue","小地图弯道提示",Rt.turnCue)}${rn("sound","发动机与环境声",Rt.sound)}
 <p>${(n=vt.contest)!=null&&n.second?"玩家 1　WASD · R 复位　／　玩家 2　方向键 · 回车复位":Em?"手柄已连接　/　RT 油门　LT 刹车　Y 视角":"W 前进　A / D 转向　S 刹车　C 视角　R "+(vt.drill?"重练":"复位")}</p>`)}}function Wh(){so(),yn=!1,Ji(),Pt.dirty=!0,Pt.show("race",vt,0),sf(),kh=performance.now()}function na(n){var t;if(Rt[n]=!Rt[n],(t=vt==null?void 0:vt.contest)!=null&&t.second&&n==="first"&&(vt.contest.second.cfg.first=Rt.first),Yi(),n==="sound"&&!Rt.sound&&Bn.stop(),n==="low"&&Pt.resize(),me&&n==="touchArrows"&&(Ji(),document.body.toggleAttribute("data-buttons",Rt.touchArrows),se("ignite")&&(se("ignite").querySelector("span").textContent=(Rt.touchArrows?"左手按键转向":"左手滑动方向盘")+"　·　松手回正"),te==="home"&&(Pi.querySelector(".sub").textContent=Rt.touchArrows?"按住油门即可起步，左手按键转向":"按住油门即可起步，滑动方向盘转向")),Fn==="help"){Sm();return}if(te==="race"){yn?oo():vt.finished?Pt.dirty=!0:n==="first"?(Pt.chase=null,gr(Rt.first?"第一人称":"第三人称",1)):n==="guide"&&gr(Rt.guide?"行车引导线已开":"行车引导线已关",1);return}if(n==="sound"){ym();return}if(te==="preview"){Pt.dirty=!0,Ws("toggle:guide").innerHTML=Qn("route")+(Rt.guide?"隐藏路线":"显示路线");return}te==="home"&&ps(),te==="garage"&&Xs()}function Jd(){var t,e;let n=document.fullscreenElement?document.exitFullscreen():(e=(t=document.documentElement).requestFullscreen)==null?void 0:e.call(t);n==null||n.catch(()=>Kn("可按 F11 切换全屏"))}function qd(n=!1){Pt.detail=qi===2?n?"glove":"suit":"",Pt.angle=n?1.97:qi===2?.95:.955,Pt.pitch=n?.78:qi===2?.107:.185,Pt.dist=n?.66:qi===2?1.78:3.47,Pt.dirty=!0}async function B2(){let n=location.origin+location.pathname;try{await navigator.clipboard.writeText(n),Kn("已复制游戏链接，可粘贴到聊天中")}catch{_r("link",`<div class="row"><h2>分享游戏</h2>${Ii("close","close","关闭")}</div><p>长按下方链接复制，或在微信右上角菜单里转发给朋友。</p><input class="copy-game" readonly value="${Zi(n)}">${$t("help","返回","primary wide")}`),io.querySelector(".copy-game").select()}}function Rm(n){var s,r;let[t,e,i]=n.split(":");switch(t){case"share":B2();break;case"recover":yn||(Ji(),zh());break;case"flip":Ji(),af(),co(),Pt.resize(),Pt.show(te,vt,0);break;case"home":if(te==="editor"&&fm())return _r("leave",`<h2>离开设计？</h2><p>未保存的改动将丢失。可以先保存赛道，或继续编辑。</p><div class="actions">${$t("close","继续编辑","secondary")}${$t("discard","放弃改动","secondary")}${$t("save","保存","primary")}</div>`);ps();break;case"discard":ps();break;case"pick":vm=se("choices").scrollLeft,Bh(Number(e)),ps();break;case"editor":te!=="editor"&&Oh();break;case"drawnew":Oh("new");break;case"garage":if(te==="editor"&&fm()){Kn("请先保存赛道，或返回试驾大厅放弃改动");break}Xs();break;case"center":Mm();break;case"pins":se("pins").hidden=!se("pins").hidden,Ws("pins").textContent=se("pins").hidden?"显示弯号":"隐藏弯号",vr==null||vr();break;case"pin":Zd(Number(e));break;case"atlas":Zd();break;case"repeat":nf();break;case"returnLap":vt!=null&&vt.original&&ro(null,vt.original);break;case"meet":{let o=(s=vt==null?void 0:vt.contest)==null?void 0:s.settings.stage,a=!!((r=vt==null?void 0:vt.contest)!=null&&r.second);te!=="home"&&ps(),im({buttons:Am,tracks:de,pos:Ae,records:ra,cfg:Rt,open:_r,start:$d,stage:o,pair:a});break}case"advance":{let o=(vt==null?void 0:vt.contest)&&hm(vt.contest);o&&$d(o);break}case"race":case"restart":vt!=null&&vt.contest?$d(vt.contest.settings):ro();break;case"help":Sm();break;case"close":so();break;case"toggle":na(e),Ys();break;case"sound":na("sound"),Ys();break;case"full":Jd();break;case"tab":qi=Number(e),(qi===2||Pt.detail)&&qd(),Xs();break;case"detail":qd(Pt.detail!=="glove"),Xs();break;case"reframe":qd(Pt.detail==="glove");break;case"car":Rt.style=e,Pt.changeCar(),Yi(),Xs();break;case"paint":Rt[e]=i,e==="color"?Pt.changeCar():Pt.kart.recolor(e,i),Yi(),Xs();break;case"defaults":Object.assign(Rt,{limit:52,accel:100,braking:100,assist:!0,guide:!0}),Yi(),Xs();break;case"reverse":rl({...ue,nodes:[ue.nodes[0],...ue.nodes.slice(1).reverse()]});break;case"points":case"draw":fn.setMode(t==="draw"?"draw":"edit"),yr();break;case"undo":case"redo":fn[t](),yr();break;case"venue":rl({...ue,venue:e});break;case"floor":case"import":U2(t==="floor");break;case"removefloor":xr=null,sl();break;case"export":D2();break;case"save":case"saveRace":so(),_m(t==="saveRace");break;case"delete":Je>=es.length&&_r("delete",`<h2>删除自建赛道？</h2><p>会从本机移除「${Zi(de[Je].name)}」，已导出的文件仍可导入。</p><div class="actions">${$t("close","取消","secondary")}${$t("confirmDelete","确认删除","primary")}</div>`);break;case"confirmDelete":Je>=es.length&&(de.splice(Je,1),Bh(0),ps());break;case"preview":N2();break;case"back":bm();break;case"pause":oo();break;case"resume":Wh();break}}function Ys(){Rt.sound&&Bn.unlock()}document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(Ys(),t.blur(),Rm(t.dataset.a))});document.addEventListener("input",n=>{let t=n.target,e=t.dataset.key;if(e){let i=Number(t.value);se("v-"+e).textContent=i+" "+t.dataset.unit,e==="width"?rl({...ue,width:i}):["meters","x","z"].includes(e)?(di[e]=i,sl()):(Rt[e]=i,Yi())}t.id==="trackname"&&(ue.name=t.value)});document.addEventListener("change",n=>{let t=n.target;if(t.dataset.paint&&(Rt[t.dataset.paint]=t.value,Yi(),t.dataset.paint==="color"?Pt.changeCar():Pt.kart.recolor(t.dataset.paint,t.value),Xs()),t.id==="number"&&(Rt.number=Yt(Math.round(Number(t.value))||1,1,99),Yi(),Pt.changeCar(),Xs()),t.id==="template"&&t.value!==""){let e=Number(t.value);Je=e>=es.length?e:-1,rl(de[e]),t.value=""}t.id==="trackname"&&(fn==null||fn.setData(Qd(ue)),yr())});function O2(n){var e;let t=n.code;if(!(n.target.matches("input,select,textarea")||n.defaultPrevented)){if(n.repeat||Ys(),!n.repeat&&t==="KeyV"&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&["race","editor","preview","home"].includes(te)&&(!Fn||["pause","atlas"].includes(Fn))){n.preventDefault(),Fn==="atlas"?ia():Zd();return}if(Fn==="atlas"){t==="KeyF"&&!n.repeat&&Jd(),t==="Escape"&&!n.repeat&&ia();return}if(t==="Escape"&&!n.repeat){if(Fn&&Fn!=="pause"){so();return}if(te==="preview"){bm();return}if(te==="garage"){ps();return}if(te==="editor"){Rm("home");return}}if(!(Fn&&Fn!=="pause")){if(!n.repeat&&t==="KeyF"&&Jd(),te==="editor"&&fn&&(n.ctrlKey||n.metaKey)&&["KeyZ","KeyY"].includes(t)){n.preventDefault(),fn[t==="KeyZ"&&!n.shiftKey?"undo":"redo"]();return}if(!n.repeat&&t==="KeyM"&&(na("sound"),Ys()),te==="race"){if(["Escape","KeyP"].includes(t)&&!n.repeat){yn?Wh():oo();return}yn||(["ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Space"].includes(t)&&n.preventDefault(),n.repeat||(t==="KeyC"&&na("first"),t==="KeyG"&&na("guide"),t==="KeyR"&&zh(),t==="Enter"&&((e=vt.contest)!=null&&e.second)&&(n.preventDefault(),zh(!0))),Hh.add(t))}}}}addEventListener("keydown",O2);addEventListener("keyup",n=>Hh.delete(n.code));var qs=new Map;function Kd(){Ji(),qs.clear(),vn=null,te==="race"&&vt&&!vt.finished&&!yn&&(vt.started||me||vt.contest)&&oo(),me&&Bn.stop()}addEventListener("blur",Kd);me&&(addEventListener("pagehide",Kd),document.addEventListener("visibilitychange",()=>{document.hidden&&Kd()}),document.addEventListener("contextmenu",n=>{n.target.closest("input,textarea")||n.preventDefault()}),document.addEventListener("touchend",()=>{var n;Rt.sound&&!yn&&te==="race"&&((n=Bn.ctx)==null?void 0:n.state)!=="running"&&Ys()},{passive:!0}));var pm=innerHeight>innerWidth;addEventListener("resize",()=>{if(me){let n=innerHeight>innerWidth;pm!==n&&(Ji(),qs.clear(),vn=null,pm=n),co()}Pt.resize()});document.addEventListener("pointerdown",n=>{let t=n.target.dataset.keybtn;if(t){Ys(),n.preventDefault(),n.target.setPointerCapture(n.pointerId),Gh.set(n.pointerId,t);return}if(!(n.target!==Mr||!["home","garage","preview"].includes(te))){if(Mr.setPointerCapture(n.pointerId),me&&n.pointerType==="touch"&&(qs.set(n.pointerId,{x:n.clientX,y:n.clientY}),qs.size>1)){vn=null;return}vn={id:n.pointerId,x:n.clientX,y:n.clientY,pan:n.button===2||n.button===1||n.shiftKey}}});Mr.oncontextmenu=n=>{te==="preview"&&n.preventDefault()};Mr.onpointermove=n=>{if(qs.has(n.pointerId)){let[i,s]=Array.from(qs.values()),r=qs.get(n.pointerId),o=s?Math.hypot(i.x-s.x,i.y-s.y):0,a=(n.clientX-r.x)/2,c=(n.clientY-r.y)/2;if(Object.assign(r,{x:n.clientX,y:n.clientY}),s&&o>0){let l=Yt(Math.hypot(i.x-s.x,i.y-s.y)/o,.5,2);if(te==="preview")Pt.zoom=Yt(Pt.zoom*l,.7,5),mm(a,c);else if(te==="garage"||te==="home"){let u=te==="garage"&&Pt.detail,h=u==="glove";Pt.dist=Yt(Pt.dist/l,h?.44:u?1.1:2.22,h?1.1:u?4.6:5.2)}Pt.dirty=!0;return}}if(!vn||vn.id!==n.pointerId)return;let t=n.clientX-vn.x,e=n.clientY-vn.y;vn.x=n.clientX,vn.y=n.clientY,te==="preview"?vn.pan?mm(t,e):(Pt.overAngle-=t*.007,Pt.overPitch=Yt(Pt.overPitch+e*.007,.21,1.55)):(Pt.angle+=t*.009,Pt.pitch=Yt(Pt.pitch+e*.007,.02,1.2)),Pt.dirty=!0};function mm(n,t){let e=Pt.overTarget,i=Pt.middle,s=Pt.span,r=Pt.overAngle,o=Pt.camera.position.distanceTo(e)*2*Math.tan(Math.PI*Pt.camera.fov/360)/Pt.h,a=n*o,c=t*o/Math.sin(Pt.overPitch);e.x=Yt(e.x-a*Math.cos(r)-c*Math.sin(r),i.x-s.x/2,i.x+s.x/2),e.z=Yt(e.z+a*Math.sin(r)-c*Math.cos(r),i.z-s.z/2,i.z+s.z/2)}function Cm(n){qs.delete(n.pointerId),Gh.delete(n.pointerId),(vn==null?void 0:vn.id)===n.pointerId&&(vn=null)}addEventListener("pointercancel",Cm);addEventListener("pointerup",Cm);Mr.onwheel=n=>{te==="preview"?Pt.zoom=Yt(Pt.zoom*Math.exp(-n.deltaY*.0012),.7,5):te==="garage"&&Pt.detail?Pt.dist=Yt(Pt.dist*Math.exp(n.deltaY*9e-4),Pt.detail==="glove"?.44:1.1,4.6):(te==="garage"||te==="home")&&(Pt.dist=Yt(Pt.dist+n.deltaY*.0018,2.22,5.2)),Pt.dirty=!0};function z2(){var l,u,h;let n=(...d)=>d.some(p=>Hh.has(p)||Array.from(Gh.values()).includes(p)),t=(l=navigator.getGamepads)==null?void 0:l.call(navigator),e=t&&Array.from(t).find(d=>d&&d.connected);Em=!!e;let i=!!((u=vt==null?void 0:vt.contest)!=null&&u.second),s=Tm.state,r=i?{gas:+(n("ArrowUp")||s.gas),brake:+(n("ArrowDown")||s.brake),steer:+n("ArrowRight")-n("ArrowLeft")||s.steer,reverse:n("ArrowDown")||s.brake}:null;r!=null&&r.brake&&(r.gas=0);let o=+(n("KeyW")||!i&&n("ArrowUp")),a=+(n("KeyS","Space")||!i&&n("ArrowDown")),c=+(n("KeyD")||!i&&n("ArrowRight"))-(n("KeyA")||!i&&n("ArrowLeft"));if(!yn){let d=Yd.state;d.brake&&(a=1),d.gas&&(o=1),c||(c=d.steer)}if(e){let d=m=>{var x;return((x=e.buttons[m])==null?void 0:x.value)||0},p=m=>d(m)>.5&&!Xd[m];if(p(9)&&(Fn==="atlas"?ia():yn?Wh():oo()),!yn){p(3)&&na("first"),p(2)&&zh(),o=Math.max(o,d(7)),a=Math.max(a,d(6));let m=e.axes[0]||0;!c&&Math.abs(m)>.12&&(c=Math.sign(m)*(Math.abs(m)-.12)/.88)}Xd=e.buttons.map(m=>m.pressed||m.value>.5)}else Xd=[];return{gas:a>0?0:o,brake:a,steer:c,two:r,reverse:Yd.state.brake||n("KeyS")||!i&&n("ArrowDown")||!!e&&((h=e.buttons[6])==null?void 0:h.value)>.6}}var kh=performance.now();Mr.addEventListener("webglcontextlost",n=>{n.preventDefault(),te==="race"&&Fn!=="atlas"&&oo(),Kn("图形设备连接中断，正在尝试恢复")});Mr.addEventListener("webglcontextrestored",()=>{Pt.resize(),Pt.dirty=!0,Kn("图形设备已恢复")});function Im(n){var e;let t=Yt((n-kh)*.001,0,.12);if(kh=n,te==="race"){let i=z2();if(!yn&&vt.finished&&Pt.dirty&&Pt.show(te,vt,0),!yn&&!vt.finished){for(Nh+=t;Nh>=1/120;)if(vt.contest?om(vt,1/120,i,Bn):vt.tick(1/120,i),Nh-=1/120,vt.finished){vt.contest&&(Ji(),Rt.sound&&Bn.cue("lap"),Bn.stop(),cm(vt.contest,ra,Yi,Am));break}nl-=t,sf(),Pt.show(te,vt,t),Rt.sound&&!vt.finished&&Bn.update((e=vt.contest)!=null&&e.second&&vt.contest.player.finish?vt.contest.second:vt,Rt)}}else te!=="editor"&&Pt.dirty&&(Pt.show(te,null,t),vr==null||vr());requestAnimationFrame(Im)}async function k2(){await Promise.all([Bp(),Pp()]),Pt.changeCar(),ps(),Pt.show("home",null),se("boot").hidden=!0,requestAnimationFrame(Im)}k2().catch(n=>{console.error(n),document.querySelector("#boot p").innerText=`场景加载失败，请刷新后重试。
`+n.message});})();
};
