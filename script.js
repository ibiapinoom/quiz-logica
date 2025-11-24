const questions = [
  {
    text: "Se todo A é B e todo B é C, então:",
    options: [
      "Todo C é A",
      "Todo A é C",
      "Nenhum A é C",
      "Alguns C não são B"
    ],
    correctIndex: 1
  },
  {
    text: "Qual é o próximo número da sequência: 2, 4, 8, 16, ?",
    options: [
      "18",
      "20",
      "24",
      "32"
    ],
    correctIndex: 3
  },
  {
    text: "Se Maria é mais velha que João, e João é mais velho que Ana, então:",
    options: [
      "Ana é mais velha que Maria",
      "Maria é mais nova que Ana",
      "Maria é a mais velha",
      "João é o mais velho"
    ],
    correctIndex: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultEl = document.getElementById('result');

function loadQuestion() {
  const q = questions[currentQuestionIndex];
  questionEl.textContent = q.text;

  optionsEl.innerHTML = '';
  selectedOptionIndex = null;
  nextBtn.disabled = true;

  q.options.forEach((optionText, index) => {
    const div = document.createElement('div');
    div.textContent = optionText;
    div.classList.add('option');
    div.addEventListener('click', () => selectOption(index));
    optionsEl.appendChild(div);
  });
}

function selectOption(index) {
  const optionsDivs = document.querySelectorAll('.option');
  optionsDivs.forEach((opt, i) => {
    opt.classList.remove('selected');
    if (i === index) {
      opt.classList.add('selected');
    }
  });

  selectedOptionIndex = index;
  nextBtn.disabled = false;
}

function checkAnswer() {
  const q = questions[currentQuestionIndex];
  const optionsDivs = document.querySelectorAll('.option');

  if (selectedOptionIndex === q.correctIndex) {
    score++;
  }

  optionsDivs.forEach((opt, i) => {
    opt.classList.remove('selected');
    if (i === q.correctIndex) {
      opt.classList.add('correct');
    } else if (i === selectedOptionIndex && i !== q.correctIndex) {
      opt.classList.add('incorrect');
    }
  });
}

function showResult() {
  const total = questions.length;
  const percent = Math.round((score / total) * 100);
  let message = "";

  if (percent === 100) message = "Perfeito! Raciocínio lógico em dia 👏";
  else if (percent >= 60) message = "Mandou bem! Mas dá pra melhorar ainda mais 💪";
  else message = "Bora treinar mais um pouco, você chega lá! 🔁";

  resultEl.textContent = `Acertos: ${score}/${total} (${percent}%) - ${message}`;
  resultEl.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
  checkAnswer();

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      loadQuestion();
    } else {
      document.getElementById('quiz-container').classList.add('hidden');
      showResult();
    }
  }, 600);
});

loadQuestion();