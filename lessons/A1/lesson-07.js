/* Содержание урока 7. Общий каркас находится в app.js. */
window.RIO_LESSONS = window.RIO_LESSONS || {};
const es07 = text => '<button class="es" lang="es-AR">'+text+'</button>';
const possessivesTable07 =
  '<table class="reference-table"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody>'+
  '<tr><td>yo</td><td>'+es07('mi número')+'</td><td>'+es07('mis documentos')+'</td></tr>'+
  '<tr><td>vos</td><td>'+es07('tu número')+'</td><td>'+es07('tus documentos')+'</td></tr>'+
  '<tr><td>él / ella / usted</td><td>'+es07('su número')+'</td><td>'+es07('sus documentos')+'</td></tr>'+
  '<tr><td>nosotros / nosotras</td><td>'+es07('nuestro número')+'<br>'+es07('nuestra dirección')+'</td><td>'+es07('nuestros documentos')+'<br>'+es07('nuestras direcciones')+'</td></tr>'+
  '<tr><td>ellos / ellas / ustedes</td><td>'+es07('su número')+'</td><td>'+es07('sus documentos')+'</td></tr>'+
  '</tbody></table>';
window.RIO_LESSONS[7] = {
  title:'Притяжательные слова и цифры',
  subtitle:'Телефон, электронная почта и документы',
  tabs:['Урок','Практика','Анекдот'],
  pcicUrl:'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/02_gramatica_inventario_a1-a2.htm#5',
  pcicLabel:'Los posesivos — Plan Curricular del Instituto Cervantes, A1',
  objective:'Назвать свой номер телефона, электронный адрес и документы; выбрать притяжательное слово по владельцу и предмету.',
  dialogueTitle:'Анкета',
  dialogue:[
    ['Лусия','¿Tu número de celular?','Твой номер мобильного телефона?'],
    ['Нико','Mi número es uno, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve.','Мой номер — 11 2345 6789.'],
    ['Лусия','¿Y tu correo electrónico?','А твой электронный адрес?'],
    ['Нико','Mi correo es Nico, punto, Paz, arroba, gmail, punto, com.','Мой адрес — nico.paz@gmail.com.'],
    ['Лусия','¿Tu documento, por favor?','Твой документ, пожалуйста?'],
    ['Нико','Mi DNI.','Мой DNI.'],
    ['Лусия','¿Y tu pasaporte, por favor?','А твой паспорт, пожалуйста?'],
    ['Нико','Mi pasaporte también.','Мой паспорт тоже.']
  ],
  sections:[
    {title:'Притяжательные слова',html:'<p>Притяжательное слово ставится перед существительным: '+es07('mi número')+' — «мой номер», '+es07('mis documentos')+' — «мои документы». Оно указывает, кому принадлежит предмет.</p>'+possessivesTable07+'<p>Формы '+es07('su')+' и '+es07('sus')+' могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов: '+es07('su número')+' — один номер, '+es07('sus documentos')+' — несколько документов. С несколькими владельцами используются формы '+es07('nuestro')+', '+es07('nuestra')+', '+es07('nuestros')+' и '+es07('nuestras')+'; они согласуются с предметом по роду и числу.</p>'},
    {title:'Цифры в номерах',html:'<p>Чтобы назвать телефонный номер, здесь произносим каждую цифру отдельно.</p><table class="reference-table"><thead><tr><th>Цифра</th><th>По-испански</th><th>Цифра</th><th>По-испански</th></tr></thead><tbody>'+
      '<tr><td>0</td><td>'+es07('cero')+'</td><td>5</td><td>'+es07('cinco')+'</td></tr>'+
      '<tr><td>1</td><td>'+es07('uno')+'</td><td>6</td><td>'+es07('seis')+'</td></tr>'+
      '<tr><td>2</td><td>'+es07('dos')+'</td><td>7</td><td>'+es07('siete')+'</td></tr>'+
      '<tr><td>3</td><td>'+es07('tres')+'</td><td>8</td><td>'+es07('ocho')+'</td></tr>'+
      '<tr><td>4</td><td>'+es07('cuatro')+'</td><td>9</td><td>'+es07('nueve')+'</td></tr></tbody></table>'+
      '<p>В испанской речи телефонные номера также часто называют парами; чтение таких числительных изучается в <a href="#lesson-8" onclick="openLessonSection(event,8,&#39;&#39;)">уроке 8</a>.</p>'+
      '<p><small><a href="https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/08_nociones_generales_inventario_a1-a2.htm#21" target="_blank" rel="noopener">Números cardinales — Plan Curricular del Instituto Cervantes, A1</a></small></p>'},
    {title:'Электронная почта и документы',html:'<p>Знак '+es07('@')+' в адресе электронной почты называется '+es07('arroba')+'; точка — '+es07('punto')+'. Например:</p><p>'+es07('lola.rios@gmail.com')+'<br>'+es07('lola, punto, rios, arroba, gmail, punto, com')+'</p>'+
      '<p>'+es07('DNI')+' — сокращение от '+es07('Documento Nacional de Identidad')+' — аргентинское удостоверение личности. DNI оформляют гражданам Аргентины и иностранцам с действующей временной или постоянной резиденцией в стране. Это не то же самое, что паспорт. Подробнее — на <a href="https://www.argentina.gob.ar/interior/dni/extranjeros" target="_blank" rel="noopener">сайте правительства Аргентины</a>.</p>'}
  ],
  examples:[
    ['¿Es tu pasaporte? — No, es mi DNI.','Это твой паспорт? — Нет, это мой DNI.'],
    ['Su correo electrónico es lola.paz@gmail.com.','Её электронный адрес — lola.paz@gmail.com.'],
    ['Nuestros documentos: DNI y pasaporte.','Наши документы: DNI и паспорт.'],
    ['¿Son tus documentos? — No, son sus documentos.','Это твои документы? — Нет, это его или её документы.']
  ],
  vocabularyOrdered:true,
  vocabulary:[
    ['адрес электронной почты','correo electrónico'],
    ['документ','documento'],
    ['знак @','arroba'],
    ['мобильный (сотовый) телефон (Арг.)','celular'],
    ['номер','número'],
    ['паспорт','pasaporte'],
    ['телефон','teléfono'],
    ['точка','punto'],
    ['удостоверение личности (Арг.)','DNI']
  ],
  etymology:{
    'arroba':'араб. ar-rubʿ — «четверть»; слово сначала называло меру веса. Позже знак @ использовался в торговых записях, а в 1971 году его выбрали для разделения имени пользователя и компьютера в адресе электронной почты. <a href="https://www.ree.es/sites/default/files/downloadable/libroestiloree_v2.pdf" target="_blank" rel="noopener">Источник: Libro de estilo de Red Eléctrica de España</a>.',
    'celular':'Ассоциация: célula — «клетка»; celular — телефон, работающий через сотовую сеть, разделённую на ячейки.',
    'número':'Рус. «номер», «нумерация».',
    'pasaporte':'Из фр. passeport: passe — «проходить», port — «проход, путь»; документ для пересечения границы.',
    'teléfono':'Греч. tele — «далеко» + phonē — «голос, звук».',
    'punto':'Ср. рус. «пункт», «пунктуация».'
  },
  tasks:[
    {prompt:'Цифры от 1 до 5',instruction:'Назови цифры от 1 до 5 по порядку.',answer:'uno, dos, tres, cuatro, cinco',accepted:['uno dos tres cuatro cinco']},
    {prompt:'Цифры от 6 до 0',instruction:'Назови цифры от 6 до 0 по порядку.',answer:'seis, siete, ocho, nueve, cero',accepted:['seis siete ocho nueve cero']},
    {prompt:'Номер Нико: 11 2345 6789',instruction:'Назови номер телефона, произнося каждую цифру отдельно.',answer:'uno, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve',accepted:['uno uno dos tres cuatro cinco seis siete ocho nueve']},
    {context:'Адрес Лолы: lola.paz@gmail.com.',dialogue:[['Лусия','¿Tu correo electrónico?','Твой электронный адрес?']],instruction:'Ответь и продиктуй адрес Лолы, называя точку и знак @ словами.',answer:'Mi correo electrónico es Lola, punto, Paz, arroba, gmail, punto, com',accepted:['Mi correo es Lola, punto, Paz, arroba, gmail, punto, com','Lola, punto, Paz, arroba, gmail, punto, com']},
    {dialogue:[['Лусия','¿Tu documento, por favor?','Твой документ, пожалуйста?']],instruction:'Ответь коротко: «Мой DNI».',answer:'Mi DNI',accepted:['Mi documento de identidad']},
    {prompt:'¿Es tu pasaporte?',instruction:'Ответь: «Да, это мой паспорт».',answer:'Sí, es mi pasaporte',accepted:['Es mi pasaporte','Sí, mi pasaporte','Mi pasaporte']},
    {prompt:'¿Son tus documentos?',instruction:'Ответь: «Да, это мои документы».',answer:'Sí, son mis documentos',accepted:['Son mis documentos','Sí, mis documentos','Mis documentos']},
    {prompt:'¿Es mi celular?',instruction:'Ответь: «Да, это твой мобильный телефон».',answer:'Sí, es tu celular',accepted:['Es tu celular','Sí, tu celular','Tu celular']},
    {prompt:'¿Son mis teléfonos?',instruction:'Ответь: «Да, это твои телефоны».',answer:'Sí, son tus teléfonos',accepted:['Son tus teléfonos','Sí, tus teléfonos','Tus teléfonos']},
    {context:'Номер телефона принадлежит Лусии и Лоле.',dialogue:[['Лусия','¿Es tu número de teléfono?','Это твой номер телефона?']],instruction:'Ответь: «Нет, это их номер телефона».',answer:'No, es su número de teléfono',accepted:['Es su número de teléfono','No, su número de teléfono','Su número de teléfono']},
    {context:'Документы принадлежат Лусии и Лоле.',dialogue:[['Лусия','¿Son tus documentos?','Это твои документы?']],instruction:'Ответь: «Нет, это их документы».',answer:'No, son sus documentos',accepted:['Son sus documentos','No, sus documentos','Sus documentos']},
    {prompt:'¿Es su correo electrónico?',instruction:'Ответь: «Да, это наша электронная почта».',answer:'Sí, es nuestro correo electrónico',accepted:['Es nuestro correo electrónico','Sí, nuestro correo electrónico','Nuestro correo electrónico']},
    {prompt:'¿Es su dirección?',instruction:'Ответь: «Да, это наш адрес».',answer:'Sí, es nuestra dirección',accepted:['Es nuestra dirección','Sí, nuestra dirección','Nuestra dirección']},
    {prompt:'¿Son sus pasaportes?',instruction:'Ответь: «Нет, это наши паспорта».',answer:'No, son nuestros pasaportes',accepted:['Son nuestros pasaportes','No, nuestros pasaportes','Nuestros pasaportes']},
    {prompt:'¿Son sus direcciones?',instruction:'Ответь: «Нет, это наши адреса».',answer:'No, son nuestras direcciones',accepted:['Son nuestras direcciones','No, nuestras direcciones','Nuestras direcciones']}
  ],
  practiceVocabularyTitle:'Слова урока',
  practiceVocabulary:[
    ['адрес электронной почты','correo electrónico'],
    ['документ','documento'],
    ['знак @','arroba'],
    ['мобильный (сотовый) телефон (Арг.)','celular'],
    ['номер','número'],
    ['паспорт','pasaporte'],
    ['телефон','teléfono'],
    ['точка','punto'],
    ['удостоверение личности (Арг.)','DNI']
  ],
  reference:{title:'Притяжательные слова',html:possessivesTable07},
  history:{vocabulary:{
    'arroba':'<p>Слово <i>arroba</i> пришло из арабского и первоначально называло меру веса. Позже оно стало названием символа @; электронная почта дала этому символу новое широкое применение.</p><p><a href="https://www.ree.es/sites/default/files/downloadable/libroestiloree_v2.pdf" target="_blank" rel="noopener">Источник: Libro de estilo de Red Eléctrica de España</a>.</p>'
  }},
  joke:{
    lines:[
      ['Что говорит ноль восьмёрке?','¿Qué le dice el 0 al 8?'],
      ['Мне нравится твой ремень.','Me gusta tu cinturón.']
    ],
    source:'https://yosoytuprofe.20minutos.es/2024/02/28/5-chistes-cortos-sobre-numeros-para-reirte-un-rato-en-familia/'
  },
  jokeDictionary:[
    ['к (сочетание a + el)','al'],
    ['ему / ей','le'],
    ['говорит (форма decir)','dice'],
    ['нравится (форма gustar)','gusta','me gusta / me gustan'],
    ['ремень','cinturón']
  ]
};
