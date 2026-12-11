window.RIO_LESSONS = window.RIO_LESSONS || {};
window.RIO_LESSONS[1] = {
  title: 'Глагол Ser',
  subtitle: 'Первое знакомство',
  tabs: ['Урок', 'Практика', 'Анекдот'],
  pcicUrl: 'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/02_gramatica_inventario_a1-a2.htm#911',
  pcicLabel: 'Настоящее время глагола ser — Plan Curricular del Instituto Cervantes, A1',
  pcic: true,
  objective: 'Поздороваться, назвать себя и другого человека, спросить имя, попрощаться и выбрать обращение к одному человеку или группе.',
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
  afterExamples: '<p>В примерах местоимения указаны, чтобы было легче сопоставить их с формами глагола. В разговоре их чаще опускают, если из ситуации понятно, о ком речь: <button class="es" lang="es-AR">Soy Lola</button> — «Я Лола», <button class="es" lang="es-AR">Es Marta</button> — «Она Марта». Когда местоимение необходимо или помогает уточнить смысл, смотри <a href="#lesson-4-pronouns" onclick="openLessonSection(event,4,&#39;lesson-4-pronouns&#39;)">урок 4 «Место жительства»: «Когда нужны местоимения»</a>.</p>',
  vocabularyOrdered: true,
  vocabulary: [['взаимно','igualmente'],['до завтра','hasta mañana'],['до понедельника','hasta el lunes','мн. ч. lunes без изменений'],['доброе утро','buen día / buenos días'],['добрый день (после полудня)','buenas tardes'],['добрый вечер / доброй ночи','buenas noches'],['здравствуйте / привет','hola'],['как тебя зовут?','¿Cómo te llamás?'],['меня зовут…','Me llamo…'],['очень приятно / приятно познакомиться','mucho gusto'],['пока','chau'],['прощай / до свидания','adiós']],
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
  practiceVocabulary: [['взаимно','igualmente'],['до завтра','hasta mañana'],['до понедельника','hasta el lunes','мн. ч. lunes без изменений'],['доброе утро','buen día / buenos días'],['добрый день (после полудня)','buenas tardes'],['добрый вечер / доброй ночи','buenas noches'],['здравствуйте / привет','hola'],['как тебя зовут?','¿Cómo te llamás?'],['меня зовут…','Me llamo…'],['очень приятно / приятно познакомиться','mucho gusto'],['пока','chau'],['прощай / до свидания','adiós']],
  conjugationTitle: 'Формы ser',
  joke: {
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
  "buenas tardes": "англ. <b>tardy</b> — опоздавший.",
  "buenas noches": "рус. <b>ночь</b>.",
  "hola": "Для запоминания: рус. <b>алло</b>.",
  "¿Cómo te llamás?": "Llamar — звать, называть — от лат. clamare — кричать, взывать. рус. <b>декламировать, реклама</b>.",
  "mucho gusto": "Mucho — от лат. multus — многочисленный. рус. <b>мультивитамины</b>.<br>Gusto — от лат. gustus — вкус, удовольствие. рус. <b>дегустация</b>.",
  "adiós": "Образовано из <b>a + Dios</b> — к Богу. Первоначальный смысл — пожелание Божьего покровительства при прощании."
};

// Cross-references and additional valid answers.
{ const l=window.RIO_LESSONS[1];

l.tasks[5].accepted=[...new Set([...(l.tasks[5].accepted||[]),...["Sí, yo soy Lola"]])];
l.tasks[7].accepted=[...new Set([...(l.tasks[7].accepted||[]),...["Sí, nosotros somos Lola y Leo", "Sí, nosotras somos Lola y Leo"]])];
l.tasks[18].accepted=[...new Set([...(l.tasks[18].accepted||[]),...["Cómo te llamás vos", "Cómo vos te llamás"]])];
l.tasks[19].accepted=[...new Set([...(l.tasks[19].accepted||[]),...["Yo me llamo Leo"]])];
}

window.RIO_LESSONS[1].footnotes={"vocabulary": [[14, "Возвратные глаголы", ["te llamás", "Me llamo"]], [5, "Артикли", ["el lunes"]]]};


window.RIO_LESSONS[1].history = {
  "pronouns": {
    "usted": "<b>Почему usted требует третьего лица?</b><p>Usted произошло от уважительного обращения vuestra merced — «ваша милость». Как в русском «Ваша милость желает…», глагол согласовывался с существительным в третьем лице. Обращение сократилось, а согласование сохранилось. Ustedes происходит от vuestras mercedes и требует третьего лица множественного числа. В Аргентине ustedes обращено к любой группе людей.</p><a href=\"https://dle.rae.es/usted\" target=\"_blank\" rel=\"noopener\">RAE: usted</a>",
    "vos": "<b>Почему vos означает «ты»?</b><p>Латинское vos означало «вы». В средневековом испанском им также уважительно обращались к одному человеку. Позднее в ряде регионов Америки оно стало обычным дружеским обращением.</p><a href=\"https://www.rae.es/dpd/voseo\" target=\"_blank\" rel=\"noopener\">RAE: voseo</a>"
  }
};
