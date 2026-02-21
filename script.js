document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();
  // Задача 1 — Случайный цвет кнопки
  const t1Btn = document.querySelector('[data-js="t1-btn"]');
  const t1Hex = document.querySelector('[data-js="t1-hex"]');
  function random(min, max) {
    Math.random() * (max - min) + min;
  }
  function rgbToHex(r, g, b) {
    const hexR = r.toString(16).padStart(2, '0');
    const hexG = g.toString(16).padStart(2, '0');
    const hexB = b.toString(16).padStart(2, '0');
    return `#${hexR}${hexG}${hexB}`.toUpperCase();
  }
  t1Btn.addEventListener('click', () => {
    let colorValues = [];
    for (let i = 0; i < 3; i++) {
      colorValues[i] = random(0, 255);
    }
    t1Btn.style.background = `rgb(${colorValues[0]}, ${colorValues[1]}, ${colorValues[2]})`;
    t1Hex.textContent = `#${rgbToHex(colorValues[0], colorValues[1], colorValues[2])}`
  })

  // Задача 2 — Счётчик символов
  const t2Input = document.querySelector('[data-js="t2-input"]');
  const t2Count = document.querySelector('[data-js="t2-count"]');
  t2Input.addEventListener('input', (e) => {
    let counter = e.target;
    t2Count.textContent = counter.value.length;
  })

  // Задача 3 — Добавить элемент в список
  const t3Input = document.querySelector('[data-js="t3-input"]');
  const t3Add = document.querySelector('[data-js="t3-add"]');
  const t3List = document.querySelector('[data-js="t3-list"]');
  t3Add.addEventListener('click', (e) => {
    if (t3Input.value.length != 0) {
      let li = document.createElement('li');
      li.textContent = t3Input.value;
      t3List.appendChild(li);
    }
  })

  // Задача 4 — Счётчик: +1, −1, Сброс
  const t4Minus = document.querySelector('[data-js="t4-minus"]');
  const t4Plus = document.querySelector('[data-js="t4-plus"]');
  const t4Reset = document.querySelector('[data-js="t4-reset"]');
  const t4Out = document.querySelector('[data-js="t4-out"]');
  let counter = 0;
  t4Minus.addEventListener('click', () => {
    counter--;
    t4Out.textContent = counter;
  })
  t4Plus.addEventListener('click', () => {
    counter++;
    t4Out.textContent = counter;
  })
  t4Reset.addEventListener('click', () => {
    counter = 0;
    t4Out.textContent = counter;
  })


  // Задача 5 — Модальное окно
  const t5Open = document.querySelector('[data-js="t5-open"]');
  const t5Modal = document.querySelector('[data-js="t5-modal"]');
  const t5Backdrop = document.querySelector('[data-js="t5-backdrop"]');
  const t5Close = document.querySelector('[data-js="t5-close"]');
  let modalState = false;
  t5Open.addEventListener('click', () => {
    t5Modal.toggleAttribute('hidden');
    modalState = true;
  })
  t5Close.addEventListener('click', () => {
    t5Modal.toggleAttribute('hidden');
    modalState = false;
  })
  t5Backdrop.addEventListener('click', () => {
    t5Modal.toggleAttribute('hidden');
    modalState = false;
  })
  document.addEventListener('keyup', (e) => {
    if (modalState == true) {
      if (e.code == 'Escape') {
        t5Modal.toggleAttribute('hidden');
        modalState = false;
      }
    }
  })

  // Задача 6 — Вкладки
  const t6Tabs = document.querySelector('[data-js="t6-tabs"]');
  // Дополнительно можно получить все вкладки и панели
  const t6TabButtons = document.querySelectorAll('[data-js="t6-tabs"] .tab');
  const t6Panes = document.querySelectorAll('[data-js="t6-tabs"] .pane');
  function switchTab(tabId) {
    t6TabButtons.forEach(button => {
      button.classList.remove('is-active');
    });
    t6Panes.forEach(pane => {
      pane.classList.remove('is-active');
    });
    const activeButton = document.querySelector(`[data-tab="${tabId}"]`);
    if (activeButton) {
      activeButton.classList.add('is-active');
    }
    const activePane = document.querySelector(`[data-pane="${tabId}"]`);
    if (activePane) {
      activePane.classList.add('is-active');
    }
  }
  t6TabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.dataset.tab;
      switchTab(tabId);
    });
  });

  // Задача 7 — Разворот строки
  const t7Input = document.querySelector('[data-js="t7-input"]');
  const t7Run = document.querySelector('[data-js="t7-run"]');
  const t7Out = document.querySelector('[data-js="t7-out"]');
  let newText = '';
  t7Run.addEventListener('click', () => {
    newText = '';
    for (let i = t7Input.value.length - 1; i >= 0; i--) {
      newText += t7Input.value[i];
    }
    t7Input.value = newText;
  })
  t7Out.addEventListener('click', () => {
    newText = '';
    t7Input.value = newText;
  })
  // Задача 8 — Калькулятор (2 числа)
  const t8A = document.querySelector('[data-js="t8-a"]');
  const t8B = document.querySelector('[data-js="t8-b"]');
  const t8Add = document.querySelector('[data-js="t8-add"]');
  const t8Mul = document.querySelector('[data-js="t8-mul"]');
  const t8Out = document.querySelector('[data-js="t8-out"]');
  t8Add.addEventListener('click', () => {
    t8Out.textContent = parseInt(t8A.value) + parseInt(t8B.value);
  });
  t8Mul.addEventListener('click', () => {
    t8Out.textContent = parseInt(t8A.value) * parseInt(t8B.value);
  });
  // Задача 9 — Показать/скрыть текст
  const t9Toggle = document.querySelector('[data-js="t9-toggle"]');
  const t9Text = document.querySelector('[data-js="t9-text"]');
  let toggleCounter = 0;
  t9Toggle.addEventListener('click', () => {
    toggleCounter++;
    if (toggleCounter % 2 == 0) {
      t9Text.style.display = "none";
      t9Toggle.textContent = "Показать";
    }
    else {
      t9Text.style.display = "flex";
      t9Toggle.textContent = "Скрыть";
    }
  })
  // Задача 10 — Ползунок меняет размер квадрата
  const t10Range = document.querySelector('[data-js="t10-range"]');
  const t10Out = document.querySelector('[data-js="t10-out"]');
  const t10Box = document.querySelector('[data-js="t10-box"]');
  t10Box.style.width = t10Range.value + 'px';
  t10Box.style.height = t10Range.value + 'px';
  t10Out.textContent = t10Range.value + 'px';
  t10Range.addEventListener('input', (event) => {
    const size = event.target.value + 'px';
    t10Box.style.width = size;
    t10Box.style.height = size;
    t10Out.textContent = size;
  })

  // Задача 11 — Обратный отсчёт
  const t11Seconds = document.querySelector('[data-js="t11-seconds"]');
  const t11Start = document.querySelector('[data-js="t11-start"]');
  const t11Stop = document.querySelector('[data-js="t11-stop"]');
  const t11Out = document.querySelector('[data-js="t11-out"]');
  let timerInterval = null;
  let currentSeconds = 0;
  function updateDisplay() {
    t11Out.textContent = currentSeconds;
  }
  function startTimer() {
    if (timerInterval) return;
    let seconds = parseInt(t11Seconds.value, 10);
    if (isNaN(seconds) || seconds <= 0) {
      seconds = 10;
      t11Seconds.value = seconds;
    }
    currentSeconds = seconds;
    updateDisplay();
    timerInterval = setInterval(() => {
      currentSeconds--;
      updateDisplay();
      if (currentSeconds <= 0) {
        stopTimer();
        t11Out.textContent = '0';
      }
    }, 1000);
  }
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }
  t11Start.addEventListener('click', startTimer);
  t11Stop.addEventListener('click', stopTimer);

  // Задача 12 — Прогресс-бар
  const t12Plus = document.querySelector('[data-js="t12-plus"]');
  const t12Label = document.querySelector('[data-js="t12-label"]');
  const t12Bar = document.querySelector('[data-js="t12-bar"]');
  let progress = 0;
  function updateProgress(value) {
    progress = Math.min(100, Math.max(0, value));
    t12Bar.style.width = progress + '%';
    t12Label.textContent = progress + '%';

    t12Plus.addEventListener('click', () => {
      updateProgress(progress + 10);
    })
  };
  updateProgress(0);

  // Задача 13 — Горячие клавиши
  const t13Input = document.querySelector('[data-js="t13-input"]');
  const t13Out = document.querySelector('[data-js="t13-out"]');

  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'k') {
      event.preventDefault();
      t13Input.value = '';
      t13Out.textContent = 'Поле очищено';
    }

    if (event.key === 'Escape') {
      t13Input.blur();
      t13Out.textContent = 'Фокус снят';
    }
  });

  // Задача 14 — Случайная цитата
  const t14Next = document.querySelector('[data-js="t14-next"]');
  const t14Out = document.querySelector('[data-js="t14-out"]');
  let quotes = ["ауф", "фау", "уфа"]
  t14Next.addEventListener('click', () => {
    t14Out.textContent = quotes[random(0, 3)];
  })

  // Задача 15 — Перетаскивание и координаты
  const t15Coords = document.querySelector('[data-js="t15-coords"]');
  const t15Area = document.querySelector('[data-js="t15-area"]');
  const t15Item = document.querySelector('[data-js="t15-item"]');
  let isDragging = false;
  let shiftX, shiftY;

  t15Item.addEventListener('mousedown', (e) => {
    e.preventDefault();

    const rect = t15Item.getBoundingClientRect();
    shiftX = e.clientX - rect.left;
    shiftY = e.clientY - rect.top;

    isDragging = true;
    t15Item.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const areaRect = t15Area.getBoundingClientRect();
    const itemRect = t15Item.getBoundingClientRect();

    let left = e.clientX - shiftX - areaRect.left;
    let top = e.clientY - shiftY - areaRect.top;

    left = Math.max(0, Math.min(left, areaRect.width - itemRect.width));
    top = Math.max(0, Math.min(top, areaRect.height - itemRect.height));

    t15Item.style.left = left + 'px';
    t15Item.style.top = top + 'px';

    t15Coords.textContent = `x: ${Math.round(left)}, y: ${Math.round(top)}`;
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    t15Item.style.cursor = 'grab';
  });

  t15Area.style.position = 'relative';
  t15Item.style.position = 'absolute';
  t15Item.style.left = '0px';
  t15Item.style.top = '0px';
  t15Item.style.cursor = 'grab';

  // Задача 16 — Простая анимация
  const t16Animate = document.querySelector('[data-js="t16-animate"]');
  const t16Box = document.querySelector('[data-js="t16-box"]');
 t16Animate.addEventListener('click', ()=>{
  t16Box.style.animation = "squareAnim 2s"
  t16Box.addEventListener('animationend', ()=>{
    t16Box.style.animation = 'none';
  })
 })
  // Задача 17 — Спавн блоков в области
  const t17Area = document.querySelector('[data-js="t17-area"]');

  // Задача 18 — Движение справа налево
  const t18Area = document.querySelector('[data-js="t18-area"]');

  // Задача 19 — Случайная высота старта
  const t19Area = document.querySelector('[data-js="t19-area"]');

  // Задача 20 — Очки за клик
  const t20Score = document.querySelector('[data-js="t20-score"]');
  const t20Area = document.querySelector('[data-js="t20-area"]');

  // Задача 21 — Жизни и перезапуск
  const t21Score = document.querySelector('[data-js="t21-score"]');
  const t21Lives = document.querySelector('[data-js="t21-lives"]');
  const t21Area = document.querySelector('[data-js="t21-area"]');
  const t21GameOver = document.querySelector('[data-js="t21-game-over"]');
  const t21Restart = document.querySelector('[data-js="t21-restart"]');
  //==========ЗАДАЧА 17==========================
  let gameField1 = document.querySelector('#gameFieldID');
  gameField1.addEventListener('click', () => {
    console.log('btn clicked!');
  })
  console.log(gameField1.getBoundingClientRect())
  function random(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min);
  }
  function squareSpawn() {
    let squareWidth = 50;
    setInterval(() => {
      let top = random(squareWidth, 320);
      let left = random(squareWidth, 760);
      let square = document.createElement('div');
      square.className = "square";
      square.style.top = `${top - squareWidth}px `;
      square.style.left = `${left - squareWidth}px`;
      gameField1.appendChild(square);
      console.log("square created!");
    }, 1000)
  }
  //============ЗАДАЧА 18-21 ===============
  let gameArea = document.querySelector('#gameField21ID');
  let gameState = true;
  function blocksSpawner() {
    let scoreCount = 0;
    let blockWidth = 50;
    let left = 810;
    let speed = 5;
    let score = document.querySelector('#scoreID');
    let lives = document.querySelector('#livesID');
    let gameOver = document.querySelector('#gameOverID');
    let restartButton = document.querySelector('#restartID');
    let livesCount = 3;
    restartButton.addEventListener('click', () => {
      gameOver.toggleAttribute('hidden');
      gameState = true;
      console.log(`gameState = ${gameState}`);
      livesCount = 3;
      scoreCount = 0;
      score.textContent = scoreCount;
    })
    setInterval(() => {
      if (gameState == true) {
        let top = random(50, 320);
        let block = document.createElement('div');
        block.className = "square";
        block.style.left = `${left}px`;
        block.style.top = `${top - blockWidth}px`;
        gameArea.appendChild(block);
        block.style.animation = `blockMovementAnim ${speed}s forwards`;
        block.addEventListener('animationend', () => {
          if (block.parentNode) {
            block.remove();
            console.log('block is remvoed');
            livesCount--;
            lives.textContent = livesCount;
            console.log(`lifes left: ${livesCount}`);
            if (livesCount == 0) {
              gameArea.innerHTML = '';
              gameOver.toggleAttribute('hidden');
              console.log(`gameState = ${gameState}`);
              livesCount = 3;
              lives.textContent = livesCount;
              gameState = false;
            }
          }
        })
        block.addEventListener('click', () => {
          scoreCount++;
          block.remove();
          console.log(`You catched the block! Your score: ${scoreCount}`)
          score.textContent = scoreCount;
        })
      }
    }, 1000)
  }
});
