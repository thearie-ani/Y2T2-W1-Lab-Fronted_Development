const questionList = document.getElementById("questionList");
const modal = document.getElementById("modal");
const addBtn = document.getElementById("addQbtn");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const titleInput = document.getElementById("questionTitle");
const answerA = document.getElementById("A");
const answerB = document.getElementById("B");
const answerC = document.getElementById("C");
const answerD = document.getElementById("D");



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

let editIndex = null;

function renderQuestions() {
  questionList.innerHTML = "";

  questions.forEach((q, index) => {
    const li = document.createElement("li");
    li.className = "question-item";

    li.innerHTML = `
      <span>${q.title}</span>
      <div class="actions">
        <button onclick="editQuestion(${index})">✏️</button>
        <button onclick="deleteQuestion(${index})">🗑️</button>
      </div>
    `;

    questionList.appendChild(li);
  });
}

/* Open modal */
function openModal() {
  modal.classList.remove("hidden");
}

/* Close modal */
function closeModal() {
  modal.classList.add("hidden");
  titleInput.value = "";
  answerA.value = "";
  answerB.value = "";
  answerC.value = "";
  answerD.value = "";
  editIndex = null;
}

/* Add */
addBtn.onclick = () => {
  openModal();
};

/* Edit */
window.editQuestion = (index) => {
  editIndex = index;
  titleInput.value = questions[index].title;
  answerA.value = questions[index].choiceA;
  answerB.value = questions[index].choiceB;
  answerC.value = questions[index].choiceC;
  answerD.value = questions[index].choiceD;
  openModal();
};

/* Delete */
window.deleteQuestion = (index) => {
  questions.splice(index, 1);
  renderQuestions();
};

/* Save */
saveBtn.onclick = () => {
  const title = titleInput.value.trim();
  const choiceA = answerA.value.trim();
  const choiceB = answerB.value.trim();
  const choiceC = answerC.value.trim();
  const choiceD = answerD.value.trim();
  if (!title) return;

  if (editIndex === null) {
    questions.push({ title, choiceA, choiceB, choiceC, choiceD});
  } else {
    questions[editIndex].title = title;
    questions[editIndex].choiceA = choiceA;
    questions[editIndex].choiceB = choiceB;
    questions[editIndex].choiceB = choiceC;
    questions[editIndex].choiceB = choiceD;
  }

  closeModal();
  renderQuestions();
};

cancelBtn.onclick = closeModal;

renderQuestions();