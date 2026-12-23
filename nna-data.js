// Chuẩn bị dữ liệu chung cho app học viên (nna.html) và trang giáo viên (nna-gv.html)
// Ưu tiên nội dung trích từ giáo trình của trường (NNA.book); nội dung chung chỉ dùng khi chưa có sách.
const BK=NNA.book||{};
const W=NNA.writing;
W.lessons.forEach(l=>l.unit=0);W.vocab.forEach(v=>v[5]=0);
function addBook(o,b,replace){if(!b)return;o.fromBook=true;delete o.note;
  if(replace){o.lessons=[];o.vocab=[];o.quiz=[]}
  o.units=(o.units||[]).concat(b.units||[]);o.lessons=o.lessons.concat(b.lessons||[]);
  const seen=new Set(o.vocab.map(v=>v[0].toLowerCase()));(b.vocab||[]).forEach(v=>{if(!seen.has(v[0].toLowerCase())){seen.add(v[0].toLowerCase());o.vocab.push(v)}});
  o.quiz=o.quiz.concat(b.quiz||[]);if(b.fix)o.fix=(o.fix||[]).concat(b.fix);if(b.tasks)o.tasks=(o.tasks||[]).concat(b.tasks);
  o.exam=b.exam||[];if(b.tracks)o.tracks=b.tracks}
if(BK.writing){W.units=[{no:0,title:'Đề cương ôn thi của giảng viên'}];addBook(W,BK.writing)}
else{const X=NNA.writingExtra;W.lessons=W.lessons.concat(X.lessons);W.quiz=W.quiz.concat(X.quiz);W.tasks=W.tasks.concat(X.tasks)}
addBook(NNA.listening,BK.listening,true);addBook(NNA.reading,BK.reading,true);
if(BK.listening){NNA.listening.dict=(BK.listening.tracks||[]).flatMap(t=>t.dict||[]);
  if(BK.listening.speak)NNA.speaking.qa=NNA.speaking.qa.concat(BK.listening.speak);
  NNA.speaking.note='Card 1–3 là bài thi nói của chị. Kỹ năng nói, phát âm và từ vựng theo giáo trình nằm ở môn Listening 1 (cùng sách).'}
NNA.listening.dict=NNA.listening.dict.concat(NNA.speaking.cards.flatMap(c=>c.lines.map(l=>l[1])).filter(s=>s.split(' ').length>=5));
const SUBJ={writing:W,listening:NNA.listening,speaking:NNA.speaking,reading:NNA.reading};
for(const k in SUBJ){const o=SUBJ[k];o.lmap={};o.lessons.forEach(l=>o.lmap[l.id]=l)}
const unitOf=(o,q)=>{const l=o.lmap[q[4]];return l&&l.unit!=null?l.unit:null};
const UNIT={};
const PENDING=['writing','listening','speaking'];
