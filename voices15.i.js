/* 10.1.i: sampled cast dialogue extension, local coverage audit. */
const voice101={manifest:null,cache:new Map(),loaded:new Set(),seen:{},filter:'all',back:'settings',key:''};
const v101t=(en,ja,id)=>local84(l84(en,ja,id));
const v101norm=s=>voice910Norm(String(s??'').replace(/[📕✏️🎒🍚🔊]/gu,'').replace(/\uFE0F/g,''));
const v101roles=()=>cast.map(c=>c.name);
try{voice101.seen=JSON.parse(localStorage.getItem('mojimo101.voiceMissing')||'{}')||{};if(!localStorage.getItem('mojimo910.voice'))voice910.prefs.autoplay=true}catch{}
const v101OldMatch=voice910Match;
voice910Match=function(n,s){const m=v101OldMatch(n,s);if(m)return m;const a=VOICEPACK910[n]?.clips||[],k=v101norm(s);if(!k)return null;const i=a.findIndex(c=>c?.file&&v101norm(c.text)===k);return i<0?null:{name:n,index:i,clip:a[i]}};
function v101Available(n,s){return !!voice910Match(n,s)||!!voice101.manifest?.roles?.[n]?.recorded?.some(x=>v101norm(x)===v101norm(s))}
function v101Note(n,s){if(!v101roles().includes(n)||!s||!ja842.test(s)||s.length>240||v101Available(n,s))return;const k=v101norm(s),list=voice101.seen[n]??=[];if(k&&!list.some(x=>v101norm(x)===k)&&list.length<400){list.push(s);try{localStorage.setItem('mojimo101.voiceMissing',JSON.stringify(voice101.seen))}catch{}}}
function v101Load(n){if(!n||voice101.loaded.has(n))return Promise.resolve();if(voice101.cache.has(n))return voice101.cache.get(n);const e=voice101.manifest?.roles?.[n];if(!e?.file)return Promise.resolve();const p=fetch(e.file,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('pack');return r.json()}).then(rows=>{if(!Array.isArray(rows))throw Error('pack');const v=VOICEPACK910[n]??={clips:[]};for(const c of rows)if(c?.text&&c.file?.startsWith('data:audio/mpeg;base64,')&&!voice910Match(n,c.text))v.clips.push(c);voice101.loaded.add(n)}).catch(()=>{});voice101.cache.set(n,p);return p}
function v101Speaker(el){const msg=el.closest?.('.message842,.phone-bubble842');if(msg)return msg.matches('.you842,.out,.me,.sent842,.mine842')?chosen:(ui841.contact||schedule84()?.active?.friends?.[0]||null);const root=el.closest?.('.motion-dialogue844,.daily-vn-dialogue844,.memory-dialogue880,.story-dialogue843,.vn-dialogue842,.hanami-dialogue814,.dinner-dialogue890');const label=root?.querySelector('.vn-name842,.story-speaker843,strong,header b')?.textContent;return voice910Name(label)||voice910Speaker(el)}
function v101Play(n,s,b,auto=false){if(!voice910CanHear()||!n)return false;const m=voice910Match(n,s);if(m)return voice910Play(n,m.index,b);if(!v101Available(n,s))return false;const key=voice101.key;v101Load(n).then(()=>{if(!voice910CanHear()||(auto&&key!==voice101.key)||(b&&!b.isConnected))return;const a=voice910Match(n,s);if(a)voice910Play(a.name,a.index,b)});return true}
const v101Selector='.message842 span[lang="ja"],.phone-bubble842 [lang="ja"],.motion-dialogue844 p[lang="ja"],.daily-vn-dialogue844 p[lang="ja"],.memory-dialogue880 p[lang="ja"],.story-dialogue843 p[lang="ja"],.hanami-line814 b[lang="ja"],.dinner-friendline890 [lang="ja"],.vn-dialogue842 p[lang="ja"]';
function v101Decorate(){if(!voice910CanHear()||!app.querySelectorAll)return;for(const el of app.querySelectorAll(v101Selector)){if(el.closest('button,.locked848,[data-kana-drill850]'))continue;const n=v101Speaker(el),s=voice910Text(el);if(!n||!s||!ja842.test(s)||!v101roles().includes(n))continue;v101Note(n,s);if(!v101Available(n,s))continue;let b=el.querySelector('.voice820');if(!b){b=document.createElement('button');b.type='button';b.className='voice820 voice910-recorded voice101-play';b.textContent='♪';el.appendChild(b)}b.title=v101t('Play recorded voice','こえを きく','Putar suara rekaman');b.setAttribute('aria-label',b.title);b.onclick=e=>{e.stopPropagation();v101Play(n,s,b)}}}
function v101Auto(){
 if(!voice910CanHear()||!voice910.prefs.autoplay||!voice910.unlocked||hanaeReadScene1010())return;
 const d=view==='schoolDay'?schedule84():null,a=d?.active;
 if(a?.id==='text'&&a.phase==='play'&&a.text847){
  const nodes=[...app.querySelectorAll('.message842 span[lang="ja"]')],thread=[d.day,d.slot,a.friends?.[0]].join('|');
  if(voice101.phoneThread!==thread){voice101.phoneThread=thread;voice101.phoneSeen=nodes.length;return}
  const start=voice101.phoneSeen||0;voice101.phoneSeen=nodes.length;
  if(nodes.length<=start)return;
  const key='phone|'+thread+'|'+nodes.length;voice101.key=key;
  const spoken=nodes.slice(start).map(e=>[v101Speaker(e),voice910Text(e)]).filter(([n,s])=>v101roles().includes(n)&&v101Available(n,s));
  (async()=>{for(const [n] of spoken)await v101Load(n);if(voice101.key!==key||!voice910CanHear())return;
   const next=i=>{if(i>=spoken.length||voice101.key!==key||!voice910CanHear())return;const [n,s]=spoken[i],m=voice910Match(n,s);if(!m||!voice910Play(n,m.index,null,{done:()=>next(i+1),fail:()=>next(i+1)}))next(i+1)};next(0)
  })();return;
 }
 voice101.phoneThread=null;
 const el=app.querySelector('.motion-dialogue844 p[lang="ja"],.daily-vn-dialogue844 p[lang="ja"],.memory-dialogue880 p[lang="ja"],.hanami-line814 b[lang="ja"],.dinner-friendline890 [lang="ja"]');
 if(!el){voice101.key='';return}const n=v101Speaker(el),s=voice910Text(el);if(!v101roles().includes(n)||!s)return;
 const key=[view,d?.day,d?.slot,a?.id,a?.q,n,v101norm(s)].join('|');if(key===voice101.key)return;voice101.key=key;
 if(voice910.active?.name===n&&v101norm(voice910Entry(n,voice910.active.index)?.text)===v101norm(s))return;
 v101Play(n,s,null,true)
}
function v101Expected(n){let ls=[...(voice101.manifest?.expected||[]),...(voice101.manifest?.roles?.[n]?.expected||[]),...(typeof context880!=='undefined'?(context880[n]||[]).map(x=>x[0]):[]),...(typeof story880!=='undefined'?(story880[n]||[]).map(x=>x.line[0]):[]),...(typeof hanamiPhrases814!=='undefined'?hanamiPhrases814.map(x=>x.line):[]),...(voice101.seen[n]||[])];return [...new Map(ls.filter(Boolean).map(x=>[v101norm(x),x])).values()]}
function v101Open(){if(view!=='schoolDay'||!schedule84())return;voice101.back=ui841.open||'settings';ui841.open='voice101';ui841.hide=false;render()}
function v101Pick(n){voice101.filter=n;render()}
function v101Close(){ui841.open=voice101.back;ui841.hide=false;render()}
function v101Panel(){const stats=v101roles().map(n=>{const all=v101Expected(n),missing=all.filter(s=>!v101Available(n,s));return {n,all,missing,recorded:all.length-missing.length}}),x=stats.find(z=>z.n===voice101.filter),covered=stats.reduce((s,x)=>s+x.recorded,0),total=stats.reduce((s,x)=>s+x.all.length,0);let h='<button class="paper-small841" onclick="v101Close()">‹ '+esc(v101t('Settings','せってい','Pengaturan'))+'</button><h2>'+esc(v101t('Voice coverage · Test','ボイス・テスト','Cakupan suara · Tes'))+'</h2><p>'+esc(v101t('Tracked Japanese lines','チェックした 日本語の せりふ','Dialog Jepang terlacak'))+' · '+covered+' / '+total+'</p><progress max="'+Math.max(1,total)+'" value="'+covered+'"></progress><div class="voice101-grid">'+stats.map(z=>'<button class="'+(z.n===voice101.filter?'picked':'')+'" onclick="v101Pick('+esc(JSON.stringify(z.n))+')"><b>'+esc(z.n)+'</b><small>'+z.recorded+'/'+z.all.length+'</small></button>').join('')+'</div>';if(x)h+='<h3>'+esc(x.n)+' · '+x.missing.length+' '+esc(v101t('unrecorded','まだ ろくおんなし','belum direkam'))+'</h3><div class="voice101-missing">'+x.missing.map(s=>'<p lang="ja">'+esc(s)+'</p>').join('')+'</div>';return h+'<p class="alpha-small">'+esc(v101t('Tracked lines only, not all possible dialogue. Missing recordings stay silent; newly encountered lines are logged locally. Hanae narration is separate.','ろくおんした せりふだけ。まだ ない せりふは おとが ありません。','Hanya dialog terlacak. Dialog tanpa rekaman tetap diam; data tersimpan di perangkat.'))+'</p>'}
const v101Menu=menuContent841;menuContent841=function(d,a,p){if(ui841.open==='voice101')return {kind:'voice910',html:v101Panel()};const m=v101Menu(d,a,p);if(m?.kind==='settings')m.html+='<button class="paper-small841" onclick="v101Open()">'+esc(v101t('Voice coverage (test)','ボイスの テスト','Cakupan suara (tes)'))+' ›</button>';return m};
const v101OldClose=close841;close841=function(){if(ui841.open==='voice101'){v101Close();return}return v101OldClose()};
const v101OldRender=render;render=function(){const r=v101OldRender();v101Decorate();v101Auto();return r};
history8111.unshift(['10.1.i',CH8111('Expanded recorded dialogue','ボイスの ついか','Perluasan rekaman suara'),[CH8111('Added recorded Japanese character dialogue, replay controls and a local coverage tracker. Missing lines remain silent.','キャラクターの 日本語ボイスと テスト。','Rekaman dialog Jepang, pemutaran ulang, dan cakupan suara. Dialog tanpa rekaman tetap diam.')]]);
fetch('mojimo-voice101-manifest.i.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('manifest');return r.json()}).then(async m=>{voice101.manifest=m;v101Decorate();const names=v101roles().filter(n=>n!==chosen);if(chosen)names.unshift(chosen);if(view==="select"||view==="intro")await new Promise(resolve=>setTimeout(resolve,3500));await Promise.all(Array.from({length:2},async()=>{while(names.length){await v101Load(names.shift());if(document.visibilityState==="visible")v101Decorate();await new Promise(resolve=>setTimeout(resolve,100))}}));if(ui841.open==='voice101'&&view==='schoolDay')render()}).catch(()=>{});

