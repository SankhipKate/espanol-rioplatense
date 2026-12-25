/* Только содержание урока 2; общий каркас находится в app.js. */
window.RIO_LESSONS = window.RIO_LESSONS || {};
const alphabet02 = [
  ['a','a'],['b','be larga','be, be grande, be alta'],['c','ce'],['d','de'],['e','e'],['f','efe'],['g','ge'],
  ['h','hache'],['i','i','i latina'],['j','jota'],['k','ka'],['l','ele'],['m','eme'],
  ['n','ene'],['ñ','eñe'],['o','o'],['p','pe'],['q','cu'],['r','erre','ere'],
  ['s','ese'],['t','te'],['u','u'],['v','ve corta','uve, ve, ve chica, ve chiquita, ve pequeña, ve baja'],['w','doble ve','uve doble, ve doble, doble uve, doble u'],
  ['x','equis'],['y','i griega','ye'],['z','zeta']
];
const say02 = text => '<button class="es" lang="es-AR">'+text+'</button>';
const letter02 = (letter, spoken) => '<button class="es" lang="es-AR" data-say="'+spoken+'">'+letter+'</button>';
const names02 = (primary, variants) => [primary, ...(variants?variants.split(', '):[])].map(say02).join(' · ');
const rows02 = (heads, rows, style) => '<table class="sound-table '+style+'"><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const reading02 = rows02(['Буква или сочетание','Как звучит','Пример'], [
  ['a · e · i · o · u','Гласные произносятся отчётливо, особенно безударная <span class="latin-letter">o</span>',say02('comida')+' · '+say02('tomate')],
  ['b · v','Произносятся одинаково: один звук между <span class="ru-sound">б</span> и <span class="ru-sound">в</span>',say02('buen')+' · '+say02('Vega')],
  ['c + a/o/u','<span class="ru-sound">к</span>',say02('casa')],
  ['c + e/i','<span class="ru-sound">с</span>',say02('Cecilia')],
  ['ch','<span class="ru-sound">ч</span>',say02('escuchar')],
  ['g + a/o/u','<span class="ru-sound">г</span>',say02('gato')],
  ['g + e/i','<span class="ru-sound">х</span>',say02('gente')],
  ['gu + a/o/u','<span class="ru-sound">гу</span>; <span class="latin-letter">u</span> читается',say02('guapo')],
  ['gu + e/i','<span class="ru-sound">г</span>; <span class="latin-letter">u</span> не читается',say02('Guillermo')],
  ['gü + e/i','<span class="ru-sound">гу</span>; <span class="latin-letter">ü</span> читается',say02('pingüino')],
  ['h','Не читается',say02('hola')],
  ['j','<span class="ru-sound">х</span>',say02('José')],
  ['ll','<span class="ru-sound">ш</span> или <span class="ru-sound">ж</span>',say02('calle')],
  ['ñ','<span class="ru-sound">нь</span>',say02('Peña')],
  ['qu + e/i','<span class="ru-sound">к</span>; <span class="latin-letter">u</span> не читается',say02('Quique')],
  ['r · rr','Между гласными <span class="latin-letter">r</span> короткая; в начале слова <span class="latin-letter">r</span> и сочетание <span class="latin-letter">rr</span> — раскатистые',say02('pero')+' · '+say02('Rosario')+' · '+say02('perro')],
  ['x между гласными, перед согласной или в конце слова','Обычно <span class="ru-sound">кс</span>',say02('examen')+' · '+say02('excusa')+' · '+say02('relax')],
  ['x в начале слова','Обычно <span class="ru-sound">с</span>',say02('xilófono')],
  ['x в некоторых именах и названиях','<span class="ru-sound">х</span>',say02('Ximena')+' · '+say02('México')],
  ['y + гласная','<span class="ru-sound">ш</span> или <span class="ru-sound">ж</span>',say02('yo')],
  ['y отдельно / в конце','<span class="ru-sound">и</span> / <span class="ru-sound">й</span>',say02('Lola y Leo')+' · '+say02('hoy')],
  ['z','<span class="ru-sound">с</span>',say02('zapato')]
].map(([letters,sound,example])=>[letters.replace(/[a-züñ]+/gi,letter=>'<span class="latin-letter">'+letter+'</span>'),sound,example]),'a1-02-reading');
const stress02 = rows02(['Окончание или знак','Куда падает ударение','Примеры'], [
  ['Гласная, n, s','На предпоследний слог',say02('Lola')+' · '+say02('Carmen')],
  ['Другая согласная','На последний слог',say02('papel')],
  ['Знак ударения á, é, í, ó, ú — tilde','На гласную со знаком',say02('José')+' · '+say02('María')]
],'a1-02-stress');
const keyboard02 = `<table class="reference-table a1-02-keyboard"><thead><tr><th>Символы</th><th>Mac (ABC)</th><th>Windows (US International)</th></tr></thead><tbody>
<tr><td>á, é, í, ó, ú</td><td>Option + E, затем гласная</td><td><kbd>'</kbd>, затем гласная</td></tr>
<tr><td>ñ</td><td>Option + N, затем N</td><td><kbd>~</kbd>, затем N</td></tr>
<tr><td>ü</td><td>Option + U, затем U</td><td><kbd>"</kbd>, затем U</td></tr>
<tr><td>¿</td><td>Option + Shift + /</td><td>Правый Alt + /</td></tr>
<tr><td>¡</td><td>Option + 1</td><td>Правый Alt + 1</td></tr>
</tbody></table><p><strong>Windows:</strong> раскладку US International можно добавить в настройках языка и клавиатуры.</p><p><strong>Телефон и планшет:</strong> нажми и удерживай нужную букву, затем выбери символ с ударением. Для ¿ и ¡ удерживай ? и ! на клавиатуре знаков препинания.</p><p class="usage-note"><a href="https://support.apple.com/en-is/guide/mac-help/mh27474/mac" target="_blank" rel="noopener">Apple</a> · <a href="https://learn.microsoft.com/en-us/globalization/keyboards/kbdusx" target="_blank" rel="noopener">Microsoft</a> · <a href="https://support.google.com/gboard/answer/2842292" target="_blank" rel="noopener">Android</a></p>`;
const vocab02 = [
  ['буква','letra'],['имя','nombre'],['как пишется?','¿Cómo se escribe?'],
  ['писать','escribir'],['пишется…','Se escribe…'],['слово','palabra'],['слушать','escuchar'],
  ['фамилия','apellido'],['читать','leer'],['знак ударения','tilde']
];
window.RIO_LESSONS[2] = {
  title:'Алфавит и произношение',subtitle:'Имя по буквам',
  tabs:['Урок','Практика','Анекдот'],
  pcicUrl:'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/04_ortografia_inventario_a1-a2.htm#11',
  pcicLabel:'Алфавит и написание букв — Plan Curricular del Instituto Cervantes, A1',
  objective:'Узнать названия букв, попросить собеседника произнести имя по буквам и назвать по буквам своё имя или фамилию.',
  estimatedDuration: "25–35 минут",
  dialogueTitle:'Записываем имя',
  dialogue:[
    ['Лола','Buen día. Me llamo Lola.','Доброе утро. Меня зовут Лола.'],
    ['Лео','¿Cómo se escribe Lola?','Как пишется Лола?'],
    ['Лола','Ele, o, ele, a.','Эле, о, эле, а.'],
    ['Лео','¿Y tu apellido?','А твоя фамилия?'],
    ['Лола','Peña. Pe, e, eñe, a.','Пенья. Пе, э, эн\'е, а.']
  ],
  sections:[
    {title:'Буквы и названия',html:'<p>В испанском алфавите 27 букв. Нажми на букву или её название, чтобы услышать название.</p><table class="reference-table alphabet-table"><tr><th>Буква</th><th>Название</th></tr>'+alphabet02.map(([letter,name,variants])=>'<tr><td>'+letter02(letter,name)+'</td><td>'+names02(name,variants)+'</td></tr>').join('')+'</table>'},
    {title:'Правила чтения',html:reading02},
    {title:'Ударение',html:stress02},
    {title:'Как вводить испанские символы',html:keyboard02}
  ],
  history:{sections:{
    0:{'ñ':'<p>Волнистая черта над буквой <b lang="es-AR">ñ</b> называется '+say02('tilde')+' или '+say02('virgulilla')+'. Можно уточнить: <i lang="es-AR">tilde de la ñ</i>.</p><p><a href="https://www.fundeu.es/consulta/ene-1245/" target="_blank" rel="noopener">FundéuRAE</a></p>'}
  }},
  examples:[
    ['¿Cómo se escribe Hugo?','Как пишется Хуго?'],
    ['Se escribe con hache.','Пишется с буквой эйч.'],
    ['Mi apellido es Sol.','Моя фамилия — Соль.'],
    ['María tiene tilde en la i.','В имени Мария знак ударения над i.']
  ],
  dictionaryClass:'a1-02-dictionary',
  vocabulary:vocab02.map(([ru,sp])=>sp==='tilde'?[ru,sp,'обычно ж. р.']:[ru,sp]),
  tasks:[
    {title:'Знакомство',context:'Ты подходишь к девушке.',dialogue:[],instruction:'Спроси, как её зовут.',answer:'¿Cómo te llamás?'},
    {context:'Она отвечает: «Меня зовут Лола».',dialogue:[],instruction:'Напиши её ответ по-испански.',answer:'Me llamo Lola.'},
    {dialogue:[['Лола','Me llamo Lola.','Меня зовут Лола.']],instruction:'Спроси, как пишется её имя.',answer:'¿Cómo se escribe Lola?'},
    {context:'Лола отвечает: «Пишется эле, о, эле, а».',dialogue:[],instruction:'Напиши её ответ по-испански.',answer:'Se escribe ele o ele a.',accepted:['Lola se escribe ele o ele a.']},
    {context:'Лола сказала, как пишется её имя.',dialogue:[],instruction:'Спроси: «А твоя фамилия?»',answer:'¿Y tu apellido?'},
    {context:'Лола отвечает: «Моя фамилия — Пенья».',dialogue:[],instruction:'Напиши её ответ по-испански.',answer:'Mi apellido es Peña.'},
    {dialogue:[['Лола','Mi apellido es Peña.','Моя фамилия — Пенья.']],instruction:'Спроси: «Как пишется твоя фамилия?»',answer:'¿Cómo se escribe tu apellido?'},
    {context:'Лола отвечает: «Пишется пе, э, эн\'е, а».',dialogue:[],instruction:'Напиши её ответ по-испански.',answer:'Se escribe pe e eñe a.',accepted:['Peña se escribe pe e eñe a.']},
    {title:'Теперь она спрашивает тебя',dialogue:[['Лола','¿Cómo te llamás?','Как тебя зовут?']],instruction:'Ответь: «Меня зовут Хуго».',answer:'Me llamo Hugo.'},
    {dialogue:[['Лола','¿Hugo es nombre o apellido?','Хуго — имя или фамилия?']],instruction:'Ответь: «Хуго — имя».',answer:'Hugo es un nombre.'},
    {dialogue:[['Лола','¿Cómo se escribe Hugo?','Как пишется Хуго?']],instruction:'Ответь: «Хуго пишется эйч, у, хе, о».',answer:'Hugo se escribe hache u ge o.',accepted:['Se escribe hache u ge o.']},
    {title:'Пишем слово',dialogue:[['Лола','¿Cómo se escribe jugo?','Как пишется слово «сок»?']],instruction:'Напиши по-испански полное предложение: «Слово „сок“ пишется…» Дальше назови все буквы по порядку.',answer:'La palabra jugo se escribe jota u ge o.'},
    {title:'Первые буквы',context:'Как называется первая буква в фамилии Vega?',dialogue:[],instruction:'Напиши её название по-испански.',answer:'Ve corta.',accepted:['Uve.','Ve baja.']},
    {context:'Как называется первая буква в имени Wanda?',dialogue:[],instruction:'Напиши её название по-испански.',answer:'Doble ve.',accepted:['Uve doble.','Ve doble.','Doble uve.']},
    {context:'Как называется первая буква в имени Ximena?',dialogue:[],instruction:'Напиши её название по-испански.',answer:'Equis.'},
    {context:'Как называется первая буква в имени Yolanda?',dialogue:[],instruction:'Напиши её название по-испански.',answer:'I griega.',accepted:['Ye.']},
    {context:'Как называется первая буква в имени Zoe?',dialogue:[],instruction:'Напиши её название по-испански.',answer:'Zeta.'},
    {title:'Что дальше',dialogue:[['Лола','¿Leer o escuchar?','Читать или слушать?']],instruction:'Ответь: «Слушать».',answer:'Escuchar.'},
    {dialogue:[['Лола','¿Y ahora?','А теперь?']],instruction:'Ответь: «Читать».',answer:'Leer.'},
    {dialogue:[['Лола','¿Y después?','А потом?']],instruction:'Ответь: «Писать».',answer:'Escribir.'},
    {title:'Уточни знак',prompt:'Лео смотрит на имя Lucía и спрашивает: «¿Tilde?»',instruction:'Ответь: «Да, знак ударения».',answer:'Sí, tilde.'}
  ],
  practiceVocabulary:vocab02,
  practiceHints:[['сок','jugo'],['а теперь?','¿Y ahora?'],['а потом?','¿Y después?']],
  reference:{title:'Алфавит: названия букв',html:'<table class="reference-table alphabet-table"><tr><th>Буква</th><th>Название</th></tr>'+alphabet02.map(([letter,name,variants])=>'<tr><td>'+letter02(letter,name)+'</td><td>'+names02(name,variants)+'</td></tr>').join('')+'</table>'},
  joke:{
    "image": "assets/jokes/a1-02.svg",lines:[
    ['Пепе, как пишется «бала» (пуля)?','Pepe, ¿cómo se escribe bala?'],
    ['Так, как звучит, Маноло.','Pues como suena, Manolo.'],
    ['И Маноло пишет: «БУМ!»','Y Manolo escribe: ¡PUM!']
  ],source:'https://www.asale.org/sites/default/files/Glosas_Volumen_7_N10_-_Septiembre_2012.pdf#page=7'},
  jokeDictionary:[['как пишется','cómo se escribe'],['пуля','bala'],['ну, так','pues'],['как звучит','como suena'],['и','y'],['пишет','escribe'],['бум!','¡PUM!']]
};

window.RIO_LESSONS[2].etymology = {
  "letra": "littera — буква; литература.",
  "nombre": "nomen — имя, название; номинация.",
  "escribir": "scribere — писать; subscribe — подпишись; скрипт — запись.",
  "apellido": "appeal — обращаться с просьбой; апелляция.",
  "leer": "legere — собирать, выбирать, читать; лектор — тот, кто читает лекцию."
};

// Cross-references and additional valid answers.
{ const l=window.RIO_LESSONS[2];
l.tasks[0].accepted=[...new Set([...(l.tasks[0].accepted||[]),...["Cómo te llamás vos", "Cómo vos te llamás"]])];
l.tasks[1].accepted=[...new Set([...(l.tasks[1].accepted||[]),...["Yo me llamo Lola"]])];
l.tasks[5].accepted=[...new Set([...(l.tasks[5].accepted||[]),...["Peña", "Es Peña"]])];
l.tasks[8].accepted=[...new Set([...(l.tasks[8].accepted||[]),...["Yo me llamo Hugo"]])];
l.tasks[12].accepted=[...new Set([...(l.tasks[12].accepted||[]),...["Ve"]])];
l.tasks[20].accepted=[...new Set([...(l.tasks[20].accepted||[]),...["Sí, es una tilde", "Sí, es tilde"]])];
}

window.RIO_LESSONS[2].footnotes={"dialogue":[[17,"Возвратные глаголы",["Me llamo"]],[9,"Притяжательные слова",["tu"]]],"examples":[[9,"Притяжательные слова",["Mi"]],[10,"Спряжение tener",["tiene"]],[7,"Артикли",["la"]]]};


window.RIO_LESSONS[2].tasks[9].accepted = [...(window.RIO_LESSONS[2].tasks[9].accepted || []), "Es un nombre."];

// Unified per-task hints: original theory, task prompts and answer keys preserved.
{
  const lessonNo=2,l=window.RIO_LESSONS[lessonNo];

  const es=text=>'<button class="es" lang="es-AR">'+text+'</button>';
  const id=n=>'A1-'+String(lessonNo).padStart(2,'0')+'-'+String(n).padStart(2,'0');
  const hints={};
  const fromVocab=(...keys)=>keys.map(key=>{
    const row=available.find(w=>w[1]===key);
    if(!row)throw Error('Unknown hint word: '+key);
    return row.slice(0,2);
  });
  const add=(n,ruleHtml,words=[])=>{
    const code=id(n);l.tasks[n-1].rule=code;hints[code]={...(ruleHtml?{ruleHtml}:{}),words};
  };
  const ex=([sp,ru])=>'<p class="study-example">'+es(sp)+'<br><span class="ru">'+ru+'</span></p>';
  const dialog=n=>ex(l.dialogue[n].slice(1));
  const example=n=>ex(l.examples[n]);
  const ids=(...ns)=>ns.map(id);
  const mark=(...ns)=>'<small class="conjugation-mark" aria-label="'+ids(...ns).join(', ')+'">'+ns.map(n=>String(n).padStart(2,'0')).join(' · ')+'</small>';
  l.taskHelp=hints;

  const available=[...l.practiceVocabulary,...l.practiceHints,['как тебя зовут?','¿Cómo te llamás?'],['меня зовут…','Me llamo…']];
  const alphabet=(...letters)=>'<table class="reference-table alphabet-table"><tr><th>Буква</th><th>Название</th></tr>'+alphabet02.filter(([letter])=>letters.includes(letter)).map(([letter,name,variants])=>'<tr><td>'+letter02(letter,name)+'</td><td>'+names02(name,variants)+'</td></tr>').join('')+'</table>';
  add(1,'',fromVocab('¿Cómo te llamás?','Me llamo…'));
  add(2,dialog(0),fromVocab('Me llamo…'));
  add(3,example(0),fromVocab('¿Cómo se escribe?','nombre'));
  add(4,example(1)+alphabet('l','o','a'),fromVocab('Se escribe…'));
  add(5,dialog(3),fromVocab('apellido'));
  add(6,example(2),fromVocab('apellido'));
  add(7,example(0),fromVocab('¿Cómo se escribe?','apellido'));
  add(8,example(1)+alphabet('p','e','ñ','a'),fromVocab('Se escribe…'));
  add(9,dialog(0),fromVocab('Me llamo…'));
  add(10,'',fromVocab('nombre','apellido'));
  add(11,example(1)+alphabet('h','u','g','o'),fromVocab('Se escribe…'));
  add(12,example(1)+alphabet('j','u','g','o'),fromVocab('palabra','Se escribe…'));
  add(13,alphabet('u','v','w'));
  add(14,alphabet('v','w','x'));
  add(15,alphabet('x','y','z'));
  add(16,alphabet('x','y','z'));
  add(17,alphabet('x','y','z'));
  add(18,'',fromVocab('escuchar','leer'));
  add(19,'',fromVocab('leer','escuchar'));
  add(20,'',fromVocab('escribir','leer'));
  add(21,example(3),fromVocab('tilde'));
  l.hintStudyMarks={
    dialogueRows:{0:ids(1,2,9),1:ids(3),2:ids(4),3:ids(5),4:ids(8)},
    exampleRows:{0:ids(7),1:ids(11,12),2:ids(6),3:ids(21)},
    vocabularyRows:{'nombre':ids(10),'escuchar':ids(18),'leer':ids(19),'escribir':ids(20)}
  };
  const lettersMarked={v:13,w:14,x:15,y:16,z:17};
  // Preserve table, names, variants and pronunciation buttons; mark only the letters whose names are trained.
  l.sections[0].html=l.sections[0].html.replace(/<tr><td><button class="es" lang="es-AR" data-say="[^"]+">([a-zñ])<\/button><\/td><td>[\s\S]*?<\/td><\/tr>/g,(row,letter)=>{
    const n=lettersMarked[letter];return n?row.replace('</td></tr>',mark(n)+'</td></tr>'):row;
  });

}

// v134: audited accepted answers. Each alternative preserves this task's grammar and meaning.
{ const lesson=window.RIO_COURSES.A1.lessons[2];
  const variants={
  "2": {
    "add": [
      "¿Cómo se escribe tu nombre?"
    ],
    "remove": []
  },
  "9": {
    "add": [
      "Hugo es nombre.",
      "Es nombre."
    ],
    "remove": []
  },
  "20": {
    "add": [
      "Sí, tiene tilde."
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
window.RIO_LESSONS[2].verbForms = [
  ["llamarse","зваться",["me llamo","te llamás","se llama","nos llamamos","se llaman"]],
  ["escribir","писать",["escribo","escribís","escribe","escribimos","escriben"]],
  ["ser","быть, являться",["soy","sos","es","somos","son"]],
  ["tener","иметь",["tengo","tenés","tiene","tenemos","tienen"]]
];
window.RIO_LESSONS[2].verbFormContexts = [
  ["Записываем имя","buen día. me llamo lola.",["llamo"]],
  ["Записываем имя","¿cómo se escribe lola?",["escribe"]],
  ["Примеры","¿cómo se escribe hugo?",["escribe"]],
  ["Примеры","se escribe con hache.",["escribe"]],
  ["Примеры","mi apellido es sol.",["es"]],
  ["Примеры","maría tiene tilde en la i.",["tiene"]],
  ["Словарь","¿cómo se escribe?",["escribe"]],
  ["Словарь","se escribe…",["escribe"]]
];
