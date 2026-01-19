// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  runningQuestionIndex = 0;
  score = 0;

  hide(dom_start);
  show(dom_quiz);
  
  renderQuestion(runningQuestionIndex)
}

function renderQuestion(questionIndex) {
  // Render the current question on the quiz view
  let question = questions[questionIndex];
  dom_question.innerHTML= question.title;
  dom_choiceA.innerHTML = question.choiceA;
  dom_choiceB.innerHTML = question.choiceB;
  dom_choiceC.innerHTML = question.choiceC;
  dom_choiceD.innerHTML = question.choiceD;

  questionProgress(runningQuestionIndex);

}

function questionProgress(questionIndex){
  const progressPercent = ((questionIndex + 1)/ questions.length)*100;
  const progressBar = document.getElementById("progressBar");
  progressBar.style.width = progressPercent + "%";
}

function onPlayerSubmit(answered) {
  // Update the score, display the next question or the score view
  let question = questions[runningQuestionIndex];
  if (answered == question.correct){
    score += 100 / questions.length;
  }
  runningQuestionIndex++;
  if (runningQuestionIndex < questions.length){
    renderQuestion(runningQuestionIndex);
  }else{
    renderScore();
  }
}

function renderScore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  hide(dom_quiz);
  show(dom_score);
  
  dom_score.innerHTML = "";
  const showScore = document.createElement("h2");
  const emoji = document.createElement("img");
  if (score < 20){
    emoji.src = "../../img/20p.png";
  }else if (score > 20 && score < 40){
    emoji.src = "../../img/40p.png";
  }else if (score > 40 && score <60){
    emoji.src = "../../img/60p.png";
  }else if (score > 60 && score <80){
    emoji.src = "../../img/80p.webp";
  }else{
    emoji.src = "../../img/100p.jpg";
  }
  emoji.style.borderRadius = "50%";
  emoji.width = 250;
  showScore.textContent = `Your score: ${Math.round(score)}`
  dom_score.appendChild(emoji);
  dom_score.appendChild(showScore);
}


// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);

