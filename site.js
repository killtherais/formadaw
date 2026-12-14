const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover)').matches;
const TG='https://t.me/formafeedbackbot?start=site',DC='https://discord.gg/c4Qwx4cGzj';
const mem={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const phone=()=>innerWidth<621,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),DPR=()=>Math.min(2,devicePixelRatio||1);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);

/* ================= words ================= */
const T={ru:Object.fromEntries($$('[data-t]').map(e=>[e.dataset.t,e.textContent])),en:{
 over:'Let go',n1:'Check an .flp',n2:'Plugins',n5:'Themes',n4:'Questions',
 h1:'A music studio that opens your FL Studio projects',hint0:'Press Play and the clips turn into a beat. Mute the tracks, move the faders, turn the knobs.',
 foot:'For Windows 10 and 11, and for Macs with M1 or newer. It is in testing now, and testing is free.',
 put:'You can drop your own .flp right here and see what will open',
 h2:'Drop your .flp in here',flp1:'This page reads the project and shows what will open in FORMA. The file is never sent anywhere: it all happens in your browser.',
 flp2:'Projects from FL 20 and newer will do. FORMA leaves the original file alone and can export an .flp back for FL 21 and newer.',pick:'Choose a file',ex:'Back to the example',
 h3:'The plugin died, the beat didn’t',cr1:'Every plugin runs apart from the studio. If one crashes, the rest plays on and the plugin starts again with the same settings.',boom:'Crash the plugin',st0:'Only the melody goes silent: the four tracks on the left.',
 h4:'These windows work, so press things',sim:'They are FORMA’s own plugin windows, and they are playing your beat right now. Here your browser makes the sound, so it is simpler: in the studio the real plugins play.',
 eq:'Drag the point and hear the beat change.',vb:'Hold the picture of the hall, then let go.',sp:'Press the pads: half time, repeats, tape stop. The studio has 310 of these presets.',
 more:'Also in the studio',vst:'Your own plugins work too: VST3 and VST2 on Windows, VST3 and AU on Mac.',
 h5:'Sing it three times, keep the best',takes:'Takes land in lanes under the track. Drag with Alt over the best parts and they become one vocal.',
 gr:'Groups inside groups',gr1:'Up to three levels, the same ones in the playlist and in the mixer.',
 fx:'Slots never run out',fx1:'As many effects per channel as you like, and even right on a clip.',
 fr:'Put a heavy track to sleep',fr1:'Freeze turns it into a recording and its plugins rest. Unfreeze brings everything back.',
 au:'Automation draws itself',au1:'Turn on recording and move a knob: the curve lands under the track.',
 h6:'60 themes, take any of them',th:'Press one and the page changes color together with the studio. Every theme has a light look too, and you can build your own.',own:'Tracks in theme colors',
 h7:'Testers wanted',t1:'Join our Discord, press Apply to test and answer three questions: what you make music in, what computer you have and why FORMA. The author reads every application.',
 t2:'Once you are in, the bot sends you a build with your username inside. New versions arrive the same way. Make music as you normally would and tell us what gets in the way: a bug, an idea, a screenshot, a video.',
 legal:'FL Studio belongs to Image-Line. FORMA is not affiliated with them.'}};
const QA={ru:[['Сколько это стоит?','Тест бесплатный. Цены у FORMA пока нет.'],['Какой нужен компьютер?','Windows 10 или 11, либо Mac с M1 и новее на macOS 14.4 и новее. Для Linux версии пока нет.'],['Мой .flp не испортится?','Нет. FORMA только читает его, а сама сохраняет в свой файл .forma.'],
  ['Это уже готовая программа?','Нет, это тест: что-то может сломаться. Держи копию важных проектов и пиши боту, если нашёлся баг.'],['Windows предупреждает при запуске. Почему?','Тестовые сборки пока без подписи. Нажми «Подробнее», потом «Выполнить в любом случае».'],['Можно дать сборку другу?','Нет: внутри твой ник. Пусть друг подаст свою заявку.']],
 en:[['How much is it?','Testing is free. FORMA has no price yet.'],['What computer do I need?','Windows 10 or 11, or a Mac with M1 or newer on macOS 14.4 or later. There is no Linux version yet.'],['Is my .flp safe?','Yes. FORMA only reads it and saves to a .forma file of its own.'],
  ['Is it finished?','No, this is a test, so things can break. Keep copies of important projects and tell the bot when you find a bug.'],['Why does Windows warn me?','Test builds are not signed yet. Click More info, then Run anyway.'],['Can I give my build to a friend?','No: your username is inside. Your friend can apply too.']]};
const L={ru:{load:'Загружаю дорожки…',fail:'Звук не загрузился. Проверь интернет и нажми ещё раз.',on:'Играет настоящий бит, десять дорожек. Глуши, двигай фейдеры, щёлкай по плейлисту, чтобы перейти к месту.',
  bad:'Это не проект FL Studio. Нужен файл .flp.',clips:'клипы',tracks:'дорожки',sounds:'звуки',patterns:'паттерны',notes:'ноты',
  willp:'Откроется со своими пресетами, если плагин стоит на компьютере',will:'Эффекты FL, которые переедут',lost:'Родное из FL, не переедет',none:'Родных плагинов FL, которые пришлось бы оставить, в проекте нет.',more:'и ещё',
  st1:'Плагин упал. Остальные дорожки его не заметили.',st2:'Плагин вернулся с теми же настройками.',again:'Уронить ещё раз',
  cat:['Все темы','Спокойные','Особенные'],
  h:{n1:'Покажет, что из проекта откроется',n2:'Эквалайзер, реверб, Spin',n5:'60 тем на выбор',n4:'Цена, компьютер, файлы',stop:'Стоп, в начало',play:'Играть или остановить. Клавиша: пробел',vol:'Громкость: тяни вверх или вниз',lang:'Язык страницы',rul:'Щелчок: играть с этого такта',grid:'Щелчок: играть с этого места',
   m:'Mute: заглушить дорожку',s:'Solo: оставить только её',lev:'Громкость дорожки, та же, что в микшере',pan:'Панорама: влево или вправо',fad:'Фейдер. Двойной щелчок вернёт как было',mod:'Открыть окно плагина',eq:'Тяни точку. Двойной щелчок вернёт ноль',hall:'Зажми и держи',pads:'Нажми пад, ещё раз: выключить',own:'Все дорожки в оттенках темы'}},
 en:{load:'Loading the tracks…',fail:'The sound did not load. Check your connection and press again.',on:'A real beat is playing, ten tracks of it. Mute them, move the faders, click the playlist to jump to any spot.',
  bad:'This is not an FL Studio project. It takes an .flp file.',clips:'clips',tracks:'tracks',sounds:'sounds',patterns:'patterns',notes:'notes',
  willp:'Opens with its presets, if the plugin is installed on your computer',will:'FL effects that come along',lost:'FL’s own, left behind',none:'There is nothing of FL’s own that would be left behind.',more:'and more:',
  st1:'The plugin crashed. The other tracks did not notice.',st2:'The plugin is back with the same settings.',again:'Crash it again',
  cat:['All themes','Calm','Special'],
  h:{n1:'See what will open',n2:'EQ, Reverb, Spin',n5:'60 themes to pick from',n4:'Price, computer, files',stop:'Stop, back to the start',play:'Play or stop. Key: Space',vol:'Volume: drag up or down',lang:'Page language',rul:'Click: play from this bar',grid:'Click: play from here',
   m:'Mute: silence the track',s:'Solo: hear only this one',lev:'Track level, the same as in the mixer',pan:'Pan: left or right',fad:'Fader. Double-click puts it back',mod:'Open the plugin’s window',eq:'Drag the point. Double-click: back to zero',hall:'Press and hold',pads:'Press a pad, press again to turn it off',own:'Every track in shades of the theme'}}};
let lang='ru';

/* ================= themes: FORMA's own formulas ================= */
const hsv=(h,s,v)=>{h=((h%360)+360)%360/60;s=clamp(s,0,1);v=clamp(v,0,1);const c=v*s,x=c*(1-Math.abs(h%2-1)),m=v-c,q=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h)%6];return q.map(z=>Math.round((z+m)*255))};
const hex=a=>'#'+a.map(z=>z.toString(16).padStart(2,'0')).join('');
const unhex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toHsv=([r,g,b])=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),d=M-Math.min(r,g,b);const h=!d?0:M==r?60*(((g-b)/d+6)%6):M==g?60*((b-r)/d+2):60*((r-g)/d+4);return[h,M?d/M:0,M]};
const look=([name,h,s,f,p,l,t,b])=>({name,h,s,f,p,l,t,b:[b.slice(0,3),b.slice(3,6),b.slice(6)]});
const accentOf=t=>{let s=Math.min(1,.496*t.s),v=.965;s+=(1-s)*t.p;v+=(1-v)*t.p*.6;return hsv(t.h+.4,s,v)};
const surfOf=(t,v,s)=>hex(hsv(t.t>=0?t.t:t.h,s*t.f,v+(1-v)*t.l));
let theme=look(THEMES[0]),acc=[139,124,246],accHex='#8b7cf6',own=true,kol=[];
/* "Tracks in theme colors": one shade per original hue */
const themed=c=>{const[h,s0,v0]=toHsv(acc),[oh,os,ov]=toHsv(unhex(c)),k=((Math.round(oh/30)%12)+12)%12/11;return hex(hsv(h+(k-.5)*36,s0*(.55+.45*Math.max(os,.3)),Math.max(v0*(.5+.5*k),ov*.45)))};
const setColours=()=>{kol=LANES.map(l=>own?themed(l[2]):l[2]);$$('[data-k]').forEach(e=>e.style.setProperty('--k',kol[+e.dataset.k]))};
function setTheme(row){
 theme=look(row);acc=accentOf(theme);accHex=hex(acc);const m=(v,s)=>surfOf(theme,v,s),R=document.documentElement.style,white=k=>hex(acc.map(z=>Math.round(z*k+255*(1-k))));
 const V={lit:accHex,pale:white(.34),ink:white(.22),m066:m(.066,.26),m028:m(.028,.3),d0:m(.161,.16),d1:m(.119,.18),d2:m(.093,.2),f1:m(.235,.1),f2:m(.16,.1),track:m(.075,.2),seat:m(.07,.2),a1:m(.32,.07),a2:m(.225,.08),a3:m(.195,.08),a4:m(.255,.08),b1:theme.b[0],b2:theme.b[1],b3:theme.b[2]};
 for(const k in V)R.setProperty('--'+k,V[k]);
 $$('.tc').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n==theme.name));
 setColours();pics();drawSong();drawFlp();drawEq();drawTip();
}

/* the studio's pictures in the theme: theme.rs `shift`, a pixel at a time */
const plain=()=>theme.name==THEMES[0][0];
let gl=null,glx=null;
function paint(src,w,h){
 if(!gl){gl=document.createElement('canvas');glx=gl.getContext('webgl',{premultipliedAlpha:false,preserveDrawingBuffer:true});if(!glx)return null;
  const g=glx,sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D i;uniform float h,s,f,p,l,t;
vec3 H(vec3 c){float M=max(c.r,max(c.g,c.b)),d=M-min(c.r,min(c.g,c.b)),x=0.;if(d>0.){if(M==c.r)x=mod((c.g-c.b)/d,6.);else if(M==c.g)x=(c.b-c.r)/d+2.;else x=(c.r-c.g)/d+4.;}return vec3(x*60.,M>0.?d/M:0.,M);}
vec3 R(vec3 c){vec3 k=clamp(abs(mod(c.x/60.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);return c.z*mix(vec3(1.),k,c.y);}
void main(){vec3 o=texture2D(i,u).rgb,c=H(o);float v=c.z+(1.-c.z)*l;
 float in1=smoothstep(215.,228.,c.x)*(1.-smoothstep(300.,312.,c.x));
 float A=smoothstep(.26,.4,c.y)*smoothstep(.15,.25,c.z);
 float sa=min(1.,c.y*s);sa+=(1.-sa)*p;float va=c.z+(1.-c.z)*p*.6;
 vec3 hot=R(vec3(c.x-247.+h,sa,va)),cold=R(vec3(c.x-247.+(t<0.?h:t),min(1.,c.y*f),v)),rest=mix(R(vec3(c.x,c.y,v)),o,step(.3,c.y));
 gl_FragColor=vec4(mix(rest,mix(cold,hot,A),in1),1.);}`));
  g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  glx.u=Object.fromEntries([...'hsfplt'].map(k=>[k,g.getUniformLocation(p,k)]))}
 if(!glx)return null;
 if(gl.width!=w||gl.height!=h){gl.width=w;gl.height=h;glx.viewport(0,0,w,h)}
 glx.texImage2D(glx.TEXTURE_2D,0,glx.RGB,glx.RGB,glx.UNSIGNED_BYTE,src);for(const k of'hsfplt')glx.uniform1f(glx.u[k],theme[k]);glx.drawArrays(glx.TRIANGLE_STRIP,0,4);return gl}
const IMG={};
/* a picture at the screen's own pixels: browsers shrink softly, Lanczos keeps the small words crisp */
let lz=null;
function lanczos(){
 const x=document.createElement('canvas').getContext('webgl',{preserveDrawingBuffer:true,failIfMajorPerformanceCaveat:true});if(!x)return false;
 const p=x.createProgram(),add=(t,s)=>{const o=x.createShader(t);x.shaderSource(o,s);x.compileShader(o);x.attachShader(p,o)};
 add(x.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}');
 add(x.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D i;uniform vec2 n;uniform float k;
float L(float x){x=abs(x);if(x<1e-4)return 1.;if(x>=3.)return 0.;float p=3.14159265*x;return 3.*sin(p)*sin(p/3.)/(p*p);}
void main(){vec2 p=u*n-.5,b=floor(p);vec3 s=vec3(0.);float t=0.;
 for(int y=-9;y<=10;y++){float v=L((b.y+float(y)-p.y)/k);if(v!=0.)for(int x=-9;x<=10;x++){float w=v*L((b.x+float(x)-p.x)/k);if(w!=0.){s+=w*texture2D(i,(b+vec2(float(x),float(y))+.5)/n).rgb;t+=w;}}}
 gl_FragColor=vec4(s/t,1.);}`);
 x.bindAttribLocation(p,0,'a');x.linkProgram(p);if(!x.getProgramParameter(p,x.LINK_STATUS))return false;
 x.useProgram(p);x.bindBuffer(x.ARRAY_BUFFER,x.createBuffer());x.bufferData(x.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),x.STATIC_DRAW);x.enableVertexAttribArray(0);x.vertexAttribPointer(0,2,x.FLOAT,false,0,0);
 x.bindTexture(x.TEXTURE_2D,x.createTexture());
 for(const[a,b]of[[x.TEXTURE_MIN_FILTER,x.NEAREST],[x.TEXTURE_MAG_FILTER,x.NEAREST],[x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE],[x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE]])x.texParameteri(x.TEXTURE_2D,a,b);
 return{x,n:x.getUniformLocation(p,'n'),k:x.getUniformLocation(p,'k')}}
function shrink(im,w,h){
 const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas'),g=c.getContext('2d');c.width=w;c.height=h;lz??=lanczos();
 if(lz&&w<W){const x=lz.x;x.canvas.width=w;x.canvas.height=h;x.viewport(0,0,w,h);x.texImage2D(x.TEXTURE_2D,0,x.RGB,x.RGB,x.UNSIGNED_BYTE,im);x.uniform2f(lz.n,W,H);x.uniform1f(lz.k,W/w);x.drawArrays(x.TRIANGLE_STRIP,0,4);
  if(!x.isContextLost()){g.drawImage(x.canvas,0,0);return c}}
 g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);return c}
function pics(){$$('canvas.pic').forEach(c=>{const im=IMG[c.dataset.p];if(!im?.ok)return;const W=im.naturalWidth,H=im.naturalHeight,w=Math.min(W,Math.round((c.clientWidth||W)*Math.min(3,devicePixelRatio||1))),h=Math.round(H*w/W);
  if(im.at?.width!=w)im.at=shrink(im,w,h);c.style.aspectRatio=W/H;c.width=w;c.height=h;c.getContext('2d').drawImage(plain()?im.at:paint(im.at,w,h)||im.at,0,0)});
 $$('video[data-v]').forEach(v=>{let c=$('canvas',v.parentElement);if(plain()){if(c)c.hidden=true;return}if(!c){c=document.createElement('canvas');c.setAttribute('aria-hidden','true');v.after(c)}c.hidden=false;tintFilm(v)})}
function tintFilm(v){const c=$('canvas',v.parentElement);if(!c||c.hidden)return;const src=v.readyState>1?v:IMG[v.dataset.v]?.ok&&IMG[v.dataset.v];if(!src)return;
 const w=v.videoWidth||src.naturalWidth,h=v.videoHeight||src.naturalHeight;if(!w)return;const o=paint(src,w,h);if(!o)return;if(c.width!=w||c.height!=h){c.width=w;c.height=h}c.getContext('2d').drawImage(o,0,0)}
const load=n=>IMG[n]??=Object.assign(new Image(),{onload(){this.ok=true;pics()},src:`m/${n}.webp?v=b395f403`});

/* ================= the studio: ten tracks and a mixer ================= */
const dbAt=[[0,6],[.19,0],[.34,-6],[.49,-12],[.71,-24],[.94,-48],[1,-90]];
const lerp=(a,x,i,o)=>{for(let k=1;k<a.length;k++)if((a[k][i]-x)*(a[k-1][i]-x)<=0)return a[k-1][o]+(a[k][o]-a[k-1][o])*(x-a[k-1][i])/(a[k][i]-a[k-1][i]);return a[a.length-1][o]};
const posOf=db=>lerp(dbAt,clamp(db,-90,6),1,0),dbOf=p=>lerp(dbAt,clamp(p,0,1),0,1),say=db=>db<-70?'-∞ dB':`${db>=.05?'+':''}${(Math.abs(db)<.05?0:db).toFixed(1)} dB`;
const CIR=(r,c)=>`<circle cx="${c}" cy="${c}" r="${r}" pathLength="360" transform="rotate(135 ${c} ${c})"`;
const knob=(cls,attr='')=>`<span class="kn ${cls}" ${attr} role="slider" tabindex="0"><svg viewBox="0 0 36 36"><path/></svg></span>`;
$('#rul').innerHTML=Array.from({length:16},(_,i)=>`<span>${i+1}</span>`).join('')+'<i class="ph"></i>';
$('#heads').innerHTML=LANES.map(([,n,,ic],k)=>`<div class="hd" data-k="${k}"><em>${k+1}</em><span class="tile"><i class="ic" data-i="${ic}"></i></span><div class="bx"><b>${n}</b><div class="ln"><span class="ms"><button class="key m" data-m="${k}" data-h="m">M</button><button class="key s" data-s="${k}" data-h="s">S</button></span><span class="hs" data-lev="${k}" data-h="lev" role="slider" tabindex="0"></span></div></div>${knob('pan',`data-pan="${k}" data-h="pan"`)}</div>`).join('');
const scale='<div class="sc">'+[['+6',0],['0',.19],['6',.34],['12',.49],['24',.71],['48',.94]].map(([t,p])=>`<span style="top:${p*100}%">${t}</span>`).join('')+'</div>';
const fader=k=>`<div class="fad"><i class="led"><b></b></i><i class="led"><b></b></i><i class="fs"></i><span class="fc" data-fad="${k}" data-h="fad" role="slider" tabindex="0"></span>${scale}</div><span class="db" data-db="${k}"></span>`;
$('.bay').innerHTML=LANES.map(([,n],k)=>`<div class="ch" data-k="${k}"><b>${n}</b><span class="ms"><button class="key m" data-m="${k}" data-h="m">M</button><button class="key s" data-s="${k}" data-h="s">S</button></span>${knob('pan',`data-pan="${k}" data-h="pan"`)}<span class="lr"><i>L</i><i>R</i></span>${fader(k)}</div>`).join('')
 +`<div class="ch ma"><b>Master</b><div class="mods">${[['Pro EQ','eq'],['Reverb','hall'],['Spin','pads']].map(([n,k])=>`<a class="mod off" id="mod-${k}" href="#plug" data-h="mod"><i class="lamp"></i>${n}</a>`).join('')}</div>${fader('m')}</div>`;
$('#bank').innerHTML=LANES.map(([,n,,ic],k)=>`<div data-k="${k}" title="${n}"><i class="led"><b></b></i><i class="ic" data-i="${ic}"></i></div>`).join('');
$('#slots').innerHTML=['Prism','Tune','Throw','Key','Choir','Compressor','Limiter','Delay','Drive','Stereo'].map(n=>`<span class="mod on"><i class="lamp"></i>${n}</span>`).join('');
$$('[data-i]').forEach(e=>e.style.setProperty('--i',`url(${ICONS[e.dataset.i]})`));

/* what the hands do */
const arc=(e,v)=>{const a=t=>[18+16.2*Math.sin(t*Math.PI*.75),18-16.2*Math.cos(t*Math.PI*.75)],[x,y]=a(v);$('path',e).setAttribute('d',Math.abs(v)<.02?'':`M18 1.8A16.2 16.2 0 0 ${v>0?1:0} ${x} ${y}`);e.style.setProperty('--v',v)};
$('#vol').innerHTML='<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" pathLength="100" transform="rotate(135 18 18)" stroke-dasharray="1.4 1.725"/><circle cx="18" cy="18" r="17" pathLength="100" transform="rotate(135 18 18)"/></svg>';
Object.assign($('#vol'),{tabIndex:0});$('#vol').setAttribute('role','slider');
const TICKS=24;
function knobs(){
 const solo=S.solo.some(x=>x);
 LANES.forEach((l,k)=>{const p=posOf(S.db[k]);
  $$(`[data-lev="${k}"]`).forEach(e=>{e.style.setProperty('--p',1-p);aria(e,say(S.db[k]),l[1])});$$(`[data-fad="${k}"]`).forEach(e=>{e.style.setProperty('--p',p);aria(e,say(S.db[k]),l[1])});$(`[data-db="${k}"]`).textContent=say(S.db[k]);
  $$(`[data-pan="${k}"]`).forEach(e=>{arc(e,S.pan[k]);const v=Math.round(S.pan[k]*100);aria(e,v?`${Math.abs(v)} ${v<0?'L':'R'}`:'C','Pan '+l[1])});
  $$(`[data-m="${k}"]`).forEach(b=>{b.setAttribute('aria-pressed',S.mute[k]);b.setAttribute('aria-label','Mute '+l[1])});$$(`[data-s="${k}"]`).forEach(b=>{b.setAttribute('aria-pressed',S.solo[k]);b.setAttribute('aria-label','Solo '+l[1])})});
 const f=$('[data-fad=m]');f.style.setProperty('--p',posOf(S.mdb));aria(f,say(S.mdb),'Master');$('[data-db=m]').textContent=say(S.mdb);
 const v=$('#vol'),[a,b]=$$('circle',v),n=Math.round(S.vol*TICKS),d=c=>Array.from({length:c},()=>'1.1 2.025').join(' ');a.style.strokeDasharray=`${d(TICKS)} 0 100`;b.style.strokeDasharray=n?`${d(n)} 0 100`:'0 100';v.style.setProperty('--v',S.vol*2-1);aria(v,Math.round(S.vol*100)+'%','Volume');
 S.apply();wake()}
const aria=(e,t,n)=>{e.setAttribute('aria-valuetext',t);e.setAttribute('aria-label',n)};
/* drag, arrows and double-click for anything with a value */
const turn=(e,o)=>{let from=null;const set=v=>{o.set(clamp(v,0,1));knobs();hint(e.dataset.h,e.getAttribute('aria-valuetext'))};
 e.addEventListener('pointerdown',p=>{if(p.button)return;p.preventDefault();e.setPointerCapture(p.pointerId);e.focus({preventScroll:true});from=[p.clientX,p.clientY,o.get()];if(o.jump){from[2]=clamp((p.clientX-e.getBoundingClientRect().left)/e.clientWidth,0,1);set(from[2])}});
 e.addEventListener('pointermove',p=>{if(from)set(from[2]+(o.jump?(p.clientX-from[0])/e.clientWidth:o.down?(p.clientY-from[1])/(e.parentElement.clientHeight-12):(from[1]-p.clientY+p.clientX-from[0])/150))});
 for(const t of['pointerup','pointercancel'])e.addEventListener(t,()=>from=null);
 e.addEventListener('dblclick',()=>{o.home();knobs()});
 e.addEventListener('keydown',k=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[k.key];if(!d)return;k.preventDefault();set(o.get()+d*(o.down?-1:1)*.02)})};
$$('[data-fad]').forEach(e=>{const k=e.dataset.fad;turn(e,k=='m'?{down:1,get:()=>posOf(S.mdb),set:v=>S.mdb=dbOf(v),home:()=>S.mdb=0}:{down:1,get:()=>posOf(S.db[k]),set:v=>S.db[k]=dbOf(v),home:()=>S.db[k]=LANES[k][4]})});
$$('[data-lev]').forEach(e=>{const k=e.dataset.lev;turn(e,{jump:1,get:()=>1-posOf(S.db[k]),set:v=>S.db[k]=dbOf(1-v),home:()=>S.db[k]=LANES[k][4]})});
$$('[data-pan]').forEach(e=>{const k=e.dataset.pan;turn(e,{get:()=>S.pan[k]/2+.5,set:v=>S.pan[k]=Math.abs(v-.5)<.02?0:v*2-1,home:()=>S.pan[k]=0})});
turn($('#vol'),{get:()=>S.vol,set:v=>S.vol=v,home:()=>S.vol=1});
const flip=(k,w)=>{S[w][k]=!S[w][k];knobs();if(!S.on)drawSong()};
$$('[data-m]').forEach(b=>b.onclick=()=>flip(+b.dataset.m,'mute'));$$('[data-s]').forEach(b=>b.onclick=()=>flip(+b.dataset.s,'solo'));
$$('.tile').forEach((t,k)=>t.onclick=()=>phone()&&flip(k,'mute'));

/* ---- the playlist: clips spell FORMA, then slide into the beat ---- */
const cv=$('#grid canvas'),cx=cv.getContext('2d');
const full=w=>[[0,w]],two=(w,s=2)=>[[0,s],[w-s,w]];
const GLY=[{w:6,r:[full(6),full(6),[[0,2]],[[0,2]],full(5.2),full(5.2),[[0,2]],[[0,2]],[[0,2]],[[0,2]]]},
 {w:6.4,r:[full(6.4),full(6.4),...Array(6).fill(two(6.4)),full(6.4),full(6.4)]},
 {w:6.4,r:[full(6.4),full(6.4),two(6.4),two(6.4),full(6.4),full(5.4),[[0,2],[2.7,4.9]],[[0,2],[3.2,5.4]],[[0,2],[3.7,5.9]],[[0,2],[4.2,6.4]]]},
 {w:8.6,r:[[[0,2.6],[6,8.6]],[[0,3.2],[5.4,8.6]],[[0,3.8],[4.8,8.6]],full(8.6),[[0,2],[2.6,6],[6.6,8.6]],[[0,2],[3.2,5.4],[6.6,8.6]],[[0,2],[3.8,4.8],[6.6,8.6]],...Array(3).fill(two(8.6))]},
 {w:6.4,r:[full(6.4),full(6.4),...Array(3).fill(two(6.4)),full(6.4),full(6.4),...Array(3).fill(two(6.4))]}];
const GAP=1,UNITS=GLY.reduce((a,g)=>a+g.w+GAP,-GAP);
const RUNS=LANES.map((l,r)=>{
 let x=0;const a=[];for(const g of GLY){for(const[p,q]of g.r[r])a.push([.02+.96*(x+p)/UNITS,.02+.96*(x+q)/UNITS]);x+=g.w+GAP}
 const C=r==0||r==2?[[0,4],[4,8],[8,12],[12,16]]:[[0,4],[4,7],[8,12],[12,16]];
 const n=C.map(()=>1);let left=a.length-4;
 while(left-->0){let k=0,m=0;C.forEach(([p,q],i)=>{if((q-p)/n[i]>m+.001){m=(q-p)/n[i];k=i}});n[k]++}
 const b=C.flatMap(([p,q],i)=>Array.from({length:n[i]},(_,j)=>[(p+(q-p)*j/n[i])/16,(p+(q-p)*(j+1)/n[i])/16,j==0,j==n[i]-1]));
 return a.map((s,i)=>({a:s,b:b[i]}));
});
const SPAN=NOTES.map(n=>{const k=n.map(x=>x[2]);return[Math.min(...k),Math.max(...k)]});
let W=0,H=0,morph=0,goal=0;
const fitCanvas=(c,w=c.clientWidth,h=c.clientHeight)=>{const q=DPR();if(c.width!=Math.round(w*q)||c.height!=Math.round(h*q)){c.width=Math.round(w*q);c.height=Math.round(h*q)}const g=c.getContext('2d');g.setTransform(q,0,0,q,0,0);return g};
const ease=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2;
const alpha=(h,a)=>`rgba(${unhex(h)},${a})`;
function clipBox(g,x,y,w,h,R,k,hot,head){
 g.beginPath();g.roundRect(x,y,w,h,R);g.fillStyle=alpha(k,hot);g.fill();
 if(head){g.save();g.clip();g.fillStyle=alpha(k,head[1]);g.fillRect(x,y,w,head[0]);g.restore()}
 g.beginPath();g.roundRect(x+.5,y+.5,Math.max(0,w-1),h-1,R);g.strokeStyle=alpha(k,.34);g.lineWidth=1;g.stroke()}
function drawSong(){
 W=cv.clientWidth;H=cv.clientHeight;if(!W)return;fitCanvas(cv);cx.clearRect(0,0,W,H);
 const h=H/10,p=S.pos(),head=h>33?Math.min(17,h*.38):Math.max(8,h*.3),grid=ease(morph);
 for(let r=0;r<10;r+=2){cx.fillStyle='rgba(255,255,255,.022)';cx.fillRect(0,r*h,W,h)}
 for(let i=0;i<64;i++){const bar=i%4==0;if(!bar&&W<700)continue;cx.fillStyle=`rgba(255,255,255,${bar?(i%16?.075:.12):.03})`;cx.fillRect(Math.round(i/64*W),0,1,H)}
 const solo=S.solo.some(x=>x);
 RUNS.forEach((runs,r)=>{
  const e=ease(clamp(morph*1.27-r*.03,0,1)),c=kol[r]||LANES[r][2],y=r*h+1,hh=h-2,off=S.mute[r]||(solo&&!S.solo[r])||(S.dead&&r<4),lv=S.on&&!off?level(r,p):0;
  for(const{a,b}of runs){
   const x0=a[0]+(b[0]-a[0])*e,x1=a[1]+(b[1]-a[1])*e,X=Math.round(x0*W)+(e>.98&&!b[2]?0:.5),w=Math.max(2,x1*W-X-(e>.98&&!b[3]?0:1.5)),now=S.on&&p>=b[0]&&p<b[1];
   const R=e>.98?[b[2]?5:0,b[3]?5:0,b[3]?5:0,b[2]?5:0]:5;
   cx.globalAlpha=off?.34:1;
   clipBox(cx,X,y,w,hh,R,c,.42-.17*e+(now?.07+.1*lv:0),[head,.78-.28*e+(now?.12:0)]);
   if(b[2]&&e>.5&&w>50&&head>11){cx.save();cx.beginPath();cx.rect(X,y,w-4,head);cx.clip();cx.globalAlpha*=(e-.5)*2;cx.fillStyle='#fff';cx.font='400 11px Inter,"Segoe UI",sans-serif';cx.textBaseline='middle';cx.fillText(LANES[r][1],X+6,y+head/2+.5);cx.restore()}
   // its notes, as the studio draws them
   const[lo,hi]=SPAN[r],top=y+head+3,bh=hh-head-6,s0=b[0]*256,s1=b[1]*256,u=w/(s1-s0);cx.fillStyle=alpha(c,.92);
   if(bh>4)for(let q=Math.floor(s0/64);q*64<s1;q++)for(const[st,ln,key]of NOTES[r]){const t=q*64+st;if(t<s0-.01||t>=s1-.2)continue;const nx=X+(t-s0)*u;
    if(hi==lo)cx.fillRect(nx+1,top,Math.max(1,Math.min(2,u*.5)),bh);
    else cx.fillRect(nx,top+(hi-key)/(hi-lo)*(bh-2),Math.max(1.5,Math.min(ln*u-1,X+w-nx-1)),bh>14?2:1.5)}
  }});
 cx.globalAlpha=1;
}

/* ---- your .flp ---- */
const fm=$('#map');let proj=null,shown=1;
const PAL=['#60a5fa','#34d399','#facc15','#fb923c','#f472b6','#a78bfa','#f87171','#94a3b8'],tint=k=>own?themed(PAL[k%8]):PAL[k%8];
function drawFlp(){
 const X=fm.clientWidth,Y=fm.clientHeight;if(!X)return;const g=fitCanvas(fm);g.clearRect(0,0,X,Y);
 for(let i=0;i<=64;i++){g.fillStyle=i%4?'#ffffff07':'#ffffff12';g.fillRect(Math.round(i*(X-1)/64),0,1,Y)}
 if(!proj)return;
 const it=proj.items;
 if(it.length){const tr=[...new Set(it.map(i=>i[2]))].sort((a,b)=>a-b),n=Math.max(tr.length,6),h=Math.min((Y-16)/n,34),B=Math.max(16,proj.beats),y0=(Y-h*tr.length)/2;
  for(const[p,l,t,k,m]of it){const r=tr.indexOf(t),x=p/B*X,w=Math.max(1.5,l/B*X-1);if(shown<1&&x/X>shown*1.15-r/n*.15)continue;
   g.globalAlpha=m?.3:1;const y=y0+r*h+1,hh=Math.max(1,h-2),c=tint(r);
   if(k=='a'){g.fillStyle=alpha(c,.3);g.fillRect(x,y+hh*.35,w,hh*.3)}
   else if(hh>7)clipBox(g,x,y,w,hh,Math.min(4,w/2),c,.32,[Math.max(3,hh*.36),.6]);else{g.fillStyle=alpha(c,.7);g.fillRect(x,y,w,hh)}}
 }else if(proj.roll?.length){const R=proj.roll;let lo=999,hi=0,B=1;for(const[p,l,k]of R){lo=Math.min(lo,k);hi=Math.max(hi,k);B=Math.max(B,p+l)}const h=Math.min(12,Y/(hi-lo+3));
  for(const[p,l,k]of R){if(p/B>shown)continue;g.fillStyle=alpha(accHex,.85);g.fillRect(p/B*X,Y-(k-lo+2)*h,Math.max(2,l/B*X-1),Math.max(1,h-1))}}
 g.globalAlpha=1;
}
function tellFlp(){
 const n=$('#nums'),m=$('#mods'),t=L[lang];
 if(!proj){n.innerHTML=`<div><b>${t.bad}</b></div>`;m.innerHTML='';m.hidden=true;return}
 const f=proj,clips=f.items.length,ver=f.version.split('.').slice(0,2).join('.'),N=v=>v.toLocaleString(lang=='ru'?'ru':'en');
 n.innerHTML=`<div><b>${esc(f.name)}</b><span class="cap">FL Studio ${esc(ver)}</span></div>`+[...(clips?[[clips,t.clips],[f.tracks,t.tracks]]:[]),[f.samples+f.audio+f.synths,t.sounds],[f.patterns,t.patterns],[f.notes,t.notes],[Math.round(f.tempo*100)/100,'bpm']].filter(([v])=>v>0).map(([v,c])=>`<div><b>${N(v)}</b><span class="cap">${c}</span></div>`).join('');
 const chips=(a,off)=>a.slice(0,14).map(([x,c])=>`<span class="mod one${off?' off':' on'}"><i class="lamp"></i>${esc(x)}${c>1?`<em>×${c}</em>`:''}</span>`).join('')+(a.length>14?`<span class="c2">${t.more} ${a.length-14}</span>`:'');
 m.hidden=false;m.innerHTML=(f.plugins.length?`<p>${t.willp}</p>${chips(f.plugins)}`:'')+(f.kept.length?`<p>${t.will}</p>${chips(f.kept)}`:'')+(f.lost.length?`<p>${t.lost}</p>${chips(f.lost,1)}`:`<p>${t.none}</p>`);
}
function showFlp(f,name){proj=f&&{...f,name};tellFlp();if(!f){shown=1;return drawFlp()}
 const t0=performance.now(),go=t=>{shown=clamp((t-t0)/900,0,1);drawFlp();if(shown<1)requestAnimationFrame(go)};go(t0)}
async function takeFile(file){if(!file)return;$('#flp').scrollIntoView({behavior:calm?'auto':'smooth'});
 try{const r=readFlp(await file.arrayBuffer());showFlp({...r,channels:0,items:r.items.map(i=>[i.pos,i.len,i.track,i.kind,i.mute])},file.name)}catch{showFlp(false)}$('#ex').hidden=false}
$('#file').onchange=e=>{takeFile(e.target.files[0]);e.target.value=''};
$('#pick').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();$('#file').click()}};
const example=()=>{showFlp(EXAMPLE,'beat 156.flp');$('#ex').hidden=true};$('#ex').onclick=example;
let deep=0;const isFile=e=>[...(e.dataTransfer?.types||[])].includes('Files'),drag0=on=>document.body.classList.toggle('drag',on);
addEventListener('dragenter',e=>{if(isFile(e)){deep++;drag0(true)}});addEventListener('dragleave',e=>{if(isFile(e)&&--deep<=0){deep=0;drag0(false)}});
addEventListener('dragover',e=>{if(isFile(e))e.preventDefault()});addEventListener('drop',e=>{if(!isFile(e))return;e.preventDefault();deep=0;drag0(false);takeFile(e.dataTransfer.files[0])});

/* ---- the hint box: the song's spectrum, or what is under the mouse ---- */
const tip=$('#tip'),tc=$('canvas',tip),lvl=new Float32Array(34),bins=new Uint8Array(2048);
function drawTip(){const w=tc.clientWidth,h=tc.clientHeight;if(!w)return;const g=fitCanvas(tc);g.clearRect(0,0,w,h);if(S.on)S.an.getByteFrequencyData(bins);
 const n=34,st=(w-22)/n;for(let i=0;i<n;i++){let v=0;if(S.on){const a=40*400**(i/n),b=40*400**((i+1)/n),q=S.ctx.sampleRate/4096;for(let j=Math.floor(a/q);j<=b/q;j++)v=Math.max(v,bins[j]||0);v=clamp((v/255-.25)*1.35,0,1)}
  lvl[i]+=(v-lvl[i])*(v>lvl[i]?.6:.18);g.fillStyle=`rgba(${acc},${.45+.5*lvl[i]})`;const z=Math.max(1,lvl[i]*(h-14));g.fillRect(11+i*st,h-6-z,Math.max(1,st-1.5),z)}}
let tipT=0;function hint(k,val){clearTimeout(tipT);const t=k&&L[lang].h[k];tip.classList.toggle('say',!!t);if(t)$('p',tip).textContent=val?`${val} · ${t.split(/[:.]/)[0]}`:t;else if(!S.on)drawTip()}
if(mouse){addEventListener('pointerover',e=>{const h=e.target.closest?.('[data-h]');hint(h?.dataset.h)})}

/* ================= one clock ================= */
let last=0,raf=0;
const seen=e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
const wake=()=>{if(!raf){last=0;raf=requestAnimationFrame(frame)}};
const leds=$$('#mix .ch').map(c=>$$('.led b',c)),bank=$$('#bank .led b'),cells=$$('#bank>div'),held=new Float32Array(12),wavb=new Float32Array(1024);
let quiet=true;
function frame(t){
 raf=0;const dt=last?Math.min(200,t-last):16;last=t;let more=S.on||morph!=goal;
 if(morph!=goal)morph=goal>morph?Math.min(goal,morph+dt/1150):Math.max(goal,morph-dt/800);
 const p=S.pos(),top=scrollY<$('#top').offsetHeight;
 if(top)drawSong();
 if(S.on){if(top)$$('.ph').forEach(e=>e.style.transform=`translateX(${p*W}px)`);const s=p*DUR;$('#time').textContent=`0:${String(Math.floor(s)).padStart(2,'0')}.${String(Math.floor(s%1*100)).padStart(2,'0')}`;drawTip()}
 // meters: up at once, down slowly
 const fall=dt/430;let any=0;
 for(let k=0;k<11;k++){let v=0;if(S.on){if(k<10)v=S.gain(k)&&level(k,p)**1.1*.82*Math.min(1.15,S.gain(k)**.5);else{S.meter.getFloatTimeDomainData(wavb);let m=0;for(const x of wavb)m=Math.max(m,Math.abs(x));v=clamp(1+Math.log10(Math.max(m,1e-4))*.5,0,1)}}
  held[k]=Math.max(v,held[k]-fall);any+=held[k];
  if(top)leds[k].forEach((b,i)=>b.style.setProperty('--v',clamp(held[k]*(1-(i?.04:0)),0,1).toFixed(3)));if(k<10)bank[k].style.setProperty('--v',clamp(held[k],0,1).toFixed(3))}
 if(any>.01)more=true;
 if(S.on&&seen(eq))drawEq();
 if(!S.on&&any>.01)drawTip();
 if(more)raf=requestAnimationFrame(frame);
}

/* ---- play ---- */
const GLYPH={play:'M7 4.8v14.4a.9.9 0 0 0 1.4.8l11-7.2a.9.9 0 0 0 0-1.6l-11-7.2A.9.9 0 0 0 7 4.8z',pause:'M7 4.5h3.4v15H7zM13.6 4.5H17v15h-3.4z'};
function state(){const on=S.on;document.body.classList.toggle('play',on);goal=on?1:S.rest?1:0;$('#play path').setAttribute('d',GLYPH[on?'pause':'play']);$('#play').classList.toggle('on',on);$('#play').setAttribute('aria-label',on?'Pause':'Play');$('#stop').setAttribute('aria-label','Stop');
 $('#hint').textContent=on?L[lang].on:T[lang].hint0;pads();lamps();wake()}
let busy=null,at=0;
const start=(from=at)=>S.on?Promise.resolve():busy??=(async()=>{const slow=setTimeout(()=>$('#hint').textContent=L[lang].load,250);
 try{await S.play(from);clearTimeout(slow);S.rest=false;state()}catch(e){clearTimeout(slow);$('#hint').textContent=L[lang].fail;throw e}finally{busy=null}})();
const halt=keep=>{at=keep?S.pos():0;S.stop();S.rest=keep;state();drawEq();if(!keep)$('#time').textContent='0:00.00'};
const toggle=()=>S.on?halt(true):start().catch(()=>{});
$('#play').onclick=toggle;$('#stop').onclick=()=>halt(false);
for(const e of[$('#song'),$('#play')])e.addEventListener('pointerenter',()=>S.load().catch(()=>{}),{once:true});
addEventListener('keydown',e=>{if(e.code=='Space'&&!e.target.closest?.('button,a,input,label,canvas')){e.preventDefault();toggle()}});
for(const e of[$('#grid'),$('#rul')])e.addEventListener('click',v=>{const r=$('#grid').getBoundingClientRect();let q=clamp((v.clientX-r.left)/r.width,0,.999);if(e.id=='rul')q=Math.floor(q*16)/16;
 if(S.on){S.seek(q);wake()}else start(morph>.5?q:at).catch(()=>{})});
const lamps=()=>{const on={eq:S.on&&Math.abs(S.g)>.2,hall:S.on&&S.hold,pads:S.on&&S.pad>0};for(const k in on){const m=$('#mod-'+k);m.classList.toggle('off',!on[k]);m.classList.toggle('on',on[k])}};

/* ---- crash ---- */
const wait=ms=>new Promise(r=>setTimeout(r,ms));let falling=false;
$('#boom').onclick=async()=>{if(falling)return;falling=true;const d=$('.drop'),s=$('#status'),dead=on=>cells.forEach((c,k)=>c.classList.toggle('dead',on&&k<4));
 try{if(!S.on){await start();await wait(1500)}d.className='drop fall';S.crash();dead(true);wake();s.textContent=L[lang].st1;await wait(2900);d.className='drop back';S.alive();dead(false);s.textContent=L[lang].st2;$('#boom').textContent=L[lang].again}catch{}falling=false};

/* ---- Pro EQ: the window is a picture, its graph is alive ---- */
const eq=$('#eq'),bars=new Uint8Array(2048);
const X0=-.0013,X1=1,Y0=.3141,DB=.02862;   // where 20 Hz, 20 kHz, 0 dB and one decibel are in that window
const fx=f=>X0+(X1-X0)*Math.log(f/20)/Math.log(1000),xf=x=>20*1000**((x-X0)/(X1-X0));
function drawEq(){
 const w=eq.clientWidth,h=eq.clientHeight;if(!w)return;const g=fitCanvas(eq);g.clearRect(0,0,w,h);
 if(S.on&&S.an){S.an.getByteFrequencyData(bars);const nyq=S.ctx.sampleRate/2;g.beginPath();g.moveTo(0,h);
  for(let x=0;x<=w;x+=2){const a=xf(x/w)/nyq*2048,b=xf((x+3)/w)/nyq*2048;let v=0;
   if(b-a<1.5){const i=Math.floor(a),u=a-i;v=(bars[i]||0)*(1-u)+(bars[i+1]||0)*u}else for(let i=Math.floor(a);i<=b;i++)v=Math.max(v,bars[i]||0);
   g.lineTo(x,h-Math.max(0,v/255-.12)*(1+.1*Math.log2(Math.max(40,xf(x/w))/400))*h*.92)}
  g.lineTo(w,h);const f=g.createLinearGradient(0,h*.2,0,h);f.addColorStop(0,`rgba(${acc},.8)`);f.addColorStop(1,`rgba(${acc},.12)`);g.fillStyle=f;g.fill()}
 const r=f=>{const A=10**(S.g/40),u=f/S.f,Q=1.1,n=(1-u*u)**2+(A*u/Q)**2,d=(1-u*u)**2+(u/(A*Q))**2;return 10*Math.log10(n/d)};
 g.beginPath();for(let x=0;x<=w;x+=2)g.lineTo(x,(Y0-r(xf(x/w))*DB)*h);
 g.lineWidth=2;g.strokeStyle='#fff';g.stroke();g.lineTo(w,Y0*h);g.lineTo(0,Y0*h);g.fillStyle=`rgba(${acc},.24)`;g.fill();
 const px=fx(S.f)*w,py=(Y0-S.g*DB)*h,dot=(R,c)=>{g.beginPath();g.arc(px,py,R,0,7);g.fillStyle=c;g.fill()};dot(16,`rgba(${acc},.3)`);dot(8,accHex);g.lineWidth=2;g.strokeStyle='#fff';g.stroke();
}
const tune=(f,g)=>{S.tone(clamp(f,30,18000),clamp(g,-15,9));lamps();if(!S.on)drawEq()};
const pull=e=>{const r=eq.getBoundingClientRect();tune(xf(clamp((e.clientX-r.left)/r.width,.03,.99)),(Y0-(e.clientY-r.top)/r.height)/DB)};
eq.onpointerdown=e=>{eq.setPointerCapture(e.pointerId);eq.hot=1;pull(e);start().catch(()=>{})};eq.onpointermove=e=>eq.hot&&pull(e);eq.onpointerup=eq.onpointercancel=()=>eq.hot=0;
eq.ondblclick=()=>tune(900,0);
eq.onkeydown=e=>{const k={ArrowLeft:[.9,0],ArrowRight:[1.11,0],ArrowUp:[1,1.5],ArrowDown:[1,-1.5]}[e.key];if(!k)return;e.preventDefault();tune(S.f*k[0],S.g+k[1]);start().catch(()=>{})};

/* ---- Reverb: hold the hall ---- */
const hall=$('#hall');let want=false;
const wash=on=>{hall.classList.toggle('held',on);S.wash(on);lamps()};
const press=()=>{want=true;hall.classList.add('held');if(S.on)wash(true);else start().then(()=>setTimeout(()=>want&&wash(true),350)).catch(()=>hall.classList.remove('held'))},lift=()=>{want=false;wash(false)};
hall.onpointerdown=e=>{hall.setPointerCapture(e.pointerId);press()};hall.onpointerup=hall.onpointercancel=lift;hall.oncontextmenu=e=>e.preventDefault();
hall.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();if(!e.repeat)press()}};hall.onkeyup=hall.onblur=()=>want&&lift();

/* ---- Spin: its pads, where they are in its window ---- */
const PX=[0,25.34,50.68,75.93],PY=[0,25.87,51.57,77.1];
$('#pads').innerHTML=S.padNames.map((n,i)=>`<button style="left:${PX[i%4]}%;top:${PY[i/4|0]}%" aria-label="${n}" aria-pressed="false"></button>`).join('');
const pads=()=>$$('#pads button').forEach((b,i)=>b.setAttribute('aria-pressed',S.on&&S.pad==i&&i>0));
$$('#pads button').forEach((b,i)=>b.onclick=()=>start().then(()=>{S.setPad(S.pad==i?0:i);pads();lamps()}).catch(()=>{}));

/* ---- sixty themes ---- */
const card=r=>{const t=look(r);return`<button class="tc" data-n="${t.name}" aria-pressed="false" style="--x0:${surfOf(t,.09,.26)};--x1:${t.b[0]};--x3:${t.b[2]};--xa:${hex(accentOf(t))}"><i></i>${t.name}</button>`};
function listLooks(){const sp=THEMES.filter(t=>KIND.special.includes(t[0])),ca=THEMES.filter(t=>KIND.calm.includes(t[0])),re=THEMES.filter(t=>!sp.includes(t)&&!ca.includes(t)),y=$('#looks').scrollTop;
 $('#looks').innerHTML=[re,ca,sp].map((a,i)=>`<h3>${L[lang].cat[i]}</h3><div>${a.map(card).join('')}</div>`).join('');$('#looks').scrollTop=y;$$('.tc').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n==theme.name))}
$('#looks').onclick=e=>{const b=e.target.closest('.tc');if(b)setTheme(THEMES.find(t=>t[0]==b.dataset.n))};
$('#own').onclick=()=>{own=!own;$('#own').setAttribute('aria-pressed',own);setColours();drawSong();drawFlp()};

/* ---- films play while they are on screen ---- */
const vids=$$('video[data-v]'),roll=v=>{if(v.paused){v.run=0;return}if(!plain())tintFilm(v);v.requestVideoFrameCallback?v.requestVideoFrameCallback(()=>roll(v)):requestAnimationFrame(()=>roll(v))};
vids.forEach(v=>{v.poster=`m/${v.dataset.v}.webp?v=b395f403`;v.src=`m/${v.dataset.v}.mp4?v=b395f403`;v.onplaying=()=>{if(!v.run){v.run=1;roll(v)}};v.onloadeddata=()=>!plain()&&tintFilm(v)});
const films=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});vids.forEach(v=>films.observe(v));
/* with the system's animations off nothing starts by itself: each film gets a play key */
if(calm)vids.forEach(v=>{const b=document.createElement('button'),box=v.parentElement;b.className='key on roll';b.setAttribute('aria-label','Play');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.8v14.4a.9.9 0 0 0 1.4.8l11-7.2a.9.9 0 0 0 0-1.6l-11-7.2A.9.9 0 0 0 7 4.8z"/></svg>';box.append(b);
 b.onclick=()=>v.play().catch(()=>{});v.addEventListener('play',()=>b.hidden=true);v.addEventListener('pause',()=>b.hidden=false);box.addEventListener('click',e=>{if(!b.contains(e.target)&&!v.paused)v.pause()})});
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);load(e.target.dataset.p||e.target.dataset.v)}}),{rootMargin:'900px'});$$('canvas.pic,video[data-v]').forEach(c=>near.observe(c));

/* ---- language, sizes ---- */
function setLang(l){
 lang=l;document.documentElement.lang=l;$$('[data-t]').forEach(e=>e.textContent=T[l][e.dataset.t]);$('#l-ru').setAttribute('aria-pressed',l=='ru');$('#l-en').setAttribute('aria-pressed',l=='en');
 $$('[data-go]').forEach(e=>e.innerHTML=l=='ru'?`<a class="key on big" href="${TG}">Заявка в Telegram</a><a class="txt" href="${DC}">Discord, на английском</a>`:`<a class="key on big" href="${DC}">Apply on Discord</a><a class="txt" href="${TG}">Telegram, in Russian</a>`);
 $('#qa').innerHTML=QA[l].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 hall.setAttribute('aria-label',L[l].h.hall);eq.setAttribute('aria-label',L[l].h.eq);$('#pick').setAttribute('aria-label',T[l].pick);listLooks();state();tellFlp();
}
$('#l-ru').onclick=()=>{setLang('ru');mem.set('lang','ru')};$('#l-en').onclick=()=>{setLang('en');mem.set('lang','en')};
proj={...EXAMPLE,name:'beat 156.flp'};$('#ex').hidden=true;
/* a link can ask for a language: ?lang=en */
setLang((/[?&]lang=(ru|en)\b/.exec(location.search)||[])[1]||mem.get('lang')||((navigator.languages||[navigator.language]).some(x=>/^(ru|uk|be|kk)/i.test(x))?'ru':'en'));
setTheme(THEMES[0]);knobs();
document.fonts.ready.then(()=>{drawSong();drawFlp()});
let picT=0;new ResizeObserver(()=>{drawSong();drawFlp();drawEq();drawTip();clearTimeout(picT);picT=setTimeout(pics,160)}).observe(document.body);
