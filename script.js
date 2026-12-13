const currentOperandEl = document.getElementById('currentOperand');
const previousOperandEl = document.getElementById('previousOperand');
const surpriseModal = document.getElementById('surpriseModal');
const modalMessage = document.getElementById('modalMessage');

let current = '0';
let previous = '';
let operation = null;
let shouldResetScreen = false;

function updateDisplay() {
  currentOperandEl.textContent = current.replace('.', ',');
  previousOperandEl.textContent = previous && operation ? `${previous.replace('.', ',')} ${operation}` : '';
}

function appendNumber(number) {
  if (shouldResetScreen) {
    current = number;
    shouldResetScreen = false;
  } else if (current === '0') {
    current = number;
  } else if (current.replace('-', '').replace('.', '').length < 13) {
    current += number;
  }
  updateDisplay();
}

function addDecimal() {
  if (shouldResetScreen) {
    current = '0';
    shouldResetScreen = false;
  }
  if (!current.includes('.')) current += '.';
  updateDisplay();
}

function chooseOperation(nextOperation) {
  if (current === '' || current === 'Erro') return;
  if (previous !== '') calculate();
  operation = nextOperation;
  previous = current;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  if (!operation || previous === '') return;
  const a = Number(previous);
  const b = Number(current);
  let result;

  switch (operation) {
    case '+': result = a + b; break;
    case '−': result = a - b; break;
    case '×': result = a * b; break;
    case '÷':
      if (b === 0) {
        current = 'Erro';
        previous = '';
        operation = null;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }
      result = a / b;
      break;
    default: return;
  }

  current = String(Number(result.toPrecision(12)));
  previous = '';
  operation = null;
  shouldResetScreen = true;
  updateDisplay();
}

function clearAll() {
  current = '0';
  previous = '';
  operation = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteNumber() {
  if (shouldResetScreen || current === 'Erro') {
    current = '0';
    shouldResetScreen = false;
  } else {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    if (current === '-') current = '0';
  }
  updateDisplay();
}

function percentage() {
  if (current !== 'Erro') {
    current = String(Number(current) / 100);
    updateDisplay();
  }
}

function showSurprise(message) {
  if (message) modalMessage.textContent = message;
  surpriseModal.classList.remove('hidden');
}

function closeSurprise() {
  surpriseModal.classList.add('hidden');
}

document.querySelector('.keys').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.number !== undefined) appendNumber(button.dataset.number);
  if (button.dataset.operation) chooseOperation(button.dataset.operation);

  switch (button.dataset.action) {
    case 'clear': clearAll(); break;
    case 'delete': deleteNumber(); break;
    case 'decimal': addDecimal(); break;
    case 'percent': percentage(); break;
    case 'equals': calculate(); break;
  }
});

document.getElementById('surpriseButton').addEventListener('click', () => {
  showSurprise('Letícia, você é meu número favorito! Não existe conta que consiga calcular o quanto você é especial para mim. 💙');
});
document.getElementById('loveButton').addEventListener('click', () => {
  showSurprise('Se eu pudesse escolher de novo, escolheria você em todas as vezes. Obrigado por deixar meus dias mais felizes. Te adoro! 💗');
});
document.getElementById('closeModal').addEventListener('click', closeSurprise);
document.getElementById('modalOk').addEventListener('click', closeSurprise);
surpriseModal.addEventListener('click', (event) => {
  if (event.target === surpriseModal) closeSurprise();
});

document.addEventListener('keydown', (event) => {
  if (/^[0-9]$/.test(event.key)) appendNumber(event.key);
  else if (event.key === '.') addDecimal();
  else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); calculate(); }
  else if (event.key === 'Backspace') deleteNumber();
  else if (event.key === 'Escape') { clearAll(); closeSurprise(); }
  else if (event.key === '+') chooseOperation('+');
  else if (event.key === '-') chooseOperation('−');
  else if (event.key === '*') chooseOperation('×');
  else if (event.key === '/') { event.preventDefault(); chooseOperation('÷'); }
});

updateDisplay();
