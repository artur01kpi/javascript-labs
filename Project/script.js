const QUESTIONS = [
  { key: "who", label: "Хто?" },
  { key: "withWhom", label: "З ким?" },
  { key: "where", label: "Де?" },
  { key: "when", label: "Коли?" },
  { key: "whatDid", label: "Що робили?" },
  { key: "why", label: "Чому вони це робили?" },
  { key: "ending", label: "Чим все закінчилося?" },
  { key: "title", label: "Назва цієї історії?" }
];

let currentIndex = 0;
const answers = {};

const el = {
  progressBadge: document.getElementById("progress-badge"),
  questionScreen: document.getElementById("question-screen"),
  questionLabel: document.getElementById("question-label"),
  answerInput: document.getElementById("answer-input"),
  errorText: document.getElementById("error-text"),
  backBtn: document.getElementById("back-btn"),
  nextBtn: document.getElementById("next-btn"),
  resultScreen: document.getElementById("result-screen"),
  storyTitle: document.getElementById("story-title"),
  storySentence: document.getElementById("story-sentence"),
  restartBtn: document.getElementById("restart-btn")
};

function renderStep() {
  const item = QUESTIONS[currentIndex];
  el.progressBadge.textContent = `Питання ${currentIndex + 1} з ${QUESTIONS.length}`;
  el.questionLabel.textContent = item.label;
  el.answerInput.value = answers[item.key] || "";
  el.errorText.classList.add("hidden");

  el.backBtn.disabled = currentIndex === 0;
  el.nextBtn.textContent =
    currentIndex === QUESTIONS.length - 1 ? "Отримати речення" : "Далі";

  el.answerInput.focus();
}

function buildSentence(data) {
  const who = data.who || "хтось";
  const withWhom = data.withWhom || "незнайомцем";
  const where = data.where || "десь";
  const when = data.when || "колись";
  const whatDid = data.whatDid || "щось робили";
  const why = data.why || "без причини";
  const ending = data.ending || "усе несподівано завершилося";

  return `${who} разом із ${withWhom} у місці «${where}» ${when} ${whatDid}, тому що ${why}. У підсумку ${ending}.`;
}

function showResult() {
  el.questionScreen.classList.add("hidden");
  el.resultScreen.classList.remove("hidden");
  el.progressBadge.textContent = "Готово";

  el.storyTitle.textContent = answers.title || "Історія без назви";
  el.storySentence.textContent = buildSentence(answers);
}

function handleNext() {
  const value = el.answerInput.value.trim();
  if (!value) {
    el.errorText.classList.remove("hidden");
    el.answerInput.focus();
    return;
  }

  const currentKey = QUESTIONS[currentIndex].key;
  answers[currentKey] = value;

  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    renderStep();
  } else {
    showResult();
  }
}

function handleBack() {
  if (currentIndex === 0) return;
  const currentKey = QUESTIONS[currentIndex].key;
  answers[currentKey] = el.answerInput.value.trim();
  currentIndex--;
  renderStep();
}

function restartGame() {
  currentIndex = 0;
  for (const key of Object.keys(answers)) {
    delete answers[key];
  }
  el.resultScreen.classList.add("hidden");
  el.questionScreen.classList.remove("hidden");
  renderStep();
}

el.nextBtn.addEventListener("click", handleNext);
el.backBtn.addEventListener("click", handleBack);
el.restartBtn.addEventListener("click", restartGame);

el.answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    handleNext();
  }
});

renderStep();