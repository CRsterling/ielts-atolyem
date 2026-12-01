// Device-only fallback; the published site continues to use the authenticated API.
(()=>{
 const KEY='ielts-atolyem-personal-v1',keys=['days','words','tests','texts','reviewLog'];
 const blank=()=>Object.fromEntries(keys.map(k=>[k,[]]));
 const read=()=>{const s=localStorage.getItem(KEY);return s?validate(JSON.parse(s)):blank();};
 function validate(d){
  if(!d||typeof d!=='object'||keys.some(k=>!Array.isArray(d[k])||d[k].length>20000))throw Error('Bu dosya geçerli bir IELTS yedeği değil.');
  const strings={days:['id','date','tasks','note'],words:['id','word','meaning','collocation','example','answer','source','nextReview'],tests:['id','date','skill','testName','note'],texts:['id','date','task','question','body','note'],reviewLog:['id']};
  for(const k of keys)for(const r of d[k]){if(!r||strings[k].some(n=>typeof r[n]!=='string'))throw Error('Yedekte eksik veya geçersiz alan var.');if(k==='words'&&(!Number.isInteger(r.stage)||!Number.isInteger(r.revision)||!questionFor(r)))throw Error('Yedekte kelime sorusu geçersiz.');if(k==='days'){const tasks=JSON.parse(r.tasks);if(!tasks||Array.isArray(tasks)||typeof tasks!=='object'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||!Number.isFinite(Date.parse(r.date+'T12:00:00Z'))||!Number.isFinite(r.minutes))throw Error('Yedekte gün kaydı geçersiz.');}}
  return Object.fromEntries(keys.map(k=>[k,d[k]]));
 }
 const save=d=>localStorage.setItem(KEY,JSON.stringify(d));
 const message=(d,status=200)=>Response.json(d,{status});
 const realFetch=window.fetch.bind(window);
 window.fetch=async(url,options={})=>{
  if(url!=='/api/data')return realFetch(url,options);
  try{
   const data=read();if(options.method!=='POST')return message({...data,today:todayTR()});
   const d=JSON.parse(options.body),now=new Date().toISOString(),id=crypto.randomUUID();let result={ok:true};
   if(d.action==='day'){
    if(!dayPlan(d.date)||!Number.isInteger(d.minutes)||d.minutes<0||d.minutes>1440)throw Error('Gün ve süreyi kontrol et.');
    const i=data.days.findIndex(x=>x.date===d.date),old=data.days[i];
    if(old&&old.revision!==d.revision)throw Error('Kayıt değişti; sayfayı yenile.');
    const r={id:old?.id||id,date:d.date,tasks:JSON.stringify(d.tasks),minutes:d.minutes,note:d.note,revision:(old?.revision||0)+1,updatedAt:now};if(i<0)data.days.unshift(r);else data.days[i]=r;
   }else if(d.action==='word'){
    const w=Object.fromEntries(['word','meaning','collocation','example','answer','source'].map(k=>[k,String(d[k]??'').trim()]));
    if(!w.word||!w.meaning||!w.collocation||!w.answer||!questionFor(w))throw Error('Kelime, anlam ve collocation alanlarını doldur. Sorulacak ifade örnek cümlede veya collocation içinde bulunmalı.');
    if(d.id){const old=data.words.find(w=>w.id===d.id);if(!old)throw Error('Kelime bulunamadı.');Object.assign(old,w,{revision:old.revision+1,updatedAt:now});}
    else data.words.unshift({id,...w,stage:0,revision:0,nextReview:addDays(todayTR(),1),createdAt:now,updatedAt:now});
   }else if(d.action==='deleteWord')data.words=data.words.filter(w=>w.id!==d.id);
   else if(d.action==='answer'){
    const w=data.words.find(w=>w.id===d.id);if(!w||w.revision!==d.revision)throw Error('Kelime değişti; oyunu yeniden başlat.');
    if(data.reviewLog.some(r=>r.id===d.eventId))throw Error('Cevap zaten kaydedildi.');
    const correct=normalize(d.answer)===normalize(w.answer),practice=d.practice||w.nextReview>todayTR();
    if(!practice)Object.assign(w,nextSchedule(w.stage,correct,d.hint,todayTR()));w.revision++;w.updatedAt=now;
    data.reviewLog.unshift({id:d.eventId,wordId:w.id,answer:d.answer,correct,hint:d.hint,practice,date:todayTR(),createdAt:now});
    result={ok:true,correct,answer:w.answer,meaning:w.meaning,collocation:w.collocation,nextReview:w.nextReview,practice};
   }else if(d.action==='test'){
    if(!['Reading','Listening','Speaking'].includes(d.skill)||!Number.isFinite(d.score)||d.score<0||d.score>(d.skill==='Speaking'?9:40)||(d.skill==='Speaking'?d.score*2%1:!Number.isInteger(d.score)))throw Error('Bölüm ve sonucu kontrol et.');
    const {action,...r}=d;data.tests.unshift({id,...r,createdAt:now});
   }else if(d.action==='writing'){
    if(!['Paragraf','Task 1','Task 2'].includes(d.task)||!d.body.trim()||!d.question.trim())throw Error('Soru ve yazını ekle.');
    const {action,...r}=d;data.texts.unshift({id,...r,createdAt:now});
   }else throw Error('İşlem tanınmadı.');
   data.days.sort((a,b)=>b.date.localeCompare(a.date));save(data);return message(result);
  }catch(err){return message({error:err.name==='QuotaExceededError'?'Tarayıcı depolama alanı doldu. Mevcut kayıtlarını yedekle. Yeni kayıt kaydedilemedi.':err.message||'Kayıt yapılamadı.'},400);}
 };
 document.querySelector('#local-export').onclick=()=>{try{const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),...read()},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ielts-yedek-'+todayTR()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(err){document.querySelector('#backup-status').textContent=err.message;}};
 document.querySelector('#local-import').onchange=async ev=>{try{const f=ev.target.files[0];if(!f)return;if(f.size>20000000)throw Error('Yedek dosyası çok büyük.');const d=validate(JSON.parse(await f.text()));if(!confirm('Bu yedek mevcut cihaz kayıtlarının yerini alacak. Önce mevcut kayıtlarını indirdiğinden emin ol. Devam edilsin mi?'))return;save(d);location.reload();}catch(err){document.querySelector('#backup-status').textContent='Yedek yüklenmedi: '+err.message;}finally{ev.target.value='';}};
})();
