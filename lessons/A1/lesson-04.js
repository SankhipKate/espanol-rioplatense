/* Содержание урока 4. Общий каркас находится в app.js. */
window.RIO_LESSONS = window.RIO_LESSONS || {};
const es04 = s => '<button class="es" lang="es-AR">'+s+'</button>';
window.RIO_LESSONS[4] = {
  "title": "Глаголы на -ir",
  "subtitle": "Место жительства",
  "tabs": [
    "Урок",
    "Практика",
    "Анекдот"
  ],
  "pcicUrl": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/02_gramatica_inventario_a1-a2.htm#911",
  "pcicLabel": "Настоящее время глагола vivir — Plan Curricular del Instituto Cervantes, A1",
  "objective": "Спросить, где человек живёт, назвать место жительства и адрес, спрягать vivir в настоящем времени.",
  "dialogueTitle": "Где ты живёшь?",
  "dialogue": [
    [
      "Лусия",
      "¿De dónde sos?",
      "Ты откуда?"
    ],
    [
      "Нико",
      "Soy de Rosario.",
      "Я из Росарио."
    ],
    [
      "Лусия",
      "¿Y dónde vivís?",
      "А где ты живёшь?"
    ],
    [
      "Нико",
      "Vivo en Buenos Aires.",
      "Я живу в Буэнос-Айресе."
    ],
    [
      "Лусия",
      "¿Dirección?",
      "Адрес?"
    ],
    [
      "Нико",
      "Calle Florida, número 240, piso 3, departamento B.",
      "Улица Флорида, дом 240, этаж 3, квартира B."
    ]
  ],
  "examples": [
    [
      "Vivo en Baguio.",
      "Я живу в Багио."
    ],
    [
      "¿Vivís en Palermo?",
      "Ты живёшь в Палермо?"
    ],
    [
      "Ella vive en Rosario.",
      "Она живёт в Росарио."
    ],
    [
      "Vivimos en Argentina.",
      "Мы живём в Аргентине."
    ],
    [
      "¿Ustedes viven en el centro?",
      "Вы живёте в центре?"
    ]
  ],
  "vocabulary": [
    [
      "адрес",
      "dirección"
    ],
    [
      "жить",
      "vivir"
    ],
    [
      "квартира",
      "departamento",
      "Арг.; в адресах — depto."
    ],
    [
      "номер",
      "número"
    ],
    [
      "посёлок",
      "pueblo"
    ],
    [
      "почтовый индекс",
      "código postal"
    ],
    [
      "сельская местность, загородная местность",
      "campo"
    ],
    [
      "улица",
      "calle"
    ],
    [
      "центр",
      "centro"
    ],
    [
      "этаж",
      "piso"
    ]
  ],
  "practiceVocabulary": [
    [
      "адрес",
      "dirección"
    ],
    [
      "жить",
      "vivir"
    ],
    [
      "квартира",
      "departamento"
    ],
    [
      "номер",
      "número"
    ],
    [
      "посёлок",
      "pueblo"
    ],
    [
      "почтовый индекс",
      "código postal"
    ],
    [
      "сельская местность, загородная местность",
      "campo"
    ],
    [
      "улица",
      "calle"
    ],
    [
      "центр",
      "centro"
    ],
    [
      "этаж",
      "piso"
    ]
  ],
  "tasks": [
    {
      "type": "fill",
      "before": "Yo",
      "after": "en Rosario.",
      "translation": "Я живу в Росарио.",
      "answer": "vivo",
      "title": "Вставь глагол vivir в правильной форме"
    },
    {
      "type": "fill",
      "before": "Vos",
      "after": "en Buenos Aires.",
      "translation": "Ты живёшь в Буэнос-Айресе.",
      "answer": "vivís"
    },
    {
      "type": "fill",
      "before": "Ella",
      "after": "en Córdoba.",
      "translation": "Она живёт в Кордове.",
      "answer": "vive"
    },
    {
      "type": "fill",
      "before": "Nosotras",
      "after": "en Montevideo.",
      "translation": "Мы живём в Монтевидео.",
      "answer": "vivimos"
    },
    {
      "type": "fill",
      "before": "Ellos",
      "after": "en el centro.",
      "translation": "Они живут в центре.",
      "answer": "viven"
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿De dónde sos?",
          "Ты откуда?"
        ]
      ],
      "instruction": "Ответь, назвав любую страну или город, откуда ты родом.",
      "answer": "Soy de Rosario.",
      "placePrefixes": [
        "soy de",
        "yo soy de"
      ]
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿Dónde vivís?",
          "Где ты живёшь?"
        ]
      ],
      "instruction": "Ответь, назвав любой город или страну, где ты живёшь.",
      "answer": "Vivo en Buenos Aires.",
      "placePrefixes": [
        "vivo en",
        "yo vivo en"
      ]
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿Dónde viven ustedes?",
          "Где вы живёте?"
        ]
      ],
      "instruction": "Ответь от лица группы: «Мы живём в посёлке».",
      "answer": "Vivimos en un pueblo.",
      "accepted": [
        "Nosotros vivimos en un pueblo.",
        "Nosotras vivimos en un pueblo."
      ]
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿Dónde vive Marta?",
          "Где живёт Марта?"
        ]
      ],
      "instruction": "Ответь: «Марта живёт за городом».",
      "answer": "Marta vive en el campo.",
      "accepted": [
        "Vive en el campo.",
        "Ella vive en el campo."
      ]
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿Dónde viven Marta y Luis?",
          "Где живут Марта и Луис?"
        ]
      ],
      "instruction": "Ответь, назвав любой город или страну, где они живут.",
      "answer": "Viven en Filipinas.",
      "placePrefixes": [
        "viven en",
        "ellos viven en",
        "marta y luis viven en"
      ]
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿Dirección?",
          "Адрес?"
        ]
      ],
      "instruction": "Назови адрес: улица Флорида, дом 240, этаж 3, квартира B.",
      "answer": "calle Florida, número 240, piso 3, departamento B.",
      "accepted": [
        "Florida 240, piso 3, departamento B.",
        "calle Florida 240, piso 3, departamento B.",
        "Vivo en la calle Florida, número 240, piso 3, departamento B.",
        "Yo vivo en la calle Florida, número 240, piso 3, departamento B."
      ],
      "context": "Лусия записывает адрес Нико для отправки письма."
    },
    {
      "dialogue": [
        [
          "Лусия",
          "¿Código postal?",
          "Почтовый индекс?"
        ]
      ],
      "instruction": "Ответь: «Почтовый индекс — 1005».",
      "answer": "El código postal es 1005.",
      "accepted": [
        "Código postal 1005.",
        "Código postal es 1005.",
        "1005."
      ]
    },
    {
      "dialogue": [
        ["Лусия", "¿Dónde vivís?", "Где ты живёшь?"]
      ],
      "instruction": "Ответь: «Я живу в центре».",
      "answer": "Vivo en el centro.",
      "accepted": ["Yo vivo en el centro."]
    },
    {
      "context": "Теперь Нико хочет отправить письмо Лусии.",
      "prompt": "Нико уточняет данные для отправки письма.",
      "instruction": "Спроси: «Адрес?»",
      "answer": "¿Dirección?",
      "accepted": [
        "¿La dirección?",
        "¿Cuál es tu dirección?",
        "¿Tu dirección?"
      ]
    }
  ],
  "joke": {
    "lines": [
      [
        "Где ты живёшь?",
        "¿Dónde vivís?"
      ],
      [
        "Я живу со своими родителями.",
        "Vivo con mis padres."
      ],
      [
        "А твои родители где живут?",
        "Y tus padres, ¿dónde viven?"
      ],
      [
        "Они живут со мной!",
        "¡Viven conmigo!"
      ]
    ],
    "source": "https://www.betterland.cl/wp-content/uploads/2019/05/24-Abril-2018.pdf#page=11"
  },
  "jokeDictionary": [
    [
      "с",
      "con"
    ],
    [
      "мои",
      "mis"
    ],
    [
      "родители",
      "padres"
    ],
    [
      "твои",
      "tus"
    ],
    [
      "со мной",
      "conmigo"
    ]
  ],
  "etymology": {
    "dirección": "От лат. directio — направление. рус. директор — тот, кто направляет деятельность предприятия. directions — как добраться",
    "departamento": "англ. <b>part</b> — часть. Квартира — отдельная часть здания.",
    "código postal": "Código — от лат. codex — книга, собрание записей. кодировка.",
    "número": "нумерация",
    "piso": "pisar — ступать; у этажа есть пол, по которому ходят",
    "pueblo": "populus — народ. population — население; популярный.",
    "campo": "campus — поле. camp — лагерь; camping — кемпинг",
    "centro": "рус. <b>центр, концентрат, эксцентричный</b>.",
    "vivir": "виват — да здравствует"
  },
  "sections": [
    {
      "title": "Спряжение глагола vivir",
      "conjugation": [
        [
          "yo",
          "vivo"
        ],
        [
          "vos",
          "vivís"
        ],
        [
          "él / ella / usted",
          "vive"
        ],
        [
          "nosotros / nosotras",
          "vivimos"
        ],
        [
          "ellos / ellas / ustedes",
          "viven"
        ]
      ],
      "html": "<p>У правильных глаголов на -ir в настоящем времени меняется окончание. У vivir основа viv-.</p>"
    },
    {
      "title": "Откуда ты и где ты живёшь?",
      "html": "<p><button class=\"es\" lang=\"es-AR\">¿De dónde sos?</button> — вопрос о происхождении. <button class=\"es\" lang=\"es-AR\">¿Dónde vivís?</button> — вопрос о месте жительства. После <button class=\"es\" lang=\"es-AR\">vivo en</button> назови страну, город или район.</p>"
    },
    {
      "title": "Адрес",
      "html": "<p><button class=\"es\" lang=\"es-AR\">Calle Florida, número 240, piso 3, departamento B.</button><br><span class=\"ru\">Улица Флорида, дом 240, этаж 3, квартира B.</span></p><p>В адресе сначала называют улицу и номер дома, затем этаж и квартиру. Почтовый индекс указывают отдельно.</p>"
    }
  ]
};
window.RIO_LESSONS[4].pronounNote = '<p>Местоимение обычно опускают, если собеседнику понятно, о ком речь: '+es04('Vivo en Rosario.')+' — «Я живу в Росарио». Его произносят, чтобы выделить или противопоставить людей: '+es04('Yo vivo en Rosario, pero vos vivís en Córdoba.')+' — «Я живу в Росарио, а ты — в Кордове».</p><p>Если по форме нельзя понять, кто именно имеется в виду, назови человека или добавь местоимение: '+es04('Ella vive en Rosario, pero él vive en Córdoba.')+' — «Она живёт в Росарио, а он — в Кордове». Форма '+es04('vive')+' подходит и для «он», и для «она», и для вежливого «Вы»; '+es04('viven')+' — для «они» и «вы» (несколько человек). Если собеседники уже знают, о ком речь, местоимение и здесь можно опустить. В разговоре его добавляют для ясности, а не по обязательному правилу для третьего лица.</p>';

// Cross-references and additional valid answers.
{ const l=window.RIO_LESSONS[4];
l.tasks[11].accepted=[...new Set([...(l.tasks[11].accepted||[]),...["El código postal es el 1005"]])];
l.tasks[13].accepted=[...new Set([...(l.tasks[13].accepted||[]),...["Cuál es la dirección"]])];
}

window.RIO_LESSONS[4].footnotes={"dialogue": [[7, "Цифры", ["3"]], [24, "Числительные: сотни", ["240"]]], "sections": {"2": [[7, "Цифры", ["3"]], [24, "Числительные: сотни", ["240"]]]}, "examples": [[5, "Артикли", ["el"]]]};


{
  const task = window.RIO_LESSONS[4].tasks[10];
  const shorter = [task.answer, ...task.accepted].map(answer => answer.replace(/\bdepartamento\b/g, "depto."));
  task.accepted.push(...new Set(shorter));
}
