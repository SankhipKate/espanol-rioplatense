/* Содержание урока 3. Общий каркас находится в app.js. */
window.RIO_LESSONS = window.RIO_LESSONS || {};
const es03 = text => '<button class="es" lang="es-AR">'+text+'</button>';
const vocabulary03 = [
  ['Аргентина','Argentina'],
  ['аргентинец / аргентинка','argentino / argentina'],
  ['испанский (язык)','español'],
  ['национальность','nacionalidad'],
  ['откуда ты?','¿De dónde sos?'],
  ['страна','país'],
  ['Россия','Rusia'],
  ['русский / русская','ruso / rusa'],
  ['язык','idioma']
];
const distinction03 = '<table class="reference-table"><tr><th>Что называем</th><th>Примеры</th></tr>'+
  '<tr><td>страна</td><td>'+es03('Argentina')+' · '+es03('Rusia')+'</td></tr>'+
  '<tr><td>национальность</td><td>'+es03('argentino / argentina')+' · '+es03('ruso / rusa')+'</td></tr>'+
  '<tr><td>язык</td><td>'+es03('español')+' · '+es03('ruso')+'</td></tr></table>'+
  '<p>Название страны пишется с заглавной буквы: '+es03('Argentina')+', '+es03('Rusia')+'. Названия национальности и языка — со строчной: '+es03('argentina')+', '+es03('ruso')+', '+es03('español')+'. Форма национальности меняется по роду человека: '+es03('argentino / argentina')+', '+es03('ruso / rusa')+'.</p>';
window.RIO_LESSONS[3] = {
  title:'Ser de', subtitle:'Страны и национальности',
  tabs:['Урок','Практика','Анекдот'],
  pcicUrl:'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/09_nociones_especificas_inventario_a1-a2.htm#3.1.5',
  pcicLabel:'Национальность и место происхождения — Plan Curricular del Instituto Cervantes, A1',
  objective:'Спросить, откуда человек, назвать страну и свою национальность, а также различить название страны, национальности и языка.',
  estimatedDuration: "20–25 минут",
  dialogueTitle:'Откуда ты?',
  dialogue:[
    ['Лола','Buen día. ¿De dónde sos?','Доброе утро. Ты откуда?'],
    ['Нико','Soy de Rusia. ¿Y vos?','Я из России. А ты?'],
    ['Лола','Soy de Argentina.','Я из Аргентины.'],
    ['Нико','¿Sos argentina?','Ты аргентинка?'],
    ['Лола','Sí, soy argentina.','Да, я аргентинка.'],
    ['Лола','¿Y Tomás?','А Томас?'],
    ['Нико','Es ruso.','Он русский.']
  ],
  sections:[
    {title:'Страна, национальность и язык',html:distinction03},
    {title:'Как сказать, откуда ты',html:'<p>Названия большинства стран в этой модели употребляются без артикля: '+es03('de Rusia')+', '+es03('de Argentina')+'.</p><!-- country-examples --><p>Чтобы спросить о происхождении, скажи:</p><p class="study-example">'+es03('¿De dónde sos?')+'<br><span class="ru">«Ты откуда?»</span></p><p>Название страны ставится после '+es03('soy de')+':</p><p class="study-example">'+es03('Soy de Rusia.')+'<br><span class="ru">«Я из России».</span></p><!-- nationality-examples --><p>Чтобы назвать национальность, используй знакомый глагол '+es03('ser')+' и прилагательное:</p><p class="study-example">'+es03('Soy rusa.')+'<br><span class="ru">«Я русская»</span></p><p class="study-example">'+es03('Soy argentino.')+'<br><span class="ru">«Я аргентинец».</span></p><p>В вопросе о другом человеке и в ответе о нём используй уже знакомую форму '+es03('es')+':</p><p class="study-example">'+es03('¿De dónde es Micaela?')+'<br><span class="ru">«Откуда Микаэла?»</span></p><p class="study-example">'+es03('Es de Argentina.')+'<br><span class="ru">«Она из Аргентины».</span></p>'}
  ],
  examples:[
    ['¿De dónde es Paula?','Откуда Паула?'],
    ['Es de Rusia.','Она из России.'],
    ['Paula es rusa.','Паула русская.'],
    ['Tomás es argentino.','Томас аргентинец.'],
    ['¿De dónde son?','Вы откуда? (несколько человек)'],
    ['Somos de Argentina.','Мы из Аргентины.']
  ],
  vocabulary:vocabulary03.map(([ru,sp])=>sp==='idioma'?[ru,sp,'м. р.']:[ru,sp]),
  tasks:[
    {title:'Спроси о происхождении',prompt:'Ты знакомишься с Лусией и хочешь узнать, откуда она.',instruction:'Спроси её: «Ты откуда?»',answer:'¿De dónde sos?'},
    {title:'Ответь о стране',prompt:'¿De dónde sos?','promptLang':'es',instruction:'Представь, что ты из России. Ответь полной фразой.',answer:'Soy de Rusia.'},
    {prompt:'Нико спрашивает: «¿De dónde sos?»',instruction:'Скажи, что ты из Аргентины.',answer:'Soy de Argentina.'},
    {prompt:'Ты обращаешься прямо к Пауле и спрашиваешь, откуда она.',instruction:'Спроси Паулу: «Ты откуда?»',answer:'¿De dónde sos, Paula?',accepted:['¿De dónde sos?']},
    {prompt:'¿De dónde es Paula?','promptLang':'es',instruction:'Ответь: «Она из России».',answer:'Es de Rusia.',accepted:['Ella es de Rusia.','Paula es de Rusia.']},
    {title:'Назови национальность',prompt:'Лусия из Аргентины. Ты хочешь уточнить, аргентинка ли она.',instruction:'Спроси: «Ты аргентинка?»',answer:'¿Sos argentina?'},
    {prompt:'¿Sos argentina?','promptLang':'es',instruction:'Ответь от лица Лусии: «Да, я аргентинка».',answer:'Sí, soy argentina.'},
    {prompt:'Паула из России. Представь её новому знакомому.',instruction:'Скажи: «Паула русская».',answer:'Paula es rusa.'},
    {prompt:'Томас из Аргентины. Представь его новому знакомому.',instruction:'Скажи: «Томас аргентинец».',answer:'Tomás es argentino.'},
    {title:'Обратись к группе',prompt:'Ты знакомишься сразу с несколькими людьми и спрашиваешь об их происхождении.',instruction:'Спроси: «Вы откуда?»',answer:'¿De dónde son?',accepted:['¿De dónde son ustedes?']},
    {prompt:'¿De dónde son?','promptLang':'es',instruction:'Ответьте от лица всей группы: «Мы из Аргентины».',answer:'Somos de Argentina.'},
    {title:'Различи данные',prompt:'Нико заполняет анкету и спрашивает, что написать в графе «язык».',instruction:'Подскажи ему: «Испанский». Только название языка.',answer:'español'},
    {prompt:'Ты видишь на карте незнакомую страну.',instruction:'Спроси: «Какая это страна?»',answer:'¿Qué país es?',accepted:['¿Qué país es este?','¿Qué país es ese?']},
    {prompt:'',instruction:'Спроси: «Какая твоя национальность?»',answer:'¿Cuál es tu nacionalidad?'},
    {prompt:'Ты на встрече языкового обмена.',instruction:'Спроси собеседника: «На каком языке ты говоришь?»',answer:'¿Qué idioma hablás?',accepted:['¿Qué idioma hablás vos?','¿Vos qué idioma hablás?','¿En qué idioma hablás?','¿En qué idioma hablás vos?']}
  ],
  practiceVocabulary:vocabulary03,
  practiceHints:[['говоришь','hablás']],
  reference:{title:'Страна, национальность и язык',html:distinction03},
  joke:{
    "image": "assets/jokes/a1-03.svg",lines:[
    ['Привет, как тебя зовут?','Hola, ¿cómo te llamás?'],
    ['Мария де Лос-Анхелес. А тебя?','María de Los Ángeles. ¿Y vos?'],
    ['Педро. Из Нью-Йорка.','Pedro, de Nueva York.']
  ],source:'https://www.guiainfantil.com/ocio/chistes/13-chistes-con-nombres-de-ciudades-y-paises-para-ninos-que-os-haran-reir/'},
  jokeDictionary:[['Нью-Йорк','Nueva York']]
};

window.RIO_LESSONS[3].etymology = {
  "Argentina": "Лат. argentum — серебро. Химический символ серебра — <b>Ag</b>.",
  "nacionalidad": "рус. <b>нация, национальность</b>; англ. <b>nationality</b> — национальность.",
  "idioma": "рус. <b>идиома</b> — устойчивое выражение, характерное для языка."
};

// Cross-references and additional valid answers.
{ const l=window.RIO_LESSONS[3];
l.tasks[0].accepted=[...new Set([...(l.tasks[0].accepted||[]),...["De dónde sos vos", "De dónde vos sos"]])];
l.tasks[1].accepted=[...new Set([...(l.tasks[1].accepted||[]),...["Yo soy de Rusia"]])];
l.tasks[2].accepted=[...new Set([...(l.tasks[2].accepted||[]),...["Yo soy de Argentina"]])];
l.tasks[3].accepted=[...new Set([...(l.tasks[3].accepted||[]),...["Paula, de dónde sos", "De dónde sos vos, Paula"]])];
l.tasks[5].accepted=[...new Set([...(l.tasks[5].accepted||[]),...["Vos sos argentina", "Sos argentina vos"]])];
l.tasks[6].accepted=[...new Set([...(l.tasks[6].accepted||[]),...["Sí, yo soy argentina"]])];
l.tasks[9].accepted=[...new Set([...(l.tasks[9].accepted||[]),...["De dónde ustedes son"]])];
l.tasks[10].accepted=[...new Set([...(l.tasks[10].accepted||[]),...["Nosotros somos de Argentina", "Nosotras somos de Argentina"]])];
}

window.RIO_LESSONS[3].footnotes={"sections":{"0":[[21,"Согласование прилагательных",["argentino / argentina","ruso / rusa","argentino","argentina","ruso","rusa"]]],"1":[[7,"Артикли",["de Rusia","de Argentina"]],[21,"Согласование прилагательных",["rusa","argentino"]]]}};


window.RIO_LESSONS[3].tasks[3].accepted = [...(window.RIO_LESSONS[3].tasks[3].accepted || []), "Paula, ¿de dónde sos vos?"];

// Unified per-task hints: original theory, task prompts and answer keys preserved.
{
  const lessonNo=3,l=window.RIO_LESSONS[lessonNo];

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

  const available=[...l.practiceVocabulary,...l.practiceHints];
  const paras=l.sections[1].html.split(/<!-- (?:country|nationality)-examples -->/);
  const ruleCountry=paras[0]+paras[1],ruleNationality=paras[2];
  const distinction=l.sections[0].html;
  add(1,paras[1]);
  add(2,ruleCountry,fromVocab('Rusia'));
  add(3,ruleCountry,fromVocab('Argentina'));
  add(4,paras[1]);
  add(5,ruleNationality,fromVocab('Rusia'));
  add(6,ruleNationality,fromVocab('argentino / argentina'));
  add(7,ruleNationality,fromVocab('argentino / argentina'));
  add(8,ruleNationality,fromVocab('ruso / rusa'));
  add(9,ruleNationality,fromVocab('argentino / argentina'));
  add(10,example(4));
  add(11,example(5),fromVocab('Argentina'));
  add(12,distinction,fromVocab('español'));
  add(13,distinction,fromVocab('país'));
  add(14,distinction,fromVocab('nacionalidad'));
  add(15,distinction,fromVocab('idioma','hablás'));
  l.hintStudyMarks={
    dialogueRows:{0:ids(1),1:ids(2),2:ids(3),3:ids(6),4:ids(7)},
    exampleRows:{1:ids(5),2:ids(8),3:ids(9),4:ids(10),5:ids(11)},
    vocabularyRows:{'español':ids(12),'país':ids(13),'nacionalidad':ids(14),'idioma':ids(15)}
  };
  l.sections[1].html=l.sections[1].html.replace(paras[1],paras[1].replace(/<\/p>$/,mark(4)+'</p>'));

}

// v134: audited accepted answers. Each alternative preserves this task's grammar and meaning.
{ const lesson=window.RIO_COURSES.A1.lessons[3];
  const variants={
  "2": {
    "add": [
      "Soy de la Argentina.",
      "Yo soy de la Argentina."
    ],
    "remove": []
  },
  "10": {
    "add": [
      "Somos de la Argentina.",
      "Nosotros somos de la Argentina.",
      "Nosotras somos de la Argentina."
    ],
    "remove": []
  },
  "14": {
    "add": [
      "¿Vos en qué idioma hablás?"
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
window.RIO_LESSONS[3].verbForms = [
  ["ser","быть, являться",["soy","sos","es","somos","son"]]
];
window.RIO_LESSONS[3].verbFormContexts = [
  ["Откуда ты?","buen día. ¿de dónde sos?",["sos"]],
  ["Откуда ты?","soy de rusia. ¿y vos?",["soy"]],
  ["Откуда ты?","soy de argentina.",["soy"]],
  ["Откуда ты?","¿sos argentina?",["sos"]],
  ["Откуда ты?","sí, soy argentina.",["soy"]],
  ["Откуда ты?","es ruso.",["es"]],
  ["Как сказать, откуда ты","¿de dónde sos?",["sos"]],
  ["Как сказать, откуда ты","soy de",["soy"]],
  ["Как сказать, откуда ты","soy de rusia.",["soy"]],
  ["Как сказать, откуда ты","soy rusa.",["soy"]],
  ["Как сказать, откуда ты","soy argentino.",["soy"]],
  ["Как сказать, откуда ты","es",["es"]],
  ["Как сказать, откуда ты","¿de dónde es micaela?",["es"]],
  ["Как сказать, откуда ты","es de argentina.",["es"]],
  ["Примеры","¿de dónde es paula?",["es"]],
  ["Примеры","es de rusia.",["es"]],
  ["Примеры","paula es rusa.",["es"]],
  ["Примеры","tomás es argentino.",["es"]],
  ["Примеры","¿de dónde son?",["son"]],
  ["Примеры","somos de argentina.",["somos"]],
  ["Словарь","¿de dónde sos?",["sos"]]
];
