/* Содержание урока 9. Общий каркас находится в app.js. */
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
window.RIO_LESSONS[9] = {
  title:'Притяжательные слова',
  subtitle:'Цифры, телефон и документы',
  tabs:['Урок','Практика','Анекдот'],
  pcicUrl:'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/02_gramatica_inventario_a1-a2.htm#5',
  pcicLabel:'Los posesivos — Plan Curricular del Instituto Cervantes, A1',
  objective:'Назвать свой номер телефона, электронный адрес и документы; выбрать притяжательное слово по владельцу и предмету.',
  estimatedDuration: "25–35 минут",
  dialogueTitle:'Анкета',
  dialogueNotes:{
    0:'Лусия заполняет контактную анкету Нико, затем просит показать документы.',
    6:'Нико передаёт Лусии удостоверение.',
    8:'Нико передаёт Лусии паспорт.'
  },
  wideExamples:true,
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
    {title:'Притяжательные слова',html:'<p>Притяжательное слово ставится перед существительным. Сравни:</p><p class="study-example">'+es07('mi número')+'<br><span class="ru">«мой номер»</span></p><p class="study-example">'+es07('mis documentos')+'<br><span class="ru">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p>'+possessivesTable07+'<p>Формы '+es07('su')+' и '+es07('sus')+' могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class="study-example">'+es07('su número')+'<br><span class="ru">один номер</span></p><p class="study-example">'+es07('sus documentos')+'<br><span class="ru">несколько документов</span></p><p>С несколькими владельцами используются формы '+es07('nuestro')+', '+es07('nuestra')+', '+es07('nuestros')+' и '+es07('nuestras')+'; они согласуются с предметом по роду и числу.</p>'},
    {title:'Цифры от 0 до 9',html:'<table class="reference-table lesson07-digits" aria-label="Цифры и их названия по-испански"><tbody>'+
      '<tr><td>0</td><td>'+es07('cero')+'</td><td>5</td><td>'+es07('cinco')+'</td></tr>'+
      '<tr><td>1</td><td>'+es07('uno')+'</td><td>6</td><td>'+es07('seis')+'</td></tr>'+
      '<tr><td>2</td><td>'+es07('dos')+'</td><td>7</td><td>'+es07('siete')+'</td></tr>'+
      '<tr><td>3</td><td>'+es07('tres')+'</td><td>8</td><td>'+es07('ocho')+'</td></tr>'+
      '<tr><td>4</td><td>'+es07('cuatro')+'</td><td>9</td><td>'+es07('nueve')+'</td></tr></tbody></table>'+
      '<p>В этом уроке называем цифры телефона по одной. В испанской речи их также часто называют парами; чтение таких числительных изучается в <a href="#a1-10/lesson">уроке 10</a>.</p>'+
      '<p><small><a href="https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/08_nociones_generales_inventario_a1-a2.htm#21" target="_blank" rel="noopener">Números cardinales — Plan Curricular del Instituto Cervantes, A1</a></small></p>'},
    {title:'Электронная почта и документы',html:'<p>Знак '+es07('@')+' в адресе электронной почты называется '+es07('arroba')+'; точка — '+es07('punto')+'. Например:</p><p>'+es07('lola.rios@gmail.com')+'<br>'+es07('lola, punto, rios, arroba, gmail, punto, com')+'</p>'+
      '<p>'+es07('DNI')+' — сокращение от '+es07('Documento Nacional de Identidad')+' — аргентинское удостоверение личности. DNI оформляют гражданам Аргентины и иностранцам с действующей временной или постоянной резиденцией в стране. Это не то же самое, что паспорт.</p>'}
  ],
  examples:[
    ['¿Es tu pasaporte? — No, es mi DNI.','Это твой паспорт? — Нет, это мой DNI.'],
    ['Su correo electrónico es lola.paz@gmail.com.','Её электронный адрес — lola.paz@gmail.com.'],
    ['Nuestros documentos: DNI y pasaporte.','Наши документы: DNI и паспорт.'],
    ['¿Son tus documentos? — No, son sus documentos.','Это твои документы? — Нет, это его документы.']
  ],
  vocabulary:[
    ['адрес электронной почты','correo electrónico'],
    ['документ','documento'],
    ['знак @','arroba'],
    ['мобильный (сотовый) телефон','celular','Арг.'],
    ['паспорт','pasaporte'],
    ['телефон','teléfono'],
    ['точка','punto']
  ],
  etymology:{
    'celular':'célula — клетка; celular — телефон, работающий через сотовую сеть, разделённую на ячейки',
    'punto':'пунктуация',
    "correo electrónico": "курьер доставляет почту"
  },
  tasks:[
    {prompt:'Цифры от 0 до 4',instruction:'Назови цифры от 0 до 4 по порядку.',answer:'cero, uno, dos, tres, cuatro'},
    {prompt:'Цифры от 5 до 9',instruction:'Назови цифры от 5 до 9 по порядку.',answer:'cinco, seis, siete, ocho, nueve'},
    {context:'Твой электронный адрес: lola.paz@gmail.com.',dialogue:[['Лусия','¿Tu correo electrónico?','Твой электронный адрес?']],instruction:'Ответь полным предложением и продиктуй адрес, называя точку и знак @ словами.',answer:'Mi correo electrónico es Lola, punto, Paz, arroba, gmail, punto, com',accepted:['Mi correo es Lola, punto, Paz, arroba, gmail, punto, com','Mi correo es Lola punto Paz arroba Gmail punto com']},
    {prompt:'¿Es tu pasaporte?',instruction:'Ответь: «Да, это мой паспорт».',answer:'Sí, es mi pasaporte',accepted:['Es mi pasaporte','Sí, mi pasaporte','Mi pasaporte']},
    {prompt:'¿Son tus documentos?',instruction:'Ответь: «Да, это мои документы».',answer:'Sí, son mis documentos',accepted:['Son mis documentos','Sí, mis documentos','Mis documentos']},
    {prompt:'¿Es mi celular?',instruction:'Ответь: «Да, это твой мобильный телефон».',answer:'Sí, es tu celular',accepted:['Es tu celular','Sí, tu celular','Tu celular']},
    {prompt:'¿Son mis teléfonos?',instruction:'Ответь: «Да, это твои телефоны».',answer:'Sí, son tus teléfonos',accepted:['Son tus teléfonos','Sí, tus teléfonos','Tus teléfonos']},
    {prompt:'¿Es tu número?',instruction:'Ответь: «Нет, это его номер».',answer:'No, es su número',accepted:['No, su número','No, es su número de teléfono']},
    {prompt:'¿Son tus documentos?',instruction:'Ответь: «Нет, это его документы».',answer:'No, son sus documentos',accepted:['No, sus documentos']},
    {prompt:'¿Es su correo electrónico?',instruction:'Ответь: «Да, это наша электронная почта».',answer:'Sí, es nuestro correo electrónico',accepted:['Es nuestro correo electrónico','Sí, nuestro correo electrónico','Nuestro correo electrónico']},
    {prompt:'¿Es su dirección?',instruction:'Ответь: «Да, это наш адрес».',answer:'Sí, es nuestra dirección',accepted:['Es nuestra dirección','Sí, nuestra dirección','Nuestra dirección']},
    {prompt:'¿Son sus pasaportes?',instruction:'Ответь: «Нет, это наши паспорта».',answer:'No, son nuestros pasaportes',accepted:['No, nuestros pasaportes']},
    {prompt:'¿Son sus direcciones?',instruction:'Ответь: «Да, это наши адреса».',answer:'Sí, son nuestras direcciones',accepted:['Son nuestras direcciones','Sí, nuestras direcciones','Nuestras direcciones']},
    {context:'Номер телефона принадлежит Лусии и Лоле.',dialogue:[['Лусия','¿Es tu número?','Это твой номер?']],instruction:'Ответь: «Нет, это их номер».',answer:'No, es su número',accepted:['No, es su número de teléfono','No, su número de teléfono','No, su número']},
    {context:'Документы принадлежат Лусии и Лоле.',dialogue:[['Лусия','¿Son tus documentos?','Это твои документы?']],instruction:'Ответь: «Нет, это их документы».',answer:'No, son sus documentos',accepted:['No, sus documentos']}
  ],
  practiceVocabularyTitle:'Слова урока',
  practiceVocabulary:[
    ['адрес электронной почты','correo electrónico'],
    ['документ','documento'],
    ['знак @','arroba'],
    ['мобильный (сотовый) телефон','celular'],
    ['паспорт','pasaporte'],
    ['телефон','teléfono'],
    ['точка','punto']
  ],
  reference:{title:'Притяжательные слова',html:possessivesTable07},
  history:{vocabulary:{'arroba':'<p>Слово <i>arroba</i> пришло из арабского и первоначально называло меру веса. Позже оно стало названием символа @; электронная почта дала этому символу новое широкое применение.</p><p><a href="https://www.ree.es/sites/default/files/downloadable/libroestiloree_v2.pdf" target="_blank" rel="noopener">Источник: Libro de estilo de Red Eléctrica de España</a>.</p>',
    'pasaporte':'<p>passe — проходить, port — дверь; документ для пересечения границы</p>',
    'teléfono':'<p>tele — далеко + phonē — голос, звук</p>'
  }},
  joke:{
    "image": "assets/jokes/a1-09.svg",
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
    ['нравится (форма gustar)','gusta'],
    ['ремень','cinturón']
  ]
};

// Связь с подсказками отдельных заданий (v127).
(function(lesson){
  lesson.tasks.forEach((task,i)=>{task.rule='A1-09-'+String(i+1).padStart(2,'0')});
  lesson.taskHelp = {
  "A1-09-01": {
    "ruleHtml": "<h4>Цифры от 0 до 9</h4><table class=\"reference-table lesson07-digits\"><tbody><tr><td>0</td><td><button class=\"es\" lang=\"es-AR\">cero</button></td></tr><tr><td>1</td><td><button class=\"es\" lang=\"es-AR\">uno</button></td></tr><tr><td>2</td><td><button class=\"es\" lang=\"es-AR\">dos</button></td></tr><tr><td>3</td><td><button class=\"es\" lang=\"es-AR\">tres</button></td></tr><tr><td>4</td><td><button class=\"es\" lang=\"es-AR\">cuatro</button></td></tr></tbody></table>",
    "words": []
  },
  "A1-09-02": {
    "ruleHtml": "<h4>Цифры от 0 до 9</h4><table class=\"reference-table lesson07-digits\"><tbody><tr><td>5</td><td><button class=\"es\" lang=\"es-AR\">cinco</button></td></tr><tr><td>6</td><td><button class=\"es\" lang=\"es-AR\">seis</button></td></tr><tr><td>7</td><td><button class=\"es\" lang=\"es-AR\">siete</button></td></tr><tr><td>8</td><td><button class=\"es\" lang=\"es-AR\">ocho</button></td></tr><tr><td>9</td><td><button class=\"es\" lang=\"es-AR\">nueve</button></td></tr></tbody></table>",
    "words": []
  },
  "A1-09-03": {
    "ruleHtml": "<h4>Электронная почта и документы</h4><p>Знак <button class=\"es\" lang=\"es-AR\">@</button> в адресе электронной почты называется <button class=\"es\" lang=\"es-AR\">arroba</button>; точка — <button class=\"es\" lang=\"es-AR\">punto</button>. Например:</p><p><button class=\"es\" lang=\"es-AR\">lola.rios@gmail.com</button><br><button class=\"es\" lang=\"es-AR\">lola, punto, rios, arroba, gmail, punto, com</button></p><h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>yo</td><td><button class=\"es\" lang=\"es-AR\">mi número</button></td><td><button class=\"es\" lang=\"es-AR\">mis documentos</button></td></tr></tbody></table>",
    "words": [
      [
        "адрес электронной почты",
        "correo electrónico"
      ],
      [
        "точка",
        "punto"
      ],
      [
        "знак @",
        "arroba"
      ]
    ]
  },
  "A1-09-04": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>yo</td><td><button class=\"es\" lang=\"es-AR\">mi número</button></td><td><button class=\"es\" lang=\"es-AR\">mis documentos</button></td></tr></tbody></table>",
    "words": [
      [
        "паспорт",
        "pasaporte"
      ]
    ]
  },
  "A1-09-05": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>yo</td><td><button class=\"es\" lang=\"es-AR\">mi número</button></td><td><button class=\"es\" lang=\"es-AR\">mis documentos</button></td></tr></tbody></table>",
    "words": [
      [
        "документ",
        "documento"
      ]
    ]
  },
  "A1-09-06": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>vos</td><td><button class=\"es\" lang=\"es-AR\">tu número</button></td><td><button class=\"es\" lang=\"es-AR\">tus documentos</button></td></tr></tbody></table>",
    "words": [
      [
        "мобильный (сотовый) телефон",
        "celular"
      ]
    ]
  },
  "A1-09-07": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>vos</td><td><button class=\"es\" lang=\"es-AR\">tu número</button></td><td><button class=\"es\" lang=\"es-AR\">tus documentos</button></td></tr></tbody></table>",
    "words": [
      [
        "телефон",
        "teléfono"
      ]
    ]
  },
  "A1-09-08": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>él / ella / usted</td><td><button class=\"es\" lang=\"es-AR\">su número</button></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "номер",
        "número"
      ]
    ]
  },
  "A1-09-09": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>él / ella / usted</td><td><button class=\"es\" lang=\"es-AR\">su número</button></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "документ",
        "documento"
      ]
    ]
  },
  "A1-09-10": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>nosotros / nosotras</td><td><button class=\"es\" lang=\"es-AR\">nuestro número</button><br><button class=\"es\" lang=\"es-AR\">nuestra dirección</button></td><td><button class=\"es\" lang=\"es-AR\">nuestros documentos</button><br><button class=\"es\" lang=\"es-AR\">nuestras direcciones</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "адрес электронной почты",
        "correo electrónico"
      ]
    ]
  },
  "A1-09-11": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>nosotros / nosotras</td><td><button class=\"es\" lang=\"es-AR\">nuestro número</button><br><button class=\"es\" lang=\"es-AR\">nuestra dirección</button></td><td><button class=\"es\" lang=\"es-AR\">nuestros documentos</button><br><button class=\"es\" lang=\"es-AR\">nuestras direcciones</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "адрес",
        "dirección"
      ]
    ]
  },
  "A1-09-12": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>nosotros / nosotras</td><td><button class=\"es\" lang=\"es-AR\">nuestro número</button><br><button class=\"es\" lang=\"es-AR\">nuestra dirección</button></td><td><button class=\"es\" lang=\"es-AR\">nuestros documentos</button><br><button class=\"es\" lang=\"es-AR\">nuestras direcciones</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "паспорт",
        "pasaporte"
      ]
    ]
  },
  "A1-09-13": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>nosotros / nosotras</td><td><button class=\"es\" lang=\"es-AR\">nuestro número</button><br><button class=\"es\" lang=\"es-AR\">nuestra dirección</button></td><td><button class=\"es\" lang=\"es-AR\">nuestros documentos</button><br><button class=\"es\" lang=\"es-AR\">nuestras direcciones</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "адрес",
        "dirección"
      ]
    ]
  },
  "A1-09-14": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>ellos / ellas / ustedes</td><td><button class=\"es\" lang=\"es-AR\">su número</button></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "номер",
        "número"
      ]
    ]
  },
  "A1-09-15": {
    "ruleHtml": "<h4>Притяжательные слова</h4><p>Притяжательное слово ставится перед существительным. Сравни:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mi número</button><br><span class=\"ru\">«мой номер»</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">mis documentos</button><br><span class=\"ru\">«мои документы»</span></p><p>Оно указывает, кому принадлежит предмет.</p><table class=\"reference-table\"><thead><tr><th>Владелец</th><th>Один предмет</th><th>Несколько предметов</th></tr></thead><tbody><tr><td>ellos / ellas / ustedes</td><td><button class=\"es\" lang=\"es-AR\">su número</button></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button></td></tr></tbody></table><p>Формы <button class=\"es\" lang=\"es-AR\">su</button> и <button class=\"es\" lang=\"es-AR\">sus</button> могут относиться к нему, к ней, к Вам, к ним или к вам. Кто именно владелец, понятно из контекста. Форма также зависит от числа предметов:</p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">su número</button><br><span class=\"ru\">один номер</span></p><p class=\"study-example\"><button class=\"es\" lang=\"es-AR\">sus documentos</button><br><span class=\"ru\">несколько документов</span></p><p>С несколькими владельцами используются формы <button class=\"es\" lang=\"es-AR\">nuestro</button>, <button class=\"es\" lang=\"es-AR\">nuestra</button>, <button class=\"es\" lang=\"es-AR\">nuestros</button> и <button class=\"es\" lang=\"es-AR\">nuestras</button>; они согласуются с предметом по роду и числу.</p>",
    "words": [
      [
        "документ",
        "documento"
      ]
    ]
  }
};
  lesson.sections[0].html=lesson.sections[0].html.replace("<tr><td>yo</td><td><button class=\"es\" lang=\"es-AR\">mi número</button></td><td><button class=\"es\" lang=\"es-AR\">mis documentos</button></td></tr>","<tr><td>yo</td><td><button class=\"es\" lang=\"es-AR\">mi número</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-04\">04</small></td><td><button class=\"es\" lang=\"es-AR\">mis documentos</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-05\">05</small></td></tr>");
  lesson.sections[0].html=lesson.sections[0].html.replace("<tr><td>vos</td><td><button class=\"es\" lang=\"es-AR\">tu número</button></td><td><button class=\"es\" lang=\"es-AR\">tus documentos</button></td></tr>","<tr><td>vos</td><td><button class=\"es\" lang=\"es-AR\">tu número</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-06\">06</small></td><td><button class=\"es\" lang=\"es-AR\">tus documentos</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-07\">07</small></td></tr>");
  lesson.sections[0].html=lesson.sections[0].html.replace("<tr><td>él / ella / usted</td><td><button class=\"es\" lang=\"es-AR\">su número</button></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button></td></tr>","<tr><td>él / ella / usted</td><td><button class=\"es\" lang=\"es-AR\">su número</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-08\">08</small></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-09\">09</small></td></tr>");
  lesson.sections[0].html=lesson.sections[0].html.replace("<tr><td>nosotros / nosotras</td><td><button class=\"es\" lang=\"es-AR\">nuestro número</button><br><button class=\"es\" lang=\"es-AR\">nuestra dirección</button></td><td><button class=\"es\" lang=\"es-AR\">nuestros documentos</button><br><button class=\"es\" lang=\"es-AR\">nuestras direcciones</button></td></tr>","<tr><td>nosotros / nosotras</td><td><button class=\"es\" lang=\"es-AR\">nuestro número</button><br><button class=\"es\" lang=\"es-AR\">nuestra dirección</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-10\">10</small> <small class=\"conjugation-mark\" aria-label=\"A1-09-11\">11</small></td><td><button class=\"es\" lang=\"es-AR\">nuestros documentos</button><br><button class=\"es\" lang=\"es-AR\">nuestras direcciones</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-12\">12</small> <small class=\"conjugation-mark\" aria-label=\"A1-09-13\">13</small></td></tr>");
  lesson.sections[0].html=lesson.sections[0].html.replace("<tr><td>ellos / ellas / ustedes</td><td><button class=\"es\" lang=\"es-AR\">su número</button></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button></td></tr>","<tr><td>ellos / ellas / ustedes</td><td><button class=\"es\" lang=\"es-AR\">su número</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-14\">14</small></td><td><button class=\"es\" lang=\"es-AR\">sus documentos</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-15\">15</small></td></tr>");
  lesson.sections[1].html=lesson.sections[1].html.replace("<tr><td>0</td><td><button class=\"es\" lang=\"es-AR\">cero</button></td><td>5</td><td><button class=\"es\" lang=\"es-AR\">cinco</button></td></tr>","<tr><td>0</td><td><button class=\"es\" lang=\"es-AR\">cero</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-01\">01</small></td><td>5</td><td><button class=\"es\" lang=\"es-AR\">cinco</button> <small class=\"conjugation-mark\" aria-label=\"A1-09-02\">02</small></td></tr>");
  lesson.sections[2].html=lesson.sections[2].html.replace("<p>Знак <button class=\"es\" lang=\"es-AR\">@</button> в адресе электронной почты называется <button class=\"es\" lang=\"es-AR\">arroba</button>; точка — <button class=\"es\" lang=\"es-AR\">punto</button>. Например:</p>","<div class=\"study-mark\"><span>A1-09-03</span></div><p>Знак <button class=\"es\" lang=\"es-AR\">@</button> в адресе электронной почты называется <button class=\"es\" lang=\"es-AR\">arroba</button>; точка — <button class=\"es\" lang=\"es-AR\">punto</button>. Например:</p>");
})(window.RIO_LESSONS[9]);

// v134: audited accepted answers. Each alternative preserves this task's grammar and meaning.
{ const lesson=window.RIO_COURSES.A1.lessons[9];
  const variants={
  "3": {
    "add": [
      "Sí, este es mi pasaporte.",
      "Sí, ese es mi pasaporte."
    ],
    "remove": []
  },
  "4": {
    "add": [
      "Sí, estos son mis documentos.",
      "Sí, esos son mis documentos."
    ],
    "remove": []
  },
  "5": {
    "add": [
      "Sí, este es tu celular.",
      "Sí, ese es tu celular.",
      "Sí, es tu teléfono celular.",
      "Sí, es tu teléfono móvil.",
      "Sí, es tu móvil.",
      "Sí, es tu teléfono."
    ],
    "remove": []
  },
  "6": {
    "add": [
      "Sí, estos son tus teléfonos.",
      "Sí, esos son tus teléfonos."
    ],
    "remove": []
  },
  "7": {
    "add": [
      "No, este es su número.",
      "No, ese es su número.",
      "No, su número de teléfono."
    ],
    "remove": []
  },
  "8": {
    "add": [
      "No, estos son sus documentos.",
      "No, esos son sus documentos."
    ],
    "remove": []
  },
  "9": {
    "add": [
      "Sí, este es nuestro correo electrónico.",
      "Sí, ese es nuestro correo electrónico.",
      "Sí, es nuestro correo.",
      "Es nuestro correo.",
      "Sí, nuestro correo.",
      "Nuestro correo."
    ],
    "remove": []
  },
  "10": {
    "add": [
      "Sí, esta es nuestra dirección.",
      "Sí, esa es nuestra dirección."
    ],
    "remove": []
  },
  "11": {
    "add": [
      "No, estos son nuestros pasaportes.",
      "No, esos son nuestros pasaportes."
    ],
    "remove": []
  },
  "12": {
    "add": [
      "Sí, estas son nuestras direcciones.",
      "Sí, esas son nuestras direcciones."
    ],
    "remove": []
  },
  "13": {
    "add": [
      "No, este es su número.",
      "No, ese es su número."
    ],
    "remove": []
  },
  "14": {
    "add": [
      "No, estos son sus documentos.",
      "No, esos son sus documentos."
    ],
    "remove": []
  }
};
  for (const [index,variant] of Object.entries(variants)) {
    const task=lesson.tasks[Number(index)];
    task.accepted=[...(task.accepted||[]).filter(value=>!variant.remove.includes(value)),...variant.add];
  }
}

// Audited indicative forms and explicit theory contexts (v134).
window.RIO_LESSONS[9].verbForms = [
  ["ser","быть, являться",["soy","sos","es","somos","son"]]
];
window.RIO_LESSONS[9].verbFormContexts = [
  ["Анкета","mi número es uno, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve.",["es"]],
  ["Анкета","mi correo es nico, punto, paz, arroba, gmail, punto, com.",["es"]],
  ["Примеры","¿es tu pasaporte? — no, es mi dni.",["es"]],
  ["Примеры","su correo electrónico es lola.paz@gmail.com.",["es"]],
  ["Примеры","¿son tus documentos? — no, son sus documentos.",["son"]]
];
