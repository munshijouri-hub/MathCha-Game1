// The answer key and page mapping below were confirmed by the project owner.
const questions = [
  { id: 1, image: "MathCha-page-04.png", choices: ["5/8", "3/7", "3/5", "4/8"], correctAnswer: "5/8" },
  { id: 2, image: "MathCha-page-05.png", choices: ["3/4", "2/6", "5/9", "4/6"], correctAnswer: "4/6" },
  { id: 3, image: "MathCha-page-06.png", choices: ["4/6", "3/5", "2/3", "5/6"], correctAnswer: "2/3" },
  { id: 4, image: "MathCha-page-08.png", choices: ["2/6", "2/4", "3/7", "4/8"], correctAnswer: "2/4" },
  { id: 5, image: "MathCha-page-07.png", choices: ["3/4", "1/4", "4/7", "1/5"], correctAnswer: "1/5" },
  { id: 6, image: "MathCha-page-09.png", choices: ["2/6", "3/5", "3/7", "4/7"], correctAnswer: "3/5" }
];

const MAX_ATTEMPTS = 2;
const screen = document.querySelector("#screen");
let activeQuestion = null;
let attempts = 0;
let locked = false;

function image(name, alt, className = "") {
  return `<img class="reference-art ${className}" src="${name}" alt="${alt}" draggable="false">`;
}

function renderCover() {
  activeQuestion = null;
  screen.innerHTML = `<div class="cover-wrap">
    ${image("MathCha-page-01.png", "MathCha – Sip. Solve. Socialize. Spot the Mistake cover")}
    <button class="primary-action cover-action" data-action="instructions">ابدئي اللعب <span aria-hidden="true">✿</span></button>
  </div>`;
}

function renderInstructions() {
  activeQuestion = null;
  screen.innerHTML = `<div class="instructions-wrap">
    ${image("MathCha-page-02.png", "Game instructions: find the wrong fraction")}
    <nav class="nav-row" aria-label="التنقل بين الصفحات">
      <button class="secondary-action" data-action="cover">رجوع</button>
      <button class="primary-action" data-action="numbers">اختاري رقمًا <span aria-hidden="true">✿</span></button>
    </nav>
  </div>`;
}

function renderNumbers() {
  activeQuestion = null;
  screen.innerHTML = `<div class="numbers-wrap">
    ${image("MathCha-page-03.png", "اختاري سؤالًا من الأرقام 1 إلى 6")}
    <div class="number-hotspots" role="group" aria-label="اختيار سؤال">
      ${questions.map(question => `<button class="number-hit" data-question="${question.id}" aria-label="السؤال ${question.id}"></button>`).join("")}
    </div>
  </div>
  <button class="secondary-action under-art" data-action="instructions">رجوع للتعليمات</button>`;
}

function renderQuestion(question) {
  activeQuestion = question;
  attempts = 0;
  locked = false;

  screen.innerHTML = `<div class="question-wrap">
    <header class="question-toolbar">
      <span class="question-number">السؤال ${question.id} / 6</span>
      <button class="menu-action" data-action="numbers"><span class="matcha-icon" aria-hidden="true">🍵</span>قائمة الأرقام</button>
    </header>
    ${image(question.image, `السؤال الأصلي ${question.id}`, "question-art")}
    <div class="choice-list" role="group" aria-label="اختيارات الإجابة">
      ${question.choices.map((choice, index) => `<button class="choice" data-choice="${choice}" aria-label="الخيار ${index + 1}: ${choice}"><span class="choice-letter">${String.fromCharCode(65 + index)}</span><span class="fraction">${choice}</span></button>`).join("")}
    </div>
    <p id="feedback" class="feedback" role="status" aria-live="assertive"></p>
    <p id="attempts" class="attempts" aria-live="polite">المحاولات: 0 من ${MAX_ATTEMPTS}</p>
  </div>`;
}

function selectChoice(button) {
  if (!activeQuestion || locked || button.disabled) return;

  attempts += 1;
  document.querySelector("#attempts").textContent = `المحاولات: ${attempts} من ${MAX_ATTEMPTS}`;
  const feedback = document.querySelector("#feedback");

  if (button.dataset.choice === activeQuestion.correctAnswer) {
    locked = true;
    feedback.textContent = "Correct!";
    feedback.className = "feedback success";
    button.classList.add("is-correct");
    document.querySelectorAll(".choice").forEach(choice => { choice.disabled = true; });
    return;
  }

  button.disabled = true;
  button.classList.add("is-wrong");
  feedback.textContent = "Wrong! Try again.";
  feedback.className = "feedback try-again";

  if (attempts >= MAX_ATTEMPTS) {
    locked = true;
    document.querySelectorAll(".choice").forEach(choice => { choice.disabled = true; });
  }
}

screen.addEventListener("click", event => {
  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget) {
    switch (actionTarget.dataset.action) {
      case "cover": renderCover(); break;
      case "instructions": renderInstructions(); break;
      case "numbers": renderNumbers(); break;
    }
    return;
  }

  const questionTarget = event.target.closest("[data-question]");
  if (questionTarget) {
    const question = questions.find(item => item.id === Number(questionTarget.dataset.question));
    if (question) renderQuestion(question);
    return;
  }

  const choice = event.target.closest("[data-choice]");
  if (choice) selectChoice(choice);
});

renderCover();
