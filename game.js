let net=null;
const $=i=>document.getElementById(i);
const DEF=[['cook','調理時間 1個(秒)',3],['cutp','調理速度アップ1段階で速くなる割合(%)',15],['take','材料10個を取る時間(秒)',1],['reg','会計(秒)',1.6],['wash','皿洗い1枚(秒)',2],['bus','テーブル1つの片付け(秒)',1.5],['pack','梱包 1個(秒)',1],['pat','待ち時間 通常とVIP(秒)',20],['patc','待ち時間 急ぎ客(秒)',10],
['c1','合計1個の注文の点数',100],['c2','合計2個の注文の点数',180],['c3','合計3個の注文の点数',250],['c4','合計4個の注文の点数',320],['c5','合計5個の注文の点数',385,1],['c6','合計6個の注文の点数',445,1],['c7','合計7個の注文の点数',500],['tip','食後のチップ',60],['combo','コンボ中の加点',10],['uf','ポテトが使えるようになる点数',2000],['ud','ドリンクが使えるようになる点数',2400],['uc','車の設備が使えるようになる点数',900],['reg2','会計スピードアップ後(秒)',0.6],['eat','食事時間(秒)',15],['eat2','食事スピードアップ後(秒)',6],['mv','フライヤーから会計台まで歩く時間(秒)',3],['i1','来店間隔 開店から60秒まで(秒)',5.5],['i2','来店間隔 60秒以降(秒)',3.5,1],['i3','来店間隔 ピーク(秒)',2.5,1],['i4','来店間隔 閉店ラッシュ(秒)',2.2,1],['bon','皿5枚ごとのボーナス点',100],['set','通常日のセット客(%)',25,1],['vip','VIPの割合(%)',7.5],['clk','急ぎ客の割合(%)',13],['car','車の来る間隔(秒)',10,1],['patcar','車の待ち時間(秒)',40],['carb','車の上乗せ点(1個につき)',22]];
const S={};let O={role:'grill',mode:'full',lv:1,coach:true,auto:false,near:true,fix:false};
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
DEF.forEach(d=>S[d[0]]=d[2]);{const {i1,uf:_u,ud:_d,eat:_a,eat2:_b,i3:_c,i4:_e,car:_f,carm:_g,...o}=load('bt-set6'),{uf,ud,eat,eat2,i1:_i,i3,i4,car,carm,...o7}=load('bt-set7'),{vip:_h,set:_k,carm:_l,...o9}=load('bt-set9'),s=Object.assign(o,o7,o9,load('bt-set10'),load('bt-set11'));['vip','set'].forEach(k=>{if(!(k in load('bt-set10'))&&!(k in load('bt-set11')))delete s[k]});['reg','reg2'].forEach(k=>{if(!(k in load('bt-set11')))delete s[k]});for(const k in S)if(Number.isFinite(s[k]))S[k]=s[k]}Object.assign(O,load('bt-opt'));O.fix=+O.fix||0;
const ROLES={grill:['バーガー担当','焼いて運ぶ'],fry:['ポテト・ドリンク担当','左上と上側を往復'],reg:['会計担当','カウンターで渡す'],dish:['片付け担当','席を空けて加速']};
const MODES={full:['本番','6分'],rush:['閉店ラッシュ','残り1:50から、強化4つ済み']};
const UP={cook:['調理速度',4],reg:['会計スピード',1],table:['テーブル追加',1],grill:['グリル解放',1],fryer:['フライヤー増加',1],carry:['持てる数',3],vip:['VIP増加',1],eat:['食事スピード',1],queue:['待機席増加',1],tip:['チップ増額',1],lane:['レーン延長',1],dtip:['車のチップ',1],slow:['のんびり運転手',1],staff:['CPUの移動速度',2]};
const FIX=[['cook','grill','carry'],[],['tip','dtip'],['queue','lane'],['table','eat'],[]],REC=[['cook'],['cook','reg','carry'],['tip','reg','cook'],['vip','reg','cook','lane'],['vip','eat','reg','cook'],['vip','reg','cook','eat','lane']],UPT=[150,900,1800,3500,5500,8000];
const P={early:6,late:12,sw:2000,dish:8,help:0,smart:0,stash:1,drive:0,dh:0,dd:2},want=()=>g.score+(g.base||0)<P.sw?P.early:P.late;
const PLAN={"q":[[6.023,[[2,0,0,0,2]],0],[11.79,[[2,0,0,0,1]],0],[19.79,[[1,0,0,0,1]],0],[27.923,[[2,0,0,0,0],[2,0,0,0,2],[2,0,0,0,1]],1],[41.623,[[3,0,0,0,4]],0],[46.257,[[3,0,0,2,1]],0],[51.057,[[2,0,0,0,2]],0],[57.89,[[1,0,0,0,0]],0],[65.057,[[1,0,0,0,0]],0],[69.457,[[2,1,1,2,1]],0],[74.423,[[1,0,0,0,1]],0],[79.057,[[3,2,2,0,1]],0],[83.957,[[2,0,0,0,2]],0],[87.89,[[3,2,2,2,0]],0],[92.323,[[2,0,0,1,0]],0],[96.157,[[3,2,2,2,1]],0],[98.69,[[3,2,2,1,4]],0],[101.79,[[1,1,0,1,2]],0],[106.923,[[2,0,0,0,0]],0],[109.657,[[3,0,0,0,2]],0],[114.323,[[1,1,0,0,0]],0],[118.057,[[3,2,2,2,4]],0],[119.423,[[2,2,0,0,4]],0],[122.723,[[1,0,0,0,1]],0],[124.357,[[1,1,0,0,1]],0],[127.723,[[1,1,1,0,1],[1,1,1,0,0],[1,1,1,0,1]],1],[130.39,[[2,2,0,0,3]],0],[132.357,[[1,0,0,0,3]],0],[133.69,[[2,0,0,0,2]],0],[135.157,[[2,1,1,2,4]],0],[137.457,[[3,2,2,0,1]],0],[141.19,[[2,1,1,2,0]],0],[144.49,[[2,2,0,1,2]],0],[147.457,[[2,1,1,0,3]],0],[152.157,[[2,1,1,2,0]],0],[157.39,[[1,1,0,0,2],[1,1,0,0,0],[1,1,0,0,4]],1],[157.823,[[2,0,0,0,0],[2,0,0,0,1],[2,0,0,0,4]],1],[161.99,[[2,0,0,0,1]],0],[166.09,[[1,1,0,0,0]],0],[170.69,[[1,0,0,0,4]],0],[175.49,[[2,1,1,0,2]],0],[178.823,[[1,1,0,0,1]],0],[184.057,[[1,0,0,0,2]],0],[187.79,[[3,0,0,0,4]],0],[191.89,[[2,0,0,0,1]],0],[196.59,[[2,2,0,0,3]],0],[200.723,[[2,0,0,0,1],[2,0,0,0,1],[2,0,0,0,2]],1],[204.99,[[2,1,1,2,2]],0],[207.29,[[1,0,0,0,3]],0],[209.057,[[2,0,0,1,4]],0],[210.957,[[1,0,0,0,3]],0],[216.09,[[1,0,0,0,0]],0],[219.523,[[3,2,2,2,3]],0],[223.757,[[3,0,0,0,4]],0],[227.423,[[3,0,0,0,1]],0],[232.457,[[2,1,1,2,3]],0],[236.523,[[2,2,0,0,4],[2,2,0,0,2],[2,2,0,0,4]],1],[241.657,[[1,0,0,0,3]],0],[245.123,[[3,2,2,0,0]],0],[247.923,[[2,2,0,1,2]],0],[251.457,[[1,0,0,1,0]],0],[254.657,[[2,1,1,2,4]],0],[257.457,[[2,1,1,0,0]],0],[259.223,[[3,0,0,0,0],[3,0,0,0,3],[3,0,0,0,0]],1],[264.457,[[3,2,2,1,2]],0],[268.223,[[2,1,1,0,1]],0],[271.057,[[2,1,1,2,2]],0],[276.157,[[3,0,0,0,2]],0],[279.19,[[1,1,0,1,4]],0],[282.79,[[2,1,1,2,1]],0],[286.157,[[2,1,1,2,0]],0],[288.89,[[3,2,2,2,2]],0],[291.123,[[2,0,0,0,2],[2,0,0,0,1],[2,0,0,0,0]],1],[293.823,[[2,2,0,0,2]],0],[295.657,[[1,0,0,0,2]],0],[298.89,[[2,2,0,0,3]],0],[303.257,[[3,2,2,2,1]],0],[308.457,[[2,0,0,0,3],[2,0,0,0,3],[2,0,0,0,4]],1],[311.623,[[2,1,1,2,2]],0],[315.423,[[2,1,1,2,3]],0],[317.657,[[2,1,1,2,3]],0],[319.323,[[2,0,0,0,4]],0],[321.357,[[1,1,0,0,0]],0],[323.357,[[2,0,0,0,3]],0],[326.523,[[1,1,0,0,2]],0],[328.623,[[2,0,0,0,2],[2,0,0,0,1],[2,0,0,0,0]],1],[331.623,[[3,2,2,0,4]],0],[334.89,[[2,1,1,0,2]],0],[338.157,[[1,1,1,1,1]],0],[340.657,[[3,0,0,0,1]],0],[343.523,[[3,2,2,2,2]],0],[345.457,[[3,0,0,0,1]],0],[347.99,[[3,0,0,0,1]],0],[351.123,[[1,1,0,0,0]],0],[353.657,[[2,2,0,0,1]],0]],"c":[[34.99,2,0,0,0,1],[44.09,2,0,0,0,3],[54.09,1,0,0,1,2],[88.657,2,1,1,0,2],[96.257,1,1,0,0,1],[102.99,1,0,0,0,2],[129.623,1,0,0,0,3],[139.857,2,1,1,0,3],[150.223,2,1,1,2,0],[173.623,2,2,0,0,3],[185.957,3,0,0,1,3],[198.923,3,2,2,2,3],[214.123,2,0,0,0,1],[226.89,2,0,0,0,2],[243.923,1,0,0,1,3],[256.257,2,0,0,0,0],[269.357,1,1,0,0,0],[289.19,3,2,2,0,0],[301.957,2,0,0,0,2],[314.423,2,0,0,1,3],[323.19,2,0,0,0,1],[342.957,2,0,0,0,0]],"of":[["cook","grill","carry"],["table","queue","cook"],["tip","dtip","lane"],["queue","lane","vip"],["table","eat","dtip"],["queue","reg","table"]],"pt":117.97,"menu":"セットの日"},PLAN2={"q":[[6.023,[[1,0,0,0,3],[1,0,0,0,2],[1,0,0,0,2]],1],[19.99,[[2,0,0,0,0]],0],[26.023,[[3,0,0,1,4]],0],[31.623,[[3,0,0,0,3]],0],[35.79,[[2,0,0,0,3]],0],[43.123,[[3,0,0,0,4]],0],[46.057,[[3,0,0,0,3]],0],[53.69,[[3,0,0,0,4]],0],[57.923,[[3,0,0,1,0]],0],[65.223,[[2,2,0,0,3],[2,2,0,0,1],[2,2,0,0,0]],1],[69.49,[[3,2,2,0,4]],0],[74.023,[[2,1,1,0,1]],0],[78.99,[[3,0,0,0,4]],0],[81.523,[[1,0,0,0,3]],0],[85.39,[[2,2,0,0,4]],0],[90.39,[[3,0,0,0,1]],0],[94.89,[[2,1,1,0,3]],0],[99.69,[[2,0,0,0,3]],0],[104.29,[[1,1,0,0,2]],0],[107.123,[[2,1,1,0,0]],0],[110.39,[[3,0,0,0,3]],0],[113.823,[[1,0,0,0,4]],0],[116.29,[[1,1,0,0,3]],0],[118.623,[[2,1,1,2,2]],0],[120.657,[[3,0,0,0,2]],0],[122.823,[[2,2,0,0,1]],0],[124.923,[[3,2,2,1,0]],0],[126.857,[[3,2,2,2,3]],0],[128.69,[[2,2,0,1,2]],0],[133.49,[[2,1,1,0,1],[2,1,1,0,0],[2,1,1,0,1]],1],[135.29,[[3,0,0,0,4]],0],[137.323,[[2,1,1,2,3]],0],[141.723,[[1,1,0,0,3]],0],[144.423,[[2,1,1,0,3],[2,1,1,0,0],[2,1,1,0,4]],1],[147.157,[[2,2,0,0,4],[2,2,0,0,1],[2,2,0,0,3]],1],[150.257,[[3,0,0,1,0]],0],[155.49,[[3,0,0,0,3]],0],[159.623,[[3,0,0,0,1]],0],[160.257,[[1,0,0,0,2],[1,0,0,0,2],[1,0,0,0,4]],1],[162.49,[[3,2,2,0,3]],0],[167.19,[[2,2,0,0,0]],0],[172.457,[[3,0,0,0,3]],0],[176.29,[[3,0,0,1,2]],0],[178.19,[[3,2,2,0,2]],0],[182.823,[[3,2,2,1,2]],0],[187.89,[[1,0,0,0,3],[1,0,0,0,1],[1,0,0,0,1]],1],[191.357,[[1,1,0,0,0]],0],[194.09,[[3,2,2,0,0]],0],[197.157,[[1,1,0,1,1]],0],[199.39,[[2,0,0,0,0]],0],[204.29,[[1,0,0,0,4]],0],[208.123,[[2,1,1,2,0]],0],[212.99,[[2,1,1,2,4]],0],[214.823,[[2,1,1,0,3]],0],[216.79,[[2,1,1,0,3]],0],[220.69,[[3,2,2,2,0]],0],[222.69,[[3,0,0,0,3]],0],[224.857,[[1,0,0,0,2]],0],[229.057,[[3,2,2,2,3]],0],[234.257,[[1,0,0,0,2]],0],[237.823,[[2,1,1,0,0]],0],[240.157,[[2,0,0,0,2]],0],[243.357,[[3,0,0,1,2]],0],[247.923,[[2,0,0,1,4]],0],[252.923,[[2,1,1,2,2]],0],[257.223,[[3,0,0,0,4]],0],[262.057,[[1,0,0,0,0]],0],[264.69,[[1,0,0,1,3]],0],[269.357,[[2,2,0,0,1]],0],[274.223,[[2,1,1,0,4]],0],[276.823,[[1,0,0,0,2],[1,0,0,0,2],[1,0,0,0,2]],1],[280.69,[[2,2,0,1,3]],0],[283.957,[[1,0,0,0,3]],0],[288.123,[[3,2,2,2,3]],0],[291.59,[[2,0,0,1,3]],0],[296.09,[[2,1,1,0,3]],0],[299.257,[[3,0,0,0,2]],0],[303.39,[[3,2,2,0,2]],0],[308.357,[[2,1,1,0,0]],0],[311.557,[[3,2,2,0,4],[3,2,2,0,4],[3,2,2,0,4]],1],[315.79,[[3,2,2,1,4]],0],[318.457,[[2,0,0,0,3]],0],[319.623,[[2,1,1,2,0]],0],[320.79,[[2,1,1,0,4]],0],[323.69,[[3,0,0,0,2]],0],[326.69,[[2,0,0,0,2],[2,0,0,0,0],[2,0,0,0,4]],1],[329.29,[[2,1,1,0,3]],0],[332.057,[[1,0,0,1,2]],0],[334.957,[[3,2,2,0,3]],0],[336.123,[[1,0,0,0,3],[1,0,0,0,2],[1,0,0,0,4]],1],[338.257,[[2,1,1,2,2]],0],[340.923,[[3,2,2,2,4]],0],[342.457,[[1,0,0,0,4]],0],[345.09,[[2,2,0,0,3]],0],[346.357,[[3,0,0,0,2],[3,0,0,0,4],[3,0,0,0,4]],1],[347.557,[],0],[349.19,[[2,0,0,0,4]],0],[351.29,[[1,0,0,0,2]],0],[354.023,[],0]],"c":[[34.99,3,0,0,2,0],[41.923,2,0,0,0,1],[49.023,2,0,0,0,0],[80.723,2,2,0,1,1],[92.457,1,0,0,0,2],[105.89,1,0,0,0,2],[129.457,1,1,0,0,2],[140.657,3,2,2,0,2],[154.257,3,0,0,0,3],[173.457,2,1,1,0,1],[184.623,2,0,0,0,0],[196.923,1,1,0,0,1],[222.623,2,1,1,2,1],[229.49,2,2,0,0,0],[237.957,3,2,2,0,2],[265.557,2,1,1,1,2],[274.723,1,0,0,0,0],[282.323,3,0,0,0,2],[311.257,3,2,2,2,2],[320.023,2,1,1,0,3],[333.99,1,1,0,0,2],[354.323,2,0,0,0,1]],"of":[["cook","grill","carry"],["queue","lane","reg"],["tip","dtip","carry"],["queue","lane","vip"],["table","eat","fryer"],["staff","dtip","cook"]],"pt":105.744,"menu":"セットの日"},PL={1:[PLAN,44390],2:[PLAN2,38235]};
const BEST=3246;
const DREC=REC,DRS=REC.map((q,i)=>i==4?['vip','table','eat','reg','cook']:q);
const NAME={m:'パティ',r:'生ポテト',b:'バーガー',p:'ポテト',d:'ドリンク',B:'梱包バーガー',P:'梱包ポテト',D:'梱包ドリンク'};
const COL=['#e5392b','#2f7fd0','#f08a1d','#7b4fc0'];
let demo=null,R=Math.random;const pick=a=>a[R()*a.length|0],ri=(a,b)=>a+(R()*(b-a+1)|0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
let g=null,run=false,follow=true;
function mk(){
 const st=[],add=(id,t,x,y,n,o)=>st.push(Object.assign({id,t,x,y,n,sy:46,r:26,raw:0,done:0,pr:0,lock:false},o));
 add('potato','box',110,110,'生ポテト',{k:'r',lock:true});add('f1','fry',200,110,'フライヤー',{lock:true});add('f2','fry',290,110,'フライヤー',{lock:true});
 add('drink','box',430,70,'ドリンク',{k:'d',lock:true});add('pack','pack',530,70,'梱包台',{lock:true});add('win','win',620,70,'車窓口',{lock:true});add('t1','trash',705,70,'ゴミ箱');
 add('t2','trash',28,300,'ゴミ箱',{sy:0,sx:46,r:18});add('g1','grill',160,370,'グリル');add('g2','grill',255,370,'グリル');add('g3','grill',350,370,'グリル',{lock:true});
 add('patty','box',215,500,'パティ',{k:'m',sy:-46});add('sink','sink',435,525,'シンク',{sy:-46});add('t3','trash',660,545,'ゴミ箱',{sy:-40,r:16});
 for(let i=0;i<10;i++)add('s'+i,'table',580+i%5*82,i<5?365:460,'',{sy:i<5?42:-42,r:20,lock:i==4||i>7,dirty:false,who:null});
 const roles=[O.role,...Object.keys(ROLES).filter(r=>r!=O.role)];
 g={rem:360,score:0,st,q:[],c:[],cars:[],stock:{b:0,p:0,d:0},pk:{b:0,p:0,d:0},po:{b:0,p:0,d:0},wi:{b:0,p:0,d:0},pj:0,serve:0,pack:0,win:0,lv:{},offers:null,upN:0,tile:[0,0,0],log:[],combo:0,cT:0,best:0,washed:0,buff:0,next:6,pt:98+R()*28,gp:150+R()*35,carN:35,served:0,lost:0,carsOK:0,buffs:0,block:{},menu:null,said:{},fx:[],toastT:0,adv:'',advT:0,
 a:roles.map((role,i)=>({i,role,cpu:i>0||!!demo,x:35+i*43,y:455,k:null,n:0,tr:0,cd:0,at:0,last:null,goal:null,th:0,job:0,dx:0,dy:0,wob:0}))};
 for(const k in UP)g.lv[k]=0;{const k=demo?demo.pl:O.mode=='full'?+O.fix:0;if(PL[k]){g.plan=PL[k][0];g.goal=PL[k][1];g.pi=g.ci=0;g.pt=g.plan.pt}}
 if(O.mode=='rush'){g.rem=110;g.base=12000;open('fry');open('drink');open('car');['cook','reg','tip','vip'].forEach(apply);g.upN=4;g.stock={b:10,p:8,d:8};g.menu='セットの日';g.said={m:1,p:1};g.carN=8}
}
const by=id=>g.st.find(s=>s.id==id),cap=()=>12+12*g.lv.carry,cookT=()=>S.cook/(1+S.cutp/100*g.lv.cook);
function apply(k){g.lv[k]++;g.log.push(UP[k][0]);if(k=='table')g.st.forEach(s=>{if(s.t=='table')s.lock=false});if(k=='grill')by('g3').lock=false;if(k=='fryer')by('f2').lock=false}
function open(k){({fry:['potato','f1'],car:['pack','win']}[k]||['drink']).forEach(i=>by(i).lock=false)}
function say(t){$('toast').textContent=t;$('toast').hidden=false;g.toastT=3;if(net&&net.host)net.out.push(['t',t])}
function pts(n,x,y,l=''){n=Math.round(n);g.score+=n;g.fx.push({x,y,t:1.1,s:l+'+'+n});if(net&&net.host)net.out.push(['f',Math.round(x),Math.round(y),l+'+'+n])}
function order(set,k){const F=!by('f1').lock,K=!by('drink').lock;if(k=='vip')return!F?{b:3,p:0,d:0}:!K?{b:2,p:2,d:0}:R()<.6?{b:2,p:1,d:1}:{b:3,p:2,d:2};const b=ri(1,3);if(set&&F){const T=K?[[1,1,0,.21],[1,1,1,.02],[2,1,1,.37],[2,2,0,.22],[3,2,2,.18]]:[[1,1,0,.5],[2,2,0,.5]];let v=R();const t=T.find(q=>(v-=q[3])<=0)||T[0];return{b:t[0],p:t[1],d:t[2]}}return{b,p:0,d:0}}
function kind(){const v=S.vip*(g.lv.vip?2:1)/100,x=R();return x<v?'vip':x<v+S.clk/100?'clk':'n'}
function arrive(force){
 const grp=force||R()<.1,set=R()*100<(g.menu=='セットの日'?S.set*2:S.set),o0=order(set),n=grp?3:1;if(grp)say('団体のお客様です');
 for(let i=0;i<n&&g.q.length<(g.lv.queue?16:12);i++){const k=grp?'n':kind(),o=k=='vip'?order(set,k):o0,m=k=='clk'?S.patc:S.pat,c={x:1010+i*30,y:290,o,k,grp,pat:m,max:m,col:R()*5|0,st:'q'};g.q.push(c);g.c.push(c)}return n
}
/* 記録した回と同じ客・車を、同じ時刻に出す */
function replay(el){const P=g.plan,cut=o=>({b:o[0],p:by('f1').lock?0:o[1],d:by('drink').lock?0:o[2]});
 while(g.pi<P.q.length&&P.q[g.pi][0]<=el+1e-6){const [,L,grp]=P.q[g.pi++];if(grp)say('団体のお客様です');L.forEach(([b,p,d,ki,col],i)=>{if(g.q.length>=(g.lv.queue?16:12))return;const k=['n','clk','vip'][ki],m=k=='clk'?S.patc:S.pat,c={x:1010+i*30,y:290,o:cut([b,p,d]),k,grp:!!grp,pat:m,max:m,col,st:'q'};g.q.push(c);g.c.push(c)})}
 while(g.ci<P.c.length&&P.c[g.ci][0]<=el+1e-6){const [,b,p,d,ki,col]=P.c[g.ci++];if(!by('win').lock&&g.cars.length<(g.lv.lane?4:3)){const m=S.patcar*(g.lv.slow?1.5:1);g.cars.push({x:1100,o:cut([b,p,d]),k:['n','clk','vip'][ki],pat:m,max:m,col})}}}
const slot=i=>i<12?{x:560+i*34,y:272}:{x:934-(i-12)*34,y:312};
const covers=(s,o)=>s.b>=o.b&&s.p>=o.p&&s.d>=o.d;
const val=c=>S['c'+Math.min(7,c.o.b+c.o.p+c.o.d)]*(c.k=='vip'?2:c.k=='clk'?1.5:1);
const cval=c=>val(c)+S.carb*(c.o.b+c.o.p+c.o.d);
const atCounter=a=>Math.abs(a.x-600)<=20&&a.y>=170&&a.y<205; // 料理を置くのも会計も黄色い枠だけ

const need=()=>g.q.reduce((t,c)=>({b:t.b+c.o.b,p:t.p+c.o.p,d:t.d+c.o.d}),{b:0,p:0,d:0});
const LOW={B:'b',P:'p',D:'d'},CK=['b','p','d'],hold=k=>g.a.reduce((t,a)=>t+(a.k==k?a.n:0),0);
/* 車の注文を満たすのに、あと何個包めばよいか */
const carNeed=(n=9)=>{const w={b:0,p:0,d:0};g.cars.slice(0,n).forEach(c=>CK.forEach(k=>w[k]+=c.o[k]));return w};
const toPack=n=>{const w=carNeed(n),o={};CK.forEach(k=>o[k]=Math.max(0,w[k]-g.po[k]-g.wi[k]-hold(k.toUpperCase())));return o};
function sold(c,v,x,y){g.combo=g.cT>0?g.combo+1:0;g.cT=5;g.best=Math.max(g.best,g.combo);pts(v,x,y);if(g.combo&&S.combo)pts(S.combo,x+88,y-23,'コンボ')}
/* 設備は黄色い枠の足場に立ったときだけ使える(テーブルとゴミ箱は周りのどこでも) */
const PAD={grill:1,fry:1,box:1,pack:1,win:1,sink:1},front=(a,s)=>!PAD[s.t]||(a.y-s.y)*s.sy>0&&Math.abs(a.x-s.x)<=28;
function near(a){if(atCounter(a))return{id:'counter',t:'counter',x:a.x,y:a.y};let b=null,bd=1e9;for(const s of g.st){if(s.lock||s.t=='table'&&!s.dirty||!front(a,s))continue;const d=dist(a,s);if(d<(s.t=='table'?50:54)&&d<bd){b=s;bd=d}}return b}
function put(a){a.n--;if(a.n<=0){a.k=null;a.n=0}}
function work(a,s,dt){
 if(!s){a.last=null;a.at=0;a.job=0;return}
 if(a.last!=s.id){a.last=s.id;a.at=0;a.job=0}a.at+=dt;a.cd-=dt;if(a.cd>0)return;const C=cap();
 if(s.t=='box'){if(!a.k||a.k==s.k){if(a.n<C){a.k=s.k;a.n++;a.cd=S.take/10}}else if(a.at>.5){put(a);a.cd=.08}}
 else if(s.t=='grill'||s.t=='fry'){const raw=s.t=='fry'?'r':'m',dn=s.t=='fry'?'p':'b';
  if(a.k==raw){if(s.raw<24){s.raw++;put(a);a.cd=.08}}
  else if((!a.k||a.k==dn)&&s.done>0&&a.n<C){s.done--;a.k=dn;a.n++;a.cd=.08}}
 else if(s.t=='counter'){if('bpd'.includes(a.k||'x')){g.stock[a.k]++;put(a);a.cd=.1}}
 else if(s.t=='sink'){if(a.tr>0){s.pile=(s.pile||0)+1;a.tr--;a.cd=.08}else if(s.pile>0){a.job+=dt;if(a.job>=S.wash){a.job=0;s.pile--;if(++g.washed%5==0){g.buff=15;g.buffs++;pts(S.bon,a.x,a.y-30);say('皿5枚!15秒間 調理1.5倍速とボーナス点')}}}}
 else if(s.t=='table'){if(s.dirty&&a.tr<C){a.job+=dt;if(a.job>=S.bus){a.job=0;s.dirty=false;a.tr++}}}
 else if(s.t=='trash'){if(a.at>.7){if(a.n)put(a);else if(a.tr)a.tr--;a.cd=.08}}
 else if(s.t=='pack'){
  if('bpd'.includes(a.k||'x')){if(g.pk[a.k]<32&&(!a.cpu||a.lim>0||a.lim===undefined)){g.pk[a.k]++;if(a.lim)a.lim--;put(a);a.cd=.06}}
  if(!('bpd'.includes(a.k||'x'))){const t=toPack(),k=CK.find(q=>t[q]>0&&g.pk[q]>0)||(a.cpu?null:CK.filter(q=>g.pk[q]>0&&g.po[q]<32).sort((x,y)=>g.po[x]-g.po[y])[0]);
   if(k&&g.pjT!=g.rem){g.pjT=g.rem;a.job=g.pj+=dt;if(g.pj>=S.pack){g.pj=a.job=0;g.pk[k]--;g.po[k]++}}else a.job=0;
   if(!a.k||LOW[a.k]){const w=carNeed(),q=a.k?LOW[a.k]:CK.filter(q=>g.po[q]>0).sort((x,y)=>(w[y]-g.wi[y])-(w[x]-g.wi[x]))[0];if(q&&g.po[q]>0&&a.n<C){g.po[q]--;a.k=q.toUpperCase();a.n++;a.cd=.05}}}}
 else if(s.t=='win'){const c=g.cars[0];if(LOW[a.k]){if(g.wi[LOW[a.k]]<32){g.wi[LOW[a.k]]++;put(a);a.cd=.05}}
  else if(c&&Math.abs(c.x-620)<8&&covers(g.wi,c.o)){a.job+=dt;if(a.job>=(g.lv.reg?S.reg2:S.reg)){a.job=0;CK.forEach(k=>g.wi[k]-=c.o[k]);g.cars.shift();g.carsOK++;sold(c,cval(c)+(g.lv.dtip?30:0),620,20)}}else a.job=0}
}
const held=(a,s)=>g.a.some(b=>b!=a&&b.role!='reg'&&(b.cpu?b.goal==s.id&&(b.i<a.i||a.goal!=s.id):b.last==s.id));
function brain(a){if(demo)return flex(a);
 a.nt=!!(P.stash&&a.role=='grill');
 const s=a.goal&&(a.goal=='counter'?{id:'counter'}:by(a.goal)),done=t=>g.st.filter(x=>x.t==t&&!x.lock).sort((x,y)=>y.done-x.done)[0],free=t=>{const l=g.st.filter(x=>x.t==t&&!x.lock),f=l.filter(x=>!held(a,x));return f.length?f:l},low=t=>free(t).sort((x,y)=>x.raw-y.raw)[0],sum=(t,k)=>g.st.filter(x=>x.t==t&&!x.lock).reduce((z,x)=>z+x[k],0),C=cap(),n=need(),lack=k=>g.stock[k]<Math.max(2,n[k]);
 const food=(t,box,raw,dn)=>{
  if(a.nt){if(a.k==dn)return'counter';if(a.k!=raw)return a.k?'counter':box;if(s&&s.id==box&&a.n<C)return box;if(s&&s.t==t&&s.done<24&&!held(a,s))return a.n<=1&&g.rem>15?box:s.id;const f=free(t).filter(x=>x.done<24);return(f.sort((x,y)=>x.raw-y.raw)[0]||low(t)).id}
  if(a.k==raw){if(s&&s.id==box&&a.n<C)return box;if(s&&s.t==t&&s.raw<24&&!held(a,s))return s.id;return low(t).id}
  if(a.k==dn){if(s&&s.t==t&&a.n<C&&(s.done>0||s.raw>0&&a.n<want()))return s.id;return'counter'}
  if(a.k)return'counter';
  if(sum(t,'done')>=want())return done(t).id;
  if(s&&s.t==t&&s.raw>0&&!held(a,s))return s.id;const m=free(t).filter(x=>x.raw>0).sort((x,y)=>y.raw-x.raw)[0];return m?m.id:box};
 if(a.role=='grill')return food('grill','patty','m','b');
 if(a.role=='fry'){if(by('f1').lock)return food('grill','patty','m','b');if(a.k=='d')return s&&s.id=='drink'&&a.n<C?'drink':'counter';if(!a.k&&!by('drink').lock&&g.stock.d<Math.max(4,n.d*.7))return'drink';
  if(a.k=='m'||(P.help||g.a[0].role=='dish'&&!g.a[0].cpu)&&(a.k=='b'||!a.k&&g.stock.p>=n.p+3&&g.stock.d>=Math.max(4,n.d*.7)&&lack('b')))return food('grill','patty','m','b');return food('fry','potato','r','p')}
 const dirty=g.st.filter(x=>x.t=='table'&&x.dirty).sort((x,y)=>dist(a,x)-dist(a,y));
 if(a.role=='dish'){if(a.k=='m'&&!P.dh)return'patty';const pile=by('sink').pile||0;if(P.dh&&!a.tr&&g.why!='席の空き'&&dirty.length<P.dd&&(P.dh==1||!pile)&&(lack('b')||P.dh==3||a.k=='m')&&sum('grill','done')<30){return food('grill','patty','m','b')}const wait=P.smart&&g.washed%5==4&&g.buff>.5;if(a.tr>0&&(!dirty.length||a.tr>=P.dish||s&&s.id=='sink'))return'sink';
  if(pile&&!wait&&(!dirty.length||s&&s.id=='sink'&&dirty.length<4))return'sink';if(!dirty.length&&wait)return'counter';
  const o=g.a.some(b=>b!=a&&b.goal==dirty[0]?.id)?dirty[1]||dirty[0]:dirty[0];return o?o.id:s&&s.id=='sink'?'sink':a.goal||'sink'}
 if(a.k)return s&&s.t!='counter'&&s.id!='counter'&&a.n<C&&(s.id=='drink'||s.done>0)?s.id:'counter';
 if(P.stash&&!a.k){const m=done('grill');if(g.stock.b<Math.max(3,n.b*.6)&&m.done>=Math.min(want(),6))return m.id}
 const c=g.q[0];if(c&&!covers(g.stock,c.o)){if(g.stock.d<c.o.d)return'drink';if(g.stock.b<c.o.b&&done('grill').done)return done('grill').id;if(g.stock.p<c.o.p&&done('fry')?.done)return done('fry').id}
 return'counter'}
const solid=(x,y)=>x<18||x>982||y<98||y>552||x>486&&y>191&&y<248&&x<784||x>756&&y<248;
function move(a,dx,dy,sp,dt){
 const m=Math.hypot(dx,dy);a.dx=a.dy=0;if(m<.01)return;const k=Math.min(1,m);dx=dx/m*k;dy=dy/m*k;a.dx=dx;a.dy=dy;a.wob+=dt*12;
 let x=a.x+dx*sp*dt,y=a.y+dy*sp*dt;if(!solid(x,a.y))a.x=x;if(!solid(a.x,y))a.y=y;
 for(const s of g.st){const d=dist(a,s),r=s.r+13;if(d<r){const ux=(a.x-s.x)/(d||1),uy=(a.y-s.y)/(d||1),p=r-d,side=(-uy*dx+ux*dy)>=0?1:-1;let nx=a.x+ux*p,ny=a.y+uy*p;if(a.cpu&&ux*dx+uy*dy<-.6){nx+=-uy*side*sp*dt;ny+=ux*side*sp*dt}if(!solid(nx,a.y))a.x=nx;if(!solid(a.x,ny))a.y=ny}}
}
function cpu(a,dt){
 a.th-=dt;if(a.th<=0){a.goal=brain(a);a.th=[.6,.25,.08][O.lv]}
 let s=a.goal=='counter'?null:by(a.goal),tx=s?s.x+(s.sx||0):588+a.i*8,ty=s?s.y+s.sy:180;const hi=tx>485&&ty<235,lo=tx>485&&ty>235;
 const fx=tx,fy=ty;if(hi&&a.y>188){tx=466;ty=176}else if(lo&&a.y<255&&a.x<520){tx=466;ty=268}else if(lo&&a.y<205){tx=466;ty=268}else if(!hi&&!lo&&a.x>486&&a.y<205&&fy>205){tx=466;ty=180}
 const d=Math.hypot(tx-a.x,ty-a.y),end=Math.hypot(fx-a.x,fy-a.y);
 if(end>7)move(a,(tx-a.x)/Math.max(d,1),(ty-a.y)/Math.max(d,1),355/S.mv*[.7,.85,1][O.lv]*(1+.15*g.lv.staff),dt);else a.dx=a.dy=0;
 work(a,a.goal=='counter'?(atCounter(a)?{id:'counter',t:'counter'}:null):s&&dist(a,s)<54&&front(a,s)?s:null,dt)}
/* 理想の順番。その回の強化を必ず選択肢に入れ、おすすめにする */
const IDEAL=['cook','reg','tip','vip','eat','cook'];
function offers(){const n=g.upN,ok=k=>g.lv[k]<UP[k][1],o=(g.plan?g.plan.of[n]:FIX[n]).filter(ok),must=ok(IDEAL[n])?IDEAL[n]:IDEAL.find(ok);if(!demo&&must&&!o.includes(must)){if(o.length>2)o.pop();o.splice(R()*(o.length+1)|0,0,must)}const pool=Object.keys(UP).filter(k=>ok(k)&&!(net&&k=='staff')&&!o.includes(k)&&!(n<3&&k=='fryer')&&!(n<3&&(k=='vip'||k=='slow')));while(o.length<3)o.push(pool.splice(R()*pool.length|0,1)[0]);g.offers=o;g.tile=[0,0,0];const r=(demo?demo.ty=='s'?DRS:DREC:REC)[n].find(k=>o.includes(k));g.rec=!demo&&must||r||o[0];say('強化を選べます。光る床へ');ups()}
function ups(){if(demo){dbar();return}$('ups').innerHTML=g.offers?g.offers.map((k,i)=>`<div class="${k==g.rec?'rec':''}">${['左','中','右'][i]}の床<br>${UP[k][0]}${k==g.rec?'<br>おすすめ':''}</div>`).join(''):''}
function choose(k){apply(k);g.offers=null;g.upN++;say(UP[k][0]+'を強化');ups()}
function step(dt,ix,iy){
 if(g.wait>0){g.wait-=dt;if(g.wait<=0){g.wait=0;say('開店です')}return}
 g.rem-=dt;const el=360-g.rem;
 if(!g.said.m&&el>=75){g.said.m=1;g.menu=g.plan?g.plan.menu:R()<.5?'セットの日':'通常';say('本日のメニュー: '+g.menu)}
 if(!g.said.p&&el>=g.pt-5){g.said.p=1;say('もうすぐピークタイム')}
 if(!g.said.q&&g.rem<=50){g.said.q=1;say('もうすぐ閉店ラッシュ')}
 if(!g.said.r&&g.rem<=45){g.said.r=1;say('閉店ラッシュ')}
 if(g.late>0&&(g.late-=dt)<=0)say('車の受付が使えます');
 if(by('win').lock&&g.score>=S.uc){open('car');g.late=3;g.carN=4}
 if(by('f1').lock&&g.score>=S.uf){open('fry');say('ポテトが使えます')}if(by('drink').lock&&g.score>=S.ud){open('drink');say('ドリンクが使えます')}
 const iv=g.rem<=45?S.i4:el<Math.min(60,g.pt)?S.i1:el<g.pt?S.i2:el<g.pt+20?S.i3:S.i2;
 if(g.plan)replay(el);else{g.next-=dt;if(g.next<=0&&g.rem>4){const n=arrive();g.next=iv*(.5+R())*(el<60?n:1)}
 if(!g.said.g&&el>=g.gp){g.said.g=1;arrive(true)}}
 if(!g.plan&&!by('win').lock)g.carN-=dt;if(!g.plan&&g.carN<=0){g.carN=S.car*(.6+R()*.8);if(g.cars.length<(g.lv.lane?4:3)){const m=S.patcar*(g.lv.slow?1.5:1);const k=kind();g.cars.push({x:1100,o:order(R()*100<(g.menu=='セットの日'?S.set*2:S.set),k),k,pat:m,max:m,col:R()*4|0})}}
 g.cars.forEach((c,i)=>{c.x=Math.max(620+i*110,c.x-260*dt);c.pat-=dt});g.cars=g.cars.filter(c=>{if(c.pat<=0){g.lost++;return false}return true});
 g.buff=Math.max(0,g.buff-dt);g.cT-=dt;if(g.cT<=0)g.combo=0;
 for(const s of g.st)if((s.t=='grill'||s.t=='fry')&&!s.lock&&s.raw>0&&s.done<24&&(!O.near||g.a.some(a=>a.last==s.id))){s.pr+=dt*(g.buff>0?1.5:1);if(s.pr>=cookT()){s.pr=0;s.raw--;s.done++}}
 const p=g.a[0];if(net){for(const a of g.a)if(!a.off){move(a,a.ix,a.iy,355/S.mv,dt);work(a,near(a),dt)}}else if(!p.cpu){move(p,ix,iy,355/S.mv,dt);work(p,near(p),dt)}for(const a of g.a)if(a.cpu)cpu(a,dt);
 const c=g.q[0],tb=g.st.find(s=>s.t=='table'&&!s.lock&&!s.dirty&&!s.who),ready=c&&dist(c,slot(0))<28,staff=g.a.some(atCounter);let go=false;
 if(ready){const w=!tb?'席の空き':g.stock.b<c.o.b?'バーガー':g.stock.p<c.o.p?'ポテト':g.stock.d<c.o.d?'ドリンク':!staff?'会計係':'';if(w)g.block[w]=(g.block[w]||0)+dt;else go=true;g.why=w}else g.why='';
 if(go){g.serve+=dt;if(g.serve>=(g.lv.reg?S.reg2:S.reg)){g.serve=0;g.q.shift();for(const k in g.stock)g.stock[k]-=c.o[k];g.served++;sold(c,val(c),c.x,235);c.st='sit';c.tb=tb;tb.who=c;c.e=g.lv.eat?S.eat2:S.eat}}else g.serve=0;
 g.q.forEach((c,i)=>{if(!(i==0&&go))c.pat-=dt;if(c.pat<=0){c.st='out';g.lost++}});g.q=g.q.filter(c=>c.st=='q');
 for(const c of g.c){const i=g.q.indexOf(c),t=c.st=='q'?slot(i):c.st=='sit'?{x:c.tb.x,y:c.tb.y-12}:{x:1060,y:315},d=dist(c,t),v=.8*355/S.mv*dt;
  if(d>v){c.x+=(t.x-c.x)/d*v;c.y+=(t.y-c.y)/d*v}else{c.x=t.x;c.y=t.y;if(c.st=='out')c.gone=1;if(c.st=='sit'){c.e-=dt;c.eat=1;if(c.e<=0){c.st='out';c.eat=0;c.tb.who=null;c.tb.dirty=true;pts(g.lv.tip?S.tip+20:S.tip,c.x,c.y-20)}}}}
 g.c=g.c.filter(c=>!c.gone);
 if(!g.offers&&g.upN<6&&g.score+(g.base||0)>=UPT[g.upN])offers();
 if(g.offers){if(O.auto)choose(g.rec);else for(let i=0;i<3;i++){if((net?g.a.filter(a=>!a.off):[p]).some(q=>Math.hypot(q.x-(110+i*90),q.y-250)<34)){g.tile[i]+=dt;if(g.tile[i]>.9){choose(g.offers[i]);break}}else g.tile[i]=0}}
 g.fx.forEach(f=>{f.t-=dt;f.y-=25*dt});g.fx=g.fx.filter(f=>f.t>0);
 g.toastT-=dt;if(g.toastT<=0)$('toast').hidden=true;
 g.advT-=dt;if(g.advT<=0){g.advT=.4;g.adv=advice()}
 if(g.rem<=0)finish()}
function advice(){
 if(!O.coach)return'';const p=g.a[0],n=need(),ds=g.st.filter(s=>s.t=='table'&&s.dirty).length,sum=(t,k)=>g.st.filter(x=>x.t==t&&!x.lock).reduce((z,x)=>z+x[k],0);
 if(p.k=='m'||p.k=='r'){const L=g.st.filter(x=>x.t==(p.k=='m'?'grill':'fry')&&!x.lock),at=L.find(x=>x.id==p.last);if(at&&at.raw>=20)return p.n<=2?'材料が残りわずか。補充に戻る':'材料を持ったまま焼いて積み置き';return p.k=='m'?'グリルに乗せる':'フライヤーに入れる'}if(LOW[p.k])return'車窓口に置く';if(p.k&&p.n>=want())return'カウンターに置く';
 const pile=by('sink').pile||0,left=5-g.washed%5;if(p.tr>=8||p.tr&&!ds)return'シンクに皿を置く';if(p.role=='dish'&&pile&&!ds&&g.why!='席の空き')return left==1?(g.buff>1?'加速中。最後の1枚は残して待つ':'あと1枚洗えば加速'):`あと${left}枚で加速。1枚残して待つのも手`;if(g.why=='席の空き'||ds>=4)return'席が詰まり気味。皿を下げる';if(g.why=='会計係')return'カウンターの黄色い枠に立って会計';
 if(p.k&&p.n<want()&&(p.k=='b'&&sum('grill','raw')||p.k=='p'&&sum('fry','raw')))return want()+'個たまるまでそばで焼く';if(p.k)return'カウンターに置く';
 for(const [k,t,nm,bx] of[['b','grill','バーガー','パティを取ってグリルへ'],['p','fry','ポテト','生ポテトを取って揚げる']])if(g.stock[k]<n[k])return sum(t,'done')?`完成した${nm}を運ぶ`:sum(t,'raw')<3?bx:`${nm}の調理台のそばに立つ`;
 if(g.stock.d<n.d)return'ドリンクを補充';
 return{grill:sum('grill','raw')<1?'パティを取ってグリルへ':'グリルのそばで焼く',fry:by('f1').lock?'今はバーガーを手伝う':sum('fry','raw')<1?'生ポテトを取って揚げる':'フライヤーのそばで揚げる',reg:'カウンターの黄色い枠で会計',dish:ds?'皿を下げる':'次の皿を待つ'}[p.role]}
/* 役割を固定しないCPU */
const X0={rb:8,rp:5,rd:6,tb:26,tp:16,cook:5,fry:4.5,load:5,col:9,drink:6,clean:7,seat:2.5,wash:4,cash:14,cash0:3,pack:12,wt:.45,stick:1.35,maxtr:6,min:6,crit:12,carmin:9,car:1,end:14,buff:1.5,minw:4,big:12,min0:3,early:45,soon:.6,vq:.5,low:1.5,wfs:2,ncar:2.5,pst:0,cw:1,win:12,cthr:560,ld:0,eb:0,sv:5,nb:1,av:5,rl:0,pd:1,fc:1,mf:1,pf:1,pc:0,sp:0,spw:.35,rf:1,gx:.5,gy:.5},XF={...X0,...{"rb":1.763334363669081,"rp":3.6360339164248456,"rd":14.350938091146858,"tb":43.31746336356675,"tp":18.514256410758712,"cook":8.893616646507862,"fry":7.00956064782232,"load":6.0234602910438095,"col":25.62761707117285,"drink":6.9872574191166015,"clean":5.27002727935463,"seat":2.612863062532199,"wash":7.963960871513475,"cash":17.908210295526978,"cash0":0.043163192778168796,"pack":10.42512197941105,"wt":2.0027430733206533,"stick":3.487196535131338,"maxtr":9.134731192104919,"min":11.441356207141846,"crit":1.260650850716664,"carmin":3.0399867050106897,"car":1,"end":20.337129078541988,"buff":1.6546836678324266,"minw":7.45978806151545,"big":24.418359965948,"min0":4.56235599337047,"early":63.26782820763398,"soon":0.29960822639868984,"vq":1.0172521483299843,"low":1.5155710623727006,"wfs":0.31665219423957863,"ncar":3,"pst":0.016371434797605795,"cw":0.9635936787033649,"win":16.874113042347783,"cthr":779.9786748278356,"ld":2,"eb":1.185071889199621,"sv":5,"nb":1,"av":5,"rl":0,"pd":1,"fc":0.5546686880495351,"mf":1,"pf":1,"pc":0,"sp":0,"spw":0.24390427391139455,"rf":1,"gx":0.22791555802729124,"gy":0.3111414542389433}},XS={...X0,...{"rb":3.3299032565244886,"rp":5.950799817207629,"rd":9.018238523117528,"tb":36.944478974440344,"tp":12.864141293632814,"cook":15.537368060648912,"fry":4.098663748373722,"load":10.954808062617737,"col":17.98759071413171,"drink":4.139522811428326,"clean":9.59215396347155,"seat":2.310688806475926,"wash":3.4751265979695973,"cash":8.183914177566983,"cash0":0.14110655734531824,"pack":22.314481168338407,"wt":0.9381311130597404,"stick":1.6491737647411333,"maxtr":9.623974990159603,"min":8.794328614009572,"crit":2.27841273694995,"carmin":2.1829407546150237,"car":1,"end":13.056536846425939,"buff":4.353006498730608,"minw":15.492286937832128,"big":22.08773439373047,"min0":3.6368414480239153,"early":44.94142110636982,"soon":0.6901794147448331,"vq":0.8498013886505048,"low":1.1384246771675857,"wfs":0.5399020375888173,"ncar":3,"pst":0.24012727436248898,"cw":2.3039276432079254,"win":18.11352781689139,"cthr":1410.907245996027,"ld":2,"eb":1.2478832564867395,"sv":5,"nb":1,"av":5,"rl":1,"pd":1,"fc":0.38597142873334334,"mf":1,"pf":1,"pc":1,"sp":1,"spw":0.1398423126386186,"rf":1,"gx":0.7564982460658418,"gy":0.5726008585201035}},XN={...X0,...{"rb":3.0608814701655014,"rp":7.77770548350073,"rd":15.526067125681761,"tb":27.093306477855265,"tp":11.100407823409576,"cook":13.740529384991081,"fry":4.62959908972471,"load":10.954808062617737,"col":17.989847192531695,"drink":4.139522811428326,"clean":9.59215396347155,"seat":2.4019748002700756,"wash":2.6458388423668358,"cash":8.183914177566983,"cash0":0.11786257254611035,"pack":16.92654219364265,"wt":0.9978326265427016,"stick":1.6491737647411333,"maxtr":9.623974990159603,"min":9.814260655718101,"crit":2.2518872535389245,"carmin":1.6668229551056526,"car":1,"end":26.78550085889642,"buff":3.7950514446704435,"minw":15.260522911370945,"big":22.622362916834618,"min0":5.329931145229126,"early":63.42231523712135,"soon":0.5548617112145212,"vq":0.49673144510239475,"low":1.6525378560654134,"wfs":0.5399020375888173,"ncar":3,"pst":0.24012727436248898,"cw":2.3039276432079254,"win":18.11352781689139,"cthr":1410.907245996027,"ld":2,"eb":1.2478832564867395,"sv":5,"nb":1,"av":5,"rl":1,"pd":1,"fc":0.3524141541137568,"mf":1,"pf":1,"pc":1,"sp":1,"spw":0.1398423126386186,"rf":1,"gx":0.766908914443378,"gy":0.5726008585201035}};let X=XS;
const SPD=()=>355/S.mv*(1+.15*g.lv.staff);
function trav(a,x,y){const z=(X_,Y_)=>X_>486?(Y_<215?1:2):0,p=z(a.x,a.y),q=z(x,y),d=(ax,ay,bx,by)=>Math.hypot(ax-bx,ay-by);let L;if(p==q)L=d(a.x,a.y,x,y);else{const g1=[0,[466,176],[466,268]];let cx=a.x,cy=a.y;L=0;if(p){L+=d(cx,cy,...g1[p]);[cx,cy]=g1[p]}if(q){L+=d(cx,cy,...g1[q]);[cx,cy]=g1[q]}L+=d(cx,cy,x,y)}return L/SPD()}
function flex(a){
 const n=need(),el=360-g.rem,s=a.goal&&a.goal!='counter'?by(a.goal):null,C=cap(),ot=g.a.filter(b=>b!=a),cl=id=>ot.some(b=>b.goal==id),at=t=>trav(a,t.x+(t.sx||0),t.y+t.sy);
 const cs=X.car?g.cars.slice(0,Math.max(1,Math.round(X.ncar))).filter(c=>c.pat>X.carmin&&cval(c)>=X.cthr):[],w={b:0,p:0,d:0};cs.forEach(c=>{for(const k in w)w[k]+=c.o[k]});
 const lk={},pn={};let packN=0,grabN=0;for(const k of CK){const K=k.toUpperCase(),done=g.wi[k]+g.po[k]+hold(K);pn[k]=Math.min(g.pk[k],Math.max(0,w[k]-done));packN+=pn[k];grabN+=Math.min(g.po[k],Math.max(0,w[k]-g.wi[k]-hold(K)));lk[k]=Math.max(0,Math.round(w[k]+(by(k=='b'?'g1':k=='p'?'f1':'drink').lock?0:X.pst))-done-g.pk[k]-ot.reduce((t,b)=>t+(b.k==k&&b.goal=='pack'?b.n:0),0))}
 const fc=g.cars[0],front=fc&&covers(g.wi,fc.o);
 const h=g.q[0],hs=h&&covers(g.stock,h.o),fs=g.st.filter(t=>t.t=='table'&&!t.lock&&!t.dirty&&!t.who).length,dirty=g.st.filter(t=>t.t=='table'&&t.dirty);
 const inc={};for(const k of 'bpd')inc[k]=g.stock[k]+ot.reduce((t,b)=>t+(b.k==k&&b.goal!='pack'?b.n:0),0);
 const gr=g.st.filter(t=>t.t=='grill'&&!t.lock),fr=g.st.filter(t=>t.t=='fry'&&!t.lock),sum=(L,k)=>L.reduce((z,t)=>z+t[k],0);
 const MIN=el<X.early?X.min0:X.min;a.nt=true;const stay=id=>s&&s.id==id;
 if(LOW[a.k]){const k=LOW[a.k];return stay('pack')&&(packN>0||g.po[k]>0&&a.n<C)?'pack':'win'}
 const role=X.rl&&!by('f1').lock?['M','P','F','F'][a.i]:'',ck=id=>ot.some(b=>b.goal==id&&b.nt);
 if(role=='P'&&a.k=='m')return gr.find(t=>stay(t.id)&&t.raw<24)?a.goal:gr.find(t=>t.raw<14&&at(t)<1.5)?.id||'potato';if(role=='M'&&a.k=='r')return'patty';
 if(a.k=='m'||a.k=='r'){const m=a.k=='m',bx=m?'patty':'potato',L=m?gr:fr,kk=m?'b':'p';if(!L.length)return bx;
  const tot=g.stock[kk]+sum(L,'done')+ot.reduce((t,b)=>t+(b.k==kk?b.n:0),0),gp=(n[kk]+X.cw*lk[kk]+(m?X.tb:X.tp)*Math.min(1,g.rem/70)-tot)/14,hs0=h&&h.o[kk]>g.stock[kk],more=g.rem>X.end&&(role=='M'&&m||!hs0&&gp>(m?X.gx:X.gy)),room=L.filter(t=>!ck(t.id)&&t.done<24).reduce((z,t)=>Math.max(z,24-t.raw),0);
  if(stay(bx)&&a.n<Math.min(C,X.big,more?99:Math.max(1,room)))return bx;if(L.every(t=>t.done>=24||t.raw>=24&&hs0)&&role!='M')return L.find(t=>t.raw<24&&t.done<24)?.id||(at(by('t2'))<at(by('t1'))?'t2':'t1');
  if(s&&L.includes(s)&&s.done<24&&!ot.some(b=>b.goal==s.id&&b.nt&&b.i<a.i))return a.n<=X.rf&&more&&!ot.some(b=>b.goal==bx)?bx:s.id;
  return L.slice().sort((p,q)=>(ck(p.id)?9:0)+(p.done>=24?6:0)+p.raw/4+at(p)-(ck(q.id)?9:0)-(q.done>=24?6:0)-q.raw/4-at(q))[0].id}
 if(a.k){const k=a.k;
  if(s&&(s.id=='drink'||s.done>0||s.raw>0&&a.n<(ck(s.id)?(h&&h.o[k]>g.stock[k]?h.o[k]-g.stock[k]:0):h&&h.o[k]>g.stock[k]?Math.min(MIN,Math.max(X.min0,h.o[k])):MIN)&&h&&g.rem>X.end)&&a.n<C&&s.t!='pack'&&(s.id!='drink'||a.n<Math.min(C,Math.max(X.minw,n.d+lk.d+X.rd-inc.d)))){a.nt=false;return s.id}
  const short=h&&h.o[k]>g.stock[k]&&h.pat>1;if(lk[k]>0&&!short){if(a.goal!='pack')a.lim=lk[k];else if(a.lim<=0)return'counter';return'pack'}if(stay('pack')&&a.lim>0&&!short)return'pack';return'counter'}
 const pre=g.buffs<X.nb&&X.eb>0,left5=5-g.washed%5,pl0=by('sink').pile||0,trs=g.a.reduce((t,b)=>t+b.tr,0),ready5=pre&&g.served>=X.sv&&dirty.length+pl0+trs>=Math.min(left5,X.av);
 if(ready5&&a.tr>0&&a.tr+pl0>=Math.min(left5,X.av))return'sink';
 if(a.tr>0){const d=dirty.filter(t=>!cl(t.id)).sort((p,q)=>at(p)-at(q))[0];if(d&&a.tr<X.maxtr&&(at(d)<2.2||fs<2)&&!stay('sink'))return d.id;return'sink'}
 const rl=role;
 const okT=(id,nt)=>!rl?true:rl=='M'?id=='patty':rl=='P'?id=='potato'||id[0]=='f'||id=='drink'&&X.pd>0||id=='counter'&&X.pc>0:!(id=='potato'||id[0]=='f'&&id!='f0'||id=='drink'&&X.pd>1||X.fc<=0&&(id=='patty'||id[0]=='g'&&nt));
 const cand=[],add=(id,v,x,y,nt=true)=>{if(v<=0||!okT(id,nt))return;if(rl=='F'&&X.sp){const hall=id[0]=='s';if(a.i==2&&hall||a.i==3&&!hall)v*=X.spw}const t=trav(a,x,y);v/=1+t*X.wt;if(a.goal==id)v*=X.stick;cand.push([v,id,nt])},ad=(t,v,nt)=>add(t.id,v,t.x+(t.sx||0),t.y+t.sy,nt);
 const late=g.rem<X.end;
 const cash=ot.some(b=>b.goal=='counter'&&!b.tr&&(!b.k||b.n>8));
 if(!cash)add('counter',hs&&fs>0?X.cash*(1-X.vq+X.vq*val(h)/300)*(h.pat<6?X.low:1):hs&&g.c.some(c=>c.st=='out'&&0)?X.cash*X.soon:h?X.cash0:X.cash0*.4,588+a.i*8,180);
 if(!cl("win")&&front&&cval(fc)>=X.cthr)ad(by('win'),X.win*(.5+cval(fc)/600));
 if(!cl('pack')&&!ot.some(b=>LOW[b.k]&&b.goal=='pack')&&packN+grabN>0)ad(by('pack'),X.pack*(.4+Math.min(1,(packN+grabN)/6)));
 for(const [k,L,bx,T,Rk,W] of[['b',gr,'patty',X.tb,X.rb,X.cook],['p',fr,'potato',X.tp,X.rp,X.fry]]){if(!L.length)continue;
  const carry=ot.reduce((t,b)=>t+(b.k==k?b.n:0),0),tot=g.stock[k]+carry+sum(L,'done'),dem=n[k]+X.cw*lk[k],gap=Math.max(rl=='M'&&k=='b'&&!late?.25:rl=='P'&&k=='p'&&!late&&!X.pc?.12:0,Math.min(1.5,(dem+T*Math.min(1,g.rem/70)-tot)/14)),sh=Math.max(0,Math.min(1.5,(n[k]+X.cw*lk[k]+Rk-inc[k])/8));
  for(const t of L){const c=ck(t.id);if(t.done>0&&!ot.some(b=>b.goal==t.id&&!b.nt)){const cr=h&&h.o[k]>inc[k];if(t.done>=MIN||cr||late)ad(t,(X.col*sh*Math.min(1,t.done/MIN)+(cr?X.crit:0)),false)}
   if(!c&&t.raw>0&&t.done<24)ad(t,W*gap*(g.buff>0?X.buff:1)*(rl=='F'?X.fc:1),true)}
  const raw=L.filter(t=>!ck(t.id)).reduce((z,t)=>z+t.raw,0),box=by(bx);const ldr=ot.filter(b=>b.goal==bx||b.k==box.k).length,emp=L.filter(t=>t.raw<1&&!ot.some(b=>b.goal==t.id&&b.k==box.k)).length,Mk=rl=='M'&&k=='b';if(Mk&&!late)add(bx,9,box.x,box.y+box.sy);else if(!late&&(ldr<1&&(raw<2||L.some(t=>t.raw<1&&!ck(t.id)))||(X.ld>1||X.ld==1&&by('f1').lock)&&ldr<Math.min(2,emp)))ad(box,X.load*gap*(rl=='F'?X.fc:1))}
 const dr=by('drink');if(!dr.lock&&!cl('drink')&&!ot.some(b=>b.k=='d')){const sh=Math.max(0,Math.min(1.5,(n.d+lk.d+X.rd-inc.d)/6));ad(dr,X.drink*sh+(h&&h.o.d>inc.d?X.crit:0),false)}
 for(const t of dirty)if(!cl(t.id)&&!ot.some(b=>b.tr>0&&b.goal&&b.goal[0]=='s'&&b.goal!='sink'&&dirty.length<4))ad(t,(ready5?X.eb:1)*X.clean*(dirty.length/4)*(fs<X.wfs?X.seat:1));
 const pile=by('sink').pile||0;if(pile&&!cl('sink'))ad(by('sink'),(pre&&g.served>=X.sv&&pile>=Math.min(left5,X.av)?X.eb:1)*X.wash*Math.min(1.4,.5+pile/8)*(g.buff>4?.7:1));
 cand.sort((p,q)=>q[0]-p[0]);const c=cand[0];if(!c){if(rl=='M')return'patty';if(rl=='P')return'f1';return a.goal&&okT(a.goal,true)?a.goal:'counter'}a.nt=c[2];return c[1]}
/* ---- 描画 ---- */
const cv=$('cv'),x=cv.getContext('2d');let W=1,H=1,D=1;
const cs=new ResizeObserver(()=>{D=Math.min(2,devicePixelRatio||1);W=$('stage').clientWidth;H=$('stage').clientHeight;cv.width=W*D;cv.height=H*D;if(g&&!run)draw()});cs.observe($('stage'));
const rr=(X,Y,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()},ci=(X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()},el=(X,Y,a,b,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fill()};
const tx=(s,X,Y,z,c,al='center')=>{x.font=`800 ${z}px "M PLUS Rounded 1c",sans-serif`;x.textAlign=al;x.fillStyle=c;x.fillText(s,X,Y)};
function item(k,X,Y,s=1){x.save();x.translate(X,Y);x.scale(s,s);
 if(k=='b'){rr(-9,1,18,6,3,'#d98a35');rr(-10,-2,20,4,2,'#6b2f1a');rr(-10,-4,20,3,1,'#5fae3c');x.fillStyle='#eda348';x.beginPath();x.arc(0,-4,9,Math.PI,0);x.fill()}
 if(k=='m'){el(0,0,10,6,'#a8392c');el(0,-2,10,6,'#d95f4b')}
 if(k=='p'){for(let i=0;i<5;i++)rr(-8+i*3.4,-11+i%2*3,3,14,1,'#ffd34d');rr(-9,-2,18,11,2,'#d9281c')}
 if(k=='r'){el(0,0,9,7,'#b8843f');el(-2,-2,6,4,'#d6a45c')}
 if(k=='d'){rr(1,-14,2,8,1,'#fff');rr(-7,-7,14,16,3,'#2f86c9');rr(-8,-8,16,4,2,'#fff')}
 if(LOW[k]){rr(-11,-10,22,22,3,'#d9ab6b');rr(-11,-10,22,5,2,'#f0cd96');item(LOW[k],0,4,.62)}
 if(k=='t'){rr(-11,-3,22,7,3,'#8b4a26');rr(-11,-5,22,6,3,'#c27a45')}x.restore()}
let floor=null;
function bg(){const c=document.createElement('canvas');c.width=2400;c.height=1360;const m=x2=>x2,t=c.getContext('2d');t.scale(2,2);t.translate(100,100);
 const f=(X,Y,w,h,k)=>{t.fillStyle=k;t.fillRect(X,Y,w,h)},chk=(X,Y,w,h,a,b)=>{for(let i=0;i<w/30;i++)for(let j=0;j<h/30;j++)f(X+i*30,Y+j*30,Math.min(30,w-i*30),Math.min(30,h-j*30),(i+j)%2?a:b)};
 f(-100,-100,1200,680,'#6a9a4c');f(-100,-88,1200,76,'#4b4f5c');for(let i=-90;i<1100;i+=60)f(i,-14,32,4,'#ffd34d');
 f(0,0,1000,570,'#e9e2cf');chk(0,60,490,180,'#ffe08a','#fff3cd');chk(0,240,490,90,'#ffe9a8','#fff8e0');chk(0,330,130,240,'#a9cdea','#e6f1f8');chk(130,330,360,240,'#f7b9a8','#fdeae2');chk(490,60,280,150,'#b5dfb6','#eaf6e6');
 for(let j=0;j<11;j++)for(let i=0;i<9;i++)f(490+i*60-(j%2)*0,235+j*31,59,30,(i*3+j*5)%4?'#c98a50':'#bd7d44');
 f(770,40,230,195,'#d9c59a');for(let i=0;i<6;i++){t.fillStyle='#3f7a35';t.beginPath();t.arc(800+i*36,90+(i%2)*60,20,0,7);t.fill();t.fillStyle='#62a34c';t.beginPath();t.arc(794+i*36,82+(i%2)*60,12,0,7);t.fill()}
 f(0,0,1000,44,'#ffc928');for(let i=0;i<34;i++)f(i*30,34,15,12,i%2?'#c8291e':'#fff8e6');f(0,0,12,570,'#2f8f64');f(0,560,1000,10,'#8b4a26');f(988,40,12,210,'#8b4a26');f(988,345,12,220,'#8b4a26');
 f(490,340,498,205,'rgba(120,30,20,.18)');floor=c}
function label(s,X,Y){x.font='800 12px "M PLUS Rounded 1c",sans-serif';const w=x.measureText(s).width+10;rr(X-w/2,Y-11,w,16,6,'#3a1710');tx(s,X,Y+1,12,'#fff')}
function person(o,cl,opt={}){const b=o.moving?Math.sin(o.wob)*2:0,X=o.x,Y=o.y+b;el(X,o.y+14,13,5,'rgba(40,15,5,.28)');rr(X-11,Y-6,22,20,9,cl);
 if(opt.staff){rr(X-7,Y,14,13,4,'#fff');ci(X,Y-13,12,'#ffd9b5');rr(X-11,Y-28,22,10,4,'#fff');rr(X-11,Y-20,22,4,1,cl)}else{ci(X-8,Y-23,5,cl);ci(X+8,Y-23,5,cl);ci(X,Y-13,12.5,cl);el(X,Y-9,7,5,'#fff3dd')}
 ci(X-4,Y-13,1.7,'#3a1710');ci(X+4,Y-13,1.7,'#3a1710');x.strokeStyle='#3a1710';x.lineWidth=1.3;x.beginPath();x.arc(X,Y-10,2.6,.3,2.8);x.stroke()}
const CC=['#8fb7dc','#e7a3b4','#b99ad6','#d9a566','#87bfa3'];
function badge(k,n,X,Y,c='#fff8e6'){rr(X-19,Y-10,38,20,8,c);item(k,X-9,Y,.65);tx(n,X+9,Y+5,13,'#3a1710')}
function draw(){
 if(!g)return;if(!floor)bg();const fit=Math.min(W/1040,H/712);let z=follow&&!(demo&&demo.cam=='all')?Math.max(fit,Math.min(1,H/560,Math.max(.72,W/760))):fit,p=demo&&demo.cam!='all'?g.a[demo.cam]:g.a[net?net.me:0];
 const cl=(v,lo,hi,v2)=>hi<lo?(lo+hi)/2:Math.max(lo,Math.min(hi,v)),vw=W/z/2,vh=H/z/2,cx=cl(p.x,-20+vw,1020-vw),cy=cl(p.y,-128+vh,580-vh);
 x.setTransform(D,0,0,D,0,0);x.fillStyle='#6a9a4c';x.fillRect(0,0,W,H);x.setTransform(D*z,0,0,D*z,D*(W/2-cx*z),D*(H/2-cy*z));x.drawImage(floor,-100,-100,1200,680);
 for(const c of g.cars){const k=['#2f7fd0','#f0b41d','#7b4fc0','#e5392b'][c.col];rr(c.x-42,-66,84,34,12,k);rr(c.x-22,-60,40,22,7,'#cfe9f5');ci(c.x-26,-32,8,'#2b2320');ci(c.x+26,-32,8,'#2b2320');rr(c.x-40,-76,80*Math.max(0,c.pat/c.max),5,2,c.pat/c.max<.3?'#ff5a3c':'#fff');const ks=Object.keys(c.o).filter(k=>c.o[k]),w=ks.length*33+4;rr(c.x-w/2,-119,w,27,8,'#fff8e6');ks.forEach((k,i)=>{const X=c.x-w/2+13+i*33;item(k,X,-104,.75);tx(c.o[k],X+15,-99,17,'#3a1710')});if(c.k=='vip')crown(c.x,-52)}
 for(let i=0;i<3;i++){const X=110+i*90,on=g.offers,rec=on&&on[i]==g.rec;if(rec){const q=3+2*Math.sin(performance.now()/220);x.globalAlpha=.55;rr(X-28-q,222-q,56+2*q,56+2*q,12,'#ffd400');x.globalAlpha=1}rr(X-28,222,56,56,10,!on?'#ddd6c6':rec?'#8c5a00':'#fff');rr(X-23,227,46,46,8,!on?'#ece6d8':rec?'#ffd400':'#d3dbe4');if(on){x.save();x.beginPath();x.rect(X-23,273-46*Math.min(1,g.tile[i]/.9),46,46);x.clip();rr(X-23,227,46,46,8,'#ff7a1c');x.restore();tx(['左','中','右'][i],X,257,18,'#3a1710');if(rec)label('おすすめ',X,293)}}
 rr(500,168,270,24,6,'rgba(58,23,16,.22)');rr(580,168,40,28,5,'#ffd400');rr(583,171,34,22,3,'#4a2a20');tx('会計',600,186,12,'#ffd400');for(const s of g.st)station(s);
 const all=[...g.c.map(c=>({y:c.y,f:()=>cust(c)})),...g.a.filter(a=>!a.off).map(a=>({y:a.y,f:()=>staff(a)})),{y:236,f:counter}].sort((a,b)=>a.y-b.y);all.forEach(o=>o.f());
 g.st.forEach(s=>{if(s.t=='grill'||s.t=='fry'){if(!s.lock){if(s.done)for(let i=0;i<Math.min(8,s.done);i++)item(s.t=='fry'?'p':'b',s.x+30,s.y+4-i*5,.55);if(s.done)badge(s.t=='fry'?'p':'b',s.done,s.x+20,s.y-34,'#ffd84d');if(s.raw)badge(s.t=='fry'?'r':'m',s.raw,s.x-20,s.y-34)}}});
 g.fx.forEach(f=>{x.globalAlpha=Math.min(1,f.t*2);x.lineWidth=4;x.strokeStyle='#fff';x.lineJoin='round';x.font='800 18px "M PLUS Rounded 1c",sans-serif';x.textAlign='center';x.strokeText(f.s,f.x,f.y);tx(f.s,f.x,f.y,18,'#a51c12');x.globalAlpha=1});
 if(g.wait>0){x.setTransform(D,0,0,D,0,0);x.fillStyle='rgba(40,15,5,.45)';x.fillRect(0,0,W,H);const f=g.wait%1||1,z=110+50*f;x.lineJoin='round';x.lineWidth=14;x.strokeStyle='#a51c12';x.textAlign='center';x.font=`800 ${z}px "M PLUS Rounded 1c",sans-serif`;x.strokeText(Math.ceil(g.wait),W/2,H/2+z*.35);tx(Math.ceil(g.wait),W/2,H/2+z*.35,z,'#ffd400');tx('まもなく開店',W/2,H/2-95,22,'#fff')}
 if(joy&&!demo){x.setTransform(D,0,0,D,0,0);x.globalAlpha=.35;ci(joy.x,joy.y,46,'#fff');x.globalAlpha=.8;const m=Math.min(1,46/(Math.hypot(joy.dx,joy.dy)||1));ci(joy.x+joy.dx*m,joy.y+joy.dy*m,20,'#ffc928');x.globalAlpha=1}}
function crown(X,Y){x.fillStyle='#ffc928';x.strokeStyle='#8c5a00';x.lineWidth=1;x.beginPath();x.moveTo(X-9,Y);x.lineTo(X-10,Y-10);x.lineTo(X-4,Y-5);x.lineTo(X,Y-12);x.lineTo(X+4,Y-5);x.lineTo(X+10,Y-10);x.lineTo(X+9,Y);x.closePath();x.fill();x.stroke()}
function station(s){const X=s.x,Y=s.y;
 if(s.t=='table'){el(X+3,Y+6,25,22,'rgba(40,15,5,.25)');ci(X,Y,23,s.lock?'#a98d78':'#a51c12');ci(X,Y-2,20,s.lock?'#bba594':'#ffc928');if(s.lock)tx('未解放',X,Y+3,11,'#5b4335');else if(s.dirty){item('t',X,Y,1);ci(X-9,Y-8,2,'#8b4a26');ci(X+10,Y+7,2,'#8b4a26')}return}
 if(PAD[s.t]){const y=s.sy>0?Y+27:Y-60;rr(X-28,y,56,30,5,s.lock?'rgba(58,23,16,.25)':'#ffd400');rr(X-25,y+3,50,24,3,s.lock?'rgba(58,23,16,.25)':'#4a2a20')}else if(s.sy>0)rr(X-20,Y+30,40,20,4,'rgba(58,23,16,.35)');else if(s.t!='trash')rr(X-20,Y-50,40,20,4,'rgba(58,23,16,.35)');
 x.globalAlpha=s.lock?.45:1;el(X+4,Y+20,30,9,'rgba(40,15,5,.25)');
 if(s.t=='grill'){rr(X-28,Y-22,56,44,6,'#8d9298');rr(X-28,Y-22,56,30,6,'#c9ced2');rr(X-23,Y-18,46,22,3,'#3b3a3c');for(let i=0;i<Math.min(4,s.raw);i++)item('m',X-15+i*10,Y-7,.5)}
 if(s.t=='fry'){rr(X-26,Y-22,52,44,6,'#8d9298');rr(X-26,Y-22,52,30,6,'#d5dade');rr(X-21,Y-18,42,22,4,'#c98a1a');rr(X-18,Y-15,36,16,3,s.raw?'#ffd34d':'#e5a92c')}
 if(s.t=='box'){const d=s.k=='d';rr(X-26,Y-(d?34:18),52,d?56:38,6,d?'#1f6da8':'#8b4a26');rr(X-22,Y-(d?30:15),44,d?24:26,4,d?'#d6eefb':'#5f2f17');for(let i=0;i<3;i++){item(s.k,X-13+i*13,Y-(d?16:8),.7);if(!d)item(s.k,X-13+i*13,Y+3,.7)}}
 if(s.t=='sink'){rr(X-32,Y-18,64,38,6,'#9fb4bf');rr(X-26,Y-13,52,24,8,'#5bb4dc');el(X-8,Y-3,10,4,'#d9f3ff');rr(X-3,Y+8,6,12,2,'#6d7f89');for(let i=0;i<Math.min(6,s.pile||0);i++)item('t',X+18,Y-6-i*5,.7);if(s.pile)badge('t',s.pile,X+20,Y-46)}
 if(s.t=='pack'){rr(X-34,Y-16,68,38,5,'#b57842');rr(X-34,Y-16,68,24,5,'#dca566');shelf(g.pk,X,Y+3,0);shelf(g.po,X,Y-26,1)}
 if(s.t=='win'){rr(X-30,Y-34,60,56,5,'#c8291e');rr(X-24,Y-28,48,26,3,'#cfe9f5');rr(X-30,Y+2,60,8,2,'#fff8e6');shelf(g.wi,X,Y-26,1)}
 if(s.t=='trash'){rr(X-13,Y-14,26,32,5,'#4c7a63');rr(X-15,Y-18,30,8,4,'#6da388')}
 x.globalAlpha=1;if((s.t=='grill'||s.t=='fry')&&s.raw&&!s.lock){rr(X-22,Y+11,44,6,3,'#3a1710');rr(X-22,Y+11,44*Math.min(1,s.pr/cookT()),6,3,g.buff>0?'#6ce0ff':'#ffc928')}
 label(s.lock?s.n+' 未解放':s.n,X,Y+(s.sy<0?32:30))}
function shelf(o,X,Y,up){CK.forEach((k,i)=>{if(!o[k])return;const x0=X-24+i*24;rr(x0-11,Y-10,22,22,4,'#fff8e6');item(up?k.toUpperCase():k,x0-3,Y-1,.5);tx(o[k],x0+4,Y+11,11,'#3a1710')})}
function counter(){rr(500,205,270,34,8,'#b8860f');rr(500,196,270,26,8,'#ffc928');let i=0;for(const k in g.stock){const X=600+i*62;rr(X-25,190,50,26,6,'#fff8e6');item(k,X-11,204,.85);tx(g.stock[k],X+11,209,15,'#3a1710');i++}rr(516,186,38,24,4,'#3a1710');if(g.serve>0)rr(519,196,32*g.serve/(g.lv.reg?S.reg2:S.reg),6,2,'#8bf08b');label('カウンター',635,236)}
function cust(c){const o=c;o.wob=(o.wob||0)+.2;o.moving=c.st!='q'||false;if(c.eat)o.moving=false;person(o,CC[c.col]);
 if(c.eat&&c.st=='sit'){item('b',c.x-9,c.y+14,.8);if(c.o.d)item('d',c.x+11,c.y+12,.6)}
 if(c.k=='vip')crown(c.x,c.y-25);if(c.k=='clk'){ci(c.x+12,c.y-26,7,'#fff');x.strokeStyle='#c8291e';x.lineWidth=2;x.beginPath();x.arc(c.x+12,c.y-26,7,0,7);x.moveTo(c.x+12,c.y-30);x.lineTo(c.x+12,c.y-26);x.lineTo(c.x+15,c.y-26);x.stroke()}
 if(c.grp&&c.st=='q')rr(c.x-6,c.y+3,12,6,2,'#2f7fd0');
 if(c.st=='q'){const f=Math.max(0,c.pat/c.max);rr(c.x-13,c.y+18,26,5,2,'#3a1710');rr(c.x-13,c.y+18,26*f,5,2,f<.3?'#ff5a3c':'#8bf08b');
  const i=g.q.indexOf(c);if(i>=0&&i<8){let j=0;for(const k in c.o)if(c.o[k]){item(k,c.x-6,c.y+33+j*17,.6);tx(c.o[k],c.x+8,c.y+38+j*17,13,'#fff');j++}}}}
function staff(a){a.moving=!!(a.dx||a.dy);if(net?a.i==net.me:!a.cpu||demo&&demo.cam===a.i){x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.ellipse(a.x,a.y+14,19,9,0,0,7);x.stroke()}person(a,COL[a.i],{staff:1});
 if(a.n){const h=Math.min(5,a.n);for(let i=0;i<h;i++)item(a.k,a.x,a.y-34-i*6,.8);tx(a.n,a.x+17,a.y-34,15,'#3a1710')}if(a.tr){for(let i=0;i<Math.min(4,a.tr);i++)item('t',a.x-17,a.y+2-i*4,.7)}
 if(a.job>0){rr(a.x-16,a.y+22,32,6,3,'#3a1710');const m={sink:S.wash,pack:S.pack,win:g.lv.reg?S.reg2:S.reg}[a.last]||S.bus;rr(a.x-16,a.y+22,32*Math.min(1,a.job/m),6,3,'#6ce0ff')}
 if(net)label(a.i==net.me?'自分':a.name,a.x,a.y+38);else if(!a.cpu)label('自分',a.x,a.y+38);else if(demo)label(dn(a.i),a.x,a.y+38)}
/* ---- 画面と操作 ---- */
const DN=['赤','青','オレンジ','紫'],dn=i=>demo&&X.rl&&g&&!by('f1').lock?['肉専門','ポテト','カウンター','ホール'][i]:DN[i];
function doing(a){const s=a.goal&&a.goal!='counter'?by(a.goal):null,mv=a.dx||a.dy;if(a.goal=='counter')return'bpd'.includes(a.k||'x')?`${NAME[a.k]}${a.n}個を運ぶ`:mv?'カウンターへ':'会計';if(!s)return'';
 return s.t=='box'?(s.id=='drink'?'ドリンクを取る':'材料を取る'):s.t=='grill'?(a.nt?'焼く':'完成品を取る'):s.t=='fry'?(a.nt?'揚げる':'完成品を取る'):s.t=='sink'?(a.tr?'皿を置く':'皿を洗う'):s.t=='table'?'皿を下げる':s.t=='pack'?(a.k&&!LOW[a.k]?'梱包台へ置く':'梱包する'):s.t=='win'?(LOW[a.k]?'窓口へ運ぶ':'車の会計'):''}
function dbar(){if(!demo)return;$('ups').innerHTML=[['all','全体','']].concat(g?g.a.map((a,i)=>[i,dn(i),doing(a)]):[]).map(b=>`<button data-c="${b[0]}" class="${String(demo.cam)==String(b[0])?'rec':''}">${b[1]}<small>${b[2]||'&nbsp;'}</small></button>`).join('')}
function dtip(){const el=360-g.rem,car=g.a.some(a=>LOW[a.k]||a.goal=='pack'||a.goal=='win');if(g.rem<=25)return'残りわずか: 焼くのをやめ、在庫を全部売る';if(X.rl&&!by('f1').lock){if(g.why=='席の空き')return'席待ち発生。ホール寄りの人が皿を下げる';if(el>=g.pt&&el<g.pt+20)return'ピーク: ポテト担当も作り置きを切らさず会計へ';return['肉専門: 24個積み、手にも材料を持って焼く。残り1個で補充','ポテト担当は、作り置きがあれば会計も手伝う','カウンター寄り: バーガーを運び、2台目のグリルも焼く','ホール寄り: 皿を下げて洗い、加速をかける'][(el/7|0)%4]}if(car)return'車: VIPなど高い車だけ対応。包んで種類ごとに窓口へ';if(g.why=='席の空き')return'席待ち発生。手の空いた人が皿を下げる';if(el<20)return'開店: 2人がパティを取り、グリル2台で同時に焼き始める';if(!g.buffs&&g.served>=5)return'5人会計したら、皿を5枚集めて最初の加速をかける';if(el<55)return'序盤: 3個ほどで先に運び、客を待たせない';if(el>=g.pt&&el<g.pt+20)return'ピーク: 積み置きを一気に運んで会計を続ける';if(g.buff>0)return'加速中: グリルとフライヤーを優先';return'役割は固定しない。近くて急ぎの仕事から動く'}
const mmss=t=>{t=Math.max(0,Math.ceil(t));return(t/60|0)+':'+String(t%60).padStart(2,'0')};let hudT=0;
function hud(){$('time').textContent=mmss(g.rem);$('sc').textContent=g.score.toLocaleString()+'点'+(g.combo?`  ${g.combo}コンボ`:'')+(g.buff>0?`  加速${Math.ceil(g.buff)}秒`:`  皿あと${5-g.washed%5}枚`);$('bar').firstChild.style.width=Math.min(100,g.score/250)+'%';const n=need();$('need').innerHTML=['b','p','d'].map(k=>`<span class="${g.stock[k]<n[k]?'ng':''}">${NAME[k]} ${g.stock[k]}/${n[k]}</span>`).join('');hist();if(demo){dbar();$('tip').innerHTML=`<span>${dtip()}</span>`}else $('tip').innerHTML=g.adv?`<span>${g.adv}</span>`:''}
function hist(){const e=$('hist');e.hidden=!g;if(!g)return;const t='強化 '+g.upN+'/6: '+(g.log.length?g.log.join(' → '):'まだなし');if(e.textContent!=t)e.textContent=t}
const keys={};let joy=null,last=0;
const KM={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=KM[e.key]||KM[e.key.toLowerCase()];if(k&&run){keys[k]=1;e.preventDefault()}if(e.key.toLowerCase()=='p'&&g&&!net&&$('start').hidden&&$('end').hidden)pause(run)});
addEventListener('keyup',e=>{const k=KM[e.key]||KM[e.key.toLowerCase()];if(k)keys[k]=0});
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();joy={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top,dx:0,dy:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(joy&&joy.id==e.pointerId){const r=cv.getBoundingClientRect();joy.dx=e.clientX-r.left-joy.x;joy.dy=e.clientY-r.top-joy.y}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(joy&&joy.id==e.pointerId)joy=null}));
function dstep(){step(1/30,0,0)}
function frame(t){if(!run)return;let dt=Math.min(.1,(t-last)/1000);last=t;
 if(demo){demo.acc+=dt*demo.sp;while(demo.acc>=1/30&&run){dstep();demo.acc-=1/30}if(run)draw();if(t-hudT>200&&g){hudT=t;hud()}if(run)requestAnimationFrame(frame);return}let ix=(keys.r||0)-(keys.l||0),iy=(keys.d||0)-(keys.u||0);if(joy&&Math.hypot(joy.dx,joy.dy)>8){ix=joy.dx/40;iy=joy.dy/40}
 while(dt>0&&run){step(Math.min(.034,dt),ix,iy);dt-=.034}draw();if(t-hudT>100){hudT=t;hud()}if(run)requestAnimationFrame(frame)}
function play(){run=true;last=performance.now();requestAnimationFrame(frame)}
function pause(on){if(on){run=false;joy=null;for(const k in keys)keys[k]=0;$('pause').hidden=false}else{$('pause').hidden=true;play()}}
const rng=n=>()=>{n=(n+0x6D2B79F5)|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function startDemo(seed,ty){if(!demo)demo={O:{...O},S:{...S}};if(ty){X={s:XS,f:XF,n:XN}[ty];demo.ty=ty;demo.pl=ty=='n'?2:1}Object.assign(demo,{seed,sp:demo.sp||1,cam:demo.cam??(W<700?0:'all'),acc:0});Object.assign(O,{role:'grill',mode:'full',lv:2,auto:true,coach:false,near:true,fix:false});DEF.forEach(d=>S[d[0]]=d[2]);R=rng(seed);$('bview').textContent=demo.sp+'倍速';begin();say('お手本を再生します')}
function endDemo(){if(!demo)return;Object.assign(O,demo.O);Object.assign(S,demo.S);demo=null;R=Math.random;$('bview').textContent=follow?'全体':'拡大'}
function begin(){mk();ups();$('start').hidden=$('end').hidden=$('pause').hidden=true;hud();if(!demo)g.wait=3;play()}
function home(){run=false;endDemo();$('end').hidden=$('pause').hidden=true;$('start').hidden=false;g=null;$('ups').innerHTML=$('tip').innerHTML='';hist()}
function finish(){if(net){netFinish();return}run=false;joy=null;hud();const b=load('bt-best'),k=O.mode+(g.plan?g.goal==38235?'_fix2':'_fix':''),old=b[k]||0;if(!demo&&g.score>old){b[k]=g.score;save('bt-best',b)}
 const bl=Object.entries(g.block).sort((a,b)=>b[1]-a[1]).filter(e=>e[1]>=1),mx=bl[0]?bl[0][1]:1,fixes={'席の空き':'皿を早めに下げると、次のお客様を通せます。','バーガー':'グリルのそばを離れる時間を減らし、序盤は6個、その後は12個まとめて運びましょう。','ポテト':'皿洗いの加速を、ポテトを揚げている間に合わせましょう。','ドリンク':'調理がいらないので、手が空いたら多めに置きましょう。','会計係':'カウンターに必ず1人残しましょう。'};
 $('end').innerHTML=`<h2 style="margin-top:0">${O.mode=='full'?(g.score>=25000?'報酬上限の25,000点に到達':'25,000点まであと'+(25000-g.score).toLocaleString()+'点'):'閉店ラッシュの結果'}</h2><div class="big">${g.score.toLocaleString()}点</div><p>${demo?(demo.ty=='n'?'4万点に惜しい回(肉・ポテト専門)の結果です。':X.rl?'お手本(肉・ポテト専門)の結果です。':'お手本(役割なし)の結果です。'):`自己ベスト ${Math.max(old,g.score).toLocaleString()}点${g.score>old?'(更新)':''}`}</p>
 <p>接客 ${g.served}人、車 ${g.carsOK}台、帰った客 ${g.lost}組、最大 ${g.best}コンボ、加速 ${g.buffs}回</p>
 <h2>先頭の客を待たせた原因</h2>${bl.length?bl.map(e=>`<div class="row"><span>${e[0]}</span><div><i style="width:${e[1]/mx*100}%"></i></div><b>${Math.round(e[1])}秒</b></div>`).join('')+`<p>${fixes[bl[0][0]]}</p>`:'<p>ほとんど待たせていません。</p>'}
 <h2>取った強化</h2><p>${g.log.join(' → ')||'なし'}</p><button class="go" id="again">${demo?'もう一度見る':'もう一度'}</button>${demo?'<button class="go" id="other">同じ客で自分が挑戦する</button>':''}<button class="go" id="tohome">${demo?'最初の画面に戻る':'設定に戻る'}</button>`;
 $('end').hidden=false;$('end').scrollTop=0;$('again').onclick=()=>demo?startDemo(demo.seed):begin();if(demo)$('other').onclick=()=>{const k=demo.pl;home();O.fix=k;O.mode='full';save('bt-opt',O);menu();begin()};$('tohome').onclick=home}
function menu(){const seg=(id,o,key)=>{$(id).innerHTML=Object.entries(o).map(([k,v])=>`<button data-k="${k}" aria-pressed="${String(O[key])==k}">${v[0]}${v[1]?`<small>${v[1]}</small>`:''}</button>`).join('');$(id).querySelectorAll('button').forEach(b=>b.onclick=()=>{O[key]=key=='lv'?+b.dataset.k:key=='fix'?+b.dataset.k:b.dataset.k;if(key=='fix'&&O.fix)O.mode='full';if(key=='mode'&&O.mode!='full')O.fix=0;save('bt-opt',O);menu()})};
 seg('roles',ROLES,'role');seg('modes',MODES,'mode');seg('fixs',{0:['毎回変わる','本番と同じ'],1:['固定A','毎回同じ客が来る'],2:['固定B','毎回同じ客が来る']},'fix');seg('lvs',{0:['ゆっくり'],1:['ふつう'],2:['てきぱき']},'lv');
 ['coach','auto','near'].forEach(k=>{$(k).checked=O[k];$(k).onchange=()=>{O[k]=$(k).checked;save('bt-opt',O)}})}
function sets(){$('sets').innerHTML=DEF.map(d=>`<label for="s-${d[0]}">${d[1]}${d[3]?' <b>仮</b>':''}</label><input id="s-${d[0]}" type="number" inputmode="decimal" step="any" min="0" value="${S[d[0]]}">`).join('');DEF.forEach(d=>$('s-'+d[0]).onchange=e=>{const v=parseFloat(e.target.value),min=/^(c\d|bon|uf|ud|tip|combo|vip|clk|set|cutp)$/.test(d[0])?0:.1;S[d[0]]=Number.isFinite(v)?Math.max(min,v):d[2];e.target.value=S[d[0]];save('bt-set11',S)})}
$('breset').onclick=()=>{DEF.forEach(d=>S[d[0]]=d[2]);save('bt-set11',S);sets()};
$('bgo').onclick=begin;
$('ups').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b&&demo){demo.cam=b.dataset.c=='all'?'all':+b.dataset.c;dbar();e.stopPropagation()}});$('bres').onclick=()=>pause(false);$('bquit').onclick=home;$('bpause').onclick=()=>{if(net){if(confirm(net.host?'部屋を閉じますか?全員の試合が終わります。':'部屋を出ますか?'))leave();return}if(run)pause(true)};
$('bview').onclick=()=>{if(demo){demo.sp={1:2,2:4,4:1}[demo.sp];$('bview').textContent=demo.sp+'倍速';return}follow=!follow;$('bview').textContent=follow?'全体':'拡大';if(g)draw()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run&&!net)pause(true)});
menu();sets();
