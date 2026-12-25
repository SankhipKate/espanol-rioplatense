/* Shared feedback UI; no lesson-specific content. */
const reportEndpoint='https://hook.eu1.make.com/5deh88k96mjnsov5r3eyr6mdvh32p3wu';
function attachReports(){
 const root=document.getElementById('content');
 if(!lesson)return;
 const about=isAbout();
 const prefix=about?'ABOUT':$('level').value+'-L'+String(unit).padStart(2,'0');
 const label=about?lesson.title:unit+'. '+(currentCourse().titles[unit]||[lesson.title,lesson.subtitle].filter(Boolean).join('; '));
 const blocks=[...root.querySelectorAll('article,.drill,#help,.joke-dictionary')];
 let blockIndex=0;
 for(const el of blocks){
  const task=el.classList.contains('drill');
  if(!task && el.matches('article') && el.querySelector('.drill'))continue;
  const n=task?Number(el.id.slice(3)):null;
  const heading=task?'Задание '+(n+1):el.id==='help'?'Подсказка урока':el.querySelector('h2')?.textContent||'Блок';
  const id=task?prefix+'-task-'+String(n+1).padStart(2,'0'):prefix+'-tab-'+tab+'-block-'+(++blockIndex);
  const button=document.createElement('button');button.type='button';button.className='report-trigger';button.setAttribute('aria-label','Сообщить о неточности');button.title='Сообщить о неточности';button.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22V3m0 1c6-5 10 5 16 0v12c-6 5-10-5-16 0"/></svg>';
  button.addEventListener('click',()=>{
   const currentTask=task?n:(heading==='Практика'?active:null);
   const clone=el.cloneNode(true);clone.querySelectorAll('.report-trigger,.dock,.drill[hidden],#help[hidden],.translation[hidden],.verb-forms-tools,.verb-forms-panel').forEach(x=>x.remove());
   openReport({version:document.querySelector('.site-version').textContent.trim(),level:$('level').value,lesson:label,block:task?'Практика':heading,element_id:id,text:clone.textContent.trim().replace(/\s+/g,' ').slice(0,1900),student_answer:currentTask===null?'':$('field'+currentTask)?.value||'',check_result:currentTask===null?'':$('note'+currentTask)?.textContent||''},button);
  });
  if(el.id==='help' && el.querySelector('.help-head')) el.querySelector('.help-head').prepend(button);
  else {el.classList.add('report-host');el.append(button);}
 }
}
let reportSession=0;
function openReport(data,trigger){
 const session=++reportSession;
 let closeTimer;
 const dialog=$('report-dialog'),form=$('report-form'),comment=$('report-comment'),status=$('report-status'),send=$('report-send');
 form.reset();status.textContent='';send.disabled=false;$('report-context').textContent=data.lesson+' · '+data.block+' · '+data.element_id;
 dialog.showModal();comment.focus();
 comment.onkeydown=e=>{
  if(e.key!=='Enter'||e.shiftKey||e.isComposing||e.keyCode===229)return;
  e.preventDefault();
  if(!e.repeat&&!send.disabled)form.requestSubmit(send);
 };
 form.onsubmit=async e=>{
  e.preventDefault();if(send.disabled)return;if(!comment.value.trim()){comment.focus();return;}
  send.disabled=true;status.textContent='Отправка…';
  try{
   const response=await fetch(reportEndpoint,{method:'POST',body:new URLSearchParams({...data,comment:comment.value.trim(),submitted_at:new Date().toISOString()}),signal:AbortSignal.timeout(20000)});
   if(!response.ok)throw Error('HTTP '+response.status);
   if(session!==reportSession||!dialog.open)return;
   status.textContent='Спасибо! Ваше сообщение отправлено';comment.disabled=true;
   closeTimer=setTimeout(()=>{if(session===reportSession&&dialog.open)dialog.close();},1000);
  }catch(e){if(session!==reportSession||!dialog.open)return;status.textContent='Не удалось подтвердить отправку. Комментарий сохранён в форме; можно повторить попытку.';send.disabled=false;}
 };
 comment.disabled=false;
 dialog.onclose=()=>{if(dialog.open||session!==reportSession)return;clearTimeout(closeTimer);++reportSession;trigger.focus();};
}
