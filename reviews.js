/* Reviews are separate from private error reports. Only the backend decides moderation status. */
(() => {
  'use strict';
  const endpoint='https://hook.eu1.make.com/anyibwj0ug5cqr7hr7asxwuq3s2t87an';
  const config=Object.freeze({readUrl:endpoint,submitUrl:endpoint});
  const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
  const plain=items=>Array.isArray(items)?items.map(x=>typeof x?.plain_text==='string'?x.plain_text:typeof x?.text?.content==='string'?x.text.content:'').join(''):'';
  function normalizeReview(properties){
    if(!properties||typeof properties!=='object'||properties['Статус']?.select?.name!=='Опубликован')return null;
    return {name:plain(properties['Имя']?.title),text:plain(properties['Отзыв']?.rich_text),date:properties['Получено']?.date?.start||''};
  }
  const dateFormat=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  function render(root){
    const layout=el('div',null,'reviews-layout');
    const listing=el('article',null,'reviews-card');
    listing.append(el('h2','Отзывы о курсе'));
    const list=el('div','Загружаем отзывы…','review-list');list.setAttribute('aria-live','polite');listing.append(list);
    const formCard=el('article',null,'reviews-card');
    formCard.append(el('h2','Оставить отзыв'),el('p','Расскажи, что тебе понравилось и что можно улучшить.'));
    const form=el('form',null,'review-form');
    const nameLabel=el('label','Имя (необязательно)');nameLabel.htmlFor='review-name';
    const name=el('input');name.id='review-name';name.name='name';name.maxLength=60;name.autocomplete='given-name';name.placeholder='Можно оставить пустым';
    const textLabel=el('label','Отзыв');textLabel.htmlFor='review-text';
    const body=el('textarea');body.id='review-text';body.name='text';body.required=true;body.maxLength=1800;body.rows=5;body.placeholder='Твой отзыв';
    const trap=el('input');trap.name='website';trap.tabIndex=-1;trap.autocomplete='off';trap.hidden=true;trap.setAttribute('aria-hidden','true');
    const notice=el('p','Отзыв появится на сайте после одобрения. Не указывай личные данные, которые не хочешь публиковать.','review-notice');
    const btn=el('button','Отправить отзыв','primary');btn.type='submit';
    const state=el('p',null,'review-status');state.setAttribute('role','status');
    form.append(nameLabel,name,textLabel,body,trap,notice,btn,state);formCard.append(form);
    layout.append(formCard,listing);root.replaceChildren(layout);
    if(!config.readUrl||!config.submitUrl){list.textContent='Отзывы пока не подключены.';btn.disabled=true;return;}
    fetch(config.readUrl,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)})
      .then(response=>{if(!response.ok)throw Error('read');return response.json();})
      .then(data=>{
        if(!Array.isArray(data.reviews))throw Error('format');
        list.replaceChildren();
        const entries=data.reviews.map(normalizeReview).filter(r=>r&&r.name.length<=60&&r.text.length>0&&r.text.length<=1800&&typeof r.date==='string');
        if(!entries.length){list.textContent='Пока нет опубликованных отзывов.';return;}
        for(const review of entries){
          const row=el('div',null,'review-item');const meta=el('div',null,'review-meta');
          meta.append(el('strong',review.name.trim()||'Без имени'));
          const parsed=new Date(review.date);
          if(Number.isFinite(parsed.valueOf())){const time=el('time',dateFormat.format(parsed));time.dateTime=review.date;meta.append(time);}
          row.append(meta,el('p',review.text,'review-text'));list.append(row);
        }
      }).catch(()=>{list.textContent='Не удалось загрузить отзывы. Попробуй обновить страницу.';});
    form.addEventListener('submit',async event=>{
      event.preventDefault(); if(btn.disabled)return;
      const value=body.value.trim();if(!value){body.focus();return;}
      btn.disabled=true;state.textContent='Отправка…';
      try{
        const response=await fetch(config.submitUrl,{method:'POST',credentials:'omit',body:new URLSearchParams({name:name.value.trim(),text:value,website:trap.value}),signal:AbortSignal.timeout(20000)});
        if(!response.ok)throw Error('submit');
        const data=await response.json();if(data.accepted!==true)throw Error('not accepted');
        form.reset();state.textContent='Спасибо! Отзыв отправлен на модерацию.';
      }catch{state.textContent='Не удалось подтвердить отправку. Текст остался в форме.';}
      finally{btn.disabled=false;}
    });
  }
  window.RIO_REVIEWS=Object.freeze({render});
})();
