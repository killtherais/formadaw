/* Reads an FL Studio project in the page: the same events FORMA reads. Nothing is sent anywhere. */
// FL's own effects that FORMA carries over as of 0.143.2 (add Limiter and Compressor when that version ships)
const KEPT=new Set(['Fruity Soft Clipper']);
function readFlp(buf){
  const d=new Uint8Array(buf),v=new DataView(buf);
  const tag=p=>String.fromCharCode(d[p],d[p+1],d[p+2],d[p+3]);
  if(d.length<22||tag(0)!='FLhd')throw Error('not-flp');
  const ppq=Math.max(1,v.getUint16(12,true));
  let p0=8+v.getUint32(4,true);
  if(p0+8>d.length||tag(p0)!='FLdt')throw Error('not-flp');
  const end=Math.min(d.length,p0+8+v.getUint32(p0+4,true));
  const looksText=at=>{let p=at+1,n=0,s=0;for(;;){if(p>=end)return false;const b=d[p++];n|=(b&127)<<s;s+=7;if(!(b&128))break;if(s>28)return false}
    if(n<2||n%2||p+n>end||d[p+n-1]||d[p+n-2])return false;for(let i=1;i<n;i+=2)if(d[p+i])return false;return true};
  const scan=three=>{const out=[];let p=p0+8;
    while(p<end){const id=d[p++];
      if(id<64){if(p>=end)break;out.push([id,d[p++]])}
      else if(id<128){if(p+2>end)break;out.push([id,v.getUint16(p,true)]);p+=2}
      else if(id<192){
        if(id==172&&p+3<=end&&(three||(d[p+3]>=192&&looksText(p+3)))){out.push([id,0]);p+=3}
        else{if(p+4>end)break;out.push([id,v.getUint32(p,true)]);p+=4}}
      else{let n=0,s=0,ok=false;while(p<end){const b=d[p++];n+=(b&127)*2**s;s+=7;if(!(b&128)){ok=true;break}if(s>35)break}
        if(!ok||p+n>d.length)break;out.push([id,d.subarray(p,p+n)]);p+=n}}
    return[out,p==end]};
  let[ev,whole]=scan(true);
  if(!whole){const[o,w]=scan(false);if(w||o.length>ev.length)ev=o}
  const t8=new TextDecoder('utf-8'),t16=new TextDecoder('utf-16le');
  const text=(b,w)=>(w&&b.length>1&&b.length%2==0?t16:t8).decode(b).replace(/\0+$/,'');
  const auto=b=>text(b,b.length>1&&b[1]==0);
  const u16=(b,a)=>a+2<=b.length?b[a]|b[a+1]<<8:0,u32=(b,a)=>a+4<=b.length?(b[a]|b[a+1]<<8|b[a+2]<<16|b[a+3]<<24)>>>0:0;
  const wrapper=b=>{let p=4,name='',vst3=false;while(p+12<=b.length){const id=u32(b,p),n=u32(b,p+4);const r=b.subarray(p+12,p+12+n);
      if(id==54)name=auto(r);else if(id==55)vst3=/\.vst3/i.test(auto(r));p+=12+n}return name?{name,vst3}:null};
  let version='';for(const[id,b]of ev)if(id==199)version=text(b,false);
  const major=parseInt(version)||0,wide=major>=12||!version;
  const f={version,major,tempo:140,time:[4,4],ppq,channels:[],patterns:0,notes:0,items:[],title:'',tracks:0};
  const pats=new Map();let ch=null,arr=0,mix=false,pend=null,pat=0,raw=null;const fx=[];
  for(const[id,b]of ev){
    switch(id){
      case 156:f.tempo=b/1000;break;
      case 66:if(f.tempo==140)f.tempo=b;break;
      case 17:if(!ch&&!mix)f.time[0]=b||4;break;
      case 18:if(!ch&&!mix)f.time[1]=b||4;break;
      case 65:pat=b;if(!pats.has(b))pats.set(b,{n:0,c:null,by:new Map(),roll:[]});break;
      case 150:if(pats.has(pat))pats.get(pat).c=b;break;
      case 224:{const q=pats.get(pat);if(q){const n=b.length/24|0;q.n+=n;f.notes+=n;for(let i=0;i<n;i++){const c=u16(b,i*24+6);q.by.set(c,(q.by.get(c)||0)+1);if(q.roll.length<4000)q.roll.push([u32(b,i*24)/ppq,Math.max(.05,u32(b,i*24+8)/ppq),u16(b,i*24+12)])}}break}
      case 64:if(!arr&&!mix){ch={index:b,kind:0,name:'',own:'',plug:null,color:null};f.channels.push(ch)}break;
      case 99:arr++;ch=null;break;
      case 233:if(arr<=1)raw=b;break;
      case 204:case 236:mix=true;ch=null;break;
      case 98:if(mix){if(pend&&pend.own){if(pend.plug&&/^WaveShell/i.test(pend.plug.name))pend.plug.name=pend.name||'Waves';fx.push(pend)};pend=null}break;
      case 147:if(mix)pend=null;break;
      case 201:if(mix)(pend=pend||{}).own=text(b,wide);else if(ch)ch.own=text(b,wide);break;
      case 203:if(mix)(pend=pend||{}).name=text(b,wide);else if(ch)ch.name=text(b,wide);break;
      case 213:if(mix){if(pend&&pend.own=='Fruity Wrapper')pend.plug=wrapper(b)}else if(ch&&ch.own=='Fruity Wrapper')ch.plug=wrapper(b);break;
      default:if(ch&&!arr&&!mix){if(id==21)ch.kind=b;else if(id==128)ch.color=b;else if(id==196)ch.sample=text(b,wide).split(/[\\/]/).pop()}
    }
  }
  const byI=new Map(f.channels.map(c=>[c.index,c]));
  if(raw&&raw.length){
    const fits=s=>{if(raw.length%s)return false;for(let i=0;i<raw.length;i+=s)if(u16(raw,i+4)!=20480||u16(raw,i+12)>499)return false;return true};
    const known=major&&major<=20?[32,60,80,88]:[88,80,60,32],more=[];for(let k=9;k<=128;k++)more.push(k*4);
    const size=[...known,...more].find(fits);
    if(size)for(let i=0;i<raw.length;i+=size){const ix=u16(raw,i+6),o={pos:u32(raw,i)/ppq,len:u32(raw,i+8)/ppq,track:499-u16(raw,i+12),mute:!!(u16(raw,i+18)&0x2000)};
      if(ix>20480){const q=pats.get(ix-20480);o.kind='p';if(q){let c=null,m=0;for(const[k,n]of q.by)if(n>m){m=n;c=k}o.color=byI.get(c)?.color??q.c}}
      else{const c=byI.get(ix);o.kind=c&&c.kind==5?'a':'s';o.color=c?.color}
      if(o.len>0&&o.len<1e5&&o.pos<1e6)f.items.push(o)}
  }
  f.patterns=[...pats.values()].filter(q=>q.n).length;
  f.tracks=new Set(f.items.map(i=>i.track)).size;
  f.beats=f.items.reduce((m,i)=>Math.max(m,i.pos+i.len),0);
  const count=a=>{const m=new Map();for(const x of a)m.set(x,(m.get(x)||0)+1);return[...m].sort((x,y)=>y[1]-x[1])};
  const hosted=[],kept=[],lost=[];
  for(const c of f.channels)if(c.kind==2){if(c.own=='Fruity Wrapper'){if(c.plug)hosted.push(/^WaveShell/i.test(c.plug.name)?'Waves':c.plug.name)}else if(c.own)lost.push(c.own)}
  for(const s of fx){if(s.own=='Fruity Wrapper'){if(s.plug)hosted.push(s.plug.name)}else if(KEPT.has(s.own))kept.push(s.own);else lost.push(s.own)}
  f.samples=f.channels.filter(c=>c.kind==0||(c.kind==2&&!c.own)).length;f.audio=f.channels.filter(c=>c.kind==4).length;f.auto=f.channels.filter(c=>c.kind==5).length;
  f.synths=f.channels.filter(c=>c.kind==2&&c.own).length;
  if(!f.items.length){let m=null;for(const q of pats.values())if(q.n&&(!m||q.n>m.n))m=q;f.roll=m?m.roll.slice(0,4000):[]}
  f.plugins=count(hosted);f.kept=count(kept);f.lost=count(lost);
  return f;
}
if(typeof module!='undefined')module.exports={readFlp};
