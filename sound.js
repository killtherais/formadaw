/* The beat of the page: ten tracks, each on its own, and the three things you can do to it. */
// file, name, the track's own colour in the project, its icon, its fader in the project (dB)
const LANES=[['serum','Serum','#60a5fa','keys',0],['serum3','Serum #3','#60a5fa','keys',-11.9],['serum4','Serum #4','#60a5fa','keys',-3.9],['serum5','Serum #5','#60a5fa','keys',-5.7],['pluck','Pluck','#34d399','keys',-.5],
 ['clap','Clap','#facc15','clap',.3],['hh','Hat','#fb923c','hat',-2],['oh','Open hat','#f472b6','hat',0],['kick','Kick','#a78bfa','kick',1],['perc','Perc','#f87171','drum',-6.6]];
const BPM=169,BEAT=60/BPM,BEATS=64,DUR=1002036/44100,LEAD=.5;
const S={ctx:null,ready:false,on:false,t0:0,mute:LANES.map(()=>false),solo:LANES.map(()=>false),db:LANES.map(l=>l[4]),pan:LANES.map(()=>0),mdb:0,vol:1,dead:false,pad:0,buf:[],f:900,g:0,hold:false};

const level=(k,p)=>(PEAKS[k].charCodeAt(Math.floor((p%1+1)%1*1536))-48)/60;
S.pos=()=>S.on?((S.ctx.currentTime-(S.ctx.outputLatency||.02)-S.t0)/DUR%1+1)%1:0;

S.load=()=>S.loading??=(async()=>{
 const raw=await Promise.all(LANES.map(([f])=>fetch(`a/${f}.mp3`).then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()})));
 S.raw=raw;
})().catch(e=>{S.loading=null;throw e});

S.build=async()=>{
 if(S.ready)return;
 const c=S.ctx??=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
 c.resume();
 await S.load();
 S.buf=await Promise.all(S.raw.map(b=>c.decodeAudioData(b)));S.raw=null;
 const G=(v=1)=>{const g=c.createGain();g.gain.value=v;return g},P=()=>c.createStereoPanner();
 S.lane=LANES.map(()=>G());S.pans=LANES.map(P);S.lane2=LANES.map(()=>G());S.pans2=LANES.map(P);S.master=G();S.loud=G();S.main=G();S.seg=G();S.sum=G(.72);
 S.lane.forEach((g,k)=>g.connect(S.pans[k]).connect(S.main));S.lane2.forEach((g,k)=>g.connect(S.pans2[k]).connect(S.seg));// Spin's own filters: open unless a pad moves them
 const flt=(type,f)=>{const b=c.createBiquadFilter();b.type=type;b.Q.value=.7;b.frequency.value=f;return b},top=c.sampleRate/2;S.top=top;S.hp=flt('highpass',0);S.lp=flt('lowpass',top);S.side=P();S.lows=flt('lowpass',top);
 S.main.connect(S.hp).connect(S.lp).connect(S.side).connect(S.master);S.seg.connect(S.lows).connect(S.master);S.master.connect(S.sum);
 S.eq=c.createBiquadFilter();S.eq.type='peaking';S.eq.Q.value=1.1;S.eq.frequency.value=S.f;S.eq.gain.value=S.g;
 // the project has a soft clipper on its master, and so does the page
 const sh=c.createWaveShaper(),n=2049,cv=new Float32Array(n);
 for(let i=0;i<n;i++){const x=(i/(n-1)*2-1)*2,a=Math.abs(x),t=.6;cv[i]=Math.sign(x)*(a<t?a:t+(1-t)*Math.tanh((a-t)/(1-t)))*.94}
 sh.curve=cv;const half=G(.5);
 S.dry=G();S.send=G(0);S.out=G(0);S.an=c.createAnalyser();S.an.fftSize=4096;S.an.smoothingTimeConstant=.8;
 const ir=c.createBuffer(2,c.sampleRate*4.2,c.sampleRate);
 for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;const pre=.018*c.sampleRate;
  for(let i=0;i<d.length;i++){const t=i/c.sampleRate;const w=Math.random()*2-1;const a=.62-.5*Math.min(1,t/2.6);y+=a*(w-y);d[i]=i<pre?0:y*Math.exp(-t*1.75)*Math.min(1,(i-pre)/900)}}
 const cn=c.createConvolver();cn.buffer=ir;const low=c.createBiquadFilter();low.type='highpass';low.frequency.value=170;
 S.sum.connect(S.eq);S.eq.connect(S.an);S.eq.connect(half);half.connect(sh);sh.connect(S.dry);sh.connect(S.send);S.send.connect(low);low.connect(cn);cn.connect(S.out);S.dry.connect(S.out);S.meter=c.createAnalyser();S.meter.fftSize=1024;S.out.connect(S.meter);S.out.connect(S.loud);S.loud.connect(c.destination);
 S.ready=true;S.apply(true);
};

const spinner=(b,at,off,o={})=>{const s=S.ctx.createBufferSource();s.buffer=b;s.loop=true;
 if(o.loop){s.loopStart=off;s.loopEnd=off+o.loop}else{s.loopStart=LEAD;s.loopEnd=LEAD+DUR}
 if(o.rev){s.loopStart=b.duration-LEAD-DUR;s.loopEnd=b.duration-LEAD}
 const r=s.playbackRate;if(o.ramp){r.setValueAtTime(Math.max(.001,o.ramp[0]),at);r.linearRampToValueAtTime(Math.max(.001,o.ramp[1]),at+o.d)}else r.value=o.r||1;
 s.start(at,off);return s};

S.play=async(from=0)=>{
 await S.build();if(S.on)return;
 const c=S.ctx;await c.resume();const at=c.currentTime+.06;S.t0=at-from*DUR;S.on=true;
 S.src=S.buf.map((b,k)=>{const s=spinner(b,at,LEAD+from*DUR);s.connect(S.lane[k]);return s});
 S.main.gain.cancelScheduledValues(0);S.main.gain.setValueAtTime(1,at);
 const o=S.out.gain,v=o.value;o.cancelScheduledValues(0);o.setValueAtTime(v,c.currentTime);o.linearRampToValueAtTime(0,c.currentTime+.045);o.setValueAtTime(0,at);S.out.gain.linearRampToValueAtTime(.9,at+.02);
 S.next=Math.ceil(from*BEATS);S.until=0;S.kill=[];clearInterval(S.tick);S.tick=setInterval(sched,40);
};
S.stop=()=>{if(!S.on)return;const t=S.ctx.currentTime;S.on=false;clearInterval(S.tick);
 S.out.gain.cancelScheduledValues(t);S.out.gain.setValueAtTime(S.out.gain.value,t);S.out.gain.linearRampToValueAtTime(0,t+.04);
 [...S.src,...S.kill.flatMap(k=>k.s)].forEach(s=>{try{s.stop(t+.06)}catch{}});S.kill=[];S.pad=0};

// how loud a track is now, against how the project has it
S.gain=k=>S.mute[k]||(S.solo.some(x=>x)&&!S.solo[k])||(S.dead&&k<4)||S.db[k]<-70?0:10**((S.db[k]-LANES[k][4])/20);
S.apply=now=>{if(!S.ready)return;const t=S.ctx.currentTime,set=(p,v)=>now?p.value=v:p.setTargetAtTime(v,t,.008);
 LANES.forEach((l,k)=>{for(const g of[S.lane[k],S.lane2[k]])set(g.gain,S.gain(k));for(const p of[S.pans[k],S.pans2[k]])set(p.pan,S.pan[k])});
 set(S.master.gain,S.mdb<-70?0:10**(S.mdb/20));set(S.loud.gain,S.vol*S.vol)};
S.seek=async p=>{if(!S.on)return;const pad=S.pad;S.stop();await S.play(p);if(pad)S.setPad(pad)};
S.crash=async()=>{const t=S.ctx.currentTime;S.dead=true;
 // it chokes on a short loop, then goes silent
 for(let k=0;k<4;k++){const g=S.lane[k].gain,now=g.value;g.cancelScheduledValues(t);[1,0,1,0,.8,0].forEach((v,i)=>g.setValueAtTime(v*now,t+i*.045))}
 await new Promise(r=>setTimeout(r,300));S.apply()};
S.alive=()=>{S.dead=false;S.apply()};
S.tone=(f,g)=>{S.f=f;S.g=g;if(S.ready){const t=S.ctx.currentTime;S.eq.frequency.setTargetAtTime(f,t,.012);S.eq.gain.setTargetAtTime(g,t,.012)}};
S.wash=on=>{S.hold=on;if(!S.ready)return;const t=S.ctx.currentTime;S.send.gain.setTargetAtTime(on?1.5:0,t,on?.05:.03);S.dry.gain.setTargetAtTime(on?.16:1,t,on?.12:.05)};

/* Spin: the pads of its window. A beat is 1; b is the beat of the bar. */
const SPLIT=150;
const PADS=[['Normal'],
 ['Half time',()=>[{d:2,r:.5}],2],
 ['Glitch',b=>['main',[{d:1,r:.5}],[{d:1,loop:.25}],[{d:1,ramp:[1,0]}]][b],1],
 ['Repeat 1/16',()=>[{d:1,loop:.25}],1],
 ['Repeat 1/8T',()=>[{d:1,loop:1/3}],1],
 ['Tape stop',(b,n)=>[{d:n,ramp:[1,0]}],4],
 ['Tape start',(b,n)=>[{d:n,ramp:[0,1],o:n/2}],4],
 ['Spin back',b=>b<3?'main':[{d:1,rev:1,r:2.4}],1],
 ['Reverse 1/2',(b,n)=>[{d:n,rev:1,o:n}],2],
 ['Gate 1/8',()=>'main',1,[1,0,1,0]],
 ['Pump',()=>'main',1,'pump'],
 ['Trance gate',()=>'main',1,[1,.04,1,1]],
 ['Stop and go',b=>b==2?[{d:.5,ramp:[1,0]}]:'main',1],
 ['Low dive',()=>'main',1,'dive'],
 ['Ping pong 1/8',()=>'main',1,'ping'],
 ['808 half',(b,n)=>[{d:n,r:.5}],4,'lows']];
// where the filters and the pan go at beat b, time t
const move=(way,b,t)=>{const p=S.lp.frequency,set=(q,v,k=.004)=>q.setTargetAtTime(v,t,k);set(S.hp.frequency,way=='lows'?SPLIT:0);set(S.lows.frequency,way=='lows'?SPLIT:S.top);
 if(way=='dive'){const f=[S.top,1700,143,1700,S.top];p.setValueAtTime(f[b],t);p.exponentialRampToValueAtTime(f[b+1],t+BEAT)}else{p.cancelScheduledValues(t+.001);set(p,S.top,.01)}
 if(way=='ping')for(const i of[0,1])S.side.pan.setTargetAtTime(i?.8:-.8,t+i*BEAT/2,.003);else set(S.side.pan,0)};
S.setPad=p=>{S.pad=p;S.until=0;S.kill.forEach(k=>{const t=S.t0+S.next*BEAT;k.g.forEach(g=>{g.gain.cancelScheduledValues(t-.003);g.gain.setTargetAtTime(0,t-.003,.002)});k.s.forEach(s=>{try{s.stop(t+.05)}catch{}})});S.kill=[]};
const reversed=()=>{const key=LANES.map((l,k)=>S.gain(k).toFixed(2)).join();if(S.backKey==key)return S.back;S.backKey=key;return S.back=(()=>{const n=S.buf[0].length,out=S.ctx.createBuffer(2,n,S.buf[0].sampleRate);
 for(let ch=0;ch<2;ch++){const o=out.getChannelData(ch);S.buf.forEach((b,k)=>{const v=S.gain(k);if(!v)return;const d=b.getChannelData(Math.min(ch,b.numberOfChannels-1)),m=Math.min(n,b.length);for(let i=0;i<m;i++)o[n-1-i]+=d[i]*v})}return out})()};
function sched(){
 const c=S.ctx;if(!S.on)return;
 while(S.t0+S.next*BEAT<c.currentTime+.16){
  const n=S.next++,tb=S.t0+n*BEAT,m=S.main.gain;if(tb<c.currentTime-.02)continue;
  const P=PADS[S.pad],song=((n%BEATS)+BEATS)%BEATS;
  if(!S.pad){m.setTargetAtTime(1,tb-.002,.002);move('',0,tb);continue}
  if(n<S.until)continue;
  const per=P[2],b=song%4,left=per-(song%per);
  const a=P[1](per==2?0:b,left);move(P[3],b,tb);
  if(a=='main'){S.until=n+1;m.setTargetAtTime(1,tb-.002,.002);
   const g=P[3];if(g=='pump'){m.setValueAtTime(.04,tb);m.linearRampToValueAtTime(1,tb+BEAT*.72)}
   else if(Array.isArray(g))g.forEach((v,i)=>m.setTargetAtTime(v,tb+i*BEAT/4-.002,.003));
   continue}
  S.until=n+left;m.cancelScheduledValues(tb-.002);m.setTargetAtTime(P[3]=='lows'?1:0,tb-.002,.002);
  for(const o of a){const d=Math.min(o.d,left)*BEAT,env=to=>{const g=c.createGain();g.connect(to);
   g.gain.setValueAtTime(0,tb-.004<c.currentTime?c.currentTime:tb-.004);g.gain.linearRampToValueAtTime(1,tb+.003);g.gain.setValueAtTime(1,tb+d-.006);g.gain.linearRampToValueAtTime(0,tb+d);return g};
   const off=song*BEAT+(o.o||0)*BEAT,opt={d,r:o.r,ramp:o.ramp,loop:o.loop&&o.loop*BEAT,rev:o.rev};
   const list=[],g=[],add=(s,to)=>{const v=env(to);s.connect(v);s.stop(tb+d+.02);list.push(s);g.push(v)};
   if(o.rev){const B=reversed();add(spinner(B,tb,B.duration-LEAD-(off%DUR||DUR),opt),S.seg)}
   else S.buf.forEach((B,k)=>S.gain(k)&&add(spinner(B,tb,LEAD+off%DUR,opt),S.lane2[k]));
   S.kill.push({g,s:list,e:tb+d});}
  S.kill=S.kill.filter(k=>k.e>c.currentTime-.1);
 }
}
S.padNames=PADS.map(p=>p[0]);
