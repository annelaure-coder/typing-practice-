const wordDisplay = document.getElementById("word-display");
const wordInput = document.getElementById("word-input");
const results = document.getElementById("results");
const fini = document.getElementById("fini");

const wordSets = [
  ['wahaye', 'ubuzima', 'bwange', 'agaciro'],
  ['nari', 'uwo', 'gupfa', 'urampa', 'ubugingo'],
  ['imitwaro', 'yari', 'indemereye', 'warayintuye'],
  ['NDAGUSHIMAA']
];

const randomIndex = Math.floor(Math.random() * wordSets.length);
const words = wordSets[randomIndex];

function loadWords() {
  wordDisplay.innerHTML = '';
  wordInput.value = '';
  words.forEach((word) => {
    const span = document.createElement('span');
    span.innerText = word + ' ';
    wordDisplay.appendChild(span);
  });
}

wordInput.addEventListener('input', () => {
  const inputWords = wordInput.value.trim().split(' ');
  const spans = wordDisplay.querySelectorAll('span');

  inputWords.forEach((word, i) => {
    if (!spans[i]) return;
    spans[i].className = word === words[i] ? 'correct' : 'incorrect';
  });

  for (let i = inputWords.length; i < spans.length; i++) {
    spans[i].className = '';
  }
});

function checkWords() {
  const inputWords = wordInput.value.trim().split(' ');
  let score = 0;

  inputWords.forEach((word, i) => {
    if (word === words[i]) {
      score++;
    }
  });

  results.innerHTML = `Score: ${score} / ${words.length}`;
}

fini.addEventListener('click', () => {
  checkWords();
});

loadWords();
