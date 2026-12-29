const steps = [
  {
    "id": 1,
    "type": "welcome",
    "text": "Три повседневные ситуации помогут заметить, как вы отвечаете на просьбы и говорите о своих желаниях. Ответы остаются на вашем устройстве.",
    "buttons": [
      {
        "text": "Начать с первой ситуации",
        "action": "funnel:goto:2"
      },
      {
        "text": "Открыть гайд",
        "url": "https://guide-generator.leestygpt.workers.dev/g/mudrenok-samotsennost"
      }
    ],
    "_position": {
      "x": 0,
      "y": -260
    }
  },
  {
    "id": 2,
    "type": "custom",
    "text": "Вопрос 1 из 3\n\nВам звонит мама или пишет начальник с просьбой, а внутри «нет». Что вы делаете?",
    "buttons": [
      {
        "text": "Соглашаюсь, потом злюсь и устаю",
        "action": "funnel:goto:3"
      },
      {
        "text": "Беру паузу: «отвечу позже»",
        "action": "funnel:goto:4"
      },
      {
        "text": "Отказываю, но потом виню себя",
        "action": "funnel:goto:5"
      }
    ],
    "_position": {
      "x": 0,
      "y": 0
    }
  },
  {
    "id": 3,
    "type": "custom",
    "text": "Это знакомо многим: «да» становится способом сохранить расположение людей, а не вашим выбором. Это первая привычка из моего гайда.\n\nВопрос 2 из 3\n\nБлизкий человек ответил коротко: «ок» без смайла. Что происходит внутри?",
    "buttons": [
      {
        "text": "Перебираю, чем могла его задеть",
        "action": "funnel:goto:6"
      },
      {
        "text": "Замечаю тревогу и могу спросить прямо",
        "action": "funnel:goto:7"
      },
      {
        "text": "Почти не реагирую",
        "action": "funnel:goto:8"
      }
    ],
    "_position": {
      "x": 0,
      "y": 260
    }
  },
  {
    "id": 4,
    "type": "custom",
    "text": "Пауза возвращает право подумать. Это хороший навык, его можно тренировать на мелочах.\n\nВопрос 2 из 3\n\nБлизкий человек ответил коротко: «ок» без смайла. Что происходит внутри?",
    "buttons": [
      {
        "text": "Перебираю, чем могла его задеть",
        "action": "funnel:goto:6"
      },
      {
        "text": "Замечаю тревогу и могу спросить прямо",
        "action": "funnel:goto:7"
      },
      {
        "text": "Почти не реагирую",
        "action": "funnel:goto:8"
      }
    ],
    "_position": {
      "x": 320,
      "y": -260
    }
  },
  {
    "id": 5,
    "type": "custom",
    "text": "Отказать непросто, и чувство вины потом тоже отнимает силы. Так бывает, когда долго старались быть удобными.\n\nВопрос 2 из 3\n\nБлизкий человек ответил коротко: «ок» без смайла. Что происходит внутри?",
    "buttons": [
      {
        "text": "Перебираю, чем могла его задеть",
        "action": "funnel:goto:6"
      },
      {
        "text": "Замечаю тревогу и могу спросить прямо",
        "action": "funnel:goto:7"
      },
      {
        "text": "Почти не реагирую",
        "action": "funnel:goto:8"
      }
    ],
    "_position": {
      "x": 320,
      "y": 0
    }
  },
  {
    "id": 6,
    "type": "custom",
    "text": "Когда спокойствие зависит от чужого настроения, внимание уходит наружу, а вопрос «что со мной» не успевает прозвучать. Это вторая привычка из гайда.\n\nВопрос 3 из 3\n\nЧто вы чаще всего делаете с обидой?",
    "buttons": [
      {
        "text": "Молчу: ладно, переживу",
        "action": "funnel:goto:9"
      },
      {
        "text": "Коплю, потом срываюсь",
        "action": "funnel:goto:10"
      },
      {
        "text": "Говорю прямо, но с трудом",
        "action": "funnel:goto:11"
      }
    ],
    "_position": {
      "x": 320,
      "y": 260
    }
  },
  {
    "id": 7,
    "type": "custom",
    "text": "Вы заметили тревогу и решили уточнить, что имел в виду собеседник. Это помогает отделить догадку от того, что произошло.\n\nВопрос 3 из 3\n\nЧто вы чаще всего делаете с обидой?",
    "buttons": [
      {
        "text": "Молчу: ладно, переживу",
        "action": "funnel:goto:9"
      },
      {
        "text": "Коплю, потом срываюсь",
        "action": "funnel:goto:10"
      },
      {
        "text": "Говорю прямо, но с трудом",
        "action": "funnel:goto:11"
      }
    ],
    "_position": {
      "x": 640,
      "y": -260
    }
  },
  {
    "id": 8,
    "type": "custom",
    "text": "Короткое сообщение можно принять спокойно. А как вы поступаете, когда слова действительно задевают?\n\nВопрос 3 из 3\n\nЧто вы чаще всего делаете с обидой?",
    "buttons": [
      {
        "text": "Молчу: ладно, переживу",
        "action": "funnel:goto:9"
      },
      {
        "text": "Коплю, потом срываюсь",
        "action": "funnel:goto:10"
      },
      {
        "text": "Говорю прямо, но с трудом",
        "action": "funnel:goto:11"
      }
    ],
    "_position": {
      "x": 640,
      "y": 0
    }
  },
  {
    "id": 9,
    "type": "custom",
    "text": "Ваш результат: недосказанное копится \n\nЭто привычка 5 из гайда: копить обиду вместо слов. Невысказанное не исчезает, а выходит позже, громче, чем нужно.\n\nШаг на сегодня: запишите одну недосказанность этой недели по схеме «Меня задело, когда… Мне важно…». Потом решите: сказать, написать или сознательно отпустить. Скажите одну фразу без обвинений и без «всегда» и «никогда».\n\nЭто не диагноз и не замена консультации, а точка опоры, чтобы начать замечать себя.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./mudrenok-samotsennost.pdf"
      },
      {
        "text": "Написать Ольге в ВК",
        "url": "https://vk.ru/mudrenok"
      },
      {
        "text": "Профиль на b17",
        "url": "https://www.b17.ru/mudrenok/?prt=766665"
      },
      {
        "text": "О специалисте",
        "action": "funnel:goto:12"
      }
    ],
    "_position": {
      "x": 640,
      "y": 260
    }
  },
  {
    "id": 10,
    "type": "custom",
    "text": "Ваш результат: усталость ищет выход \n\nСрывы часто связаны с привычкой откладывать себя на «потом» и копить обиду вместо слов. Это привычки 5 и 6 из гайда.\n\nШаг на сегодня: поставьте в календарь 20 минут в неделю только для себя, как встречу, которую не переносят. И назовите одну вещь, в которой вам сейчас нужна поддержка.\n\nЭто не диагноз и не замена консультации, а точка опоры, чтобы начать замечать себя.\n\nЕсли усталость не отпускает долго или нарушен сон, обсудите это и со специалистом, в том числе с врачом.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./mudrenok-samotsennost.pdf"
      },
      {
        "text": "Написать Ольге в ВК",
        "url": "https://vk.ru/mudrenok"
      },
      {
        "text": "Профиль на b17",
        "url": "https://www.b17.ru/mudrenok/?prt=766665"
      },
      {
        "text": "О специалисте",
        "action": "funnel:goto:12"
      }
    ],
    "_position": {
      "x": 960,
      "y": -260
    }
  },
  {
    "id": 11,
    "type": "custom",
    "text": "Ваш результат: вы умеете говорить, но это даётся трудно \n\nЧасто в такие моменты поднимается мысль «я недостаточно хороша» и хочется проверить: «ты не сердишься?». Это привычка 4 из гайда: искать подтверждение.\n\nШаг на сегодня: когда захочется переспросить, отложите это на 15 минут. Вечером запишите три вещи, которые вы сделали сегодня и за которые вам не стыдно.\n\nЭто не диагноз и не замена консультации, а точка опоры, чтобы начать замечать себя.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./mudrenok-samotsennost.pdf"
      },
      {
        "text": "Написать Ольге в ВК",
        "url": "https://vk.ru/mudrenok"
      },
      {
        "text": "Профиль на b17",
        "url": "https://www.b17.ru/mudrenok/?prt=766665"
      },
      {
        "text": "О специалисте",
        "action": "funnel:goto:12"
      }
    ],
    "_position": {
      "x": 960,
      "y": 0
    }
  },
  {
    "id": 12,
    "type": "custom",
    "text": "Кто я \n\nОльга, психолог и семейный психолог. Онлайн-консультации, семейные консультации очные и онлайн, онлайн-курс на самоценность для женской аудитории.\n\nОчно в Нижнем Новгороде. Онлайн: Москва, Санкт-Петербург и регионы, где время отличается от московского не более чем на 4 часа.\n\nИндивидуальная сессия 1,5 часа: 6 000 ₽\nСемейная консультация: 8 000 ₽\nКурс на самоценность: 3 000 ₽\nПакет на 6 консультаций: 31 000 ₽",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./mudrenok-samotsennost.pdf"
      },
      {
        "text": "Написать Ольге в ВК",
        "url": "https://vk.ru/mudrenok"
      },
      {
        "text": "Профиль на b17",
        "url": "https://www.b17.ru/mudrenok/?prt=766665"
      }
    ],
    "_position": {
      "x": 960,
      "y": 260
    }
  }
];
const dialog = document.querySelector('#dialog');
const heading = dialog.querySelector('h2');
const answers = dialog.querySelector('.answers');
const historyIds = [];

function showStep(id) {
  const block = steps.find(step => step.id === id);
  dialog.hidden = false;
  heading.textContent = block.text;
  dialog.querySelector('.progress').textContent = block.buttons.some(button => button.action)
    ? 'Ваш выбор' : 'Что можно сделать дальше';
  answers.replaceChildren();
  for (const choice of block.buttons) {
    const element = document.createElement(choice.url ? 'a' : 'button');
    element.textContent = choice.text;
    if (choice.url) {
      element.href = choice.url;
    } else {
      element.addEventListener('click', () => {
        historyIds.push(id);
        showStep(Number(choice.action.split(':').pop()));
      });
    }
    answers.append(element);
  }
  heading.focus({preventScroll:true});
  dialog.scrollIntoView({block:'start'});
}
function begin() {
  historyIds.length = 0;
  showStep(2);
}
document.querySelector('#begin').addEventListener('click', begin);
document.querySelector('#reset').addEventListener('click', begin);
document.querySelector('#back').addEventListener('click', () => {
  if (historyIds.length) {
    showStep(historyIds.pop());
  } else {
    dialog.hidden = true;
    if (location.hash === '#dialog') history.replaceState(null, '', location.pathname + location.search);
    document.querySelector('#begin').focus();
  }
});

// Open the first question directly when the visitor follows the quiz link.
function openLinkedQuiz() {
  if (location.hash === '#dialog' && dialog.hidden) begin();
}
window.addEventListener('hashchange', openLinkedQuiz);
openLinkedQuiz();
