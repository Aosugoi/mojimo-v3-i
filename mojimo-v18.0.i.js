/* Mojimo Academy 18.0.i | additive extension of 17.5.i.
   The existing save format, JLPT placement, story progress and prior builds remain untouched. */
const version18='18.0.i';
const T18=(en,ja,id)=>L13(en,ja,id);
function academicYear18(d){const day=date814(d);return day.getUTCFullYear()-(day.getUTCMonth()<3?1:0)}
function academicTerm18(d){const m=date814(d).getUTCMonth();return m>=3&&m<=7?1:m>=8&&m<=11?2:3}
function termLabel18(i){return [null,T18('First term','１がっき','Semester pertama'),T18('Second term','２がっき','Semester kedua'),T18('Third term','３がっき','Semester ketiga')][i]}
function academic18(d){return d.academic18??={events:{},abilities:{},chapters:{}}}
function allTermGrades18(d,year,term){
 const seasonIds=term===1?[0,1]:term===2?[2]:[3],out=[];
 for(const [key,entry] of Object.entries(log13(d))){
  const parts=key.split('-'),y=Number(parts[0]),season=Number(parts[1]),level=Number(parts[2]);
  if(y!==year||!seasonIds.includes(season)||!entry||(!entry.mid&&!entry.final))continue;
  for(const type of ['mid','final'])if(entry[type])out.push({type,season,level,score:entry[type].score,rank:entry[type].rank,total:entry[type].list?.length||22,day:entry[type].day});
 }
 return out.sort((a,b)=>a.season-b.season||(a.day||0)-(b.day||0))
}
function termScore18(rows){return rows.length?Math.round(rows.reduce((n,r)=>n+r.score,0)/rows.length):null}
function termSummary18(d,year,i){
 const rows=allTermGrades18(d,year,i),score=termScore18(rows);
 return {rows,score,done:rows.some(x=>x.type==='mid')&&rows.some(x=>x.type==='final')}
}
function calendar18(){
 const d=schedule84(),y=academicYear18(d),current=academicTerm18(d),L=T18;
 let body='<p>'+L('April to March · three terms · August study break','４がつから ３がつ・３がっき','April sampai Maret · tiga semester')+' · '+bandName1000()+'</p><div class="term18">';
 for(let i=1;i<=3;i++){
  const s=termSummary18(d,y,i);
  body+='<section class="'+(i===current?'now18':'')+'"><small>'+['','Apr–Aug','Sep–Dec','Jan–Mar'][i]+'</small><h3>'+termLabel18(i)+'</h3><strong>'+(s.score===null?'◇':s.score+'%')+'</strong><p>'+s.rows.length+' '+L('recorded exams','テストの きろく','ujian tercatat')+'</p><small>'+(s.done?'✓ '+L('Midterm & final recorded','ちゅうかん・きまつ','Ujian tengah dan akhir tercatat'):L('Keep studying and sit your exams','べんきょうと テストを つづけよう','Lanjutkan belajar dan ujian'))+'</small></section>'
 }
 body+='</div><article>'+button166('close166();hub13(1)',L('Exams, rankings & report cards','テストと せいせき','Ujian, peringkat, rapor')+' →')+button166('close166();events18()',L('School events','がっこうの ぎょうじ','Acara sekolah')+' →')+button166('close166();yearbook18()',L('Yearbook','アルバム','Buku tahunan')+' →')+'</article>';
 sheet175(L('Academic year','がくねん','Tahun akademik')+' · '+y+'–'+(y+1),body)
}
const reportBase18=report13;
report13=function(d){
 const year=academicYear18(d),term=academicTerm18(d),s=termSummary18(d,year,term),L=T18;
 return '<div class="report18"><small>'+year+'–'+(year+1)+' · '+termLabel18(term)+'</small><h3>'+L('Term report','がっきの せいせき','Rapor semester')+' · '+(s.score===null?'◇':s.score+'%')+'</h3><p>'+L('Includes recorded midterms and finals. The original exam results remain below.','ちゅうかんと きまつの きろく。','Termasuk ujian tengah dan akhir yang tercatat.')+'</p>'+button166('calendar18()',L('Three-term calendar','３がっきの カレンダー','Kalender semester')+' →')+'</div>'+reportBase18(d)
};

/* 17.7 | A fourth, year-aware chapter for every classmate after the existing 3 scenes. */
function bondStage18(d,n){
 const hearts=rel880(d,n)?.count||0,chapters=arc17(d,n).choices?.length||0;
 return {hearts,chapters,year:Math.max(1,schoolYear851(d)+1)}
}
function coda18(i){
 const d=schedule84(),n=cast[i]?.name;if(!n||!plots17[n]||!available12(d)||active143(visit12)||!contact880(d,n))return;
 const stage=bondStage18(d,n),record=diary125(d,n),year=academicYear18(d),L=T18;
 if(stage.chapters<3||stage.hearts<5)return;
 const c=record.coda18??={},old=c[year],p=portrait163(n),project=title17(n);
 const passage=stage.year===1?L('Our story does not end at the festival. What should we remember?','まつりの あとの おもいで。','Kisah kita berlanjut setelah festival.'):
  L('Another school year. Our friendship has changed, but the project is still ours.','また １ねん。おもいでは つづく。','Tahun ajaran baru. Persahabatan terus tumbuh.');
 const dialog=sheet175(name13(n)+' · '+L('A new chapter','あたらしい おはなし','Bab baru'),'<div class="spread17"><div style="background-image:url('+p.src+');background-position:'+p.x+'% '+p.y+'%"></div><section><h3>'+project+'</h3><p>'+passage+'</p><p>'+L('Year','がくねん','Tahun')+' '+stage.year+' · ♡ '+stage.hearts+'</p><article></article></section></div>');
 const body=dialog.querySelector('article');
 if(old){body.innerHTML='<p>✓ '+L(old===1?'We promised to meet again.':'We kept a memory of this year.','おもいでを たいせつに。','Kenangan tahun ini tersimpan.')+'</p>'+button166('close166()',L('Back','もどる','Kembali'));return}
 [L('Make a keepsake together','いっしょに つくろう','Buat kenang-kenangan bersama'),L('Promise to return next year','また らいねん あおう','Berjanji bertemu tahun depan')].forEach((label,j)=>{
 const btn=document.createElement('button');btn.textContent=label;body.append(btn);
 btn.onclick=()=>{
  if(record.coda18?.[year]||!available12(d))return;
  (record.coda18??={})[year]=j+1;earn14(d,n);saveDay84();dialog.close();coda18(i)
 }
 })
}
const friendBase18=friend13;
friend13=function(d,n){
 const stage=bondStage18(d,n),L=T18,locked=stage.chapters<3||stage.hearts<5;
 return friendBase18(d,n)+'<div class="coda18"><small>'+L('Year','がくねん','Tahun')+' '+stage.year+' · '+L('Growing together','いっしょに せいちょう','Tumbuh bersama')+'</small><p>'+L('A new personal chapter each academic year','まいとし あたらしい おはなし','Bab pribadi baru tiap tahun')+'</p>'+(locked?'<small>'+L('Complete three story scenes and reach five friendship hearts.','３つの おはなしと ♡５で オープン。','Selesaikan tiga cerita dan lima hati pertemanan.')+'</small>':button166('coda18('+idx13(n)+')',L('Next chapter','つぎの おはなし','Bab berikutnya')+' →'))+'</div>'
};

/* 17.8 | Seven personal companion skills, unlocked at the first evolved stage. */
const abilities18={
 Nekorin:['Curiosity Sense','きづきの ちから','Naluri penasaran','Reveal how many review cards are due','ふくしゅうを しらべる','Tampilkan kartu ulasan'],
 Inumaru:['Brave Sprint','ゆうきの ダッシュ','Lari pemberani','Find ¥50 for campus supplies','５０えん みつける','Dapat ¥50'],
 Upamaru:['Gentle Dream','やさしい ゆめ','Mimpi lembut','Restore one friendship heart','♡１を もらう','Dapat satu hati'],
 Usamochi:['Kindness Bloom','やさしさの はな','Bunga kebaikan','Strengthen an invited friendship','ともだちと なかよく','Pererat persahabatan'],
 Fukumaru:['Study Spark','べんきょうの ひかり','Semangat belajar','Earn one study point','べんきょう＋１','Dapat satu poin belajar'],
 Kirarin:['Star Charm','ほしの おまもり','Jimat bintang','Find one arcade ticket','チケットを もらう','Dapat satu tiket'],
 Kitsune:['Fox Fortune','きつねの うん','Keberuntungan rubah','Earn ¥100','１００えん もらう','Dapat ¥100']
};
function petStage18(d){return Math.max(0,Math.min(4,Number(realGrowth812(d))||0))}
function ability18(){
 const d=schedule84(),g=visit12,p=getStory().chosen,a=abilities18[p],v=academic18(d),stage=petStage18(d),L=T18;
 if(!a||g?.phase!=='life14'||g.page14||!available12(d)||stage<1||v.abilities[p]===d.day)return;
 const life=life14(d),guest=invite12(d)?.n;
 if(p==='Nekorin'){life.mood=L('Review due','ふくしゅう','Ulasan')+' · '+queue175(d).length}
 if(p==='Inumaru')life.yen+=50;
 if(p==='Upamaru')d.bond=(d.bond||0)+1;
 if(p==='Usamochi'&&guest)earn14(d,guest);
 if(p==='Fukumaru')d.study=(d.study||0)+1;
 if(p==='Kirarin')d.tickets=(d.tickets||0)+1;
 if(p==='Kitsune')life.yen+=100;
 v.abilities[p]=d.day;saveDay84();render()
}
const dormBase18=dorm166;
dorm166=function(d,g){
 const h=dormBase18(d,g),p=getStory().chosen,a=abilities18[p],L=T18;
 if(g.room166||!a)return h;
 const stage=petStage18(d),done=academic18(d).abilities[p]===d.day;
 return h+'<section class="ability18"><small>'+L('Evolution stage','せいちょう','Tahap evolusi')+' '+stage+' / 4</small><h3>✧ '+L(...a.slice(0,3))+'</h3><p>'+L(...a.slice(3))+'</p>'+(stage<1?'<small>'+L('Unlock after your first Mojimo evolution.','さいしょの しんかで オープン。','Terbuka setelah evolusi pertama.')+'</small>':button166('ability18()',done?'✓ '+L('Used today','きょうは おわり','Sudah dipakai hari ini'):L('Use once today','きょう つかう','Pakai hari ini'),'abilityBtn18'))+'</section>'
};

/* 17.9 | Interactive, replayable seasonal events with one reward per event/year. */
const activities18=[
 {id:'sports',name:['Sports day','うんどうかい','Hari olahraga'],q:[1,4,7],reward:2,emoji:'🏃'},
 {id:'trip',name:['Field trip','えんそく','Karyawisata'],q:[0,5,6],reward:2,emoji:'🚌'},
 {id:'festival',name:['Culture festival','ぶんかさい','Festival budaya'],q:[2,3,8],reward:3,emoji:'🏮'}
];
function eventKey18(d,id){return academicYear18(d)+'-'+academicTerm18(d)+'-'+id}
function events18(){
 const d=schedule84(),L=T18,v=academic18(d),n=invite12(d)?.n;
 let h='<p>'+termLabel18(academicTerm18(d))+' · '+academicYear18(d)+'–'+(academicYear18(d)+1)+'</p><div class="eventList18">';
 activities18.forEach(x=>{
  const done=v.events[eventKey18(d,x.id)];
  h+='<section><h3>'+x.emoji+' '+L(...x.name)+'</h3><small>'+(done?'✓ '+done.score+'/3':L('Three Japanese conversation challenges','３つの かいわ','Tiga tantangan percakapan'))+'</small>'+button166('startEvent18("'+x.id+'")',done?L('See result','きろく','Lihat hasil'):L('Join','さんか','Ikut')+' →')+'</section>'
 });
 h+='</div><article>'+button166('close166();calendar18()',L('Academic calendar','がくねん','Kalender sekolah')+' →')+'</article>';
 sheet175(L('School events','がっこうの ぎょうじ','Kegiatan sekolah')+(n?' · '+name13(n):''),h)
}
function startEvent18(id){
 const d=schedule84(),x=activities18.find(t=>t.id===id),L=T18;
 if(!x||!available12(d)||active143(visit12))return;
 const old=academic18(d).events[eventKey18(d,id)];
 if(old){sheet175(L(...x.name),'<h2>✓ '+old.score+'/3</h2><p>'+L('Recorded in your academic yearbook','アルバムに のこりました。','Dicatat di buku tahunan')+'</p><article>'+button166('events18()',L('Back','もどる','Kembali'))+'</article>');return}
 const qs=x.q.map(i=>sceneTask12(i)),peer=invite12(d)?.n||chosen;
 let index=0,score=0;
 const dlg=sheet175(x.emoji+' '+L(...x.name)+' · '+name13(peer),'<p></p><article></article><footer></footer>');
 const prompt=dlg.querySelector('p'),body=dlg.querySelector('article'),foot=dlg.querySelector('footer');
 const show=()=>{
  if(!dlg.open||!dlg.isConnected)return;
  if(index>=qs.length){
   const earned=score>=2,key=eventKey18(d,id),a=academic18(d);
   if(!a.events[key]){
    a.events[key]={score,day:d.day,peer};
    if(earned){d.tickets=(d.tickets||0)+x.reward;if(peer!==chosen)earn14(d,peer)}
    saveDay84()
   }
   prompt.innerHTML='<strong>'+score+'/3</strong> · '+(earned?'✓ '+L('Event complete','クリア','Acara selesai'):L('A day worth remembering','たのしい いちにち','Hari yang berkesan'));
   body.innerHTML=earned?L('Tickets earned','チケット','Tiket')+' +'+x.reward:'';
   foot.innerHTML=button166('events18()',L('Yearbook events','ぎょうじ','Kegiatan')+' →');return
  }
  const q=qs[index];prompt.textContent=(index+1)+'/3　'+q.prompt;foot.innerHTML='';
  body.replaceChildren();
  q.order.forEach(j=>{
   const btn=document.createElement('button');btn.textContent=q.options[j];body.append(btn);
   btn.onclick=()=>{
    if(!dlg.open||body.dataset.answered==='yes')return;
    body.dataset.answered='yes';const correct=j===q.correct;if(correct)score++;
    [...body.children].forEach(b=>b.disabled=true);
    const feedback=document.createElement('p');feedback.textContent=(correct?'✓':'↺')+' '+q.options[q.correct];foot.replaceChildren(feedback);
    const next=document.createElement('button');next.textContent=index===2?L('Finish','おわり','Selesai'):L('Next','つぎ','Lanjut');foot.append(next);
    next.onclick=()=>{delete body.dataset.answered;index++;show()}
   }
  })
 };show()
}

/* 18.0 | Full-year transcript and a graduation keepsake, without replacing JLPT graduation. */
function yearbook18(){
 const d=schedule84(),y=academicYear18(d),L=T18,pet=getStory().chosen,completed=d.graduated1000,events=academic18(d).events;
 let body='<p>'+L('Student','がくせい','Murid')+' · '+name13(chosen)+'　'+bandName1000()+'　✧ '+esc(petName(pet))+'</p><div class="term18">';
 for(let i=1;i<=3;i++){
  const s=termSummary18(d,y,i);
  body+='<section><small>'+termLabel18(i)+'</small><h3>'+(s.score===null?'◇':s.score+'%')+'</h3><p>'+s.rows.map(x=>(x.type==='mid'?'M':'F')+' '+x.score+'%').join(' · ')+'</p></section>'
 }
 body+='</div><h3>'+L('School memories','がっこうの おもいで','Kenangan sekolah')+'</h3><p>'+Object.keys(events).filter(k=>k.startsWith(y+'-')).length+' '+L('events joined','ぎょうじ','acara')+' · '+cast.filter(c=>diary125(d,c.name).arc17?.choices?.length===3).length+' / 22 '+L('classmate stories','ともだちの おはなし','kisah teman')+'</p>';
 body+=completed?'<h2>✿ '+L('Graduated','そつぎょう','Lulus')+' · N1 · '+completed.score+'%</h2><p>'+L('From your first classroom to graduation, every friendship and study day remains part of your story.','きょうまでの がくしゅうと おもいで。','Setiap pertemanan dan hari belajar menjadi bagian kisahmu.')+'</p>':'<p>'+L('Pass the N1 advancement exam to earn the Academy graduation ceremony.','N1の テストに ごうかくして そつぎょう。','Lulus ujian N1 untuk wisuda akademi.')+'</p>';
 body+='<article>'+button166('close166();calendar18()',L('Academic calendar','がくねん','Kalender')+' →')+(completed?button166('close166();open12();ceremony12()',L('Graduation ceremony','そつぎょうしき','Upacara wisuda')+' →'):'')+'</article>';
 sheet175(L('Academy yearbook','がっこうの アルバム','Buku tahunan akademi')+' · '+y,body)
}
const panelBase18=panel12;
panel12=function(d,g){
 let h=panelBase18(d,g);
 if(g.phase==='album')h+='<div class="yearLink18">'+button166('yearbook18()',T18('Full academic yearbook','がくねんの アルバム','Buku tahunan lengkap')+' →')+'</div>';
 return h
};
const menuBase18=menu166;
menu166=function(tab=0){
 menuBase18(tab);
 if(tab===0){
  const panel=app.querySelector('.simple166 article');
  if(panel)panel.insertAdjacentHTML('afterbegin',button166('calendar18()',T18('Academic year','がくねん','Tahun akademik')+' →')+button166('events18()',T18('School events','がっこうの ぎょうじ','Kegiatan sekolah')+' →')+button166('yearbook18()',T18('Yearbook & graduation','アルバムと そつぎょう','Buku tahunan & wisuda')+' →'));
 }
};

/* Optional speech-to-text estimation. Web Speech may use the browser vendor's speech service;
   no recording is stored by this extension. Existing local recorder remains available. */
function phonetic18(s){
 return String(s||'').normalize('NFKC').toLowerCase().replace(/[\s、。！？,.!?・ー]/g,'').replace(/[ぁ-ゖ]/g,c=>String.fromCodePoint(c.codePointAt(0)+96))
}
function similarity18(a,b){
 a=phonetic18(a);b=phonetic18(b);
 if(!a.length||!b.length)return 0;
 const prev=Array.from({length:b.length+1},(_,j)=>j);
 for(let i=1;i<=a.length;i++){
  let diag=prev[0];prev[0]=i;
  for(let j=1;j<=b.length;j++){
   const old=prev[j];prev[j]=Math.min(prev[j]+1,prev[j-1]+1,diag+(a[i-1]===b[j-1]?0:1));diag=old
  }
 }
 return Math.max(0,Math.round(100*(1-prev[b.length]/Math.max(a.length,b.length))))
}
const speakBase18=speak175;
speak175=function(i){
 speakBase18(i);
 const dlg=app.querySelector('dialog[open].practice175'),s=scenes175[i],L=T18;
 if(!dlg||!s)return;
 const ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
 const parent=document.createElement('section');parent.className='recognition18';
 const hint=document.createElement('small');hint.textContent=L('Optional: browser speech recognition estimates word matches, not accent quality. Your browser may process speech online.','ブラウザの おんせい にんしき。ネットを つかう ばあいが あります。','Pengenalan suara opsional; browser mungkin memproses secara online.');
 parent.append(hint);
 const feedback=document.createElement('p');feedback.setAttribute('role','status');
 if(ctor){
  const btn=document.createElement('button');btn.textContent=L('Check spoken Japanese','はつおんを かくにん','Periksa pengucapan');
  parent.append(btn);let recognition=null;
  btn.onclick=()=>{
   if(recognition){recognition.stop();return}
   try{
    recognition=new ctor();recognition.lang='ja-JP';recognition.interimResults=false;recognition.maxAlternatives=3;recognition.continuous=false;
    btn.disabled=true;feedback.textContent=L('Listening…','きいています…','Mendengarkan…');
    recognition.onresult=event=>{
     const actual=event.results[0][0]?.transcript||'',expected=s[5],score=similarity18(actual,expected);
     const rating=score>=85?L('Close word match','よく できました','Kecocokan bagus'):score>=55?L('Some words differ; listen and repeat','もういちど きいてね','Beberapa kata berbeda'):L('Try the phrase slowly, one group at a time','ゆっくり もういちど','Coba perlahan');
     feedback.textContent=rating+' · '+score+'%　「'+actual+'」 / 「'+expected+'」'
    };
    recognition.onerror=e=>feedback.textContent=L('Recognition unavailable','おんせい にんしきが つかえません','Pengenalan tidak tersedia')+' ('+e.error+')';
    recognition.onend=()=>{recognition=null;btn.disabled=false};
    recognition.start()
   }catch(e){recognition=null;btn.disabled=false;feedback.textContent=L('Permission or speech service unavailable','おんせい サービスが つかえません','Layanan suara tidak tersedia')}
  };
  dlg.addEventListener('close',()=>recognition?.abort())
 }else hint.textContent+=' '+L('Speech recognition is not supported in this browser. You can still record and replay.','ろくおんで れんしゅうしてね。','Gunakan rekam dan putar ulang.');
 parent.append(feedback);dlg.append(parent)
};

/* Light-touch style layer, scoped to the existing folio UI. */
const style18=document.createElement('style');style18.textContent=[
 '#app .term18{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7em;margin:.9em 0}',
 '#app .term18 section,#app .eventList18 section,#app .ability18,#app .coda18,#app .report18{padding:.8em;border:1px solid #bb9862;background:#fff0d011;border-radius:2px}',
 '#app .term18 section.now18{border:2px solid #eac17c;background:#d8b67f19}',
 '#app .term18 h3,#app .eventList18 h3{font:600 max(15px,1.65cqw) Georgia;margin:.4em 0}',
 '#app .term18 strong{font:600 max(22px,2.5cqw) Georgia;color:#eecf98}',
 '#app .term18 p,#app .term18 small{font-size:max(12px,1.2cqw)}',
 '#app .eventList18{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7em}',
 '#app .eventList18 button,#app .ability18 button{display:block;margin-top:.7em}',
 '#app .recognition18{display:block;margin:1em 0;padding:.8em;border-top:1px solid #c9ad7b}',
 '#app .recognition18 small{display:block;max-width:56rem}',
 '#app .practice175 .recognition18 button{min-height:40px;padding:.6em;margin-top:.7em}',
 '#app .coda18,.ability18{margin:1em 0}',
 '@media(max-width:700px){#app .term18,#app .eventList18{grid-template-columns:1fr}#app .term18 section{padding:.5em}}'
].join('');document.head.append(style18);
