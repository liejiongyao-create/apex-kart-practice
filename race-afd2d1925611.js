window.__apexLaunch=function(apexScene){
(()=>{var ge=(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1||matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))&&Math.min(innerWidth,innerHeight)<=1024,qi=document.body;qi.toggleAttribute("data-handset",ge);var fh=!1,Uo=()=>qi.hasAttribute("data-wide");function pd(){fh=!fh}function zr(){if(!ge)return;let n=qi.dataset.screen==="race",t=innerHeight>innerWidth,e=n&&t&&fh;qi.toggleAttribute("data-wide",e),qi.toggleAttribute("data-sideways",n&&(!t||e)),qi.toggleAttribute("data-portrait",t);let i=e?innerHeight:innerWidth,s=e?innerWidth:innerHeight;qi.style.setProperty("--pw",i+"px"),qi.style.setProperty("--ph",s+"px"),qi.style.setProperty("--pu",Math.min(s*.01,i*.015)+"px");let r=document.getElementById("flip-screen");r&&(r.hidden=!t,r.querySelector("span").textContent=e?"竖屏":"横屏",r.setAttribute("aria-label",e?"恢复竖屏":"横屏驾驶"))}zr();var w0=`<svg class="steering-dial" viewBox="0 0 140 140" aria-hidden="true">
 <circle cx="70" cy="70" r="65" fill="#08131ec9" stroke="#d7e7f685" stroke-width="1.4"/>
 <path stroke="#fbfeff" stroke-width="3.6" d="m22 63-7 7 7 7m96-14 7 7-7 7"/>
 <g class="wheel-rotor">
  <circle cx="70" cy="70" r="47" fill="none" stroke="#718698" stroke-width="12"/>
  <circle cx="70" cy="70" r="47" fill="none" stroke="#e1ebf2" stroke-width="8"/>
  <path d="M26 55 55 61Q70 57 85 61L114 55 111 70Q82 78 78 91L76 116H64L62 91Q58 78 29 70Z" fill="#b6c7d7" stroke="#b6c7d7"/>
  <circle cx="70" cy="72" r="17.5" fill="#142331" stroke="#f1f6ff" stroke-width="2.5"/>
  <path stroke="none" fill="#d9ff43" d="M58 78 67 65h5L63 78zm7 0 8-12 9 12h-11l2-3h3l-3-4-4 7z"/>
  <path stroke="#d9ff43" stroke-width="11" stroke-linecap="butt" d="M62 24q8-2 16 0"/>
 </g>
</svg>`,fd=(n,t,e)=>`<button type="button" data-pad="${n}" class="pedal ${n}" aria-label="${t}">
  <span class="ridges" aria-hidden="true">${"<i></i>".repeat(e)}</span><b>${t}</b>
 </button>`;function md(){return`<div class="hand-controls">
    <button class="wheel-pad" aria-label="左右滑动转向，松手回正" data-pad="wheel">${w0}</button>
    <div class="dir-pad">
      <button data-pad="left" aria-label="左转"><svg viewBox="0 0 24 24"><path d="m16 4-8 8 8 8"/></svg></button>
      <button data-pad="right" aria-label="右转"><svg viewBox="0 0 24 24"><path d="m8 4 8 8-8 8"/></svg></button>
    </div>
    <div class="pedals">${fd("brake","刹车",3)}${fd("gas","油门",4)}</div>
   </div>`}function gd(){return'<button data-a="flip" id="flip-screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 13 10-10 8 8-10 10zM13 16l2-2M3 3v5m0-5h5m13 18v-5m0 5h-5"/></svg><span>横屏</span></button>'}function xd(n,t){let e=t.touchArrows?"左手按键转向":"左手滑动方向盘";return`<small>${n}　·　${t.assist?"新手辅助":"自主驾驶"}</small>
  <b>按住右侧油门起步</b>
  <span>${e}　·　松手回正</span>`}function vd(n){return`<p class="howto">${n.assist?"新手辅助已开启，按住油门就能沿赛道练习。":"自主驾驶时需要自行转向，入弯前注意减速。"}</p>
    <div class="phone-instructions"><b>转向</b><span>${n.touchArrows?"按住左侧方向键，松开回正。":"在左侧方向盘上左右滑动，幅度越大转向越多，松开回正。"}</span>
    <b>加减速</b><span>右手按住油门加速，滑到刹车减速。停稳后持续按住刹车可倒车。</span>
    <b>选弯</b><span>轻点小地图即可暂停并查看路线，选一个弯道就能单独练习。</span>
    <b>横屏</b><span>可以直接转动手机。若屏幕锁定，进场后点「横屏」再把手机向左转。</span></div>`}function _d(n,t){let e=new Map,i={gas:!1,brake:!1,steer:0},s=l=>Uo()?l.clientY:l.clientX,r=l=>{let h=l.getBoundingClientRect();return Uo()?{start:h.top,length:h.height}:{start:h.left,length:h.width}};function o(){let l=0,h=new Set;for(let u of e.values())h.add(u.key),u.key==="wheel"&&(l=u.value),u.key==="left"&&(l-=1),u.key==="right"&&(l+=1);i.brake=h.has("brake"),i.gas=!i.brake&&h.has("gas"),i.steer=Math.max(-1,Math.min(1,l));for(let u of document.querySelectorAll(".hand-controls [data-pad]")){let f=h.has(u.dataset.pad)&&(u.dataset.pad!=="gas"||i.gas);u.classList.toggle("held",f),u.dataset.pad==="wheel"&&u.style.setProperty("--spin",Math.round(i.steer*100)+"deg")}}function a(l,h){let u=s(l);if(h.key==="wheel"){let f=(u-h.mid)/(h.size*.38);h.value=Math.sign(f)*Math.min(1,Math.pow(Math.max(0,Math.abs(f)-.08)/.92,1.3))}else{let f=u<h.mid;h.key=h.pedal?f?"brake":"gas":f?"left":"right"}o()}function c(l){e.delete(l.pointerId)&&o()}document.addEventListener("pointerdown",l=>{let h=l.target.closest("[data-pad]");if(!h||l.button!==0||!n())return;l.preventDefault(),t();let u=h.dataset.pad,f={key:u,pedal:u==="gas"||u==="brake",value:0};if(u==="wheel"){if([...e.values()].some(m=>m.key==="wheel"))return;let p=r(h);f.mid=p.start+p.length/2,f.size=p.length}else{let p=r(h.parentElement.firstElementChild),m=r(h.parentElement.lastElementChild);f.mid=(p.start+p.length+m.start)*.5}h.setPointerCapture(l.pointerId),e.set(l.pointerId,f),a(l,f)}),document.addEventListener("pointermove",l=>{let h=e.get(l.pointerId);h&&n()&&a(l,h)});for(let l of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(l,c,!0);return{state:i,clear(){e.size&&(e.clear(),o())}}}var Oa=(n,t,e,i)=>({name:n,width:t,venue:e,nodes:i.map(([s,r])=>({x:s,z:r}))}),Ui=[Oa("湖畔公园",8,"park",[[-19,55],[36,55],[74,49],[94,24],[90,-4],[68,-20],[39,-17],[16,-25],[-3,-49],[-31,-59],[-66,-53],[-89,-30],[-94,1],[-80,30],[-54,50]]),Oa("环场高速",10,"arena",[[-20,47],[42,47],[77,42],[99,24],[105,0],[99,-24],[77,-42],[42,-47],[-42,-47],[-77,-42],[-99,-24],[-105,0],[-99,24],[-77,42],[-42,47]]),Oa("山谷连弯",8,"park",[[0,67],[66,67],[96,60],[112,39],[111,15],[91,-1],[66,0],[43,20],[21,23],[8,7],[18,-10],[44,-23],[51,-43],[38,-62],[9,-70],[-23,-66],[-48,-46],[-74,-50],[-99,-40],[-114,-19],[-109,5],[-87,15],[-64,7],[-48,-6],[-27,-4],[-23,14],[-43,31],[-47,51],[-31,65]]),Oa("折返挑战",7,"arena",[[-44,66],[65,66],[100,62],[114,42],[113,0],[99,-14],[84,-9],[73,21],[54,31],[36,24],[28,8],[36,-10],[86,-37],[91,-55],[75,-68],[20,-68],[-5,-49],[-17,7],[-37,22],[-58,10],[-52,-12],[-38,-36],[-44,-58],[-65,-67],[-97,-64],[-113,-43],[-113,35],[-97,59]])],Di=n=>n*n,Ye=(n,t,e)=>Math.max(t,Math.min(e,n)),kr=(n,t)=>Di(t.x-n.x)+Di(t.z-n.z),pn=(n,t)=>Math.sqrt(kr(n,t)),Es=(n,t,e)=>n+(t-n)*e,Ts=n=>({...n,nodes:n.nodes.map(({x:t,z:e})=>({x:t,z:e}))}),Md=128;function T0(n){let t=n.length,e=[{...n[0],s:0,part:0}],i=0,s=r=>n[(r+t)%t];for(let r=0;r<t;++r){let o=s(r-1),a=s(r),c=s(r+1),l=s(r+2),h=Math.sqrt(pn(o,a)),u=Math.sqrt(pn(a,c)),f=Math.sqrt(pn(c,l)),p=u*((a.x-o.x)/h-(c.x-o.x)/(h+u)+(c.x-a.x)/u),m=u*((a.z-o.z)/h-(c.z-o.z)/(h+u)+(c.z-a.z)/u),x=u*((c.x-a.x)/u-(l.x-a.x)/(u+f)+(l.x-c.x)/f),g=u*((c.z-a.z)/u-(l.z-a.z)/(u+f)+(l.z-c.z)/f),d=Math.max(12,Math.ceil(u*u/.6));for(let b=1;b<=d;b++){let S=b/d,y=S*S,E=y*(3-2*S),T=S*Di(1-S),I=y*(S-1),A={x:Es(a.x,c.x,E)+p*T+x*I,z:Es(a.z,c.z,E)+m*T+g*I,part:r};i+=pn(e[e.length-1],A),e.push({...A,s:i})}}return e}function bd(n,t,e){let i=n[n.length-1].s/t,s=[],r=1;for(let o=0;o<t;++o){let a=i*o;for(;r<n.length-1&&n[r].s<a;)r++;let c=n[r-1],l=n[r],h=(a-c.s)/Math.max(1e-9,l.s-c.s);s.push({x:Es(c.x,l.x,h),z:Es(c.z,l.z,h),s:a}),e&&(e[o]=l.part)}return s}function E0(n,t,e){let i=t+2.3,s=new Map,r=Di(i-.06),o;for(let a=0;a<n.length;++a){let c=n[a],l=Math.floor(c.x/i),h=Math.floor(c.z/i);for(let f=l-1;f<=l+1;++f)for(let p=h-1;p<=h+1;++p){let m=s.get(1024*f+p);if(m)for(let x of m){if(Math.min(a-x,n.length-a+x)*e<1.57*i)continue;let g=kr(n[x],c);g<r&&(r=g,o={x:(n[x].x+c.x)*.5,z:(n[x].z+c.z)*.5})}}let u=1024*l+h;s.has(u)||s.set(u,[]),s.get(u).push(a)}return o}function za(n,t){let e=Ye(Number(n==null?void 0:n.width)||8,5,12),i={width:e,points:[],length:0,step:1.25,error:""};function s(m,x){return i.error=m,x&&(i.problem={x:x.x,z:x.z}),i}let r=n==null?void 0:n.nodes;if(!Array.isArray(r)||r.length<4)return s("至少需要 4 个控制点");if(r.length>Md)return s("控制点数量过多，请简化路线");for(let m=0;m<r.length;++m){let x=r[m],g=r[(m+1)%r.length];if(!x||!g||!Number.isFinite(x.x)||!Number.isFinite(x.z)||Math.abs(x.x)>125.01||Math.abs(x.z)>85.01)return s("控制点须在场地范围内");if(kr(x,g)<Di(.75))return s("相邻控制点过近，请拖开或删除",x)}let o=T0(r),a=i.length=o[o.length-1].s;if(a>3e3)return s("路线过长，请简化赛道");let c=Math.max(16,Math.round(a/1.25)),l=i.step=a/c,h=i.points=bd(o,c,t);for(let m=0;m<c;m++){let x=h[(m+c-1)%c],g=h[(m+1)%c],d=pn(x,g)||1;h[m].tx=(g.x-x.x)/d,h[m].tz=(g.z-x.z)/d}let u=h[0],f=-1;for(let m=0;m<c;m++){let x=h[(m+c-1)%c],g=h[(m+1)%c],d=h[m].k=Math.atan2(x.tx*g.tz-x.tz*g.tx,x.tx*g.tx+x.tz*g.tz)/(l*2);Math.abs(d)>f&&(f=Math.abs(d),u=h[m])}if(a<65)return s("路线太短，至少画出 65 米");let p=E0(h,e,l);return p?s("两段赛道重叠，请拉开间距或减小路宽",p):f>1/(e*.5+1.3)?s("弯道过急，请拉大弯道半径或减小路宽",u):i}function $i(n){return za(n)}function A0(n,t){if(n.length<3)return null;let e=n.concat(n[0]).map(o=>({...o,s:0}));for(let o=1;o<e.length;o++)e[o].s=e[o-1].s+pn(e[o-1],e[o]);let i=e[e.length-1].s;if(i<65)return null;let s=Ye(Math.round(i/Math.max(12,t*1.28)),6,90),r=bd(e,s);for(let o=0;o<7&&(r=r.map((a,c)=>{let l=r[(c+s-1)%s],h=r[(c+1)%s],u=((a.x-l.x)*(h.x-a.x)+(a.z-l.z)*(h.z-a.z))/(pn(a,l)*pn(a,h)||1),f=o===0?.14:Ye((.78-u)*.24,0,.21);return{x:a.x*(1-2*f)+f*(l.x+h.x),z:a.z*(1-2*f)+f*(l.z+h.z)}}),!!za({nodes:r,width:t}).error);o++);return r.map(({x:o,z:a})=>({x:Math.round(o*10)/10,z:Math.round(a*10)/10}))}var Pi="#d9ff43",Li="#101a24",yd="#ff7566";function R0(n,t,e,i,s){var Q,Y;let{w:r,h:o,ox:a,oz:c,scale:l,dpr:h}=t,{mode:u,stroke:f,active:p,hover:m,preview:x,tip:g}=s,{nodes:d}=e,b=i.points,S=i.width*l,y=$=>a+$*l,E=$=>c+$*l,T=($,G=!0)=>{n.beginPath();for(let nt of $)n.lineTo(y(nt.x),E(nt.z));G&&n.closePath()},I=($,G,nt=[])=>{n.strokeStyle=$,n.lineWidth=G,n.setLineDash(nt),n.stroke(),n.setLineDash([])},A=($,G,nt,it,Mt)=>{n.beginPath(),n.arc(y($.x),E($.z),G,0,Math.PI*2),nt&&(n.fillStyle=nt,n.fill()),it&&I(it,Mt)};n.setTransform(h,0,0,h,0,0),n.fillStyle=Li,n.fillRect(0,0,r,o),n.lineCap="butt",n.lineJoin="round";let _={x:y(-130),y:E(-90),w:260*l,h:180*l};n.fillStyle="#14212d",n.fillRect(_.x,_.y,_.w,_.h);let w=s.overlay;if((Q=w==null?void 0:w.img)!=null&&Q.naturalWidth){n.save(),n.beginPath(),n.rect(_.x,_.y,_.w,_.h),n.clip();let{img:$,widthMeters:G,centerX:nt,centerZ:it}=w,Mt=G*l,St=Mt*$.naturalHeight/$.naturalWidth;n.globalAlpha=s.ruler?.88:.55,n.drawImage($,y(nt)-Mt/2,E(it)-St/2,Mt,St),n.restore()}if(n.save(),w&&(n.globalAlpha=.44),l>=7){n.beginPath();for(let $=-130;$<=130;++$)$%5&&(n.moveTo(y($),_.y),n.lineTo(y($),_.y+_.h));for(let $=-90;$<=90;++$)$%5&&(n.moveTo(_.x,E($)),n.lineTo(_.x+_.w,E($)));I(s.snap?"#2b4050":"#1e303f",.8)}for(let $ of[!1,!0]){n.beginPath();for(let G=-130;G<=130;G+=5)G%20===0===$&&(n.moveTo(y(G),_.y),n.lineTo(y(G),_.y+_.h));for(let G=-90;G<=90;G+=5)G%20===0===$&&(n.moveTo(_.x,E(G)),n.lineTo(_.x+_.w,E(G)));I($?"#293e4e":"#1e303f",$?1:.8)}n.restore(),n.strokeStyle="#395161",n.strokeRect(_.x,_.y,_.w,_.h);for(let $ of[-1,1])for(let G of[-1,1])n.beginPath(),n.moveTo(y($*130)-$*9,E(G*90)),n.lineTo(y($*130),E(G*90)),n.lineTo(y($*130),E(G*90)-G*9),I("#6c8595",1.6);if(n.save(),u==="draw"&&(n.globalAlpha=f!=null&&f.length?.23:.53),s.ruler&&(n.globalAlpha=w?.21:.8),b.length){T(b),I("#0a121bc9",S+Math.max(4,l*2.3)),I("#8396a7",S+Math.max(2,l*.7)),I("#495966",S),I("#d9e2e8",Math.max(S*.9,S-2)),I("#475867",Math.max(2,S-Math.max(2.4,l*1.1))),I("#e0ecf256",1,[l*2,l*2]);let $=-21;for(let _t of b){if(_t.s-$<43||i.length-_t.s<9||d.some(Ut=>kr(_t,Ut)<Di(Math.max(4.2,10/l))))continue;n.save(),n.translate(y(_t.x),E(_t.z)),n.rotate(Math.atan2(_t.tz,_t.tx));let ft=Ye(S*.33,3.3,7);n.beginPath(),n.moveTo(-ft,-ft*.8),n.lineTo(ft,0),n.lineTo(-ft,ft*.8),n.lineTo(-ft*.43,0),n.closePath(),n.fillStyle="#e9f0f4",n.fill(),n.restore(),$=_t.s}let G=b[0],nt=-G.tz,it=G.tx;n.save(),n.translate(y(G.x),E(G.z)),n.rotate(Math.atan2(G.tz,G.tx));let Mt=Math.max(12,S+2),St=Mt/6;for(let _t=0;_t<6;_t++)for(let ft=0;ft<2;ft++)n.fillStyle=(_t+ft)%2?"#fafafa":"#0c1520",n.fillRect((ft-1)*St,(_t-3)*St,St+.2,St+.2);n.restore();let It=S*.5+20,Ft=_t=>[y(G.x)+nt*It*_t,E(G.z)+it*It*_t],at=([_t,ft])=>_t<23||_t>r-23||ft<13||ft>o-13?-1:Math.min(...b.map(Ut=>Math.hypot(y(Ut.x)-_t,E(Ut.z)-ft))),st=Ft(1),dt=Ft(-1);if(y(G.x)>=0&&y(G.x)<=r&&E(G.z)>=0&&E(G.z)<=o){let[_t,ft]=at(st)>=at(dt)?st:dt;_t=Ye(_t,22,r-22),ft=Ye(ft,12,o-12),n.beginPath(),n.moveTo(y(G.x),E(G.z)),n.lineTo(_t,ft),I(Pi,1.5),n.fillStyle=Pi,n.fillRect(_t-18,ft-9,36,18),n.textAlign="center",n.textBaseline="middle",n.fillStyle=Li,n.font='bold 11px "Microsoft YaHei",sans-serif',n.fillText("起点",_t,ft)}}else T(d),I(yd,2,[6,5]);if(u==="edit"){for(let $=d.length-1;$>=0;$--){let G=d[$],nt=p===$||m===$,it=Ye(l*1.9,3.2,5.7);nt&&A(G,it+5,"#d9ff4333",Pi,1.5),A(G,it+(nt?1:0),$===0||nt?Pi:"#172432",Li,3),A(G,it,null,Pi,1.6)}if(x&&(A(x,7,Pi,Li,1.5),n.fillStyle=Li,n.fillRect(y(x.x)-4,E(x.z)-.85,8,1.7),n.fillRect(y(x.x)-.85,E(x.z)-4,1.7,8)),i.problem&&A(i.problem,Math.max(S*.8,15),"#ff55452a",yd,2.5),s.dragging&&d[p]){let $=d[p],G="X "+$.x.toFixed(1)+"   Z "+$.z.toFixed(1)+" m";n.font="12px Consolas,monospace",n.textBaseline="middle",n.textAlign="center";let nt=n.measureText(G).width+20,it=Ye(y($.x),nt*.5+5,r-nt*.5-5),Mt=E($.z)+(E($.z)<54?34:-34);n.fillStyle="#09121df5",n.fillRect(it-nt*.5,Mt-12,nt,24),n.fillStyle="#e7f7ff",n.fillText(G,it,Mt)}}if(n.restore(),u==="draw"&&(f!=null&&f.length)&&(n.lineCap="round",T(f,!1),I("#0e1721",S+3),I("#55686f",S),I(Pi,2),T([f[0],f[f.length-1]],!1),I(Pi,1.5,[4,5]),A(f[0],6,Pi,Li,2),A(f[f.length-1],4,"#fff",Li,1.5)),(Y=s.ruler)!=null&&Y.a){let{a:$,b:G,hover:nt}=s.ruler,it=G||nt,Mt="#66ebff";if(n.save(),it){T([$,it],!1),I("#06121c",4),I(Mt,2,G?[]:[6,4]);let St=pn($,it).toFixed(2)+" m";n.textAlign="center",n.textBaseline="middle",n.font="bold 13px Consolas,monospace";let It=n.measureText(St).width+16,Ft=y(($.x+it.x)/2),at=E(($.z+it.z)/2)-20;n.fillStyle=Mt,n.fillRect(Ft-It/2,at-11,It,22),n.fillStyle=Li,n.fillText(St,Ft,at),A(it,5,Li,Mt,2)}A($,5,Li,Mt,2),n.restore()}let U=[1,2,5,10,20,50,100].find($=>$*l>=(r<600?23:39))||100,C=l*U,B=15,W=o-(o<380?12:25);if(n.save(),n.lineCap="butt",n.fillStyle="#101a24db",n.fillRect(B-6,W-12,C+51,20),n.beginPath(),n.moveTo(B,W-5),n.lineTo(B,W),n.lineTo(B+C,W),n.lineTo(B+C,W-5),I("#bdd0db",1.5),n.textAlign="left",n.textBaseline="middle",n.font="11px Consolas,monospace",n.fillStyle="#bdd0db",n.fillText(U+" m",B+C+8,W-2),n.restore(),g){n.textAlign="center",n.textBaseline="middle",n.font='bold 13px "Microsoft YaHei",sans-serif';let $=n.measureText(g).width+28;n.fillStyle="#101a24f5",n.fillRect((r-$)*.5,18,$,32),n.fillStyle=Pi,n.fillText(g,r*.5,34)}}function C0(n){let t=document.createElement("div");return t.className="editor-toolbar",t.innerHTML=`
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
    </div>`,n.after(t),t}function Sd(n,t,e=()=>{},i){let s=n.getContext("2d"),r=[],o=[],a=Ts(t),c=[],l=za(a,c),h,u,f,p=-1/0,m={mode:"edit",stroke:null,active:-1,hover:-1,preview:null,tip:"",overlay:null,snap:!1,tool:"",ruler:null},x=C0(n),g=n.closest(".workleft"),d=document.createElement("div");d.className="guide",g==null||g.append(d);let b=R=>x.querySelector('[data-tool="'+R+'"]'),S=x.querySelector(".editor-readout"),y=x.querySelector("#ed-readout"),E=x.querySelector("form"),T=x.querySelector("#ed-distance"),I=12,A=1,_=0,w=0,U=!1,C={tab:n.getAttribute("tabindex"),cursor:n.style.cursor,touch:n.style.touchAction};n.style.touchAction="none",n.tabIndex=0;let B=()=>{h&&R0(s,h,a,l,m)};function W(){h&&(_=Ye(_,-130,130),w=Ye(w,-90,90),h.scale=h.fit*A,h.ox=h.w/2-_*h.scale,h.oz=h.h/2-w*h.scale,x.querySelector("#ed-zoom").textContent=Math.round(A*100)+"%",b("out").disabled=A<=1,b("in").disabled=A>=I,B())}function Q(R,F={x:_,z:w}){if(!h||u)return;let H=Ye(A*R,1,I);_=Es(F.x,_,A/H),w=Es(F.z,w,A/H),A=H,Ft(),W()}function Y(){st(),A=1,_=w=0,Ft(),W()}function $(){let R=n.clientWidth,F=n.clientHeight;if(!R||!F)return;let H=Math.min(2.5,window.devicePixelRatio||1),X=Math.min((R-14)/260,(F-14)/180);X<=0||(h={w:R,h:F,fit:X,dpr:H},n.width=Math.round(R*H),n.height=Math.round(F*H),W())}let G=new ResizeObserver($);G.observe(n),$();function nt(R){clearTimeout(f),m.tip=R,B(),f=setTimeout(()=>{m.tip="",B()},1900)}function it(){c=[],l=za(a,c),B()}let Mt=()=>({mode:m.mode,canUndo:!!r.length,canRedo:!!o.length,snap:m.snap,tool:m.tool,zoom:A}),St=()=>e(Ts(a),Mt());function It(R,F=!1){F||r.push(R),r.length>75&&r.shift(),o.length=0}function Ft(){m.hover=-1,m.preview=null,m.dragging=!1,n.style.cursor=m.tool==="pan"||U?"grab":m.ruler||m.mode==="draw"?"crosshair":"default",m.ruler&&(m.ruler.hover=null)}function at(){u.original&&(a=u.original,m.active=-1),u.ruler&&(m.ruler=u.ruler),m.stroke=null,Ft(),dt(),it()}function st(){if(!u)return;let{id:R,second:F}=u;at(),u=null,n.hasPointerCapture(R)&&n.releasePointerCapture(R),F!=null&&n.hasPointerCapture(F)&&n.releasePointerCapture(F)}function dt(){let R=m.ruler;if(S.hidden=!R,!R)return;let{a:F,b:H}=R;E.hidden=!(H&&i&&m.overlay),H||(T.value=""),y.textContent=H?pn(F,H).toFixed(2)+" m · 点击可重测":F?"点选终点":"点选两处或拖动测距"}function _t(R){m.tool=R,m.ruler=R==="measure"?{}:null;for(let F of["pan","measure"])b(F).setAttribute("aria-pressed",F===R);b("snap").setAttribute("aria-pressed",m.snap),g==null||g.classList.toggle("ed-aux",!!R),d.hidden=!R,d.textContent=R==="pan"?document.body.hasAttribute("data-handset")?"双指缩放 · 点百分比回到全图 · 再点平移退出":"拖动画布平移 · 滚轮或双指缩放 · 点击百分比回到全图 · 再点平移或按 Esc 退出":document.body.hasAttribute("data-handset")?"点两处测距 · 载入底图可校准 · 再点测距退出":"点选两处或拖动测距 · 导入底图后可按已知距离校准 · 再点测距或按 Esc 退出",m.tip="",dt(),Ft(),B()}function ft(R){R.preventDefault();let F=m.overlay,H=m.ruler;if(!F||!(H!=null&&H.b)||!i)return;let{a:X,b:D}=H,Z=pt=>Math.abs(pt.x-F.centerX)<=F.widthMeters/2&&Math.abs(pt.z-F.centerZ)<=F.widthMeters*F.img.naturalHeight/F.img.naturalWidth/2;if(!Z(X)||!Z(D)){y.textContent="请在底图范围内重测";return}let v=pt=>Math.round(pt*10)/10,M=v(F.widthMeters*T.valueAsNumber/pn(X,D));if(!Number.isFinite(M)||M<15||M>520){y.textContent="校准后图宽须为 15–520 m";return}let L=M/F.widthMeters,V=Ye(v(Es(X.x,F.centerX,L)),-130,130),et=Ye(v(Es(X.z,F.centerZ,L)),-90,90),K=pt=>({x:V+(pt.x-F.centerX)*L,z:et+(pt.z-F.centerZ)*L});i({meters:M,x:V,z:et}),m.ruler={a:K(X),b:K(D)},E.hidden=!0,y.textContent="已校准 · 图宽 "+M+" m",n.focus({preventScroll:!0}),B()}E.addEventListener("submit",ft),x.addEventListener("click",R=>{var H;let F=(H=R.target.closest("[data-tool]"))==null?void 0:H.dataset.tool;!F||u||(n.focus({preventScroll:!0}),F==="fit"?Y():F==="in"||F==="out"?Q(F==="in"?1.4:1/1.4):F==="snap"?(m.snap=!m.snap,b(F).setAttribute("aria-pressed",m.snap),Ft(),B()):_t(m.tool===F||F==="exit"?"":F))}),_t("");function Ut(R){st(),m.mode=R==="draw"?"draw":"edit",m.active=-1,_t("")}function lt(R){if(st(),JSON.stringify(a)===JSON.stringify(R))return;let F=a.width!==R.width&&JSON.stringify({...a,width:R.width})===JSON.stringify(R),H=performance.now();It(a,F&&r.length&&H-p<600),p=F?H:-1/0,a=Ts(R),m.active=-1,Ft(),it()}function mt(R,F){return st(),R.length?(F.push(a),a=R.pop(),p=-1/0,m.mode="edit",m.active=-1,Ft(),it(),St(),!0):!1}let z=()=>mt(r,o),vt=()=>mt(o,r);function wt(R){let F=n.getBoundingClientRect();return{x:(R.clientX-F.left)*h.w/F.width,z:(R.clientY-F.top)*h.h/F.height}}let Dt=R=>({x:(R.x-h.ox)/h.scale,z:(R.z-h.oz)/h.scale}),Pt=R=>Dt(wt(R));function se(R,F){let H=F.shiftKey?5:m.snap?1:0;return H?{x:Math.round(R.x/H)*H,z:Math.round(R.z/H)*H}:R}let Lt=(R,F)=>{let H=F.shiftKey?.2:m.snap?1:10;return{x:Ye(Math.round(R.x*H)/H,-125,125),z:Ye(Math.round(R.z*H)/H,-85,85)}};function Yt(R,F){let H=-1,X=Di(Math.max(.75,(F.pointerType==="touch"?16:10)/h.scale));return a.nodes.forEach((D,Z)=>{let v=kr(R,D);v<X&&(X=v,H=Z)}),H}function ee(R){let F=null,H=Di(Math.max(8/h.scale,l.width*.5+.8));for(let[X,D]of l.points.entries()){let Z=(X+1)%l.points.length,v=l.points[Z],M=v.x-D.x,L=v.z-D.z,V=Ye(((R.x-D.x)*M+(R.z-D.z)*L)/(M*M+L*L||1),0,1),et=D.x+V*M,K=D.z+V*L,pt=Di(R.x-et)+Di(R.z-K);if(pt<H){H=pt;let ot=a.nodes[c[Z]],gt=c[X]!==c[Z]&&(et-ot.x)*M+(K-ot.z)*L>0?c[Z]:c[X];F={x:et,z:K,index:gt+1}}}return F}function ae(R){if(!(R<0||R>=a.nodes.length)){if(a.nodes.length<=4)return nt("至少保留四个控制点");It(Ts(a)),p=-1/0,a.nodes.splice(R,1),m.active=-1,Ft(),it(),St()}}let k=(R,F)=>({x:(R.x+F.x)/2,z:(R.z+F.z)/2});function P(R){let{touch:F,id:H}=u;at();let X=wt(R);u={id:H,second:R.pointerId,touch:F,other:X,zoom:A,span:Math.max(1,pn(F,X)),anchor:Dt(k(F,X))},n.setPointerCapture(R.pointerId)}let J=null;function rt(R){if(!h)return;if(u){u.touch&&u.second==null&&R.pointerType==="touch"&&R.pointerId!==u.id&&P(R);return}if(R.isPrimary===!1||![0,1,2].includes(R.button))return;n.focus({preventScroll:!0}),m.tip="";let F=Pt(R);if(R.button===2&&(U||m.tool)){_t("");return}if(R.button===1||m.tool==="pan"||U)R.preventDefault(),Ft(),u={id:R.pointerId,pan:!0,p:F},n.style.cursor="grabbing";else if(m.ruler){let H=se(F,R),{a:X,b:D}=m.ruler;u={id:R.pointerId,ruler:m.ruler,p:F},m.ruler=X&&!D?{a:X,hover:H}:{a:H},dt(),B()}else if(m.mode==="edit"){let H=Yt(F,R);if(R.button===2){ae(H);return}let X=H<0?ee(F):null;if(H<0&&!X){m.active=-1,(A>1||R.pointerType==="touch")&&(u={id:R.pointerId,pan:!0,p:F},R.pointerType==="touch"&&(u.touch=wt(R)),n.setPointerCapture(R.pointerId),n.style.cursor="grabbing"),B();return}if(X&&a.nodes.length>=Md)return nt("控制点已达上限");let D=X?X.index:H;if(u={id:R.pointerId,index:D,p:F,original:Ts(a),moved:!1},R.pointerType==="touch"&&!X){u.tapped=performance.now();let Z=u;setTimeout(()=>{u===Z&&!Z.moved&&nt("松手删除控制点，拖动可取消删除")},550)}X&&a.nodes.splice(D,0,Lt(X,R)),m.active=D,m.hover=-1,m.preview=null,n.style.cursor="grabbing",X?it():B()}else{if(R.button!==0||Math.abs(F.x)>130||Math.abs(F.z)>90)return;u={id:R.pointerId,original:Ts(a)},m.stroke=[Lt(F,R)],B()}R.pointerType==="touch"&&(u.touch=wt(R)),n.setPointerCapture(R.pointerId)}function bt(R){var H;if(!h)return;if((u==null?void 0:u.second)!=null){if(R.pointerId===u.id)u.touch=wt(R);else if(R.pointerId===u.second)u.other=wt(R);else return;let X=k(u.touch,u.other);A=Ye(u.zoom*pn(u.touch,u.other)/u.span,1,I),_=u.anchor.x-(X.x-h.w/2)/(A*h.fit),w=u.anchor.z-(X.z-h.h/2)/(A*h.fit),W();return}if(R.isPrimary===!1||u&&R.pointerId!==u.id)return;let F=Pt(R);if(!u){if(m.tool==="pan"||U)return;if(m.ruler){m.ruler.a&&!m.ruler.b&&(m.ruler.hover=se(F,R),B());return}if(m.mode!=="edit")return;let X=Yt(F,R),D=X<0?ee(F):null;if(X===m.hover&&!D&&!m.preview)return;m.hover=X,m.preview=D&&Lt(D,R),n.style.cursor=X!==-1||!D&&A>1?"grab":D?"copy":"default",B();return}if(u.touch&&(u.touch=wt(R)),u.pan){_+=u.p.x-F.x,w+=u.p.z-F.z,W();return}if(u.ruler){(m.ruler.hover||pn(F,u.p)*h.scale>=4)&&(m.ruler.hover=se(F,R),B());return}if(m.stroke){let X=(H=R.getCoalescedEvents)==null?void 0:H.call(R);for(let D of X!=null&&X.length?X:[R]){let Z=Lt(Pt(D),D);kr(Z,m.stroke[m.stroke.length-1])>.64&&m.stroke.length<5e3&&m.stroke.push(Z)}B();return}!u.moved&&pn(F,u.p)*h.scale<(u.tapped?7:2)||(u.tapped&&(m.tip=""),u.moved=!0,m.dragging=!0,a.nodes[u.index]=Lt(F,R),it())}function ut(R){if((u==null?void 0:u.second)!=null&&[u.id,u.second].includes(R.pointerId))return st();if(!u||u.id!==R.pointerId)return;bt(R);let{original:F,pan:H,ruler:X,tapped:D,moved:Z,index:v}=u;if(u=null,n.releasePointerCapture(R.pointerId),D&&!Z){let M=performance.now();if(M-D>=550){J=null,m.tip="",ae(v);return}if(J&&M-J.time<360&&J.index===v&&J.node===a.nodes[v]){J=null,Ht(R);return}J={time:M,index:v,node:a.nodes[v]}}else J=null;if(H||X){if(X){let{a:M,hover:L}=m.ruler;L&&pn(M,L)>.01&&(m.ruler.b=L),dt()}Ft(),B();return}if(m.stroke){let M=A0(m.stroke,Number(a.width));if(m.stroke=null,!M)return nt("路线太短，请按住并画出更大的环线");a.nodes=m.snap?M.map(L=>Lt(L,R)):M,m.mode="edit",m.active=-1}Ft(),it(),JSON.stringify(F)!==JSON.stringify(a)&&(It(F),p=-1/0,St())}function Ht(R){if(u||!h||m.tool||U||m.mode!=="edit")return;let F=Yt(Pt(R),R);F<=0||(It(Ts(a)),p=-1/0,a.nodes=a.nodes.slice(F).concat(a.nodes.slice(0,F)),m.active=0,Ft(),it(),St())}function Et(R){var F;if(!(!n.isConnected||((F=document.getElementById("cover"))==null?void 0:F.hidden)===!1||R.defaultPrevented)){if(R.key==="Escape"&&u)st();else if(R.key==="Escape"&&m.tool&&(R.target===n||x.contains(R.target)||R.target===document.body))_t(""),n.focus({preventScroll:!0});else if(R.code==="Space"&&!u&&(R.target===n||R.target===document.body))U=!0,Ft(),B();else{if(R.target!==n)return;if(!u&&!m.tool&&(R.key==="Delete"||R.key==="Backspace"))ae(m.active);else if(!R.ctrlKey&&!R.metaKey&&["+","=","-","0"].includes(R.key))R.key==="0"?Y():Q(R.key==="-"?1/1.4:1.4);else if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="z")R.shiftKey?vt():z();else if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="y")vt();else return}R.preventDefault(),R.stopPropagation()}}function Ot(R){!U||R&&R.code!=="Space"||(U=!1,u||(Ft(),B()))}function Bt(){Ot(),st()}function Tt(R){u&&[u.id,u.second].includes(R.pointerId)&&st()}let O={pointerdown:rt,pointermove:bt,pointerup:ut,pointercancel:Tt,lostpointercapture:Tt,dblclick:Ht,wheel(R){if(!h||R.ctrlKey||R.metaKey)return;R.preventDefault();let F=R.deltaY*(R.deltaMode===1?16:R.deltaMode===2?h.h:1);Q(Math.exp(-Ye(F,-300,300)*.0025),Pt(R))},contextmenu:R=>R.preventDefault(),pointerleave:()=>{u||(Ft(),B())}};for(let[R,F]of Object.entries(O))n.addEventListener(R,F);return document.addEventListener("keydown",Et),document.addEventListener("keyup",Ot),window.addEventListener("blur",Bt),{getData:()=>Ts(a),getState:Mt,setMode:Ut,setData:lt,undo:z,redo:vt,fit:Y,setOverlay(R,F,H=0,X=0){m.overlay=R?{img:R,widthMeters:Ye(+F||240,1,3e3),centerX:+H||0,centerZ:+X||0}:null,m.ruler&&(m.ruler={},dt()),B()},destroy(){clearTimeout(f),G.disconnect();for(let[R,F]of Object.entries(O))n.removeEventListener(R,F);document.removeEventListener("keydown",Et),document.removeEventListener("keyup",Ot),window.removeEventListener("blur",Bt),st(),g==null||g.classList.remove("ed-aux"),d.remove(),x.remove(),n.style.cursor=C.cursor,n.style.touchAction=C.touch,C.tab===null?n.removeAttribute("tabindex"):n.setAttribute("tabindex",C.tab)}}}var{abs:As,min:No,max:Ni,sin:Gr,cos:Wr,atan2:Va,sqrt:wd,hypot:I0,PI:P0,exp:Vr}=Math,he=(n,t,e)=>Ni(t,No(e,n)),Hr=(n,t,e)=>n+(t-n)*e,L0=(n,t)=>(n%t+t)%t,ka=n=>Va(Gr(n),Wr(n)),Fo={sport:{name:"RS-2 竞技型",code:"RS–2",grip:11.8,power:6.9,drag:.0065},classic:{name:"GT-4 休闲型",code:"GT–4",grip:9.8,power:5,drag:.009},electric:{name:"E-48 电动型",code:"E–48",grip:10.5,power:7.5,drag:.008}},Ha=class{constructor(t,e,i=()=>{},s=null){this.track=t,this.cfg=e,this.emit=i,this.n=t.points.length,this.lap=1,this.last=0,this.laps=[],this.cuts=[],this.progress=0,this.seconds=0,this.invalid=!1,this.started=!1,this.gate=1,this.impact=0,this.idle=0,this.keys=0,this.drill=s,this.finished=!1,this.bumps=0,this.place((s==null?void 0:s.index)??0)}place(t){let e=this.track.points[t];Object.assign(this,{x:e.x,z:e.z,yaw:Va(e.tx,-e.tz),i:t,s:e.s,off:0,speed:0,steer:0,cmd:0,rpm:1450,gas:0,brake:0,lat:0,slip:0,yawRate:0,side:0,grass:!1,wrong:!1,reverseTimer:0,assistBrake:!1})}respawn(){this.place(this.i),this.invalid=!0,this.emit("reset")}nearest(){let t=this.track.points,e=this.n,i=1e10,s=this.i,r=0,o=0;for(let a=-6;a<=6;a++){let c=L0(this.i+a,e),l=t[c],h=t[(c+1)%e],u=h.x-l.x,f=h.z-l.z,p=this.x-l.x,m=this.z-l.z,x=u*u+f*f||1,g=he((u*p+f*m)/x,0,1),d=p-g*u,b=m-g*f,S=d*d+b*b;S<i&&(i=S,s=c,r=g,o=(-f*p+u*m)/wd(x))}return this.i=s,this.off=o,this.s=(s+r)*this.track.step,t[s]}tick(t,e){if(this.finished)return;let i=this.track,s=this.cfg,r=Fo[s.style],o=i.points,a=i.step,c=this.s;this.impact=Ni(0,this.impact-t);let l=e.gas,h=e.brake,u=this.speed,f=As(u),p=s.limit/3.6,m=s.assist,x=!!e.reverse;h>.6&&u<.1&&x&&l<.1?this.reverseTimer+=t:this.reverseTimer=0;let g=this.reverseTimer>.43&&u<.1;this.assistBrake=!1;let d=l>0||h>0;if(!this.started&&d&&(this.started=!0),!this.started)return;this.seconds+=t;let b=p;if(m&&!g&&u>0){for(let $=0;$*a<48;$+=2){let G=o[(this.i+$)%this.n],nt=Ni(1e-4,As(G.k));b=No(b,wd(6.3/nt+2*5.8*Ni(0,$*a-3.3)))}u>b+.08&&(l=0,h=Ni(h,he((u-b)*1.65,0,1)),this.assistBrake=!0)}this.cmd=Hr(this.cmd,e.steer,1-Vr(-t*(e.steer?7.3:10.8)));let S=r.grip*(this.grass?.58:1),y=No(.48,S*1.4/(u*u+9)),E=this.cmd;if(m&&u>=0&&!g){let $=he(3+u*.49,3,12),G=o[(this.i+Math.round($/a))%this.n],nt=G.x-this.x,it=G.z-this.z,Mt=ka(Va(nt,-it)-this.yaw),St=he(2*1.06*Gr(he(Mt,-1.45,1.45))/Ni(1,I0(nt,it))/y,-1,1);E=he(St*(1-As(this.cmd)*.8)+this.cmd*.83,-1,1)}this.steer=Hr(this.steer,E,1-Vr(-t*14));let T=Math.tan(y*this.steer)/1.06,I=T*u*u,A=S*(1-.2*h),_=he(T*u,-A/Ni(f,.05),A/Ni(f,.05));this.yawRate=Hr(this.yawRate,_,1-Vr(-t*17)),this.lat=Hr(this.lat,u*this.yawRate,1-Vr(-t*8)),this.slip=he((As(I)-A*.87)/A*1.6+h*f*.019,0,1),this.side=Hr(this.side,-this.yawRate*f*.036*(1+this.slip*3),1-Vr(-t*7));let w=r.power*s.accel/100,U=10.4*s.braking/100,C=.49+r.drag*f*f+this.slip*1.36+(this.grass?2.45:0);if(g)u=Ni(-4.5,u-h*3.6*t);else if(u<0)u=No(0,u+(C+l*U)*t);else{let $=l*w*(1-.25*he(u/p,0,1));u=he(u+($-C-h*U)*t,0,p)}this.gas=l,this.brake=h,this.speed=u,this.rpm=Hr(this.rpm,No(13400,1450+As(u)*480+l*1300),1-Vr(-t*11)),this.yaw=ka(this.yaw+this.yawRate*t),this.x+=(Gr(this.yaw)*u+Wr(this.yaw)*this.side)*t,this.z+=(-Wr(this.yaw)*u+Gr(this.yaw)*this.side)*t;let B=this.nearest(),W=i.width*.5+.41;this.grass=As(this.off)>i.width*.5;let Q=As(this.off)>W;if(Q&&!this.onBarrier&&!this.contactCooldown&&(this.bumps++,this.contactCooldown=.72),this.onBarrier=Q,this.contactCooldown=Ni(0,(this.contactCooldown||0)-t),Q){let $=Math.sign(this.off),G=this.off-$*W;this.x+=B.tz*G,this.z-=B.tx*G,this.off=$*W;let nt=Va(B.tx,-B.tz),it=ka(this.yaw-nt);$*Gr(it)*u>0&&(!this.impact&&As(u)>2&&(this.emit("bump"),this.impact=.72,this.speed*=.58),this.yaw=ka(nt+(Wr(it)<0?P0:0)-$*Math.sign(u)*.105*(Wr(it)<0?-1:1)),this.side=this.yawRate=0)}this.wrong=Gr(this.yaw)*B.tx-Wr(this.yaw)*B.tz<-.28;let Y=this.s-c;if(Y<-i.length*.5&&(Y+=i.length),Y>i.length*.5&&(Y-=i.length),this.progress+=Y,this.drill){this.progress>=this.drill.length&&(this.finished=!0,this.emit("finish",this.bumps,this.seconds));return}this.progress>=this.gate*i.length/3&&(this.gate<3?(this.cuts.push(this.seconds),this.emit("sector",this.gate,this.seconds-(this.cuts[this.cuts.length-2]||0)),this.gate++):(this.last=this.seconds,this.laps.push({time:this.last,valid:!this.invalid}),this.emit("lap",this.lap,this.last,this.invalid),this.gate=1,this.cuts=[],this.lap++,this.progress-=i.length,this.seconds=0,this.invalid=!1))}};function Yi(n){return n?Math.floor(n/60)+":"+(Math.floor(n%60)+"").padStart(2,"0")+"."+(Math.floor(n*1e3)%1e3+"").padStart(3,"0"):"0:00.000"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zd=0,Zh=1,Jd=2;var Jh=1,kl=2,zi=3,is=0,hn=1,Ce=2,hs=0,sr=1,Kh=2,Qh=3,jh=4,Kd=5,Ns=100,Qd=101,jd=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,ul=204,dl=205,af=206,lf=207,cf=208,hf=209,uf=210,df=211,ff=212,pf=213,mf=214,Vl=0,Hl=1,Gl=2,rr=3,Wl=4,Xl=5,ql=6,$l=7,Yl=0,gf=1,xf=2,us=0,vf=1,_f=2,yf=3,Mf=4,bf=5,Sf=6,Zl=7;var tu=300,pr=301,mr=302,Jl=303,Kl=304,fa=306,Cn=1e3,Bi=1001,fl=1002,In=1003,wf=1004;var pa=1005;var Ue=1006,Ql=1007;var Wn=1008,eu=1008,Xn=1009,nu=1010,iu=1011,po=1012,jl=1013,Hs=1014,Tn=1015,En=1016,tc=1017,ec=1018,mo=1020,su=35902,ru=1021,ou=1022,Ln=1023,oo=1026,go=1027,xo=1028,nc=1029,au=1030,ic=1031;var sc=1033,ma=33776,ga=33777,xa=33778,va=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,vc=37814,_c=37815,yc=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Tc=37821,_a=36492,Ec=36494,Ac=36495,lu=36283,Rc=36284,Cc=36285,Ic=36286;var $o=2300,pl=2301,hl=2302,zh=2400,kh=2401,Vh=2402;var Tf=3200,Ef=3201;var Pc=0,Af=1,qn="",He="srgb",ss="srgb-linear",Yo="linear",Se="srgb";var ir=7680;var Hh=519,Rf=512,Cf=513,If=514,cu=515,Pf=516,Lf=517,Df=518,Uf=519,Gh=35044;var hu="300 es",vi=2e3,Zo=2001;var rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Go=Math.PI/180,ao=180/Math.PI;function vo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function uu(n,t){return(n%t+t)%t}function D0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function U0(n,t,e){return n!==t?(e-n)/(t-n):0}function Wo(n,t,e){return(1-e)*n+e*t}function N0(n,t,e,i){return Wo(n,t,1-Math.exp(-e*i))}function F0(n,t=1){return t-Math.abs(uu(n,t*2)-t)}function B0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function O0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function z0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function k0(n,t){return n+Math.random()*(t-n)}function V0(n){return n*(.5-Math.random())}function H0(n){n!==void 0&&(Td=n);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G0(n){return n*Go}function W0(n){return n*ao}function X0(n){return(n&n-1)===0&&n!==0}function q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function so(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ki={DEG2RAD:Go,RAD2DEG:ao,generateUUID:vo,clamp:le,euclideanModulo:uu,mapLinear:D0,inverseLerp:U0,lerp:Wo,damp:N0,pingpong:F0,smoothstep:B0,smootherstep:O0,randInt:z0,randFloat:k0,randFloatSpread:V0,seededRandom:H0,degToRad:G0,radToDeg:W0,isPowerOfTwo:X0,ceilPowerOfTwo:q0,floorPowerOfTwo:$0,setQuaternionFromProperEuler:Y0,normalize:bn,denormalize:so},Gt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==m){let g=1-a,d=c*f+l*p+h*m+u*x,b=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let E=Math.sqrt(S),T=Math.atan2(E,d*b);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}let y=a*b;if(c=c*g+f*y,l=l*g+p*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*p-l*f,t[e+1]=c*m+h*f+l*u-a*p,t[e+2]=l*m+h*p+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"YZX":this._x=f*h*u+l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u-f*p*m;break;case"XZY":this._x=f*h*u-l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new q,Ed=new _i,oe=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],x=s[0],g=s[3],d=s[6],b=s[1],S=s[4],y=s[7],E=s[2],T=s[5],I=s[8];return r[0]=o*x+a*b+c*E,r[3]=o*g+a*S+c*T,r[6]=o*d+a*y+c*I,r[1]=l*x+h*b+u*E,r[4]=l*g+h*S+u*T,r[7]=l*d+h*y+u*I,r[2]=f*x+p*b+m*E,r[5]=f*g+p*S+m*T,r[8]=f*d+p*y+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,m=e*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mh.makeScale(t,e)),this}rotate(t){return this.premultiply(mh.makeRotation(-t)),this}translate(t,e){return this.premultiply(mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mh=new oe;function du(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=Jo("canvas");return n.style.display="block",n}var Ad={};function or(n){n in Ad||(Ad[n]=!0,console.warn(n))}function Ff(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Rd=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let n={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Yo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ss]:{primaries:t,whitePoint:i,transfer:Yo,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var xe=Z0();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xr===void 0&&(Xr=Jo("canvas")),Xr.width=t.width,Xr.height=t.height;let s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=vo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gh(s[o].image)):r.push(gh(s[o]))}else r=gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,xh=new q,Ze=class n extends rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=Ue,o=Wn,a=Ln,c=Xn,l=n.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=vo(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=tu;Ze.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],m=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(p+1)/2,E=(d+1)/2,T=(h+f)/4,I=(u+x)/4,A=(m+g)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=I/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=A/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ze(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ko=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),Wa.subVectors(this.max,Bo),qr.subVectors(t.a,Bo),$r.subVectors(t.b,Bo),Yr.subVectors(t.c,Bo),Rs.subVectors($r,qr),Cs.subVectors(Yr,$r),js.subVectors(qr,Yr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-js.z,js.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,js.z,0,-js.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-js.y,js.x,0];return!vh(e,qr,$r,Yr,Wa)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,qr,$r,Yr,Wa))?!1:(Xa.crossVectors(Rs,Cs),e=[Xa.x,Xa.y,Xa.z],vh(e,qr,$r,Yr,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new q,new q,new q,new q,new q,new q,new q,new q],mi=new q,Ga=new ni,qr=new q,$r=new q,Yr=new q,Rs=new q,Cs=new q,js=new q,Bo=new q,Wa=new q,Xa=new q,tr=new q;function vh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=t.dot(tr),l=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Q0=new ni,Oo=new q,_h=new q,Fs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Q0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(_h)),this.expandByPoint(Oo.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ji=new q,yh=new q,qa=new q,Is=new q,Mh=new q,$a=new q,bh=new q,vl=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yh.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Is.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qa),a=Is.dot(this.direction),c=-Is.dot(qa),l=Is.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(qa,f),p}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){Mh.subVectors(e,t),$a.subVectors(i,t),bh.crossVectors(Mh,$a);let o=this.direction.dot(bh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Is.subVectors(this.origin,t);let c=a*this.direction.dot($a.crossVectors(Is,$a));if(c<0)return null;let l=a*this.direction.dot(Mh.cross(Is));if(l<0||c+l>o)return null;let h=-a*Is.dot(bh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,p,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,p,m,x,g)}set(t,e,i,s,r,o,a,c,l,h,u,f,p,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),o=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,p=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,tm)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Ps.crossVectors(i,Vn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Ps.crossVectors(i,Vn)),Ps.normalize(),Ya.crossVectors(Vn,Ps),s[0]=Ps.x,s[4]=Ya.x,s[8]=Vn.x,s[1]=Ps.y,s[5]=Ya.y,s[9]=Vn.y,s[2]=Ps.z,s[6]=Ya.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],x=i[6],g=i[10],d=i[14],b=i[3],S=i[7],y=i[11],E=i[15],T=s[0],I=s[4],A=s[8],_=s[12],w=s[1],U=s[5],C=s[9],B=s[13],W=s[2],Q=s[6],Y=s[10],$=s[14],G=s[3],nt=s[7],it=s[11],Mt=s[15];return r[0]=o*T+a*w+c*W+l*G,r[4]=o*I+a*U+c*Q+l*nt,r[8]=o*A+a*C+c*Y+l*it,r[12]=o*_+a*B+c*$+l*Mt,r[1]=h*T+u*w+f*W+p*G,r[5]=h*I+u*U+f*Q+p*nt,r[9]=h*A+u*C+f*Y+p*it,r[13]=h*_+u*B+f*$+p*Mt,r[2]=m*T+x*w+g*W+d*G,r[6]=m*I+x*U+g*Q+d*nt,r[10]=m*A+x*C+g*Y+d*it,r[14]=m*_+x*B+g*$+d*Mt,r[3]=b*T+S*w+y*W+E*G,r[7]=b*I+S*U+y*Q+E*nt,r[11]=b*A+S*C+y*Y+E*it,r[15]=b*_+S*B+y*$+E*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*p-i*c*p)+x*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+g*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],b=u*g*l-x*f*l+x*c*p-a*g*p-u*c*d+a*f*d,S=m*f*l-h*g*l-m*c*p+o*g*p+h*c*d-o*f*d,y=h*x*l-m*u*l+m*a*p-o*x*p-h*a*d+o*u*d,E=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,T=e*b+i*S+s*y+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=b*I,t[1]=(x*f*r-u*g*r-x*s*p+i*g*p+u*s*d-i*f*d)*I,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*d+i*c*d)*I,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*p-i*c*p)*I,t[4]=S*I,t[5]=(h*g*r-m*f*r+m*s*p-e*g*p-h*s*d+e*f*d)*I,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*d-e*c*d)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*I,t[8]=y*I,t[9]=(m*u*r-h*x*r-m*i*p+e*x*p+h*i*d-e*u*d)*I,t[10]=(o*x*r-m*a*r+m*i*l-e*x*l-o*i*d+e*a*d)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*I,t[12]=E*I,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*g+e*u*g)*I,t[14]=(m*a*s-o*x*s-m*i*c+e*x*c+o*i*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,m=r*u,x=o*h,g=o*u,d=a*u,b=c*l,S=c*h,y=c*u,E=i.x,T=i.y,I=i.z;return s[0]=(1-(x+d))*E,s[1]=(p+y)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(f+d))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+S)*I,s[9]=(g-b)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Zr.set(s[0],s[1],s[2]).length(),o=Zr.set(s[4],s[5],s[6]).length(),a=Zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gi.copy(this);let l=1/r,h=1/o,u=1/a;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=vi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===vi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===vi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Zr=new q,gi=new Re,j0=new q(0,0,0),tm=new q(1,1,1),Ps=new q,Ya=new q,Vn=new q,Id=new Re,Pd=new _i,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Id,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},em=0,Ld=new q,Jr=new _i,Ki=new Re,Za=new q,zo=new q,nm=new q,im=new _i,Dd=new q(1,0,0),Ud=new q(0,1,0),Nd=new q(0,0,1),Fd={type:"added"},sm={type:"removed"},Kr={type:"childadded",child:null},Sh={type:"childremoved",child:null},Xe=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new Pn,i=new _i,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new oe}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Za.copy(t):Za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(zo,Za,this.up):Ki.lookAt(Za,zo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new q(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new q,Qi=new q,wh=new q,ji=new q,Qr=new q,jr=new q,Bd=new q,Th=new q,Eh=new q,Ah=new q,Rh=new Oe,Ch=new Oe,Ih=new Oe,Us=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){xi.subVectors(s,e),Qi.subVectors(i,e),wh.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Qi),c=xi.dot(wh),l=Qi.dot(Qi),h=Qi.dot(wh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Rh.setScalar(0),Ch.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,i),Ih.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Ih,r.z),o}static isFrontFacing(t,e,i,s){return xi.subVectors(i,e),Qi.subVectors(t,e),xi.cross(Qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),xi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,i),jr.subVectors(r,i),Th.subVectors(t,i);let c=Qr.dot(Th),l=jr.dot(Th);if(c<=0&&l<=0)return e.copy(i);Eh.subVectors(t,s);let h=Qr.dot(Eh),u=jr.dot(Eh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Qr,o);Ah.subVectors(t,r);let p=Qr.dot(Ah),m=jr.dot(Ah);if(m>=0&&p<=m)return e.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(jr,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Bd.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Bd,a);let d=1/(g+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(Qr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=uu(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return xe.workingToColorSpace(gn.copy(this),t),Math.round(le(gn.r*255,0,255))*65536+Math.round(le(gn.g*255,0,255))*256+Math.round(le(gn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=He){xe.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Ja);let i=Wo(Ls.h,Ja.h,e),s=Wo(Ls.s,Ja.s,e),r=Wo(Ls.l,Ja.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Zt;Zt.NAMES=Bf;var rm=0,os=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=sr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ul&&(i.blendSrc=this.blendSrc),this.blendDst!==dl&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},es=om();function om(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function am(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=le(n,-65504,65504),es.floatView[0]=n;let t=es.uint32View[0],e=t>>23&511;return es.baseTable[e]+((t&8388607)>>es.shiftTable[e])}function lm(n){let t=n>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[t]+(n&1023)]+es.exponentTable[t],es.floatView[0]}var Bs=class{static toHalfFloat(t){return am(t)}static fromHalfFloat(t){return lm(t)}},qe=new q,Ka=new Gt,cm=0,nn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gh,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=so(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=so(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=so(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=so(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=so(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gh&&(t.usage=this.usage),t}};var jo=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},hm=0,ti=new Re,Lh=new Xe,to=new q,Hn=new ni,ko=new ni,en=new q,Ee=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?ta:jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Hn.min,ko.min),Hn.expandByPoint(en),en.addVectors(Hn.max,ko.max),Hn.expandByPoint(en)):(Hn.expandByPoint(ko.min),Hn.expandByPoint(ko.max))}Hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(to.fromBufferAttribute(t,l),en.add(to)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new q,c[A]=new q;let l=new q,h=new q,u=new q,f=new Gt,p=new Gt,m=new Gt,x=new q,g=new q;function d(A,_,w){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,w),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,_),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),p.sub(f),m.sub(f);let U=1/(p.x*m.y-m.x*p.y);isFinite(U)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(U),a[A].add(x),a[_].add(x),a[w].add(x),c[A].add(g),c[_].add(g),c[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,_=b.length;A<_;++A){let w=b[A],U=w.start,C=w.count;for(let B=U,W=U+C;B<W;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new q,y=new q,E=new q,T=new q;function I(A){E.fromBufferAttribute(s,A),T.copy(E);let _=a[A];S.copy(_),S.sub(E.multiplyScalar(E.dot(_))).normalize(),y.crossVectors(T,_);let U=y.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,U)}for(let A=0,_=b.length;A<_;++A){let w=b[A],U=w.start,C=w.count;for(let B=U,W=U+C;B<W;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[m++]=l[p++]}return new nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new Re,er=new vl,Qa=new Fs,zd=new q,ja=new q,tl=new q,el=new q,Dh=new q,nl=new q,kd=new q,il=new q,pe=class extends Xe{constructor(t=new Ee,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Dh.fromBufferAttribute(u,t),o?nl.addScaledVector(Dh,h):nl.addScaledVector(Dh.sub(e),h))}e.add(nl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Qa.containsPoint(er.origin)===!1&&(er.intersectSphere(Qa,zd)===null||er.origin.distanceToSquared(zd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),er.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=o[g.materialIndex],b=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,E=S;y<E;y+=3){let T=a.getX(y),I=a.getX(y+1),A=a.getX(y+2);s=sl(this,d,t,i,l,h,u,T,I,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let b=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=sl(this,o,t,i,l,h,u,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=o[g.materialIndex],b=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,E=S;y<E;y+=3){let T=y,I=y+1,A=y+2;s=sl(this,d,t,i,l,h,u,T,I,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let b=g,S=g+1,y=g+2;s=sl(this,o,t,i,l,h,u,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function um(n,t,e,i,s,r,o,a){let c;if(t.side===hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===is,a),c===null)return null;il.copy(a),il.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(il);return l<e.near||l>e.far?null:{distance:l,point:il.clone(),object:n}}function sl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ja),n.getVertexPosition(c,tl),n.getVertexPosition(l,el);let h=um(n,t,e,i,ja,tl,el,kd);if(h){let u=new q;Us.getBarycoord(kd,ja,tl,el,u),s&&(h.uv=Us.getInterpolatedAttribute(s,a,c,l,u,new Gt)),r&&(h.uv1=Us.getInterpolatedAttribute(r,a,c,l,u,new Gt)),o&&(h.normal=Us.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};Us.getNormal(ja,tl,el,f.normal),h.face=f,h.barycoord=u}return h}var Sn=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function m(x,g,d,b,S,y,E,T,I,A,_){let w=y/I,U=E/A,C=y/2,B=E/2,W=T/2,Q=I+1,Y=A+1,$=0,G=0,nt=new q;for(let it=0;it<Y;it++){let Mt=it*U-B;for(let St=0;St<Q;St++){let It=St*w-C;nt[x]=It*b,nt[g]=Mt*S,nt[d]=W,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[d]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(St/I),u.push(1-it/A),$+=1}}for(let it=0;it<A;it++)for(let Mt=0;Mt<I;Mt++){let St=f+Mt+Q*it,It=f+Mt+Q*(it+1),Ft=f+(Mt+1)+Q*(it+1),at=f+(Mt+1)+Q*it;c.push(St,It,at),c.push(It,Ft,at),G+=6}a.addGroup(p,G,_),p+=G,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function dm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Of={clone:gr,merge:vn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ea=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ds=new q,Vd=new Gt,Hd=new Gt,xn=class extends ea{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Hd),e.subVectors(Hd,Vd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},eo=-90,no=1,_l=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(eo,no,t,e);s.layers=this.layers,this.add(s);let r=new xn(eo,no,t,e);r.layers=this.layers,this.add(r);let o=new xn(eo,no,t,e);o.layers=this.layers,this.add(o);let a=new xn(eo,no,t,e);a.layers=this.layers,this.add(a);let c=new xn(eo,no,t,e);c.layers=this.layers,this.add(c);let l=new xn(eo,no,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},na=class extends Ze{constructor(t=[],e=pr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:hs});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Ue),new _l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ln=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rl=new q,Gd=new q,sa=class extends Xe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,s=e.length;i<s;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let r=e[i].distance;if(e[i].object.visible&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){rl.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(rl);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){rl.setFromMatrixPosition(t.matrixWorld),Gd.setFromMatrixPosition(this.matrixWorld);let i=rl.distanceTo(Gd)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),i>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let i=this.levels;for(let s=0,r=i.length;s<r;s++){let o=i[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Mi=class extends Ze{constructor(t=null,e=1,i=1,s,r,o,a,c,l=In,h=In,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends nn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},io=new Re,Wd=new Re,ol=[],Xd=new ni,gm=new Re,Vo=new pe,Ho=new Fs,lr=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,io),Xd.copy(t.boundingBox).applyMatrix4(io),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,io),Ho.copy(t.boundingSphere).applyMatrix4(io),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),t.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),Wd.multiplyMatrices(i,io),Vo.matrixWorld=Wd,Vo.raycast(t,ol);for(let o=0,a=ol.length;o<a;o++){let c=ol[o];c.instanceId=r,c.object=this,e.push(c)}ol.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,xo,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uh=new q,xm=new q,vm=new oe,Fi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uh.subVectors(i,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Uh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vm.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new Fs,_m=new Gt(.5,.5),al=new q,uo=class{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],x=r[9],g=r[10],d=r[11],b=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,p-h,d-m,E-b).normalize(),s[1].setComponents(l+o,p+h,d+m,E+b).normalize(),s[2].setComponents(l+a,p+u,d+x,E+S).normalize(),s[3].setComponents(l-a,p-u,d-x,E-S).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,p-f,d-g,E-y).normalize();else if(s[4].setComponents(l-c,p-f,d-g,E-y).normalize(),e===vi)s[5].setComponents(l+c,p+f,d+g,E+y).normalize();else if(e===Zo)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=_m.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var as=class extends Ze{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cr=class extends Ze{constructor(t,e,i=Hs,s,r,o,a=In,c=In,l,h=oo,u=1){if(h!==oo&&h!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Os=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,x=[],g=i/2,d=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function b(){let y=new q,E=new q,T=0,I=(e-t)/i;for(let A=0;A<=r;A++){let _=[],w=A/r,U=w*(e-t)+t;for(let C=0;C<=s;C++){let B=C/s,W=B*c+a,Q=Math.sin(W),Y=Math.cos(W);E.x=U*Q,E.y=-w*i+g,E.z=U*Y,u.push(E.x,E.y,E.z),y.set(Q,I,Y).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-w),_.push(m++)}x.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){let w=x[_][A],U=x[_+1][A],C=x[_+1][A+1],B=x[_][A+1];(t>0||_!==0)&&(h.push(w,U,B),T+=3),(e>0||_!==r-1)&&(h.push(U,C,B),T+=3)}l.addGroup(d,T,0),d+=T}function S(y){let E=m,T=new Gt,I=new q,A=0,_=y===!0?t:e,w=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*w,0),f.push(0,w,0),p.push(.5,.5),m++;let U=m;for(let C=0;C<=s;C++){let W=C/s*c+a,Q=Math.cos(W),Y=Math.sin(W);I.x=_*Y,I.y=g*w,I.z=_*Q,u.push(I.x,I.y,I.z),f.push(0,w,0),T.x=Q*.5+.5,T.y=Y*.5*w+.5,p.push(T.x,T.y),m++}for(let C=0;C<s;C++){let B=E+C,W=U+C;y===!0?h.push(W,W+1,B):h.push(W+1,W,B),A+=3}l.addGroup(d,A,y===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new q,s=[],r=[],o=[],a=new q,c=new Re;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(le(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(le(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ra=class extends ii{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ml=class extends ra{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ll=new q,Nh=new pu,Fh=new pu,Bh=new pu,Oi=class extends ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ll.subVectors(s[0],s[1]).add(s[0]),l=ll);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ll.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ll),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Nh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Fh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Bh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Fh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Bh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Nh.calc(c),Fh.calc(c),Bh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ym(n,t){let e=1-n;return e*e*t}function Mm(n,t){return 2*(1-n)*n*t}function bm(n,t){return n*n*t}function Xo(n,t,e,i){return ym(n,t)+Mm(n,e)+bm(n,i)}function Sm(n,t){let e=1-n;return e*e*e*t}function wm(n,t){let e=1-n;return 3*e*e*n*t}function Tm(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function qo(n,t,e,i,s){return Sm(n,t)+wm(n,e)+Tm(n,i)+Em(n,s)}var bl=class extends ii{constructor(t=new Gt,e=new Gt,i=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sl=class extends ii{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y),qo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends ii{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends ii{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends ii{constructor(t=new Gt,e=new Gt,i=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends ii{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y),Xo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(qd(a,c.x,l.x,h.x,u.x),qd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Am=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:Oi,CubicBezierCurve:bl,CubicBezierCurve3:Sl,EllipseCurve:ra,LineCurve:wl,LineCurve3:Tl,QuadraticBezierCurve:El,QuadraticBezierCurve3:oa,SplineCurve:Al});var aa=class n extends Ee{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new q,f=new Gt,p=new q,m=new q,x=new q,g=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let b=0;b<=e;b++){let S=i+b*h*s,y=Math.sin(S),E=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*E,o.push(u.x,u.y,u.z),f.x=b/e,f.y=T/(t.length-1),a.push(f.x,f.y);let I=c[3*T+0]*y,A=c[3*T+1],_=c[3*T+0]*E;l.push(I,A,_)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){let y=S+b*t.length,E=y,T=y+t.length,I=y+t.length+1,A=y+1;r.push(E,T,A),r.push(I,A,T)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let b=d*f-o;for(let S=0;S<l;S++){let y=S*u-r;m.push(y,-b,0),x.push(0,0,1),g.push(S/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let S=b+l*d,y=b+l*(d+1),E=b+1+l*(d+1),T=b+1+l*d;p.push(S,y,T),p.push(y,E,T)}this.setIndex(p),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ls=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new q,f=new q,p=[],m=[],x=[],g=[];for(let d=0;d<=i;d++){let b=[],S=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let T=E/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-S),b.push(l++)}h.push(b)}for(let d=0;d<i;d++)for(let b=0;b<e;b++){let S=h[d][b+1],y=h[d][b],E=h[d+1][b],T=h[d+1][b+1];(d!==0||o>0)&&p.push(S,y,T),(d!==i-1||c<Math.PI)&&p.push(y,E,T)}this.setIndex(p),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zs=class n extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new q,u=new q,f=new q;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let x=m/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let x=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,b=(s+1)*p+m;o.push(x,g,b),o.push(g,d,b)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var la=class n extends Ee{constructor(t=new oa(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new Gt,h=new q,u=[],f=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),b(),d()}function g(S){h=t.getPointAt(S/e,h);let y=o.normals[S],E=o.binormals[S];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,A=Math.sin(I),_=-Math.cos(I);c.x=_*y.x+A*E.x,c.y=_*y.y+A*E.y,c.z=_*y.z+A*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let E=(s+1)*(S-1)+(y-1),T=(s+1)*S+(y-1),I=(s+1)*S+y,A=(s+1)*(S-1)+y;m.push(E,T,A),m.push(T,I,A)}}function b(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)l.x=S/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Am[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var cn=class extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cs=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hr=class extends os{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:r=t,a=2*e-i;break;case Vh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kh:o=t,c=2*i-e;break;case Vh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,d=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-p)*g+(1.5+p)*x+.5*m,y=p*g-p*x;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+b*o[l+E]+S*o[c+E]+y*o[u+E];return r}},Pl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ll=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cl(e,this.TimeBufferType),this.values=cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cl(t.times,Array),values:cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Rm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=pl;var ks=class extends Gn{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=$o;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="color";var Ul=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="number";var Nl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_i.slerpFlat(r,0,o,l-a,o,l,c);return r}},ca=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends Gn{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=$o;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="vector";var Wh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Bl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zf=new Bl,fo=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},Xh=class extends Error{constructor(t,e){super(t),this.response=e}},Ol=class extends fo{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Wh.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ts[t]!==void 0){ts[t].push({onLoad:e,onProgress:i,onError:s});return}ts[t]=[],ts[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ts[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,x=0,g=new ReadableStream({start(d){b();function b(){u.read().then(({done:S,value:y})=>{if(S)d.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let T=0,I=h.length;T<I;T++){let A=h[T];A.onProgress&&A.onProgress(E)}d.enqueue(y),b()}},S=>{d.error(S)})}}});return new Response(g)}else throw new Xh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(m=>p.decode(m))}}}).then(l=>{Wh.add(`file:${t}`,l);let h=ts[t];delete ts[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=ts[t];if(h===void 0)throw this.manager.itemError(t),l;delete ts[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ha=class extends fo{constructor(t){super(t)}load(t,e,i,s){let r=this,o=new Mi,a=new Ol(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Bi,o.wrapT=l.wrapT!==void 0?l.wrapT:Bi,o.magFilter=l.magFilter!==void 0?l.magFilter:Ue,o.minFilter=l.minFilter!==void 0?l.minFilter:Ue,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Wn),l.mipmapCount===1&&(o.minFilter=Ue),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},i,s),o}};var ua=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oh=new Re,$d=new q,Yd=new q,qh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),Oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dr=class extends ea{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$h=class extends qh{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mu="\\[\\]\\.:\\/",Cm=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",Im="[^"+mu.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",gu),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),Nm=new RegExp("^"+Pm+Lm+Dm+Um+"$"),Fm=["material","materials","bones","map"],Yh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Nm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Yh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);function xu(n,t,e,i){let s=Bm(i);switch(e){case ru:return n*t;case xo:return n*t/s.components*s.byteLength;case nc:return n*t/s.components*s.byteLength;case au:return n*t*2/s.components*s.byteLength;case ic:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case sc:return n*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(n,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(n,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _a:case Ec:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lu:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cc:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(n){switch(n){case Xn:case nu:return{byteLength:1,components:1};case po:case iu:case En:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Hs:case jl:case Tn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wm(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,fx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:$m,alphamap_pars_fragment:Ym,alphatest_fragment:Zm,alphatest_pars_fragment:Jm,aomap_fragment:Km,aomap_pars_fragment:Qm,batching_pars_vertex:jm,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:dg,color_vertex:fg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:vg,emissivemap_fragment:_g,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Bg,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Ng,lights_pars_begin:Fg,lights_toon_fragment:Og,lights_toon_pars_fragment:zg,lights_phong_fragment:kg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Jg,map_fragment:Kg,map_pars_fragment:Qg,map_particle_fragment:jg,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:o1,morphtarget_vertex:a1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:d1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:v1,packing:_1,premultiplied_alpha_fragment:y1,project_vertex:M1,dithering_fragment:b1,dithering_pars_fragment:S1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:A1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:I1,skinning_pars_vertex:P1,skinning_vertex:L1,skinnormal_vertex:D1,specularmap_fragment:U1,specularmap_pars_fragment:N1,tonemapping_fragment:F1,tonemapping_pars_fragment:B1,transmission_fragment:O1,transmission_pars_fragment:z1,uv_pars_fragment:k1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:G1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:$1,cube_vert:Y1,cube_frag:Z1,depth_vert:J1,depth_frag:K1,distanceRGBA_vert:Q1,distanceRGBA_frag:j1,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:dx,meshphong_frag:fx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:vx,points_frag:_x,shadow_vert:yx,shadow_frag:Mx,sprite_vert:bx,sprite_frag:Sx},zt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Vi={basic:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:vn([zt.points,zt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:vn([zt.common,zt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:vn([zt.sprite,zt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:vn([zt.common,zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:vn([zt.lights,zt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Vi.physical={uniforms:vn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Lc={r:0,b:0,g:0},xr=new Pn,wx=new Re;function Tx(n,t,e,i,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function m(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,E=m(S);E===null?d(a,c):E&&E.isColor&&(d(E,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,y){let E=m(y);E&&(E.isCubeTexture||E.mapping===fa)?(h===void 0&&(h=new pe(new Sn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:gr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xr.copy(y.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(xr)),h.material.toneMapped=xe.getTransfer(E.colorSpace)!==Se,(u!==E||f!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pe(new si(2,2),new wn({name:"BackgroundMaterial",uniforms:gr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(E.colorSpace)!==Se,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,p=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,y){S.getRGB(Lc,fu(n)),i.buffers.color.setClear(Lc.r,Lc.g,Lc.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:x,addToRenderList:g,dispose:b}}function Ex(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(w,U,C,B,W){let Q=!1,Y=u(B,C,U);r!==Y&&(r=Y,l(r.object)),Q=p(w,B,C,W),Q&&m(w,B,C,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(w,U,C,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,U,C){let B=C.wireframe===!0,W=i[w.id];W===void 0&&(W={},i[w.id]=W);let Q=W[U.id];Q===void 0&&(Q={},W[U.id]=Q);let Y=Q[B];return Y===void 0&&(Y=f(c()),Q[B]=Y),Y}function f(w){let U=[],C=[],B=[];for(let W=0;W<e;W++)U[W]=0,C[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:B,object:w,attributes:{},index:null}}function p(w,U,C,B){let W=r.attributes,Q=U.attributes,Y=0,$=C.getAttributes();for(let G in $)if($[G].location>=0){let it=W[G],Mt=Q[G];if(Mt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function m(w,U,C,B){let W={},Q=U.attributes,Y=0,$=C.getAttributes();for(let G in $)if($[G].location>=0){let it=Q[G];it===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));let Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),W[G]=Mt,Y++}r.attributes=W,r.attributesNum=Y,r.index=B}function x(){let w=r.newAttributes;for(let U=0,C=w.length;U<C;U++)w[U]=0}function g(w){d(w,0)}function d(w,U){let C=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;C[w]=1,B[w]===0&&(n.enableVertexAttribArray(w),B[w]=1),W[w]!==U&&(n.vertexAttribDivisor(w,U),W[w]=U)}function b(){let w=r.newAttributes,U=r.enabledAttributes;for(let C=0,B=U.length;C<B;C++)U[C]!==w[C]&&(n.disableVertexAttribArray(C),U[C]=0)}function S(w,U,C,B,W,Q,Y){Y===!0?n.vertexAttribIPointer(w,U,C,W,Q):n.vertexAttribPointer(w,U,C,B,W,Q)}function y(w,U,C,B){x();let W=B.attributes,Q=C.getAttributes(),Y=U.defaultAttributeValues;for(let $ in Q){let G=Q[$];if(G.location>=0){let nt=W[$];if(nt===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),nt!==void 0){let it=nt.normalized,Mt=nt.itemSize,St=t.get(nt);if(St===void 0)continue;let It=St.buffer,Ft=St.type,at=St.bytesPerElement,st=Ft===n.INT||Ft===n.UNSIGNED_INT||nt.gpuType===jl;if(nt.isInterleavedBufferAttribute){let dt=nt.data,_t=dt.stride,ft=nt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<G.locationSize;Ut++)d(G.location+Ut,dt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)g(G.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Ut=0;Ut<G.locationSize;Ut++)S(G.location+Ut,Mt/G.locationSize,Ft,it,_t*at,(ft+Mt/G.locationSize*Ut)*at,st)}else{if(nt.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)d(G.location+dt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<G.locationSize;dt++)g(G.location+dt);n.bindBuffer(n.ARRAY_BUFFER,It);for(let dt=0;dt<G.locationSize;dt++)S(G.location+dt,Mt/G.locationSize,Ft,it,Mt*at,Mt/G.locationSize*dt*at,st)}}else if(Y!==void 0){let it=Y[$];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(G.location,it);break;case 3:n.vertexAttrib3fv(G.location,it);break;case 4:n.vertexAttrib4fv(G.location,it);break;default:n.vertexAttrib1fv(G.location,it)}}}}b()}function E(){A();for(let w in i){let U=i[w];for(let C in U){let B=U[C];for(let W in B)h(B[W].object),delete B[W];delete U[C]}delete i[w]}}function T(w){if(i[w.id]===void 0)return;let U=i[w.id];for(let C in U){let B=U[C];for(let W in B)h(B[W].object),delete B[W];delete U[C]}delete i[w.id]}function I(w){for(let U in i){let C=i[U];if(C[w.id]===void 0)continue;let B=C[w.id];for(let W in B)h(B[W].object),delete B[W];delete C[w.id]}}function A(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ax(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Ln&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let A=I===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Xn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Tn&&!A)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:E,maxSamples:T}}function Cx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Fi,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:i,S=b*4,y=d.clippingState||null;c.value=y,y=h(m,f,S,p);for(let E=0;E!==S;++E)y[E]=e[E];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let d=p+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,y=p;S!==x;++S,y+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ix(n){let t=new WeakMap;function e(o,a){return a===Jl?o.mapping=pr:a===Kl&&(o.mapping=mr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jl||a===Kl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var yo=4,kf=[.125,.215,.35,.446,.526,.582],yr=20,vu=new dr,Vf=new Zt,_u=null,yu=0,Mu=0,bu=!1,_r=(1+Math.sqrt(5))/2,_o=1/_r,Hf=[new q(-_r,_o,0),new q(_r,_o,0),new q(-_o,0,_r),new q(_o,0,_r),new q(0,_r,-_o),new q(0,_r,_o),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Px=new q,Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Px}=r;_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_u,yu,Mu),this._renderer.xr.enabled=bu,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:En,format:Ln,colorSpace:ss,depthBuffer:!1},s=Gf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Dx(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,vu)}_sceneToCubeUV(t,e,i,s,r){let c=new xn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Vf),u.toneMapping=us,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new yi({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new pe(new Sn,x),d=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,d=!0):(x.color.copy(Vf),d=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;Dc(s,y*E,S>2?E:0,E,E),u.setRenderTarget(s),d&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Dc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,vu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hf[(s-r-1)%Hf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):yr;g>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yr}`);let d=[],b=0;for(let I=0;I<yr;++I){let A=I/x,_=Math.exp(-A*A/2);d.push(_),I===0?b+=_:I<g&&(b+=2*_)}for(let I=0;I<d.length;I++)d[I]=d[I]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let y=this._sizeLods[s],E=3*y*(s>S-yo?s-S+yo:0),T=4*(this._cubeSize-y);Dc(e,E,T,3*y,2*y),c.setRenderTarget(e),c.render(u,vu)}};function Lx(n){let t=[],e=[],i=[],s=n,r=n-yo+1+kf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-yo?c=kf[o-n+yo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,x=3,g=2,d=1,b=new Float32Array(x*m*p),S=new Float32Array(g*m*p),y=new Float32Array(d*m*p);for(let T=0;T<p;T++){let I=T%3*2/3-1,A=T>2?0:-1,_=[I,A,0,I+2/3,A,0,I+2/3,A+1,0,I,A,0,I+2/3,A+1,0,I,A+1,0];b.set(_,x*m*T),S.set(f,g*m*T);let w=[T,T,T,T,T,T];y.set(w,d*m*T)}let E=new Ee;E.setAttribute("position",new nn(b,x)),E.setAttribute("uv",new nn(S,g)),E.setAttribute("faceIndex",new nn(y,d)),t.push(E),s>yo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gf(n,t,e){let i=new ei(n,t,e);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dx(n,t,e){let i=new Float32Array(yr),s=new q(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Wf(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Xf(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function Ux(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jl||c===Kl,h=c===pr||c===mr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Gs(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Gs(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Nx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fx(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,m=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let S=0,y=b.length;S<y;S+=3){let E=b[S+0],T=b[S+1],I=b[S+2];f.push(E,T,T,I,I,E)}}else if(m!==void 0){let b=m.array;x=m.version;for(let S=0,y=b.length/3-1;S<y;S+=3){let E=S+0,T=S+1,I=S+2;f.push(E,T,T,I,I,E)}}else return;let g=new(du(f)?ta:jo)(f,1);g.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function l(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*o,m),e.update(p,i,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function u(f,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,x,0,m);let d=0;for(let b=0;b<m;b++)d+=p[b]*x[b];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ox(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function zx(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*u),I=new Ko(T,y,E,u);I.type=Tn,I.needsUpdate=!0;let A=S*4;for(let w=0;w<u;w++){let U=g[w],C=d[w],B=b[w],W=y*E*4*w;for(let Q=0;Q<U.count;Q++){let Y=Q*A;p===!0&&(s.fromBufferAttribute(U,Q),T[W+Y+0]=s.x,T[W+Y+1]=s.y,T[W+Y+2]=s.z,T[W+Y+3]=0),m===!0&&(s.fromBufferAttribute(C,Q),T[W+Y+4]=s.x,T[W+Y+5]=s.y,T[W+Y+6]=s.z,T[W+Y+7]=0),x===!0&&(s.fromBufferAttribute(B,Q),T[W+Y+8]=s.x,T[W+Y+9]=s.y,T[W+Y+10]=s.z,T[W+Y+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Gt(y,E)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function kx(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var hp=new Ze,qf=new cr(1,1),up=new Ko,dp=new xl,fp=new na,$f=[],Yf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function bo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bc(n,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Xx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Kf.set(i),n.uniformMatrix2fv(this.addr,!1,Kf),Ke(e,i)}}function qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),Ke(e,i)}}function $x(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Zf.set(i),n.uniformMatrix4fv(this.addr,!1,Zf),Ke(e,i)}}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Qx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qf.compareFunction=cu,r=qf):r=hp,e.setTexture2D(t||r,s)}function iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dp,s)}function sv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||fp,s)}function rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||up,s)}function ov(n){switch(n){case 5126:return Vx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return $x;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return jx;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(n,t){n.uniform1fv(this.addr,t)}function lv(n,t){let e=bo(t,this.size,2);n.uniform2fv(this.addr,e)}function cv(n,t){let e=bo(t,this.size,3);n.uniform3fv(this.addr,e)}function hv(n,t){let e=bo(t,this.size,4);n.uniform4fv(this.addr,e)}function uv(n,t){let e=bo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dv(n,t){let e=bo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fv(n,t){let e=bo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function pv(n,t){n.uniform1iv(this.addr,t)}function mv(n,t){n.uniform2iv(this.addr,t)}function gv(n,t){n.uniform3iv(this.addr,t)}function xv(n,t){n.uniform4iv(this.addr,t)}function vv(n,t){n.uniform1uiv(this.addr,t)}function _v(n,t){n.uniform2uiv(this.addr,t)}function yv(n,t){n.uniform3uiv(this.addr,t)}function Mv(n,t){n.uniform4uiv(this.addr,t)}function bv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hp,r[o])}function Sv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dp,r[o])}function wv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fp,r[o])}function Tv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||up,r[o])}function Ev(n){switch(n){case 5126:return av;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return _v;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Tv}}var wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}},Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ev(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Qf(n,t){n.seq.push(t),n.map[t.id]=t}function Av(n,t,e){let i=n.name,s=i.length;for(Su.lastIndex=0;;){let r=Su.exec(i),o=Su.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qf(e,l===void 0?new wu(a,n,t):new Tu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Eu(a),Qf(e,u)),e=u}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Av(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function jf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Rv=37297,Cv=0;function Iv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var tp=new oe;function Pv(n){xe._getMatrix(tp,xe.workingColorSpace,n);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Yo:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Iv(n.getShaderSource(t),a)}else return r}function Lv(n,t){let e=Pv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dv(n,t){let e;switch(t){case vf:e="Linear";break;case _f:e="Reinhard";break;case yf:e="Cineon";break;case Mf:e="ACESFilmic";break;case Sf:e="AgX";break;case Zl:e="Neutral";break;case bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new q;function Uv(){xe.getLuminanceCoefficients(Uc);let n=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Fv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ya(n){return n!==""}function np(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ip(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(n){return n.replace(Ov,kv)}var zv=new Map;function kv(n,t){let e=re[t];if(e===void 0){let i=zv.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Au(e)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(Vv,Hv)}function Hv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Gv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function qv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case xf:t="ENVMAP_BLENDING_ADD";break}return t}function $v(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Yv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gv(e),l=Wv(e),h=Xv(e),u=qv(e),f=$v(e),p=Nv(e),m=Fv(r),x=s.createProgram(),g,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),d.length>0&&(d+=`
`)):(g=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),d=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?re.tonemapping_pars_fragment:"",e.toneMapping!==us?Dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Lv("linearToOutputTexel",e.outputColorSpace),Uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=Au(o),o=np(o,e),o=ip(o,e),a=Au(a),a=np(a,e),a=ip(a,e),o=sp(o),a=sp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=b+g+o,y=b+d+a,E=jf(s,s.VERTEX_SHADER,S),T=jf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(U){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(T)||"",Q=C.trim(),Y=B.trim(),$=W.trim(),G=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,T);else{let it=ep(s,E,"vertex"),Mt=ep(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Q+`
`+it+`
`+Mt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(Y===""||$==="")&&(nt=!1);nt&&(U.diagnostics={runnable:G,programLog:Q,vertexShader:{log:Y,prefix:g},fragmentShader:{log:$,prefix:d}})}s.deleteShader(E),s.deleteShader(T),A=new Mo(s,x),_=Bv(s,x)}let A;this.getUniforms=function(){return A===void 0&&I(this),A};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Rv)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var Zv=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cu(t),e.set(t,i)),i}},Cu=class{constructor(t){this.id=Zv++,this.code=t,this.usedTimes=0}};function Jv(n,t,e,i,s,r,o){let a=new Qo,c=new Ru,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,U,C,B){let W=C.fog,Q=B.geometry,Y=_.isMeshStandardMaterial?C.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||Y),G=$&&$.mapping===fa?$.image.height:null,nt=m[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let it=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Mt=it!==void 0?it.length:0,St=0;Q.morphAttributes.position!==void 0&&(St=1),Q.morphAttributes.normal!==void 0&&(St=2),Q.morphAttributes.color!==void 0&&(St=3);let It,Ft,at,st;if(nt){let ot=Vi[nt];It=ot.vertexShader,Ft=ot.fragmentShader}else It=_.vertexShader,Ft=_.fragmentShader,c.update(_),at=c.getVertexShaderID(_),st=c.getFragmentShaderID(_);let dt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),ft=B.isInstancedMesh===!0,Ut=B.isBatchedMesh===!0,lt=!!_.map,mt=!!_.matcap,z=!!$,vt=!!_.aoMap,wt=!!_.lightMap,Dt=!!_.bumpMap,Pt=!!_.normalMap,se=!!_.displacementMap,Lt=!!_.emissiveMap,Yt=!!_.metalnessMap,ee=!!_.roughnessMap,ae=_.anisotropy>0,k=_.clearcoat>0,P=_.dispersion>0,J=_.iridescence>0,rt=_.sheen>0,bt=_.transmission>0,ut=ae&&!!_.anisotropyMap,Ht=k&&!!_.clearcoatMap,Et=k&&!!_.clearcoatNormalMap,Ot=k&&!!_.clearcoatRoughnessMap,Bt=J&&!!_.iridescenceMap,Tt=J&&!!_.iridescenceThicknessMap,O=rt&&!!_.sheenColorMap,R=rt&&!!_.sheenRoughnessMap,F=!!_.specularMap,H=!!_.specularColorMap,X=!!_.specularIntensityMap,D=bt&&!!_.transmissionMap,Z=bt&&!!_.thicknessMap,v=!!_.gradientMap,M=!!_.alphaMap,L=_.alphaTest>0,V=!!_.alphaHash,et=!!_.extensions,K=us;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(K=n.toneMapping);let pt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:Ft,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:st,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&B._colorsTexture!==null,instancing:ft,instancingColor:ft&&B.instanceColor!==null,instancingMorph:ft&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ss,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:mt,envMap:z,envMapMode:z&&$.mapping,envMapCubeUVHeight:G,aoMap:vt,lightMap:wt,bumpMap:Dt,normalMap:Pt,displacementMap:f&&se,emissiveMap:Lt,normalMapObjectSpace:Pt&&_.normalMapType===Af,normalMapTangentSpace:Pt&&_.normalMapType===Pc,metalnessMap:Yt,roughnessMap:ee,anisotropy:ae,anisotropyMap:ut,clearcoat:k,clearcoatMap:Ht,clearcoatNormalMap:Et,clearcoatRoughnessMap:Ot,dispersion:P,iridescence:J,iridescenceMap:Bt,iridescenceThicknessMap:Tt,sheen:rt,sheenColorMap:O,sheenRoughnessMap:R,specularMap:F,specularColorMap:H,specularIntensityMap:X,transmission:bt,transmissionMap:D,thicknessMap:Z,gradientMap:v,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:M,alphaTest:L,alphaHash:V,combine:_.combine,mapUv:lt&&x(_.map.channel),aoMapUv:vt&&x(_.aoMap.channel),lightMapUv:wt&&x(_.lightMap.channel),bumpMapUv:Dt&&x(_.bumpMap.channel),normalMapUv:Pt&&x(_.normalMap.channel),displacementMapUv:se&&x(_.displacementMap.channel),emissiveMapUv:Lt&&x(_.emissiveMap.channel),metalnessMapUv:Yt&&x(_.metalnessMap.channel),roughnessMapUv:ee&&x(_.roughnessMap.channel),anisotropyMapUv:ut&&x(_.anisotropyMap.channel),clearcoatMapUv:Ht&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:O&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:R&&x(_.sheenRoughnessMap.channel),specularMapUv:F&&x(_.specularMap.channel),specularColorMapUv:H&&x(_.specularColorMap.channel),specularIntensityMapUv:X&&x(_.specularIntensityMap.channel),transmissionMapUv:D&&x(_.transmissionMap.channel),thicknessMapUv:Z&&x(_.thicknessMap.channel),alphaMapUv:M&&x(_.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Pt||ae),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(lt||M),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ce,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function d(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)w.push(U),w.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(b(w,_),S(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function b(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function S(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let w=m[_.type],U;if(w){let C=Vi[w];U=Of.clone(C.uniforms)}else U=_.uniforms;return U}function E(_,w){let U;for(let C=0,B=h.length;C<B;C++){let W=h[C];if(W.cacheKey===w){U=W,++U.usedTimes;break}}return U===void 0&&(U=new Yv(n,w,_,r),h.push(U)),U}function T(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),_.destroy()}}function I(_){c.remove(_)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:A}}function Kv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Qv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ap(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,m,x,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=x,d.group=g),t++,d}function a(u,f,p,m,x,g){let d=o(u,f,p,m,x,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,m,x,g){let d=o(u,f,p,m,x,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Qv),i.length>1&&i.sort(f||op),s.length>1&&s.sort(f||op)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ap,n.set(i,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function t_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Zt};break;case"SpotLight":e={position:new q,direction:new q,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function e_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var n_=0;function i_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function s_(n){let t=new t_,e=e_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,r=new Re,o=new Re;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,b=0,S=0,y=0,E=0,T=0,I=0;l.sort(i_);for(let _=0,w=l.length;_<w;_++){let U=l[_],C=U.color,B=U.intensity,W=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=C.r*B,u+=C.g*B,f+=C.b*B;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(U.sh.coefficients[Y],B);I++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,G=e.get(U);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=U.shadow.matrix,b++}i.directional[p]=Y,p++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(C).multiplyScalar(B),Y.distance=W,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,i.spot[x]=Y;let $=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,$.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[x]=$.matrix,U.castShadow){let G=e.get(U);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=Q,y++}x++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(C).multiplyScalar(B),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=Y,g++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let $=U.shadow,G=e.get(U);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=U.shadow.matrix,S++}i.point[m]=Y,m++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(B),Y.groundColor.copy(U.groundColor).multiplyScalar(B),i.hemi[d]=Y,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==d||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==y||A.numSpotMaps!==E||A.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,A.directionalLength=p,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=d,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=y,A.numSpotMaps=E,A.numLightProbes=I,i.version=n_++)}function c(l,h){let u=0,f=0,p=0,m=0,x=0,g=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let S=l[d];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function lp(n){let t=new s_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function r_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lp(n),t.set(s,[a])):r>=o.length?(a=new lp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function l_(n,t,e){let i=new uo,s=new Gt,r=new Gt,o=new Oe,a=new Rl({depthPacking:Ef}),c=new Cl,l={},h=e.maxTextureSize,u={[is]:hn,[hn]:is,[Ce]:Ce},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let d=this.type;this.render=function(T,I,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=n.getRenderTarget(),w=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),C=n.state;C.setBlending(hs),C.buffers.depth.getReversed()?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=d!==zi&&this.type===zi,W=d===zi&&this.type!==zi;for(let Q=0,Y=T.length;Q<Y;Q++){let $=T[Q],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let nt=G.getFrameExtents();if(s.multiply(nt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||B===!0||W===!0){let Mt=this.type!==zi?{minFilter:In,magFilter:In}:{};G.map!==null&&G.map.dispose(),G.map=new ei(s.x,s.y,Mt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let it=G.getViewportCount();for(let Mt=0;Mt<it;Mt++){let St=G.getViewport(Mt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),C.viewport(o),G.updateMatrices($,Mt),i=G.getFrustum(),y(I,A,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===zi&&b(G,A),G.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(_,w,U)};function b(T,I){let A=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ei(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(I,null,A,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(I,null,A,p,x,null)}function S(T,I,A,_){let w=null,U=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)w=U;else if(w=A.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=w.uuid,B=I.uuid,W=l[C];W===void 0&&(W={},l[C]=W);let Q=W[B];Q===void 0&&(Q=w.clone(),W[B]=Q,I.addEventListener("dispose",E)),w=Q}if(w.visible=I.visible,w.wireframe=I.wireframe,_===zi?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:u[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=A}return w}function y(T,I,A,_,w){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===zi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let B=t.update(T),W=T.material;if(Array.isArray(W)){let Q=B.groups;for(let Y=0,$=Q.length;Y<$;Y++){let G=Q[Y],nt=W[G.materialIndex];if(nt&&nt.visible){let it=S(T,nt,_,w);T.onBeforeShadow(n,T,I,A,B,it,G),n.renderBufferDirect(A,null,B,it,T,G),T.onAfterShadow(n,T,I,A,B,it,G)}}}else if(W.visible){let Q=S(T,W,_,w);T.onBeforeShadow(n,T,I,A,B,Q,null),n.renderBufferDirect(A,null,B,Q,T,null),T.onAfterShadow(n,T,I,A,B,Q,null)}}let C=T.children;for(let B=0,W=C.length;B<W;B++)y(C[B],I,A,_,w)}function E(T){T.target.removeEventListener("dispose",E);for(let A in l){let _=l[A],w=T.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var c_={[Vl]:Hl,[Gl]:ql,[Wl]:$l,[rr]:Xl,[Hl]:Vl,[ql]:Gl,[$l]:Wl,[Xl]:rr};function h_(n,t){function e(){let D=!1,Z=new Oe,v=null,M=new Oe(0,0,0,0);return{setMask:function(L){v!==L&&!D&&(n.colorMask(L,L,L,L),v=L)},setLocked:function(L){D=L},setClear:function(L,V,et,K,pt){pt===!0&&(L*=K,V*=K,et*=K),Z.set(L,V,et,K),M.equals(Z)===!1&&(n.clearColor(L,V,et,K),M.copy(Z))},reset:function(){D=!1,v=null,M.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,v=null,M=null,L=null;return{setReversed:function(V){if(Z!==V){let et=t.get("EXT_clip_control");V?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Z=V;let K=L;L=null,this.setClear(K)}},getReversed:function(){return Z},setTest:function(V){V?dt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(V){v!==V&&!D&&(n.depthMask(V),v=V)},setFunc:function(V){if(Z&&(V=c_[V]),M!==V){switch(V){case Vl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}M=V}},setLocked:function(V){D=V},setClear:function(V){L!==V&&(Z&&(V=1-V),n.clearDepth(V),L=V)},reset:function(){D=!1,v=null,M=null,L=null,Z=!1}}}function s(){let D=!1,Z=null,v=null,M=null,L=null,V=null,et=null,K=null,pt=null;return{setTest:function(ot){D||(ot?dt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(ot){Z!==ot&&!D&&(n.stencilMask(ot),Z=ot)},setFunc:function(ot,gt,xt){(v!==ot||M!==gt||L!==xt)&&(n.stencilFunc(ot,gt,xt),v=ot,M=gt,L=xt)},setOp:function(ot,gt,xt){(V!==ot||et!==gt||K!==xt)&&(n.stencilOp(ot,gt,xt),V=ot,et=gt,K=xt)},setLocked:function(ot){D=ot},setClear:function(ot){pt!==ot&&(n.clearStencil(ot),pt=ot)},reset:function(){D=!1,Z=null,v=null,M=null,L=null,V=null,et=null,K=null,pt=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,x=!1,g=null,d=null,b=null,S=null,y=null,E=null,T=null,I=new Zt(0,0,0),A=0,_=!1,w=null,U=null,C=null,B=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=$>=2);let nt=null,it={},Mt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),It=new Oe().fromArray(Mt),Ft=new Oe().fromArray(St);function at(D,Z,v,M){let L=new Uint8Array(4),V=n.createTexture();n.bindTexture(D,V),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<v;et++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,M,0,n.RGBA,n.UNSIGNED_BYTE,L):n.texImage2D(Z+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,L);return V}let st={};st[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(n.DEPTH_TEST),o.setFunc(rr),Dt(!1),Pt(Zh),dt(n.CULL_FACE),vt(hs);function dt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function ft(D,Z){return u[D]!==Z?(n.bindFramebuffer(D,Z),u[D]=Z,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Z),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ut(D,Z){let v=p,M=!1;if(D){v=f.get(Z),v===void 0&&(v=[],f.set(Z,v));let L=D.textures;if(v.length!==L.length||v[0]!==n.COLOR_ATTACHMENT0){for(let V=0,et=L.length;V<et;V++)v[V]=n.COLOR_ATTACHMENT0+V;v.length=L.length,M=!0}}else v[0]!==n.BACK&&(v[0]=n.BACK,M=!0);M&&n.drawBuffers(v)}function lt(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let mt={[Ns]:n.FUNC_ADD,[Qd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};mt[tf]=n.MIN,mt[ef]=n.MAX;let z={[nf]:n.ZERO,[sf]:n.ONE,[rf]:n.SRC_COLOR,[ul]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[cf]:n.DST_COLOR,[af]:n.DST_ALPHA,[of]:n.ONE_MINUS_SRC_COLOR,[dl]:n.ONE_MINUS_SRC_ALPHA,[hf]:n.ONE_MINUS_DST_COLOR,[lf]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[pf]:n.CONSTANT_ALPHA,[mf]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(D,Z,v,M,L,V,et,K,pt,ot){if(D===hs){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(dt(n.BLEND),x=!0),D!==Kd){if(D!==g||ot!==_){if((d!==Ns||y!==Ns)&&(n.blendEquation(n.FUNC_ADD),d=Ns,y=Ns),ot)switch(D){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,S=null,E=null,T=null,I.set(0,0,0),A=0,g=D,_=ot}return}L=L||Z,V=V||v,et=et||M,(Z!==d||L!==y)&&(n.blendEquationSeparate(mt[Z],mt[L]),d=Z,y=L),(v!==b||M!==S||V!==E||et!==T)&&(n.blendFuncSeparate(z[v],z[M],z[V],z[et]),b=v,S=M,E=V,T=et),(K.equals(I)===!1||pt!==A)&&(n.blendColor(K.r,K.g,K.b,pt),I.copy(K),A=pt),g=D,_=!1}function wt(D,Z){D.side===Ce?_t(n.CULL_FACE):dt(n.CULL_FACE);let v=D.side===hn;Z&&(v=!v),Dt(v),D.blending===sr&&D.transparent===!1?vt(hs):vt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let M=D.stencilWrite;a.setTest(M),M&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(D){w!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),w=D)}function Pt(D){D!==Zd?(dt(n.CULL_FACE),D!==U&&(D===Zh?n.cullFace(n.BACK):D===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),U=D}function se(D){D!==C&&(Y&&n.lineWidth(D),C=D)}function Lt(D,Z,v){D?(dt(n.POLYGON_OFFSET_FILL),(B!==Z||W!==v)&&(n.polygonOffset(Z,v),B=Z,W=v)):_t(n.POLYGON_OFFSET_FILL)}function Yt(D){D?dt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function ee(D){D===void 0&&(D=n.TEXTURE0+Q-1),nt!==D&&(n.activeTexture(D),nt=D)}function ae(D,Z,v){v===void 0&&(nt===null?v=n.TEXTURE0+Q-1:v=nt);let M=it[v];M===void 0&&(M={type:void 0,texture:void 0},it[v]=M),(M.type!==D||M.texture!==Z)&&(nt!==v&&(n.activeTexture(v),nt=v),n.bindTexture(D,Z||st[D]),M.type=D,M.texture=Z)}function k(){let D=it[nt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(D){It.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),It.copy(D))}function R(D){Ft.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ft.copy(D))}function F(D,Z){let v=l.get(Z);v===void 0&&(v=new WeakMap,l.set(Z,v));let M=v.get(D);M===void 0&&(M=n.getUniformBlockIndex(Z,D.name),v.set(D,M))}function H(D,Z){let M=l.get(Z).get(D);c.get(Z)!==M&&(n.uniformBlockBinding(Z,M,D.__bindingPointIndex),c.set(Z,M))}function X(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,it={},u={},f=new WeakMap,p=[],m=null,x=!1,g=null,d=null,b=null,S=null,y=null,E=null,T=null,I=new Zt(0,0,0),A=0,_=!1,w=null,U=null,C=null,B=null,W=null,It.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:_t,bindFramebuffer:ft,drawBuffers:Ut,useProgram:lt,setBlending:vt,setMaterial:wt,setFlipSided:Dt,setCullFace:Pt,setLineWidth:se,setPolygonOffset:Lt,setScissorTest:Yt,activeTexture:ee,bindTexture:ae,unbindTexture:k,compressedTexImage2D:P,compressedTexImage3D:J,texImage2D:Bt,texImage3D:Tt,updateUBOMapping:F,uniformBlockBinding:H,texStorage2D:Et,texStorage3D:Ot,texSubImage2D:rt,texSubImage3D:bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ht,scissor:O,viewport:R,reset:X}}function u_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,P){return p?new OffscreenCanvas(k,P):Jo("canvas")}function x(k,P,J){let rt=1,bt=ae(k);if((bt.width>J||bt.height>J)&&(rt=J/Math.max(bt.width,bt.height)),rt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ut=Math.floor(rt*bt.width),Ht=Math.floor(rt*bt.height);u===void 0&&(u=m(ut,Ht));let Et=P?m(ut,Ht):u;return Et.width=ut,Et.height=Ht,Et.getContext("2d").drawImage(k,0,0,ut,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+ut+"x"+Ht+")."),Et}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),k;return k}function g(k){return k.generateMipmaps}function d(k){n.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(k,P,J,rt,bt=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ut=P;if(P===n.RED&&(J===n.FLOAT&&(ut=n.R32F),J===n.HALF_FLOAT&&(ut=n.R16F),J===n.UNSIGNED_BYTE&&(ut=n.R8)),P===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.R8UI),J===n.UNSIGNED_SHORT&&(ut=n.R16UI),J===n.UNSIGNED_INT&&(ut=n.R32UI),J===n.BYTE&&(ut=n.R8I),J===n.SHORT&&(ut=n.R16I),J===n.INT&&(ut=n.R32I)),P===n.RG&&(J===n.FLOAT&&(ut=n.RG32F),J===n.HALF_FLOAT&&(ut=n.RG16F),J===n.UNSIGNED_BYTE&&(ut=n.RG8)),P===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RG8UI),J===n.UNSIGNED_SHORT&&(ut=n.RG16UI),J===n.UNSIGNED_INT&&(ut=n.RG32UI),J===n.BYTE&&(ut=n.RG8I),J===n.SHORT&&(ut=n.RG16I),J===n.INT&&(ut=n.RG32I)),P===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),J===n.UNSIGNED_INT&&(ut=n.RGB32UI),J===n.BYTE&&(ut=n.RGB8I),J===n.SHORT&&(ut=n.RGB16I),J===n.INT&&(ut=n.RGB32I)),P===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),J===n.UNSIGNED_INT&&(ut=n.RGBA32UI),J===n.BYTE&&(ut=n.RGBA8I),J===n.SHORT&&(ut=n.RGBA16I),J===n.INT&&(ut=n.RGBA32I)),P===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),P===n.RGBA){let Ht=bt?Yo:xe.getTransfer(rt);J===n.FLOAT&&(ut=n.RGBA32F),J===n.HALF_FLOAT&&(ut=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ut=Ht===Se?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function y(k,P){let J;return k?P===null||P===Hs||P===mo?J=n.DEPTH24_STENCIL8:P===Tn?J=n.DEPTH32F_STENCIL8:P===po&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Hs||P===mo?J=n.DEPTH_COMPONENT24:P===Tn?J=n.DEPTH_COMPONENT32F:P===po&&(J=n.DEPTH_COMPONENT16),J}function E(k,P){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==In&&k.minFilter!==Ue?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function T(k){let P=k.target;P.removeEventListener("dispose",T),A(P),P.isVideoTexture&&h.delete(P)}function I(k){let P=k.target;P.removeEventListener("dispose",I),w(P)}function A(k){let P=i.get(k);if(P.__webglInit===void 0)return;let J=k.source,rt=f.get(J);if(rt){let bt=rt[P.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&_(k),Object.keys(rt).length===0&&f.delete(J)}i.remove(k)}function _(k){let P=i.get(k);n.deleteTexture(P.__webglTexture);let J=k.source,rt=f.get(J);delete rt[P.__cacheKey],o.memory.textures--}function w(k){let P=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(P.__webglFramebuffer[rt]))for(let bt=0;bt<P.__webglFramebuffer[rt].length;bt++)n.deleteFramebuffer(P.__webglFramebuffer[rt][bt]);else n.deleteFramebuffer(P.__webglFramebuffer[rt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[rt])}else{if(Array.isArray(P.__webglFramebuffer))for(let rt=0;rt<P.__webglFramebuffer.length;rt++)n.deleteFramebuffer(P.__webglFramebuffer[rt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let rt=0;rt<P.__webglColorRenderbuffer.length;rt++)P.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[rt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let J=k.textures;for(let rt=0,bt=J.length;rt<bt;rt++){let ut=i.get(J[rt]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(J[rt])}i.remove(k)}let U=0;function C(){U=0}function B(){let k=U;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),U+=1,k}function W(k){let P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function Q(k,P){let J=i.get(k);if(k.isVideoTexture&&Yt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&J.__version!==k.version){let rt=k.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(J,k,P);return}}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+P)}function Y(k,P){let J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){st(J,k,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+P)}function $(k,P){let J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){st(J,k,P);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+P)}function G(k,P){let J=i.get(k);if(k.version>0&&J.__version!==k.version){dt(J,k,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+P)}let nt={[Cn]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[fl]:n.MIRRORED_REPEAT},it={[In]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[Ql]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},Mt={[Rf]:n.NEVER,[Uf]:n.ALWAYS,[Cf]:n.LESS,[cu]:n.LEQUAL,[If]:n.EQUAL,[Df]:n.GEQUAL,[Pf]:n.GREATER,[Lf]:n.NOTEQUAL};function St(k,P){if(P.type===Tn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Ue||P.magFilter===Ql||P.magFilter===pa||P.magFilter===Wn||P.minFilter===Ue||P.minFilter===Ql||P.minFilter===pa||P.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,nt[P.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,nt[P.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,nt[P.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,it[P.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,it[P.minFilter]),P.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Mt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===In||P.minFilter!==pa&&P.minFilter!==Wn||P.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function It(k,P){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",T));let rt=P.source,bt=f.get(rt);bt===void 0&&(bt={},f.set(rt,bt));let ut=W(P);if(ut!==k.__cacheKey){bt[ut]===void 0&&(bt[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),bt[ut].usedTimes++;let Ht=bt[k.__cacheKey];Ht!==void 0&&(bt[k.__cacheKey].usedTimes--,Ht.usedTimes===0&&_(P)),k.__cacheKey=ut,k.__webglTexture=bt[ut].texture}return J}function Ft(k,P,J){return Math.floor(Math.floor(k/J)/P)}function at(k,P,J,rt){let ut=k.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,J,rt,P.data);else{ut.sort((Tt,O)=>Tt.start-O.start);let Ht=0;for(let Tt=1;Tt<ut.length;Tt++){let O=ut[Ht],R=ut[Tt],F=O.start+O.count,H=Ft(R.start,P.width,4),X=Ft(O.start,P.width,4);R.start<=F+1&&H===X&&Ft(R.start+R.count-1,P.width,4)===H?O.count=Math.max(O.count,R.start+R.count-O.start):(++Ht,ut[Ht]=R)}ut.length=Ht+1;let Et=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Tt=0,O=ut.length;Tt<O;Tt++){let R=ut[Tt],F=Math.floor(R.start/4),H=Math.ceil(R.count/4),X=F%P.width,D=Math.floor(F/P.width),Z=H,v=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,X),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,X,D,Z,v,J,rt,P.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Et),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function st(k,P,J){let rt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(rt=n.TEXTURE_3D);let bt=It(k,P),ut=P.source;e.bindTexture(rt,k.__webglTexture,n.TEXTURE0+J);let Ht=i.get(ut);if(ut.version!==Ht.__version||bt===!0){e.activeTexture(n.TEXTURE0+J);let Et=xe.getPrimaries(xe.workingColorSpace),Ot=P.colorSpace===qn?null:xe.getPrimaries(P.colorSpace),Bt=P.colorSpace===qn||Et===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Tt=x(P.image,!1,s.maxTextureSize);Tt=ee(P,Tt);let O=r.convert(P.format,P.colorSpace),R=r.convert(P.type),F=S(P.internalFormat,O,R,P.colorSpace,P.isVideoTexture);St(rt,P);let H,X=P.mipmaps,D=P.isVideoTexture!==!0,Z=Ht.__version===void 0||bt===!0,v=ut.dataReady,M=E(P,Tt);if(P.isDepthTexture)F=y(P.format===go,P.type),Z&&(D?e.texStorage2D(n.TEXTURE_2D,1,F,Tt.width,Tt.height):e.texImage2D(n.TEXTURE_2D,0,F,Tt.width,Tt.height,0,O,R,null));else if(P.isDataTexture)if(X.length>0){D&&Z&&e.texStorage2D(n.TEXTURE_2D,M,F,X[0].width,X[0].height);for(let L=0,V=X.length;L<V;L++)H=X[L],D?v&&e.texSubImage2D(n.TEXTURE_2D,L,0,0,H.width,H.height,O,R,H.data):e.texImage2D(n.TEXTURE_2D,L,F,H.width,H.height,0,O,R,H.data);P.generateMipmaps=!1}else D?(Z&&e.texStorage2D(n.TEXTURE_2D,M,F,Tt.width,Tt.height),v&&at(P,Tt,O,R)):e.texImage2D(n.TEXTURE_2D,0,F,Tt.width,Tt.height,0,O,R,Tt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){D&&Z&&e.texStorage3D(n.TEXTURE_2D_ARRAY,M,F,X[0].width,X[0].height,Tt.depth);for(let L=0,V=X.length;L<V;L++)if(H=X[L],P.format!==Ln)if(O!==null)if(D){if(v)if(P.layerUpdates.size>0){let et=xu(H.width,H.height,P.format,P.type);for(let K of P.layerUpdates){let pt=H.data.subarray(K*et/H.data.BYTES_PER_ELEMENT,(K+1)*et/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,K,H.width,H.height,1,O,pt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,0,H.width,H.height,Tt.depth,O,H.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,L,F,H.width,H.height,Tt.depth,0,H.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?v&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,0,H.width,H.height,Tt.depth,O,R,H.data):e.texImage3D(n.TEXTURE_2D_ARRAY,L,F,H.width,H.height,Tt.depth,0,O,R,H.data)}else{D&&Z&&e.texStorage2D(n.TEXTURE_2D,M,F,X[0].width,X[0].height);for(let L=0,V=X.length;L<V;L++)H=X[L],P.format!==Ln?O!==null?D?v&&e.compressedTexSubImage2D(n.TEXTURE_2D,L,0,0,H.width,H.height,O,H.data):e.compressedTexImage2D(n.TEXTURE_2D,L,F,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?v&&e.texSubImage2D(n.TEXTURE_2D,L,0,0,H.width,H.height,O,R,H.data):e.texImage2D(n.TEXTURE_2D,L,F,H.width,H.height,0,O,R,H.data)}else if(P.isDataArrayTexture)if(D){if(Z&&e.texStorage3D(n.TEXTURE_2D_ARRAY,M,F,Tt.width,Tt.height,Tt.depth),v)if(P.layerUpdates.size>0){let L=xu(Tt.width,Tt.height,P.format,P.type);for(let V of P.layerUpdates){let et=Tt.data.subarray(V*L/Tt.data.BYTES_PER_ELEMENT,(V+1)*L/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,V,Tt.width,Tt.height,1,O,R,et)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,O,R,Tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Tt.width,Tt.height,Tt.depth,0,O,R,Tt.data);else if(P.isData3DTexture)D?(Z&&e.texStorage3D(n.TEXTURE_3D,M,F,Tt.width,Tt.height,Tt.depth),v&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,O,R,Tt.data)):e.texImage3D(n.TEXTURE_3D,0,F,Tt.width,Tt.height,Tt.depth,0,O,R,Tt.data);else if(P.isFramebufferTexture){if(Z)if(D)e.texStorage2D(n.TEXTURE_2D,M,F,Tt.width,Tt.height);else{let L=Tt.width,V=Tt.height;for(let et=0;et<M;et++)e.texImage2D(n.TEXTURE_2D,et,F,L,V,0,O,R,null),L>>=1,V>>=1}}else if(X.length>0){if(D&&Z){let L=ae(X[0]);e.texStorage2D(n.TEXTURE_2D,M,F,L.width,L.height)}for(let L=0,V=X.length;L<V;L++)H=X[L],D?v&&e.texSubImage2D(n.TEXTURE_2D,L,0,0,O,R,H):e.texImage2D(n.TEXTURE_2D,L,F,O,R,H);P.generateMipmaps=!1}else if(D){if(Z){let L=ae(Tt);e.texStorage2D(n.TEXTURE_2D,M,F,L.width,L.height)}v&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,O,R,Tt)}else e.texImage2D(n.TEXTURE_2D,0,F,O,R,Tt);g(P)&&d(rt),Ht.__version=ut.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function dt(k,P,J){if(P.image.length!==6)return;let rt=It(k,P),bt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+J);let ut=i.get(bt);if(bt.version!==ut.__version||rt===!0){e.activeTexture(n.TEXTURE0+J);let Ht=xe.getPrimaries(xe.workingColorSpace),Et=P.colorSpace===qn?null:xe.getPrimaries(P.colorSpace),Ot=P.colorSpace===qn||Ht===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Bt=P.isCompressedTexture||P.image[0].isCompressedTexture,Tt=P.image[0]&&P.image[0].isDataTexture,O=[];for(let V=0;V<6;V++)!Bt&&!Tt?O[V]=x(P.image[V],!0,s.maxCubemapSize):O[V]=Tt?P.image[V].image:P.image[V],O[V]=ee(P,O[V]);let R=O[0],F=r.convert(P.format,P.colorSpace),H=r.convert(P.type),X=S(P.internalFormat,F,H,P.colorSpace),D=P.isVideoTexture!==!0,Z=ut.__version===void 0||rt===!0,v=bt.dataReady,M=E(P,R);St(n.TEXTURE_CUBE_MAP,P);let L;if(Bt){D&&Z&&e.texStorage2D(n.TEXTURE_CUBE_MAP,M,X,R.width,R.height);for(let V=0;V<6;V++){L=O[V].mipmaps;for(let et=0;et<L.length;et++){let K=L[et];P.format!==Ln?F!==null?D?v&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et,0,0,K.width,K.height,F,K.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et,X,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?v&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et,0,0,K.width,K.height,F,H,K.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et,X,K.width,K.height,0,F,H,K.data)}}}else{if(L=P.mipmaps,D&&Z){L.length>0&&M++;let V=ae(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,M,X,V.width,V.height)}for(let V=0;V<6;V++)if(Tt){D?v&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,O[V].width,O[V].height,F,H,O[V].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,X,O[V].width,O[V].height,0,F,H,O[V].data);for(let et=0;et<L.length;et++){let pt=L[et].image[V].image;D?v&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et+1,0,0,pt.width,pt.height,F,H,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et+1,X,pt.width,pt.height,0,F,H,pt.data)}}else{D?v&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,F,H,O[V]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,X,F,H,O[V]);for(let et=0;et<L.length;et++){let K=L[et];D?v&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et+1,0,0,F,H,K.image[V]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,et+1,X,F,H,K.image[V])}}}g(P)&&d(n.TEXTURE_CUBE_MAP),ut.__version=bt.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function _t(k,P,J,rt,bt,ut){let Ht=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),Ot=S(J.internalFormat,Ht,Et,J.colorSpace),Bt=i.get(P),Tt=i.get(J);if(Tt.__renderTarget=P,!Bt.__hasExternalTextures){let O=Math.max(1,P.width>>ut),R=Math.max(1,P.height>>ut);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,ut,Ot,O,R,P.depth,0,Ht,Et,null):e.texImage2D(bt,ut,Ot,O,R,0,Ht,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),Lt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,bt,Tt.__webglTexture,0,se(P)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,bt,Tt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(k,P,J){if(n.bindRenderbuffer(n.RENDERBUFFER,k),P.depthBuffer){let rt=P.depthTexture,bt=rt&&rt.isDepthTexture?rt.type:null,ut=y(P.stencilBuffer,bt),Ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=se(P);Lt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,ut,P.width,P.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ut,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ut,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,k)}else{let rt=P.textures;for(let bt=0;bt<rt.length;bt++){let ut=rt[bt],Ht=r.convert(ut.format,ut.colorSpace),Et=r.convert(ut.type),Ot=S(ut.internalFormat,Ht,Et,ut.colorSpace),Bt=se(P);J&&Lt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Ot,P.width,P.height):Lt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Ot,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(k,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(P.depthTexture);rt.__renderTarget=P,(!rt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),Q(P.depthTexture,0);let bt=rt.__webglTexture,ut=se(P);if(P.depthTexture.format===oo)Lt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(P.depthTexture.format===go)Lt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function lt(k){let P=i.get(k),J=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){let rt=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),rt){let bt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,rt.removeEventListener("dispose",bt)};rt.addEventListener("dispose",bt),P.__depthDisposeCallback=bt}P.__boundDepthTexture=rt}if(k.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let rt=k.texture.mipmaps;rt&&rt.length>0?Ut(P.__webglFramebuffer[0],k):Ut(P.__webglFramebuffer,k)}else if(J){P.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[rt]),P.__webglDepthbuffer[rt]===void 0)P.__webglDepthbuffer[rt]=n.createRenderbuffer(),ft(P.__webglDepthbuffer[rt],k,!1);else{let bt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,ut)}}else{let rt=k.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ft(P.__webglDepthbuffer,k,!1);else{let bt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,ut)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(k,P,J){let rt=i.get(k);P!==void 0&&_t(rt.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&lt(k)}function z(k){let P=k.texture,J=i.get(k),rt=i.get(P);k.addEventListener("dispose",I);let bt=k.textures,ut=k.isWebGLCubeRenderTarget===!0,Ht=bt.length>1;if(Ht||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=P.version,o.memory.textures++),ut){J.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Et]=[];for(let Ot=0;Ot<P.mipmaps.length;Ot++)J.__webglFramebuffer[Et][Ot]=n.createFramebuffer()}else J.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Et=0;Et<P.mipmaps.length;Et++)J.__webglFramebuffer[Et]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let Et=0,Ot=bt.length;Et<Ot;Et++){let Bt=i.get(bt[Et]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&Lt(k)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Et=0;Et<bt.length;Et++){let Ot=bt[Et];J.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Et]);let Bt=r.convert(Ot.format,Ot.colorSpace),Tt=r.convert(Ot.type),O=S(Ot.internalFormat,Bt,Tt,Ot.colorSpace,k.isXRRenderTarget===!0),R=se(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,R,O,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,J.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(J.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),St(n.TEXTURE_CUBE_MAP,P);for(let Et=0;Et<6;Et++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ot=0;Ot<P.mipmaps.length;Ot++)_t(J.__webglFramebuffer[Et][Ot],k,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot);else _t(J.__webglFramebuffer[Et],k,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(P)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Et=0,Ot=bt.length;Et<Ot;Et++){let Bt=bt[Et],Tt=i.get(Bt),O=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(O=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Tt.__webglTexture),St(O,Bt),_t(J.__webglFramebuffer,k,Bt,n.COLOR_ATTACHMENT0+Et,O,0),g(Bt)&&d(O)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Et=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,rt.__webglTexture),St(Et,P),P.mipmaps&&P.mipmaps.length>0)for(let Ot=0;Ot<P.mipmaps.length;Ot++)_t(J.__webglFramebuffer[Ot],k,P,n.COLOR_ATTACHMENT0,Et,Ot);else _t(J.__webglFramebuffer,k,P,n.COLOR_ATTACHMENT0,Et,0);g(P)&&d(Et),e.unbindTexture()}k.depthBuffer&&lt(k)}function vt(k){let P=k.textures;for(let J=0,rt=P.length;J<rt;J++){let bt=P[J];if(g(bt)){let ut=b(k),Ht=i.get(bt).__webglTexture;e.bindTexture(ut,Ht),d(ut),e.unbindTexture()}}}let wt=[],Dt=[];function Pt(k){if(k.samples>0){if(Lt(k)===!1){let P=k.textures,J=k.width,rt=k.height,bt=n.COLOR_BUFFER_BIT,ut=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(k),Et=P.length>1;if(Et)for(let Bt=0;Bt<P.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Ot=k.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Bt=0;Bt<P.length;Bt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Bt]);let Tt=i.get(P[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,J,rt,0,0,J,rt,bt,n.NEAREST),c===!0&&(wt.length=0,Dt.length=0,wt.push(n.COLOR_ATTACHMENT0+Bt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(wt.push(ut),Dt.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Bt=0;Bt<P.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Bt]);let Tt=i.get(P[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let P=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function se(k){return Math.min(s.maxSamples,k.samples)}function Lt(k){let P=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Yt(k){let P=o.render.frame;h.get(k)!==P&&(h.set(k,P),k.update())}function ee(k,P){let J=k.colorSpace,rt=k.format,bt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==ss&&J!==qn&&(xe.getTransfer(J)===Se?(rt!==Ln||bt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function ae(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=C,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=mt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Lt}function d_(n,t){function e(i,s=qn){let r,o=xe.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nu)return n.BYTE;if(i===iu)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===Hs)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===En)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===ou)return n.RGB;if(i===Ln)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===go)return n.DEPTH_STENCIL;if(i===xo)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===au)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===va)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===oc||i===ac||i===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===hc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_a||i===Ec||i===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_a)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===Rc||i===Cc||i===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Nc=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Nc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends rs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,m=null,x=new Iu,g={},d=e.getContextAttributes(),b=null,S=null,y=[],E=[],T=new Gt,I=null,A=new xn;A.viewport=new Oe;let _=new xn;_.viewport=new Oe;let w=[A,_],U=new zl,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let st=y[at];return st===void 0&&(st=new co,y[at]=st),st.getTargetRaySpace()},this.getControllerGrip=function(at){let st=y[at];return st===void 0&&(st=new co,y[at]=st),st.getGripSpace()},this.getHand=function(at){let st=y[at];return st===void 0&&(st=new co,y[at]=st),st.getHandSpace()};function W(at){let st=E.indexOf(at.inputSource);if(st===-1)return;let dt=y[st];dt!==void 0&&(dt.update(at.inputSource,at.frame,l||o),dt.dispatchEvent({type:at.type,data:at.inputSource}))}function Q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Y);for(let at=0;at<y.length;at++){let st=E[at];st!==null&&(E[at]=null,y[at].disconnect(st))}C=null,B=null,x.reset();for(let at in g)delete g[at];t.setRenderTarget(b),p=null,f=null,u=null,s=null,S=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Y),d.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,_t=null,ft=null;d.depth&&(ft=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=d.stencil?go:oo,_t=d.stencil?mo:Hs);let Ut={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ei(f.textureWidth,f.textureHeight,{format:Ln,type:Xn,depthTexture:new cr(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let dt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ei(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(at){for(let st=0;st<at.removed.length;st++){let dt=at.removed[st],_t=E.indexOf(dt);_t>=0&&(E[_t]=null,y[_t].disconnect(dt))}for(let st=0;st<at.added.length;st++){let dt=at.added[st],_t=E.indexOf(dt);if(_t===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=E.length){E.push(dt),_t=Ut;break}else if(E[Ut]===null){E[Ut]=dt,_t=Ut;break}if(_t===-1)break}let ft=y[_t];ft&&ft.connect(dt)}}let $=new q,G=new q;function nt(at,st,dt){$.setFromMatrixPosition(st.matrixWorld),G.setFromMatrixPosition(dt.matrixWorld);let _t=$.distanceTo(G),ft=st.projectionMatrix.elements,Ut=dt.projectionMatrix.elements,lt=ft[14]/(ft[10]-1),mt=ft[14]/(ft[10]+1),z=(ft[9]+1)/ft[5],vt=(ft[9]-1)/ft[5],wt=(ft[8]-1)/ft[0],Dt=(Ut[8]+1)/Ut[0],Pt=lt*wt,se=lt*Dt,Lt=_t/(-wt+Dt),Yt=Lt*-wt;if(st.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Yt),at.translateZ(Lt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),ft[10]===-1)at.projectionMatrix.copy(st.projectionMatrix),at.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ee=lt+Lt,ae=mt+Lt,k=Pt-Yt,P=se+(_t-Yt),J=z*mt/ae*ee,rt=vt*mt/ae*ee;at.projectionMatrix.makePerspective(k,P,J,rt,ee,ae),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function it(at,st){st===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(st.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let st=at.near,dt=at.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),U.near=_.near=A.near=st,U.far=_.far=A.far=dt,(C!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,B=U.far),U.layers.mask=at.layers.mask|6,A.layers.mask=U.layers.mask&3,_.layers.mask=U.layers.mask&5;let _t=at.parent,ft=U.cameras;it(U,_t);for(let Ut=0;Ut<ft.length;Ut++)it(ft[Ut],_t);ft.length===2?nt(U,A,_):U.projectionMatrix.copy(A.projectionMatrix),Mt(at,U,_t)};function Mt(at,st,dt){dt===null?at.matrix.copy(st.matrixWorld):(at.matrix.copy(dt.matrixWorld),at.matrix.invert(),at.matrix.multiply(st.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(st.projectionMatrix),at.projectionMatrixInverse.copy(st.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=ao*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(at){c=at,f!==null&&(f.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(at){return g[at]};let St=null;function It(at,st){if(h=st.getViewerPose(l||o),m=st,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let _t=!1;dt.length!==U.cameras.length&&(U.cameras.length=0,_t=!0);for(let mt=0;mt<dt.length;mt++){let z=dt[mt],vt=null;if(p!==null)vt=p.getViewport(z);else{let Dt=u.getViewSubImage(f,z);vt=Dt.viewport,mt===0&&(t.setRenderTargetTextures(S,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(S))}let wt=w[mt];wt===void 0&&(wt=new xn,wt.layers.enable(mt),wt.viewport=new Oe,w[mt]=wt),wt.matrix.fromArray(z.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(z.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(vt.x,vt.y,vt.width,vt.height),mt===0&&(U.matrix.copy(wt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),_t===!0&&U.cameras.push(wt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let mt=u.getDepthInformation(dt[0]);mt&&mt.isValid&&mt.texture&&x.init(mt,s.renderState)}if(ft&&ft.includes("camera-access")&&(t.state.unbindTexture(),u))for(let mt=0;mt<dt.length;mt++){let z=dt[mt].camera;if(z){let vt=g[z];vt||(vt=new Nc,g[z]=vt);let wt=u.getCameraImage(z);vt.sourceTexture=wt}}}for(let dt=0;dt<y.length;dt++){let _t=E[dt],ft=y[dt];_t!==null&&ft!==void 0&&ft.update(_t,st,l||o)}St&&St(at,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let Ft=new cp;Ft.setAnimationLoop(It),this.setAnimationLoop=function(at){St=at},this.dispose=function(){}}},vr=new Pn,m_=new Re;function g_(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,fu(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,b,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,b,S):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===hn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===hn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let b=t.get(d),S=b.envMap,y=b.envMapRotation;S&&(g.envMap.value=S,vr.copy(y),vr.x*=-1,vr.y*=-1,vr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),g.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(vr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,b,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let b=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let y=S.program;i.uniformBlockBinding(b,y)}function l(b,S){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(b,E);let T=t.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function h(b){let S=u();b.__bindingPointIndex=S;let y=n.createBuffer(),E=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=s[b.id],y=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,I=y.length;T<I;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,w=A.length;_<w;_++){let U=A[_];if(p(U,T,_,E)===!0){let C=U.__offset,B=Array.isArray(U.value)?U.value:[U.value],W=0;for(let Q=0;Q<B.length;Q++){let Y=B[Q],$=x(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,C+W,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,W),W+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,S,y,E){let T=b.value,I=S+"_"+y;if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:E[I]=T.clone(),!0;{let A=E[I];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[I]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(b){let S=b.uniforms,y=0,E=16;for(let I=0,A=S.length;I<A;I++){let _=Array.isArray(S[I])?S[I]:[S[I]];for(let w=0,U=_.length;w<U;w++){let C=_[w],B=Array.isArray(C.value)?C.value:[C.value];for(let W=0,Q=B.length;W<Q;W++){let Y=B[W],$=x(Y),G=y%E,nt=G%$.boundary,it=G+nt;y+=nt,it!==0&&E-it<$.storage&&(y+=E-it),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=$.storage}}}let T=y%E;return T>0&&(y+=E-T),b.__size=y,b.__cache={},this}function x(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){let S=b.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Fc=class{constructor(t={}){let{canvas:e=Nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=He;let T=0,I=0,A=null,_=-1,w=null,U=new Oe,C=new Oe,B=null,W=new Zt(0),Q=0,Y=e.width,$=e.height,G=1,nt=null,it=null,Mt=new Oe(0,0,Y,$),St=new Oe(0,0,Y,$),It=!1,Ft=new uo,at=!1,st=!1,dt=new Re,_t=new q,ft=new Oe,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function mt(){return A===null?G:1}let z=i;function vt(N,j){return e.getContext(N,j)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"179"}`),e.addEventListener("webglcontextlost",v,!1),e.addEventListener("webglcontextrestored",M,!1),e.addEventListener("webglcontextcreationerror",L,!1),z===null){let j="webgl2";if(z=vt(j,N),z===null)throw vt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let wt,Dt,Pt,se,Lt,Yt,ee,ae,k,P,J,rt,bt,ut,Ht,Et,Ot,Bt,Tt,O,R,F,H,X;function D(){wt=new Nx(z),wt.init(),F=new d_(z,wt),Dt=new Rx(z,wt,t,F),Pt=new h_(z,wt),Dt.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),se=new Ox(z),Lt=new Kv,Yt=new u_(z,wt,Pt,Lt,Dt,F,se),ee=new Ix(y),ae=new Ux(y),k=new Wm(z),H=new Ex(z,k),P=new Fx(z,k,se,H),J=new kx(z,P,k,se),Tt=new zx(z,Dt,Yt),Et=new Cx(Lt),rt=new Jv(y,ee,ae,wt,Dt,H,Et),bt=new g_(y,Lt),ut=new jv,Ht=new r_(wt),Bt=new Tx(y,ee,ae,Pt,J,p,c),Ot=new l_(y,J,Dt),X=new x_(z,se,Dt,Pt),O=new Ax(z,wt,se),R=new Bx(z,wt,se),se.programs=rt.programs,y.capabilities=Dt,y.extensions=wt,y.properties=Lt,y.renderLists=ut,y.shadowMap=Ot,y.state=Pt,y.info=se}D();let Z=new Pu(y,z);this.xr=Z,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=wt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=wt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(N){N!==void 0&&(G=N,this.setSize(Y,$,!1))},this.getSize=function(N){return N.set(Y,$)},this.setSize=function(N,j,ct=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=N,$=j,e.width=Math.floor(N*G),e.height=Math.floor(j*G),ct===!0&&(e.style.width=N+"px",e.style.height=j+"px"),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(Y*G,$*G).floor()},this.setDrawingBufferSize=function(N,j,ct){Y=N,$=j,G=ct,e.width=Math.floor(N*ct),e.height=Math.floor(j*ct),this.setViewport(0,0,N,j)},this.getCurrentViewport=function(N){return N.copy(U)},this.getViewport=function(N){return N.copy(Mt)},this.setViewport=function(N,j,ct,ht){N.isVector4?Mt.set(N.x,N.y,N.z,N.w):Mt.set(N,j,ct,ht),Pt.viewport(U.copy(Mt).multiplyScalar(G).round())},this.getScissor=function(N){return N.copy(St)},this.setScissor=function(N,j,ct,ht){N.isVector4?St.set(N.x,N.y,N.z,N.w):St.set(N,j,ct,ht),Pt.scissor(C.copy(St).multiplyScalar(G).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(N){Pt.setScissorTest(It=N)},this.setOpaqueSort=function(N){nt=N},this.setTransparentSort=function(N){it=N},this.getClearColor=function(N){return N.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,ct=!0){let ht=0;if(N){let tt=!1;if(A!==null){let At=A.texture.format;tt=At===sc||At===ic||At===nc}if(tt){let At=A.texture.type,Vt=At===Xn||At===Hs||At===po||At===mo||At===tc||At===ec,$t=Bt.getClearColor(),Wt=Bt.getClearAlpha(),te=$t.r,ne=$t.g,Jt=$t.b;Vt?(m[0]=te,m[1]=ne,m[2]=Jt,m[3]=Wt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=te,x[1]=ne,x[2]=Jt,x[3]=Wt,z.clearBufferiv(z.COLOR,0,x))}else ht|=z.COLOR_BUFFER_BIT}j&&(ht|=z.DEPTH_BUFFER_BIT),ct&&(ht|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",v,!1),e.removeEventListener("webglcontextrestored",M,!1),e.removeEventListener("webglcontextcreationerror",L,!1),Bt.dispose(),ut.dispose(),Ht.dispose(),Lt.dispose(),ee.dispose(),ae.dispose(),J.dispose(),H.dispose(),X.dispose(),rt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",xt),Z.removeEventListener("sessionend",yt),kt.stop()};function v(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function M(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let N=se.autoReset,j=Ot.enabled,ct=Ot.autoUpdate,ht=Ot.needsUpdate,tt=Ot.type;D(),se.autoReset=N,Ot.enabled=j,Ot.autoUpdate=ct,Ot.needsUpdate=ht,Ot.type=tt}function L(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function V(N){let j=N.target;j.removeEventListener("dispose",V),et(j)}function et(N){K(N),Lt.remove(N)}function K(N){let j=Lt.get(N).programs;j!==void 0&&(j.forEach(function(ct){rt.releaseProgram(ct)}),N.isShaderMaterial&&rt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,ct,ht,tt,At){j===null&&(j=Ut);let Vt=tt.isMesh&&tt.matrixWorld.determinant()<0,$t=Na(N,j,ct,ht,tt);Pt.setMaterial(ht,Vt);let Wt=ct.index,te=1;if(ht.wireframe===!0){if(Wt=P.getWireframeAttribute(ct),Wt===void 0)return;te=2}let ne=ct.drawRange,Jt=ct.attributes.position,de=ne.start*te,Te=(ne.start+ne.count)*te;At!==null&&(de=Math.max(de,At.start*te),Te=Math.min(Te,(At.start+At.count)*te)),Wt!==null?(de=Math.max(de,0),Te=Math.min(Te,Wt.count)):Jt!=null&&(de=Math.max(de,0),Te=Math.min(Te,Jt.count));let Ve=Te-de;if(Ve<0||Ve===1/0)return;H.setup(tt,ht,$t,ct,Wt);let Pe,Ae=O;if(Wt!==null&&(Pe=k.get(Wt),Ae=R,Ae.setIndex(Pe)),tt.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*mt()),Ae.setMode(z.LINES)):Ae.setMode(z.TRIANGLES);else if(tt.isLine){let Qt=ht.linewidth;Qt===void 0&&(Qt=1),Pt.setLineWidth(Qt*mt()),tt.isLineSegments?Ae.setMode(z.LINES):tt.isLineLoop?Ae.setMode(z.LINE_LOOP):Ae.setMode(z.LINE_STRIP)}else tt.isPoints?Ae.setMode(z.POINTS):tt.isSprite&&Ae.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Qt=tt._multiDrawStarts,Fe=tt._multiDrawCounts,_e=tt._multiDrawCount,zn=Wt?k.get(Wt).bytesPerElement:1,Or=Lt.get(ht).currentProgram.getUniforms();for(let kn=0;kn<_e;kn++)Or.setValue(z,"_gl_DrawID",kn),Ae.render(Qt[kn]/zn,Fe[kn])}else if(tt.isInstancedMesh)Ae.renderInstances(de,Ve,tt.count);else if(ct.isInstancedBufferGeometry){let Qt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Fe=Math.min(ct.instanceCount,Qt);Ae.renderInstances(de,Ve,Fe)}else Ae.render(de,Ve)};function pt(N,j,ct){N.transparent===!0&&N.side===Ce&&N.forceSinglePass===!1?(N.side=hn,N.needsUpdate=!0,Ii(N,j,ct),N.side=is,N.needsUpdate=!0,Ii(N,j,ct),N.side=Ce):Ii(N,j,ct)}this.compile=function(N,j,ct=null){ct===null&&(ct=N),d=Ht.get(ct),d.init(j),S.push(d),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),N!==ct&&N.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();let ht=new Set;return N.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let At=tt.material;if(At)if(Array.isArray(At))for(let Vt=0;Vt<At.length;Vt++){let $t=At[Vt];pt($t,ct,tt),ht.add($t)}else pt(At,ct,tt),ht.add(At)}),d=S.pop(),ht},this.compileAsync=function(N,j,ct=null){let ht=this.compile(N,j,ct);return new Promise(tt=>{function At(){if(ht.forEach(function(Vt){Lt.get(Vt).currentProgram.isReady()&&ht.delete(Vt)}),ht.size===0){tt(N);return}setTimeout(At,10)}wt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ot=null;function gt(N){ot&&ot(N)}function xt(){kt.stop()}function yt(){kt.start()}let kt=new cp;kt.setAnimationLoop(gt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(N){ot=N,Z.setAnimationLoop(N),N===null?kt.stop():kt.start()},Z.addEventListener("sessionstart",xt),Z.addEventListener("sessionend",yt),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(j),j=Z.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,j,A),d=Ht.get(N,S.length),d.init(j),S.push(d),dt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Ft.setFromProjectionMatrix(dt,vi,j.reversedDepth),st=this.localClippingEnabled,at=Et.init(this.clippingPlanes,st),g=ut.get(N,b.length),g.init(),b.push(g),Z.enabled===!0&&Z.isPresenting===!0){let At=y.xr.getDepthSensingMesh();At!==null&&ce(At,j,-1/0,y.sortObjects)}ce(N,j,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(nt,it),lt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,lt&&Bt.addToRenderList(g,N),this.info.render.frame++,at===!0&&Et.beginShadows();let ct=d.state.shadowsArray;Ot.render(ct,N,j),at===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=g.opaque,tt=g.transmissive;if(d.setupLights(),j.isArrayCamera){let At=j.cameras;if(tt.length>0)for(let Vt=0,$t=At.length;Vt<$t;Vt++){let Wt=At[Vt];Me(ht,tt,N,Wt)}lt&&Bt.render(N);for(let Vt=0,$t=At.length;Vt<$t;Vt++){let Wt=At[Vt];be(g,N,Wt,Wt.viewport)}}else tt.length>0&&Me(ht,tt,N,j),lt&&Bt.render(N),be(g,N,j);A!==null&&I===0&&(Yt.updateMultisampleRenderTarget(A),Yt.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(y,N,j),H.resetDefaultState(),_=-1,w=null,S.pop(),S.length>0?(d=S[S.length-1],at===!0&&Et.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ce(N,j,ct,ht){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)ct=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)d.pushLight(N),N.castShadow&&d.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Ft.intersectsSprite(N)){ht&&ft.setFromMatrixPosition(N.matrixWorld).applyMatrix4(dt);let Vt=J.update(N),$t=N.material;$t.visible&&g.push(N,Vt,$t,ct,ft.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Ft.intersectsObject(N))){let Vt=J.update(N),$t=N.material;if(ht&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ft.copy(N.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),ft.copy(Vt.boundingSphere.center)),ft.applyMatrix4(N.matrixWorld).applyMatrix4(dt)),Array.isArray($t)){let Wt=Vt.groups;for(let te=0,ne=Wt.length;te<ne;te++){let Jt=Wt[te],de=$t[Jt.materialIndex];de&&de.visible&&g.push(N,Vt,de,ct,ft.z,Jt)}}else $t.visible&&g.push(N,Vt,$t,ct,ft.z,null)}}let At=N.children;for(let Vt=0,$t=At.length;Vt<$t;Vt++)ce(At[Vt],j,ct,ht)}function be(N,j,ct,ht){let tt=N.opaque,At=N.transmissive,Vt=N.transparent;d.setupLightsView(ct),at===!0&&Et.setGlobalState(y.clippingPlanes,ct),ht&&Pt.viewport(U.copy(ht)),tt.length>0&&ke(tt,j,ct),At.length>0&&ke(At,j,ct),Vt.length>0&&ke(Vt,j,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Me(N,j,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ht.id]===void 0&&(d.state.transmissionRenderTarget[ht.id]=new ei(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?En:Xn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let At=d.state.transmissionRenderTarget[ht.id],Vt=ht.viewport||U;At.setSize(Vt.z*y.transmissionResolutionScale,Vt.w*y.transmissionResolutionScale);let $t=y.getRenderTarget(),Wt=y.getActiveCubeFace(),te=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(W),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Bt.render(ct);let ne=y.toneMapping;y.toneMapping=us;let Jt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),d.setupLightsView(ht),at===!0&&Et.setGlobalState(y.clippingPlanes,ht),ke(N,ct,ht),Yt.updateMultisampleRenderTarget(At),Yt.updateRenderTargetMipmap(At),wt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Te=0,Ve=j.length;Te<Ve;Te++){let Pe=j[Te],Ae=Pe.object,Qt=Pe.geometry,Fe=Pe.material,_e=Pe.group;if(Fe.side===Ce&&Ae.layers.test(ht.layers)){let zn=Fe.side;Fe.side=hn,Fe.needsUpdate=!0,yn(Ae,ct,ht,Qt,Fe,_e),Fe.side=zn,Fe.needsUpdate=!0,de=!0}}de===!0&&(Yt.updateMultisampleRenderTarget(At),Yt.updateRenderTargetMipmap(At))}y.setRenderTarget($t,Wt,te),y.setClearColor(W,Q),Jt!==void 0&&(ht.viewport=Jt),y.toneMapping=ne}function ke(N,j,ct){let ht=j.isScene===!0?j.overrideMaterial:null;for(let tt=0,At=N.length;tt<At;tt++){let Vt=N[tt],$t=Vt.object,Wt=Vt.geometry,te=Vt.group,ne=Vt.material;ne.allowOverride===!0&&ht!==null&&(ne=ht),$t.layers.test(ct.layers)&&yn($t,j,ct,Wt,ne,te)}}function yn(N,j,ct,ht,tt,At){N.onBeforeRender(y,j,ct,ht,tt,At),N.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),tt.onBeforeRender(y,j,ct,ht,N,At),tt.transparent===!0&&tt.side===Ce&&tt.forceSinglePass===!1?(tt.side=hn,tt.needsUpdate=!0,y.renderBufferDirect(ct,j,ht,tt,N,At),tt.side=is,tt.needsUpdate=!0,y.renderBufferDirect(ct,j,ht,tt,N,At),tt.side=Ce):y.renderBufferDirect(ct,j,ht,tt,N,At),N.onAfterRender(y,j,ct,ht,tt,At)}function Ii(N,j,ct){j.isScene!==!0&&(j=Ut);let ht=Lt.get(N),tt=d.state.lights,At=d.state.shadowsArray,Vt=tt.state.version,$t=rt.getParameters(N,tt.state,At,j,ct),Wt=rt.getProgramCacheKey($t),te=ht.programs;ht.environment=N.isMeshStandardMaterial?j.environment:null,ht.fog=j.fog,ht.envMap=(N.isMeshStandardMaterial?ae:ee).get(N.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,te===void 0&&(N.addEventListener("dispose",V),te=new Map,ht.programs=te);let ne=te.get(Wt);if(ne!==void 0){if(ht.currentProgram===ne&&ht.lightsStateVersion===Vt)return Lo(N,$t),ne}else $t.uniforms=rt.getUniforms(N),N.onBeforeCompile($t,y),ne=rt.acquireProgram($t,Wt),te.set(Wt,ne),ht.uniforms=$t.uniforms;let Jt=ht.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Jt.clippingPlanes=Et.uniform),Lo(N,$t),ht.needsLights=Br(N),ht.lightsStateVersion=Vt,ht.needsLights&&(Jt.ambientLightColor.value=tt.state.ambient,Jt.lightProbe.value=tt.state.probe,Jt.directionalLights.value=tt.state.directional,Jt.directionalLightShadows.value=tt.state.directionalShadow,Jt.spotLights.value=tt.state.spot,Jt.spotLightShadows.value=tt.state.spotShadow,Jt.rectAreaLights.value=tt.state.rectArea,Jt.ltc_1.value=tt.state.rectAreaLTC1,Jt.ltc_2.value=tt.state.rectAreaLTC2,Jt.pointLights.value=tt.state.point,Jt.pointLightShadows.value=tt.state.pointShadow,Jt.hemisphereLights.value=tt.state.hemi,Jt.directionalShadowMap.value=tt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Jt.spotShadowMap.value=tt.state.spotShadowMap,Jt.spotLightMatrix.value=tt.state.spotLightMatrix,Jt.spotLightMap.value=tt.state.spotLightMap,Jt.pointShadowMap.value=tt.state.pointShadowMap,Jt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=ne,ht.uniformsList=null,ne}function Kn(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Mo.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function Lo(N,j){let ct=Lt.get(N);ct.outputColorSpace=j.outputColorSpace,ct.batching=j.batching,ct.batchingColor=j.batchingColor,ct.instancing=j.instancing,ct.instancingColor=j.instancingColor,ct.instancingMorph=j.instancingMorph,ct.skinning=j.skinning,ct.morphTargets=j.morphTargets,ct.morphNormals=j.morphNormals,ct.morphColors=j.morphColors,ct.morphTargetsCount=j.morphTargetsCount,ct.numClippingPlanes=j.numClippingPlanes,ct.numIntersection=j.numClipIntersection,ct.vertexAlphas=j.vertexAlphas,ct.vertexTangents=j.vertexTangents,ct.toneMapping=j.toneMapping}function Na(N,j,ct,ht,tt){j.isScene!==!0&&(j=Ut),Yt.resetTextureUnits();let At=j.fog,Vt=ht.isMeshStandardMaterial?j.environment:null,$t=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ss,Wt=(ht.isMeshStandardMaterial?ae:ee).get(ht.envMap||Vt),te=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ne=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Jt=!!ct.morphAttributes.position,de=!!ct.morphAttributes.normal,Te=!!ct.morphAttributes.color,Ve=us;ht.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ve=y.toneMapping);let Pe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ae=Pe!==void 0?Pe.length:0,Qt=Lt.get(ht),Fe=d.state.lights;if(at===!0&&(st===!0||N!==w)){let Mn=N===w&&ht.id===_;Et.setState(ht,N,Mn)}let _e=!1;ht.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Fe.state.version||Qt.outputColorSpace!==$t||tt.isBatchedMesh&&Qt.batching===!1||!tt.isBatchedMesh&&Qt.batching===!0||tt.isBatchedMesh&&Qt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Qt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Qt.instancing===!1||!tt.isInstancedMesh&&Qt.instancing===!0||tt.isSkinnedMesh&&Qt.skinning===!1||!tt.isSkinnedMesh&&Qt.skinning===!0||tt.isInstancedMesh&&Qt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Qt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Qt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Qt.instancingMorph===!1&&tt.morphTexture!==null||Qt.envMap!==Wt||ht.fog===!0&&Qt.fog!==At||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Et.numPlanes||Qt.numIntersection!==Et.numIntersection)||Qt.vertexAlphas!==te||Qt.vertexTangents!==ne||Qt.morphTargets!==Jt||Qt.morphNormals!==de||Qt.morphColors!==Te||Qt.toneMapping!==Ve||Qt.morphTargetsCount!==Ae)&&(_e=!0):(_e=!0,Qt.__version=ht.version);let zn=Qt.currentProgram;_e===!0&&(zn=Ii(ht,j,tt));let Or=!1,kn=!1,Do=!1,Be=zn.getUniforms(),Qn=Qt.uniforms;if(Pt.useProgram(zn.program)&&(Or=!0,kn=!0,Do=!0),ht.id!==_&&(_=ht.id,kn=!0),Or||w!==N){Pt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Be.setValue(z,"projectionMatrix",N.projectionMatrix),Be.setValue(z,"viewMatrix",N.matrixWorldInverse);let Rn=Be.map.cameraPosition;Rn!==void 0&&Rn.setValue(z,_t.setFromMatrixPosition(N.matrixWorld)),Dt.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Be.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,kn=!0,Do=!0)}if(tt.isSkinnedMesh){Be.setOptional(z,tt,"bindMatrix"),Be.setOptional(z,tt,"bindMatrixInverse");let Mn=tt.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Be.setValue(z,"boneTexture",Mn.boneTexture,Yt))}tt.isBatchedMesh&&(Be.setOptional(z,tt,"batchingTexture"),Be.setValue(z,"batchingTexture",tt._matricesTexture,Yt),Be.setOptional(z,tt,"batchingIdTexture"),Be.setValue(z,"batchingIdTexture",tt._indirectTexture,Yt),Be.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Be.setValue(z,"batchingColorTexture",tt._colorsTexture,Yt));let jn=ct.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&Tt.update(tt,ct,zn),(kn||Qt.receiveShadow!==tt.receiveShadow)&&(Qt.receiveShadow=tt.receiveShadow,Be.setValue(z,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Qn.envMap.value=Wt,Qn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&j.environment!==null&&(Qn.envMapIntensity.value=j.environmentIntensity),kn&&(Be.setValue(z,"toneMappingExposure",y.toneMappingExposure),Qt.needsLights&&uh(Qn,Do),At&&ht.fog===!0&&bt.refreshFogUniforms(Qn,At),bt.refreshMaterialUniforms(Qn,ht,G,$,d.state.transmissionRenderTarget[N.id]),Mo.upload(z,Kn(Qt),Qn,Yt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Mo.upload(z,Kn(Qt),Qn,Yt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Be.setValue(z,"center",tt.center),Be.setValue(z,"modelViewMatrix",tt.modelViewMatrix),Be.setValue(z,"normalMatrix",tt.normalMatrix),Be.setValue(z,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Mn=ht.uniformsGroups;for(let Rn=0,dh=Mn.length;Rn<dh;Rn++){let Qs=Mn[Rn];X.update(Qs,zn),X.bind(Qs,zn)}}return zn}function uh(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function Br(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,j,ct){let ht=Lt.get(N);ht.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Lt.get(N.texture).__webglTexture=j,Lt.get(N.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ct,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let ct=Lt.get(N);ct.__webglFramebuffer=j,ct.__useDefaultFramebuffer=j===void 0};let pi=z.createFramebuffer();this.setRenderTarget=function(N,j=0,ct=0){A=N,T=j,I=ct;let ht=!0,tt=null,At=!1,Vt=!1;if(N){let Wt=Lt.get(N);if(Wt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(z.FRAMEBUFFER,null),ht=!1;else if(Wt.__webglFramebuffer===void 0)Yt.setupRenderTarget(N);else if(Wt.__hasExternalTextures)Yt.rebindTextures(N,Lt.get(N.texture).__webglTexture,Lt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Jt=N.depthTexture;if(Wt.__boundDepthTexture!==Jt){if(Jt!==null&&Lt.has(Jt)&&(N.width!==Jt.image.width||N.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(N)}}let te=N.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Vt=!0);let ne=Lt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ne[j])?tt=ne[j][ct]:tt=ne[j],At=!0):N.samples>0&&Yt.useMultisampledRTT(N)===!1?tt=Lt.get(N).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[ct]:tt=ne,U.copy(N.viewport),C.copy(N.scissor),B=N.scissorTest}else U.copy(Mt).multiplyScalar(G).floor(),C.copy(St).multiplyScalar(G).floor(),B=It;if(ct!==0&&(tt=pi),Pt.bindFramebuffer(z.FRAMEBUFFER,tt)&&ht&&Pt.drawBuffers(N,tt),Pt.viewport(U),Pt.scissor(C),Pt.setScissorTest(B),At){let Wt=Lt.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Wt.__webglTexture,ct)}else if(Vt){let Wt=j;for(let te=0;te<N.textures.length;te++){let ne=Lt.get(N.textures[te]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+te,ne.__webglTexture,ct,Wt)}}else if(N!==null&&ct!==0){let Wt=Lt.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wt.__webglTexture,ct)}_=-1},this.readRenderTargetPixels=function(N,j,ct,ht,tt,At,Vt,$t=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Lt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Vt!==void 0&&(Wt=Wt[Vt]),Wt){Pt.bindFramebuffer(z.FRAMEBUFFER,Wt);try{let te=N.textures[$t],ne=te.format,Jt=te.type;if(!Dt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-ht&&ct>=0&&ct<=N.height-tt&&(N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+$t),z.readPixels(j,ct,ht,tt,F.convert(ne),F.convert(Jt),At))}finally{let te=A!==null?Lt.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(N,j,ct,ht,tt,At,Vt,$t=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Lt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Vt!==void 0&&(Wt=Wt[Vt]),Wt)if(j>=0&&j<=N.width-ht&&ct>=0&&ct<=N.height-tt){Pt.bindFramebuffer(z.FRAMEBUFFER,Wt);let te=N.textures[$t],ne=te.format,Jt=te.type;if(!Dt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,de),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+$t),z.readPixels(j,ct,ht,tt,F.convert(ne),F.convert(Jt),0);let Te=A!==null?Lt.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,Te);let Ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ff(z,Ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,de),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.deleteBuffer(de),z.deleteSync(Ve),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,ct=0){let ht=Math.pow(2,-ct),tt=Math.floor(N.image.width*ht),At=Math.floor(N.image.height*ht),Vt=j!==null?j.x:0,$t=j!==null?j.y:0;Yt.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,ct,0,0,Vt,$t,tt,At),Pt.unbindTexture()};let Fa=z.createFramebuffer(),Ba=z.createFramebuffer();this.copyTextureToTexture=function(N,j,ct=null,ht=null,tt=0,At=null){At===null&&(tt!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=tt,tt=0):At=0);let Vt,$t,Wt,te,ne,Jt,de,Te,Ve,Pe=N.isCompressedTexture?N.mipmaps[At]:N.image;if(ct!==null)Vt=ct.max.x-ct.min.x,$t=ct.max.y-ct.min.y,Wt=ct.isBox3?ct.max.z-ct.min.z:1,te=ct.min.x,ne=ct.min.y,Jt=ct.isBox3?ct.min.z:0;else{let jn=Math.pow(2,-tt);Vt=Math.floor(Pe.width*jn),$t=Math.floor(Pe.height*jn),N.isDataArrayTexture?Wt=Pe.depth:N.isData3DTexture?Wt=Math.floor(Pe.depth*jn):Wt=1,te=0,ne=0,Jt=0}ht!==null?(de=ht.x,Te=ht.y,Ve=ht.z):(de=0,Te=0,Ve=0);let Ae=F.convert(j.format),Qt=F.convert(j.type),Fe;j.isData3DTexture?(Yt.setTexture3D(j,0),Fe=z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Yt.setTexture2DArray(j,0),Fe=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(j,0),Fe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);let _e=z.getParameter(z.UNPACK_ROW_LENGTH),zn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Or=z.getParameter(z.UNPACK_SKIP_PIXELS),kn=z.getParameter(z.UNPACK_SKIP_ROWS),Do=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,te),z.pixelStorei(z.UNPACK_SKIP_ROWS,ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Jt);let Be=N.isDataArrayTexture||N.isData3DTexture,Qn=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let jn=Lt.get(N),Mn=Lt.get(j),Rn=Lt.get(jn.__renderTarget),dh=Lt.get(Mn.__renderTarget);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,dh.__webglFramebuffer);for(let Qs=0;Qs<Wt;Qs++)Be&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,tt,Jt+Qs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(j).__webglTexture,At,Ve+Qs)),z.blitFramebuffer(te,ne,Vt,$t,de,Te,Vt,$t,z.DEPTH_BUFFER_BIT,z.NEAREST);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||N.isRenderTargetTexture||Lt.has(N)){let jn=Lt.get(N),Mn=Lt.get(j);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,Fa),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ba);for(let Rn=0;Rn<Wt;Rn++)Be?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jn.__webglTexture,tt,Jt+Rn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jn.__webglTexture,tt),Qn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,At,Ve+Rn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,At),tt!==0?z.blitFramebuffer(te,ne,Vt,$t,de,Te,Vt,$t,z.COLOR_BUFFER_BIT,z.NEAREST):Qn?z.copyTexSubImage3D(Fe,At,de,Te,Ve+Rn,te,ne,Vt,$t):z.copyTexSubImage2D(Fe,At,de,Te,te,ne,Vt,$t);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Qn?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Fe,At,de,Te,Ve,Vt,$t,Wt,Ae,Qt,Pe.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,At,de,Te,Ve,Vt,$t,Wt,Ae,Pe.data):z.texSubImage3D(Fe,At,de,Te,Ve,Vt,$t,Wt,Ae,Qt,Pe):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,de,Te,Vt,$t,Ae,Qt,Pe.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,de,Te,Pe.width,Pe.height,Ae,Pe.data):z.texSubImage2D(z.TEXTURE_2D,At,de,Te,Vt,$t,Ae,Qt,Pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Or),z.pixelStorei(z.UNPACK_SKIP_ROWS,kn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Do),At===0&&j.generateMipmaps&&z.generateMipmap(Fe),Pt.unbindTexture()},this.copyTextureToTexture3D=function(N,j,ct=null,ht=null,tt=0){return or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,j,ct,ht,tt)},this.initRenderTarget=function(N){Lt.get(N).__webglFramebuffer===void 0&&Yt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Yt.setTextureCube(N,0):N.isData3DTexture?Yt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Yt.setTexture2DArray(N,0):Yt.setTexture2D(N,0),Pt.unbindTexture()},this.resetState=function(){T=0,I=0,A=null,Pt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Du=new WeakMap,Oc=(n,t)=>{let e=n%t;return e<0?(e+t)%t:e||0};function Ws(n,t){let{length:e,points:i,step:s}=n;if(!i.length||!e)return null;t=Oc(t,e);let r=t/s,o=Math.min(Math.floor(r),i.length-1),a=i[o],c=i[(o+1)%i.length],l=r-o,h=a.tx+(c.tx-a.tx)*l,u=a.tz+(c.tz-a.tz)*l,f=Math.hypot(h,u)||1;return{x:a.x+(c.x-a.x)*l,z:a.z+(c.z-a.z)*l,tx:h/f,tz:u/f,s:t}}function pp(n){let t=n.length,e=Math.max(0,n.findIndex((s,r)=>s!==n[(r+t-1)%t])),i=[];for(let s=e;s<e+t;){let r=s,o=n[s%t];for(;s<e+t&&n[s%t]===o;)s++;i.push({start:r,end:s,value:o})}return i}function v_(n){let{length:t,points:e,step:i}=n,s=e.length,r=[],o=0;if(n.error||!t||!s)return{length:t,turns:r,longestStraight:o};let a=Math.max(1,Math.round(7.5/i)),c=e.map((h,u)=>{let f=0;for(let p=1-a;p<a;++p)f+=(a-Math.abs(p))*e[Oc(u+p,s)].k;return f/(a*a)}),l=c.map(h=>Math.abs(h)<1/85?0:Math.sign(h));for(let{start:h,end:u,value:f}of pp(l)){if(f||(u-h)*i>12)continue;let p=l[(h+s-1)%s];if(p===l[u%s])for(let m=h;m<u;++m)l[m%s]=p}for(let{start:h,end:u,value:f}of pp(l)){let p=(u-h)*i;if(!f){o=Math.max(o,p);continue}let m=(d,b)=>{let S=0;for(let y=d;y<b;++y)S+=c[y%s];return Math.abs(S)*i*180/Math.PI},x=m(h,u);if(x<22)continue;let g=u-h===s?4:Math.max(1,Math.round(Math.min(p/67,x/90)));for(let d=0;d<g;++d){let b=h+Math.round((u-h)*d/g),S=h+Math.round((u-h)*(d+1)/g),y=0,E=b;for(let A=b;A<S;++A){let _=(A-b+.5)/(S-b),w=Math.min(1,8*_,8*(1-_)),U=Math.abs(c[A%s])*(.1+_*(1-_))*w;U>y&&(y=U,E=A)}let T=e[E%s],I=E-E%s;r.push({s:T.s,x:T.x,z:T.z,start:(b-.5-I)*i,end:(S-.5-I)*i,direction:f>0?"right":"left",angle:m(b,S),radius:1/Math.abs(c[E%s])})}}return r.sort((h,u)=>h.s-u.s),r.forEach((h,u)=>{h.id=u+1,h.label="T"+String(h.id).padStart(2,"0")}),{length:t,turns:r,longestStraight:o}}function Mr(n){return Du.has(n)||Du.set(n,v_(n)),Du.get(n)}function zc({length:n,turns:t},e){if(!t.length)return null;let i=Oc(e,n),s=t.find(r=>r.s>=i)||t[0];return{turn:s,distance:Oc(s.s-i,n)}}function mp(n,t,e,i,s,r){let o=[],a=[],c=[],l=Math.max(2,Math.ceil((e-t)*5));for(let p=0;p<=l;p++){let m=p/l,x=Ws(n,t+(e-t)*m);for(let d of[i,s])o.push(x.x-d*x.tz,.014,x.z+d*x.tx);a.push(0,m,1,m);let g=2*p;p<l&&c.push(g,g+1,g+2,g+2,g+1,g+3)}let h=new Ee;h.setAttribute("position",new Kt(o,3)),h.setAttribute("uv",new Kt(a,2)),h.setIndex(c),h.computeVertexNormals();let u=new cn({map:r,transparent:!0,depthWrite:!1,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-1.8,polygonOffsetUnits:-1,opacity:.94}),f=new pe(h,u);return f.receiveShadow=!0,f}function gp(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new as(i);return s.colorSpace=He,s.anisotropy=8,s}function xp(n,t){let e=t.start+t.length,i=n.width/2-.27,s=t.turn.direction==="left"?-1:1,r=new ln,o=gp(1024,128,l=>{l.fillStyle="#101923",l.fillRect(0,0,1024,128),l.fillStyle="#e7ff69",l.fillRect(0,0,1024,12),l.fillRect(0,116,1024,12),l.fillStyle="#f2f4ef";for(let h=0;h<24;h++)l.fillRect(h*1024/24,20+h%2*44,1024/24,44)});r.add(mp(n,e-.36,e+.36,-i,i,o));let a=gp(256,512,l=>{l.fillStyle="#101923",l.fillRect(0,0,256,512),l.fillStyle="#ddff50",l.fillRect(0,0,256,17),l.fillRect(0,495,256,17),l.textAlign="center",l.font="italic 900 105px Arial",l.fillText(t.turn.label,124,238,220);for(let h of[300,392])l.beginPath(),l.moveTo(35,h+33),l.lineTo(128,h-13),l.lineTo(221,h+33),l.strokeStyle="#fafbf5",l.lineWidth=28,l.stroke()}),c=s*(i-.58);return r.add(mp(n,t.turn.s-1.65,t.turn.s+1.65,c-.52,c+.52,a)),r}var kc=class extends ha{constructor(t){super(t),this.type=En}parse(t){let o=function(A,_){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},u=function(A,_,w){_=_||1024;let C=A.pos,B=-1,W=0,Q="",Y=String.fromCharCode.apply(null,new Uint16Array(A.subarray(C,C+128)));for(;0>(B=Y.indexOf(`
`))&&W<_&&C<A.byteLength;)Q+=Y,W+=Y.length,C+=128,Y+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(C,C+128)));return-1<B?(w!==!1&&(A.pos+=W+B+1),Q+Y.slice(0,B)):!1},f=function(A){let _=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,W={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},Q,Y;for((A.pos>=A.byteLength||!(Q=u(A)))&&o(1,"no header found"),(Y=Q.match(_))||o(3,"bad initial token"),W.valid|=1,W.programtype=Y[1],W.string+=Q+`
`;Q=u(A),Q!==!1;){if(W.string+=Q+`
`,Q.charAt(0)==="#"){W.comments+=Q+`
`;continue}if((Y=Q.match(w))&&(W.gamma=parseFloat(Y[1])),(Y=Q.match(U))&&(W.exposure=parseFloat(Y[1])),(Y=Q.match(C))&&(W.valid|=2,W.format=Y[1]),(Y=Q.match(B))&&(W.valid|=4,W.height=parseInt(Y[1],10),W.width=parseInt(Y[2],10)),W.valid&2&&W.valid&4)break}return W.valid&2||o(3,"missing format specifier"),W.valid&4||o(3,"missing image size specifier"),W},p=function(A,_,w){let U=_;if(U<8||U>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);U!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");let C=new Uint8Array(4*_*w);C.length||o(4,"unable to allocate buffer space");let B=0,W=0,Q=4*U,Y=new Uint8Array(4),$=new Uint8Array(Q),G=w;for(;G>0&&W<A.byteLength;){W+4>A.byteLength&&o(1),Y[0]=A[W++],Y[1]=A[W++],Y[2]=A[W++],Y[3]=A[W++],(Y[0]!=2||Y[1]!=2||(Y[2]<<8|Y[3])!=U)&&o(3,"bad rgbe scanline format");let nt=0,it;for(;nt<Q&&W<A.byteLength;){it=A[W++];let St=it>128;if(St&&(it-=128),(it===0||nt+it>Q)&&o(3,"bad scanline data"),St){let It=A[W++];for(let Ft=0;Ft<it;Ft++)$[nt++]=It}else $.set(A.subarray(W,W+it),nt),nt+=it,W+=it}let Mt=U;for(let St=0;St<Mt;St++){let It=0;C[B]=$[St+It],It+=U,C[B+1]=$[St+It],It+=U,C[B+2]=$[St+It],It+=U,C[B+3]=$[St+It],B+=4}G--}return C},m=function(A,_,w,U){let C=A[_+3],B=Math.pow(2,C-128)/255;w[U+0]=A[_+0]*B,w[U+1]=A[_+1]*B,w[U+2]=A[_+2]*B,w[U+3]=1},x=function(A,_,w,U){let C=A[_+3],B=Math.pow(2,C-128)/255;w[U+0]=Bs.toHalfFloat(Math.min(A[_+0]*B,65504)),w[U+1]=Bs.toHalfFloat(Math.min(A[_+1]*B,65504)),w[U+2]=Bs.toHalfFloat(Math.min(A[_+2]*B,65504)),w[U+3]=Bs.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let d=f(g),b=d.width,S=d.height,y=p(g.subarray(g.pos),b,S),E,T,I;switch(this.type){case Tn:I=y.length/4;let A=new Float32Array(I*4);for(let w=0;w<I;w++)m(y,w*4,A,w*4);E=A,T=Tn;break;case En:I=y.length/4;let _=new Uint16Array(I*4);for(let w=0;w<I;w++)x(y,w*4,_,w*4);E=_,T=En;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:b,height:S,data:E,header:d.string,gamma:d.gamma,exposure:d.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,i,s){function r(o,a){switch(o.type){case Tn:case En:o.colorSpace=ss,o.minFilter=Ue,o.magFilter=Ue,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,i,s)}};var vp=apexScene.sky;var Uu=153*Math.PI/180,_p=16.4*Math.PI/180,Xs=new q(Math.cos(Uu),Math.tan(_p),Math.sin(Uu)).normalize();function yp(n,t){let e=document.body.hasAttribute("data-handset"),i=!e||n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),{data:s,width:r,height:o}=new kc().parse(vp.buffer),a=new Mi(s,r,o,Ln,En);a.wrapS=Cn,a.flipY=!0,a.magFilter=Ue,a.minFilter=i?Wn:Ue,a.generateMipmaps=i,a.needsUpdate=!0;let c=new wn({side:hn,depthWrite:!1,uniforms:{pano:{value:a},sun:{value:Xs},probe:{value:!1},offset:{value:1228.5/2048-Uu/(2*Math.PI)},lift:{value:Math.tan((.5-296.5/1024)*Math.PI)/Math.tan(_p)}},vertexShader:`varying vec3 dir;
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
      }`}),l=new pe(new ls(620,48,24),c);l.renderOrder=1e3;let h=new ar;h.add(l);let u=()=>{if(!i)return;let p=new Gs(n);c.uniforms.probe.value=!0;let m=e?64:128;t.environment=p.fromScene(h,0,.1,1e3,{size:m}).texture,p.dispose(),c.uniforms.probe.value=!1};u();let f=new pe(l.geometry,c);return f.renderOrder=1e3,t.add(f),n.domElement.addEventListener("webglcontextrestored",u),f}var Vc=class{constructor(){this.material=new wn({uniforms:{image:{value:null},zBuffer:{value:null},clip:{value:new Gt},resolution:{value:new Gt},focus:{value:4},flare:{value:new q},motion:{value:0},origin:{value:new Gt}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`,depthTest:!1,depthWrite:!1}),this.camera=new dr(-1,1,1,-1,0,2),this.screen=new pe(new si(2,2),this.material),this.screen.frustumCulled=!1}dispose(){this.target&&(this.target.dispose(),this.target=null)}draw(t,e,i,s,r,o){let a=t.getDrawingBufferSize(new Gt);(!this.target||this.target.width!==a.x||this.target.height!==a.y)&&(this.dispose(),this.target=new ei(a.x,a.y,{depthTexture:new cr(a.x,a.y),samples:Math.min(4,t.capabilities.maxSamples),type:t.extensions.has("EXT_color_buffer_float")?En:Xn}));let c=this.material.uniforms;c.focus.value=s,c.clip.value.set(i.near,i.far),c.resolution.value.copy(a),c.image.value=this.target.texture,c.zBuffer.value=this.target.depthTexture;let l=i.getWorldDirection(new q).dot(Xs),h=i.position.clone().add(Xs).project(i);c.flare.value.set(.5+.5*h.x,.5+.5*h.y,ki.smoothstep(l,.34,.84)),c.motion.value=o?ki.clamp((r-6)*18e-5,0,.0036):0,c.origin.value.set(.5,o?.72:.62),t.setRenderTarget(this.target),t.render(e,i),t.setRenderTarget(null),t.render(this.screen,this.camera)}};var Ma=re.lights_fragment_begin,Nu=Ma.indexOf("directionalLight = directionalLights[ i ];"),Tp=Ma.lastIndexOf("}",Ma.indexOf("#pragma unroll_loop_end",Nu)),Mp=Ma.slice(Nu,Tp),bp=n=>`getShadow( directionalShadowMap[ ${n} ], directionalLightShadows[ ${n} ].shadowMapSize, directionalLightShadows[ ${n} ].shadowIntensity, directionalLightShadows[ ${n} ].shadowBias, directionalLightShadows[ ${n} ].shadowRadius, vDirectionalShadowCoord[ ${n} ] )`;if(Nu<0||Tp<0)throw new Error("Shadow shader needs Three.js r179");re.lights_fragment_begin=Ma.replace(Mp,`
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX < 2
    #if UNROLLED_LOOP_INDEX == 0
      directionalLight = directionalLights[ 0 ];
      getDirectionalLightInfo( directionalLight, directLight );
      if ( directLight.visible && receiveShadow ) {
        vec2 edge = abs(vDirectionalShadowCoord[ 0 ].xy - .5);
        float fade = smoothstep(.35,.485,max(edge.x,edge.y));
        float localShade = fade<1. ? ${bp(0)} : 1.;
        float distantShade = fade>0. ? ${bp(1)} : 1.;
        vec2 limits = abs(vDirectionalShadowCoord[ 1 ].xy - .5);
        distantShade = mix(distantShade,1.,smoothstep(.38,.49,max(limits.x,limits.y)));
        directLight.color *= mix(localShade,distantShade,fade);
      }
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    #endif
  #else
    ${Mp}
  #endif
`);var Ep=new q().crossVectors(new q(0,1,0),Xs).normalize(),__=new q().crossVectors(Xs,Ep);function Sp(n,t,e,i,s,r){let o=new fr(16774892,6.15);o.castShadow=!0;let a=o.shadow;return a.mapSize.set(i,i),Object.assign(a.camera,{near:1,far:239,left:-t,right:t,bottom:-e,top:e}),a.camera.updateProjectionMatrix(),a.bias=s,a.normalBias=r,n.add(o,o.target),o}function wp(n,t){let e=n.target.position.copy(t),i=n.shadow;for(let[s,r]of[[Ep,i.camera.right],[__,i.camera.top]]){let o=2*r/i.mapSize.width,a=e.dot(s);e.addScaledVector(s,Math.round(a/o)*o-a)}n.position.copy(e).addScaledVector(Xs,120)}var Hc=class{constructor(t){this.close=Sp(t,5.6,3.72,2048,-12e-6,.0026),this.far=Sp(t,53,25,2048,-34e-5,.024)}update(t,e,i){if(this.far.visible=!i,wp(this.close,t),!i){let s=t.clone();e!==null&&(s.x+=Math.sin(e)*14,s.z-=Math.cos(e)*14),wp(this.far,s)}}};var{PI:Ap,sin:Qe,cos:ba,abs:y_,pow:M_}=Math,Gc=Ap*2,Fu=new WeakMap;function b_({mapTexture:n,scarlet:t,dark:e,graphite:i}){let o="#761619",a="#bd2522",c="#e6e0d4",l=n(1024,1024,u=>{u.fillStyle=e,u.fillRect(0,0,1024,1024);let f=(d,b)=>{let S=new Path2D(d);return u.fillStyle=b,u.fill(S),S},p=(d,b,S=1)=>{let y=new Path2D(d);u.save(),u.lineCap="round",u.lineJoin="round",u.strokeStyle="#1b0e1180",u.lineWidth=9*S,u.stroke(y),u.strokeStyle="#fff4e736",u.translate(0,-2*S),u.lineWidth=4*S,u.stroke(y),u.translate(0,2*S),u.strokeStyle=b,u.setLineDash([8*S,6*S]),u.lineWidth=2.7*S,u.stroke(y),u.restore()},m=u.createLinearGradient(200,20,830,410);m.addColorStop(0,o),m.addColorStop(.44,a),m.addColorStop(.76,t),m.addColorStop(1,"#841219"),f("M205 0H807L913 348L806 502H242L123 407Z",m),f("M137 12L391 6Q283 142 373 223Q489 365 422 516H154Z",o),f("M96 2L348 6Q244 149 349 243Q467 374 389 518H115Z",i),f("M78 3L318 9Q237 132 312 228Q411 354 351 512H57Z",e),f("M169 469C417 327 478 387 635 303S766 150 899 131L982 374L814 510L194 513Z","#272930"),f("M129 499C405 358 521 398 666 310S779 178 940 161L850 505Z",e),f("M138 440C364 310 510 391 653 241Q718 157 748 74L800 130C716 302 602 343 513 359Q323 382 150 466Z",c),f("M214 0H810L788 96Q723 158 612 112Q483 53 390 172L295 246L202 160Z",c),f("M214 0H810L769 51Q699 84 610 53Q482 13 349 153L256 220L230 142Z",t),p("M316 230Q412 354 351 490","#cb5649"),p("M394 174Q486 58 611 118Q723 164 788 103","#edbcaa"),p("M382 162Q484 40 614 104Q724 151 774 91","#a7a298"),p("M725 62Q689 187 617 249Q504 342 333 353","#f59479"),p("M196 460Q339 393 509 374Q678 350 758 215","#d8d4c9"),p("M181 480Q331 407 507 388Q687 363 775 225","#5f6062");let x=u.createLinearGradient(404,138,632,296);x.addColorStop(0,"#781613"),x.addColorStop(.55,"#9b211f"),x.addColorStop(1,"#6a1517"),f("M368 224Q487 94 612 144L682 166L673 206Q521 176 401 281Z",x),p("M375 226Q478 106 621 156L677 175","#d95643",.8);for(let d=0;d<5;d++){u.save(),u.translate(5*d,9*d);let b=new Path2D("M388 237Q492 127 623 168L661 179");u.strokeStyle="#5910118f",u.lineWidth=7,u.stroke(b),u.translate(0,-2),u.strokeStyle="#f0674a9a",u.lineWidth=3,u.stroke(b),u.restore()}f("M454 320L526 241L612 225L558 249L506 308Z",c),f("M522 304L568 254L608 241L570 290Z","#deab94");for(let d=0;d<3;d++)for(let b=0;b<4;b++)u.beginPath(),u.arc(407+12*d+6*b,274+b*12-d*5,3.3,0,Gc),u.fillStyle="#521815",u.fill();function g(d,b,S,y,E){for(let T=0;T<S;T++)for(let I=0;I<y;I++)u.beginPath(),u.arc(d+T*E*4.2,b+(I+T%2/2)*E*4.6,E,0,Gc),u.fillStyle="#77777b77",u.fill()}g(23,60,6,26,3.2),g(942,60,5,26,3.2);for(let d=0;d<2;d++)u.save(),u.translate(d*512,512),u.beginPath(),u.rect(0,0,512,512),u.clip(),u.fillStyle=e,u.fillRect(0,0,512,512),f("M72 55Q199 -9 346 49L479 463V512H53Z",i),f("M126 83Q264 18 375 97Q374 238 409 392L392 512H80Q123 397 128 282Z",d?a:t),f("M99 256Q120 206 132 114Q254 49 366 106L375 189Q286 113 167 172L138 274Z",d?c:o),d?(f("M177 172Q289 114 375 196L389 228Q291 179 264 220L169 301Z","#792520"),f("M177 177Q289 123 371 194L382 213Q287 166 251 207L167 276Z",i),p("M171 270L247 199Q292 163 374 204","#dfa48a",.86),f("M125 420Q204 355 271 280Q300 248 394 237L390 259Q305 273 277 317L176 458Z",o),p("M126 436Q200 372 275 287Q304 253 389 244","#ec8b7b")):(f("M140 123Q255 60 365 111L370 140Q290 99 175 145L140 231Z",c),f("M135 344Q219 303 384 336L394 419Q250 381 126 417Z",c),p("M144 355Q220 317 382 348","#a68d80"),p("M142 404Q237 369 386 408","#b49883")),p("M115 446Q144 334 139 115Q254 50 368 108Q372 236 400 400","#f5a389"),p("M106 419Q133 310 126 97Q260 26 380 98L418 415","#ada7a1"),g(17,63,4,20,3.7),g(453,63,3,20,3.7),u.restore()}),h=n(1024,1024,u=>{let f=l.image.getContext("2d"),p=f.getImageData(0,0,1024,1024),m=u.createImageData(1024,1024),x=38147;for(let g=0;g<1024;g++)for(let d=0;d<1024;d++){x=Math.imul(1664525,x)+1013904223>>>0;let b=(g*1024+d)*4,S=x/4294967296-.5,y=(d+(g>>1)&3)===0?1:-.33,E=p.data[b]/255,T=y*(g&1?1:-1),I=.907+S*.21+T*.1;for(let A=0;A<3;A++)p.data[b+A]*=I,m.data[b+A]=109+S*88+T*34+E*46;m.data[b+3]=255}f.putImageData(p,0,0),u.putImageData(m,0,0)});return h.colorSpace=qn,new cn({side:Ce,vertexColors:!0,metalness:0,roughness:.93,map:l,bumpMap:h,bumpScale:32e-5})}function Rp(n){let{hand:t,s:e,put:i,surface:s,fabric:r,pipe:o}=n;Fu.has(r)||Fu.set(r,b_(n));let a=Fu.get(r);function c(b,S,y,E,T="#ffffff"){let I=s(b,S,(_,w)=>{let[U,C,B]=E(_,w);return[e*U*.001,C*.001,B*.001]}),A=I.attributes.uv;for(let _=0;_<A.count;_++){let w=.014+A.getX(_)*.972,U=.014+A.getY(_)*.972;A.setXY(_,y===0?w:(w+y-1)*.5,(U+(y===0?1:0))*.5)}i(t,I,T,a)}function l(b,S,y,E){let T=Array.from({length:S+1},(I,A)=>{let[_,w,U]=b(A/S);return[e*_*.001,w*.001,U*.001]});o(t,r,y,E*.001,T,S)}let h=[[-48,8,37,8,6],[-39,6,33,26,14],[-29,5,31,34,18],[-17,5,28,37,20],[-5,9,25,37,22],[7,11,22,35,23],[18,9,19,34,23],[29,6,17,33,23],[39,2,16,30,21],[47,-5,14,25,17],[52,-8,13,17,13],[55,-10,11,.2,.2]],u=Array.from({length:5},(b,S)=>new Oi(h.map((y,E)=>new q(E,y[S],0)),!1,"catmullrom",.34)),f=new Map,p=b=>(f.has(b)||f.set(b,u.map(S=>S.getPoint(b).y)),f.get(b)),m=b=>Math.exp(-b*b);function x(b,S){let y=Gc*(b-.5),[E,T,I,A,_]=p(S),w=Qe(Ap*S),U=m((S-.448)/.235),C=Qe(65*S+3.4*Qe(y)-.9*ba(4*y))*.77+Qe(44*S-3*Qe(y*2))*.66,B=m((Qe(y)-.64)/.46)*Qe(E*.29-.4*ba(y))*2.6,W=m((S-.55-.086*Qe(y))/.022)*1.3,Q=m((S-.6-.092*Qe(y))/.073)*.62*Qe((S-.087*Qe(y))*175),Y=w*(U*C*1.22+B-W+Q+.61*Qe(y*6+12*S)),$=(G,nt)=>Math.sign(G)*M_(y_(G),nt);return[T+(A+Y)*$(Qe(y),.89),E,I+(_+Y)*$(ba(y),.84)]}c(34,42,0,x),l(b=>x(.39+.256*b,.595+.164*Qe(b*2.77)-.018*b),24,"#83191a",.49);function g(b,S,y,E){let T=new Oi(b.map(U=>new q(...U)),!1,"catmullrom",.48),I=y?new q(-1,-.2,0):new q(0,1,0),A=new Map,_=U=>{if(A.has(U))return A.get(U);let C=T.getPoint(U),B=T.getTangent(U),W=new q().crossVectors(B,I).normalize(),Q=new q().crossVectors(W,B).normalize(),Y=U*(S.length-1),$=Math.min(Math.floor(Y),S.length-2),G=ki.lerp(S[$],S[$+1],Y-$),nt={p:C,radial:W,side:Q,r:G};return A.set(U,nt),nt},w=(U,C)=>{let{p:B,radial:W,side:Q,r:Y}=_(C),$=(U-.5)*Gc,G=.64*Qe(57*C+Qe($)*1.35+E)*m((C-.49)/.24),nt=m((C-.39-.026*Qe($))/.021)+.65*m((C-.67+.019*Qe($))/.024),it=(Y+G-nt)*(ba($)>0?1.09:.91);return B.clone().addScaledVector(W,ba($)*it).addScaledVector(Q,Qe($)*Y*.93).toArray()};c(y?20:14,y?24:18,y?2:1,w,E===3?"#dfcbc5":"#ffffff"),l(U=>w(y?.735:.725,.16+U*.72),15,y?"#772224":"#681915",.48)}[[42,-17,11.9],[21,-5.6,12.2],[.3,1.6,11.4],[-19,3.3,10.3]].forEach(([b,S,y],E)=>{let T=E===3?.92:1,I=[[14,0,19],[27,1,14],[32,1,4],[29,1,-11],[21,.6,-24],[9,0,-31],[-4,0,-32],[-16,-.5,-28],[-23,-1,-19],[-26,-1,-12],[-26,-1,-8]].map(([A,_,w])=>[S+T*A,b+_+(E-1.5)*.033*w,T*w]);g(I,[.36,.99,1,.95,1,.91,.88,.96,.9,.69,.018].map(A=>A*y),!1,E)}),g([[-8,-22,28],[-16,-13,31],[-22,-4,30],[-28,6,27],[-32,15,22],[-37,24,17],[-40,31,10],[-40,34,3],[-37,35,-4],[-34,34,-8]],[12.2,17.7,17,16,15.5,15.2,13.6,12,8.4,.2],!0,-1)}var{sin:Dn,cos:ai,abs:So,PI:br,exp:S_,sqrt:Fb,max:oi,min:Sr}=Math,w_=br*2,_n=(n,t,e)=>new q(n,t,e),T_=(n,t,e)=>n+(t-n)*e,Sa=(n,t,e)=>ki.smoothstep(e,n,t),Ge=(n,t)=>S_(-((n/t)**2)),qc=(n,t)=>Math.sign(n)*So(n)**t,Bu=new Map,Wc=new Map,Cp;function E_(){let t=new Float32Array(65536),e=553860,i=()=>((e=Math.imul(1664525,e)+1013904223|0)>>>0)/4294967296,s=(c,l)=>(c&255)+(l&255)*256,r=Array.from({length:256},()=>i()-.5);for(let c=0;c<256*256;c++){let l=c%256,h=c>>8,u=ai(l*br/2),f=ai(h*br/2),p=Dn((l+h)*br/8+.23);t[c]=(u+f)*.2+p*(u-f)*.27+(i()-.5)*.32+.2*(r[l]+r[h])}let o=new Uint8Array(256*256*4);for(let c=0;c<t.length;c++){let l=c%256,h=c>>8,u=_n(t[s(l-1,h)]-t[s(l+1,h)],t[s(l,h-1)]-t[s(l,h+1)],1.85).normalize();o[4*c]=128+126*u.x,o[4*c+1]=128+126*u.y,o[4*c+2]=128+126*u.z,o[4*c+3]=255}let a=new Mi(o,256,256);return a.wrapS=a.wrapT=Cn,a.minFilter=eu,a.magFilter=Ue,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function A_(n,t,e,i,s,r,o,a){n.scale(t/1e3,e/1e3),n.fillStyle=i,n.fillRect(0,0,1e3,1e3);let c=(m,x)=>{n.fillStyle=x,n.fill(new Path2D(m))},l=(m,x,g,d=[])=>{n.lineWidth=g,n.strokeStyle=x,n.setLineDash(d),n.stroke(new Path2D(m))};return{fill:c,line:l,seam:(m,x,g=6)=>{l(m,"rgba(4,6,12,.56)",g+6),l(m,x||"rgba(255,255,255,.13)",g),l(m,"rgba(255,252,229,.65)",1.45,[3,2.1])},stitch:m=>{l(m,"rgba(0,0,0,.37)",4),l(m,"rgba(235,232,209,.7)",1.15,[3,2.25])},logo:(m,x,g,d=0,b=!1)=>{n.save(),n.translate(m,x),a<0&&n.scale(-1,1),n.rotate(d),n.scale(g/165,g/165*t/e),n.transform(1,0,-.19,1,0,0),n.fillStyle=s,n.fillRect(-80,-17,7,34),n.fillRect(-69,-17,3,34),n.fillStyle=r,n.font="italic 1000 44px Arial Black,Arial",n.textBaseline="middle",n.textAlign="center",n.fillText("APEX",6,2,129),b&&(n.font="700 11px Arial",n.fillText("M O T O R S P O R T",0,27,134)),n.restore()},grid:(m,x,g,d,b)=>{n.save(),n.beginPath(),n.rect(m,x,g,d),n.clip();for(let S=-d;S<g+d;S+=b)l("M"+(m+S)+" "+x+"l"+-d*e/t+" "+d,"rgba(5,9,13,.37)",3),l("M"+(m+S+1)+" "+x+"l"+-d*e/t+" "+d,"rgba(199,208,217,.29)",1,[3,1.7]);n.restore()}}}function R_(n,t,e,i,s,r){let o="#e8e9e2",a="#131821",c="#3c444d",[l,h,u,f]={body:[1536,768,11,5],arm:[1024,1536,4.1,7.7],leg:[896,1536,5,9],shoe:[640,640,3,2.6]}[n],p=n+r;if(Cp!==e&&(Cp=e,Wc.clear()),!Wc.has(p)){let S=i(l,h,y=>{let{fill:E,line:T,seam:I,stitch:A,logo:_,grid:w}=A_(y,l,h,"transparent",e,o,a,r);if(n==="body"){E("M0 790H1000V905H0Z",a),w(0,793,1e3,108,31);for(let B=0;B<2;B++)y.save(),B&&(y.translate(1e3,0),y.scale(-1,1)),E("M207 100 Q310 118 348 270 Q399 430 374 622 L351 832 L150 828 L177 297Z",a),E("M212 78 Q324 128 358 246 L402 566 L361 796 L332 799 Q398 451 324 241 Q276 138 194 129Z",e),I("M194 125Q306 134 337 271Q386 424 348 810",o,5),T("M336 815Q367 595 348 428",c,4),A("M397 647 Q415 442 362 231"),I("M138 534 Q175 317 110 76",e,13),A("M154 544 Q189 310 127 86"),y.restore();for(let B of[488,512])A("M"+B+" 100V825");T("M500 95V853",a,13),T("M500 95V853","#8e949d",2.6,[2.4,3.8]),E("M438 85H563L555 153H443Z",a),I("M444 140H553",e,7),E("M385 310H615V428H385Z",a),A("M388 314H612V424H388Z"),_(500,370,184);for(let B of[419,554])E("M"+B+" 230h39v39h-39Z",o),T("M"+(B+6)+" 239h28",e,9),T("M"+(B+6)+" 256h28",a,5);for(let B of[0,1e3])_(B,222,148,0,!0);I("M0 788H1000",e,8),A("M0 903H1000")}if(n==="arm"){E("M0 80H228Q390 382 212 751L119 913H0Z",a),E("M965 120H1000V944H824Q966 711 916 532Z",a),E("M200 25L355 32Q492 143 603 83L748 35L844 129Q670 217 464 179Q302 159 200 25Z",e),I("M292 117Q492 273 831 129",o,13),A("M255 113 Q483 309 838 143"),I("M349 150 C382 272 313 386 333 507 C346 619 407 718 390 835",e,15),A("M363 176 C397 272 329 390 350 507 C364 605 429 713 415 829"),I("M695 177 C640 357 727 431 627 651 Q586 739 655 823",o,5.3),T("M686 178 C623 346 716 431 614 651 Q574 740 644 823",e,13),E("M414 218H596Q603 218 603 224V289H412V219Z",a),A("M418 222H598V286H418Z"),_(510,250,161,0,!0),A("M252 397C479 349 558 380 677 450"),E("M268 427 Q442 387 540 437L559 528Q401 491 269 528Z","rgba(4,9,17,.28)"),A("M267 427 Q442 387 540 437L559 528Q401 491 269 528"),T("M722 525Q761 660 791 767",c,4),A("M731 533Q770 647 799 773"),E("M0 767 Q236 776 450 746 T1000 767V806Q728 767 511 784T0 806Z",e),I("M0 767 Q236 776 450 746 T1000 767",o,5.5),E("M0 804Q223 812 457 783T1000 804V1000H0Z",a),E("M0 797Q223 805 457 776T1000 797V870Q713 835 506 859T0 870Z","#dcdedb"),A("M0 804Q223 812 457 783T1000 804"),I("M0 873Q192 882 444 858T1000 873",e,10),E("M0 901H1000V1000H0Z","#191c20");for(let B=899;B<980;B+=5.6)T("M0 "+B+"H1000","#383c40",2.8);for(let B of[287,715])E("M"+B+" 875h134v65h-134Z",a),A("M"+(B+3)+" 879h128v57h-128Z"),_(B+67,905,114,br);I("M0 963H1000",e,15),E("M0 971H1000V1000H0Z",e)}if(n==="leg"){E("M96 41L268 23Q407 440 255 1000H34Z",a),E("M284 0 L332 0 Q448 317 446 478 T317 984L252 1000Q392 732 387 519T284 0Z",e),I("M335 0Q450 304 450 477T321 1000",o,6),A("M349 0Q469 304 464 477T335 1000"),A("M654 0Q589 369 645 459Q705 589 639 1000"),E("M564 417 Q700 363 864 399L895 513 Q738 489 592 562Z","rgba(5,10,22,.26)"),A("M564 417 Q700 363 864 399L895 513 Q738 489 592 562Z");for(let B=0;B<4;B++)A("M605 "+(570+B*11)+"Q749 "+(503+B*11)+" 884 "+(523+B*11));_(528,658,155,br/2,!0),E("M0 938H1000V1000H0Z",a),I("M0 943H1000",e,11)}if(n==="shoe"){E("M0 0H1000V178H0Z",a),E("M0 607L214 725Q279 702 416 561L491 491Q378 857 151 968L0 950Z",a),E("M0 266Q259 397 454 219Q560 667 210 775L0 642Z",o),I("M22 509 Q254 492 434 364",e,47),E("M598 0L594 550 Q749 707 900 550L925 0Z",a);for(let B=0;B<6;B++){let W=210+B*55;T("M575 "+W+"l329 41",c,27),T("M575 "+W+"l329 41",o,13),T("M575 "+(W+42)+"l329 -43",c,27),T("M575 "+(W+42)+"l329 -43",o,13)}A("M385 916Q497 741 655 728H963"),_(486,194,159)}y.setTransform(1,0,0,1,0,0);let U=38476,C=()=>((U=Math.imul(1664525,U)+1013904223|0)>>>0)/4294967296;for(let B=0;B<h;B+=2)y.fillStyle="rgba(15,12,16,"+(.035+C()*.065)+")",y.fillRect(0,B,l,1);y.setLineDash([]),y.lineWidth=.95,y.strokeStyle="rgba(255,255,255,.068)",y.beginPath();for(let B=-h;B<l;B+=3)y.moveTo(B,0),y.lineTo(B+h,h);y.stroke();for(let B=0;B<l*h/26;B++)y.fillStyle=C()>.6?"rgba(231,224,212,.092)":"rgba(0,3,10,.118)",y.fillRect(C()*l,C()*h,1+C()*2.3,1)});Wc.set(p,S.image),S.dispose()}let m=Wc.get(p),x=i(l,h,()=>{}),g=S=>{let y=x.image.getContext("2d");y.fillStyle=S,y.fillRect(0,0,l,h),y.drawImage(m,0,0),x.needsUpdate=!0};g(t),x.anisotropy=8;let d=s.clone();d.repeat.set(u,f),d.needsUpdate=!0;let b=new cs({map:x,normalMap:d,normalScale:new Gt(.71,.71),vertexColors:!0,roughness:n==="shoe"?.71:.92,metalness:0,sheen:n==="shoe"?.11:.37,sheenRoughness:.84,sheenColor:8950428,specularIntensity:.19,side:Ce});return b.userData.cut=p,n!=="shoe"&&(b.userData.dye=g),b}function Xc(n,t,e,i,s,r,o=[],a=!1){function c(p){let m=new pe(p,t);return m.castShadow=m.receiveShadow=!0,n.add(m),m}if(Bu.has(t.userData.cut))return c(Bu.get(t.userData.cut));let l=[],h=[];for(let p=0;p<=i;p++)for(let m=0;m<=e;m++){if(h.push(a?1-m/e:m/e,a?p/i:1-p/i),p===i||m===e)continue;let x=p*(e+1)+m,g=x+e+1;s?l.push(x,g,x+1,x+1,g,g+1):l.push(x,x+1,g,g,x+1,g+1)}function u(p){let m=new Ee,x=[],g=[],d=r(p);for(let S=0;S<=i;S++){let y=d(S/i);for(let E=0;E<=e;E++){let[T,I]=y(w_*(E/e-.5));x.push(T.x,T.y,T.z),g.push(I,I,I)}}m.setIndex(l),m.setAttribute("position",new Kt(x,3)),m.setAttribute("color",new Kt(g,3)),m.computeVertexNormals();let b=m.attributes.normal;for(let S=0;S<=i;S++){let y=S*(e+1),E=y+e,T=_n().fromBufferAttribute(b,y).add(_n().fromBufferAttribute(b,E)).normalize();b.setXYZ(y,T.x,T.y,T.z),b.setXYZ(E,T.x,T.y,T.z)}return m}let f=u(0);if(f.setAttribute("uv",new Kt(h,2)),o.length){let p=o.map(u);for(let m of["position","normal","color"])f.morphAttributes[m]=p.map(x=>x.attributes[m])}return Bu.set(t.userData.cut,f),c(f)}function Ou(n,t){let e=0;for(;e+2<n.length&&t>n[e+1][0];)e++;let i=n[e],s=n[e+1],r=s[0]-i[0],o=Sr(1,oi(0,(t-i[0])/r)),a=n[oi(0,e-1)],c=n[Sr(n.length-1,e+2)];return i.slice(1).map((l,h)=>{let u=h+1,f=(i[u]-a[u])*(s[u]-i[u])<=0?0:(s[u]-a[u])/(s[0]-a[0])*r,p=(c[u]-s[u])*(s[u]-i[u])<=0?0:(c[u]-i[u])/(c[0]-i[0])*r;return T_(i[u],s[u],o*o*(3-2*o))+o*(1-o)*((1-o)*f-o*p)})}function C_(n,t){let e=n/t;return e<-3.8||e>4.2?0:.84*Ge(e+.81,1.21)-1.08*Ge(e-.37,.59)+.35*Ge(e-1.2,.94)}function Pp(n,t,e,i){let s=0;for(let[r,o,a,c,l,h]of e){if(So(r-t)>.2)continue;let u=n-o,f=oi(0,1-(1-ai(u))*a),p=t-r-c*Dn(u)-.011*Dn(u*3+6*t)-.004*ai(u*5+i);s+=f*h*C_(p,l)}return s}var I_=[[0,.153,.12,.158],[.13,.159,.133,.17],[.26,.151,.133,.184],[.42,.15,.138,.198],[.64,.179,.145,.215],[.76,.19,.129,.221],[.84,.188,.102,.215],[.915,.148,.081,.202],[.967,.093,.082,.189],[1,.074,.068,.182]],P_=[[.22,.2,.61,-.043,.024,.012],[.268,-.55,.56,.048,.023,.016],[.326,.68,.61,-.12,.02,.014],[.38,-.8,.79,.095,.034,.013],[.43,.69,1.21,-.13,.026,.013],[.479,-.8,1.1,.095,.025,.009],[.5,1.14,1.53,-.17,.022,.012],[.57,-1.19,1.23,.195,.024,.009],[.69,1.06,1.68,-.12,.022,.009],[.73,-1.08,1.63,.15,.021,.011],[.797,.6,1.6,-.12,.019,.007],[.829,-.68,1.9,.135,.016,.008],[.69,2.68,1.4,-.084,.025,.009],[.767,-2.32,.93,.07,.023,.01],[.842,br,1.32,.033,.025,.008]];function L_(){return n=>{let[t,e,i]=Ou(I_,n);return s=>{let r=Ge(n-.835,.128),o=oi(0,ai(s)),a=Dn(s),c=So(a),l=Ge(s,.066),h=Ge(So(s)-.088,.023),u=Pp(s,n,P_,.52)*(1-.73*l)*(.94-.25*Ge(n-.63,.13)),f=Dn(4.9*n+2*s)*.0018+.00165*ai(7*s-5*n)*Dn(26*n+4*s),p=.0035*Ge(n-.093,.014)+.005*Ge(n-.203,.011),m=u+f+p+l*.004-h*.0028,x=.008*r*(.35+c),g=(t+m)*qc(a,.88),d=.221+.49*n-.025*c*r+.005*Dn(s*2)*Ge(n-.65,.3),b=.01*Ge(So(s)-.53,.39)*Ge(n-.704,.15),S=_n(g,d,i-(e+m+x+b)*qc(ai(s),.85)),y=.42*c**6*Ge(n-.515,.26)+.44*Ge(n-.97,.143)*o,E=(.56+.44*Sa(.032,.46,n))*(1-y)*oi(.39,.98+Sr(0,u*48)-.22*h);return[S,E]}}}var D_=[[0,.001,.001],[.028,.054,.054],[.078,.079,.084],[.144,.083,.085],[.263,.077,.073],[.354,.07,.069],[.457,.069,.069],[.541,.066,.068],[.65,.066,.062],[.753,.055,.056],[.811,.052,.05],[.86,.047,.046],[.899,.043,.043],[.92,.042,.042],[.958,.044,.044],[.982,.043,.042],[1,.037,.036]],U_=[[0,.078,.069],[.1,.088,.08],[.22,.081,.077],[.36,.076,.073],[.428,.075,.074],[.491,.075,.071],[.57,.07,.069],[.69,.067,.065],[.806,.058,.062],[.924,.052,.052],[.976,.05,.051],[1,.04,.042]],N_=[[.109,.7,.65,.039,.014,.004],[.163,-.25,.9,.047,.014,.006],[.228,1.77,.98,-.074,.018,.009],[.269,-.54,.66,.063,.017,.008],[.316,.66,.73,-.072,.021,.011],[.347,-.28,.64,.068,.016,.009],[.367,1.29,.69,-.092,.017,.013],[.389,1.56,.71,.058,.014,.014],[.411,.8,1.06,-.06,.015,.011],[.443,1.42,.84,-.022,.013,.011],[.475,1.44,.76,.046,.016,.014],[.509,.29,.93,-.064,.016,.009],[.527,1.39,.81,.095,.016,.012],[.57,2,.96,.052,.016,.008],[.558,-.89,.87,-.057,.019,.008],[.611,.53,.73,.068,.018,.009],[.666,1.108,.84,-.066,.014,.009],[.719,.3,.97,.048,.013,.006],[.716,2.46,1.04,-.061,.017,.006],[.773,1.9,.82,-.043,.013,.006],[.811,1.53,.59,.039,.012,.008],[.855,.88,.7,-.015,.012,.006],[.875,2.25,.87,-.036,.009,.004]],F_=[[.108,1.95,.79,.082,.017,.012],[.172,.52,.91,-.084,.014,.01],[.216,1.24,.75,.082,.021,.01],[.286,-.23,.65,.047,.016,.012],[.33,.99,.69,-.11,.022,.012],[.369,-.41,.55,.083,.021,.013],[.405,-.87,.72,-.076,.021,.015],[.464,-1.51,1.04,.025,.017,.013],[.534,-1.15,.72,-.12,.017,.016],[.575,-.42,.97,.084,.021,.011],[.654,.67,.61,-.098,.02,.012],[.766,-.72,.73,.072,.014,.009],[.791,1.01,.66,-.051,.019,.009],[.851,.74,.63,.061,.017,.012],[.879,-.56,.77,-.045,.013,.01],[.911,2.2,.71,-.031,.011,.009],[.928,.29,.74,.018,.014,.01]];function Ip(n,t){return e=>{let i=_n(.151*n,-.014,.028).applyAxisAngle(_n(0,0,1),-e*.555).applyAxisAngle(_n(1,0,0),-.736).add(_n(0,.437,-.201)),s=i.y-.445,r=t?_n(n*.17+.008*e,.596-.004*n*e,.205):_n(n*.1,.215,.169),o=t?_n(n*(.266+s*.115)-.011*e,.361+s*.48,.145+s*.26):_n(n*.164,.267,-.252),a=t?i:_n(n*.122,.173,-.579),c=o.clone().sub(r),l=a.clone().sub(o),h=t?.18:.124,u=t?.456:.478,f=t?.091:0,p=t?1.01-.19*n*e:.97;return m=>{let x=m-u,g=Sr(1,oi(0,(x+h)/(2*h))),d=x<=-h?0:x>=h?x:h*g*g,b=1+(x-d)/(u-f),S=d/(1-u),y=r.clone().addScaledVector(c,b).addScaledVector(l,S);t&&m<f&&(y.x-=n*.033*(1-m/f)**2,y.z-=.022*(1-m/f));let E=c.clone().multiplyScalar((1-g)/(u-f)).addScaledVector(l,g/(1-u)).normalize(),T=_n(1,0,0).addScaledVector(E,-E.x).normalize(),I=_n().crossVectors(T,E),[A,_]=Ou(t?D_:U_,m),w=Ge(x,t?.17:.16),U=t?Sa(.867,.925,m):Sa(.92,.971,m),C=t?.95:1;return B=>{let W=Dn(B),Q=ai(B),Y=W*(t?1:-1),$=w*(.51+.49*Y),G=.008*Dn(3*B+m*10+n)*(.25+w)+.011*n*e*$,nt=Pp(B,m+G,t?N_:F_,n*.63)*p*(1-.53*w*oi(0,-Y)),it=Dn(7*B+5*m+.67*n+Dn(2*B-5*m)*2)*.0026+ai(11*B-m*5+Dn(m*13)*.7)*.00165+Dn(13*B+4*m)*9e-4,Mt=t?.0033*Ge(m-.871,.008)+.0024*Ge(m-.912,.009)+.0012*Ge(m-.954,.007)+.0023*Ge(m-.97,.006)+.0025*Ge(m-.156+.03*ai(B),.009):.0025*Ge(m-.937,.01),St=(nt*(t?.78:.72)+it*(.67+.45*$))*(1-.84*U)+Mt,It=y.clone().addScaledVector(T,n*Q*(A+St)).addScaledVector(I,W*(_+St)*(1-.077*oi(0,Y)*w)),Ft=(.98-.13*oi(0,-Q)-.18*oi(0,-W)-.19*$)*oi(.36,1+Sr(0,nt*52))*(t?1:.55+.45*Sa(.06,.3,m));return[It,Ft*C]}}}}function B_(n){let t=[[0,.044,.051],[.13,.05,.066],[.28,.049,.058],[.48,.045,.046],[.7,.05,.039],[.83,.049,.035],[.94,.036,.026],[1,.006,.007]];return()=>e=>{let[i,s]=Ou(t,e);return r=>{let o=.003*Ge(e-.32-.035*ai(r),.033);return[_n(n*(.126+qc(ai(r),.81)*(i-o)),.086+.196*e,-.612-.062*e+(s-o)*qc(Dn(r),.76)),.58+.42*Sa(0,.65,e)]}}}function Lp({root:n,driver:t,suit:e,suitTrim:i,mapTexture:s}){let r=E_(),o=[],a=(h,u=1)=>{let f=R_(h,h==="shoe"?"#a5221a":e,i,s,r,u);return f.userData.dye&&o.push(f.userData.dye),f};Xc(t,a("body"),96,90,!0,L_,[],!0);let c=[];for(let h of[-1,1]){Xc(n,a("leg",h),54,106,h===1,Ip(h,!1)).name="trouser",Xc(n,a("shoe",h),32,25,h===1,B_(h));let u=Xc(n,a("arm",h),60,118,h===1,Ip(h,!0),[-1,-.5,.5,1]);u.name="sleeve",c.push(u)}r.dispose();let l=h=>{let u=Sr(2,So(h)*2);for(let f of c){let p=h>0?2:1;f.morphTargetInfluences.fill(0),f.morphTargetInfluences[p]=Sr(u,2-u),f.morphTargetInfluences[h>0?3:0]=oi(0,u-1)}};return l.dye=h=>o.forEach(u=>u(h)),l}var wa=new q;function li(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(t),wa[i]=0,wa.normalize();let l=.5*o/(o+a),h=1-wa.angleTo(n)/c;return Math.sign(wa[e])===1?h*l:a/(o+a)+l+l*(1-h)}var $c=class n extends Sn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new q,l=new q,h=new q(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,x=new q,g=.5/o;for(let d=0,b=0;d<u.length;d+=3,b+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/m)){case 0:x.set(1,0,0),p[b+0]=li(x,l,"z","y",r,i),p[b+1]=1-li(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[b+0]=1-li(x,l,"z","y",r,i),p[b+1]=1-li(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[b+0]=1-li(x,l,"x","z",r,t),p[b+1]=li(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),p[b+0]=1-li(x,l,"x","z",r,t),p[b+1]=1-li(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),p[b+0]=1-li(x,l,"x","y",r,t),p[b+1]=1-li(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[b+0]=li(x,l,"x","y",r,t),p[b+1]=1-li(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Up(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ee,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let m=Dp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Dp(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:De,sin:me,cos:ze,abs:zu}=Math,sn=De*2,O_=new q(0,1,0);function Un(n,t=0,e=0,i=0){let s=new ln;return n.add(s),s.position.set(t,e,i),s}function $n(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new as(i);return s.colorSpace=He,s.anisotropy=4,s}function Ne(n,t,e){let i=new Ee,s=[],r=[],o=[];for(let a=0;a<=t;a++)for(let c=0;c<=n;c++){let l=c/n,h=a/t;if(s.push(...e(l,h,a,c)),r.push(l,h),c<n&&a<t){let u=c+a*(n+1),f=u+n+1;o.push(u,u+1,f,u+1,f+1,f)}}return i.setIndex(o),i.setAttribute("position",new Kt(s,3)),i.setAttribute("uv",new Kt(r,2)),i.computeVertexNormals(),i}function rn(n,t,e,i,s,r,o="center",a="italic 900"){n.fillStyle=r,n.font=a+" "+s+"px Arial, sans-serif",n.textAlign=o,n.textBaseline="middle",n.fillText(t,e,i)}function on(n,t,...e){n.beginPath(),n.moveTo(...e.shift());for(let i of e)n.lineTo(...i);n.closePath(),n.fillStyle=t,n.fill()}var Nt="#171a1e",ye="#363b42",ci="#e6e7e5",ve="#929ca5",we="#d3dade",Ta="#c3985b",wo="#bc2320";function Np(n,t,e,i){let s=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,r=$n(n,t,o=>{let a=o.createImageData(n,t);for(let c=0;c<t;c++)for(let l=0;l<n;l++){let h=(c*n+l)*4,u=i(l,c,s);a.data[h]=a.data[h+1]=a.data[h+2]=u,a.data[h+3]=255}o.putImageData(a,0,0)});return r.wrapS=r.wrapT=Cn,r.colorSpace=qn,r}function Fp(n={}){let{color:t="#e2e5e6",suit:e="#192c48",helmet:i="#edfaff",number:s=27,style:r="sport"}=n,o=new ln,a=r==="electric",c=r==="classic",l=a?"E  /  48":c?"GT  /  4":"RS  /  2",h=new Zt(t),u=h.g>.52&&h.b>.52&&h.r>.52,f=u?wo:t,p=u?"#d82e21":a?"#77dfd2":c?"#ebc483":"#e5e7ec",m=u?wo:t,x=(v,M)=>new cn({vertexColors:!0,roughness:v,metalness:M,side:Ce}),g=new cs({vertexColors:!0,roughness:.29,metalness:.08,clearcoat:.65,clearcoatRoughness:.17,side:Ce}),d=x(.255,.83),b=x(.84,0),S=x(.55,.035),y=x(.86,.01),E=Np(256,256,73,(v,M,L)=>203+21*me((v+M)*De*.5)+12*ze((v-M)*De*.25)+32*L());E.repeat.set(2,2),Object.assign(b,{map:E,bumpMap:E,bumpScale:28e-5});let T=Array.from({length:256},(v,M)=>me(M*38.453)*ze(M*27.13)),I=Np(1024,256,87,(v,M,L)=>{let V=T[M]*.74+T[(M+1)%256]*.23,et=(L()+L()-1)*33,K=ze(M*.135+1.6*me(v*.037))*.48+me(M*.039+v*.012)*.28;return 187+36*V+et+20*K+(L()<.012?-50:0)});Object.assign(y,{map:I,roughnessMap:I,bumpMap:I,bumpScale:35e-5});let A=new Map;function _(v,M,L,V=g,et=0,K=0,pt=0,ot=0,gt=0,xt=0){M.index&&(M=M.toNonIndexed()),(ot||gt||xt)&&M.applyMatrix4(new Re().makeRotationFromEuler(new Pn(ot,gt,xt))),M.translate(et,K,pt);let yt=new Zt(L),kt=new Float32Array(M.attributes.position.count*3);for(let be=0;be<kt.length;be+=3){let Me=be/3,ke=M.attributes.position.getY(Me),yn=M.attributes.normal.getY(Me),Kn=(v===o?.4+.6*ki.smoothstep(ke,.045,.25):1)*(V===b?.88+.12*yn:1);kt[be]=yt.r*Kn,kt[be+1]=yt.g*Kn,kt[be+2]=yt.b*Kn}M.setAttribute("color",new nn(kt,3)),A.has(v)||A.set(v,new Map);let ce=A.get(v);ce.has(V)||ce.set(V,[]),ce.get(V).push(M)}let w=(v,M,L,V,et,K,pt,ot,gt,xt=.01,...yt)=>_(v,xt?new $c(pt,ot,gt,1,xt):new Sn(pt,ot,gt),L,M,V,et,K,...yt),U=(v,M,L,V,et,K,pt,ot,gt,...xt)=>_(v,new ls(1,16,10).scale(pt,ot,gt),L,M,V,et,K,...xt);function C(v,M,L,V,et,K,pt=K,ot=12){let gt=new q(...V),xt=new q(...et),yt=xt.clone().sub(gt),kt=new Os(pt,K,yt.length(),ot);kt.applyQuaternion(new _i().setFromUnitVectors(O_,yt.normalize())),gt.lerp(xt,.5),_(v,kt,L,M,gt.x,gt.y,gt.z)}function B(v,M,L,V,et,K=14){let pt=new Oi(et.map(ot=>new q(...ot)));_(v,new la(pt,K,V,8,!1),L,M)}function W(v,M,L,V=.36,et=.09){let K=new cn({map:L,roughness:V,metalness:et,side:Ce}),pt=new pe(M,K);return v.add(pt),pt.receiveShadow=!0,pt}let Q=(v,M,L,V,et,K,pt,ot=0,gt=0,xt=0)=>{let yt=W(v,new si(K,pt),M);return yt.position.set(L,V,et),yt.rotation.set(ot,gt,xt),yt},Y=String(s).padStart(2,"0"),$=$n(512,256,v=>{v.fillStyle=u?"#f1d263":"#ecd46c",v.fillRect(0,0,512,256),on(v,Nt,[0,0],[87,0],[30,256],[0,256]),on(v,Nt,[512,256],[425,256],[482,0],[512,0]),rn(v,Y,244,143,256,"#121823")}),G=$n(768,128,v=>{v.fillStyle=Nt,v.fillRect(0,0,768,128);for(let M=0;M<3;M++){let L=12+39*M;on(v,M===2?ci:f,[L,114],[L+32,114],[L+68,14],[L+36,14])}rn(v,"APEX",308,73,113,ci),rn(v,l,608,68,62,ci)});w(o,d,ye,0,.082,-.035,.595,.018,1.31,.007),C(o,d,ve,[-.575,.15,.544],[.575,.15,.544],.026);for(let v of[-1,1]){let M=v;B(o,g,f,.017,[[M*.305,.12,.696],[M*.312,.106,.42],[M*.361,.099,.23],[M*.339,.1,-.112],[M*.227,.132,-.49],[M*.221,.121,-.75],[M*.15,.112,-.83]]),B(o,d,we,.015,[[M*.34,.108,.266],[M*.59,.114,.231],[M*.595,.119,-.26],[M*.275,.123,-.395]]),C(o,g,f,[M*.203,.122,-.554],[M*.409,.139,-.527],.017),C(o,g,f,[M*.262,.114,-.395],[M*.404,.136,-.536],.014);for(let L of[.099,.173])w(o,d,ve,M*.418,L,-.531,.063,.009,.044,.004);C(o,d,we,[M*.431,.09,-.534],[M*.431,.183,-.534],.011),C(o,d,Ta,[M*.431,.179,-.534],[M*.431,.192,-.534],.014,.014,6),C(o,d,Nt,[M*.431,.19,-.534],[M*.431,.194,-.534],.006,.006,6),C(o,d,we,[M*.413,.14,-.53],[M*.523,.14,-.53],.021,.014,24),C(o,d,ve,[M*.431,.139,-.527],[M*.416,.143,-.436],.011),C(o,d,we,[M*.015,.152,-.305],[M*.415,.159,-.436],.006),C(o,d,ve,[M*.067,.154,-.322],[M*.36,.158,-.418],.008,.008,8),C(o,d,Ta,[M*.361,.158,-.418],[M*.376,.158,-.423],.01,.01,6),C(o,d,ve,[M*.415,.142,-.436],[M*.415,.17,-.436],.013),C(o,d,we,[M*.415,.17,-.436],[M*.415,.177,-.436],.009,.009,6);for(let L of[-.61,.54])C(o,d,ve,[0,.08,L],[M*.27,.122,L],.016);w(o,d,Nt,M*.336,.16,.54,.055,.17,.163,.01),C(o,d,Ta,[M*.308,.15,.54],[M*.374,.15,.54],.052)}let nt=Un(o,-.248,.15,.544);C(nt,d,we,[-.005,0,0],[.005,0,0],.099,.099,40),C(nt,d,ye,[-.008,0,0],[.008,0,0],.064,.064,32),C(nt,d,Ta,[-.033,0,0],[.033,0,0],.04,.04,24);for(let v=0;v<24;v++){let M=v*sn/24,L=v%2?.089:.078;C(nt,d,Nt,[-.0055,L*me(M),L*ze(M)],[.0055,L*me(M),L*ze(M)],.0032,.0032,6),v%4===0&&C(nt,d,we,[-.011,.052*me(M),.052*ze(M)],[.011,.052*me(M),.052*ze(M)],.005,.005,6)}w(nt,d,"#992318",0,.051,.065,.069,.068,.053,.011,-.62),B(o,S,Nt,.005,[[-.245,.234,.58],[-.276,.256,.55],[-.27,.14,.261],[-.301,.124,-.13],[-.18,.14,-.63]]);let it=[],Mt=$n(512,512,v=>{v.translate(256,256),v.fillStyle="#19191b",v.fillRect(-256,-256,512,512);for(let M of[171,177,184,244,248])v.strokeStyle=M===184?"#141417":"#313135",v.lineWidth=M===184?4:2,v.beginPath(),v.arc(0,0,M,0,sn),v.stroke();for(let M=0;M<2;M++){let L=M?"M 2   •   1 1 × 4 . 5 0":"A P E X     R A C I N G";for(let V=0;V<L.length;V++)v.save(),v.rotate((V-(L.length-1)/2)*.075),rn(v,L[V],0,-217,M?18:24,M?"#6f6b61":"#b0a887"),v.restore();v.rotate(De)}});for(let v of[!0,!1]){let M=v?.141:.153,L=v?.134:.195;for(let V of[-1,1]){let et=Un(o,V*.548,M,v?-.53:.544),K=Un(et);it.push({front:v,s:V,pivot:et,w:K,R:M});let pt=[[.49,.563],[.517,.69],[.509,.83],[.495,.889],[.469,.945],[.434,.974],[.373,.991],[.298,.998],[.18,1],[0,1.001],[-.18,1],[-.298,.998],[-.373,.991],[-.434,.974],[-.469,.945],[-.495,.889],[-.509,.83],[-.517,.69],[-.49,.563]],ot=Ne(52,pt.length-1,(xt,yt,kt)=>[pt[kt][0]*L,M*pt[kt][1]*me(xt*sn),M*pt[kt][1]*ze(xt*sn)]),gt=ot.attributes.normal;for(let xt=0;xt<pt.length;xt++){let yt=xt*53,kt=yt+52,ce=new q().fromBufferAttribute(gt,yt).add(new q().fromBufferAttribute(gt,kt)).normalize();for(let be of[yt,kt])gt.setXYZ(be,ce.x,ce.y,ce.z)}_(K,ot,"#28282a",y);for(let xt of[-1,1]){let yt=xt*L*.514;if(v||V===xt){let kt=Ne(44,4,(be,Me)=>[yt*(.973+.044*me(De*(Me+.055))),M*(.57+.291*Me)*me(be*sn),M*(.57+.291*Me)*ze(be*sn)]),ce=kt.attributes.uv;for(let be=0;be<ce.count;be++){let Me=ce.getX(be)*sn,ke=.33+ce.getY(be)*.17;ce.setXY(be,.5+ke*ze(Me)*-xt,.5+ke*me(Me))}W(K,kt,Mt,.82,.01)}_(K,new zs(M*.562,.0034,6,40),we,d,yt,0,0,0,De/2),_(K,new zs(M*.531,.002,5,36),ve,d,yt*.91,0,0,0,De/2),_(K,new Os(.56*M,.516*M,L*.26,36,1,!0),ve,d,yt*.735,0,0,0,0,-xt*De/2),C(K,d,ve,[yt*.44,0,0],[yt*.97,0,0],.033,.025,20),C(K,d,we,[yt*.95,0,0],[yt*1.09,0,0],.022,.022,20),C(K,d,ye,[yt*1.04,0,0],[yt*1.12,0,0],.016,.016,6);for(let kt=0;kt<6;kt++){let ce=kt*sn/6;C(K,d,ve,[yt*.88,.021*me(ce),.021*ze(ce)],[yt*.63,M*.536*me(ce+.18),M*.536*ze(ce+.18)],.011,.008,6),C(K,d,kt%2?we:Ta,[yt*.85,.03*me(ce),.03*ze(ce)],[yt*1.014,.03*me(ce),.03*ze(ce)],.0042,.0042,6)}}C(K,d,Nt,[-L*.263,0,0],[L*.263,0,0],M*.547,M*.547,32)}}let St=[];for(let v of[-1,1]){let M=v*(a?.657:.632),L=c?.172:.202,V=Un(o,M,.091,-.016);St.push(V);let et=$n(1024,320,ot=>{ot.fillStyle=t,ot.fillRect(0,0,1024,320),ot.save(),v>0&&(ot.translate(1024,0),ot.scale(-1,1)),on(ot,ci,[0,320],[0,242],[226,60],[787,60],[1e3,0],[1024,320]),on(ot,Nt,[0,320],[0,262],[246,79],[813,79],[1024,4],[1024,320]),on(ot,p,[0,320],[0,304],[255,102],[285,102],[30,320]),on(ot,t,[280,320],[486,254],[941,254],[1024,138],[1024,320]),ot.restore(),ot.drawImage(G.image,236,115,537,98)}),K=(ot,gt)=>{let xt=(v>0?.5-ot:ot-.5)*.677,yt=zu(xt)/.3385;return[-v*(.003+.071*yt**6+.012*(2*gt-1)**4),L*gt+.015*(xt+.25),xt]};W(V,Ne(32,9,K),et);for(let ot of[0,1])_(V,Ne(32,5,(gt,xt)=>{let yt=K(gt,ot);return[yt[0]-v*xt*(.178+.036*gt),yt[1]+(ot?1:-1)*.016*me(xt*De)-.03*xt*ot,yt[2]*(1-.15*xt)]}),ot?t:Nt,g),_(V,Ne(8,6,(gt,xt)=>{let yt=K(ot,xt);return[yt[0]-v*gt*(.178+.036*ot),yt[1]-.03*gt*xt,yt[2]*(1-.15*gt)]}),Nt,g);_(V,Ne(32,6,(ot,gt)=>{let xt=K(ot,gt);return[xt[0]-v*(.178+.036*ot),xt[1]-.03*gt,xt[2]*.85]}),Nt,g);let pt=(ot,gt,xt=.001)=>{let yt=K(ot,1);return[yt[0]-v*gt*(.178+.036*ot),yt[1]+.016*me(gt*De)-.03*gt+xt,yt[2]*(1-.15*gt)]};for(let[ot,gt,xt]of[[.06,.048,f],[.136,.023,Nt],[.904,.044,Nt]])_(V,Ne(32,3,(yt,kt)=>pt(yt,ot+gt*kt)),xt,g);for(let ot of[.112,.89])for(let gt of[.214,.745]){let[xt,yt,kt]=pt(ot,gt);C(V,d,ve,[xt,yt-.004,kt],[xt,yt+.002,kt],.006,.006,12),C(V,d,Nt,[xt,yt+.002,kt],[xt,yt+.003,kt],.003,.003,6)}w(V,S,Nt,-v*.099,L+.002,.124,.13,.011,.153,.005,0,v*.19),w(V,g,Nt,-v*.215,.09,0,.085,.162,.599,.035),w(V,g,Nt,-v*.1,-.011,0,.2,.034,.66,.015);for(let ot=0;ot<3;ot++)w(V,g,Nt,-v*.095,L+.011,.073+ot*.045,.101,.014,.021,.006,0,v*.19,0);a&&w(V,g,p,-v*.048,L+.008,-.157,.024,.01,.221,.004)}let It=c?.571:.61,Ft=$n(2048,512,v=>{v.fillStyle=t,v.fillRect(0,0,2048,512),v.fillStyle=Nt,v.fillRect(0,306,2048,206);for(let M=0;M<2;M++)v.save(),M&&(v.translate(2048,0),v.scale(-1,1)),on(v,Nt,[0,98],[25,134],[86,205],[315,302],[430,365],[0,365]),on(v,f,[49,0],[78,0],[135,161],[334,259],[624,362],[554,369],[118,184]),on(v,u?"#d9a147":ci,[83,0],[97,0],[153,146],[315,233],[142,158]),on(v,f,[0,340],[600,352],[378,374],[0,380]),v.restore();v.drawImage(G.image,796,318,456,64);for(let M=1;M<=720;M++){let L=1024+1024*me(M*14.79),V=394+77*ze(M*75.533);v.fillStyle=M%3===0?"#48484955":"#16141444",v.fillRect(L,V,1+14*zu(me(M*1.32)),M%4+1)}}),at=[[.084,-.874],[.073,-.943],[.076,-.976],[.089,-.993],[.12,-.989],[.144,-.971],[.15,-.949],[.149,-.91],[.137,-.861],[.123,-.842],[.104,-.842],[.084,-.874]],st=(v,M)=>{let L=v*v;return[v*It,at[M][0]-.018+.009*L+.052*L**4,at[M][1]+.04+.099*L+.025*L**3]},dt=Ne(64,at.length-1,(v,M,L)=>st(1-2*v,L));W(o,dt,Ft,.34,.065).castShadow=!0;for(let v of[-1,1]){_(o,Ne(4,at.length-1,(M,L,V)=>{let[et,K,pt]=st(v,V);return[et+v*.011*me(M*De/2),K*(1-M)+.17*M,pt*(1-M)-.753*M]}),Nt,S);for(let M of[-.802,-.726])C(o,d,we,[v*(It+.008),.17,M],[v*(It+.014),.17,M],.005,.005,6);B(o,d,ve,.011,[[v*.211,.121,-.695],[v*.24,.119,-.78],[v*.321,.116,-.856]]),C(o,d,Nt,[v*.173,.13,-.747],[v*.082,.305,-.535],.009)}let _t=$n(512,1024,(v,M,L)=>{v.fillStyle=t,v.fillRect(0,0,M,L);for(let V=0;V<2;V++)v.save(),V&&(v.translate(M,0),v.scale(-1,1)),on(v,Nt,[0,0],[56,0],[28,560],[90,811],[79,1024],[0,1024]),on(v,f,[68,0],[97,0],[50,492],[146,866],[115,1024],[93,1024],[117,851],[36,533]),v.restore();v.drawImage($.image,92,124,328,210),v.drawImage(G.image,64,383,384,77)}),ft=(v,M)=>{let L=1-2*v,V=.071+.035*(1-M)**4+.065*M**4;return[L*V,.158+M*.384-.043*me(M*De)-(.012+.016*M**5)*L*L,-.887+.391*M+.033*L*L-.026*me(M*De)]};W(o,Ne(32,24,ft),_t,.32,.06).castShadow=!0,_(o,Ne(32,24,(v,M)=>{let[L,V,et]=ft(v,M);return[L,V-.012,et+.023]}),t,g);for(let v of[0,1])_(o,Ne(24,5,(M,L)=>{let[V,et,K]=ft(v,M);return[V+(1-2*v)*.004*me(L*De),et-.012*L,K+.023*L]}),f,g),_(o,Ne(32,8,(M,L)=>{let[V,et,K]=ft(M,v);return[V,et-.012*L+.006*me(L*De),K+.023*L]}),t,g);for(let v of[-1,1]){B(o,d,we,.0055,[[v*.036,.42,-.274],[v*.069,.438,-.362],[v*.077,.482,-.429],[v*.079,.508,-.476]]),B(o,d,ye,.004,[[v*.118,.179,-.55],[v*.097,.325,-.497],[v*.083,.452,-.434],[v*.078,.482,-.43]]);for(let[M,L]of[[.503,-.463],[.454,-.382]])w(o,d,ve,v*.074,M,L,.021,.024,.021,.003,-.47),C(o,d,we,[v*.074,M,L],[v*.074,M+.009,L+.015],.006,.006,6),C(o,d,Nt,[v*.074,M+.009,L+.014],[v*.074,M+.009,L+.016],.003,.003,6);for(let M of[.468,.488])C(o,d,ve,[v*.004,M,-.504],[v*.069,M,-.485],.004)}B(o,d,ve,.007,[[-.071,.47,-.422],[-.041,.478,-.442],[0,.479,-.445],[.041,.478,-.442],[.071,.47,-.422]]);for(let v of[.105,.227])B(o,S,Nt,.026,[[-.622,v,.694],[-.61,v,.784],[-.466,v,.824],[0,v,.85],[.466,v,.824],[.61,v,.784],[.622,v,.694]],24);for(let v of[-1,1]){for(let M of[.266,.548])w(o,S,Nt,v*M,.16,.854-.125*M*M,.087,.171,.058,.02);C(o,d,ve,[v*.277,.132,.605],[v*.273,.164,.823],.022)}if(w(o,g,Nt,0,.207,.861,.278,.173,.044,.02),Q(o,$,0,.206,.884,.255,.138),a){w(o,d,ye,0,.236,.608,.791,.194,.23,.022),w(o,d,"#707d85",0,.319,.608,.798,.009,.238,.004),w(o,S,Nt,0,.332,.608,.793,.018,.234,.006),w(o,g,t,0,.349,.608,.781,.024,.216,.011),w(o,S,ye,0,.361,.608,.388,.012,.16,.007),Q(o,G,0,.368,.608,.351,.063,-De/2);for(let v=-8;v<=8;v++)w(o,d,ve,.041*v,.228,.725,.009,.118,.025,.003),v%2===0&&C(o,d,we,[.041*v,.302,.721],[.041*v,.302,.728],.005,.005,6);for(let v of[-1,1]){for(let M of[.234,.34]){w(o,d,ye,v*M,.362,.608,.023,.009,.214,.003),w(o,d,ye,v*M,.344,.716,.023,.042,.008,.003);for(let L of[.52,.69])C(o,d,we,[v*M,.365,L],[v*M,.372,L],.006,.006,6),C(o,d,Nt,[v*M,.372,L],[v*M,.373,L],.003,.003,6)}for(let M=0;M<6;M++)w(o,S,Nt,.285*v,.362,.544+M*.025,.055,.006,.01,.003);C(o,d,ve,[v*.291,.278,.508],[v*.291,.278,.482],.027,.027,6),C(o,S,Nt,[v*.291,.278,.482],[v*.311,.278,.448],.021,.018,14),B(o,S,"#d7551c",.011,[[v*.301,.278,.459],[v*.364,.313,.395],[v*.404,.248,.31],[v*.414,.204,.231]]),B(o,S,Nt,.007,[[v*.271,.263,.502],[v*.344,.3,.395],[v*.386,.24,.31],[v*.399,.204,.231]])}}else{w(o,d,"#5e656b",.303,.236,.389,.208,.184,.221,.038);let v=Un(o,.304,.285,.4);v.rotation.x=.23;for(let M=0;M<9;M++)w(v,d,M===8?Nt:ve,0,.021*M,0,.159,.014,.174,.007);C(v,d,ye,[0,-.05,0],[0,.148,0],.079,.071,22);for(let M of[-.056,.056])for(let L of[-.064,.064])C(v,d,Nt,[M,0,L],[M,.177,L],.006),C(v,d,we,[M,.176,L],[M,.181,L],.009,.009,6),C(v,d,ye,[M,.181,L],[M,.182,L],.004,.004,6);C(v,d,we,[0,.151,0],[0,.185,0],.018,.016,6),C(v,d,ci,[0,.185,0],[0,.199,0],.011),C(v,S,Nt,[0,.199,0],[0,.21,0],.014),C(o,d,ve,[.36,.198,.372],[.408,.198,.372],.093,.079,32),C(o,d,ye,[.407,.198,.372],[.415,.198,.372],.062,.062,28),C(o,d,we,[.415,.198,.372],[.426,.198,.372],.029,.024,18);for(let M=0;M<10;M++){let L=sn*M/10;for(let[V,et]of[[.043,Nt],[.071,we]]){let K=V<.061?.416:.408;C(o,d,et,[K-.002,.198+V*me(L),.372+V*ze(L)],[K+.002,.198+V*me(L),.372+V*ze(L)],V<.061?.01:.004,V<.061?.01:.004,8)}}for(let M of[-1,1]){C(o,S,ye,[.304+M*.034,.277,.197],[.304+M*.034,.339,.312],.028,.024,18);for(let L=0;L<5;L++)C(o,d,L===0||L===4?ve:Nt,[.304+M*.034,.304+L*.006,.25+L*.011],[.304+M*.034,.307+L*.006,.255+L*.011],.029,.029,16)}B(v,S,Nt,.006,[[.071,.08,.06],[.095,.019,.031],[.093,-.008,-.083],[.053,.037,-.136],[-.066,.043,-.133]]),B(v,d,"#c2aa85",.004,[[-.071,.07,-.06],[-.086,.097,-.14],[-.107,.043,-.15],[-.14,-.07,-.18]]);for(let M of[-1,1])B(o,d,ve,.008,[[M*.203,.193,.565],[M*.192,.227,.665],[M*.174,.238,.682]]);for(let M of[-.246,-.233,.14,.153])_(o,new zs(c?.05:.061,.0025,6,30),we,d,M,.284,.683,0,De/2);C(o,d,"#63503d",[-.321,.284,.682],[-.265,.284,.682],.026,c?.044:.058,28),C(o,d,"#63503d",[.176,.284,.682],[.261,.284,.682],c?.047:.054,.028,28),_(o,new zs(.024,.0025,6,30),ve,d,-.359,.284,.682,0,De/2),B(v,g,Nt,.009,[[0,.18,0],[0,.223,.036],[.06,.192,.06],[.05,.041,.067]]),B(o,d,ve,.032,[[.31,.346,.413],[.387,.32,.555],[.364,.29,.674],[.129,.286,.706],[-.135,.29,.678]]),C(o,d,c?ye:"#826b57",[-.265,.284,.682],[.176,.285,.683],c?.044:.061,.054,22),C(o,d,we,[-.356,.284,.682],[-.263,.284,.682],.026),C(o,d,Nt,[-.359,.284,.682],[-.353,.284,.682],.021);for(let M of[-.224,.13])C(o,d,we,[M-.012,.284,.683],[M+.012,.284,.683],c?.055:.063);if(c){w(o,d,ye,-.298,.17,.375,.182,.051,.287,.012),w(o,g,t,-.298,.246,.378,.17,.165,.267,.037),w(o,S,Nt,-.298,.233,.378,.174,.008,.271,.004);for(let M of[.291,.465])B(o,d,ye,.005,[[-.379,.172,M],[-.388,.288,M],[-.375,.318,M],[-.345,.331,M],[-.252,.331,M],[-.215,.313,M],[-.211,.195,M]],20),C(o,d,we,[-.39,.222,M],[-.399,.222,M],.008,.008,6);C(o,d,ve,[-.298,.32,.378],[-.298,.339,.378],.043,.039,26),C(o,S,Nt,[-.298,.339,.378],[-.298,.357,.378],.034,.034,24);for(let M=0;M<14;M++){let L=-.298+.034*me(M*sn/14),V=.378+.034*ze(M*sn/14);C(o,S,ye,[L,.341,V],[L,.356,V],.003,.003,6)}B(o,S,Nt,.005,[[-.298,.352,.378],[-.298,.384,.39],[-.271,.392,.421],[-.23,.356,.455],[-.179,.238,.483]]),Q(o,G,-.384,.272,.378,.126,.028,0,-De/2)}else{let M=Un(o,-.297,.345,.352);M.rotation.set(-.26,-.13,.12),w(M,d,ye,0,0,0,.167,.296,.047,.008);for(let L of[-1,1])w(M,d,ve,0,.146*L,0,.189,.034,.068,.009);for(let L=-6;L<=6;L++)w(M,d,ve,.012*L,0,.001,.003,.246,.056,0);B(o,g,Nt,.017,[[-.24,.501,.342],[-.198,.406,.492],[0,.306,.522],[.244,.336,.419]])}w(o,S,Nt,.297,.272,.141,.144,.13,.217,.043),w(o,S,ye,.297,.265,.139,.149,.006,.22,.003);for(let M of[-1,1])C(o,S,ye,[.297+M*.032,.281,.047],[.297+M*.032,.29,.005],.024,.026,20),C(o,S,Nt,[.297+M*.032,.29,.006],[.297+M*.032,.291,.002],.019,.019,20);Q(o,G,.297,.338,.132,.123,.028,-De/2)}let Ut=Un(o);w(o,b,Nt,0,.203,.133,.361,.165,.415,.063),_(Ut,Ne(32,20,(v,M)=>{let L=v*2-1;return[L*(.165+.017*me(M*De)),.175+.388*M-.018*L*L*M,.36+.069*(M-.5)-.169*L**4]}),Nt,S),B(Ut,S,ye,.006,Array.from({length:13},(v,M)=>{let L=M/6-1;return[L*.165,.563-.018*L*L,.3945-.169*L**4]}));for(let v of[-1,1]){B(o,d,ve,.007,[[v*.321,.103,.315],[v*.265,.216,.336],[v*.127,.413,.328]]);for(let M of[.314,.43,.526]){let L=.365+.17*(M-.36)-.034;C(Ut,d,we,[v*.122,M,L-.025],[v*.122,M,L+.01],.009,.009,12),C(Ut,d,Nt,[v*.122,M,L+.01],[v*.122,M,L+.011],.004,.004,6)}}for(let v of[-1,1])U(Ut,g,Nt,v*.175,.322,.185,.045,.163,.173,.16),w(o,y,Nt,v*.125,.18,-.663,.096,.209,.024,.011,-.32),w(o,d,ve,v*.128,.185,-.682,.064,.121,.019,.007,-.32),C(o,d,ye,[v*.118,.081,-.69],[v*.128,.206,-.696],.012);let lt=Un(Ut),mt=Lp({root:o,driver:lt,suit:e,suitTrim:m,mapTexture:$n});C(lt,b,Nt,[0,.646,.199],[0,.76,.174],.077,.07,32),C(lt,b,m,[0,.688,.187],[0,.699,.185],.092,.09,36),C(lt,b,ci,[0,.696,.185],[0,.6985,.184],.091,.091,36);function z(v,M){if(M<=v[0][0])return v[0];if(M>=v[v.length-1][0])return v[v.length-1];let L=v.findIndex(K=>K[0]>=M),V=v[L-1],et=v[L];return V.map((K,pt)=>K+(et[pt]-K)*(M-V[0])/(et[0]-V[0]))}w(Ut,S,Nt,0,.455,.381,.219,.139,.015,.007,-.17),Q(Ut,$,0,.456,.391,.196,.115,-.17);let vt=Un(Ut,0,.823,.162);vt.rotation.x=-.085;let wt=[[-.128,.09,.107,-.019],[-.106,.116,.132,-.021],[-.044,.127,.15,-.014],[.016,.132,.146,-.004],[.067,.126,.138,0],[.105,.105,.117,0],[.131,.074,.082,0],[.146,.038,.044,0],[.15,.001,.001,0]],Dt=(v,M,L=1,V=0)=>{let[et,K,pt,ot]=M;return[L*K*me(v),et+V,ot-L*pt*ze(v)]},Pt=Array.from({length:4},(v,M)=>new Oi(wt.map((L,V)=>new q(V,L[M],0)),!1,"catmullrom",.43)),se=Array.from({length:41},(v,M)=>Pt.map(L=>L.getPoint(M/40).y));function Lt(v,M,L,V=i){v.fillStyle=V,v.fillRect(0,0,M,L);for(let et=0;et<2;et++)v.save(),et&&(v.translate(M,0),v.scale(-1,1)),on(v,Nt,[180,0],[280,0],[276,215],[404,322],[702,406],[433,386],[173,264]),on(v,f,[293,0],[323,0],[354,202],[502,313],[719,392],[488,326],[301,217]),on(v,Nt,[0,432],[252,516],[556,550],[739,597],[699,634],[310,612],[0,532]),on(v,f,[0,540],[310,621],[704,645],[745,680],[216,659],[0,587]),on(v,ci,[0,491],[260,559],[557,578],[288,574],[0,499]),v.restore();v.fillStyle=Nt,v.fillRect(0,718,M,50),v.fillStyle=ye,v.fillRect(0,714,M,5)}let Yt=$n(1536,768,Lt),ee=W(vt,Ne(64,40,(v,M,L)=>Dt((.5-v)*sn,se[L])),Yt,.2,.12);ee.material.dispose(),ee.material=new cs({map:Yt,roughness:.24,clearcoat:.79,clearcoatRoughness:.14,side:Ce}),ee.castShadow=!0,C(vt,b,Nt,[0,-.127,-.011],[0,-.108,-.011],.099,.109,26);for(let v of[-1,1]){for(let M of[-.08,-.071,-.062])w(vt,S,Nt,.087*v,M,-.118,.033,.004,.007,.002,0,-v*.83,-v*.31);for(let M of[.072,.089])U(vt,S,Nt,v*.057,.099-(M-.072),M,.01,.005,.015,-.61,0,v*.16);C(vt,d,ve,[.127*v,.005,-.021],[.139*v,.005,-.021],.015,.015,20),C(vt,d,Nt,[.139*v,.005,-.021],[.14*v,.005,-.021],.007,.007,6),w(vt,g,Nt,.014*v,.114,-.097,.02,.012,.045,.005,-.69,0,.15*v)}let ae=(v,M,L)=>{let V=(v-.5)*2.89,et=L+.006*me(De*M);return[(.136+et)*me(V),(-.049+.1*M)*(1-.44*(2*v-1)**2)+.01,-.009-(.158+et)*ze(V)]};_(vt,Ne(40,8,(v,M)=>ae(v,M,0)),Nt,S);let k=new cs({vertexColors:!0,metalness:.57,roughness:.085,clearcoat:.84,clearcoatRoughness:.095,side:Ce});_(vt,Ne(40,12,(v,M)=>ae(.972-v*.944,.061+.846*M,.002)),a?"#144448":"#193452",k);for(let v of[.06,.89])_(vt,Ne(40,2,(M,L)=>ae(.034+.932*M,v+.018*L,.003)),ye,d);for(let v of[-1,1])C(vt,d,we,[v*.108,.022,-.109],[v*.113,.022,-.115],.004,.004,12),C(vt,S,Nt,[v*.104,.022,-.104],[v*.112,.022,-.114],.007,.007,12);w(vt,g,Nt,0,-.083,-.164,.061,.033,.012,.006,-.15);for(let v of[-.075,-.083,-.091])w(vt,g,ye,0,v,-.171,.05,.003,.006,.001);for(let v of[!0,!1])W(vt,Ne(16,4,(M,L)=>{let V=z(se,(v?.028:.068)+.024*L);return Dt((v?De:0)+(.5-M)*1.02,V,1.009)}),G);C(o,d,ve,[0,.109,-.471],[0,.437,-.201],.016);for(let v of[-1,1])C(o,d,Nt,[v*.123,.117,-.263],[0,.351,-.289],.014);let P=Un(o,0,.437,-.201);P.rotation.x=-.736;let J=Un(P),rt=$n(576,372,()=>{}),bt=Q(J,rt,0,-.004,.0282,.171,.11);bt.material.dispose(),bt.material=new yi({map:rt,toneMapped:!1});let ut=$n(1024,192,(v,M,L)=>{v.fillStyle="#ebe8df",v.fillRect(0,0,M,L),rn(v,"APEX",268,105,143,"#282d31"),rn(v,"RACING",712,104,108,"#323639","center","italic 600");for(let V of[16,980])v.fillStyle=wo,v.fillRect(V,0,15,192);v.setLineDash([9,5]),v.strokeStyle="#92857e",v.lineWidth=3,v.strokeRect(6,9,M-12,L-18)}),Ht=(v,M,L)=>[(.152+L*ze(M))*me(v),(.116+L*ze(M))*ze(v),L*me(M)];_(J,Ne(72,12,(v,M)=>Ht(v*sn,M*sn,.0175)),Nt,b),_(J,Ne(28,12,(v,M)=>Ht((v-.5)*1.85,M*sn,.019)),ci,b),W(J,Ne(18,8,(v,M)=>Ht((v-.5)*1.05,De/2+(.5-M)*1.68,.0197)),ut,.73,0);for(let v of[-1,1]){for(let[M,L]of[[.553,wo],[.64,Nt],[.818,wo]])_(J,Ne(3,12,(V,et)=>Ht(v*(M+.052*V),et*sn,.0199)),L,b);for(let M of[-.065,-.028])w(J,d,ye,v*.09,M,-.011,.111,.018,.009,.004,0,0,v*.09),C(J,d,we,[v*.056,M,-.005],[v*.125,M+.004,-.005],.0025);w(J,d,Nt,v*.024,-.089,-.015,.016,.072,.01,.004,0,0,v*.31),C(J,d,we,[v*.029,-.08,-.008],[v*.029,-.08,.001],.008,.008,12),C(J,d,Nt,[v*.029,-.08,-.001],[v*.029,-.08,.002],.004,.004,6),B(J,S,Nt,.004,[[v*.069,-.036,-.026],[v*.077,-.074,-.032],[v*.033,-.083,-.056],[0,-.037,-.072]])}C(J,d,ve,[0,-.051,-.044],[0,-.051,-.002],.041,.041,32),C(J,d,Nt,[0,-.051,-.009],[0,-.051,.001],.036,.036,32),C(J,d,we,[0,-.051,.001],[0,-.051,.004],.021,.021,24),C(J,d,ye,[0,-.051,.004],[0,-.051,.007],.013,.013,6),w(J,S,Nt,0,-.004,0,.19,.129,.047,.012),w(J,d,ve,0,-.004,.019,.185,.124,.013,.006),w(J,S,Nt,0,-.004,.023,.181,.12,.01,.005);for(let v of[-1,1]){for(let L of[-.054,.046])C(J,d,we,[v*.086,L,.026],[v*.086,L,.03],.003,.003,12),C(J,d,Nt,[v*.086,L,.029],[v*.086,L,.0305],.0016,.0016,6);for(let L of[.028,.062])w(J,S,ci,v*L,-.048,.03,.018,.008,.005,.002),w(J,S,ye,v*L,-.048,.033,.008,.001,.001,0);let M=Un(J,v*.149,.009,.004);M.name="glove",M.rotation.z=-v*.105,Rp({hand:M,s:v,put:_,ball:U,pipe:B,rod:C,box:w,surface:Ne,fabric:b,scarlet:wo,dark:Nt,white:ci,graphite:ye,suitTrim:m,mapTexture:$n})}for(let[v,M]of A)for(let[L,V]of M){let et=Up(V),K=new pe(et,L);K.castShadow=!0,K.receiveShadow=!0,v.add(K);for(let pt of V)pt.dispose()}A.clear();let Et=$n(256,256,v=>{v.scale(128,128),v.translate(1,1);let M=(L,V,et,K,pt)=>{v.save(),v.translate(L,V),v.scale(et,K);let ot=v.createRadialGradient(0,0,0,0,0,1);ot.addColorStop(0,"rgba(0,0,0,"+pt+")"),ot.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=ot,v.fillRect(-1,-1,2,2),v.restore()};M(0,0,.98,1,.8),M(0,.32,.73,.69,.55);for(let L of[-1,1])M(.61*L,.446,.19,.131,1),M(.61*L,-.455,.23,.15,1)}),Ot=new pe(new si(1.8,2.38),new yi({map:Et,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));Ot.rotation.x=-De/2,Ot.position.y=.008,o.add(Ot);let Bt=Un(o),Tt=new yi({colorWrite:!1,depthWrite:!1,side:Ce}),O=[];for(let v of[Ut,lt,vt]){let M=Un(Bt);O.push([v,M]);for(let L of v.children){if(!L.isMesh||!L.castShadow)continue;let V=new pe(L.geometry,Tt);V.castShadow=!0,V.position.copy(L.position),V.quaternion.copy(L.quaternion),V.scale.copy(L.scale),M.add(V)}}let R=new q(0,.86,.3),F=new q(0,-.31,-3.7),H=-1,X=-1;function D({steer:v=0,speed:M=0,rpm:L=0,first:V=!1,time:et=0,dt:K=0}={}){Ut.visible=!V,Bt.visible=V;for(let yt of St)yt.visible=!V;vt.rotation.y=-v*.23,vt.rotation.z=-v*.09,lt.rotation.z=-.024*v,lt.position.x=-.006*v,vt.position.x=.015*v,J.rotation.z=-v*.555;for(let{front:yt,pivot:kt,w:ce,R:be,s:Me}of it)yt&&(kt.rotation.y=-v*(.417+.055*v*Me)),ce.rotation.x=(ce.rotation.x-M*K/be)%sn;if(mt(v),V)for(let[yt,kt]of O)kt.position.copy(yt.position),kt.quaternion.copy(yt.quaternion),kt.scale.copy(yt.scale);let pt=Math.round(zu(M)*3.6),ot=Math.round(L/10)*10;if(H===pt&&X===ot)return;H=pt,X=ot;let gt=rt.image.getContext("2d");gt.fillStyle="#15171b",gt.fillRect(0,0,576,372),rn(gt,"APEX",66,25,32,ci),rn(gt,l,505,25,22,"#abb2b8");for(let yt=0;yt<8;yt++){let kt=ot>(yt+1)*1440;gt.fillStyle=kt?yt<4?"#75ee87":yt<6?"#ffcd61":"#fa4433":"#394043",gt.shadowColor=gt.fillStyle,gt.shadowBlur=kt?14:0,gt.beginPath(),gt.arc(157+yt*37,26,14,0,sn),gt.fill()}gt.shadowBlur=0;let xt=gt.createLinearGradient(0,54,0,291);xt.addColorStop(0,"#aab9ab"),xt.addColorStop(.21,"#e5e8d6"),xt.addColorStop(1,"#c7d1c3"),gt.fillStyle=xt,gt.fillRect(52,56,472,237),gt.fillStyle="#39433e",gt.fillRect(54,219,468,4),gt.fillRect(337,97,4,119);for(let yt=0;yt<46;yt++)gt.fillStyle=yt*282<ot?"#25302b":"#9da893",gt.fillRect(61+10*yt,68,7,22);rn(gt,"RPM",198,115,31,ye,"center","600"),rn(gt,"KM/H",432,115,31,ye,"center","600"),rn(gt,ot,196,174,88,Nt,"center","bold"),rn(gt,pt,434,174,92,Nt,"center","bold"),rn(gt,"No. "+Y,139,259,42,ye,"center","600"),rn(gt,a?"EV":c?"GT":"RS",461,259,39,ye),rn(gt,"●",27,151,48,"#76e7b0"),rn(gt,"+",549,136,36,"#b6bcc0"),rn(gt,"−",549,205,36,"#b6bcc0"),rn(gt,"REC",287,336,26,"#df695c"),rt.needsUpdate=!0}D();function Z(v,M){if(v==="suit"&&mt.dye(M),v==="helmet"){let L=Yt.image;Lt(L.getContext("2d"),L.width,L.height,M),Yt.needsUpdate=!0}}return{root:o,eye:R,look:F,update:D,recolor:Z}}var Op=-.03,Bp=(n,t)=>[n.x-n.tz*t,n.z+n.tx*t];function z_(n,t,e,i,s){let r=1;for(let f=0;f<n;f++){let p=e(f);r=Math.max(r,Math.abs(p.x),Math.abs(p.z))}let o=1/(2*(r+t+3)),a=s*o,c=new Uint8Array(s*s),l=Math.ceil(.45*a);function h(f,p){let m=s/2-.5+a*f[0],x=s/2-.5+a*f[1],g=(p[0]-f[0])*a,d=(p[1]-f[1])*a,b=g*g+d*d||1,S=Math.floor(m+Math.min(0,g))-l,y=Math.ceil(m+Math.max(0,g))+l,E=Math.floor(x+Math.min(0,d))-l,T=Math.ceil(x+Math.max(0,d))+l;for(let I=E;I<=T;++I)for(let A=S;A<=y;++A){let _=Math.max(0,Math.min(1,((A-m)*g+(I-x)*d)/b)),w=(A-m-_*g)**2+(I-x-_*d)**2,U=Math.round(255*(1-Math.sqrt(w)/(.45*a))),C=I*s+A;U>c[C]&&(c[C]=U)}}for(let f=0;f<n;f++){let p=e(f),m=e(f+1),x=t+(i(f)?.685:.3);for(let g of[-1,1])h(Bp(p,g*x),Bp(m,g*x))}let u=new Mi(c,s,s,xo);return u.generateMipmaps=!0,u.minFilter=Wn,u.magFilter=Ue,u.anisotropy=4,u.needsUpdate=!0,{map:u,scale:o}}function k_(n,t,e){let i=new cn({map:n,metalness:0,roughness:1,color:e?"#f1f1dc":"#ffffff"});return i.shoulderMask=t.map,i.onBeforeCompile=s=>{s.uniforms.edgeField={value:t.map},s.uniforms.fieldScale={value:t.scale},s.fragmentShader=`uniform sampler2D edgeField; uniform float fieldScale;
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
      `)},i}function V_(n){let t=new Ee,e=[],i=[],s=[],r=[];for(let o=0;o<n;o++){let b=function(S,y,E){e.push(c*f+x*S*h-y*g*u,S*p,l*f+g*S*h+y*x*u),i.push(x*.127,.992,g*.127),s.push(E*(.92+S*.21),E,E*(.87+S*.04))},a=o*2.39996,c=Math.cos(a),l=Math.sin(a),h=.014+Math.sin(o*1.53)*.013,u=.0038+Math.cos(o*5.27)*.0012,f=.059*Math.sqrt(o/n),p=.052+.018*Math.sin(3.71*o)-f*.15,m=a+Math.sin(o*5.93)*1.85,x=Math.cos(m),g=Math.sin(m),d=e.length/3;b(0,-1,.49),b(0,1,.55),b(1,0,1.57+.31*Math.cos(o*5.68)),r.push(d,d+1,d+2)}return t.setAttribute("position",new Kt(e,3)),t.setAttribute("normal",new Kt(i,3)),t.setAttribute("color",new Kt(s,3)),t.setIndex(r),t}function H_(){let n=new hr({side:Ce,vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 base = (modelMatrix * instanceMatrix[3]).xyz;
      float range = distance(cameraPosition,base);
      transformed.y *= 1.-smoothstep(7.,16.,range);
    `),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      // Both sides scatter light, especially when backlit.
      normal *= faceDirection;
    `)},n}function G_(n,t,e,i,s,r,o){let a=37034,c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l=V_(o?10:21),h=H_(),u=new q,f=new Xe,p=new Zt,m=Math.ceil(17/s);for(let x=0;x<t;x+=m){let g=Math.min(t,x+m),d=[],b=i(x+g>>1);u.set(b.x,Op-.001,b.z);for(let E=x;E<g;E++){let T=i(E),I=i(E+1),_=(r(E)?.685:.3)+.093,w=1.017,U=w-_,C=!r(E)&&r(E-1),B=!r(E)&&r(E+1);for(let W of[-1,1]){let Q=W*(e+(_+w)*.5),Y=Math.hypot(I.x-T.x-(I.tz-T.tz)*Q,I.z-T.z+(I.tx-T.tx)*Q),$=Math.floor(Y*U*(o?42:161)+c());for(let G=0;G<$;G++){let nt=c(),it=c(),Mt=W*(e+_+U*it);if(C&&nt*Y<.13||B&&(1-nt)*Y<.13)continue;let St=T.x-T.tz*Mt+nt*(I.x-T.x-(I.tz-T.tz)*Mt),It=T.z+T.tx*Mt+nt*(I.z-T.z+(I.tx-T.tx)*Mt),Ft=.49+.26*Math.sin(St*2.17+It*1.52)+.2*Math.sin(St*4.21-It*3.76);if(c()>.54+.48*Ft||c()>it*2.5+.29)continue;let at=(.66+c()*.62)*(.64+Ft*.73)*Math.min(1,.46+it*1.6),st=Math.min(1,Math.max(0,.68-Ft+.47*c()+.3*(1-it)));d.push(St-u.x,It-u.z,at,st)}}}if(!d.length)continue;let S=new lr(l,h,d.length/4);S.receiveShadow=!0;for(let E=0,T=0;E<d.length;E+=4,T++){let I=d[E+3];f.position.set(d[E],0,d[E+1]),f.rotation.y=c()*Math.PI*2;let A=.75+c()*.35;f.scale.set(A,d[E+2],A),f.updateMatrix(),S.setMatrixAt(T,f.matrix),p.setRGB(.109+.133*I,.252+.057*I,.059+.037*I).multiplyScalar(.84+c()*.44),S.setColorAt(T,p)}let y=new sa;y.position.copy(u),y.addLevel(S,0),y.addLevel(new ln,16+(g-x)*s*.5+e+2),n.add(y)}}function zp({root:n,ground:t,arena:e,N:i,H:s,at:r,curb:o,step:a}){let c=!!n.userData.handset,l=z_(i,s,r,o,c?1024:2048),h=new pe(new si(1600,1600),k_(t,l,e));h.rotation.x=-Math.PI/2,h.position.y=Op,h.receiveShadow=!0,n.add(h),G_(n,i,s,r,a,o,c)}var ku=apexScene.images["pavement_asphalt.jpg"];var Vu=apexScene.images["pavement_nor_gl.jpg"];var Hu=apexScene.images["pavement_rough.jpg"];var Gu=apexScene.images["pavement_lawn.jpg"];var Wu=new Map;function kp(n){if(!Wu.has(n)){let t=new Image;t.src=n,Wu.set(n,t)}return Wu.get(n)}async function Vp(){await Promise.all([ku,Vu,Hu,Gu].map(n=>kp(n).decode()))}function Yc(n,t=!0){let e=kp(n),i=new Ze(e);return i.wrapS=i.wrapT=Cn,t&&(i.colorSpace=He),i.anisotropy=8,e.complete?i.needsUpdate=!0:e.addEventListener("load",()=>{i.needsUpdate=!0},{once:!0}),i}function W_(n,t){let e=n({map:Yc(ku),normalMap:Yc(Vu,!1),roughnessMap:Yc(Hu,!1),normalScale:new Gt(.66,.66),roughness:.81,metalness:0});return e.onBeforeCompile=i=>{i.uniforms.halfRoad={value:t},i.vertexShader=`attribute vec4 aRoute; varying vec4 vRoute;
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
      `)},e}function X_(n){return n("kerb-weathering",256,1024,(t,e,i,s)=>{t.fillStyle="#f6f6f6",t.fillRect(0,0,e,i);for(let r=0;r<480;r++){let o=s()*e,a=s()*i;t.fillStyle="rgba(49,46,47,"+(.018+s()*.08)+")",t.fillRect(o,a,1+s()*6,5+s()*180)}for(let r=0;r<32;r++){let o=s()*e*.8,a=s()*i,c=s()*130+10,l=s()*66-33;for(let h=0;h<35;h++){let u=o+(s()+s()-1)*20,f=a+s()*60;t.beginPath(),t.moveTo(u,f),t.lineTo(u+l,f+c),t.strokeStyle="rgba(31,29,32,"+(.025+s()*.16)+")",t.lineWidth=s()*2,t.stroke()}}for(let r=0;r<4;r++)t.fillStyle="rgba(36,27,26,.54)",t.fillRect(0,r*256,e,2),t.fillStyle="rgba(240,238,229,.35)",t.fillRect(0,r*256+2,e,1);for(let r=0;r<23500;r++){let o=s()*e,a=s()*i,c=o<11||o>e-11||a%256<4;t.fillStyle="rgba(46,42,40,"+(c?s()*.48:s()*.22)+")",t.fillRect(o,a,s()*(c?8:3),s()*(c?9:3))}},!0)}function q_(n,t,e,i,s,r){function o(x){let g=0;for(let d=-5;d<=5;d++)g+=e(x+d*1.6).k*(6-Math.abs(d));return g/36}let a=[],c=[],l=[];for(let x=0;x<n;x++){let g=x*t,d=o(g),b=0;for(let T=0;T<=16;T+=2)b=Math.max(b,Math.abs(o(g+T))*(1-T/29));let S=Math.tanh(d*55),y=Math.tanh(43*o(g+21)+37*o(g+42)+23*o(g+61)),E=1-s((Math.abs(e(g).k)*i-.156)*9,0,1);a.push((i-.79)*E*r(-y*.75,S,s((Math.abs(d)-.003)*55,0,1))),c.push(s((Math.max(Math.abs(d),b)-.003)*34,.055,1)),l.push(s((b-.006)*103,0,2.999))}let h=5+i,u=Array.from({length:41},(x,g)=>Math.exp(-.5*((g-20)*t/h)**2)),f=u.reduce((x,g)=>x+g,0),p=a.map((x,g)=>u.reduce((d,b,S)=>d+b*a[(g+S-20+2*n)%n],0)/f);function m(x,g){let d=g/t,b=Math.floor(d);return r(x[(b+n)%n],x[(b+1+n)%n],d-b)}return{line:p,load:c,urgency:l,interpolate:m}}function Hp({root:n,guide:t,N:e,H:i,W:s,L:r,step:o,at:a,sample:c,paint:l,Quads:h,solid:u,basic:f,dbl:p,arena:m,shift:x,clamp:g,mix:d}){let b=new h,S=new h,y=new h,E=new h,T=[],{line:I,load:A,urgency:_,interpolate:w}=q_(e,o,c,i,g,d),U=(st,dt,_t,ft,Ut,lt,mt,z,vt=0,wt=1,Dt=1)=>{st.face(x(dt,ft,lt),x(dt,Ut,mt),x(_t,Ut,mt),x(_t,ft,lt),z,0,vt,Dt,wt)},C=st=>Math.max(Math.abs(a(st-2).k),Math.abs(a(st).k),Math.abs(a(st+2).k))>.016&&st*o>4&&(e-st)*o>4,B=[[0,.003],[.115,.023],[.51,.042],[.586,.029],[.685,-.029]];for(let st=0;st<e;st++){let dt=a(st),_t=a(st+1),ft=st*o,Ut=(st+1)%e,lt=i+.205;U(b,dt,_t,-lt,lt,0,0,16777215),T.push(-lt,ft,I[st],A[st],lt,ft,I[st],A[st],lt,ft+o,I[Ut],A[Ut],-lt,ft+o,I[Ut],A[Ut]);for(let mt of[-1,1]){let z=st/8;if(U(S,dt,_t,mt*(i-.168),mt*(i-.044),.005,.005,"#edece2",z,z+.125),C(st)){let vt=Math.floor(st/2)%2===0,wt=vt?"#e2dfd4":m?"#ca353d":"#c84549",Dt=vt?"#beb8aa":"#9b3b3b";for(let Pt=1;Pt<B.length;Pt++){let[se,Lt]=B[Pt-1],[Yt,ee]=B[Pt];y.face(x(dt,mt*(i+se),Lt),x(dt,mt*(i+Yt),ee),x(_t,mt*(i+Yt),ee),x(_t,mt*(i+se),Lt),Pt===4?Dt:wt,se/.685,z,Yt/.685,z+.125);for(let ae of[-1,1])if(!C(st+ae)){let k=ae===1?_t:dt;y.face(x(k,mt*(i+se),-.03),x(k,mt*(i+se),Lt),x(k,mt*(i+Yt),ee),x(k,mt*(i+Yt),-.03),Dt)}}}U(E,dt,_t,mt*(i+.51),mt*(i+1.94),-.016,-.016,16777215)}}for(let st=0,dt=0;st<b.p.length;st+=3,dt+=2)b.t[dt]=b.p[st]/2.1,b.t[dt+1]=-b.p[st+2]/2.1;b.addTo(n,W_(u,i)).geometry.setAttribute("aRoute",new Kt(T,4));let Q=new h;for(let st=0;st<e;st++)for(let dt of[-1,1])U(Q,a(st),a(st+1),dt*(i+.205),dt*(i+.3),0,-.03,"#5a554e",st/8,(st+1)/8);let Y=X_(l);Q.addTo(n,u({map:Y,side:p})),S.addTo(n,u({map:Y,side:p,roughness:.84,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),y.addTo(n,u({map:Y.clone(),side:p,roughness:.81}));let $=l("tyre-contact",64,16,(st,dt,_t)=>{let ft=st.createLinearGradient(0,0,dt,0);ft.addColorStop(0,"rgba(5,8,11,0)"),ft.addColorStop(.32,"rgba(5,8,11,.17)"),ft.addColorStop(.52,"rgba(5,8,11,.74)"),ft.addColorStop(.79,"rgba(5,8,11,.47)"),ft.addColorStop(1,"rgba(5,8,11,0)"),st.fillStyle=ft,st.fillRect(0,0,dt,_t)});E.addTo(n,f({map:$,transparent:!0,depthWrite:!1,side:p}),!1,!1),zp({root:n,ground:Yc(Gu),arena:m,N:e,H:i,at:a,curb:C,step:o});let G=new h,nt=new Zt,it=["#00f377","#b6ff24","#ff9611","#ff2718"].map(st=>new Zt(st)),Mt=Math.max(1,Math.floor(r/1.95)),St=r/Mt,It=g(s*.078,.46,.78);for(let st=0;st<Mt;st++){let dt=(st+.5)*St,_t=w(_,dt);nt.copy(it[Math.floor(_t)]).lerp(it[Math.floor(_t)+1],_t%1);let ft=(Ut,lt)=>{let mt=dt+St*lt,z=c(mt);return x(z,w(I,mt)+Ut,.018)};G.face(ft(-It,-.53),ft(0,-.23),ft(0,.51),ft(-It,.21),nt),G.face(ft(0,-.23),ft(It,-.53),ft(It,.21),ft(0,.51),nt)}let Ft=l("arrow-fade",16,128,(st,dt,_t)=>{let ft=st.createLinearGradient(0,0,0,_t);ft.addColorStop(0,"rgba(255,255,255,.95)"),ft.addColorStop(.3,"rgba(255,255,255,.89)"),ft.addColorStop(1,"rgba(255,255,255,.36)"),st.fillStyle=ft,st.fillRect(0,0,dt,_t)}),at=f({map:Ft,transparent:!0,opacity:.65,toneMapped:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3});return at.onBeforeCompile=st=>{st.fragmentShader=st.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      diffuseColor.a *= mix(.27,1.,smoothstep(.75,4.25,1./gl_FragCoord.w));
    `)},G.addTo(t,at,!1,!1),{strip:U}}var Gp=apexScene.images["scenery-trees.webp"];var Zc=2*Math.PI,{sin:Kc,cos:Qc,sqrt:$_}=Math,Jc=(n,t,e)=>new q(n,t,e),Yn=(n,t,e)=>Jc(Qc(n)*t,e,Kc(n)*t);function Y_(n,t){return t("twig-clusters",1024,512,(e,i,s,r)=>{let o=[[171,234,205],[305,252,168],[210,390,142],[357,447,171],[926,251,144],[1034,405,131],[2554,495,156],[2704,529,165]],a=document.createElement("canvas");a.width=a.height=256;let c=a.getContext("2d");for(let l=0;l<o.length;l++){c.clearRect(0,0,256,256),c.save(),c.translate(128,128),c.fillStyle="#fff";for(let p=0;p<24;p++){let m=p*2.4+r()*.5,x=43+r()*60;for(let g=0;g<9;g++){let d=m+(r()-.5)*.59,b=x*(.47+r()*.54),S=b*Qc(d),y=b*Kc(d),E=3+r()*11;c.beginPath();for(let T=0;T<8;T++){let I=S+(r()-.5)*E*2,A=y+(r()-.5)*E*1.53;c.moveTo(I,A),c.ellipse(I,A,2+r()*5,1.1+r()*2.5,d+r()*2,0,Zc)}c.fill()}}c.globalCompositeOperation="source-in";let[h,u,f]=o[l];c.drawImage(n,h,u,f,f,-128,-128,256,256),c.restore(),e.drawImage(a,l%4*256,(l>>2)*256)}})}var jc=class{positions=[];normals=[];colors=[];uv=[];indices=[];vertex(t,e,i,s,r,o){this.positions.push(t.x,t.y,t.z),this.normals.push(e.x,e.y,e.z),this.colors.push(i.r*s,i.g*s,i.b*s),this.uv.push(r,o)}finish(t,e,i){var o;if(!this.indices.length){(o=e.map)==null||o.dispose(),e.dispose();return}let s=new Ee;s.setIndex(this.indices);for(let[a,c,l]of[["position",this.positions,3],["normal",this.normals,3],["color",this.colors,3],["uv",this.uv,2]])s.setAttribute(a,new Kt(c,l));let r=new pe(s,e);r.castShadow=r.receiveShadow=!0,r.name=i,t.add(r)}};function Wp(n,t,e){let i=new jc,s=new jc,r=new Zt("#cabdaa");function o(h,u,f,p,m=5){let x=u.clone().sub(h),g=x.length();x.normalize();let d=Jc(0,0,1).cross(x).normalize(),b=x.clone().cross(d),S=i.positions.length/3;for(let y=0;y<=m;y++){let E=y*Zc/m,T=d.clone().multiplyScalar(Qc(E)).addScaledVector(b,Kc(E)),I=.68+e()*.28;if(i.vertex(h.clone().addScaledVector(T,f),T,r,I*(h.y<.1?.41:.89),2*y/m,0),i.vertex(u.clone().addScaledVector(T,p),T,r,I,2*y/m,g*.84),y){let A=S+(y-1)*2;i.indices.push(A,A+2,A+1,A+1,A+2,A+3)}}}function a(h,u,f,p,m,x,g=3){let d=e()*Zc;for(let b=0;b<g;b++){let S=d+2.4*b,y=(b===0?1.02:-.47)+e()*.74,E=Yn(S,u,(e()-.5)*f*.61),T=Yn(S+Math.PI/2,Kc(y)*u,Qc(y)*f),I=h.clone().add(Yn(S,u*.23,(e()-.5)*f*.54)),A=m.clone().add(Yn(S,.19,.19)),_=E.clone().cross(T).normalize().multiplyScalar(u*.24),w=(x===3?6:x===1?4:0)+Math.floor(e()*(x===0?4:2)),U=e()<.5?1:-1,C=s.positions.length/3,B=(.78+e()*.29)*(.94+.21*m.y);for(let W=0;W<4;W++){let Q=W===1||W===2?1:-1,Y=W<2?-1:1,$=I.clone().addScaledVector(E,Q).addScaledVector(T,Y).addScaledVector(_,Q*Y),G=A.clone().addScaledVector(E,.68*Q/u).addScaledVector(T,.68*Y/f).normalize();s.vertex($,G,p,B*(1+.18*G.y),(w%4+.5+Q*U*.46)*.25,((w>>2)+.5+Y*.46)*.5)}s.indices.push(C,C+1,C+2,C+2,C+3,C)}}function c(h,u,f,p,m){let x=m===3,g=m===2,d=m===1,b=new Zt(g?"#bed4d2":x?"#b5c5a8":d?"#cfd8b9":"#e0e7cf");b.multiplyScalar((.78+e()*.53)*(x?1:1.18)),b.r*=.83+e()*.45;let S=e()*Zc,y=Jc(h,-.09,u);if(x){for(let C=0;C<8;C++){let B=S+C*2.4,W=C<6?.3:.09,Q=(C<6?.28:.58)+e()*.21,Y=y.clone().add(Yn(B,p*W,Q*f)),$=p*(.253+e()*.126);a(Y,$,f*.49,b,Yn(B,.8,Q),m,2)}return}let E=f*(d?.017:g?.026:.023),T=Yn(S,f*e()*(g?.135:.063),0),I=[y],A=y,_=E*1.46;for(let C=1;C<7;C++){let B=C/6,W=y.clone().addScaledVector(T,B);W.y+=f*(.064+(C-1)*.157),W.add(Yn(S+C*3.01,B*E*(g?2.89:1.35),0));let Q=E*(1.12-B*.95);o(A,W,_,Q,C<4?9:6),I.push(W),A=W,_=Q}for(let C=0;C<4;C++){let B=y.clone().add(Yn(S+C*1.57,E*(2.06+e()*1.23),-E*.34));o(I[1],B,E*.67,E*.38,4)}let w=g?11:15,U=p*(d?.33:.36);for(let C=0;C<w;C++){let B=(C+e()*.6)/w,W=2.06+B*3.29,Q=I[Math.floor(W)].clone().lerp(I[Math.ceil(W)],W%1),Y=S+C*2.4+e()*.62,$=g?1.12-B*.69:$_(Math.max(.05,1-(B*1.3-.37)**2)),G=U*$*(.74+e()*.38),nt=f*(g?.091:d?.187:.155)*(.71+e()*.47),it=Q.clone().add(Yn(Y-.11,G*.51,nt*(g?.75:.43))),Mt=E*(.58-B*.31);o(Q,it,Mt,Mt*.57);for(let St of[-1,1]){let It=Y+St*(.39+e()*.57),Ft=it.clone().add(Yn(It,G*(.46+e()*.22),nt*(g?.39:.82)*(St===1?.65:1.08)));o(it,Ft,Mt*.59,Mt*.15,4);let at=p*(d?.257:.215)*(.72+e()*.55),st=Yn(Y+St*.31,$,B-.17);a(Ft,at,at*(g?.52:d?1.21:.84),b,st,m)}C%2===0&&a(it,p*.159,f*(g?.063:.139),b,Yn(Y,.55,B),m,2)}a(A,p*.231,f*.14,b,Jc(0,1,0),m,4)}function l(h){let u=t("tree-bark",128,256,(p,m,x)=>{p.drawImage(n,332,677,48,84,0,0,m,x)},!0);i.finish(h,new cn({map:u,vertexColors:!0,roughness:.99}),"Boughs");let f=new hr({map:Y_(n,t),vertexColors:!0,side:Ce,alphaTest:.42});f.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;
 diffuseColor.rgb *= .68;`),p.fragmentShader=p.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.48,.53,.59);`)},s.finish(h,f,"Foliage")}return{plant:c,finish:l}}var To=Math.PI*2,Z_="#101a24",Xp="#eef0ea",Nn="#96a3a9",J_=(n,t,e)=>Math.max(t,Math.min(e,n)),Bn=(n,t,e)=>n+(t-n)*e;function $u(n){let t=n|0;return()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296}var Xu=new Map;function ui(n,t,e,i,s=!1){if(!Xu.has(n)){let o=document.createElement("canvas");o.width=t,o.height=e,i(o.getContext("2d",{willReadFrequently:!0}),t,e,$u(1628+n.length*13)),Xu.set(n,o)}let r=new as(Xu.get(n));return r.colorSpace=He,s&&(r.wrapS=r.wrapT=Cn),r.anisotropy=8,r}function K_(n){return ui(n?"field":"asphalt",512,512,(t,e,i,s)=>{let r=t.createImageData(e,i),o=r.data,a=[4,8,32,128].map(c=>{let l=Float32Array.from({length:c*c},()=>s()-.5);return(h,u)=>{let f=h/e*c,p=u/i*c,m=Math.floor(f),x=Math.floor(p),g=(d,b)=>l[d%c+b%c*c];return Bn(Bn(g(m,x),g(m+1,x),f-m),Bn(g(m,x+1),g(m+1,x+1),f-m),p-x)}});for(let c=0;c<i;c++)for(let l=0;l<e;l++){let h=(l+c*e)*4,u=a[0](l,c)*.7+a[1](l,c)*.4,f=a[2](l,c)*.6+a[3](l,c),p=s()-.5;if(n){let m=Math.floor(l/64)%2*6+f*23+u*31+p*39;o[h]=102+m,o[h+1]=125+m,o[h+2]=70+m*.61}else{let m=f*14+u*11+p*35+(s()<.04?s()*45:0);o[h]=93+m,o[h+1]=96+m,o[h+2]=102+m}o[h+3]=255}if(t.putImageData(r,0,0),n)for(let c=0;c<26e3;c++)t.fillStyle=s()>.5?"rgba(83,95,38,.28)":"rgba(225,224,128,.34)",t.fillRect(s()*e,s()*i,1,1+s()*2.4)},!0)}function Q_(n){return ui("sign"+n,1024,128,(t,e,i,s)=>{t.fillStyle=n?"#17232c":"#1d3e43",t.fillRect(0,0,e,i),t.textBaseline="middle",t.textAlign="center",t.fillStyle="#e4e7df",t.font="italic 900 94px Arial Black, sans-serif",t.fillText("APEX",285,69),t.fillStyle="#b9cd8e",t.fillRect(481,26,4,76),t.font="bold 44px Arial, sans-serif",t.fillStyle="#eae9dd",t.fillText(n?"P I T    L A N E":"START   /   FINISH",720,68);for(let r=0;r<e;r++)t.fillStyle="rgba(23,30,35,"+(.02+s()*.08)+")",t.fillRect(r,0,1,i);for(let r of[8,i-8])for(let o=12;o<=e;o+=100)t.fillStyle="#9ca6a4",t.fillRect(o,r,4,4)})}var qp=[[0,628,59,714,288],[635,1023,0,717,815],[1037,1584,77,718,1260],[1618,2171,313,723,1882]],Si;async function $p(){let n=new Image;n.src=Gp,await n.decode(),Si=document.createElement("canvas"),Si.width=4*768,Si.height=832;let t=Si.getContext("2d");for(let[e,[i,s]]of qp.entries()){let r=64+e*768,o=s-i;t.drawImage(n,i,0,o,n.height,r,56,o,n.height)}}var Fn=class{constructor(){this.p=[],this.t=[],this.i=[],this.c=[],this.tmp=new Zt}face(t,e,i,s,r=16777215,o=0,a=0,c=1,l=1){let h=this.p.length/3;this.p.push(...t,...e,...i,...s),this.t.push(o,a,c,a,c,l,o,l);let{r:u,g:f,b:p}=this.tmp.set(r);for(let m=0;m<4;m++)this.c.push(u,f,p);this.i.push(h,h+1,h+2,h,h+2,h+3)}addTo(t,e,i=!1,s=!0){var a;if(!this.i.length){(a=e.map)==null||a.dispose(),e.dispose();return}let r=new Ee;r.setIndex(this.i),r.setAttribute("position",new Kt(this.p,3)),r.setAttribute("uv",new Kt(this.t,2)),r.setAttribute("color",new Kt(this.c,3)),r.computeVertexNormals(),e.vertexColors=!0;let o=new pe(r,e);return o.castShadow=i,o.receiveShadow=s,t.add(o),o}},hi=n=>new cn({roughness:.82,metalness:.02,...n}),wr=n=>new yi(n),Ea=Ce;function Tr(n,t,e,i,s=!0){if(!i.length){t.dispose(),e.dispose();return}let r=new lr(t,e,i.length),o=new Xe,a=new Zt;for(let c=0;c<i.length;c++){let[l,h,u,f,p,m,x,g,d=0,b=0]=i[c];o.position.set(l,h,u),o.rotation.set(d,x,b,"YXZ"),o.scale.set(f,p,m),o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,a.set(g))}return r.castShadow=s,r.receiveShadow=!0,n.add(r),r}function Hi(n,t,e,i){return{x:n,z:t,angle:Math.atan2(e,i),at:(s,r,o)=>[n+s*i+o*e,r,t-s*e+o*i]}}function qu(n,t,e){return Hi(n.x-n.tz*e*t,n.z+n.tx*e*t,n.tz*t,-n.tx*t)}function bi(n,t,e=0){return[n.x-n.tz*t,e,n.z+n.tx*t]}function Yp(n,t={}){let{points:e,length:i,width:s,step:r}=n,o=s/2,a=e.length,c=t.venue==="arena",l=$u(617+a),h=new ln,u=new ln;h.name="APEX • Circuit",h.userData.handset=!!t.handset,u.name="Driving line",h.add(u);let f=[],p=[],m=[],x=[],g=[[],[],[]],d=[],b=[],S=[new Fn,new Fn],y=new Fn,E=new Fn,T=[],I=O=>(R,F,H,X,D,Z,v,M,L=0,V=0)=>O.push([...R.at(F,H,X),D,Z,v,R.angle,M,L,V]),A=I(f),_=I(p),w=I(m),U=I(d),C=(O,R,F,H,X,D,Z)=>x.push([...O.at(R,F,H),X,D,X,O.angle,Z]),B=(O,R,F,H,X,D,Z)=>S[Z].face(O.at(R-X/2,F-D/2,H),O.at(R+X/2,F-D/2,H),O.at(R+X/2,F+D/2,H),O.at(R-X/2,F+D/2,H)),W=(O,R,F,H=0)=>y.face(O.at(-R/2,-.013,F/2+H),O.at(R/2,-.013,F/2+H),O.at(R/2,-.013,-F/2+H),O.at(-R/2,-.013,-F/2+H)),Q=O=>e[(O%a+a)%a],Y=O=>{let R=O/r,F=Math.floor(R),H=Q(F),X=Q(F+1),D=R-F,Z=Bn(H.tx,X.tx,D),v=Bn(H.tz,X.tz,D),M=Math.hypot(Z,v)||1;return{x:Bn(H.x,X.x,D),z:Bn(H.z,X.z,D),tx:Z/M,tz:v/M,k:Bn(H.k,X.k,D)}},$=new Map,G=12;e.forEach(O=>{let R=Math.floor(O.x/G)*4096+Math.floor(O.z/G);$.has(R)||$.set(R,[]),$.get(R).push(O)});function nt(O,R,F){let H=Math.floor((O-F)/G),X=Math.floor((O+F)/G),D=Math.floor((R-F)/G),Z=Math.floor((R+F)/G);for(let v=H;v<=X;v++)for(let M=D;M<=Z;M++){let L=$.get(v*4096+M);if(L){for(let V of L)if((V.x-O)**2+(V.z-R)**2<F*F)return!1}}return!0}function it(O,R,F){return T.every(H=>(H.x-O)**2+(H.z-R)**2>(H.r+F)**2)}Hp({root:h,guide:u,N:a,H:o,W:s,L:i,step:r,at:Q,sample:Y,paint:ui,Quads:Fn,solid:hi,basic:wr,dbl:Ea,arena:c,shift:bi,clamp:J_,mix:Bn});let Mt=new Fn,St=e[0],It=Hi(St.x,St.z,-St.tx,-St.tz),Ft=(O,R,F,H,X)=>{let D=Y(O-H*.5),Z=Y(O+H*.5),v=R-F*.5,M=R+F*.5;Mt.face(bi(D,v,.012),bi(D,M,.012),bi(Z,M,.012),bi(Z,v,.012),X)};for(let O=0;O<Math.min(12,Math.floor(i/9));O++){let R=-3-O*3,F=s*.215*(O%2?1:-1);Ft(R,F,1.61,.1,Xp);for(let H of[-1,1])Ft(R-.39,F+H*.76,.09,.77,Xp)}let at=Math.round(s/.34),st=s/at;for(let O=0;O<at;O++)for(let R=0;R<3;R++)Ft((R-1)*st,-o+(O+.5)*st,st,st,(O+R)%2?"#2d343b":"#f5f6ef");Mt.addTo(h,hi({polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1}));let dt=s+3.5,_t="#9da6aa",ft="#38454a",Ut="#bdbdb7";for(let O of[-1,1]){let R=O*dt/2;A(It,R,.33,0,.79,.71,.92,Ut),_(It,R,.7,0,.6,.037,.8,ft);for(let F of[-.26,.26])_(It,R,2.58,F,.14,3.8,.16,_t),_(It,R-O*.44,3.37,F,.103,1.38,.126,_t,0,O*.78);for(let F=0;F<6;F++)_(It,R,1+F*.63,0,.067,.82,.065,_t,F%2?.69:-.69);for(let F of[-.3,.3])for(let H of[-.23,.23])C(It,R+H,.758,F,.05,.091,ft)}for(let O of[-.26,.26]){for(let H of[3.81,4.46])_(It,0,H,O,dt+.18,.09,.105,_t);let R=Math.ceil(dt/.54),F=dt/R;for(let H=0;H<R;H++)_(It,-dt/2+(H+.5)*F,4.13,O,.052,Math.hypot(.65,F),.06,_t,0,(H%2?1:-1)*Math.atan2(F,.65))}let lt=Math.min(7,dt*.68);for(let O of[It,Hi(St.x,St.z,St.tx,St.tz)])_(O,0,4.13,.33,lt+.06,.91,.062,ft),B(O,0,4.13,.366,lt,.85,0);_(It,0,3.47,0,1.87,.53,.25,Z_);for(let O of[-.75,.75])_(It,O,3.73,0,.047,.19,.046,ft);for(let O=-2;O<=2;O++)for(let R of[3.37,3.58]){let F=O*.36;_(It,F,R+.095,.2,.23,.025,.15,"#20272c",.12),b.push([...It.at(F,R,.137),.163,.163,.067,It.angle,"#46f28e"])}T.push({x:St.x,z:St.z,r:o+2});let mt=new Fn,z=-Math.sign(e.reduce((O,R)=>O+R.x*R.tz-R.z*R.tx,0))||1;for(let O of[-1,1]){let R=e.map((X,D)=>{if(O===z||X.k*O>.074||X.k*O<-.007)return 0;let[Z,,v]=bi(X,(o+4.52)*O);return nt(Z,v,o+4.25)?3.06:0});for(let X of[-1,1])for(let D=0;D<a+12;D++){let Z=(X*D+2*a)%a;R[Z]=Math.min(R[Z],R[(Z+a-X)%a]+r*.24)}let F=0,H={x:1/0,z:1/0};for(let X=0;X<a;X++){let D=e[X],Z=Q(X+1),v=X*r,M=bi(D,(o+1.46)*O),L=bi(Z,(o+1.46)*O),V=L[0]-M[0],et=L[2]-M[2],K=Math.hypot(V,et);if(K<.01)continue;if(O===z&&Math.min(v,i-v)<Math.min(27,i*.078)){let Me=Hi((M[0]+L[0])/2,(M[2]+L[2])/2,et/K*O,-V/K*O),ke=new Zt((X<a/2?X:X-a)%2?"#b9303a":"#e6e6dc");ke.multiplyScalar(.81+l()*.23),U(Me,0,.326,0,K-.012,.706,.586,ke);for(let yn of[-.39,.39])_(Me,yn*K,.39,.299,.032,.56,.022,ke);F=.26;continue}let pt=-O*(Q(X-4).k+D.k*2+Q(X+4).k)*.25,ot=R[X],gt=R[(X+1)%a],xt=ot>0||gt>0;if(xt){let Me=Hi((M[0]+L[0])/2,(M[2]+L[2])/2,et/K*O,-V/K*O);A(Me,0,.029,.21,K+.009,.118,.2,X%7?"#838674":"#90947d")}let yt=bi(D,(o+1.46+ot)*O),kt=bi(Z,(o+1.46+gt)*O),ce=Math.hypot(yt[0]-kt[0],yt[2]-kt[2]);if(xt){let Me=(ke,yn)=>bi(ke,(o+1.46+yn)*O,-.016);mt.face(Me(D,ot-.77),Me(D,ot+.77),Me(Z,gt+.77),Me(Z,gt-.77))}let be=pt>.019||c&&pt>.01?3:pt<-.057&&!xt?1:2;for(;F<ce;F+=.599){let Me=F/ce,ke=Bn(yt[0],kt[0],Me),yn=Bn(yt[2],kt[2],Me);if(Math.hypot(H.x-ke,H.z-yn)<.4)continue;H.x=ke,H.z=yn;let Ii=(O===z?1.19:.94)*(.76+l()*.49),Kn=new Zt("#454746").multiplyScalar(Ii);g[be-1].push([ke,-.028,yn,1,.99+l()*.025,1,l()*To,Kn])}F-=ce}}let vt=ui("setback",64,16,(O,R,F)=>{let H=O.createLinearGradient(0,0,R,0);H.addColorStop(0,"rgba(9,15,10,0)"),H.addColorStop(.44,"rgba(9,15,10,.69)"),H.addColorStop(.59,"rgba(9,15,10,.68)"),H.addColorStop(1,"rgba(10,17,10,0)"),O.fillStyle=H,O.fillRect(0,0,R,F)});mt.addTo(h,wr({map:vt,transparent:!0,side:Ea,depthWrite:!1,forceSinglePass:!0}),!1,!1);let wt=ui("moulding",256,128,(O,R,F,H)=>{for(let X=0;X<F;X++){let D=251-(X/F)**6*68-Math.min(.5,X/F)*11;O.fillStyle="rgb("+D+","+D+","+D+")",O.fillRect(0,X,R,1)}for(let X=0;X<5;X++){let D=41+42*X;O.fillStyle="rgba(49,47,43,.18)",O.fillRect(D,21,6,90),O.fillStyle="rgba(255,255,248,.6)",O.fillRect(D+5,21,3,87)}for(let X=0;X<7200;X++)O.fillStyle="rgba(24,25,26,"+H()**3*.34+")",O.fillRect(H()*R,F*(1-H()**2),X<50?5+H()*41:1,1)});Tr(h,new Sn,hi({map:wt,roughness:.62}),d);let Dt=(O,R,F,H)=>{let X=O.createImageData(R,F);for(let D=0;D<F;D++)for(let Z=0;Z<R;Z++){let v=D%19,L=1-.56*(Math.abs(D/F-.5)*2)**7,V=v<2?83:v<3?-25:(Z+Math.abs(D%38-19)*.41)%17<1.8?32:0,et=(212+H()*48-V-(H()<.04?50:0))*L;X.data.set([et,et,et,255],(Z+D*R)*4)}O.putImageData(X,0,0)};g.forEach((O,R)=>{if(!O.length)return;let F=(R+1)*.208,H=[[.285,0,0,.47]];for(let v=0;v<=R;v++)H.push([.315,v*.208+.101,v+.5,1.2]),v!==R&&H.push([.298,(v+1)*.208,v+1,.62]);H.push([.306,F-.026,R+.87,1.07],[.258,F,R+.59,1.26],[.186,F,R+.57,.92],[.165,F-.047,R+.19,.34],[.001,F-.171,R+.03,.03]),t.handset&&H.splice(0,H.length,[.305,0,0,.55],[.315,F-.022,R+.94,1.09],[.255,F,R+.6,1.3],[.178,F-.012,R+.5,.63],[.001,F-.09,R+.07,.04]);let X=new aa(H.map(([v,M])=>new Gt(v,M)),t.handset?6:i>800?7:9),D=[];for(let v=0;v<X.attributes.position.count;v++){let[,,M,L]=H[v%H.length];X.attributes.uv.setY(v,M),D.push(L,L,L)}X.setAttribute("color",new Kt(D,3));let Z=ui("tread",512,96,Dt,!0);Tr(h,X,hi({map:Z,vertexColors:!0,roughness:.88}),O,!1)});function Pt(O,R,F,H,X){let D=Y(O);for(let Z of[0,3,7,13,21]){let v=qu(D,R,o+(X?10.6:5.8)+H*.5+Z),M=!0;for(let V=-F/2;V<=F/2+.01;V+=1.5){for(let et=-H/2;et<=H/2+.01;et+=1.5){let[K,,pt]=v.at(V,0,et);if(!nt(K,pt,o+3.23)||!it(K,pt,.42)){M=!1;break}}if(!M)break}if(!M)continue;T.push({x:v.x,z:v.z,r:Math.hypot(F,H)*.51});let L=H+2.9;A(v,0,-.052,.51,F+2,.068,L,"#747b7d");for(let V=-F*.5+1;V<=F*.5;V+=3.85)A(v,V,-.014,H*.5+1.43,.087,.008,.84,"#eceadf");return W(v,F*1.51,H*2.45),X?Lt(v,F,H):se(v,F,H),!0}return!1}function se(O,R,F){let H=F/2,X=Math.floor(R/4.5),D=R/X;A(O,0,1.51,-.77,R,3.09,F-1.54,"#59636a"),A(O,0,.022,H-.57,R,.09,2.3,"#8c9190");let Z=new Fn;for(let K of[-1,1]){let[pt,,ot]=O.at(K*(R*.5+.146),0,-.18),gt=Hi(pt,ot,K*Math.cos(O.angle),-K*Math.sin(O.angle)),xt=H-.17;Z.face(gt.at(-xt,0,0),gt.at(xt,0,0),gt.at(xt,3.107,0),gt.at(-xt,3.107,0)),_(gt,0,.075,.024,xt*2,.15,.072,ft),_(gt,0,3.076,.033,xt*2,.083,.086,Nn);for(let yt of[-xt,xt])_(gt,yt,1.54,.044,.089,3.11,.078,Nn);for(let yt=-xt+.2;yt<xt;yt+=1.0825)_(gt,yt,1.54,.018,.034,3.06,.041,"#79878d");_(gt,2.48,1.137,.069,1.42,2.31,.078,ft),_(gt,2.48,1.118,.117,1.29,2.21,.047,"#66747c"),_(gt,2.93,.97,.18,.21,.04,.07,Nn),w(gt,2.48,1.67,.156,.93,.53,.061,"#253942"),_(gt,2.48,2.56,.131,1.69,.105,.35,ft),A(gt,2.48,2.51,.274,1.27,.043,.049,"#dfded4"),C(gt,3.96,1.541,.114,.138,3.125,_t);for(let yt of[.32,1.53,2.82])_(gt,3.96,yt,.104,.22,.047,.18,ft)}let v=ui("pit siding",1024,368,(K,pt,ot,gt)=>{K.fillStyle="#687781",K.fillRect(0,0,pt,ot),K.fillStyle="#435260",K.fillRect(0,ot*.78,pt,ot),K.fillStyle="#e2e6df",K.fillRect(0,ot*.776,pt,4),K.textBaseline="middle",K.font="900 184px Arial, sans-serif",K.fillText("01",92,175),K.fillStyle="#27333b",K.font="italic 900 72px Arial Black, sans-serif",K.fillText("APEX",361,126),K.font="bold 32px Arial, sans-serif",K.fillText("P I T   L A N E",370,205);for(let xt=0;xt<pt;xt+=16){K.fillStyle="rgba(20,27,31,.21)",K.fillRect(xt,0,3,ot),K.fillStyle="rgba(249,248,236,.19)",K.fillRect(xt+4,0,2,ot);for(let yt of[16,128,239,344])K.fillStyle="rgba(32,34,36,.43)",K.fillRect(xt+9,yt,3,3)}for(let xt=0;xt<pt;xt++){let yt=gt()**4;K.fillStyle="rgba(26,26,22,"+yt*.31+")",K.fillRect(xt,0,1,18+yt*86),K.fillRect(xt,ot,1,-yt*45)}});Z.addTo(h,hi({map:v,roughness:.64,metalness:.22}));let M=new Fn;for(let K=0;K<X;K++){let pt=-R/2+(K+.5)*D,ot=H-1.48,gt=K===1||K===X-2,xt=gt?2.13:.13;if(A(O,pt,1.47,ot,D-.17,2.85,.08,"#141d21"),gt){A(O,pt,.54,ot+.59,1.46,.93,.59,"#48312f"),_(O,pt,1.03,ot+.59,1.51,.063,.62,"#909698");for(let kt=.33;kt<.9;kt+=.17)_(O,pt,kt,ot+.91,1.26,.026,.031,Nn)}let yt=D*.5-.18;if(M.face(O.at(pt-yt,xt,ot+.09),O.at(pt+yt,xt,ot+.09),O.at(pt+yt,2.91,ot+.09),O.at(pt-yt,2.91,ot+.09),K%3?"#a9b2b4":"#9aa2a5",0,0,1,(2.91-xt)*1.4),!gt){w(O,pt,1.7,ot+.11,D-.72,.35,.04,"#334047");for(let kt=-1;kt<2;kt++)_(O,pt+kt*.95,1.7,ot+.14,.06,.36,.02,Nn)}_(O,pt,xt,ot+.1,D-.35,.069,.08,"#31383d"),_(O,pt,2.94,H+.25,1.46,.045,.13,"#e2e5da")}let L=ui("shutters",128,128,(K,pt,ot,gt)=>{for(let xt=0;xt<ot;xt++){let yt=xt%16/16,kt=218-100*yt**7+Math.sin(yt*To)*16+gt()*12;K.fillStyle="rgb("+kt+","+kt+","+kt+")",K.fillRect(0,xt,pt,1)}},!0);M.addTo(h,hi({map:L,roughness:.51,metalness:.27}));for(let K=0;K<=X;K++){let pt=-R/2+K*D;A(O,pt,1.51,H-.94,.26,3.06,1.24,"#989e9d"),_(O,pt,1.51,H+.28,.11,3.12,.14,Nn),_(O,pt,2.59,H+.67,.067,1.08,.07,Nn,.78),_(O,pt,3.07,H+.21,.12,.095,2.87,ft),A(O,pt,.27,H+.27,.28,.56,.3,"#929795")}_(O,0,3.19,.48,R+1,.17,F+2.24,"#b9bdbb"),_(O,0,3.24,H+1.57,R+1.06,.24,.1,ft);for(let K of[3.51,3.85,4.19])_(O,0,K,H+.85,R,.045,.044,ft);for(let K=-R/2;K<=R/2;K+=D/2)_(O,K,3.74,H+.85,.056,.98,.056,ft);let V=Math.min(R*.47,13),et=R*.19;A(O,et,4.31,-.32,V,2.18,5.4,"#848d8f"),w(O,et,4.42,2.41,V-.2,1.56,.11,"#354b55");for(let K of[-1,1]){let pt=et+K*V/2;w(O,pt,4.42,.57,.085,1.56,3.56,"#364950");for(let ot=0;ot<=4;ot++)_(O,pt+K*.064,4.42,-1.21+.89*ot,.065,1.59,.065,ft)}for(let K=0;K<=9;K++)_(O,et-V/2+V*K/9,4.42,2.51,.061,1.74,.12,ft);_(O,et,5.45,-.18,V+1.11,.14,6.44,"#d2d4cd"),_(O,et,5.51,3.09,V+1.22,.211,.11,ft),_(O,et,3.57,2.53,V+.12,.13,.17,Nn),B(O,-R*.19,3.762,H+.912,6.59,.83,1);for(let K=0;K<2;K++){let pt=K*2-R*.4;A(O,pt,3.72,-1.69,1.54,.91,1.28,"#afb5b4");for(let ot=0;ot<6;ot++)_(O,pt,3.5+ot*.102,-1.036,1.21,.045,.04,ft)}C(O,et,6.32,-2.2,.061,1.82,Nn)}function Lt(O,R,F){let X=(F-1.5)/6,D=Math.floor(R/.56);for(let Z=0;Z<6;Z++){let v=.41*Z+.49,M=F/2-.79-X*Z;A(O,0,v/2-.03,M,R,v+.04,X,"#949b99"),_(O,0,v-.05,M+X/2,R,.12,.06,"#646e70");for(let L=0;L<D;L++){if(L%12<2)continue;let V=-R*.5+(L+.6)*.56,et=new Zt(Z%4<2?"#314750":"#566b73").multiplyScalar(.81+l()*.32);A(O,V,v+.09,M,.47,.125,.41,et),A(O,V,v+.264,M-.19,.466,.38,.084,et,-.19)}}for(let Z of[-.5,-.25,0,.25,.5]){let v=R*Z;_(O,v,2.51,-F*.43,.14,5.19,.21,Nn),_(O,v,5.32,0,.14,.2,F+1,ft,-.096),_(O,v,4.78,-1.34,.094,.13,4.1,"#607176",-.324)}_(O,0,5.53,0,R+1,.15,F+1.51,"#bec3c1",-.096),_(O,0,5.97,F/2+.72,R+1,.29,.11,ft);for(let Z=0;Z<F+1;Z+=1.08)_(O,0,5.38+(Z-F/2)*.096,Z-F/2,R,.073,.07,"#687478");for(let Z of[-1,1]){let v=R/2*Z,M=F/2-.79-X*2.5;for(let L=0;L<6;L++)C(O,v,.91+L*.41,F/2-.79-X*L,.051,1.1,_t);for(let L of[2.07,2.49])_(O,v,L,M,.052,.046,Math.hypot(X,.41)*5.5,Nn,Math.atan2(.41,X))}for(let Z of[.88,1.24])_(O,0,Z,F/2-.14,R,.045,.045,Nn);for(let Z=-R/2;Z<=R/2;Z+=1.8)C(O,Z,.61,F/2-.14,.044,1.29,_t)}let Yt=!1;for(let O=0;O<18&&!Yt;O++)for(let R of[z,-z])if(Yt=Pt(11+i*O/18,R,39,9,!1),Yt)break;let ee=0;for(let O of[i*.44,i*.69,i*.24,i*.82]){if(ee>=(c?3:1))break;Pt(O,z,27,7.5,!0)&&ee++}let ae=e.slice().sort((O,R)=>O.x-R.x||O.z-R.z);function k(O){let R=[];for(let F of O){for(;R.length>1;){let H=R[R.length-2],X=R[R.length-1];if((X.x-H.x)*(F.z-H.z)-(F.x-H.x)*(X.z-H.z)>0)break;R.pop()}R.push(F)}return R.pop(),R}let P=[...k(ae),...k(ae.reverse())],J=P.map((O,R)=>{let F=P[(R+P.length-1)%P.length],H=P[(R+1)%P.length],X=(o+(c?6.7:10.8))/Math.hypot(H.z-F.z,H.x-F.x);return[O.x+(H.z-F.z)*X,O.z-(H.x-F.x)*X]}),rt=c?2.65:2.19;function bt(O,R){let F=R[0]-O[0],H=R[1]-O[1],X=Math.hypot(F,H);if(X<.1)return;let D=Hi((O[0]+R[0])/2,(O[1]+R[1])/2,-H/X,F/X);if(!it(D.x,D.z,X*.5))return;let Z=-X/2,v=X/2;E.face(D.at(Z,.07,0),D.at(v,.07,0),D.at(v,rt,0),D.at(Z,rt,0),16777215,0,0,X/1.47,rt/1.47),C(D,Z,rt/2,0,.079,rt+.12,Nn),_(D,0,rt,0,X+.024,.046,.048,ft),_(D,0,.084,0,X+.024,.064,.064,ft),c&&(_(D,Z,rt+.21,.13,.058,.51,.065,Nn,.55),_(D,0,rt+.42,.265,X+.025,.034,.037,ft),E.face(D.at(Z,rt,0),D.at(v,rt,0),D.at(v,rt+.42,.265),D.at(Z,rt+.42,.265),16777215,0,0,X/1.47,.34))}let ut=J[0];for(let O=1;O<=J.length;O++){let R=J[O%J.length],F=Math.hypot(R[0]-ut[0],R[1]-ut[1]);if(F<3.5&&O!==J.length)continue;let H=Math.ceil(F/4.9),X=ut;for(let D=1;D<=H;D++){let Z=[Bn(X[0],R[0],D/H),Bn(X[1],R[1],D/H)];bt(ut,Z),ut=Z}}let Ht=ui("mesh",256,256,(O,R,F)=>{O.lineWidth=1.02,O.strokeStyle="#424944",O.beginPath();for(let H=-16;H<32;H++)O.moveTo(H*16,0),O.lineTo((H+16)*16,256),O.moveTo(H*16,0),O.lineTo((H-16)*16,256);O.stroke()},!0);E.addTo(h,wr({map:Ht,side:Ea,transparent:!0,opacity:.68,depthWrite:!1,forceSinglePass:!0}),!1,!1);let Et=c?35:55;for(let O=25;O<i;O+=Et){let R=(O-25)%(Et*4)===0?-z:z,F=qu(Y(O),R,o+7.8);if(!it(F.x,F.z,1.32)||!nt(F.x,F.z,o+5))continue;let H=c?13:10.8;A(F,0,.24,0,.51,.54,.51,Ut),C(F,0,H/2,0,.145,H,"#d5d8d3"),C(F,0,1.14,0,.214,1.37,"#9da5a7"),_(F,0,H-.09,0,1.82,.088,.09,ft);for(let X=-1;X<=1;X++)_(F,.59*X,H,.16,.54,.44,.23,ft,.5),A(F,.59*X,H-.069,.272,.463,.365,.024,"#d7dbce",.5);T.push({x:F.x,z:F.z,r:.87})}let Ot=Math.max(68,...e.map(O=>Math.hypot(O.x,O.z)));if(Si){let F=function(D,Z,v,M,L){let[V,et,K,pt,ot]=qp[M],gt=v/(pt-K)*(.84+l()*.37),xt=(et-V)*gt;if(!L){if(!nt(D,Z,o+11+xt*.38)||!it(D,Z,xt*.26))return;T.push({x:D,z:Z,r:xt*.18});let j=Hi(D,Z,0,1);W(j,xt*1.92,xt*1.61),M!==3&&W(j,v*.35,v*.36),R.plant(D,Z,v,xt,M);return}let yt=l()>.5,kt=(yt?ot-et:V-ot)*gt,ce=kt+xt,be=(64+M*768)/Si.width,Me=(et-V)/Si.width,ke=yt?be+Me:be,yn=yt?be:be+Me,Ii=1-(pt+56)/Si.height,Kn=1-(K+56)/Si.height,Lo=new Zt(l()>.4?"#e4fbff":"#fff8e0").multiplyScalar(.72+l()*.61),Na=Math.atan2(Z,D)+(l()-.5)*.87,uh=Math.sin(D*.73+Z*.31),Br=v*uh*(M===3?.21:.058),pi=Hi(D,Z,Math.cos(Na),Math.sin(Na));W(pi,xt*1.91,xt*1.58);let Fa=M===3?-v*.36:-.39;O.face(pi.at(kt*1.12,Fa,0),pi.at(ce*1.12,Fa,0),pi.at(ce*1.12+Br,v,xt*.09),pi.at(kt*1.12+Br,v,xt*.09),Lo,ke,Ii,yn,Kn);for(let j=O.c.length-12;j<O.c.length-6;j++)O.c[j]*=.31;let Ba=kt*1.08+Br*.67,N=ce*1.08+Br*.67;O.face(pi.at(Ba,v*.51,xt*.48),pi.at(N,v*.54,xt*.5),pi.at(N,v*.75,-xt*.43),pi.at(Ba,v*.7,-xt*.4),Lo,ke,Bn(Ii,Kn,.25),yn,Kn)},O=new Fn,R=Wp(Si,ui,$u(9327+a));for(let D=0;D<(c?7:15);D++){let Z=qu(Y((D+l())/(c?7:15)*i),z,o+17+l()*10),v=l()<.55?0:1;for(let M=0;M<7;M++){let[L,,V]=Z.at(l()*21-10.5,0,l()*9),et=M>3?3:M===0&&l()<.46?2:v;F(L,V,et===3?1.4+l()*2.5:5.2+l()*6.5,et,!1)}}let H=Math.round(To*(Ot+45)/3.1);for(let D=0;D<H;D++){let Z=(D+l()*.72)*To/H,v=8*Math.cos(7*Z)+3.8*Math.sin(14*Z),M=Ot+41+v+l()*18,L=5.5+1.85*Math.sin(Z*5)+1.39*Math.sin(Z*12)+l()*3.2;F(Math.cos(Z)*M,Math.sin(Z)*M,L,l()>.22?0:1,!0);let V=Ot+34+v+l()*5;F(Math.cos(Z)*V,Math.sin(Z)*V,1.4+.26*L+l()*1.3,3,!0)}for(let D=0;D<J.length;D++){let Z=J[D],v=J[(D+1)%J.length],M=v[0]-Z[0],L=v[1]-Z[1],V=Math.hypot(M,L),et=9+1.8*Math.sin(Z[0]*.15+Z[1]*.31);for(let K=l()*2.2;K<V;K+=2.15){let pt=Z[0]+(M*K+L*et)/V,ot=Z[1]+(L*K-M*et)/V,gt=Math.sin(pt*.28+ot*.072)+Math.sin(ot*.24-pt*.034);gt<-1.14||!it(pt,ot,1.54)||F(pt,ot,1.65+.62*gt+l()*1.1,3,!1)}}R.finish(h);let X=new Ze(Si);X.colorSpace=He,X.anisotropy=4,X.needsUpdate=!0,O.addTo(h,wr({map:X,side:Ea,alphaTest:.42}),!0,!1)}let Bt;if(!c){let F=[],H=[],X=[],D=[],Z=K_(!0);for(let M=0;M<=8;M++){let L=M/8;for(let V=0;V<560;V++){let et=To*V/560,K=Ot+53+106*L,pt=Math.cos(et)*K,ot=Math.sin(et)*K,gt=6.6+2.8*Math.sin(et*3)+2.2*Math.cos(et*7)+Math.sin(et*27)*.57+Math.sin(et*65)*.33+l()*.38,xt=Math.sin(Math.PI*L)*(gt+.71*Math.sin(ot*.44+pt*.13))-.33;F.push(pt,xt,ot),H.push(pt/51,ot/51);let yt=(.57+L*.63)*(.92+.16*l());D.push(yt*.34,yt*.51,yt*.98);let kt=M*560+V,ce=M*560+(V+1)%560;M<8&&X.push(kt,ce,kt+560,ce,ce+560,kt+560)}}let v=new Ee;v.setIndex(X),v.setAttribute("position",new Kt(F,3)),v.setAttribute("uv",new Kt(H,2)),v.setAttribute("color",new Kt(D,3)),v.computeVertexNormals(),Bt=new pe(v,hi({map:Z,vertexColors:!0,roughness:1})),h.add(Bt)}if(c){let O=[new Fn,new Fn];for(let R=0;R<24;R++){let F=R*To/24,H=Ot+68+l()*52,X=9+l()**2*22,D=Hi(H*Math.cos(F),H*Math.sin(F),-Math.cos(F),-Math.sin(F)),Z=10+l()*12,v=R%2?"#788999":"#869499",M=O[R%2],L=Math.max(3,Math.round(X/3.1));A(D,0,X/2,0,Z,X,13,v);for(let V of[-1,1]){let et=V*6.57,K=V*(Z*.5+.08);M.face(D.at(-Z/2+.1,.25,et),D.at(Z/2-.1,.25,et),D.at(Z/2-.1,X-.38,et),D.at(-Z/2+.1,X-.38,et),16777215,0,0,Math.ceil(Z/1.5)/8,L/12),M.face(D.at(K,.25,-6.4),D.at(K,.25,6.4),D.at(K,X-.38,6.4),D.at(K,X-.38,-6.4),"#acbbcc",0,0,1,L/12)}A(D,0,X+.71,0,Z*.45,1.5,7.5,"#9eaab1"),R%5===0&&C(D,0,X+2.3,0,.16,5,"#5b6d81")}O.forEach((R,F)=>{let H=ui("office"+".".repeat(F),256,576,(X,D,Z,v)=>{X.fillStyle=F?"#abbac2":"#466072",X.fillRect(0,0,D,Z);let M=["#456477","#405b6e","#587485","#3d5972","#628197"];for(let L=0;L<12;L++)for(let V=0;V<8;V++){let et=V*32,K=L*48;X.fillStyle=M[Math.floor(v()*M.length)],X.fillRect(et+2,K+3,F?27:30,F?30:43),X.fillStyle="#8aa2ab",X.fillRect(et+2,K+3,F?27:30,2),X.fillStyle="rgba(192,210,226,.3)",X.fillRect(et+5,K+6,23,4+v()*10),X.fillStyle="rgba(36,55,74,.5)",X.fillRect(et+2,K+6,2,24)}},!0);R.addTo(h,wr({map:H,side:Ea}),!1,!1)})}let Tt=ui("shade",64,64,(O,R,F)=>{let H=O.createRadialGradient(32,32,0,32,32,32);H.addColorStop(0,"rgba(8,21,14,.61)"),H.addColorStop(.55,"rgba(11,23,17,.28)"),H.addColorStop(1,"rgba(8,16,11,0)"),O.fillStyle=H,O.fillRect(0,0,R,F)});return y.addTo(h,wr({map:Tt,transparent:!0,depthWrite:!1}),!1,!1),S.forEach((O,R)=>O.addTo(h,hi({map:Q_(R),roughness:.63}),!1)),Tr(h,new Sn,hi(),f),Tr(h,new Sn,hi({metalness:.5,roughness:.39}),p),Tr(h,new Sn,hi({metalness:.54,roughness:.16,envMapIntensity:1.3}),m),Tr(h,new Os(.45,.54,1,9),hi({metalness:.43,roughness:.42}),x),Tr(h,new ls(.5,12,8),wr({toneMapped:!1}),b,!1),{root:h,guide:u,hills:Bt}}var{sin:ds,cos:fs,PI:Yu,max:ps,min:Er,atan2:Zp,abs:Jp,exp:j_}=Math,ms=(n=0,t=0,e=0)=>new q(n,t,e);function Kp(n,t=!1){let e=new Set;n.traverse(i=>{if(i.material){for(let s of[].concat(i.material))if(!e.has(s)){e.add(s);for(let r of Object.values(s)){if(!(r!=null&&r.isTexture)||e.has(r))continue;e.add(r),r.anisotropy=Er(r.anisotropy,2);let o=r.image;if(!t||!(o!=null&&o.width)||r.isDataTexture||o.width*o.height<9e5)continue;let a=document.createElement("canvas");a.width=Math.ceil(o.width/2),a.height=Math.ceil(o.height/2);let c=a.getContext("2d");c&&(c.drawImage(o,0,0,a.width,a.height),r.image=a,r.needsUpdate=!0)}}}})}function Zu(n){if(!n)return;n.removeFromParent();let t=new Set;n.traverse(e=>{if(e.isInstancedMesh&&t.add(e),e.geometry&&t.add(e.geometry),e.material)for(let i of[].concat(e.material)){t.add(i);for(let s of Object.values(i))s!=null&&s.isTexture&&!s.isRenderTargetTexture&&t.add(s)}}),t.forEach(e=>e.dispose())}var th=class{constructor(t,e){this.cfg=e,this.handset=document.body.hasAttribute("data-handset"),this.lens=new Vc,this.renderer=new Fc({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});let i=this.renderer;i.shadowMap.enabled=!0,i.shadowMap.type=kl,i.toneMapping=Zl,this.scene=new ar,this.fill=new fr(15201023,.71),this.scene.add(this.fill,this.fill.target);let s=this.scene;this.sky=yp(i,s),t.addEventListener("webglcontextrestored",()=>this.dropProbe()),s.fog=new ia(13031143,44,310),s.environmentIntensity=.92,s.add(new da(14806527,11971483,.43)),this.sun=new Hc(s),this.handset&&(this.sun.close.shadow.mapSize.set(1024,1024),this.sun.far.shadow.mapSize.set(1024,1024)),this.camera=new xn(65,1,.024,735),this.angle=-.75,this.pitch=.155,this.dist=3.85,this.overAngle=0,this.overPitch=1.1,this.zoom=1,this.time=0,this.resize()}resize(){let t=this.handset&&document.body.hasAttribute("data-wide");this.w=t?innerHeight:innerWidth,this.h=t?innerWidth:innerHeight,this.ratio=Er(devicePixelRatio,1.75,Math.sqrt(35e5/(this.w*this.h)));let e=this.cfg.low?455e3:92e4,i=Er(this.ratio,Math.sqrt(e/(this.w*this.h)),this.cfg.low?1.25:1.65);this.renderer.setPixelRatio(this.handset?i:this.cfg.low?Er(this.ratio,.82):this.ratio),this.renderer.setSize(this.w,this.h,!1),this.renderer.shadowMap.enabled=!this.cfg.low,this.camera.aspect=this.w/this.h,this.dirty=!0}changeTrack(t,e){var r;if(this.track===t&&this.venue===e)return;let i=Yp(t,{venue:e,handset:this.handset});this.handset&&Kp(i.root,!0),this.dropProbe(),Zu((r=this.world)==null?void 0:r.root),this.track=t,this.venue=e,this.world=i,this.scene.add(i.root);let s=new ni().setFromPoints(t.points.map(o=>ms(o.x,0,o.z)));this.middle=s.getCenter(ms()),this.span=s.getSize(ms()),this.dirty=!0}changeCar(){var t;Zu((t=this.kart)==null?void 0:t.root),this.kart=Fp(this.cfg),this.handset&&Kp(this.kart.root),this.kart.eye.set(0,.846,.304),this.kart.look.set(0,-.225,-3.7),this.assignedProbe=void 0,this.scene.add(this.kart.root),this.dirty=!0}dropProbe(){var t;(t=this.localProbe)==null||t.dispose(),this.localProbe=null,this.assignedProbe=void 0}reflectTrack(t){let e=this.kart.root;if(t&&!this.localProbe){let r=new Gs(this.renderer),o=e.position.clone().add(ms(0,.78,0));e.visible=!1,this.fill.visible=!1,this.sky.position.copy(o),this.sky.material.uniforms.probe.value=!0;try{this.localProbe=r.fromScene(this.scene,0,.06,735,{size:128,position:o})}finally{r.dispose(),this.sky.material.uniforms.probe.value=!1,e.visible=!0,this.fill.visible=!0}}let i=t?this.localProbe.texture:null;if(this.assignedProbe===i)return;this.assignedProbe=i;let s=new Set;e.traverse(r=>{if(r.material)for(let o of[].concat(r.material))o.isMeshStandardMaterial&&s.add(o)});for(let r of s)r.envMap=i,r.envMapIntensity=r.roughness<.16?2.35:1.36,r.needsUpdate=!0}projection(t,e=0,i=0){let s=this.camera;s.fov===t&&this.vx===e&&this.vy===i&&this.vw===this.w&&this.vh===this.h||(s.fov=t,s.setViewOffset(this.w,this.h,-this.w*e,-this.h*i,this.w,this.h),this.vx=e,this.vy=i,this.vw=this.w,this.vh=this.h)}show(t,e,i=0){var d;if(!this.dirty&&t!=="race")return;this.dirty=!1;let s=t==="race",r=t==="preview",o=t==="garage",a=this.camera,c=this.kart,l=c.root,h=this.track;this.time+=i;let u=this.w/this.h,f=u<1.13,p=h.points[0],m=s?(d=e.drill)==null?void 0:d.turn:void 0;this.mark!==m&&(Zu(this.marks),this.marks=null,this.mark=m,m&&(this.marks=xp(h,e.drill),this.scene.add(this.marks))),this.world.guide.visible=(s||r)&&this.cfg.guide,this.handset&&this.world.hills&&(this.world.hills.visible=!r),l.visible=!r,this.scene.fog.near=r?220:24,this.scene.fog.far=r?530:268;let x=s&&this.cfg.first,g=r?1.75:x||o&&this.detail?.048:.16;if(a.near!==g&&(a.near=g,a.updateProjectionMatrix()),c.update({steer:s?e.steer:0,speed:s?e.speed:0,first:x,rpm:s?e.rpm:0,time:this.time,dt:i}),a.up.set(0,1,0),s){l.position.set(e.x,.008,e.z),l.rotation.y=-e.yaw;let b=Jp(e.speed),S=(e.grass?.007:65e-5)*Er(1,b/4)*(ds(this.time*77)+ds(this.time*59));if(x){let y=this.handset&&f,E=y?he(2*Math.atan(.57/u)*180/Yu,77,101):68+(u<1.28?8:0);this.projection(E+Er(1.8,b*.074),0,y?-.055:0),a.position.copy(c.eye).applyQuaternion(l.quaternion).add(l.position),a.position.y+=S;let T=c.look.clone();T.x+=he(e.yawRate*.095,-.12,.12)*-T.z,a.lookAt(T.applyQuaternion(l.quaternion).add(l.position)),a.rotateZ(.009*e.lat/10)}else{this.projection((this.handset&&f?61:54)+b*.28),(this.chase==null||i===0)&&(this.chase=e.yaw),this.chase+=Zp(ds(e.yaw-this.chase),fs(e.yaw-this.chase))*(1-j_(-i*11));let y=(u<1?5:3.85)+b*.025;a.position.set(e.x-y*ds(this.chase),1.84+b*.022+S,e.z+y*fs(this.chase)),a.lookAt(e.x+ds(e.yaw)*3.85,.27,e.z-fs(e.yaw)*3.85)}}else if(r){let b=this.handset&&u<1;this.projection(b?2*Math.atan(.405/u)*180/Yu:44);let S=(b?ps(this.span.x,this.span.z,52)*1.52:ps(this.span.x/u,this.span.z,52)*1.69)/this.zoom;this.handset&&(this.scene.fog.near=ps(220,S-18),this.scene.fog.far=ps(530,S+390)),a.position.copy(this.overTarget).add(ms(ds(this.overAngle)*fs(this.overPitch),ds(this.overPitch),fs(this.overAngle)*fs(this.overPitch)).multiplyScalar(S)),a.lookAt(this.overTarget)}else{let b=h.points[Math.min(Math.round(17/h.step),Math.floor(h.points.length/10))];l.position.set(b.x,.009,b.z),l.rotation.y=-Zp(b.tx,-b.tz);let S=this.angle,y=this.pitch,E=this.dist;if(this.handset){let I=f?o?ps(.34/u,.63):ps(.298/u,.53):o?ps(.58/u,.285):ps(.55/u,.34);this.projection(2*Math.atan(I)*180/Yu,f?-.012:.2,f?o?-.275:-.13:o?-.01:-.1)}else this.projection((o?35:34)*ps(.82,Er(2.35,1.65/u)),f?o?.03:.12:o?.16:.17,f?o?-.17:-.025:o?.015:-.101);let T=o&&this.detail?(this.detail==="glove"?ms(.104,.454,-.157):ms(0,.567,.036)).applyQuaternion(l.quaternion).add(l.position):l.position.clone().add(ms(0,.48,0));a.position.copy(T).add(ms(ds(S)*fs(y),ds(y),-fs(S)*fs(y)).multiplyScalar(E).applyQuaternion(l.quaternion)),a.lookAt(T)}(!s||x)&&(this.chase=null),this.fill.visible=!r,this.fill.intensity=s?.38:1.46,this.fill.position.copy(a.position),this.fill.position.y+=1.9,this.fill.target.position.copy(l.position),this.sun.update(l.position,s?e.yaw:null,this.cfg.low),this.reflectTrack(!this.handset&&!s&&!r&&!this.cfg.low),this.sky.position.copy(a.position),!this.handset&&!r&&!this.cfg.low?this.lens.draw(this.renderer,this.scene,a,s?0:this.dist,s?Jp(e.speed):0,x):(this.lens.dispose(),this.renderer.render(this.scene,a))}};function Qp(n,t,e){let{turns:i}=t,s=i.length,r=i.indexOf(e);if(r<0)return null;let o=i[(r+s-1)%s].s-(r===0?n.length:0),a=i[(r+1)%s].s+(r===s-1?n.length:0),c=Math.min((e.s-o)*.76,55,Math.max(30,e.s-e.start+12)),l=Math.min((a-e.s)*.64,41,Math.max(20,e.end-e.s+6)),h=Math.round((e.s-c)/n.step),u=(h+n.points.length)%n.points.length,f=h*n.step;return{turn:e,index:u,start:f,approach:e.s-f,length:e.s+l-f,attempt:1,best:0}}var wi=["#d9ff43","#53c6ff","#ff916b"];function gs(n){return(n.direction==="left"?"左":"右")+(n.radius<14?"急弯":n.radius>=34?"缓弯":"弯")}function jp(n){return n.angle>=140&&n.radius<25?"回头弯，提前收油，视线跟着出口移动。":n.radius<14?"弯前先减速，过弯心后逐渐回正。":n.radius>=34?"视线放远，保持平顺转向，留意外侧路肩。":"入弯前控制好速度，看向出口，回正后再加速。"}function t0(n,t,e){let i=Mr(n).turns;t.innerHTML=i.map(a=>{let c=wi[Math.min(2,Math.floor(3*a.s/n.length))];return`<button class="atlas-pin" data-a="pin:${a.id}" title="${a.label} · ${gs(a)} · 查看练习路段" style="--stripe:${c}">${a.label}</button>`}).join("");let s=Array.from(t.children),r=e.middle.clone(),o=document.querySelector(".previewbar");return()=>{if(t.hidden)return;let a=o.getBoundingClientRect(),c=innerWidth<660||innerHeight<500,l=c?16:23,h=c?23:34,u=[];i.forEach((f,p)=>{r.set(f.x,.09,f.z).project(e.camera);let m=(r.x+1)*e.w*.5,x=(1-r.y)*e.h*.5,g=r.z>1||r.z<-1||m<l||m>e.w-l||x<h+8||x>e.h-6||x-h<a.bottom+4&&m>a.left-l&&m<a.right+l||u.some(b=>Math.abs(b.x-m)<2*l&&Math.abs(b.y-x)<h),d=s[p];d.hidden=g,g||(d.style.left=Math.round(m)+"px",d.style.top=Math.round(x)+"px",u.push({x:m,y:x}))})}}var We="#122636",Ti="#516673",ty="#cbd6d9",xs="#ffffff",Ju=["#7e9d12","#167eb0","#d95630"];var vs=Math.round;function ey(n){function t(c,l,h,u,f=600,p=We,m="left",x=1700){n.font=f+" "+u+'px Arial, "Microsoft YaHei", sans-serif',n.textBaseline="middle",n.textAlign=m,n.fillStyle=p,n.fillText(String(c),l,h,x)}function e(c,l,h,u,f){n.fillStyle=f,n.fillRect(c,l,h,u)}function i(c,l){n.strokeStyle=c,n.lineWidth=l,n.stroke()}function s(c,l,h,u,f=ty,p=1){n.beginPath(),n.moveTo(c,l),n.lineTo(h,u),i(f,p)}function r(c,l,h,u){n.fillStyle=u,n.beginPath(),n.arc(c,l,h,0,2*Math.PI),n.fill()}function o(c,l,h,u=0){n.save(),n.translate(c,l),n.rotate(u),n.scale(h,h),e(-1.7,-3.2,3.4,6.4,We);for(let f=0;f<6;f++)for(let p=f%2;p<3;p+=2)e(p-1.5,f-3,1,1,xs);n.restore()}function a(c,l,h,u=0,f=We){n.save(),n.translate(c,l),n.rotate(u),n.scale(h,h),n.fillStyle=f,n.fill(new Path2D("M-0.72 -0.82 L0.85 0 L-0.72 0.82 L-0.31 0 Z")),n.restore()}return{ctx:n,text:t,box:e,stroke:i,line:s,dot:r,flag:o,arrow:a}}function ny(n,t,e,i){let{ctx:s,box:r,text:o,line:a}=n;r(0,0,1754,1240,xs),s.save(),s.translate(64,46),s.scale(.67,.67),s.fillStyle=We,s.fill(new Path2D("M0 34 23 2h12L12 34zm17 0L37 6l17 28H27l6-9h5l-2-4-9 13z")),s.restore(),o("APEX",107,59,26,900),a(200,46,200,70),o("赛道导览   /   CIRCUIT GUIDE",224,60,20,700,Ti),o(t,62,131,62,900,We,"left",720),[["单圈全长",vs(e.length)+" m"],["赛道宽度",+e.width.toFixed(1)+" m"],["最长直道",vs(i.longestStraight)+" m"],["弯道数量",i.turns.length]].forEach(([l,h],u)=>{let f=1690-210*(3-u);u&&a(f-183,82,f-183,153),o(l,f,89,20,500,Ti,"right"),o(h,f,138,42,900,We,"right",172)}),a(64,191,1690,191,We,3)}function iy(n,t,e,i,s){let{ctx:r,box:o,text:a,line:c,dot:l,stroke:h}=n,u=[],f=e.length>36?15:e.length>20?18:21,p=(x,g,d)=>Math.max(g,Math.min(d,x));function m(x,g){let d=g?f:49,b=g?f:20,S=Math.atan2(x.tz,x.tx)+((g==null?void 0:g.direction)==="left"?1:-1)*Math.PI/2,y=1/0,E;for(let T=0;T<15;T++){let I=.5*i+b+16+T*12;for(let A=0;A<24;A++){let _=S+Math.ceil(A/2)*(A%2?1:-1)*Math.PI/12,w=p(x.x+I*Math.cos(_),64+d+10,s-d-10),U=p(x.y+I*Math.sin(_),212+b+10,1076-b-10),C=T*4+A*.3;if(C>=y)continue;for(let W of u)Math.abs(w-W.x)<d+W.hw+5&&Math.abs(U-W.y)<b+W.hh+5&&(C+=1e3);if(C>=y)continue;let B=i/2+6;for(let W of t){if(Math.abs(w-W.x)>d+B||Math.abs(U-W.y)>b+B)continue;let Q=Math.max(0,Math.abs(w-W.x)-d+b);if(Q*Q+(U-W.y)**2<(b+B)**2){C+=200;break}}C<y&&(E={x:w,y:U,hw:d,hh:b,p:x,turn:g},y=C)}if(y<=(T+1)*4)break}u.push(E)}m(t[0]);for(let x of e)m(t[vs(x.s/t[1].s)%t.length],x);for(let{x,y:g,p:d}of u)c(d.x,d.y,x,g,xs,5),c(d.x,d.y,x,g,We,2);for(let{x,y:g,p:d,turn:b,hw:S,hh:y}of u)b?(l(d.x,d.y,6,xs),l(d.x,d.y,3,We),l(x,g,f,xs),h(We,2.5),a(b.label,x,g+1,f*.9,800,We,"center",f*1.7)):(o(x-S,g-y,2*S,2*y,We),a("起终点",x,g,21,700,xs,"center"))}function sy(n,t,e,i){let{box:s,line:r,text:o,dot:a,ctx:c,stroke:l,flag:h,arrow:u}=n,f=t.points.map(G=>G.x),p=t.points.map(G=>G.z),m=Math.min(...f),x=Math.max(...f),g=Math.min(...p),d=Math.max(...p),b=i-64,S=864,y=Math.min((b-156)/(x-m),(S-156)/(d-g)),E=t.points.map(G=>({...G,x:(64+i)/2+(G.x-(m+x)/2)*y,y:1288/2+(G.z-(g+d)/2)*y})),T=Math.max(10,Math.min(44,y*t.width));s(64,212,b,S,"#f5f8f8");let I=[1,2,5,10,20,25,50,100].find(G=>y*G>=105)||100,A=y*I/2;for(let G=64+A;G<i;G+=A)r(G,212,G,1076,"#e2e9eb");for(let G=212+A;G<1076;G+=A)r(64,G,i,G,"#e2e9eb");let _=E.length;function w(G){let nt=E[Math.floor(G)%_],it=E[(Math.floor(G)+1)%_],Mt=G%1;return{x:nt.x+Mt*(it.x-nt.x),y:nt.y+Mt*(it.y-nt.y)}}c.lineJoin="round",c.beginPath();for(let G of E)c.lineTo(G.x,G.y);c.closePath(),l(We,T+5),l(xs,T+1.5),Ju.forEach((G,nt)=>{let it=nt*_/3,Mt=(nt+1)*_/3,St=w(it),It=w(Mt);c.beginPath(),c.moveTo(St.x,St.y);for(let Ft=Math.floor(it)+1;Ft<Mt;Ft++)c.lineTo(E[Ft].x,E[Ft].y);c.lineTo(It.x,It.y),l(G,T-1.5)});let U=t.length*y,C=Math.max(1,Math.ceil(e.length*46/U)),B=e.filter((G,nt)=>nt%C===0),W=Math.max(6,Math.min(24,vs(U/145)));for(let G=0;G<W;G++)for(let nt of[0,.1,-.1,.2,-.2,.3,-.3]){let it=E[vs((G+.5+nt)*_/W)%_];if(!(Math.min(it.s,t.length-it.s)*y<32)&&!B.some(Mt=>Math.abs(Mt.s-it.s)*y<24)){u(it.x,it.y,Math.min(T*.41,14),Math.atan2(it.tz,it.tx),xs);break}}iy(n,E,B,T,i);let Q=E[0];h(Q.x,Q.y,(T+12)/6,Math.atan2(Q.tz,Q.tx));let Y=1128;h(75,Y,5.5),o("起终点",100,Y,21),u(228,Y,15),o("行驶方向",254,Y,21),a(401,Y,18,xs),l(We,2),o("T",401,Y+1,20,700,We,"center"),o("弯道编号",433,Y,21);let $=y*I;s(i-$,Y-4,$,8,We);for(let G=0;G<=2;G++)s(i-$+G*$/2-2,Y-10,4,20,We);o(I+" m",i-$-16,Y,21,700,We,"right"),C>1&&o("弯道较密，图中仅标出部分弯号。完整列表见右侧。",794,1200,19,500,Ti)}function ry(n,{length:t,turns:e},i,s){let{ctx:r,line:o,text:a,box:c,stroke:l,arrow:h}=n,u=1690-i,f=Math.ceil(e.length/s),p=s>1,m=Math.min(90,570/Math.max(f,1)),x=Math.min(p?18:23,m*.68),g=(u+28)/s-28,d=p?16:20;a("弯道索引",i,238,29,800),a("单位  m",1690,240,19,600,Ti,"right");for(let y=0;y<s;y++){let E=i+y*(g+28),T=[E+14,E+.33*g,E+.69*g,E+g-6],I=318;c(E,I-47,g,47,"#eaf0f1"),["弯号","转向","弯心里程","半径"].forEach((A,_)=>{a(A,T[_],I-23,d,600,Ti,["left","center","right","right"][_])}),e.length||a("未识别到独立弯道",E,I+50,23,600,Ti),e.slice(y*f,(y+1)*f).forEach((A,_)=>{let w=I+(_+.5)*m,U=A.direction==="left"?-1:1,C=Math.min(2,Math.floor(A.s*3/t));o(E,w+m/2,E+g,w+m/2),c(E,w-x*.62,5,x*1.24,Ju[C]),a(A.label,T[0],w,x,800),r.save(),r.translate(T[1]-(p?x*.72:x*1.28),w),r.scale(U*x,x),r.beginPath(),r.moveTo(-.34,.5),r.lineTo(-.34,.02),r.quadraticCurveTo(-.34,-.32,.08,-.32),r.lineTo(.27,-.32),l(We,.13),h(.36,-.32,.32),r.restore(),a((U<0?"左":"右")+(p?"":"弯"),T[1]+x*.35,w,x*.92,600,We,"center"),a(vs(A.s),T[2],w,x,700,We,"right"),a(Number.isFinite(A.radius)?vs(A.radius):"—",T[3],w,x,500,Ti,"right")})}let b=Math.max(827,366+f*m),S=(1150-b-34)/3;a("赛段里程",i,b,29,800),a("单位  m",1690,b+1,19,600,Ti,"right"),Ju.forEach((y,E)=>{let T=b+37+S*(E+.5);E||o(i,T-S/2,1690,T-S/2),c(i,T-7,41,14,y),a("S"+(E+1),i+60,T,23,800),a("第"+"一二三"[E]+"段",i+126,T,21,600,Ti),a(vs(E*t/3)+" – "+vs((E+1)*t/3),1690,T,24,700,We,"right")})}function e0(n,t,e=n==null?void 0:n.name){var h;if(!((h=n==null?void 0:n.points)!=null&&h.length)||n.error||!n.length)return!1;let i=String(e||"").trim()||"自建赛道",s=document.createElement("canvas");s.width=3508,s.height=2480;let r=s.getContext("2d");r.scale(2,2);let o=ey(r),a=t.turns.length>46?3:t.turns.length>20?2:1,c=1690-[0,466,634,888][a];ny(o,i,n,t),sy(o,n,t.turns,c-50),ry(o,t,c,a),o.line(64,1171,1690,1171),o.text("里程从起终点沿箭头方向累计。弯心位置与半径根据赛道中心线估算。",64,1200,19,500,Ti),o.text("模拟练习用图",1690,1200,19,700,Ti,"right");let l=document.createElement("a");return l.download=i.replace(/[\\/:*?"<>|\x00-\x1f]/g,"_")+"-赛道图.png",l.href=s.toDataURL("image/png"),l.click(),!0}var oy=Math.PI*2,n0='Bahnschrift, Arial, "Microsoft YaHei", sans-serif',Ku=wi[0],Ei="#f6faff",Ar="#091420";function i0(n,t,e,i,s,r){let o=n.getContext("2d"),{points:a,length:c}=t,l=a.map(lt=>lt.x),h=a.map(lt=>lt.z),u=Math.min(...l),f=Math.max(...l),p=Math.min(...h),m=Math.max(...h),x={x:(u+f)/2,z:(p+m)/2},g={sectors:!0,numbers:!0},d,b,S,y,E,T,I,A=x.x,_=x.z,w=1,U,C,B=[],W,Q=lt=>({x:y+lt.x*T,y:E+lt.z*T}),Y=lt=>Q(Ws(t,lt)),$=(lt,mt)=>Math.hypot(lt.x-mt.x,lt.y-mt.y),G=lt=>{let mt=n.getBoundingClientRect();return document.body.hasAttribute("data-wide")?{x:lt.clientY-mt.top,y:mt.right-lt.clientX}:{x:lt.clientX-mt.left,y:lt.clientY-mt.top}};function nt(lt,mt,z,vt,wt=1){o.beginPath(),o.arc(lt.x,lt.y,mt,0,oy),z&&(o.fillStyle=z,o.fill()),vt&&(o.strokeStyle=vt,o.lineWidth=wt,o.stroke())}function it(lt,mt,z,vt=1){o.beginPath(),o.moveTo(lt.x,lt.y),o.lineTo(mt.x,mt.y),o.strokeStyle=z,o.lineWidth=vt,o.stroke()}function Mt(lt,mt){let z=new Path2D,vt=Y(lt),wt=Y(mt);z.moveTo(vt.x,vt.y);for(let Dt=Math.floor(lt/t.step)+1;Dt*t.step<mt;Dt++){let Pt=Q(a[(Dt+a.length)%a.length]);z.lineTo(Pt.x,Pt.y)}return z.lineTo(wt.x,wt.y),z}function St(lt,mt,z){o.lineWidth=mt,o.strokeStyle=z,o.stroke(lt)}function It(lt,mt){let z=Q(lt);o.save(),o.translate(z.x,z.y),o.rotate(Math.atan2(lt.tz,lt.tx)),mt(),o.restore()}function Ft(){let lt=[.25,.5,1,2,5,10,20,50,100].find(z=>z*T>27)||100,mt=lt*T;o.clearRect(0,0,d,b);for(let z=Math.ceil(-y/mt);z*mt+y<d;z++){let vt=Math.floor(y+z*mt)+.5;it({x:vt,y:0},{x:vt,y:b},z%5?"#8bbdef0e":"#8bbdef1c");for(let wt=Math.ceil(-E/mt);wt*mt+E<b;wt++){let Dt=Math.floor(E+wt*mt)+.5;o.fillStyle="#9bc7ed44",o.fillRect(vt-1,Dt-1,2,2)}}for(let z=Math.ceil(-E/mt);z*mt+E<b;z++){let vt=Math.floor(E+z*mt)+.5;it({x:0,y:vt},{x:d,y:vt},z%5?"#8bbdef0e":"#8bbdef1c")}r(w,lt,mt)}function at(){o.lineJoin="round",o.lineCap="butt";let lt=Mt(0,c);if(lt.closePath(),St(lt,I+9,"#07111b88"),St(lt,I+3,"#8099ab"),St(lt,I+1,"#172634"),St(lt,I-3,"#314456"),U){let vt=Mt(U.start,U.start+U.length);St(vt,I+13,"#ecff6035"),St(vt,I+3,Ei),St(vt,I,"#455457")}for(let vt=0;vt<3;vt++){let wt=Mt(vt*c/3,(vt+1)*c/3),Dt=g.sectors?wi[vt]:"#e3f2fc";St(wt,Math.max(3.5,Math.min(I*.36,9)),Dt)}let mt=Math.max(4,Math.round(c/Math.max(25,105/T))),z=[...e.turns.map(vt=>vt.s),c/3,c*2/3];U&&z.push(U.start,U.start+U.length);for(let vt=0;vt<mt;vt++){let wt=(vt+.5)*c/mt;z.some(Dt=>Math.abs(wt-Dt-Math.round((wt-Dt)/c)*c)*T<Math.max(12,I*.68))||It(Ws(t,wt),()=>{let Dt=he(I*.29,4,9);o.lineJoin="miter",o.beginPath(),o.moveTo(-Dt*.66,-Dt),o.lineTo(Dt*.6,0),o.lineTo(-Dt*.66,Dt),o.lineWidth=Dt*.89,o.strokeStyle="#152735",o.stroke(),o.lineWidth=Dt*.42,o.strokeStyle=Ei,o.stroke()})}if(g.sectors)for(let vt=1;vt<=2;vt++)It(Ws(t,vt*c/3),()=>{o.fillStyle=Ar,o.fillRect(-2,-I*.65,4,I*1.3),o.fillStyle=Ei,o.fillRect(-.85,-I*.64,1.7,I*1.28)});if(It(a[0],()=>{let vt=Math.max(4,Math.round(I/4.4)),wt=(I+6)/vt;o.fillStyle=Ar,o.fillRect(-wt-1,-I/2-4,wt*2+2,I+8),o.fillStyle=Ei;for(let Dt=0;Dt<vt;Dt++)o.fillRect((Dt%2-1)*wt,-I/2-3+Dt*wt,wt,wt)}),U)for(let vt of[U.start,U.start+U.length])It(Ws(t,vt),()=>{let wt=I*.5+3;it({x:0,y:-wt},{x:0,y:wt},Ar,4),it({x:0,y:-wt},{x:0,y:wt},Ei,2);for(let Dt of[-1,1])nt({x:0,y:wt*Dt},2.75,Ei,Ar)})}function st(){let lt=d<550||b<350,mt=lt?13:16,z=[],vt=a.map(Q),wt=i?Q(i):null;wt&&z.push({...wt,r:18}),B=[];function Dt(ee,ae,k){let P=Q(ee),J=Math.atan2(ee.tz,ee.tx)+ae*Math.PI/2,rt=1/0,bt;for(let ut=0;ut<16;ut++){let Ht=J+Math.ceil(ut/2)*(ut%2?-1:1)*Math.PI/8;for(let Et=0;Et<3;Et++){let Ot=I*.5+k+(lt?6:13)+Et*(lt?11:18),Bt={x:P.x+Ot*Math.cos(Ht),y:P.y+Ot*Math.sin(Ht),r:k},Tt=ut*1.25+Et*6;(Bt.x<k+3||Bt.x>d-k-3||Bt.y<k+3||Bt.y>b-k-3)&&(Tt+=5e3);for(let R of z)Tt+=Math.max(0,k+R.r+4-$(Bt,R))*80;if(Tt>=rt)continue;let O=1/0;for(let R of vt)O=Math.min(O,(R.x-Bt.x)**2+(R.y-Bt.y)**2);if(Tt+=Math.max(0,k+I/2+3-Math.sqrt(O))*24,Tt<rt&&(bt=Bt,rt=Tt),!Tt)break}if(!rt)break}return z.push(bt),bt}let Pt=a[0],se=Q(Pt),Lt=Dt(Pt,Pt.k>0?-1:1,lt?14:19);o.textAlign="center",o.textBaseline="middle",it(se,Lt,"#f1f6ff99",1.25),o.fillStyle=Ar,o.fillRect(Lt.x-19,Lt.y-10,38,20),o.font="bold 11px "+n0,o.fillStyle=Ei,o.fillText("起点",Lt.x,Lt.y+.5);let Yt=[...e.turns].sort((ee,ae)=>+(ae===(U==null?void 0:U.turn))-+(ee===(U==null?void 0:U.turn)));for(let ee of Yt){let ae=ee===(U==null?void 0:U.turn);if(!g.numbers)continue;let k=Q(ee);if(k.x<-40||k.x>d+40||k.y<-40||k.y>b+40)continue;let P=Ws(t,ee.s),J=Dt(P,ee.direction==="left"?1:-1,mt),rt=ae||ee===W;it(k,J,rt?Ei:"#99b1c4",rt?2:1),nt(k,rt?4:3,Ar,Ei,1.5),rt&&nt(J,mt+4,null,"#d9ff434f",2),nt(J,mt,rt?Ku:"#0d1b28",rt?Ku:"#9ab3c7",1.3),o.fillStyle=rt?Ar:Ei,o.font="bold "+(lt?10:12)+"px "+n0,o.fillText(ee.label,J.x,J.y+1),B.push({a:k,b:J,t:ee})}if(wt){o.save(),o.translate(wt.x,wt.y),o.rotate(i.yaw),nt({x:0,y:0},15,"#07111cf0",Ei,1.5);let ee=new Path2D("M0 -12 L9 9 L0 5 L-9 9 Z");o.fillStyle=Ku,o.fill(ee),o.restore()}}function dt(){if(d=n.clientWidth,b=n.clientHeight,!d||!b)return;let lt=Math.min(devicePixelRatio||1,2),mt=Math.round(d*lt),z=Math.round(b*lt);(n.width!==mt||n.height!==z)&&(n.width=mt,n.height=z),o.setTransform(lt,0,0,lt,0,0);let vt=he(Math.min(d,b)*.2,54,116);S=Math.max(.01,Math.min((d-vt)/(f-u+t.width),(b-vt)/(m-p+t.width))),T=S*w,I=he(t.width*T,8,55),A=he(A,u-.22*d/T,f+.22*d/T),_=he(_,p-.22*b/T,m+.22*b/T),y=d/2-A*T,E=b/2-_*T,Ft(),at(),st()}function _t(lt,mt={x:d/2,y:b/2}){let z=he(w*lt,1,8),vt=(1-w/z)/T;A+=(mt.x-d/2)*vt,_+=(mt.y-b/2)*vt,w=z,w<=1&&(A=x.x,_=x.z),dt()}function ft(lt){let mt=B.find(Dt=>$(Dt.b,lt)<21||$(Dt.a,lt)<10);if(mt)return mt.t;let z,vt=I/2+11;for(let Dt of a){let Pt=$(Q(Dt),lt);Pt<vt&&(vt=Pt,z=Dt)}if(!z)return null;let wt;vt=1/0;for(let Dt of e.turns){let Pt=Math.abs(Dt.s-z.s),se=Math.min(Pt,c-Pt);se<vt&&(wt=Dt,vt=se)}return wt}n.onwheel=lt=>{lt.ctrlKey||lt.metaKey||(lt.preventDefault(),_t(Math.exp(he(-lt.deltaY*.0018,-.45,.45)),G(lt)))},n.onpointerdown=lt=>{if(C&&lt.pointerType==="touch"&&C.id!==lt.pointerId&&!C.second){let mt=G(lt),z=C.last||C.p;C={id:C.id,second:lt.pointerId,a:z,b:mt,zoom:w,span:Math.max(1,$(z,mt)),anchor:{x:((z.x+mt.x)*.5-y)/T,z:((z.y+mt.y)*.5-E)/T}},n.setPointerCapture(lt.pointerId);return}C||lt.button!==0||(C={id:lt.pointerId,p:G(lt),oxWorld:A,ozWorld:_},n.setPointerCapture(lt.pointerId))},n.onpointermove=lt=>{let mt=G(lt);if(C!=null&&C.second){if(lt.pointerId===C.id)C.a=mt;else if(lt.pointerId===C.second)C.b=mt;else return;let{a:z,b:vt}=C;w=he(C.zoom*$(z,vt)/C.span,1,8),A=C.anchor.x-(z.x+vt.x-d)/(2*S*w),_=C.anchor.z-(z.y+vt.y-b)/(2*S*w),w<=1&&(A=x.x,_=x.z),dt();return}if(C&&(C.last=mt),C)C.id===lt.pointerId&&(C.moved||$(mt,C.p)>4)&&(C.moved=!0,n.style.cursor="grabbing",A=C.oxWorld-(mt.x-C.p.x)/T,_=C.ozWorld-(mt.y-C.p.y)/T,dt());else{let z=ft(mt);W!==z&&(W=z,n.style.cursor=z?"pointer":"grab",dt())}},n.onpointerleave=()=>{W&&(W=null,dt())},n.onlostpointercapture=n.onpointercancel=lt=>{lt.pointerId!==(C==null?void 0:C.id)&&lt.pointerId!==(C==null?void 0:C.second)||(C=null,n.style.cursor="grab")},n.onpointerup=lt=>{if(C!=null&&C.second){C=null;return}if((C==null?void 0:C.id)!==lt.pointerId)return;let mt=!C.moved&&ft(G(lt));C=null,mt&&s(mt)};let Ut=new ResizeObserver(dt);return Ut.observe(n),dt(),{setDrill(lt,mt=!1){U=lt,mt&&w>1&&lt&&(A=lt.turn.x,_=lt.turn.z),dt()},focus(lt){w=Math.max(w,2),A=lt.x,_=lt.z,dt()},toggle(lt){return g[lt]=!g[lt],dt(),g[lt]},zoom:_t,fit(){w=1,A=x.x,_=x.z,dt()},destroy(){Ut.disconnect()}}}var ay={minus:"M5 12h14",plus:"M5 12h14M12 5v14",fit:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6M8 12h8",locate:"M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 1v5M12 18v5M1 12h5m12 0h5M12 11v2",download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",close:"M5 5l14 14M19 5 5 19",left:"M20 20v-5a8 8 0 0 0-8-8H4m5-5L4 7l5 5",right:"M4 20v-5a8 8 0 0 1 8-8h8m-5-5 5 5-5 5",arrow:"M3 12h17m-7-7 7 7-7 7",flag:"M5 21V4q3-2 7 0t8 0v10q-4 2-8 0t-7 0"},qs=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${ay[n]}"/></svg>`,Qu=(n,t)=>`<button data-map="${n}" class="ic" title="${t}" aria-label="${t}">${qs(n)}</button>`,Rr=n=>Math.round(n)+" m",s0=(n,t)=>Math.min(2,Math.floor(n/t.length*3));function r0(n,{track:t,turnId:e,name:i,run:s,back:r,planned:o,practice:a,exit:c}){var E;let l=Mr(t),{turns:h,longestStraight:u}=l,f=s&&zc(l,s.s),p=h[e-1]||((E=s==null?void 0:s.drill)==null?void 0:E.turn)||(f==null?void 0:f.turn)||h[0],m;n.classList.add("has-map"),n.innerHTML=`<section class="atlas" aria-label="赛道地图" role="dialog" aria-modal="true">
    <div class="atlas-header">
      <div class="atlas-title"><div class="kicker"><em></em>赛道地图　/　CIRCUIT GUIDE</div><h2></h2></div>
      <div class="map-stats">
        <span>单圈全长<b>${Rr(t.length)}</b></span><span>赛道宽度<b>${t.width} m</b></span>
        <span>最长直道<b>${u>0?Rr(u):"—"}</b></span>
      </div>
      <button class="secondary sheet" data-map="export" title="导出 PNG 赛道图，适合 A4 横向打印">${qs("download")}<span>导出赛道图</span> PNG</button>
      <button class="textbtn close-atlas" data-map="close">${r}${qs("close")}</button>
    </div>
    <div class="chart">
      <div class="chart-bar">
        <div class="keystrip">${wi.map((T,I)=>`<span style="--stripe:${T}">S${I+1}</span>`).join("")}</div>
        ${s?`<button class="mypos" data-map="locate" title="定位我的车">${qs("locate")}我的车　${Rr(s.s)}</button>`:""}
        <div class="grow"></div>
        <button class="layer" data-map="sectors" aria-pressed="true">赛段</button>
        <button class="layer" data-map="numbers" aria-pressed="true">弯号</button>
      </div>
      <canvas id="atlas-plot" aria-label="赛道平面图，可从弯道列表选择训练路段"></canvas>
      <div class="chart-foot">
        <div class="zoomset">${Qu("minus","缩小")}<b id="map-zoom"></b>${Qu("plus","放大")}${Qu("fit","显示全图")}</div>
        <span class="map-tip">${document.body.hasAttribute("data-handset")?"点选弯道　·　双指缩放":"点击选弯　·　滚轮缩放　·　拖动平移"}</span>
        <span id="map-scale"></span>
      </div>
    </div>
    <aside class="pace">
      <div class="index-title">弯道索引 <b>${h.length}</b><small>距起点</small></div>
      <div class="turns">${h.map(T=>`<button class="corner" data-turn="${T.id}" style="--stripe:${wi[s0(T.s,t)]}">
          <b>${T.label}</b>${qs(T.direction)}<span>${gs(T)}</span><small>${Rr(T.s)}</small>
        </button>`).join("")}</div>
      <div class="stage"></div>
    </aside>
  </section>`;let x=T=>n.querySelector(T);x("h2").textContent=i;let g=x(".turns"),d=x(".stage"),b=i0(x("canvas"),t,l,s,S,(T,I,A)=>{x("#map-zoom").textContent=Math.round(T*100)+"%",x("#map-scale").textContent=I+" m",x("#map-scale").style.width=A+"px",x('[data-map="minus"]').disabled=T<=1,x('[data-map="plus"]').disabled=T>=8});function S(T,I=!1){if(!T){d.textContent="没有识别到独立弯道，可以查看全图或导出赛道图。";return}p=T,m=Qp(t,l,T),b.setDrill(m,I);for(let w of g.children)w.setAttribute("aria-pressed",String(+w.dataset.turn===T.id));let A=x('[data-turn="'+T.id+'"]');A&&A.scrollIntoView({block:"nearest",inline:"nearest"});let _=s0(T.s,t);d.innerHTML=`<div class="turn-focus"><strong>${T.label}</strong> ${gs(T)}
      <button data-map="focus" class="textbtn" title="放大所选弯道">${qs("locate")}定位</button></div>
      <div class="turn-data"><b style="color:${wi[_]}">S${_+1}</b>　半径约 ${Rr(T.radius)}　转角约 ${Math.round(T.angle)}°</div>
      <p>${jp(T)}</p>
      <div class="drill-desc">弯心前 ${Rr(m.approach)} 起步　/　共 ${Rr(m.length)}</div>
      <button class="primary train" data-map="train">${qs("flag")}${o?"保存并练习":"练习"} ${T.label}${qs("arrow")}</button>`}S(p);function y(T){let I=T.target.closest("button");if(!I||I.disabled)return;if(I.dataset.turn)return S(h[+I.dataset.turn-1],!0);let A=I.dataset.map;switch(A){case"plus":b.zoom(1.4);break;case"minus":b.zoom(1/1.4);break;case"fit":b.fit();break;case"locate":b.focus(s);break;case"focus":b.focus(p);break;case"numbers":case"sectors":{let _=b.toggle(A);I.setAttribute("aria-pressed",String(_)),A==="sectors"&&x(".keystrip").classList.toggle("off",!_);break}case"close":c();break;case"export":e0(t,l,i);break;case"train":a(m);break}}return n.addEventListener("click",y),x(".close-atlas").focus({preventScroll:!0}),()=>{n.removeEventListener("click",y),b.destroy(),n.classList.remove("has-map")}}var Cr=n=>Math.min(1,Math.max(0,n)),{PI:o0,abs:ly,exp:ju,sin:di}=Math,td=716;function Aa(){return td=Math.imul(1664525,td)+1013904223>>>0,td/2147483648-1}function cy(n,t){let e=n.createBuffer(1,Math.ceil(n.sampleRate*t),n.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Aa();return e}function hy(n,t){let i=t?57:104,s=n.createBuffer(1,Math.round(193*n.sampleRate/i),n.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<193;a++){let c=Math.round((a+1+(a===192?0:.013*Aa()))*r.length/193),l=.94+.075*Aa(),h=1+.037*Aa();for(let u=o;u<c;u++){let f=(u-o)/(c-o),p=f*2*o0,m=.41*di(p)+.23*di(2*p)+.14*di(3*p)+.11*di(4*p),x=ju(-f*(t?8:5))*(.93*di(p*h*(t?6:5))+.32*di(p*h*13)),g=(Aa()*.24+.14*di(p*17))*ju(-f*6),d=f<(t?.59:.38)?0:f-(t?.59:.38),b=.46*ju(-d*11)*di(d*2*o0*h*(t?9:7));r[u]=Math.tanh(l*(m+x+g+b))}o=c}return{out:s,hz:i}}var eh=class{constructor(){this.ctx=null,this.active=!1,this.pending=new Map}unlock(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;(!this.ctx||this.ctx.state==="closed")&&this._init(new t({latencyHint:"interactive"})),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{}}_init(t){this.ctx=t,this.pending.clear();let e=(f,p=0)=>{let m=t.createGain();return m.gain.value=p,m.connect(f),m},i=(f,p,m,x)=>{let g=t.createBiquadFilter();return g.type=p,g.frequency.value=m,g.Q.value=x,g.connect(f),g},s=(f,p)=>{let m=t.createBufferSource();return m.buffer=p,m.loop=!0,m.connect(f),m.start(),m},r=t.createDynamicsCompressor();r.threshold.value=-10,r.ratio.value=4,r.knee.value=4,r.attack.value=.003,r.release.value=.14,r.connect(t.destination);let o=this.out=e(r),a=i(o,"highpass",36,-2);this.engine=[],this.noise=cy(t,3.79);for(let f of[!1,!0]){let{out:p,hz:m}=hy(t,f),x=e(a),g=i(x,"peaking",f?310:525,1.15);g.gain.value=4.6;let d=i(g,"lowpass",630,-.4),b=s(d,p);this.engine.push({volume:x.gain,cutoff:d.frequency,speed:b.playbackRate,hz:m})}let c=t.createOscillator(),l=new Float32Array([0,.72,.16,.065,.09,.03,.08,.025,.02]);c.setPeriodicWave(t.createPeriodicWave(new Float32Array(l.length),l));let h=e(o);c.connect(h),c.start(),this.ev={level:h.gain,pitch:c.frequency};let u=(f,p,m,x)=>{let g=e(o),d=i(g,f,p,m),b=s(d,this.noise);return b.playbackRate.value=x,{level:g.gain,pitch:d.frequency,rate:b.playbackRate}};this.wind=u("lowpass",700,-1,1.03),this.road=u("bandpass",110,.91,.63),this.slide=u("bandpass",1150,11,.82),this.scrub=u("bandpass",780,42,.975),this.active=!1}_set(t,e,i=.045){this.pending.get(t)!==e&&(this.pending.set(t,e),t.setTargetAtTime(e,this.ctx.currentTime,i))}stop(){!this.ctx||!this.active||(this.active=!1,this._set(this.out.gain,0,.012))}update(t,e){if(!this.ctx)return;if(!e.sound||!t){this.stop();return}let i=e.style==="electric",s=e.style==="classic",r=Math.max(900,t.rpm||1450),o=Cr(r/13e3),a=ly(t.speed||0),c=Cr(a/24),l=Cr(t.gas||0),h=this.ctx.currentTime,u=di(h*11.2)+.53*di(h*29.3)+.21*di(h*71.8),f=1+u*(.0027+.015*(1-o)**3);for(let[m,x]of this.engine.entries()){let g=!i&&s===!!m;this._set(x.volume,g?(.058+.065*o+.069*l)*(s?1.12:1):0,.045),g&&(this._set(x.speed,r*f/((s?120:60)*x.hz),.026),this._set(x.cutoff,(355+o*1800+l*1050)*(s?.79:1),.053))}this._set(this.ev.level,i?Cr(a*.64)*(.026+.021*l+.018*c):0),i&&this._set(this.ev.pitch,(68+a*14.5)*f,.038),this._set(this.wind.level,.245*c**1.54),this._set(this.wind.pitch,490+1120*c),this._set(this.road.pitch,(t.grass?90:150)+c*150),this._set(this.road.level,Cr(a*.52)*(t.grass?.49:.11+.12*c),.038),this._set(this.road.rate,.48+.66*c);let p=Cr((t.slip||0)*1.14-.04)*Cr((a-1)*.33)*(t.grass?.27:1);this._set(this.slide.level,.52*p,.036),this._set(this.scrub.level,.54*p**1.7,.042),p>0&&(this._set(this.slide.pitch,1120+310*c+65*u,.028),this._set(this.scrub.pitch,720+230*c+45*di(h*25)+90*p,.02)),this.active||(this.active=!0,this._set(this.out.gain,.64,.034))}cue(t){if(!this.active||!this.ctx)return;let e=this.ctx,i=e.currentTime,s=(r,o,a,c=0,l=r)=>{let h=e.createOscillator(),u=e.createGain(),f=i+c;h.frequency.setValueAtTime(r,f),h.frequency.exponentialRampToValueAtTime(l,f+a),u.gain.setValueAtTime(0,f),u.gain.linearRampToValueAtTime(o,f+.007),r>400&&u.gain.linearRampToValueAtTime(o*.62,f+a*.37),u.gain.exponentialRampToValueAtTime(1e-4,f+a),h.connect(u),u.connect(this.out),h.start(f),h.stop(f+a+.008),h.onended=()=>{h.disconnect(),u.disconnect()}};if(t==="bump"){s(165,.26,.246,0,39),s(98,.085,.215,.071,42);let r=e.createBufferSource(),o=e.createGain(),a=e.createBiquadFilter();r.buffer=this.noise,a.type="lowpass",a.frequency.value=1850,a.frequency.exponentialRampToValueAtTime(200,i+.23),o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.43,i+.004),o.gain.exponentialRampToValueAtTime(1e-4,i+.32),r.connect(a),a.connect(o),o.connect(this.out),r.start(i),r.stop(i+.33),r.onended=()=>{r.disconnect(),a.disconnect(),o.disconnect()}}else t==="lap"?(s(660,.113,.17),s(990,.117,.32,.108)):t==="sector"&&s(880,.071,.119)}};var ie=n=>document.getElementById(n),fi=ie("app"),Dr=ie("cover"),oh=ie("header"),Js=ie("view"),ad=n=>JSON.parse(JSON.stringify(n)),Wi=n=>String(n).replace(/[&"<>']/g,t=>({"&":"&amp;",'"':"&quot;","'":"&#39;","<":"&lt;",">":"&gt;"})[t]),uy={atlas:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",sound:"M11 4 6 8H3v8h3l5 4z M15 8Q19 12 15 16M18 5Q25 12 18 19",mute:"M11 4 6 8H3v8h3l5 4z M16 9l6 6M22 9l-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",help:"M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.4 2.67Q12 12.5 12 14M12 17v.1",forward:"M3 12h17m-7-7 7 7-7 7",plus:"M12 4v16M4 12h16",close:"M5 5l14 14M19 5 5 19",flag:"M5 21V4q3-2 7 0t8 0v10q-4 2-8 0t-7 0",pen:"M4 16 17 3l4 4-13 13-5 1zM14 6l4 4",save:"M3 3h14l4 4v14H3zM7 3v6h9V3M7 20v-7h10v7",cube:"m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",undo:"M4 9h11a6 6 0 0 1 0 12h-3M10 3 4 9l6 6",redo:"M20 9H9a6 6 0 0 0 0 12h3M14 3l6 6-6 6",edit:"M4 3l16 10-8 1-4 7zM13 14l6 7",reset:"M3 10a9 9 0 1 1 2 8M3 4v6h6",pause:"M8 4v16M16 4v16",cam:"M2 6h5l2-3h6l2 3h5v14H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",route:"M5 21a2 2 0 1 1 0-4 2 2 0 1 1 0 4M7 19h10a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 1 1 0-7h10M19 7a2 2 0 1 1 0-4 2 2 0 1 1 0 4",wheel:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 11q10-5 20 0M3 13q7 0 7 8M21 13q-7 0-7 8M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0",settings:"M3 6h7m4 0h7M3 12h2m4 0h12M3 18h11m4 0h3M10 4v4h4V4zM5 10v4h4v-4zM14 16v4h4v-4z",drag:"M7 7l-5 5 5 5m10-10 5 5-5 5M2 12h20",tick:"M4 13l5 5L20 6",folder:"M2 5h7l2 2h11v13H2ZM2 10h20"},Jn=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${uy[n]}"/></svg>`,qt=(n,t,e="",i="")=>`<button data-a="${n}" class="${e}">${i?Jn(i):""}${t}</button>`,Ri=(n,t,e)=>`<button data-a="${n}" class="ic" title="${e}" aria-label="${e}">${Jn(t)}</button>`,je=(n,t,e)=>qt("toggle:"+n,t+"<i></i>","switch "+(e?"on":"")),Gi=(n,t=2)=>String(n).padStart(t,"0"),Ir=(n,t,e,i,s,r="",o=1)=>`<label class="range"><span>${t}<b id="v-${n}">${s} ${r}</b></span><input id="r-${n}" type="range" data-key="${n}" min="${e}" max="${i}" step="${o}" value="${s}" data-unit="${r}"></label>`,a0;function On(n){ie("notice").textContent=n,ie("notice").classList.add("shown"),clearTimeout(a0),a0=setTimeout(()=>ie("notice").classList.remove("shown"),2400)}var u0="apex.trackLab.v1",Da={};try{Da=JSON.parse(localStorage.getItem(u0))||{}}catch{}var Rt={style:"sport",color:"#e2e5e6",suit:"#192c48",helmet:"#f0f4f5",number:27,assist:!0,first:!0,guide:!0,turnCue:!0,sound:!0,low:ge,touchArrows:!1,limit:52,accel:100,braking:100,...Da.cfg};ge&&!Rt.touchEdition&&(Rt.low=!0,Rt.touchEdition=!0);Rt.daylightEdition||(Rt.style==="sport"&&Rt.color==="#ed3f20"&&Rt.suit==="#192c48"&&Rt.helmet==="#d9ff43"&&Rt.number===27&&(Rt.color="#e2e5e6",Rt.helmet="#f0f4f5"),Rt.daylightEdition=!0);var fe=[...Ui,...(Da.tracks||[]).filter(n=>!$i(n).error)],Ie=he(Da.pos||0,0,fe.length-1),ah=Da.records||{},tn=$i(fe[Ie]),Xt,jt="",an,ue,$e=-1,Ms,$s,Ra,Zn,fn=!1,Eo=0,An="",ld=null,Ai=0,dn=null,nh=0,Ca=0,d0="",f0=0,Ct=new th(Js,Rt),Ci=new eh;function Ss(){try{return localStorage.setItem(u0,JSON.stringify({cfg:Rt,pos:Ie,tracks:fe.slice(Ui.length),records:ah})),!0}catch{return On("未能保存到此浏览器，自建赛道可导出备份"),!1}}function cd(){return JSON.stringify([fe[Ie].nodes,tn.width,Rt.style,Rt.assist,Rt.limit,Rt.accel,Rt.braking])}var dy='<button class="brand" data-a="home" aria-label="试驾大厅"><svg viewBox="0 0 55 36"><path fill="#d9ff43" stroke="none" d="M0 34 23 2h12L12 34zm17 0L37 6l17 28H27l6-9h5l-2-4-9 13z"/></svg><b>APEX</b></button>';function p0(){oh.innerHTML=dy+`<nav>${[["home","试驾大厅"],["editor","赛道设计"],["garage","车辆与车手"]].map(([n,t])=>qt(n,t,n===jt?"active":"")).join("")}</nav><div class="icons">${Ri("sound",Rt.sound?"sound":"mute",Rt.sound?"静音":"开启声音")}${Ri("help","help","驾驶帮助与设置")}${ge?"":Ri("full","full","全屏")}</div>`}function fy(n){let t=n.points,e=1/0,i=1/0,s=-1/0,r=-1/0;for(let h of t)e=Math.min(e,h.x),i=Math.min(i,h.z),s=Math.max(s,h.x),r=Math.max(r,h.z);let o=Math.min(176/(s-e),91/(r-i)),a=h=>100+(h-(s+e)*.5)*o,c=h=>56+(h-(r+i)*.5)*o;return{path:"M"+t.filter((h,u)=>u%2===0).map(h=>a(h.x).toFixed(1)+" "+c(h.z).toFixed(1)).join("L")+"Z",mx:a,mz:c}}function m0(n,t=!1){let e=fy(n),i=n.points[0];t&&(Ra=e);let s=t?wi.map((r,o)=>`<path pathLength="3" d="${e.path}" stroke="${r}" stroke-width="4" stroke-dasharray="1 2" stroke-dashoffset="${-o}" stroke-linecap="butt"/>`).join(""):`<path d="${e.path}" stroke-width="4"/>`;return`<svg class="course" viewBox="0 0 200 112"><path opacity=".65" stroke="#0a101c" stroke-width="8" d="${e.path}"/>${s}<circle cx="${e.mx(i.x)}" cy="${e.mz(i.z)}" r="4.5" stroke="#0e1820" stroke-width="2" fill="${t?"white":"#d9ff43"}"/>${t?'<circle id="apex-mark" r="4.5" fill="#09141d" stroke="white" stroke-width="2.5"/><path id="cursor" d="M0 -12 L9 10 L0 6 L-9 10Z" fill="#d9ff43" stroke="#0d1822" stroke-width="2"/>':""}</svg>`}function id(n){return Ie=n,tn=$i(fe[n]),Ct.changeTrack(tn,fe[n].venue),Ss()}var ih,Co;function Ur(){ih&&(ih(),ih=Co=null,oh.inert=fi.inert=!1),Dr.hidden=!0,An="",Dr.innerHTML=""}function Ua(){Xi(),Ur(),an==null||an.destroy(),Ao=null,an=null,fn=!1,Ci.stop(),dn=null,ws.clear(),Xt=null}function Io(n){if(Ys=null,jt=n,document.body.dataset.screen=n,ge){let t=Uo();zr(),t!==Uo()&&Ct.resize()}p0(),Ct.dirty=!0,oh.hidden=["race","preview"].includes(jt),fi.innerHTML=""}function bs(){Ua(),Io("home"),Ct.changeTrack(tn,fe[Ie].venue),Ct.angle=.82,Ct.pitch=.18,Ct.dist=3.88;let n=fe[Ie],t=ah[cd()];fi.innerHTML=`<section class="intro">
 <div class="kicker"><em></em>自由练习 <span>/</span> FREE PRACTICE</div>
 <h1 class="${n.name.length>6?"long":""}">${Wi(n.name)}</h1>
 <div class="stat"><span>全长 <b>${Math.round(tn.length)} m</b></span><span>路宽 <b>${tn.width} m</b></span><span>${n.venue==="park"?"公园场地":"赛车场地"}</span></div>
 <div class="assist">${qt("toggle:assist",Rt.assist?"新手辅助 · 开":"自主驾驶","pill "+(Rt.assist?"yes":""),"wheel")}${qt("toggle:first",Rt.first?"第一人称":"第三人称","pill","cam")}</div>
 ${qt("race","开始试驾"+Jn("forward"),"primary go")}
 <div class="sub">${t?"本机最佳　"+Yi(t):ge?Rt.touchArrows?"按住油门即可起步，左手按键转向":"按住油门即可起步，滑动方向盘转向":Rt.assist?"按住 W 前进，系统辅助转向和减速":"W 加速　S 刹车　A / D 转向"}</div>
 </section>
 <div class="bycar">${qt("garage","<b>№ "+Gi(Rt.number)+"</b>　"+Fo[Rt.style].name+"　"+Rt.limit+" km/h　"+Jn("settings"),"carlabel")}</div>
 <section class="shelf"><div class="tracktitle"><b>选择赛道</b><small>${Gi(Ie+1)} / ${Gi(fe.length)}</small><div class="grow"></div>${qt("atlas","赛道地图","textbtn map-link","atlas")}${qt("preview","俯瞰赛道","textbtn","cube")}${qt("editor","编辑当前赛道","textbtn","pen")}</div>
 <div id="choices">${fe.map((s,r)=>{let o=r===Ie?tn:$i(s);return qt("pick:"+r,m0(o)+"<span><strong>"+Wi(s.name)+"</strong><small>"+Math.round(o.length)+(ge?" m / ":" m　/　")+(r>=Ui.length?"自建":["入门","高速","进阶","挑战"][r])+"</small></span>"+(r===Ie?Jn("tick"):""),"choice "+(r===Ie?"selected":""))}).join("")}${qt("drawnew","手绘新赛道","new","plus")}</div></section>`;let e=ie("choices");e.scrollLeft=f0;let i=e.children[Ie];(i.offsetLeft+i.offsetWidth>e.scrollLeft+e.clientWidth||i.offsetLeft<e.scrollLeft)&&(e.scrollLeft=Math.max(0,i.offsetLeft-e.clientWidth*.35)),e.onwheel=s=>{e.scrollLeft+=s.deltaY}}function ys(){jt!=="garage"&&(Ua(),Io("garage"),Ct.changeTrack(tn,fe[Ie].venue),Ct.angle=.955,Ct.pitch=.185,Ct.dist=3.47,Ct.detail="",Ai=0);let n=["#e2e5e6","#ed3f20","#ffb818","#d9ff43","#12cda1","#1473ef","#964dd8","#ee3975","#f0f4f5","#192c48","#191a1d"],t=(e,i)=>`<div class="field"><label>${i}</label><div class="colors">${n.map(s=>qt("paint:"+e+":"+s,'<i style="background:'+s+'" title="'+s+'"></i>',"swatch "+(s===Rt[e]?"active":""))).join("")}<input title="自选颜色" type="color" data-paint="${e}" value="${Rt[e]}"></div></div>`;fi.innerHTML=`<section class="panel garage"><div class="kicker"><em></em> GARAGE　/　Nº ${Gi(Rt.number)}</div><h2>车辆与车手</h2>
 <div class="segments">${["车型与涂装","动力调校","车手装备"].map((e,i)=>qt("tab:"+i,e,i===Ai?"active":"")).join("")}</div>
 <div class="form">${Ai===0?Object.entries(Fo).map(([e,i],s)=>qt("car:"+e,"<span><strong>"+i.name+"</strong><small>"+["高转速，过弯抓地力强","动力平缓，适合初次练习","低速响应快，电机驱动"][s]+"</small></span>"+Jn("tick"),"model "+(Rt.style===e?"active":""))).join("")+t("color","车身主色"):Ai===1?Ir("limit","限速",25,90,Rt.limit,"km/h")+Ir("accel","加速力度",65,130,Rt.accel,"%")+Ir("braking","制动力度",75,130,Rt.braking,"%")+je("assist","新手辅助转向与减速",Rt.assist)+je("guide","赛道行车引导线",Rt.guide)+qt("defaults","恢复默认调校","textbtn","reset"):`<label class="block">车号　01 — 99<input id="number" type="number" min="1" max="99" value="${Rt.number}"></label>`+t("suit","赛车服")+t("helmet","头盔")}</div>
 <div class="actions">${qt("home","返回大厅","secondary")}${qt("race","开始试驾","primary","flag")}</div></section>
 <div class="orbitnote">${ge?"":Jn("drag")+" 拖动旋转　滚轮缩放　"}${Ai===2?qt("detail",Ct.detail==="glove"?"返回车手":"手套特写","textbtn","cam"):""}${qt("reframe","复位视角","textbtn","reset")}</div>`,Ct.dirty=!0}var Ao=null,Ys=null;function Ia(n){let{name:t,nodes:e,width:i,venue:s}=n;return{name:t,width:i,venue:s,nodes:e.map(({x:r,z:o})=>({x:r,z:o}))}}function l0(){return JSON.stringify(Ia(ue))!==JSON.stringify(Ia(fe[Ie]))}function sh(n="edit"){if(n==="back"&&Ao){Io("editor"),fi.replaceChildren(Ao),Ao=null,Zs();return}n!=="back"&&(Ua(),ue=ad(fe[Ie]),$e=Ie>=Ui.length?Ie:-1,n==="new"&&(ue.name="自建赛道 "+Gi(fe.length-Ui.length+1),$e=-1),ue.origin=$e,$s=null,Zn={meters:240,x:0,z:0}),Io("editor"),fi.innerHTML=`<section class="workbench">
 <div class="workleft"><div class="tools">${qt("points","控制点","tool","edit")}${qt("draw","自由手绘","tool","pen")}<div class="divider"></div>${Ri("undo","undo","撤销 Ctrl+Z")}${Ri("redo","redo","重做 Ctrl+Y")}${qt("reverse","反向","tool rev","reset")}<div class="grow"></div><button data-a="atlas" class="tool map-link" aria-label="赛道地图" title="赛道地图 V">${Jn("atlas")}<span>赛道地图</span></button>${qt("preview","3D 预览","secondary","cube")}</div>
 <div class="board"><canvas id="grid"></canvas></div><div class="guide" id="edhint"></div></div>
 <aside class="designer"><div class="form">
 <div class="kicker"><em></em> TRACK STUDIO</div><h2>赛道设计</h2>
 <label class="block">载入方案<select id="template"><option value="">选择预设或已保存的赛道</option>${fe.map((t,e)=>`<option value="${e}">${e>=Ui.length?"自建 · ":""}${Wi(t.name)}</option>`).join("")}</select></label>
 <label class="block">赛道名称<input id="trackname" maxlength="16" value="${Wi(ue.name)}"></label>
 <div id="metres"></div>
 ${Ir("width","路面宽度",5,12,ue.width,"m",.5)}
 <div class="field"><label>场地风格</label><div class="segments">${qt("venue:park","公园绿地")}${qt("venue:arena","专业赛场")}</div></div>
 <details id="backdrop" ${$s?"open":""}><summary>按场地平面图描摹</summary><p class="hint">载入底图，用「测距」点选两处已知位置，输入实际距离校准。保存时仅保留路线。</p>
 <div class="actions">${qt("floor","载入底图","secondary","plus")}${qt("removefloor","移除","textbtn")}</div>
 <div id="under" ${$s?"":"hidden"}>${Ir("meters","图片宽度",15,520,Zn.meters,"m",.1)+Ir("x","左右偏移",-130,130,Zn.x,"m",.1)+Ir("z","上下偏移",-90,90,Zn.z,"m",.1)}</div></details>
 <div class="actions files">${qt("import","导入赛道","textbtn","folder")}${qt("export","导出赛道","textbtn","save")}${qt("delete","删除","textbtn danger")}</div>
 </div>
 <div id="savebox"><div id="verdict" role="status"></div><div class="actions">${qt("save","保存赛道","secondary","save")}${qt("saveRace","保存并试驾","primary","flag")}</div></div>
 </aside></section>`,an=Sd(ie("grid"),ue,(t,e)=>{ue=t,Zs()},t=>{Object.assign(Zn,t);for(let[e,i]of Object.entries(t))ie("r-"+e).value=i,ie("v-"+e).textContent=i+" m";Pa()}),n==="new"&&an.setMode("draw"),$s&&Pa(),Zs()}function Pa(){an.setOverlay($s,Zn.meters,Zn.x,Zn.z),ie("under").hidden=!$s}var _s=n=>document.querySelector('[data-a="'+n+'"]');function Zs(){if(!an)return;$e=ue.origin??-1;let n=an.getState(),t=n.mode==="draw";_s("draw").classList.toggle("active",t),_s("points").classList.toggle("active",!t),_s("undo").disabled=!n.canUndo,_s("redo").disabled=!n.canRedo,ie("edhint").textContent=ge?t?"用一根手指画一圈，松开自动闭合。双指缩放。":"拖点改线 · 双击设起点 · 长按松手删点 · 双指缩放":t?"按住左键沿赛道中心画一圈，松开自动闭合。新路线将替换画布上的路线，可撤销。":"拖动改线 · 点击路面加点 · 右键删点 · 双击控制点设起点 · Shift 吸附 5 m 网格",Ms=$i(ue),ie("metres").innerHTML=`<span>全长 <b>${Math.round(Ms.length)} m</b></span><span>控制点 <b>${ue.nodes.length}</b></span>`,ie("trackname").value=ue.name,ie("r-width").value=ue.width,ie("v-width").textContent=ue.width+" m";for(let e of["park","arena"])_s("venue:"+e).classList.toggle("active",ue.venue===e);ie("verdict").classList.toggle("bad",!!Ms.error),ie("verdict").textContent=Ms.error||"路线可用 · 护栏、路肩与场边设施随路线重排",_s("delete").hidden=$e<0;for(let e of["save","preview","saveRace","export","atlas"])_s(e).disabled=!!Ms.error}function La(n){ue=ad(n),ue.origin=$e,an.setData(ue),Zs()}function g0(n,t=null){if(Ms.error)return On(Ms.error);ue.name=ue.name.trim()||"我的赛道",($e<0||fe[$e].name!==ue.name)&&(fe.some(s=>s.name===ue.name)&&(ue.name=ue.name.slice(0,11)+" · "+Gi(fe.length+1)),$e=fe.length);let e=fe[$e],i=Ie;if(fe[$e]=Ia(ue),!id($e)){if(e?fe[$e]=e:fe.pop(),$e=ue.origin??-1,Ie=i,tn=$i(fe[Ie]),Zs(),On("未能写入本机，请先导出赛道文件"),n){let s=Ia(ue);fe.push(s),Ie=fe.length-1,tn=$i(s),Po(t),On("仅本次试驾有效，请导出赛道文件备份")}return}n?Po(t):(bs(),On("已保存并选中「"+ue.name+"」"))}function py(){let n=new Blob([JSON.stringify({format:"apex-track-v1",...Ia(ue)},null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=ue.name.replace(/[<>:"\\|?*/]/g,"")+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1500)}function my(n){let t=document.createElement("input");t.type="file",t.accept=n?"image/png,image/jpeg,image/webp":".json",t.onchange=async()=>{let e=t.files[0];if(!(!e||!an))try{if(n){let o=new Image,a=URL.createObjectURL(e);try{o.src=a,await o.decode()}finally{URL.revokeObjectURL(a)}$s=o,Zn.meters=Math.round(he(170*o.width/o.height,15,250)),Zn.x=Zn.z=0;for(let[c,l]of Object.entries(Zn))ie("r-"+c).value=l,ie("v-"+c).textContent=l+" m";Pa();return}if(e.size>5e5)throw Error();let i=JSON.parse(await e.text());if(!Array.isArray(i.nodes)||i.nodes.length>128||!Number.isFinite(i.width)||i.width<5||i.width>12)throw Error();let s={name:String(i.name||"导入赛道").slice(0,16),width:i.width,venue:i.venue==="arena"?"arena":"park",nodes:i.nodes.map(o=>({x:o.x,z:o.z}))},r=$i(s);if(r.error)return On(r.error);$e=-1,La(s)}catch{On(n?"请选择有效的 PNG、JPEG 或 WebP 平面图":"无法读取，请选择导出的赛道 JSON 文件")}},t.click()}function x0(){Ct.overAngle=0,Ct.overPitch=1.17,Ct.zoom=1,Ct.overTarget=Ct.middle.clone(),Ct.dirty=!0}function gy(){ld=jt;let n=jt==="editor",t=n?Ms:tn;if(t.error)return On(t.error);Ct.changeTrack(t,n?ue.venue:fe[Ie].venue),x0(),n?(Ao=fi.firstElementChild,Ao.remove()):Ua(),Io("preview"),fi.innerHTML=`<div class="previewbar"><strong>${Wi(n?ue.name:fe[Ie].name)}　·　${Math.round(t.length)} m</strong>${qt("atlas","赛道地图","secondary map-link","atlas")}${qt("toggle:guide",Rt.guide?"隐藏路线":"显示路线","secondary","route")}${qt("pins","隐藏弯号","secondary")}${Ri("center","reset","恢复全景")}${qt("back","返回"+(n?"设计":"大厅"),"primary")}</div><div id="pins"></div><div class="orbitnote">${Jn("drag")} 拖动旋转　右键平移　滚轮缩放　点击弯号选段练习</div>`,Ys=t0(t,ie("pins"),Ct)}function v0(){jt==="preview"&&ld==="editor"?sh("back"):bs()}function Nr(n,t){An=n,Dr.hidden=!1,Dr.innerHTML=`<section class="dialog">${t}</section>`}function _0(){if(ge)return Nr("help",`<div class="row"><h2>触屏驾驶</h2>${Ri("close","close","关闭")}</div>
   ${vd(Rt)}
   ${je("touchArrows","使用左右按键转向",Rt.touchArrows)}
   ${je("turnCue","小地图弯道提示",Rt.turnCue)}
   ${je("low","流畅模式",Rt.low)}
   ${je("sound","发动机与环境声",Rt.sound)}
   ${location.protocol==="https:"?qt("share","复制游戏链接","rowbtn share-action","forward"):""}
   ${qt("close","知道了","primary wide")}`);Nr("help",`<div class="row"><h2>驾驶与设置</h2>${Ri("close","close","关闭")}</div>
 <p>开启新手辅助后，按住油门即可沿线练习。手动转向会接管方向。关闭辅助后请自己控制方向和弯前制动。</p>
 <div class="keys"><div><b>加速</b><kbd>W / ↑</kbd></div><div><b>刹车 · 停稳后长按倒车</b><kbd>S / ↓</kbd></div>
 <div><b>左右转向</b><kbd>A D / ← →</kbd></div><div><b>切换视角</b><kbd>C</kbd></div><div><b>整圈复位</b><kbd>R</kbd></div><div><b>暂停 / 继续</b><kbd>Esc / P</kbd></div>
 <div><b>切换引导线</b><kbd>G</kbd></div><div><b>全屏</b><kbd>F</kbd></div><div><b>赛道地图</b><kbd>V</kbd></div><div><b>单弯重练</b><kbd>R</kbd></div></div>
 <p>标准手柄可用左摇杆转向、RT 给油、LT 刹车、Y 切换视角、X 复位、菜单键暂停。每次复位会取消当圈成绩。</p>
 ${je("turnCue","小地图弯道提示",Rt.turnCue)}${je("low","低画质模式",Rt.low)}${je("sound","发动机与环境声",Rt.sound)}
 <p>此处使用示例车辆动力与平面赛道。手绘设计范围为 250 × 170 米，场地尺寸与实际驾驶感受需另行校准。</p>
 ${qt("close","知道了","primary wide")}</section>`)}var lh=new Set,ch=new Map,Pr=ge?_d(()=>jt==="race"&&!!Xt&&!fn&&!Xt.finished&&!An,Ks):null,ed=[],y0=!1;function Xi(){lh.clear(),ch.clear(),Pr==null||Pr.clear()}function sd(n=0){let t=jt==="editor"||jt==="preview"&&ld==="editor",e=t?Ms:tn;if(e.error)return On(e.error);let i=fn,s=jt==="race",r=s?i?"返回暂停":Xt.finished?"返回结果":"继续驾驶":jt==="editor"?"返回设计":jt==="preview"?"返回俯瞰":"返回大厅";s&&(fn=!0,Ci.stop(),Xi()),dn=null,An="atlas",Dr.hidden=!1,oh.inert=fi.inert=!0,Co=()=>{Ur(),s&&(i?Fr():hh())},ih=r0(Dr,{track:e,turnId:n,name:t?ue.name.trim()||"我的赛道":fe[Ie].name,run:s?Xt:null,planned:t,back:r,exit:Co,practice(o){var a;Ur(),t?(jt==="preview"&&sh("back"),g0(!0,o)):((a=Xt==null?void 0:Xt.drill)==null?void 0:a.turn.id)===o.turn.id?hd():Po(o)}})}function hd(){Xt!=null&&Xt.drill&&Po({...Xt.drill,attempt:Xt.drill.attempt+1})}function ud(){Xt!=null&&Xt.started&&(Xt.drill?hd():Xt.respawn())}function Po(n=null,t=null){let e=n&&Xt?Xt.drill?Xt.original:Xt:null;Ua(),Ct.changeTrack(tn,fe[Ie].venue),Io("race"),Eo=ah[cd()]||0,nh=0,Ca=0,n&&(n.turn=Mr(tn).turns[n.turn.id-1]),Xt=t||new Ha(tn,Rt,xy,n),Xt.original=e;let i=n?"重练":"复位",s=n?n.turn.label+" "+gs(n.turn)+"　/　"+Math.round(n.length)+" m 单弯练习":Wi(fe[Ie].name);fi.innerHTML=`<div class="hud${n?" drilling":""}">
 <div class="timing glass"><div class="row"><b id="lap">LAP 01</b><span id="sector">S1 / 3</span></div>
 <div id="chrono">0:00.000</div><div id="progress"><i></i></div>
 <div class="row"><span>${n?"本组最佳":"最佳"} <b id="best">—</b></span><span>${n?"剩余":"上圈"} <b id="last">—</b></span></div></div>
 <button class="radar" data-a="atlas" title="赛道地图" aria-label="查看赛道地图">
   ${m0(tn,!0)}<span class="range-read"><b id="distance"></b>${ge?"":"<kbd>V</kbd>"}</span>
   <span id="turn-cue" hidden><b></b><strong></strong><span></span></span>
 </button>
 <div class="hctrl">${Ri("toggle:first","cam",ge?"切换视角":"切换视角 C")}${Ri("pause","pause",ge?"暂停":"暂停 P")}</div>
 ${ge?`<div class="drive-tools">${gd()}<button data-a="recover" id="recover" aria-label="${i}" title="${i}">${Jn("reset")}<span>${i}</span></button></div>`:""}
 <div class="messages"><div id="news" hidden></div><div id="caution" hidden></div></div>
 <div class="tele glass"><div><span>油门</span><u><i id="gas"></i></u><b id="gval"></b></div>
 <div><span>制动</span><u><i id="brake"></i></u><b id="bval"></b></div><div><span>转向</span><u class="axis"><i id="turn"></i></u><b id="tval"></b></div>
 <div id="wheels"><i></i><i></i><i></i><i></i></div>
 <div class="gforce"><span id="load"></span><span id="aided"></span></div></div>
 <div class="speed glass"><div id="revs"><i></i></div><div class="speedread"><b id="km">0</b><div><strong>KM/H</strong><span><em id="rpm">0</em> RPM</span></div></div></div>
 <div class="ignite" id="ignite">${ge?xd(s,Rt):`<small>${s}　/　${Rt.assist?"新手辅助":"自主驾驶"}　/　${Rt.limit} km/h</small>
 <b>${Jn("flag")} 按住 W 或 ↑ 起步</b><span> A / D 转向　 S 刹车　 C 视角　 R ${i}　 V 地图　 P 暂停 </span>
 <p>${n?"从静止起步，驶过终点自动停表。单弯练习不计圈速。":Rt.assist?"辅助已开启，按住油门即可沿线练习":"自主驾驶，弯前请主动减速"}</p>`}</div>
 <div class="result" hidden></div>
 ${ge?md():'<div class="touch"><div><button data-keybtn="KeyA">◀</button><button data-keybtn="KeyD">▶</button></div><div><button data-keybtn="KeyS">刹车</button><button data-keybtn="KeyW">油门</button></div></div>'}</div>`,ge&&(zr(),document.body.toggleAttribute("data-buttons",Rt.touchArrows),ie("recover").disabled=!Xt.started),t&&Lr("已返回原圈 · 继续驾驶",1.5),Ct.show(jt,Xt,0),dd(),rh=performance.now()}function xy(n,t,e,i){if(n==="finish"){let s=Xt.drill;Ci.stop(),Rt.sound&&Ci.cue("sector"),!t&&(!s.best||e<s.best)&&(s.best=e);let r=fi.querySelector(".result");r.innerHTML=`<div class="kicker"><em></em>${s.turn.label}　${gs(s.turn)}　/　第 ${s.attempt} 次练习</div>
      <strong>${Yi(e)}</strong>
      <p>${t?"碰到护栏 "+t+" 次，本次不计最佳":"通过路段 "+Math.round(s.length)+" m　·　未碰护栏"}${s.best?"　/　本组最佳 "+Yi(s.best):""}</p>
      <div class="actions">${qt("repeat",ge?"再练一次":"再练一次　R","primary","reset")}${qt("atlas",ge?"换个弯":"换个弯　V","secondary","atlas")}</div>
      <div class="actions">${Xt.original?qt("returnLap","继续原圈","textbtn","forward"):qt("restart","从起点跑整圈","textbtn","flag")}${qt("home","返回大厅","textbtn")}</div>`,r.hidden=!1,r.parentElement.classList.add("show-result"),Xi();return}if(Rt.sound&&Ci.cue(n),n==="reset"&&(Ct.chase=null,Lr("已复位 · 当圈不计成绩")),n==="bump"&&Lr(ge?Xt.drill?"碰到护栏 · 点重练可再试":"碰到护栏 · 点复位可回正":Xt.drill?"碰到护栏 · 按 R 可重练":"碰到护栏 · 按 R 可回正"),n==="sector"&&Lr("S"+t+"　"+e.toFixed(3)+" s"),n==="lap"){let s=!i&&(!Eo||e<Eo);s&&(ah[cd()]=Eo=e,Ss()),Lr("第 "+t+" 圈　"+Yi(e)+(i?"　复位圈":s?"　本机最佳":""),3.2)}}function Lr(n,t=2.1){d0=n,Ca=t}function un(n,t){let e=ie(n);e.textContent!==t&&(e.textContent=t)}function dd(){let n=Xt,t=Math.round(Math.abs(n.speed*3.6));ie("ignite").hidden=n.started,ge&&ie("recover").disabled&&n.started&&(ie("recover").disabled=!1),un("km",(n.speed<-.05?"R ":"")+t);let e=n.drill;e?(un("lap",e.turn.label+" 单弯练习"),un("sector","第 "+e.attempt+" 次"),un("best",e.best?Yi(e.best):"—"),un("last",Math.max(0,Math.ceil(e.length-n.progress))+" m"),ie("progress").firstChild.style.width=he(n.progress/e.length*100,0,100)+"%"):(un("lap","LAP "+Gi(n.lap)),un("sector","S"+n.gate+" / 3"),un("best",Eo?Yi(Eo):"—"),un("last",n.last?n.laps[n.laps.length-1].valid?Yi(n.last):"无效":"—"),ie("progress").firstChild.style.width=he(n.progress/tn.length*100,0,100)+"%"),un("chrono",Yi(n.seconds)),un("rpm",Math.round(n.rpm/10)*10+""),ie("cursor").setAttribute("transform","translate("+Ra.mx(n.x)+" "+Ra.mz(n.z)+") rotate("+n.yaw*180/Math.PI+")"),un("distance",Math.round(n.s)+" / "+Math.round(tn.length)+" m");let i=ie("turn-cue"),s=e?{turn:e.turn,distance:e.approach-n.progress}:zc(Mr(tn),n.s);i.hidden=!Rt.turnCue||!s||n.wrong||n.speed<-.1||n.finished;let r=ie("apex-mark");if(r.style.display=i.hidden||s.distance<0?"none":"",!i.hidden){let{turn:a,distance:c}=s,l=c<0,h=l?"出弯":gs(a);(i.children[0].textContent!==a.label||i.children[1].textContent!==h)&&(i.children[0].textContent=a.label,i.children[1].textContent=h,i.dataset.side=l?"exit":a.direction,r.setAttribute("cx",Ra.mx(a.x)),r.setAttribute("cy",Ra.mz(a.z)));let u=Math.max(0,Math.ceil(l?e.length-n.progress:c))+" m";i.children[2].textContent!==u&&(i.children[2].textContent=u)}ie("revs").firstChild.style.width=he(n.rpm/132,0,100)+"%";for(let[a,c,l]of[["gas","gval",n.gas],["brake","bval",n.brake],["turn","tval",n.steer]]){let h=Math.round(Math.abs(l)*100)+"%";un(c,h),ie(a).style[a==="turn"?"left":"width"]=a==="turn"?50+l*47+"%":h}un("load","横向 "+(Math.abs(n.lat)/9.81).toFixed(2)+" G"),un("aided",Rt.assist?"新手辅助":"自主驾驶"),ie("wheels").className=n.slip>.56?"red":n.slip>.24||n.brake>.6?"amber":"",ie("news").hidden=Ca<=0,Ca>0&&un("news",d0);let o=n.wrong?ge?e?"逆行 · 点重练":"逆行 · 点复位":e?"逆行 · 按 R 重练":"逆行 · 按 R 回正":n.slip>.63?"轮胎滑移":n.grass?"驶出路面":n.assistBrake?"辅助减速":"";ie("caution").hidden=!o,o&&un("caution",o)}function Fr(){if(jt==="race"){if(fn=!0,Ci.stop(),Xi(),ge){let n=Xt.drill?Xt.drill.turn.label+" 单弯练习":"LAP "+Gi(Xt.lap);Nr("pause",`<div class="phone-pause">
       <div class="pause-col"><div class="kicker"><em></em>已暂停　/　${n}</div>
       <h2>${Wi(fe[Ie].name)}</h2>
       ${qt("resume",Xt.finished?"查看练习结果":"继续驾驶","primary wide")}
       ${qt("atlas","赛道地图","rowbtn","atlas")}
       ${Xt.drill?qt("repeat","重练 "+Xt.drill.turn.label,"rowbtn","reset"):""}
       ${Xt.original?qt("returnLap","回到原圈","rowbtn","forward"):""}
       ${qt("restart","回到发车格","rowbtn","flag")}
       ${qt("home","返回试驾大厅","rowbtn","route")}</div>
       <div class="pause-col">${je("first","第一人称视角",Rt.first)}
       ${je("touchArrows","使用左右按键转向",Rt.touchArrows)}
       ${je("guide","行车引导线",Rt.guide)}
       ${je("turnCue","弯道提示",Rt.turnCue)}
       ${je("low","流畅模式",Rt.low)}
       ${je("sound","声音",Rt.sound)}
       </div></div>`);return}Nr("pause",`<div class="kicker"><em></em>${Wi(fe[Ie].name)}　/　${Xt.drill?Xt.drill.turn.label+" 单弯练习":"LAP "+Gi(Xt.lap)}</div>
 <h1>已暂停</h1><p>№ ${Gi(Rt.number)}　${Fo[Rt.style].name}　·　${Rt.limit} km/h</p>
 ${qt("resume",(Xt.finished?"查看练习结果":"继续驾驶")+Jn("forward"),"primary wide")}
 ${qt("atlas","赛道地图　V","rowbtn","atlas")}
 ${Xt.drill?qt("repeat","重练 "+Xt.drill.turn.label+"　R","rowbtn","reset"):""}${Xt.original?qt("returnLap","回到原圈","rowbtn","forward"):""}
 ${qt("restart","回到发车格","rowbtn","flag")}${qt("home","返回试驾大厅","rowbtn","route")}
 ${je("first","第一人称视角",Rt.first)}${je("guide","赛道行车引导线",Rt.guide)}${je("turnCue","小地图弯道提示",Rt.turnCue)}${je("sound","发动机与环境声",Rt.sound)}
 <p>${y0?"手柄已连接　/　RT 油门　LT 刹车　Y 视角":"W 前进　A / D 转向　S 刹车　C 视角　R "+(Xt.drill?"重练":"复位")}</p>`)}}function hh(){Ur(),fn=!1,Xi(),Ct.dirty=!0,Ct.show("race",Xt,0),dd(),rh=performance.now()}function Ro(n){if(Rt[n]=!Rt[n],Ss(),n==="sound"&&!Rt.sound&&Ci.stop(),n==="low"&&Ct.resize(),ge&&n==="touchArrows"&&(Xi(),document.body.toggleAttribute("data-buttons",Rt.touchArrows),ie("ignite")&&(ie("ignite").querySelector("span").textContent=(Rt.touchArrows?"左手按键转向":"左手滑动方向盘")+"　·　松手回正"),jt==="home"&&(fi.querySelector(".sub").textContent=Rt.touchArrows?"按住油门即可起步，左手按键转向":"按住油门即可起步，滑动方向盘转向")),An==="help"){_0();return}if(jt==="race"){fn?Fr():Xt.finished?Ct.dirty=!0:n==="first"?(Ct.chase=null,Lr(Rt.first?"第一人称":"第三人称",1)):n==="guide"&&Lr(Rt.guide?"行车引导线已开":"行车引导线已关",1);return}if(n==="sound"){p0();return}if(jt==="preview"){Ct.dirty=!0,_s("toggle:guide").innerHTML=Jn("route")+(Rt.guide?"隐藏路线":"显示路线");return}jt==="home"&&bs(),jt==="garage"&&ys()}function rd(){var t,e;let n=document.fullscreenElement?document.exitFullscreen():(e=(t=document.documentElement).requestFullscreen)==null?void 0:e.call(t);n==null||n.catch(()=>On("可按 F11 切换全屏"))}function nd(n=!1){Ct.detail=Ai===2?n?"glove":"suit":"",Ct.angle=n?1.97:Ai===2?.95:.955,Ct.pitch=n?.78:Ai===2?.107:.185,Ct.dist=n?.66:Ai===2?1.78:3.47,Ct.dirty=!0}async function vy(){let n=location.origin+location.pathname;try{await navigator.clipboard.writeText(n),On("已复制游戏链接，可粘贴到聊天中")}catch{Nr("link",`<div class="row"><h2>分享游戏</h2>${Ri("close","close","关闭")}</div><p>长按下方链接复制，或在微信右上角菜单里转发给朋友。</p><input class="copy-game" readonly value="${Wi(n)}">${qt("help","返回","primary wide")}`),Dr.querySelector(".copy-game").select()}}function M0(n){let[t,e,i]=n.split(":");switch(t){case"share":vy();break;case"recover":fn||(Xi(),ud());break;case"flip":Xi(),pd(),zr(),Ct.resize(),Ct.show(jt,Xt,0);break;case"home":if(jt==="editor"&&l0())return Nr("leave",`<h2>离开设计？</h2><p>未保存的改动将丢失。可以先保存赛道，或继续编辑。</p><div class="actions">${qt("close","继续编辑","secondary")}${qt("discard","放弃改动","secondary")}${qt("save","保存","primary")}</div>`);bs();break;case"discard":bs();break;case"pick":f0=ie("choices").scrollLeft,id(Number(e)),bs();break;case"editor":jt!=="editor"&&sh();break;case"drawnew":sh("new");break;case"garage":if(jt==="editor"&&l0()){On("请先保存赛道，或返回试驾大厅放弃改动");break}ys();break;case"center":x0();break;case"pins":ie("pins").hidden=!ie("pins").hidden,_s("pins").textContent=ie("pins").hidden?"显示弯号":"隐藏弯号",Ys==null||Ys();break;case"pin":sd(Number(e));break;case"atlas":sd();break;case"repeat":hd();break;case"returnLap":Xt!=null&&Xt.original&&Po(null,Xt.original);break;case"race":case"restart":Po();break;case"help":_0();break;case"close":Ur();break;case"toggle":Ro(e),Ks();break;case"sound":Ro("sound"),Ks();break;case"full":rd();break;case"tab":Ai=Number(e),(Ai===2||Ct.detail)&&nd(),ys();break;case"detail":nd(Ct.detail!=="glove"),ys();break;case"reframe":nd(Ct.detail==="glove");break;case"car":Rt.style=e,Ct.changeCar(),Ss(),ys();break;case"paint":Rt[e]=i,e==="color"?Ct.changeCar():Ct.kart.recolor(e,i),Ss(),ys();break;case"defaults":Object.assign(Rt,{limit:52,accel:100,braking:100,assist:!0,guide:!0}),Ss(),ys();break;case"reverse":La({...ue,nodes:[ue.nodes[0],...ue.nodes.slice(1).reverse()]});break;case"points":case"draw":an.setMode(t==="draw"?"draw":"edit"),Zs();break;case"undo":case"redo":an[t](),Zs();break;case"venue":La({...ue,venue:e});break;case"floor":case"import":my(t==="floor");break;case"removefloor":$s=null,Pa();break;case"export":py();break;case"save":case"saveRace":Ur(),g0(t==="saveRace");break;case"delete":$e>=Ui.length&&Nr("delete",`<h2>删除自建赛道？</h2><p>会从本机移除「${Wi(fe[$e].name)}」，已导出的文件仍可导入。</p><div class="actions">${qt("close","取消","secondary")}${qt("confirmDelete","确认删除","primary")}</div>`);break;case"confirmDelete":$e>=Ui.length&&(fe.splice($e,1),id(0),bs());break;case"preview":gy();break;case"back":v0();break;case"pause":Fr();break;case"resume":hh();break}}function Ks(){Rt.sound&&Ci.unlock()}document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(Ks(),t.blur(),M0(t.dataset.a))});document.addEventListener("input",n=>{let t=n.target,e=t.dataset.key;if(e){let i=Number(t.value);ie("v-"+e).textContent=i+" "+t.dataset.unit,e==="width"?La({...ue,width:i}):["meters","x","z"].includes(e)?(Zn[e]=i,Pa()):(Rt[e]=i,Ss())}t.id==="trackname"&&(ue.name=t.value)});document.addEventListener("change",n=>{let t=n.target;if(t.dataset.paint&&(Rt[t.dataset.paint]=t.value,Ss(),t.dataset.paint==="color"?Ct.changeCar():Ct.kart.recolor(t.dataset.paint,t.value),ys()),t.id==="number"&&(Rt.number=he(Math.round(Number(t.value))||1,1,99),Ss(),Ct.changeCar(),ys()),t.id==="template"&&t.value!==""){let e=Number(t.value);$e=e>=Ui.length?e:-1,La(fe[e]),t.value=""}t.id==="trackname"&&(an==null||an.setData(ad(ue)),Zs())});function _y(n){let t=n.code;if(!(n.target.matches("input,select,textarea")||n.defaultPrevented)){if(n.repeat||Ks(),!n.repeat&&t==="KeyV"&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&["race","editor","preview","home"].includes(jt)&&(!An||["pause","atlas"].includes(An))){n.preventDefault(),An==="atlas"?Co():sd();return}if(An==="atlas"){t==="KeyF"&&!n.repeat&&rd(),t==="Escape"&&!n.repeat&&Co();return}if(t==="Escape"&&!n.repeat){if(An&&An!=="pause"){Ur();return}if(jt==="preview"){v0();return}if(jt==="garage"){bs();return}if(jt==="editor"){M0("home");return}}if(!(An&&An!=="pause")){if(!n.repeat&&t==="KeyF"&&rd(),jt==="editor"&&an&&(n.ctrlKey||n.metaKey)&&["KeyZ","KeyY"].includes(t)){n.preventDefault(),an[t==="KeyZ"&&!n.shiftKey?"undo":"redo"]();return}if(!n.repeat&&t==="KeyM"&&(Ro("sound"),Ks()),jt==="race"){if(["Escape","KeyP"].includes(t)&&!n.repeat){fn?hh():Fr();return}fn||(["ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Space"].includes(t)&&n.preventDefault(),n.repeat||(t==="KeyC"&&Ro("first"),t==="KeyG"&&Ro("guide"),t==="KeyR"&&ud()),lh.add(t))}}}}addEventListener("keydown",_y);addEventListener("keyup",n=>lh.delete(n.code));var ws=new Map;function od(){Xi(),ws.clear(),dn=null,jt==="race"&&Xt&&!Xt.finished&&!fn&&(Xt.started||ge)&&Fr(),ge&&Ci.stop()}addEventListener("blur",od);ge&&(addEventListener("pagehide",od),document.addEventListener("visibilitychange",()=>{document.hidden&&od()}),document.addEventListener("contextmenu",n=>{n.target.closest("input,textarea")||n.preventDefault()}),document.addEventListener("touchend",()=>{var n;Rt.sound&&!fn&&jt==="race"&&((n=Ci.ctx)==null?void 0:n.state)!=="running"&&Ks()},{passive:!0}));var c0=innerHeight>innerWidth;addEventListener("resize",()=>{if(ge){let n=innerHeight>innerWidth;c0!==n&&(Xi(),ws.clear(),dn=null,c0=n),zr()}Ct.resize()});document.addEventListener("pointerdown",n=>{let t=n.target.dataset.keybtn;if(t){Ks(),n.preventDefault(),n.target.setPointerCapture(n.pointerId),ch.set(n.pointerId,t);return}if(!(n.target!==Js||!["home","garage","preview"].includes(jt))){if(Js.setPointerCapture(n.pointerId),ge&&n.pointerType==="touch"&&(ws.set(n.pointerId,{x:n.clientX,y:n.clientY}),ws.size>1)){dn=null;return}dn={id:n.pointerId,x:n.clientX,y:n.clientY,pan:n.button===2||n.button===1||n.shiftKey}}});Js.oncontextmenu=n=>{jt==="preview"&&n.preventDefault()};Js.onpointermove=n=>{if(ws.has(n.pointerId)){let[i,s]=Array.from(ws.values()),r=ws.get(n.pointerId),o=s?Math.hypot(i.x-s.x,i.y-s.y):0,a=(n.clientX-r.x)/2,c=(n.clientY-r.y)/2;if(Object.assign(r,{x:n.clientX,y:n.clientY}),s&&o>0){let l=he(Math.hypot(i.x-s.x,i.y-s.y)/o,.5,2);if(jt==="preview")Ct.zoom=he(Ct.zoom*l,.7,5),h0(a,c);else if(jt==="garage"||jt==="home"){let h=jt==="garage"&&Ct.detail,u=h==="glove";Ct.dist=he(Ct.dist/l,u?.44:h?1.1:2.22,u?1.1:h?4.6:5.2)}Ct.dirty=!0;return}}if(!dn||dn.id!==n.pointerId)return;let t=n.clientX-dn.x,e=n.clientY-dn.y;dn.x=n.clientX,dn.y=n.clientY,jt==="preview"?dn.pan?h0(t,e):(Ct.overAngle-=t*.007,Ct.overPitch=he(Ct.overPitch+e*.007,.21,1.55)):(Ct.angle+=t*.009,Ct.pitch=he(Ct.pitch+e*.007,.02,1.2)),Ct.dirty=!0};function h0(n,t){let e=Ct.overTarget,i=Ct.middle,s=Ct.span,r=Ct.overAngle,o=Ct.camera.position.distanceTo(e)*2*Math.tan(Math.PI*Ct.camera.fov/360)/Ct.h,a=n*o,c=t*o/Math.sin(Ct.overPitch);e.x=he(e.x-a*Math.cos(r)-c*Math.sin(r),i.x-s.x/2,i.x+s.x/2),e.z=he(e.z+a*Math.sin(r)-c*Math.cos(r),i.z-s.z/2,i.z+s.z/2)}function b0(n){ws.delete(n.pointerId),ch.delete(n.pointerId),(dn==null?void 0:dn.id)===n.pointerId&&(dn=null)}addEventListener("pointercancel",b0);addEventListener("pointerup",b0);Js.onwheel=n=>{jt==="preview"?Ct.zoom=he(Ct.zoom*Math.exp(-n.deltaY*.0012),.7,5):jt==="garage"&&Ct.detail?Ct.dist=he(Ct.dist*Math.exp(n.deltaY*9e-4),Ct.detail==="glove"?.44:1.1,4.6):(jt==="garage"||jt==="home")&&(Ct.dist=he(Ct.dist+n.deltaY*.0018,2.22,5.2)),Ct.dirty=!0};function yy(){var o,a;let n=(...c)=>c.some(l=>lh.has(l)||Array.from(ch.values()).includes(l)),t=(o=navigator.getGamepads)==null?void 0:o.call(navigator),e=t&&Array.from(t).find(c=>c&&c.connected);y0=!!e;let i=+n("KeyW","ArrowUp"),s=+n("KeyS","ArrowDown","Space"),r=+n("KeyD","ArrowRight")-n("KeyA","ArrowLeft");if(ge&&!fn){let c=Pr.state;c.brake&&(s=1),c.gas&&(i=1),r||(r=c.steer)}if(e){let c=h=>{var u;return((u=e.buttons[h])==null?void 0:u.value)||0},l=h=>c(h)>.5&&!ed[h];if(l(9)&&(An==="atlas"?Co():fn?hh():Fr()),!fn){l(3)&&Ro("first"),l(2)&&ud(),i=Math.max(i,c(7)),s=Math.max(s,c(6));let h=e.axes[0]||0;!r&&Math.abs(h)>.12&&(r=Math.sign(h)*(Math.abs(h)-.12)/.88)}ed=e.buttons.map(h=>h.pressed||h.value>.5)}else ed=[];return{gas:i,brake:s,steer:r,reverse:(Pr==null?void 0:Pr.state.brake)||n("KeyS","ArrowDown")||!!e&&((a=e.buttons[6])==null?void 0:a.value)>.6}}var rh=performance.now();Js.addEventListener("webglcontextlost",n=>{n.preventDefault(),jt==="race"&&An!=="atlas"&&Fr(),On("图形设备连接中断，正在尝试恢复")});Js.addEventListener("webglcontextrestored",()=>{Ct.resize(),Ct.dirty=!0,On("图形设备已恢复")});function S0(n){let t=he((n-rh)*.001,0,.12);if(rh=n,jt==="race"){let e=yy();if(!fn&&Xt.finished&&Ct.dirty&&Ct.show(jt,Xt,0),!fn&&!Xt.finished){for(nh+=t;nh>=1/120;)Xt.tick(1/120,e),nh-=1/120;Ca-=t,dd(),Ct.show(jt,Xt,t),Rt.sound&&!Xt.finished&&Ci.update(Xt,Rt)}}else jt!=="editor"&&Ct.dirty&&(Ct.show(jt,null,t),Ys==null||Ys());requestAnimationFrame(S0)}async function My(){await Promise.all([$p(),Vp()]),Ct.changeCar(),bs(),Ct.show("home",null),ie("boot").hidden=!0,requestAnimationFrame(S0)}My().catch(n=>{console.error(n),document.querySelector("#boot p").innerText=`场景加载失败，请刷新后重试。
`+n.message});})();
};
