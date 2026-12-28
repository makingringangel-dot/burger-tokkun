/* オンライン4人プレイ。部屋を作った人(ホスト)の端末が店を計算し、ほかの人は操作を送って結果を受け取る */
const PV=1,PRE='burger-tokkun-'+PV+'-',NC=['#e5392b','#2f7fd0','#f08a1d','#7b4fc0'];
const cleanName=s=>String(s==null?'':s).replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,8)||'名無し';
const num=(v,lo,hi)=>Number.isFinite(+v)?Math.max(lo,Math.min(hi,+v)):0;
const newCode=()=>{const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',b=crypto.getRandomValues(new Uint8Array(6));return[...b].map(v=>A[v%A.length]).join('')};
const mkel=(t,p={},...k)=>{const e=document.createElement(t);Object.assign(e,p);k.forEach(c=>e.append(c));return e};
const ord=k=>[0,3,4,5,1,2].indexOf(+k);
/* ---- 画面 ---- */
function lobby(msg){const r=$('room');r.hidden=false;r.replaceChildren();
 r.append(mkel('h1',{textContent:'オンラインの部屋'}));if(msg)r.append(mkel('p',{textContent:msg,style:'font-weight:800;color:#ffc928'}));
 if(!net){r.append(mkel('button',{className:'go',textContent:'最初の画面に戻る',onclick:()=>{r.hidden=true;$('start').hidden=false}}));return}
 if(!net.ready){r.append(mkel('p',{textContent:net.host?'部屋を準備しています…':'部屋に接続しています…'}));r.append(mkel('button',{className:'go',textContent:'やめる',onclick:()=>leave()}));return}
 if(net.host){const url=location.origin+location.pathname+'?room='+net.code;r.append(mkel('p',{textContent:'部屋コード'}),mkel('div',{className:'big',id:'rcode',textContent:net.code}),mkel('p',{textContent:'このコードかリンクを一緒に遊ぶ人に送ってください。'}));
  const cp=mkel('button',{className:'go',textContent:'招待リンクをコピー',style:'font-size:18px;margin-top:4px;background:var(--paper)',onclick:async()=>{try{await navigator.clipboard.writeText(url);cp.textContent='コピーしました'}catch(e){const i=mkel('input',{value:url,readOnly:true,style:'width:100%;min-height:44px;margin-top:8px'});cp.after(i);i.select()}}});r.append(cp)}
 r.append(mkel('h2',{textContent:`参加者 ${net.names.length}/4人`}));const ul=mkel('ul',{id:'plist'});net.names.forEach((n,i)=>ul.append(mkel('li',{},mkel('span',{textContent:'●',style:`color:${NC[i]};text-shadow:0 0 2px #fff;margin-right:6px`}),n+(i==0?'(ホスト)':'')+(i==net.me?' ← 自分':''))));r.append(ul);
 r.append(mkel('h2',{textContent:'客の来かた'}));if(net.host){const b=mkel('div',{className:'seg',id:'nfix'});Object.entries(FIXN).sort((x,y)=>ord(x[0])-ord(y[0])).forEach(([k,v])=>{const e=mkel('button',{textContent:v[0],onclick:()=>{net.fix=+k;people(net);lobby()}},mkel('small',{textContent:v[1]}));e.setAttribute('aria-pressed',String(net.fix==k));b.append(e)});r.append(b,mkel('p',{textContent:''}))}else r.append(mkel('p',{id:'nfixs',textContent:(FIXN[net.fix]||FIXN[0]).join(' - ')}));
 if(net.host)r.append(mkel('button',{className:'go',id:'nstart',textContent:net.names.length>1?`${net.names.length}人で開店する`:'1人で開店する',onclick:hostStart}));else r.append(mkel('p',{textContent:'ホストが開店するのを待っています。'}));
 r.append(mkel('button',{className:'go',textContent:'部屋を出る',style:'font-size:18px;margin-top:10px;background:var(--paper)',onclick:()=>leave()}),mkel('p',{textContent:'ホストの端末で店を計算しています。ホストが画面を閉じたり、別のアプリに切り替えたりすると、全員の試合が止まります。参加者の端末同士で直接通信するため、互いのIPアドレスが伝わります。知り合い同士で遊んでください。',style:'margin-top:14px;font-size:14px'}))}
function leave(msg){const n=net;if(n)try{if(n.host)cast(n,{t:'no',m:'ホストが部屋を閉じました。'});else if(n.c&&n.c.open)n.c.send({t:'bye'})}catch(e){}net=null;run=false;joy=null;if(n){clearInterval(n.iv);if(n.wk)n.wk.terminate();setTimeout(()=>{try{n.peer.destroy()}catch(e){}},300);if(n.O){Object.assign(O,n.O);Object.assign(S,n.S)}}g=null;hist();$('ups').innerHTML=$('tip').innerHTML='';$('end').hidden=true;$('bpause').hidden=false;$('bpause').textContent='停止';if(msg)lobby(msg);else{$('room').hidden=true;$('start').hidden=false}}
function enter(host,code){demo=null;const name=cleanName($('nname').value);save('bt-name',{n:name});net={host,code,names:host?[name]:[],me:0,name,conns:[],ready:false,out:[],O:{...O},S:{...S},t:0,fix:0};$('start').hidden=true;lobby();
 if(!window.Peer){leave('通信の部品を読み込めませんでした。電波のよい場所で、ページを開き直してください。');return}
 const n=net;n.peer=host?new Peer(PRE+code,window.PEER_OPT||{}):new Peer(window.PEER_OPT||{});
 n.peer.on('error',e=>{if(net!=n)return;const t=e&&e.type;if(t=='unavailable-id'){leave('部屋コードが重なりました。もう一度「部屋を作る」を押してください。');return}if(t=='peer-unavailable'){leave('その部屋が見つかりません。コードを確かめてください。');return}if(n.ready&&(t=='network'||t=='disconnected'||t=='server-error'))return;leave('接続できませんでした('+(t||'不明')+')。通信環境を変えて試してください。')});
 n.peer.on('disconnected',()=>{if(net==n&&host)setTimeout(()=>{try{if(net==n&&!n.peer.destroyed)n.peer.reconnect()}catch(e){}},1500)});
 if(host){n.iv=setInterval(()=>{const now=performance.now();n.conns.slice().forEach(c=>{if(now-c.at>9000){c.bye();c.c.close()}})},1500);n.peer.on('open',()=>{n.ready=true;lobby()});n.peer.on('connection',c=>hostConn(n,c))}
 else{n.peer.on('open',()=>{const c=n.peer.connect(PRE+code,{reliable:true,serialization:'json'});n.c=c;c.on('open',()=>{n.heard=performance.now();c.send({t:'hi',v:PV,n:name})});c.on('data',d=>clientData(n,d));c.on('close',()=>{if(net==n)leave(n.bye||'ホストとの接続が切れました。')})});
  n.iv=setInterval(()=>{if(net!=n)return;if(n.c&&n.c.open)n.c.send({t:'i',x:n.ix||0,y:n.iy||0});n.wait=(n.wait||0)+1;if(!n.ready&&n.wait>200)leave('部屋に接続できませんでした。コードと通信環境を確かめてください。');if(n.ready&&performance.now()-n.heard>9000)leave('ホストとの接続が切れました。')},100)}}
/* ---- ホスト ---- */
const cast=(n,d)=>n.conns.forEach(c=>{if(c.c.open&&c.ok)c.c.send(d)});
const people=n=>{n.names=[n.name,...n.conns.filter(c=>c.ok&&!c.gone).map(c=>c.n)];n.conns.filter(c=>c.ok&&!c.gone).forEach((c,i)=>c.c.open&&c.c.send({t:'room',names:n.names,me:i+1,fx:n.fix}))};
function hostConn(n,c){const e={c,ok:false,at:performance.now()};c.on('data',d=>{if(net!=n||!d||typeof d!='object')return;e.at=performance.now();
  if(d.t=='hi'&&!e.ok&&!e.no){const no=m=>{e.no=1;c.send({t:'no',m});setTimeout(()=>c.close(),600)};if(d.v!=PV)return no('ページの版が違います。両方の画面を開き直してください。');if(run&&g)return no('試合中です。終わってからもう一度参加してください。');if(n.conns.filter(q=>q.ok&&!q.gone).length>=3)return no('満員です(4人まで)。');e.ok=true;e.n=cleanName(d.n);n.conns.push(e);people(n);if($('end').hidden)lobby()}
  if(d.t=='bye'){e.bye();return}
  if(d.t=='i'&&e.a){e.a.ix=num(d.x,-1,1);e.a.iy=num(d.y,-1,1)}});
 const bye=()=>{if(net==n&&e.ok&&!e.gone){e.gone=true;if(e.a){e.a.off=true;e.a.ix=e.a.iy=0;say(e.n+'さんが抜けました')}n.conns=n.conns.filter(q=>q!=e);if(!run){people(n);if($('end').hidden)lobby()}}};e.bye=bye;c.on('close',bye);c.on('error',bye)}
function netReset(){Object.assign(O,{role:'grill',mode:'full',lv:1,coach:false,auto:false,near:true,fix:0});DEF.forEach(d=>S[d[0]]=d[2]);$('start').hidden=$('end').hidden=$('pause').hidden=$('room').hidden=true;$('bpause').textContent='退出';follow=W<700;$('bview').textContent=follow?'全体':'拡大'}
const crew=names=>names.map((n,i)=>({i,name:n,role:'',cpu:false,x:35+i*43,y:455,k:null,n:0,tr:0,cd:0,at:0,last:null,goal:null,th:0,job:0,dx:0,dy:0,wob:0,ix:0,iy:0}));
function hostStart(){const n=net;netReset();O.fix=n.fix;R=Math.random;people(n);mk();g.a=crew(n.names);n.conns.forEach((c,i)=>c.a=g.a[i+1]);n.out=[];n.t=0;ups();g.wait=3;cast(n,{t:'start',names:n.names});hud();n.last=performance.now();run=true;
 if(!n.wk){n.wk=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'],{type:'text/javascript'})));n.wk.onmessage=()=>hostTick(n)}requestAnimationFrame(netFrame)}
function hostTick(n){if(net!=n||!run)return;const now=performance.now();let dt=Math.min(.25,(now-n.last)/1000);n.last=now;const v=axis();g.a[0].ix=v[0];g.a[0].iy=v[1];
 while(dt>0&&run){step(Math.min(.034,dt),0,0);dt-=.034}n.t++;if(run&&n.t%2==0)cast(n,snap(n))}
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
function snap(n){const cu=g.c.map(c=>[c.id||(c.id=++n.cid||(n.cid=1)),Math.round(c.x),Math.round(c.y),{q:0,sit:1,out:2}[c.st],c.k[0],c.o.b,c.o.p,c.o.d,r2(c.pat/c.max),c.grp?1:0,c.col,c.eat?1:0,g.q.indexOf(c)]),o={t:'s',r:r1(g.rem),s:g.score,cb:g.combo,bf:r1(g.buff),w:g.washed,sv:r2(g.serve),u:g.upN,of:g.offers,rc:g.rec,wt:r2(g.wait||0),ti:g.tile.map(r2),lg:g.log,lv:g.lv,st:g.st.map(s=>[s.raw,s.done,r2(s.pr),s.pile||0,s.dirty?1:0,s.lock?1:0]),k:[g.stock,g.pk,g.po,g.wi].map(q=>CK.map(k=>q[k])),cu,ca:g.cars.map(c=>[c.id||(c.id=++n.cid||(n.cid=1)),Math.round(c.x),c.k[0],c.o.b,c.o.p,c.o.d,r2(c.pat/c.max),c.col]),a:g.a.map(a=>[r1(a.x),r1(a.y),a.k,a.n,a.tr,r2(a.job),a.last,r1(a.dx),r1(a.dy),a.off?1:0]),e:n.out};n.out=[];return o}
/* ---- 参加者 ---- */
const KF={n:'n',c:'clk',v:'vip'};
function clientData(n,d){if(net!=n||!d||typeof d!='object')return;n.heard=performance.now();
 if(d.t=='no'){n.bye=String(d.m);leave(n.bye)}
 else if(d.t=='room'){n.ready=true;n.names=d.names.map(cleanName);n.me=num(d.me,0,3);n.fix=num(d.fx,0,5);if(!run&&$('end').hidden)lobby()}
 else if(d.t=='start'){n.names=d.names.map(cleanName);netReset();mk();g.a=crew(n.names);n.cm=new Map();n.of=null;g.wait=3;ups();hud();run=true;n.lf=performance.now();requestAnimationFrame(netFrame)}
 else if(d.t=='s'&&g&&run)applySnap(n,d)
 else if(d.t=='end'&&g){Object.assign(g,{score:d.s,served:d.sv,carsOK:d.c,lost:d.l,best:d.b,buffs:d.bf,block:d.bl,log:d.lg,rem:0});run=false;netEnd()}}
function applySnap(n,d){g.wait=num(d.wt,0,3);g.rec=d.rc;g.rem=d.r;g.score=d.s;g.combo=d.cb;g.buff=d.bf;g.washed=d.w;g.serve=d.sv;g.upN=d.u;g.tile=d.ti;g.log=d.lg;g.lv=d.lv;const of=JSON.stringify(d.of);if(of!=n.of){n.of=of;g.offers=d.of;ups()}
 d.st.forEach((q,i)=>{const s=g.st[i];if(s)[s.raw,s.done,s.pr,s.pile,s.dirty,s.lock]=[q[0],q[1],q[2],q[3],!!q[4],!!q[5]]});[g.stock,g.pk,g.po,g.wi].forEach((o,i)=>CK.forEach((k,j)=>o[k]=d.k[i][j]));
 const M=new Map(),old=n.cm||new Map(),mv=(id,x,y)=>{const c=old.get(id)||{x,y};c.tx=x;c.ty=y;if(Math.hypot(c.x-x,c.y-y)>160){c.x=x;c.y=y}M.set(id,c);return c};
 const q=[];g.c=d.cu.map(a=>{const c=mv(a[0],a[1],a[2]);Object.assign(c,{st:['q','sit','out'][a[3]],k:KF[a[4]]||'n',o:{b:a[5],p:a[6],d:a[7]},pat:a[8],max:1,grp:!!a[9],col:num(a[10],0,4),eat:a[11]});if(a[12]>=0)q[a[12]]=c;return c});g.q=q.filter(Boolean);
 g.cars=d.ca.map(a=>{const c=mv(a[0],a[1],0);Object.assign(c,{k:KF[a[2]]||'n',o:{b:a[3],p:a[4],d:a[5]},pat:a[6],max:1,col:num(a[7],0,3)});return c});n.cm=M;
 d.a.forEach((q,i)=>{const a=g.a[i];if(!a)return;[a.tx,a.ty,a.k,a.n,a.tr,a.job,a.last]=q;a.off=!!q[9];if(i!=n.me){a.dx=q[7];a.dy=q[8]}});
 d.e.forEach(e=>{if(e[0]=='f')g.fx.push({x:e[1],y:e[2],t:1.1,s:String(e[3])});else if(e[0]=='t'){$('toast').textContent=String(e[1]);$('toast').hidden=false;g.toastT=3}})}
function clientMove(n,dt){const v=g.wait>0?[0,0]:axis();n.ix=v[0];n.iy=v[1];const k=1-Math.exp(-dt*12);g.c.forEach(c=>{c.x+=(c.tx-c.x)*k;c.y+=(c.ty-c.y)*k});g.cars.forEach(c=>c.x+=(c.tx-c.x)*k);
 g.a.forEach((a,i)=>{if(a.tx==null)return;if(i==n.me){let t=dt;while(t>0){move(a,v[0],v[1],355/S.mv,Math.min(.034,t));t-=.034}const d=Math.hypot(a.tx-a.x,a.ty-a.y),still=!v[0]&&!v[1];if(d>90){a.x=a.tx;a.y=a.ty}else{const c=1-Math.exp(-dt*(still?6:d>34?5:.8));a.x+=(a.tx-a.x)*c;a.y+=(a.ty-a.y)*c}}else{a.x+=(a.tx-a.x)*k;a.y+=(a.ty-a.y)*k;if(a.dx||a.dy)a.wob+=dt*12}});
 g.fx.forEach(f=>{f.t-=dt;f.y-=25*dt});g.fx=g.fx.filter(f=>f.t>0);g.toastT-=dt;if(g.toastT<=0)$('toast').hidden=true}
addEventListener('pagehide',()=>{const n=net;if(!n)return;try{if(n.host)cast(n,{t:'no',m:'ホストが部屋を閉じました。'});else if(n.c&&n.c.open)n.c.send({t:'bye'})}catch(e){}try{n.peer.destroy()}catch(e){}});
/* ---- 共通 ---- */
function axis(){let ix=(keys.r||0)-(keys.l||0),iy=(keys.d||0)-(keys.u||0);if(joy&&Math.hypot(joy.dx,joy.dy)>8){ix=joy.dx/40;iy=joy.dy/40}const m=Math.hypot(ix,iy);return m>1?[ix/m,iy/m]:[ix,iy]}
function netFrame(t){if(!net||!run||!g)return;const now=performance.now(),dt=Math.min(.1,(now-(net.lf||now))/1000);net.lf=now;if(!net.host)clientMove(net,dt);draw();if(now-hudT>120||now<hudT){hudT=now;hud()}requestAnimationFrame(netFrame)}
function netFinish(){const n=net;run=false;cast(n,{t:'end',s:g.score,sv:g.served,c:g.carsOK,l:g.lost,b:g.best,bf:g.buffs,bl:g.block,lg:g.log});n.conns.forEach(c=>c.a=null);netEnd()}
function netEnd(){joy=null;g.score=Math.round(g.score);hud();$('toast').hidden=true;const n=net,b=load('bt-best'),k='online'+n.names.length+(n.fix?'_fix'+n.fix:''),old=b[k]||0;if(g.score>old){b[k]=g.score;save('bt-best',b)}const r=$('end');r.replaceChildren();const p=t=>mkel('p',{textContent:t});
 r.append(mkel('h2',{textContent:g.score>=25000?'報酬上限の25,000点に到達':'25,000点まであと'+(25000-g.score).toLocaleString()+'点',style:'margin-top:0'}),mkel('div',{className:'big',textContent:g.score.toLocaleString()+'点'}),p(`${n.names.join('、')}(${n.names.length}人)`),...(n.fix>2?[p(`${FIXN[n.fix][0]}: AIの${PL[n.fix][1].toLocaleString()}点${g.score>=PL[n.fix][1]?'を超えました!':'まであと'+(PL[n.fix][1]-g.score).toLocaleString()+'点'}`)]:[]),p(`${n.names.length}人での自己ベスト ${Math.max(old,g.score).toLocaleString()}点${g.score>old?'(更新)':''}`),p(`接客 ${g.served}人、車 ${g.carsOK}台、帰った客 ${g.lost}組、最大 ${g.best}コンボ、加速 ${g.buffs}回`));
 const bl=Object.entries(g.block||{}).filter(e=>e[1]>=1).sort((x,y)=>y[1]-x[1]);if(bl.length){r.append(mkel('h2',{textContent:'先頭の客を待たせた原因'}));bl.forEach(e=>r.append(mkel('div',{className:'row'},mkel('span',{textContent:e[0]}),mkel('div',{},mkel('i',{style:`width:${num(e[1]/bl[0][1]*100,0,100)}%`})),mkel('b',{textContent:Math.round(e[1])+'秒'}))))}
 r.append(mkel('h2',{textContent:'取った強化'}),p((g.log||[]).join(' → ')||'なし'));if(n.host)r.append(mkel('button',{className:'go',id:'nagain',textContent:'同じメンバーでもう一度',onclick:hostStart}));else r.append(p('ホストが次の開店をするのを待っています。'));
 r.append(mkel('button',{className:'go',textContent:'部屋の画面へ',style:'font-size:18px;margin-top:10px;background:var(--paper)',onclick:()=>{r.hidden=true;g=null;hist();lobby()}}),mkel('button',{className:'go',textContent:'部屋を出る',style:'font-size:18px;margin-top:10px;background:var(--paper)',onclick:()=>leave()}));r.hidden=false;r.scrollTop=0}
$('nname').value=load('bt-name').n||'';$('nmake').onclick=()=>enter(true,newCode());
const joinCode=()=>{const c=$('ncode').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!=6){$('nerr').textContent='部屋コードは6文字です。';return}$('nerr').textContent='';enter(false,c)};$('njoin').onclick=joinCode;
{const q=new URLSearchParams(location.search).get('room');if(q){$('ncode').value=q.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);$('nerr').textContent='招待リンクから開きました。名前を入れて「参加する」を押してください。'}}
