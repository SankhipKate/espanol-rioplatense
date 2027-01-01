const $=id=>document.getElementById(id),card=(t,b,id='')=>'<article'+(id?' id="'+id+'"':'')+'><h2>'+t+'</h2>'+b+'</article>',es=s=>'<button class="es" lang="es-AR">'+s+'</button>';let unit=0,tab=0,step=0,count=1,rec=null,revealed=[],lesson=null,staticActive=0,staticSolved=Array(10).fill(false);
function isAbout(){ return $('level').value==='about'; }
function isReviews(){ return $('level').value==='reviews'; }
function currentCourse(){
  return window.RIO_COURSES[$('level').value] || {titles:[],lessons:{}};
}
function lessonIds(){
  return Object.keys(currentCourse().titles).map(Number).sort((a,b)=>a-b);
}
function updateMenu(){
  const ids=lessonIds(), menu=$('lesson'), course=currentCourse();
  $('lesson-choice').hidden=isAbout()||isReviews();
  $('lesson-controls').hidden=isAbout()||isReviews();
  menu.replaceChildren();
  for(const id of ids){
    menu.add(new Option(id+'. '+course.titles[id],String(id)));
  }
  if(!ids.length) menu.add(new Option('Материал в разработке',''));
  menu.disabled=!ids.length;
  if(ids.length) menu.value=String(unit);
  const index=ids.indexOf(unit);
  $('prev').disabled=index<=0;
  $('next').disabled=index<0 || index===ids.length-1;
}
function adjacent(offset){
  const ids=lessonIds(), next=ids[ids.indexOf(unit)+offset];
  if(next!==undefined) go(next);
}
function historyBook(note){
  if(!note)return '';
  return '<button type="button" class="history-book" aria-label="Это интересно" title="Это интересно" aria-haspopup="dialog" onclick="showHistory(this)"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 6c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2v15"/></svg></button><template>'+note+'</template>';
}
function showHistory(button){const d=$('history-dialog');$('history-body').replaceChildren(button.nextElementSibling.content.cloneNode(true));d.showModal();}
function addHistory(html,notes={}){const seen=new Set();return html.replace(/<button\b[^>]*class="es"[^>]*>[\s\S]*?<\/button>/g,b=>{const key=b.replace(/<[^>]*>/g,'');if(!notes[key]||seen.has(key))return b;seen.add(key);return b+historyBook(notes[key]);});}
// Align physical column widths across the gender section without moving cells.
function alignGenderTables(){
  const group=document.querySelector('#content [data-gender-columns]')?.closest('article');
  if(!group||!matchMedia('(min-width: 901px)').matches)return;
  const widths=[0,0,0];
  for(const table of group.querySelectorAll('[data-gender-columns]')){
    const clone=table.cloneNode(true);
    clone.classList.add('gender-measure');
    clone.setAttribute('aria-hidden','true');
    const start=3-Number(table.dataset.genderColumns);
    group.append(clone);
    for(const [i,col] of Array.from(clone.querySelectorAll('col')).entries()){
      widths[start+i]=Math.max(widths[start+i],Math.ceil(col.getBoundingClientRect().width));
    }
    clone.remove();
  }
  for(const [i,width] of widths.entries())group.style.setProperty('--gender-'+i,width+'px');
}
// Compact developer references, outside the voiced Spanish text.
function hintStudyMark(group,key){
  const codes=lesson?.hintStudyMarks?.[group]?.[key];
  if(!Array.isArray(codes))return '';
  const valid=codes.filter(code=>/^[AB][1-2]-\d{2}-\d{2}$/.test(code));
  return valid.length?' <small class="conjugation-mark" aria-label="'+valid.join(', ')+'">'+valid.map(code=>code.slice(-2)).join(' · ')+'</small>':'';
}
function theory(){
  const duration=lesson.estimatedDuration?'<p class="usage-note">Примерное время: '+lesson.estimatedDuration+'.</p>':'';
  const seenTopics=new Set();
  const annotate=(html,notes=[])=>{
    const entries=[];
    const topics=notes.filter(([, ,words])=>words.length).map(([target,label,words])=>({
      target,label,key:JSON.stringify([target,label.replace(/ \(общая модель\)$/, '')]),
      pattern:new RegExp('(?<![\\p{L}\\p{N}])(?:'+words.map(w=>w.replace(/[.*+?^{}$()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\p{N}])','u')
    }));
    html=html.replace(/<button\b[^>]*class="es"[^>]*>[\s\S]*?<\/button>/g,button=>{
      let changed=false;
      const result=button.split(/(<[^>]+>)/).map(part=>{
        if(part.startsWith('<'))return part;
        const matches=topics.flatMap(topic=>{
          if(seenTopics.has(topic.key))return [];
          const match=topic.pattern.exec(part);
          return match?[{topic,end:match.index+match[0].length}]:[];
        }).sort((a,b)=>a.end-b.end);
        let last=0,marked='';
        for(const {topic,end} of matches){
          if(seenTopics.has(topic.key))continue;
          seenTopics.add(topic.key);
          changed=true;
          const n=seenTopics.size,{target,label}=topic;
          marked+=part.slice(last,end)+'<sup class="future-marker" aria-hidden="true">('+n+')</sup>';
          last=end;
          entries.push('<div><span class="future-number">('+n+')</span> '+label+' — '+(typeof target==='number'?'урок <a href="#'+$('level').value.toLowerCase()+'-'+String(target).padStart(2,'0')+'/lesson" onclick="openLessonSection(event,'+target+',&quot;&quot;)">'+target+'</a>':target==='A2'?'уровень A2':'номер урока пока не определён')+'.</div>');
        }
        return marked+part.slice(last);
      }).join('');
      if(!changed||result.includes('data-say='))return result;
      const plain=button.replace(/<[^>]*>/g,'');
      return result.replace('<button ','<button data-say="'+plain.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'" ');
    });
    return html+(entries.length?'<div class="future-notes">'+entries.join('')+'</div>':'');
  };
  const refs=lesson.footnotes||{};
  const dialogueNote=i=>lesson.dialogueNotes?.[i]?'<p class="dialogue-note">'+lesson.dialogueNotes[i]+'</p>':'';
  const dialogue=lesson.dialogue?card(lesson.dialogueTitle||'Диалог',annotate('<p class="usage-note">Нажми на испанскую реплику, чтобы услышать произношение.</p><div class="dialogue">'+lesson.dialogue.map(([n,sp,ru],i)=>dialogueNote(i)+'<div class="turn"><div class="speaker">'+n+'</div><div class="utterance">'+es(sp)+hintStudyMark("dialogueRows",i)+'<br><span class="ru">'+ru+'</span></div></div>').join('')+dialogueNote(lesson.dialogue.length)+'</div>',refs.dialogue)):'';
  const escStudy=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const studyText=value=>String(value??'').split(/([A-Za-zÀ-ÖØ-öø-ÿ]+(?: +[A-Za-zÀ-ÖØ-öø-ÿ]+)*)/).map((part,i)=>i%2?es(part):escStudy(part)).join('');
  const studyExample=([sp,ru,note])=>'<p class="study-example">'+es(sp)+'<br><span class="ru">'+escStudy(ru)+'</span>'+(note?' <span>'+studyText(note)+'</span>':'')+'</p>';
  const studyHtml=point=>'<div class="study-point" tabindex="-1" id="rule-'+escStudy(point.id)+'"><div class="study-mark"><span>'+escStudy(point.id)+'</span></div><h4 class="study-heading">'+studyText(point.title)+'</h4>'+(point.text?'<p class="study-explanation">'+studyText(point.text)+'</p>':'')+(point.example?studyExample(point.example):'')+(point.examples||[]).map(studyExample).join('')+(point.comparison?'<p><strong>Сравни:</strong></p>'+point.comparison.map(studyExample).join(''):'')+'</div>';
  const sections=(lesson.sections||[]).map((section,index)=>{
    let body=section.html||'';
    if(section.studyPoints?.length){
      const used=new Set();
      body=body.replace(/<!-- study-points:(\d+)-(\d+) -->/g,(_,from,to)=>{
        return section.studyPoints.slice(Number(from)-1,Number(to)).map(p=>{used.add(p.id);return studyHtml(p);}).join('');
      });
      section={...section,remainingStudy:section.studyPoints.filter(p=>!used.has(p.id))};
    }
    if(section.pronouns){body+='<h3>Личные местоимения</h3><table class="reference-table"><tr><th>Местоимение</th><th>Перевод</th></tr>'+section.pronouns.map(([person,translation])=>'<tr><td>'+person+historyBook(lesson.history?.pronouns?.[person])+'</td><td><span class="ru">'+translation+'</span></td></tr>').join('')+'</table>';}
    if(section.conjugation){const hasTranslation=section.conjugation.some(row=>row[2]);const rows=section.conjugation.map(([person,form,translation],i)=>'<tr><td>'+person+'</td>'+(hasTranslation?'<td><span class="ru">'+(translation||'')+'</span></td>':'')+'<td>'+es(form)+hintStudyMark('conjugationRows',i)+'</td></tr>').join('');body+=(section.conjugationTitle?'<h3>'+section.conjugationTitle+'</h3>':'')+(section.conjugationRule?'<div class="study-point" tabindex="-1" id="rule-'+section.conjugationRule+'">':'')+(section.conjugationIntro||'')+'<table class="reference-table"><tr><th>Местоимение</th>'+(hasTranslation?'<th>Перевод</th>':'')+'<th>Форма'+(section.conjugationRule?' <small class=\"conjugation-mark\" aria-label=\"'+section.conjugationRule+'\">'+section.conjugationRule.slice(-2)+'</small>':'')+'</th></tr>'+rows+'</table>'+(section.conjugationRule?'</div>':'')+(section.afterConjugation||'');}
    return card(section.title,annotate(addHistory(body+(section.remainingStudy||[]).map(studyHtml).join(''),lesson.history?.sections?.[index]),refs.sections?.[index]),section.id||'');
  }).join('');
  const legacyTheory=lesson.sections?'':(lesson.explanation||[]).length?card(lesson.explanationTitle||lesson.theoryTitle||'Грамматика',lesson.explanation.join('')):'';
  const legacyConjugation=!lesson.sections&&(lesson.conjugation||[]).length?card(lesson.conjugationTitle||'Спряжение','<table class="reference-table"><tr><th>Местоимение</th><th>Форма</th></tr>'+lesson.conjugation.map(([person,form],i)=>'<tr><td>'+person+'</td><td>'+es(form)+hintStudyMark('conjugationRows',i)+'</td></tr>').join('')+'</table>'):'';
  const examples=lesson.examples?.length?card('Примеры',annotate('<table class="reference-table examples-table'+(lesson.wideExamples?' lesson-wide-examples':'')+'">'+lesson.examples.map((x,i)=>'<tr><td>'+es(x[0])+hintStudyMark('exampleRows',i)+'</td><td><span class="ru">'+x[1]+'</span></td></tr>').join('')+'</table>'+(lesson.afterExamples||''),refs.examples)):'';
  const words=lesson.vocabulary||lesson.addressWords||[];
  const vocab=words.length?card('Словарь',annotate(dictionary(words,!!lesson.vocabularyOrdered,lesson.etymology||{},lesson.history?.vocabulary||{},lesson.dictionaryClass)+(lesson.afterVocabulary||''),refs.vocabulary)):'';
  const pronouns=lesson.pronounNote?card('Когда нужны местоимения',lesson.pronounNote,'lesson-4-pronouns'):'';
  const opening=lesson.openingTable;
  return duration+(opening?card(opening.title,opening.html):'')+dialogue+sections+legacyTheory+legacyConjugation+examples+pronouns+vocab+'<p><button class="primary" onclick="switchTab(1)">К практике</button></p>';
}
addEventListener("resize",alignGenderTables);
function openLessonSection(event,number,id){if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();go(number);if(id)requestAnimationFrame(()=>$(id)?.scrollIntoView({block:'start'}))}
function details(){
  return '<p class="details-intro">Дополнительный разбор темы. Для прохождения урока и практики запоминать этот материал не нужно.</p>'+(lesson.details||[]).map(section=>card(section.title,'<div class="details-content">'+section.html+'</div>',section.id||'')).join('');
}
function joke(){
  const lines=lesson.joke.lines.slice(0,count).map((line,i)=>{const ru=line.length===3?line[1]:line[0],sp=line.length===3?line[2]:line[1];return '<div class="joke-line"><button class="joke-ru" onclick="reveal('+i+')">'+ru+'</button><span class="translation" id="joke-'+i+'" '+(revealed[i]?'':'hidden')+'>'+es(sp)+'</span></div>'}).join('');
  const words=lesson.jokeDictionary||lesson.dictionary||[];
  const dict=words.length?'<section class="joke-dictionary" aria-label="Словарь"><h2>Словарь</h2><div class="joke-dictionary-scroll">'+dictionary(words,!!lesson.jokeDictionary)+'</div></section>':'';
  const illustration=lesson.joke.image?'<figure class="joke-illustration"><img src="'+lesson.joke.image+'" alt="" width="550" height="200"></figure>':'';
  const source=lesson.joke.source||'';
  const sourceLine=/^https?:\/\//.test(source)?'<p class="source"><a target="_blank" rel="noopener" href="'+source+'">Источник</a></p>':source?'<p class="source">'+source+'</p>':'';
  const intro=(lesson.joke.intro?'<p class="joke-context">'+lesson.joke.intro+'</p>':'')+'<p class="joke-instruction">Сначала переведи фразу вслух, затем нажми на неё, чтобы проверить себя.</p>';
  const explanation=lesson.joke.explanation&&lesson.joke.lines.every((_,i)=>revealed[i])?'<p class="usage-note">'+lesson.joke.explanation+'</p>':'';
  const reset=count===lesson.joke.lines.length?'<button class="small-button" onclick="count=1;revealed=[];render()">Сначала</button>':'';
  return card('Анекдот',intro+'<div class="joke-layout'+(words.length?'':' joke-without-dictionary')+'"><div class="joke-content">'+illustration+'<div class="joke-lines">'+lines+'</div>'+explanation+'</div>'+dict+'</div><div class="joke-actions">'+reset+sourceLine+'</div>','joke-page');
}
function reveal(i){if(!revealed[i]){revealed[i]=true;count=Math.min(count+1,lesson.joke.lines.length);render()}}
function toggleHelp(force){const panel=$('help'),open=typeof force==='boolean'?force:panel.hidden;panel.hidden=!open;$('help-toggle').setAttribute('aria-expanded',String(open));}
const courseHeader=document.querySelector('body>header');
const courseTabs=$('tabs');
const measureCourseBar=()=>{
  const style=document.documentElement.style;
  style.setProperty('--course-header-height',courseHeader.offsetHeight+'px');
  style.setProperty('--course-tabs-height',courseTabs.offsetHeight+'px');
};
measureCourseBar();
const courseBarObserver=new ResizeObserver(measureCourseBar);
courseBarObserver.observe(courseHeader);
courseBarObserver.observe(courseTabs);
let ruleReturn=null;
function openPracticeRule(event,index){
  event.preventDefault();
  const code=lesson?.tasks?.[index]?.rule;
  if(tab!==1||index!==active||!code)return;
  savePractice();
  const field=$('field'+index);
  const viewportOffset=$('row'+index).getBoundingClientRect().top;
  ruleReturn={index,start:field.selectionStart,end:field.selectionEnd,viewportOffset};
  tab=0;
  writeCourseAddress(true);
  render();
  const target=$('rule-'+code);
  if(target){
    target.insertAdjacentHTML('beforeend','<div class="rule-return-bar"><button type="button" class="primary" id="return-exercise" onclick="returnToRuleExercise()">Вернуться к заданию</button></div>');
    target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  }
}
function returnToRuleExercise(){
  if(!ruleReturn||tab!==0)return;
  const {index,start,end,viewportOffset}=ruleReturn;
  ruleReturn=null;
  tab=1;
  writeCourseAddress(true);
  render();
  const row=$('row'+index),field=$('field'+index);
  if(!row||row.hidden||!field)return;
  const top=Math.max(0,scrollY+row.getBoundingClientRect().top-Math.max(16,viewportOffset));
  scrollTo(0,top);
  if(!field.disabled){
    field.focus({preventScroll:true});
    if(start!==null&&end!==null)field.setSelectionRange(start,end);
  }
}
const routeTabs=['lesson','practice','joke','details'];
let courseRoutesReady=false, appliedCourseHash=null;
function courseHash(){
  const level=$('level').value.toLowerCase();
  if(level==='about')return '';
  if(level==='reviews')return '#reviews';
  if(!unit)return '#'+level;
  return '#'+level+'-'+String(unit).padStart(2,'0')+'/'+(routeTabs[tab]||routeTabs[0]);
}
function writeCourseAddress(replace=false){
  const hash=courseHash();
  if(location.hash!==hash){
    const url=new URL(location.href);
    url.hash=hash;
    if(replace)history.replaceState(history.state,'',url);
    else history.pushState(history.state,'',url);
  }
  appliedCourseHash=hash;
  if(!hash||hash==='#reviews'||currentCourse().lessons[unit])window.RIO_ANALYTICS?.view(hash, currentCourse().titles[unit] || (hash === '#reviews' ? 'Отзывы' : 'О курсе'));
}
function readCourseAddress(){
  if(location.hash==='#reviews')return {level:'reviews',id:0,tab:0};
  const match=/^#([a-c][12])(?:-(\d+)(?:\/(lesson|practice|joke|details))?)?$/i.exec(location.hash);
  if(!match)return {level:'about',id:0,tab:0};
  const level=match[1].toUpperCase();
  if(![...$('level').options].some(option=>option.value===level))return {level:'about',id:0,tab:0};
  const course=window.RIO_COURSES[level];
  const ids=Object.keys(course?.titles||{}).map(Number).sort((a,b)=>a-b);
  const id=match[2]?Number(match[2]):ids[0]??0;
  if(match[2]&&!ids.includes(id))return {level:'about',id:0,tab:0};
  const requested=routeTabs.indexOf(match[3]?.toLowerCase()||routeTabs[0]);
  const selected=course?.lessons[id];
  return {level,id,tab:requested>=0&&requested<(selected?.tabs?.length||0)?requested:0};
}
function restoreCourseAddress(){
  if(!courseRoutesReady||location.hash===appliedCourseHash)return;
  const next=readCourseAddress();
  savePractice();
  $('level').value=next.level;
  ruleReturn=null;practiceKey=null;unit=next.id;tab=next.tab;step=0;count=1;revealed=[];
  writeCourseAddress(true);
  render();scrollTo(0,0);
}
window.addEventListener('popstate',restoreCourseAddress);
window.addEventListener('hashchange',restoreCourseAddress);
function switchTab(i){savePractice();ruleReturn=null;tab=i;writeCourseAddress();render();scrollTo(0,0)}
function go(i){savePractice();ruleReturn=null;practiceKey=null;unit=i;tab=0;step=0;count=1;revealed=[];writeCourseAddress();render();scrollTo(0,0)}
function render(){endSession();
  const analyticsBadge=$('analytics-status');
  if(analyticsBadge)analyticsBadge.hidden=!window.RIO_ANALYTICS?.optedOut;
if(isReviews()){
  lesson=null;updateMenu();$('heading').textContent='Отзывы';$('tabs').replaceChildren();
  $('pcic').hidden=true;$('audioMsg').textContent='';window.RIO_REVIEWS.render($('content'));return;
}
lesson=isAbout()?window.RIO_ABOUT:(currentCourse().lessons[unit]||null);
const ready=!!lesson;
updateMenu();
const heading=$('heading'), title=currentCourse().titles[unit];
if(title){
  const [main,sub]=title.split(/;\s*/,2);
  heading.textContent=main;
  if(sub){
    const subtitle=document.createElement('span');
    subtitle.className='lesson-subtitle';
    subtitle.textContent=sub;
    heading.append(subtitle);
  }
}else{
  heading.textContent=ready?lesson.title:'Уровень '+$('level').value;
}$('tabs').innerHTML=ready&&lesson.tabs?lesson.tabs.map((t,i)=>'<button class="'+(tab===i?'active':'')+'" onclick="switchTab('+i+')">'+t+'</button>').join(''):'';if(ready&&lesson.staticHtml){$('content').innerHTML=lesson.staticHtml;const state=$('analytics-browser-state');if(state)state.textContent=window.RIO_ANALYTICS?.optedOut?'Подсчёт в этом браузере отключён.':'Подсчёт в этом браузере включён.'}else if(ready&&lesson.tasks&&lesson.dialogue){$('content').innerHTML=[theory,practice,joke,details][tab]()}else if(currentCourse().errors?.has(unit)){$('content').innerHTML=card('Ошибка загрузки','Обнови страницу, чтобы загрузить урок.')}else{$('content').innerHTML=card('Материал в разработке',title?'Этот урок появится здесь отдельным файлом в составе курса.':'Уроки этого уровня ещё не опубликованы.')} $('pcic').hidden=!(ready&&lesson.pcicUrl&&tab===0);if(lesson?.pcicUrl){const link=$('pcic').querySelector('a');link.href=lesson.pcicUrl;link.textContent=lesson.pcicLabel||'Эта тема в грамматической программе Института Сервантеса';}if(ready&&tab===0)alignGenderTables();if(ready&&tab===1&&$('field0'))restorePractice();if(ready){attachReports();wireVerbForms();alignReplyTranslations();}setupPracticeHeight();if($('answer'))$('answer').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}})}function activateStatic(i){staticActive=i;const current=$('static-current'),action=$('static-action');if(current)current.textContent=(i+1)+' / 10';if(action)action.textContent=staticSolved[i]?(i===9?'Завершить':'Далее'):'Проверить'}
function editedStatic(i){if(staticSolved[i])staticSolved[i]=false;const note=$('static-note'+i);if(note)note.textContent='';if(i===staticActive&&$('static-action'))$('static-action').textContent='Проверить'}
function verifyStatic(){if(staticSolved[staticActive]){if(staticActive<9){activateStatic(staticActive+1);$('static-field'+staticActive).focus()}else $('static-note9').textContent='Задание завершено.';return}const field=$('static-field'+staticActive),note=$('static-note'+staticActive),ok=norm(field.value)===norm(lesson.staticAnswers[staticActive]);note.textContent=ok?'Верно':'Попробуй ещё раз';if(ok){staticSolved[staticActive]=true;$('static-action').textContent=staticActive===9?'Завершить':'Далее'}}
function exampleStatic(){const field=$('static-field'+staticActive),note=$('static-note'+staticActive);field.value=lesson.staticAnswers[staticActive];note.textContent='Ответ: '+lesson.staticAnswers[staticActive];staticSolved[staticActive]=true;$('static-action').textContent=staticActive===9?'Завершить':'Далее'}
function speakSpanish(text){if(!window.speechSynthesis){$('audioMsg').textContent='Озвучка недоступна в этом браузере.';return}let voices=speechSynthesis.getVoices(),voice=voices.find(v=>v.voiceURI===$('pick').value)||voices.find(v=>v.lang.toLowerCase()==='es-ar')||voices.find(v=>v.lang.toLowerCase()==='es-419')||voices.find(v=>v.lang.toLowerCase().startsWith('es-'))||voices.find(v=>v.lang.toLowerCase().startsWith('es'));if(!voice){$('audioMsg').textContent='В браузере не найден испанский голос. Выбери испанский голос в настройках озвучки устройства.';return}let u=new SpeechSynthesisUtterance(text);u.lang='es-AR';u.voice=voice;speechSynthesis.cancel();speechSynthesis.speak(u)}document.addEventListener('click',e=>{const b=e.target.closest('.es');if(b)speakSpanish(b.dataset.say||b.textContent)});$('prev').onclick=()=>adjacent(-1);$('next').onclick=()=>adjacent(1);$('level').onchange=()=>go(lessonIds()[0]??0);$('lesson').onchange=e=>go(+e.target.value);

function scoreVoice(voice) {
      const name = voice.name.toLowerCase();
      const lang = voice.lang.toLowerCase().replace("_", "-");
      if (name.includes("isabel") && lang.startsWith("es")) return 100;
      if (name.includes("isabel")) return 90;
      if (lang === "es-ar") return 80;
      if (lang.startsWith("es-ar")) return 70;
      if (lang.startsWith("es")) return 50;
      return 0;
    }

    function menu() {
  const voices = [...(window.speechSynthesis?.getVoices() || [])];
  voices.sort((a,b) => scoreVoice(b)-scoreVoice(a) || a.name.localeCompare(b.name));
  const pick = $('pick');
  pick.replaceChildren(...voices.map(v => new Option(v.name+' ('+v.lang+')',v.voiceURI)));
  if (!voices.length) pick.add(new Option('Голоса пока не загружены',''));
  try {
    const saved = localStorage.rioSelectedVoice;
    if (voices.some(v => v.voiceURI === saved)) pick.value = saved;
  } catch {}
}
menu();
window.speechSynthesis?.addEventListener('voiceschanged',menu);
$('pick').onfocus = menu;
$('pick').onchange = () => {
  try {localStorage.rioSelectedVoice = $('pick').value} catch {}
  speakSpanish('¿Dónde vivís?');
};

let active = 0, recognizer = null, session = false;
const answers = [];
const practiceMemory={};
let practiceKey=null, practiceCompleted=false;
const practiceFields=()=>[...document.querySelectorAll('.drill .answer-field')];
function longAnswer(task){
  if(task.type==='fill')return false;
  if(task.answerLayout)return task.answerLayout==='multiline';
  return [task.answer,...(task.accepted||[])].some(v=>String(v||'').length>=30);
}
function answerEnter(event,i){
  if(event.key==='Enter'&&!event.isComposing){event.preventDefault();if(!event.repeat)verify(i);}
}
function resizeAnswer(field){
  if(field?.tagName!=='TEXTAREA'||!field.getClientRects().length)return;
  field.style.height='auto';
  field.style.height=Math.max(field.offsetHeight,field.scrollHeight+field.offsetHeight-field.clientHeight)+'px';
}
function savePractice(){
 if(!practiceKey||!$('field0'))return;
 const data={active,completed:practiceCompleted,tasks:practiceFields().map((f,i)=>({value:f.value,solved:!!answers[i],note:$('note'+i).textContent,colored:f.classList.contains('colored-answer')}))};
 practiceMemory[practiceKey]=data;try{localStorage.setItem(practiceKey,JSON.stringify(data))}catch{}
}
function restorePractice(){
 const legacyKey='rio-practice-v1:'+$('level').value+':'+unit, migration=lesson.practiceMigration;
 practiceKey=migration?legacyKey+':'+migration.revision:lesson.practiceRevision?legacyKey+':'+lesson.practiceRevision:legacyKey;
 let data=practiceMemory[practiceKey];
 try{
  data=data||JSON.parse(localStorage.getItem(practiceKey));
  if(!data&&migration){
   const previousVersion=migration.previousRevision?JSON.parse(localStorage.getItem(legacyKey+':'+migration.previousRevision)):null;
   const fromPreviousVersion=Array.isArray(previousVersion?.tasks);
   const previous=fromPreviousVersion?previousVersion:JSON.parse(localStorage.getItem(legacyKey));
   const mapping=fromPreviousVersion?migration.from:(migration.legacyFrom||migration.from);
   if(Array.isArray(previous?.tasks)){
    const tasks=mapping.map((old,i)=>{
     const saved=old===null?null:previous.tasks[old],task=lesson.tasks[i];
     if(!saved||typeof saved.value!=='string')return {value:'',solved:false};
     if(fromPreviousVersion||migration.unchangedTasks)return saved;
     const solved=!!saved.solved&&[task.answer,...(task.accepted||[])].some(v=>norm(v)===norm(saved.value));
     return {value:saved.value,solved,note:solved?'Верно':'',colored:solved};
    });
    const first=tasks.findIndex(t=>!t.solved);
    const savedIndex=mapping.findIndex(old=>old!==null&&old>=previous.active);
    data={tasks,active:migration.unchangedTasks?(savedIndex<0?tasks.length-1:savedIndex):(first<0?tasks.length-1:first),completed:migration.unchangedTasks?!!previous.completed:first<0};
   }
  }
 }catch{}
 if(!data||!Array.isArray(data.tasks)||data.tasks.length!==lesson.tasks.length){activate(0);return;}
 data.tasks.forEach((t,i)=>{ $('field'+i).value=t.value||'';answers[i]=!!t.solved;$('note'+i).textContent=t.note||'';if(t.colored)colorAnswer(i,lesson.tasks[i],!!t.solved);});
 $('row0').hidden=true;active=Math.max(0,Math.min(lesson.tasks.length-1,Number(data.active)||0));$('row'+active).hidden=false;activate(active);if(data.completed)completePractice();
}
window.addEventListener('pagehide',savePractice);

// Explicitly reviewed nouns whose gender is not predictable from A1-05.
// These are vocabulary entries, not a suffix-based gender guessing algorithm.
const dictionaryNounGenders=new Map([
  ...['álbum de fotos','cactus','café','celular','cine','cinturón','cumpleaños','delivery','deporte','día libre','diente','elefante','español','estante','finde','fútbol','hombre','hospital','hotel','idioma','inglés','lápiz','mapa','mueble','muebles','muebles, mueble','nombre','padre','padres','país','pan','papá','papás','parque','pasaporte','pizarrón','placard / placar','poema','portugués','restaurante','salón','sillón','sofá','té','tenis','tiburón'].map(w=>[w,'м. р.']),
  ...['agua','aula','calle','carne','clase','flor','foto','frase','leche','madre','mamá / madre','mano','mujer','nariz','pared'].map(w=>[w,'ж. р.']),
  ['bebé','м. р. / ж. р.'],['joven','м. р. / ж. р.'],['tilde','обычно ж. р.']
]);
function dictionaryGender(ru,sp,note=''){
  // Explicit row notes take priority; keep them separate from the spoken term.
  if(/\bm\/f\b/i.test(note))return 'м. р. / ж. р.';
  const marked=note.match(/(?:обычно\s+)?(?:м\.\s*р\.|ж\.\s*р\.)(?:\s*(?:\/|или|и)\s*(?:м\.\s*р\.|ж\.\s*р\.))?/i);
  if(marked)return marked[0];
  if(sp==='capital'){
    if(ru.includes('столица'))return 'ж. р.';
    if(ru.includes('капитал'))return 'м. р.';
    return '';
  }
  return dictionaryNounGenders.get(sp)||'';
}
function dictionary(words,keepOrder=false,etymology=null,history={},tableClass=''){
  const mainDictionary=etymology!==null;
  const renderTerm=([ru,sp,note])=>{
    const base=es(sp)+(mainDictionary?hintStudyMark('vocabularyRows',sp):'');
    const book=historyBook(history[sp]);
    const button=book?'<span class="dictionary-term-with-book">'+base+book+'</span>':base;
    const existing=typeof note==='string'?note:'';
    const gender=dictionaryGender(ru,sp,existing);
    const displayed=mainDictionary
      ? (existing ? (/м\.\s*р\.|ж\.\s*р\.|\bm\/f\b/i.test(existing) ? existing.replace(/\bm\/f\b/i,'м. р. / ж. р.') : [existing,gender].filter(Boolean).join('; ')) : gender)
      : gender;
    if(!displayed)return button;
    const plainNote=displayed.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    return button+'<span class="dictionary-note">('+plainNote+')</span>';
  };
  const collator=new Intl.Collator('ru',{sensitivity:'base'});
  return '<table class="reference-table'+(mainDictionary?' dictionary-etymology':'')+(tableClass?' '+tableClass:'')+'">'+(mainDictionary?'<colgroup><col><col><col></colgroup><thead><tr><th>Русский</th><th>Испанский</th><th>Как запомнить</th></tr></thead>':'')+(keepOrder?[...words]:[...words].sort((a,b)=>collator.compare(a[0],b[0]))).map(row=>'<tr><td>'+row[0]+'</td><td>'+renderTerm(row)+'</td>'+(mainDictionary?'<td class="etymology-note">'+(etymology[row[1]]||'')+'</td>':'')+'</tr>').join('')+'</table>';
}
function practice(){
  const pilot=!!lesson.taskHelp;
  active=0; answers.length=0; practiceCompleted=false;
  let previousTitle='';
  const rows=lesson.tasks.map((t,i)=>{
    const fill=t.type==='fill', long=longAnswer(t);
    const control=' class="answer-field" id="field'+i+'" lang="es-AR" aria-label="Ответ '+(i+1)+'" onfocus="activate('+i+')" oninput="edited('+i+')" onpointerup="moveDictationCursor('+i+')" onkeyup="moveDictationOnKey(event,'+i+')" onkeydown="answerEnter(event,'+i+')" onscroll="syncAnswerScroll('+i+')"';
    const input='<span class="answer-wrap'+(long?' answer-wrap-long':'')+'"><span class="answer-overlay" aria-hidden="true"></span>'+(long?'<textarea rows="1"'+control+'></textarea>':'<input'+control+'>')+'</span>';
    const title=t.title && t.title!==previousTitle?'<h3>'+t.title+'</h3>':'';
    if(t.title)previousTitle=t.title;
    const dialogue=t.dialogue?'<div class="task-dialogue">'+(t.context?'<p class="task-context">'+t.context+'</p>':'')+t.dialogue.map(([speaker,line,ru])=>'<p><b>'+speaker+':</b> '+es(line)+(ru?'<span class="task-translation">'+ru+'</span>':'')+'</p>').join('')+'</div><p class="task-hint"><b>Твоя реплика:</b> '+t.instruction+'</p>':'';
    const prompt=fill?'<div class="fill-prompt">'+es(t.before)+' '+input+' '+es(t.after)+'</div>':dialogue||(t.prompt?'<p class="task-prompt">'+(t.promptLang==='es'||(!t.promptLang&&/^[¿¡]/.test(t.prompt))?es(t.prompt):t.prompt)+'</p>':'')+'<p class="task-hint"><b>Задание:</b> '+t.instruction+'</p>';
    const taskInput=fill?'':input;
    const translation=fill?'<span class="pair-translation">'+t.translation+'</span>':'';
    const number='<small>Задание '+(i+1)+'</small>';
    const label=pilot?(t.rule?'<div class="study-mark study-task-mark">'+number+'<span>'+t.rule+'</span></div>':number):t.rule?'<div class="study-mark study-task-mark">'+number+'<a href="#rule-'+t.rule+'" onclick="openPracticeRule(event,'+i+')">'+t.rule+'</a></div>':number;
    return '<section class="drill'+(long?' drill-long':'')+'" id="row'+i+'" '+(i?'hidden':'')+'>'+label+title+'<div class="exercise-content">'+prompt+taskInput+translation+'</div><div class="feedback" role="status" id="note'+i+'"></div></section>';
  }).join('');
  const conjugationRows=lesson.conjugation||lesson.sections?.find(s=>s.conjugation)?.conjugation||[];
  const translated=conjugationRows.some(row=>row[2]);
  const conjugation='<table class="reference-table"><tr><th>Местоимение</th>'+(translated?'<th>Перевод</th>':'')+'<th>Форма</th></tr>'+conjugationRows.map(([p,v,ru])=>'<tr><td>'+p+'</td>'+(translated?'<td><span class="ru">'+(ru||'')+'</span></td>':'')+'<td>'+es(v)+'</td></tr>').join('')+'</table>';
  const helpButton='<button type="button" id="task-help-toggle" aria-controls="task-help" aria-expanded="false" onclick="toggleTaskHelp()">Подсказка</button>';
  const helpPanel='<aside id="task-help" aria-labelledby="task-help-title" hidden><div class="task-help-head"><h3 id="task-help-title">Подсказка</h3><button type="button" id="task-help-close" aria-label="Закрыть подсказку" onclick="toggleTaskHelp(false,true)">×</button></div><div id="task-help-body"></div></aside><div id="task-help-resize" role="separator" aria-orientation="vertical" aria-label="Ширина подсказки" aria-controls="task-help" tabindex="0"></div>';
  return (pilot?'<div class="practice-pilot">':'')+'<article><h2>Практика</h2>'+(lesson.practiceIntro?'<p class="practice-intro">'+lesson.practiceIntro+'</p>':'')+'<p class="practice-enter-hint">Enter — проверить ответ / перейти дальше.</p>'+(!pilot&&lesson.tasks.some(t=>t.rule)?'<p class="practice-enter-hint practice-rule-hint">Нажми на номер справа, чтобы открыть правило.</p>':'')+rows+'<div class="dock" id="practice-dock"><button id="back" type="button" onclick="previousTask()" disabled>Назад</button><button id="next-task" type="button" onclick="nextTask()">Далее</button><span id="current">1 / '+lesson.tasks.length+'</span><button id="practice-joke" class="primary" type="button" onclick="switchTab(2)" hidden>Перейти к анекдоту</button><button id="action" onclick="verify(active)">Проверить</button>'+(pilot?helpButton:'<button id="unknown" onclick="example(active)">Я не знаю</button>')+'<button id="mic" onclick="toggleSession()">Голосовой ввод</button>'+(pilot?'':'<button id="help-toggle" aria-controls="help" aria-expanded="false" onclick="toggleHelp()">Подсказка урока</button>')+'<span id="voice"></span></div>'+(pilot?'':'<aside id="help" class="help-panel" aria-label="Подсказка к уроку" hidden><div class="help-head"><button type="button" class="help-close" aria-label="Закрыть подсказку" onclick="toggleHelp(false)">×</button></div><h2>Словарь</h2>'+dictionary(lesson.practiceVocabulary||lesson.addressWords||lesson.vocabulary||[],!!lesson.vocabularyOrdered)+(lesson.practiceHints?'<h2>Фразы практики</h2>'+dictionary(lesson.practiceHints,true):'')+(lesson.reference?'<h2>'+lesson.reference.title+'</h2>'+lesson.reference.html:conjugationRows.length?'<h2>'+(lesson.conjugationTitle||'Спряжение')+'</h2>'+conjugation:'')+'</aside>')+'</article>'+(pilot?helpPanel+'</div>':'')+'<p id="practice-joke-link" class="practice-anecdote-link"'+(lesson.joke?'':' hidden')+'><button class="primary" onclick="switchTab(2)">Перейти к анекдоту</button></p>';
}
function renderTaskHelp(){
  const panel=$('task-help'),task=lesson.tasks[active],body=$('task-help-body');
  if(!panel||panel.hidden||!task)return;
  const source=document.createElement('template');
  source.innerHTML=(lesson.sections||[]).map(section=>section.html||'').join('');
  const rule=source.content.getElementById('rule-'+task.rule);
  const intro=source.content.getElementById('a202-question-intro');
  const title=rule?.querySelector('.study-heading');
  const example=rule?.querySelector('[data-task-example]');
  const words=lesson.taskHelp[task.rule]?.words||[];
  const customRule=lesson.taskHelp[task.rule]?.ruleHtml;
  body.innerHTML=(customRule?'<section class="task-help-rule">'+customRule+'</section>':intro||example?'<section class="task-help-rule">'+
    (intro?'<h4>'+lesson.sections[0].title+'</h4>'+intro.outerHTML:'')+
    (title?'<h4>'+title.innerHTML+'</h4>':'')+(example?.outerHTML||'')+'</section>':'')
    +(words.length?'<section><h4>Слова</h4>'+dictionary(words)+'</section>':'')
    +'<div class="task-help-answer"><button type="button" id="task-help-answer-toggle" aria-controls="task-help-answer-text" aria-expanded="false" onclick="toggleTaskHelpAnswer()">Показать ответ</button><p id="task-help-answer-text" hidden></p></div>';
  // Reference tables in hints must not inherit two-column widths. Let the
  // individual table scroll on very narrow panels without shrinking words.
  for(const table of body.querySelectorAll('table')){
    const wrap=document.createElement('div');
    wrap.className='hint-table-scroll';
    wrap.setAttribute('tabindex','0');
    wrap.setAttribute('role','region');
    wrap.setAttribute('aria-label','Таблица подсказки');
    table.before(wrap);wrap.append(table);
  }
  panel.scrollTop=0;
}
function toggleTaskHelp(force,returnFocus=false){
  const panel=$('task-help'),button=$('task-help-toggle');
  if(!panel||!button)return;
  const open=typeof force==='boolean'?force:panel.hidden;
  panel.hidden=!open;
  button.setAttribute('aria-expanded',String(open));
  if(open){renderTaskHelp();$('task-help-close').focus({preventScroll:true});}
  else if(returnFocus)button.focus({preventScroll:true});
}
function toggleTaskHelpAnswer(){
  const output=$('task-help-answer-text'),button=$('task-help-answer-toggle');
  if(!output||!button)return;
  const show=output.hidden;
  output.hidden=!show;
  output.innerHTML=show?es(lesson.tasks[active].answer):'';
  button.textContent=show?'Скрыть ответ':'Показать ответ';
  button.setAttribute('aria-expanded',String(show));
}
document.addEventListener('keydown',e=>{
  const panel=$('task-help');
  if(e.key==='Escape'&&panel&&!panel.hidden&&!document.querySelector('dialog[open]')){
    e.preventDefault();toggleTaskHelp(false,true);
  }
});
function showTask(i){
  if(practiceCompleted||i<0||i>=lesson.tasks.length)return;
  detach();
  $('row'+active).hidden=true;
  active=i;
  $('row'+active).hidden=false;
  activate(active);
  if($('task-help'))renderTaskHelp();
  $('field'+active).focus();listen();savePractice();
}
function previousTask(){if(active>0)showTask(active-1)}
function nextTask(){if(active+1<lesson.tasks.length)showTask(active+1)}
function activate(i){
  if(i!==active||practiceCompleted)return;
  resizeAnswer($('field'+i));
  $('current').textContent=(i+1)+' / '+lesson.tasks.length;
  $('back').disabled=i===0;
  $('next-task').disabled=i===lesson.tasks.length-1;
  $('action').textContent=answers[i]?'Далее':'Проверить';
  $('action').disabled=false;
  $('action').classList.toggle('ready',!!answers[i]||!!$('field'+i).value.trim());
}
function edited(i, fromDictation=false){
  if(i!==active||practiceCompleted)return;
  if(session&&!fromDictation)detach();
  resizeAnswer($('field'+i));
  answers[i]=false;
  $('action').textContent='Проверить';
  $('action').disabled=false;
  $('action').classList.toggle('ready',!!$('field'+i).value.trim());
  $('note'+i).textContent=''; clearAnswerColors(i);savePractice();
  if(session&&!fromDictation)listen();
}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\p{P}]/gu,'').trim().replace(/\s+/g,' ')}
function matchesConjugation(raw,forms){
  const groups=[['yo'],['vos'],['el','ella','usted'],['nosotros','nosotras'],['ellos','ellas','ustedes']];
  const tokens=norm(String(raw).replace(/[,;\n\r]+/g,' ')).split(' ');let k=0;
  for(let i=0;i<forms.length;i++){if(groups[i].includes(tokens[k]))k++;const expected=norm(forms[i]).split(' ');for(const word of expected){if(tokens[k++]!==word)return false;}}
  return k===tokens.length;
}
function matchesPlace(value,prefixes){
  return prefixes.some(p=>{const prefix=norm(p)+" "; if(!value.startsWith(prefix))return false; const place=value.slice(prefix.length); return /\p{L}/u.test(place)&&/^[\p{L}\p{N} -]+$/u.test(place)&&! /^(?:el|la|los|las|un|una|de|en|no|si)$/.test(place)&&! /(?:^| )(?:no|pero|vivo|vives|vivis|vive|vivimos|viven|soy|sos|somos|son)(?: |$)/.test(place);});
}
function verify(i){
  if(i!==active||practiceCompleted)return;
  if(answers[i]){
    if(i+1<lesson.tasks.length){showTask(i+1);}
    else {completePractice(true)}
    return;
  }
  const t=lesson.tasks[i], value=norm($('field'+i).value);
  const ok=t.conjugation ? matchesConjugation($('field'+i).value,t.conjugation) : t.placePrefixes ? matchesPlace(value,t.placePrefixes) : t.numeric ? /^[0-9]{3,10}$/.test(value) : t.prefix ? value.startsWith(norm(t.prefix)) && value.length>norm(t.prefix).length : t.free ? value.length>0 : [t.answer,...(t.accepted||[])].some(v=>norm(v)===value);
  $('note'+i).textContent=ok?'Верно':'Попробуй ещё раз'; colorAnswer(i,t,ok);
  if(ok){answers[i]=true;$('action').classList.add('ready');$('action').textContent='Далее';$('action').disabled=false}
  detach();listen();savePractice();
}
function completePractice(moveFocus=false){
  endSession();
  practiceCompleted=true;
  practiceFields().forEach(field=>field.disabled=true);
  $('practice-dock').classList.add('practice-done');
  $('current').hidden=true;
  $('practice-joke').hidden=!lesson.joke;
  $('practice-joke-link').hidden=true;
  $('back').disabled=true;
  $('next-task').disabled=true;
  if($('unknown'))$('unknown').disabled=true;
  if($('task-help-toggle')){toggleTaskHelp(false);$('task-help-toggle').hidden=true;}
  $('mic').disabled=true;
  $('note'+active).textContent='Практика завершена.';
  const action=$('action');
  action.textContent='Начать заново';
  action.classList.remove('ready');
  action.onclick=restartPractice;
  savePractice();
  if(moveFocus)(lesson.joke?$('practice-joke'):action).focus({preventScroll:true});
}
function restartPractice(){
  endSession();
  answers.length=0;
  active=0;
  practiceCompleted=false;
  $('practice-dock').classList.remove('practice-done');
  $('current').hidden=false;
  $('practice-joke').hidden=true;
  $('practice-joke-link').hidden=!lesson.joke;
  document.querySelectorAll('.drill').forEach((row,i)=>row.hidden=i!==0);
  practiceFields().forEach(field=>{field.disabled=false;field.value='';resizeAnswer(field);clearAnswerColors(Number(field.id.slice(5)))});
  document.querySelectorAll('.feedback').forEach(note=>note.textContent='');
  $('current').textContent='1 / '+lesson.tasks.length;
  $('back').disabled=true;
  $('next-task').disabled=false;
  if($('unknown'))$('unknown').disabled=false;
  if($('task-help-toggle'))$('task-help-toggle').hidden=false;
  $('mic').disabled=false;
  $('voice').textContent='';
  const action=$('action');
  action.textContent='Проверить';
  action.disabled=false;
  action.classList.remove('ready');
  action.onclick=()=>verify(active);
  $('field0').focus();savePractice();
}
function example(i){clearAnswerColors(i);$('note'+i).textContent=lesson.tasks[i].answer;$('field'+i).focus();savePractice()}
let cancelDictation=null, dictationRange=null;
function detach(){
  cancelDictation?.();
}
function endSession(){
  session=false;detach();
  if($('mic')) $('mic').textContent='Голосовой ввод';
}
function moveDictationCursor(i){
  const field=$('field'+i);
  if(!session||i!==active||!dictationRange||!field)return;
  if(field.selectionStart===dictationRange.cursor&&field.selectionEnd===dictationRange.cursor)return;
  detach();listen();
}
function moveDictationOnKey(event,i){
  if(/^(Arrow|Home$|End$|PageUp$|PageDown$)/.test(event.key)||(event.key.toLowerCase()==='a'&&(event.metaKey||event.ctrlKey)))moveDictationCursor(i);
}
function listen(){
  const i=active, field=$('field'+i);
  if(!session||recognizer||practiceCompleted||answers[i]||!field)return;
  const r=recognizer=new (window.SpeechRecognition||window.webkitSpeechRecognition)();
  let stopping=false, range=null;
  const release=()=>{
    if(recognizer!==r)return false;
    clearTimeout(startTimer);
    recognizer=null;cancelDictation=null;dictationRange=null;
    return true;
  };
  let startTimer=setTimeout(()=>{if(recognizer===r&&!stopping){endSession();$('voice').textContent='Ожидание доступа к микрофону превысило 15 секунд. Проверь разрешение для сайта в настройках браузера.'}},15000);
  cancelDictation=()=>{
    if(stopping)return;
    stopping=true;dictationRange=null;
    clearTimeout(startTimer);
    try{r.abort()}catch{release()}
  };
  r.lang='es-AR';r.continuous=true;r.interimResults=true;
  r.onstart=()=>clearTimeout(startTimer);
  r.onresult=e=>{
    if(stopping||answers[i]||active!==i||recognizer!==r||$('field'+i)!==field)return;
    const spoken=Array.from(e.results,x=>x[0].transcript.trim()).filter(Boolean).join(' ');
    if(!range){
      if(!spoken)return;
      const start=field.selectionStart??field.value.length, end=field.selectionEnd??start;
      range={before:field.value.slice(0,start), selected:field.value.slice(start,end), after:field.value.slice(end)};
    }
    const left=spoken&&/[\p{L}\p{N}]$/u.test(range.before)&&/^[\p{L}\p{N}¿¡]/u.test(spoken)?' ':'';
    const right=spoken&&/[\p{L}\p{N}]$/u.test(spoken)&&/^[\p{L}\p{N}¿¡]/u.test(range.after)?' ':'';
    const center=spoken?left+spoken+right:range.selected;
    const cursor=range.before.length+center.length;
    field.value=range.before+center+range.after;
    field.setSelectionRange(cursor,cursor);
    dictationRange={cursor};
    edited(i,true);
  };
  r.onend=()=>{if(release())listen()};
  r.onerror=e=>{
    clearTimeout(startTimer);
    if(stopping||recognizer!==r||e.error==='no-speech')return;
    endSession();
    $('voice').textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?'Браузер не разрешил доступ к микрофону. Разреши микрофон для этого сайта в настройках браузера, затем включи диктовку снова.':'Диктовка остановлена. Можно продолжить вводить ответы с клавиатуры.';
  };
  try{r.start()}catch{release();endSession();$('voice').textContent='Не удалось включить микрофон.'}
}
function toggleSession(){
  if(session){endSession();return}
  if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){ $('voice').textContent='Используй диктовку клавиатуры.';return }
  $('field'+active).focus();session=true;$('voice').textContent='';$('mic').textContent='Остановить диктовку';listen();
}
var practiceObserver;
const taskHelpWidthKey='rio-task-help-width';
function setupTaskHelpResize(){
  const handle=$('task-help-resize'), panel=$('task-help');
  if(!handle||!panel)return;
  const host=panel.parentElement;
  let preference=null,drag=null;
  try{const saved=Number(localStorage.getItem(taskHelpWidthKey));if(Number.isFinite(saved)&&saved>0)preference=saved;}catch{}
  const limits=()=>[280,Math.min(720,Math.floor(window.innerWidth*.68))];
  const apply=()=>{
    const [min,max]=limits();
    const standard=Math.min(480,Math.round(window.innerWidth*.43));
    const width=Math.max(min,Math.min(max,preference??standard));
    host.style.setProperty('--task-help-width',width+'px');
    handle.setAttribute('aria-valuemin',String(min));
    handle.setAttribute('aria-valuemax',String(max));
    handle.setAttribute('aria-valuenow',String(width));
  };
  const set=(wanted,save=false)=>{
    const [min,max]=limits();preference=Math.max(min,Math.min(max,Math.round(wanted)));apply();
    if(save){try{localStorage.setItem(taskHelpWidthKey,String(preference));}catch{}}
  };
  handle.onpointerdown=e=>{
    if(e.button!==0||drag)return;
    e.preventDefault();handle.focus({preventScroll:true});handle.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,width:panel.getBoundingClientRect().width};
    handle.classList.add('is-resizing');
  };
  handle.onpointermove=e=>{if(drag?.id===e.pointerId)set(drag.width+drag.x-e.clientX);};
  const finish=e=>{if(drag?.id!==e.pointerId)return;drag=null;handle.classList.remove('is-resizing');if(preference!==null)set(preference,true);};
  handle.onpointerup=finish;handle.onpointercancel=finish;handle.onlostpointercapture=finish;
  handle.onkeydown=e=>{
    const [min,max]=limits(),current=panel.getBoundingClientRect().width;
    const target={ArrowLeft:current+16,ArrowRight:current-16,Home:min,End:max}[e.key];
    if(typeof target==='number'){e.preventDefault();set(target,true);}
  };
  handle.onresizeapply=apply;
  apply();
}
window.addEventListener('resize',()=>$('task-help-resize')?.onresizeapply?.());
function setupPracticeHeight(){
  setupTaskHelpResize();
  practiceObserver?.disconnect();
  const rows=[...document.querySelectorAll('.drill')];if(!rows.length)return;
  const host=rows[0].parentElement;
  let lastWidth=-1;
  function measure(){
    const width=host.clientWidth;if(width===lastWidth)return;lastWidth=width;
    host.style.removeProperty('--task-height');
    let max=0;
    for(const row of rows){
      const hidden=row.hidden;row.hidden=false;
      resizeAnswer(row.querySelector('textarea.answer-field'));
      const note=row.querySelector('.feedback'), old=note.textContent;
      note.textContent=lesson.tasks[Number(row.id.slice(3))].answer||'';
      max=Math.max(max,row.getBoundingClientRect().height);
      note.textContent=old;row.hidden=hidden;
    }
    host.style.setProperty('--task-height',Math.ceil(max)+'px');
  }
  measure();practiceObserver=new ResizeObserver(measure);practiceObserver.observe(host);
  document.fonts?.ready.then(()=>{if(host.isConnected){lastWidth=-1;measure()}});
}
function syncAnswerScroll(i){const f=$('field'+i);if(f)f.parentElement.querySelector('.answer-overlay').scrollLeft=f.scrollLeft;}
async function startCourses(){
  const version=new URL(document.currentScript.src).search;
  $('level').disabled=true;
  $('lesson').disabled=true;
  $('next').disabled=$('prev').disabled=true;
  const jobs=[];
  for(const [level,course] of Object.entries(window.RIO_COURSES)){
    for(const id of course.files){
      const path='lessons/'+level+'/lesson-'+String(id).padStart(2,'0')+'.js';
      jobs.push(new Promise(resolve=>{
        const script=document.createElement('script');
        script.onload=script.onerror=()=>{
          if(!course.lessons[id]){
            course.errors.add(id);
            console.error('Не удалось загрузить '+path);
          }
          resolve();
        };
        script.src=path+version;
        document.head.append(script);
      }));
    }
  }
  await Promise.all(jobs);
  $('level').disabled=false;
  courseRoutesReady=true;
  restoreCourseAddress();
}
startCourses();

function clearAnswerColors(i){const f=$('field'+i);if(!f)return;f.classList.remove('colored-answer');f.parentElement.querySelector('.answer-overlay').replaceChildren();}
function colorAnswer(i,t,ok){const f=$('field'+i);clearAnswerColors(i);const raw=f.value;if(!raw)return;const words=raw.match(/\S+|\s+/g)||[];const actual=words.filter(w=>w.trim()).map(norm);const candidates=[t.answer,...(t.accepted||[])].filter(Boolean).map(x=>norm(x).split(' '));function align(a,b){const m=a.length,n=b.length,D=Array.from({length:m+1},()=>Array(n+1).fill(0));for(let x=0;x<=m;x++)D[x][0]=x;for(let y=0;y<=n;y++)D[0][y]=y;for(let x=1;x<=m;x++)for(let y=1;y<=n;y++)D[x][y]=Math.min(D[x-1][y]+1,D[x][y-1]+1,D[x-1][y-1]+(a[x-1]===b[y-1]?0:1));let x=m,y=n,marks=Array(m).fill(false);while(x||y){if(x&&y&&D[x][y]===D[x-1][y-1]+(a[x-1]===b[y-1]?0:1)){marks[x-1]=a[x-1]===b[y-1];x--;y--;}else if(x&&D[x][y]===D[x-1][y]+1)x--;else y--;}return {cost:D[m][n],marks};}const best=candidates.map(b=>align(actual,b)).sort((a,b)=>a.cost-b.cost)[0];const out=f.parentElement.querySelector('.answer-overlay');let k=0;for(const w of words){const span=document.createElement('span');span.textContent=w;span.className=(!w.trim()||ok||(!t.free&&!t.prefix&&!t.placePrefixes&&!t.numeric&&best?.marks[k]))?'answer-good':'answer-bad';if(w.trim())k++;out.append(span);}f.classList.add('colored-answer');syncAnswerScroll(i);}

function alignReplyTranslations(){
  for(const phrase of $('content').querySelectorAll('p > button.es')){
    const marker=phrase.firstChild;
    const lineBreak=phrase.nextElementSibling, translation=lineBreak?.nextElementSibling;
    if(marker?.nodeType!==Node.TEXT_NODE||!marker.data.startsWith('— ')||lineBreak?.tagName!=='BR'||!translation?.matches('.ru'))continue;
    const dash=document.createElement('span');
    dash.className='reply-dash';
    marker.splitText(2);
    dash.textContent=marker.data;
    phrase.replaceChild(dash,marker);
    translation.classList.add('reply-translation');
    const align=()=>{if(dash.isConnected&&dash.getClientRects().length)translation.style.marginInlineStart=dash.getBoundingClientRect().width+'px';};
    align();
    document.fonts?.ready.then(align);
  }
}

// Use the Spanish forms present in each theory section, excluding its model table.
function wireVerbForms(){
  if((tab!==0&&tab!==3)||!lesson?.verbForms?.length)return;
  const root=$('content'), known=new Map(), collator=new Intl.Collator('es-AR');
  const people=['yo','vos','él / ella / usted','nosotros / nosotras','ellos / ellas / ustedes'];
  const normalize=word=>word.normalize('NFC').toLocaleLowerCase('es-AR');
  const normalizeText=text=>normalize(text.trim().replace(/\s+/g,' '));
  const contexts=lesson.verbFormContexts?new Map(lesson.verbFormContexts.map(([heading,source,forms])=>[JSON.stringify([heading,normalizeText(source)]),new Set(forms)])):null;
  for(const [lemma,meaning,forms,gerund] of lesson.verbForms){
    // Pronominal paradigms include clitics (me llamo, te llamás, ...).
    forms.forEach((form,i)=>{
      const key=normalize(form), bare=normalize(form.split(' ').at(-1)), info={lemma,meaning,forms,i,form};
      known.set(key,info);
      if(key!==bare&&!known.has(bare))known.set(bare,info);
    });
    if(gerund)known.set(normalize(gerund),{lemma,meaning,gerund});
  }
  const words=button=>(button.dataset.say||button.textContent).match(/\p{L}+/gu)||[];
  let current=null;
  for(const [index,article] of [...root.querySelectorAll(':scope > article')].entries()){
    const flag=article.querySelector(':scope > .report-trigger');
    if(!flag)continue;
    const represented=new Set([...article.querySelectorAll('[data-verb-paradigm] button.es')].flatMap(words).map(normalize));
    const present=new Map(), heading=article.querySelector(':scope > h2')?.textContent.trim()||'';
    for(const button of article.querySelectorAll('button.es')){
      // A complete source phrase determines whether an ambiguous surface word
      // is a verb. Exclude unaudited homographs, including dictionary nouns.
      const allowed=contexts?.get(JSON.stringify([heading,normalizeText(button.dataset.say||button.textContent)]));
      const tokens=words(button);
      for(let j=0;j<tokens.length;j++){
        const word=tokens[j], bare=normalize(word), pair=j?normalize(tokens[j-1]+' '+word):'';
        const key=pair&&known.has(pair)?pair:bare, info=known.get(key);
        if(info&&(!contexts||allowed?.has(key)||allowed?.has(bare))&&!represented.has(bare)&&!present.has(key))
          present.set(key,info.form?.includes(' ')?info.form:word);
      }
    }
    if(!present.size)continue;

    const panel=document.createElement('aside');
    panel.className='verb-forms-panel';
    panel.id='verb-forms-'+index;
    panel.setAttribute('aria-label','Формы глаголов');
    panel.hidden=true;
    const opener=document.createElement('button');
    opener.type='button';
    opener.className='verb-forms-toggle';
    opener.textContent='Формы глаголов';
    opener.setAttribute('aria-expanded','false');
    opener.setAttribute('aria-controls',panel.id);
    const head=document.createElement('div');
    head.className='verb-forms-head';
    const close=document.createElement('button');
    close.type='button';
    close.className='verb-forms-close';
    close.textContent='×';
    close.setAttribute('aria-label','Закрыть');
    head.append(close);
    const body=document.createElement('div');
    body.className='verb-forms-body';
    const navigation=document.createElement('ul');
    navigation.className='verb-forms-list';
    navigation.setAttribute('aria-label','Формы из текста');
    const details=document.createElement('div');
    details.className='verb-forms-details';
    details.setAttribute('aria-live','polite');
    details.textContent='Выбери форму из списка.';
    body.append(navigation,details);
    panel.append(head,body);

    const hide=(focus=true)=>{
      panel.hidden=true;
      opener.setAttribute('aria-expanded','false');
      current=null;
      if(focus)opener.focus();
    };
    close.onclick=()=>hide();
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();hide();}});
    opener.onclick=()=>{
      if(!panel.hidden){hide();return;}
      current?.(false);
      panel.hidden=false;
      opener.setAttribute('aria-expanded','true');
      current=hide;
      close.focus({preventScroll:true});
    };
    const controls=document.createElement('div');
    controls.className='verb-forms-tools';
    article.classList.add('verb-forms-host');
    flag.before(controls);
    controls.append(opener,flag);
    article.append(panel);

    for(const [key,original] of [...present].sort(([a],[b])=>collator.compare(a,b))){
      const item=document.createElement('li');
      const link=document.createElement('a');
      link.href='#'+panel.id+'-details';
      link.lang='es-AR';
      link.textContent=original;
      details.id=panel.id+'-details';
      link.onclick=e=>{
        e.preventDefault();
        navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
        link.setAttribute('aria-current','true');
        const {lemma,meaning,forms,i,gerund}=known.get(key);
        const summary=document.createElement('h3');
        const infinitive=document.createElement('span');
        infinitive.lang='es-AR';
        infinitive.textContent=lemma;
        summary.append(infinitive,' · '+meaning);
        const description=document.createElement('p');
        description.textContent=gerund?'Герундий':'Настоящее время';
        if(gerund){
          const value=document.createElement('span');
          value.lang='es-AR';
          value.textContent=gerund;
          description.append(': ',value);
          details.replaceChildren(summary,description);
          return;
        }
        const paradigm=document.createElement('dl');
        paradigm.className='verb-forms-paradigm';
        forms.forEach((form,row)=>{
          const pair=document.createElement('div');
          const label=document.createElement('dt');
          const value=document.createElement('dd');
          label.lang=value.lang='es-AR';
          label.textContent=people[row];
          value.textContent=form;
          if(row===i)pair.className='verb-form-current';
          pair.append(label,value);
          paradigm.append(pair);
        });
        details.replaceChildren(summary,description,paradigm);
      };
      item.append(link);
      navigation.append(item);
    }
  }
}
