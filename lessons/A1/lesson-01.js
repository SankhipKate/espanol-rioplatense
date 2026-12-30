window.RIO_LESSONS = window.RIO_LESSONS || {};
window.RIO_LESSONS[1] = {
  title: 'Глагол Ser',
  subtitle: 'Первое знакомство',
  tabs: ['Урок', 'Практика', 'Анекдот'],
  pcicUrl: 'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/02_gramatica_inventario_a1-a2.htm#911',
  pcicLabel: 'Настоящее время глагола ser — Plan Curricular del Instituto Cervantes, A1',
  pcic: true,
  objective: 'Поздороваться, назвать себя и другого человека, спросить имя, попрощаться и выбрать обращение к одному человеку или группе.',
  estimatedDuration: "20–30 минут",
  dialogueTitle: 'Знакомство',
  dialogue: [
    ['Лусия', 'Buen día. ¿Sos Lola?', 'Доброе утро. Ты Лола?'],
    ['Лола', 'Sí, soy Lola. ¿Y vos?', 'Да, я Лола. А ты?'],
    ['Лео', 'Soy Leo. Mucho gusto.', 'Я Лео. Очень приятно.'],
    ['Лола', 'Igualmente.', 'Взаимно.'],
    ['Лео', 'Chau. Hasta mañana.', 'Пока. До завтра.']
  ],
  sections: [
    {title: 'Личные местоимения и формы ser', pronouns: [['yo','я'],['vos','ты'],['él','он'],['ella','она'],['usted','Вы (вежливо, один человек)'],['nosotros','мы (мужчины или смешанная группа)'],['nosotras','мы (только женщины)'],['ellos','они (мужчины или смешанная группа)'],['ellas','они (только женщины)'],['ustedes','вы (несколько человек)']], conjugationTitle: 'Спряжение ser', conjugation: [['yo','soy'],['vos','sos'],['él / ella / usted','es'],['nosotros / nosotras','somos'],['ellos / ellas / ustedes','son']]}
  ],
  examples: [['Yo soy Lola.','Я Лола.'],['Vos sos Leo.','Ты Лео.'],['Ella es Marta.','Она Марта.'],['Nosotros somos Lola y Leo.','Мы Лола и Лео.'],['Ellas son Lola y Marta.','Они — Лола и Марта.']],
  afterExamples: '<p>В примерах местоимения указаны, чтобы было легче сопоставить их с формами глагола. В разговоре их чаще опускают, если из ситуации понятно, о ком речь:</p><p class="study-example"><button class="es" lang="es-AR">Soy Lola</button><br><span class="ru">«Я Лола»</span></p><p class="study-example"><button class="es" lang="es-AR">Es Marta</button><br><span class="ru">«Она Марта»</span></p><p>Когда местоимение необходимо или помогает уточнить смысл, смотри <a href="#a1-04/lesson" onclick="openLessonSection(event,4,&#39;lesson-4-pronouns&#39;)">урок 4 «Место жительства»: «Когда нужны местоимения»</a>.</p>',
  vocabularyOrdered: true,
  vocabulary: [['взаимно','igualmente'],['до завтра','hasta mañana'],['до понедельника','hasta el lunes'],['доброе утро','buen día / buenos días'],['добрый день (после полудня)','buenas tardes'],['добрый вечер / доброй ночи','buenas noches'],['здравствуйте / привет','hola'],['как тебя зовут?','¿Cómo te llamás?'],['меня зовут…','Me llamo…'],['очень приятно / приятно познакомиться','mucho gusto'],['пока','chau','Арг.'],['прощай / до свидания','adiós']],
  tasks: [
    {title:'Вставь форму ser',type:'fill',before:'Yo',after:'Lola.',translation:'Я Лола.',answer:'soy'},
    {type:'fill',before:'Vos',after:'Leo.',translation:'Ты Лео.',answer:'sos'},
    {type:'fill',before:'Ella',after:'Marta.',translation:'Она Марта.',answer:'es'},
    {type:'fill',before:'Nosotros',after:'Lola y Leo.',translation:'Мы Лола и Лео.',answer:'somos'},
    {type:'fill',before:'Ellas',after:'Lola y Marta.',translation:'Они — Лола и Марта.',answer:'son'},
    {prompt:'¿Sos Lola?',instruction:'Ответь утвердительно: «Да, я Лола».',answer:'Sí, soy Lola.',promptLang:'es'},
    {prompt:'Представь Марту собеседнику.',instruction:'Скажи: «Она Марта».',answer:'Ella es Marta.',accepted:['Es Marta.']},
    {prompt:'¿Ustedes son Lola y Leo?',instruction:'Ответь: «Да, мы Лола и Лео».',answer:'Sí, somos Lola y Leo.',promptLang:'es'},
    {prompt:'Утром Лола встречает Лео.',instruction:'Поздоровайся: «Доброе утро».',answer:'Buen día.',accepted:['Buenos días.']},
    {prompt:'Лео впервые знакомится с Лолой.',instruction:'Поздоровайся: «Привет».',answer:'Hola.'},
    {prompt:'Лола впервые назвала своё имя.',instruction:'Ответь: «Очень приятно».',answer:'Mucho gusto.'},
    {prompt:'¿Mucho gusto?',instruction:'Ответь: «Взаимно».',answer:'Igualmente.',promptLang:'es'},
    {prompt:'После обеда Марта встречает Лео.',instruction:'Поздоровайся: «Добрый день».',answer:'Buenas tardes.'},
    {prompt:'Перед сном Марта прощается с Лолой.',instruction:'Пожелай: «Доброй ночи».',answer:'Buenas noches.'},
    {prompt:'Лео уходит после знакомства.',instruction:'Попрощайся: «Пока».',answer:'Chau.'},
    {prompt:'Марта уезжает надолго.',instruction:'Скажи на прощание: «До свидания».',answer:'Adiós.'},
    {prompt:'Лола и Лео встретятся завтра.',instruction:'Попрощайся: «До завтра».',answer:'Hasta mañana.'},
    {prompt:'Коллеги увидятся в понедельник.',instruction:'Попрощайся: «До понедельника».',answer:'Hasta el lunes.'},
    {prompt:'Лола хочет узнать имя нового знакомого.',instruction:'Спроси: «Как тебя зовут?»',answer:'¿Cómo te llamás?'},
    {prompt:'¿Cómo te llamás?',instruction:'Ответь: «Меня зовут Лео».',answer:'Me llamo Leo.',promptLang:'es'}
  ],
  practiceVocabularyTitle: 'Слова урока',
  practiceVocabulary: [['взаимно','igualmente'],['до завтра','hasta mañana'],['до понедельника','hasta el lunes'],['доброе утро','buen día / buenos días'],['добрый день (после полудня)','buenas tardes'],['добрый вечер / доброй ночи','buenas noches'],['здравствуйте / привет','hola'],['как тебя зовут?','¿Cómo te llamás?'],['меня зовут…','Me llamo…'],['очень приятно / приятно познакомиться','mucho gusto'],['пока','chau'],['прощай / до свидания','adiós']],
  conjugationTitle: 'Формы ser',
  joke: {
    "image": "assets/jokes/a1-01.svg",
    lines: [
      ['Как тебя зовут?', '¿Cómo te llamás?'],
      ['Лусиана, но говори «Луси». А тебя?', 'Luciana, pero decí Luci. ¿Y vos?'],
      ['Каталина, но говори «Ката». А её?', 'Catalina, pero decí Cata. ¿Y ella?'],
      ['Каролина, но говори «Каролина», не «Каро».', 'Carolina, pero decí Carolina, no Caro.']
    ],
    source: 'https://www.radiodos.com.ar/97474-el-chiste-de-martin-varios-para-el-finde'
  },
  jokeDictionary: [['как','cómo'],['тебя зовут','te llamás'],['но','pero'],['говори (от глагола decir — говорить)','decí'],['а тебя?','¿y vos?'],['а её?','¿y ella?'],['не','no'],['дорого','caro']]
};

window.RIO_LESSONS[1].etymology = {
  "igualmente": "англ. <b>equal</b> — равный; рус. <b>эквалайзер</b> — устройство для регулирования частот.",
  "hasta el lunes": "Luna — Луна. Lunes — день Луны. англ. <b>Monday</b> тоже буквально означает день Луны: Moon + day.",
  "buen día / buenos días": "Bueno происходит от лат. bonus — хороший. англ. <b>bonus</b> — премия.",
  "buenas tardes": "tardy — опоздавший; tarde — вторая половина дня",
  "hola": "hello, алло",
  "mucho gusto": "gusto — вкус; дегустация",
  "adiós": "Образовано из <b>a + Dios</b> — к Богу. Первоначальный смысл — пожелание Божьего покровительства при прощании."
};

// Cross-references and additional valid answers.
{ const l=window.RIO_LESSONS[1];

l.tasks[5].accepted=[...new Set([...(l.tasks[5].accepted||[]),...["Sí, yo soy Lola"]])];
l.tasks[7].accepted=[...new Set([...(l.tasks[7].accepted||[]),...["Sí, nosotros somos Lola y Leo", "Sí, nosotras somos Lola y Leo"]])];
l.tasks[18].accepted=[...new Set([...(l.tasks[18].accepted||[]),...["Cómo te llamás vos", "Cómo vos te llamás"]])];
l.tasks[19].accepted=[...new Set([...(l.tasks[19].accepted||[]),...["Yo me llamo Leo"]])];
}



window.RIO_LESSONS[1].history = {
  "pronouns": {
    "usted": "<b>Почему usted требует третьего лица?</b><p>Usted произошло от уважительного обращения vuestra merced — «ваша милость». Как в русском «Ваша милость желает…», глагол согласовывался с существительным в третьем лице. Обращение сократилось, а согласование сохранилось. Ustedes происходит от vuestras mercedes и требует третьего лица множественного числа. В Аргентине ustedes обращено к любой группе людей.</p><a href=\"https://dle.rae.es/usted\" target=\"_blank\" rel=\"noopener\">RAE: usted</a>",
    "vos": "<b>Почему vos означает «ты»?</b><p>Латинское vos означало «вы». В средневековом испанском им также уважительно обращались к одному человеку. Позднее в ряде регионов Америки оно стало обычным дружеским обращением.</p><a href=\"https://www.rae.es/dpd/voseo\" target=\"_blank\" rel=\"noopener\">RAE: voseo</a>"
  }
};

window.RIO_LESSONS[1].tasks[14].accepted = [...(window.RIO_LESSONS[1].tasks[14].accepted || []), "Chao."];

// Unified per-task hints: original theory, task prompts and answer keys preserved.
{
  const lessonNo=1,l=window.RIO_LESSONS[lessonNo];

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

  const available=l.practiceVocabulary;
  const conjugation='<table class="reference-table"><tr><th>Местоимение</th><th>Форма</th></tr>'+l.sections[0].conjugation.map(([p,v])=>'<tr><td>'+p+'</td><td>'+es(v)+'</td></tr>').join('')+'</table>';
  for(let n=1;n<=8;n++)add(n,conjugation);
  add(9,'',fromVocab('buen día / buenos días','hola'));
  add(10,'',fromVocab('hola','buen día / buenos días'));
  add(11,'',fromVocab('mucho gusto','igualmente'));
  add(12,'',fromVocab('igualmente','mucho gusto'));
  add(13,'',fromVocab('buenas tardes','buen día / buenos días','buenas noches'));
  add(14,'',fromVocab('buenas noches','buenas tardes'));
  add(15,'',fromVocab('chau','adiós'));
  add(16,'',fromVocab('adiós','chau'));
  add(17,'',fromVocab('hasta mañana','hasta el lunes'));
  add(18,'',fromVocab('hasta el lunes','hasta mañana'));
  add(19,'',fromVocab('¿Cómo te llamás?','Me llamo…'));
  add(20,'',fromVocab('Me llamo…'));
  l.hintStudyMarks={
    conjugationRows:{0:ids(1,6),1:ids(2),2:ids(3,7),3:ids(4,8),4:ids(5)},
    vocabularyRows:{'buen día / buenos días':ids(9),'hola':ids(10),'mucho gusto':ids(11),'igualmente':ids(12),'buenas tardes':ids(13),'buenas noches':ids(14),'chau':ids(15),'adiós':ids(16),'hasta mañana':ids(17),'hasta el lunes':ids(18),'¿Cómo te llamás?':ids(19),'Me llamo…':ids(20)}
  };

}

// Audited indicative forms and explicit theory contexts (v134).
window.RIO_LESSONS[1].verbForms = [
  ["ser","быть, являться",["soy","sos","es","somos","son"]],
  ["llamarse","зваться",["me llamo","te llamás","se llama","nos llamamos","se llaman"]]
];
window.RIO_LESSONS[1].verbFormContexts = [
  ["Знакомство","buen día. ¿sos lola?",["sos"]],
  ["Знакомство","sí, soy lola. ¿y vos?",["soy"]],
  ["Знакомство","soy leo. mucho gusto.",["soy"]],
  ["Примеры","yo soy lola.",["soy"]],
  ["Примеры","vos sos leo.",["sos"]],
  ["Примеры","ella es marta.",["es"]],
  ["Примеры","nosotros somos lola y leo.",["somos"]],
  ["Примеры","ellas son lola y marta.",["son"]],
  ["Примеры","soy lola",["soy"]],
  ["Примеры","es marta",["es"]],
  ["Словарь","¿cómo te llamás?",["llamás"]],
  ["Словарь","me llamo…",["llamo"]]
];

// Optional reference: not part of this lesson's assessed material.
window.RIO_LESSONS[1].afterExamples += "<section class=\"pronoun-reference\" aria-labelledby=\"pronoun-reference-title\"><h3 id=\"pronoun-reference-title\">Какие бывают местоимения</h3><p><strong>Справочная информация.</strong> Это не учебный материал данного урока: запоминать его сейчас не нужно.</p><p>Местоимения помогают говорить о людях, предметах и принадлежности, не повторяя их названия, а также задавать вопросы. В этом уроке мы знакомимся с личными местоимениями, остальные формы будем изучать постепенно.</p><table class=\"reference-table pronoun-overview-table\"><thead><tr><th>Группа</th><th>Примеры</th><th>Где изучаем</th></tr></thead><tbody><tr><td>Личные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">yo, vos, él, ella</button> — я, ты, он, она</td><td><a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a1-01/lesson\" target=\"_blank\" rel=\"noopener\">A1-01</a></td></tr><tr class=\"pronoun-subtype\"><td>Прямого дополнения</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">me, te, lo, la</button> — меня, тебя, его, её, Вас</td><td><a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A1.md#L59\" target=\"_blank\" rel=\"noopener\">A1-30 — в плане</a>, <a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A2.md#L8\" target=\"_blank\" rel=\"noopener\">A2-04 — в плане</a></td></tr><tr class=\"pronoun-subtype\"><td>Косвенного дополнения</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">me, te, le</button> — мне, тебе, ему/ей</td><td><a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a1-18/lesson\" target=\"_blank\" rel=\"noopener\">A1-18</a>, <a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A2.md#L10\" target=\"_blank\" rel=\"noopener\">A2-05 — в плане</a></td></tr><tr class=\"pronoun-subtype\"><td>После предлогов</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">para mí, con vos</button> — для меня, с тобой</td><td><a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a2-03/lesson\" target=\"_blank\" rel=\"noopener\">A2-03</a></td></tr><tr class=\"pronoun-subtype\"><td>Возвратные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">me lavo, se viste</button> — я умываюсь, он/она одевается</td><td><a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a1-17/lesson\" target=\"_blank\" rel=\"noopener\">A1-17</a></td></tr><tr class=\"pronoun-subtype\"><td>Взаимные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">se conocen</button> — они знакомы друг с другом</td><td>B1 (план предстоит составить)</td></tr><tr><td>Притяжательные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">el mío, la tuya</button> — мой, твоя</td><td><a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a1-09/lesson\" target=\"_blank\" rel=\"noopener\">A1-09</a> (притяжательные слова), <a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A2.md#L34\" target=\"_blank\" rel=\"noopener\">A2-19 — в плане</a></td></tr><tr><td>Указательные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">este, esa, aquello</button> — этот, та, то</td><td><a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A1.md#L49\" target=\"_blank\" rel=\"noopener\">A1-25 — в плане</a></td></tr><tr><td>Вопросительные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">qué, quién, cuál</button> — что, кто, какой</td><td><a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a1-16/lesson\" target=\"_blank\" rel=\"noopener\">A1-16</a>, <a href=\"https://sankhipkate.github.io/espanol-rioplatense/#a2-02/lesson\" target=\"_blank\" rel=\"noopener\">A2-02</a></td></tr><tr><td>Относительные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">que</button> — который</td><td><a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A1.md#L45\" target=\"_blank\" rel=\"noopener\">A1-23 — в плане</a>, <a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A2.md#L42\" target=\"_blank\" rel=\"noopener\">A2-23 — в плане</a></td></tr><tr><td>Неопределённые</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">alguien, nadie, algo, nada</button> — кто-то, никто, что-то, ничто</td><td><a href=\"https://github.com/SankhipKate/espanol-rioplatense/blob/main/%D0%9F%D0%BB%D0%B0%D0%BD%20A2.md#L31\" target=\"_blank\" rel=\"noopener\">A2-17 — в плане</a></td></tr><tr><td>Восклицательные</td><td><button type=\"button\" class=\"es\" lang=\"es-AR\">¡Qué decís!</button> — Что ты говоришь!</td><td>A2-02 (дополнение запланировано), B1–B2 (в плане)</td></tr></tbody></table></section>";
