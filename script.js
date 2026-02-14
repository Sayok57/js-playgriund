document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();
  //ЗАДАНИЕ 3
  let btn1 = document.getElementById('t1-btn');
  let hex = document.getElementById('t1-hex');
  btn1.addEventListener('click', randomChangeColor)
  function randomChangeColor() {
    let randomRGB = [];
    for (i = 0; i < 3; i++) {
      let rnd = Math.floor(Math.random() * 256);
      randomRGB[i] = rnd;
    }
    let r = randomRGB[0];
    let g = randomRGB[1];
    let b = randomRGB[2];
    btn1.style.background = `${rgbToHex(r, g, b)}`;;
    hex.innerHTML = `${rgbToHex(r, g, b)}`;
  }
  function rgbToHex(r, g, b) {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  }
  //ЗАДАНИЕ 2
  let input1 = document.getElementById('t2-input');
  let inputCounter = document.getElementById('t2-count');
  function inputCount() {
    inputCounter.textContent = input1.value.length
  }
  input1.addEventListener('input', () => {
    inputCount();
  })
  //ЗАДАНИЕ 3
  let addBtn = document.getElementById('t3-add');
  let input2 = document.getElementById('t3-input');
  let ul = document.getElementById('ulID');
  addBtn.addEventListener('click', () => {
    addNewElement();
  })
  input2.addEventListener('input', () => { })
  function addNewElement() {
    if (input2.value.length != 0) {
      let li = document.createElement('li');
      li.textContent = input2.value;
      ul.appendChild(li);
    }
  }
  //ЗАДАНИЕ 4
  let additionBtn = document.getElementById('t4-plus');
  let subtractionBtn = document.getElementById('t4-minus');
  let resetBtn = document.getElementById('t4-reset');
  let counterBox = document.getElementById('t4-out');
  let countValue = 0;
  additionBtn.addEventListener('click', () => {
    countValue++;
    counterBox.textContent = countValue;
  })
  subtractionBtn.addEventListener('click', () => {
    countValue--;
    counterBox.textContent = countValue;
  })
  resetBtn.addEventListener('click', () => {
    countValue = 0;
    counterBox.textContent = countValue;
  })
  //ЗАДАНИЕ 5
  let modalBtnOpen = document.getElementById('t5-open');
  let modalBtnClose = document.getElementById('t5-close');
  let isModalOpen = false;
  let modalBg = document.querySelector("[data-js = 't5-backdrop']")
  let modal = document.getElementById('t5-modal');
  modalBtnOpen.addEventListener('click', () => {
    modal.removeAttribute('hidden');
  })
  modalBtnClose.addEventListener('click', () => {
    modal.toggleAttribute('hidden');
  })
  document.addEventListener('keydown', (event) => {
    if (event.key == 'Escape') {
      if (modal.hasAttribute('hidden') == false) {
        modal.toggleAttribute('hidden');
      }
    }
  })
  modalBg.addEventListener('click', () => {
    modal.toggleAttribute('hidden');
  })
  //ЗАДАНИЕ 6
  


});
