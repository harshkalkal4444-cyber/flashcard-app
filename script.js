let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML is used to create webpages."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used for styling webpages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript adds functionality to webpages."
    }
];

let currentCard = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");

const showBtn = document.getElementById("showBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

const newQuestion = document.getElementById("newQuestion");
const newAnswer = document.getElementById("newAnswer");

function displayCard() {
    question.textContent = flashcards[currentCard].question;
    answer.textContent = flashcards[currentCard].answer;

    answer.classList.add("hidden");
    showBtn.textContent = "Show Answer";
}

displayCard();

showBtn.addEventListener("click", () => {

    if (answer.classList.contains("hidden")) {
        answer.classList.remove("hidden");
        showBtn.textContent = "Hide Answer";
    } else {
        answer.classList.add("hidden");
        showBtn.textContent = "Show Answer";
    }

});

nextBtn.addEventListener("click", () => {

    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();

});

prevBtn.addEventListener("click", () => {

    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();

});

addBtn.addEventListener("click", () => {

    const q = newQuestion.value;
    const a = newAnswer.value;

    if (q === "" || a === "") {
        alert("Please fill both fields");
        return;
    }

    flashcards.push({
        question: q,
        answer: a
    });

    newQuestion.value = "";
    newAnswer.value = "";

    alert("Flashcard Added!");

});

editBtn.addEventListener("click", () => {

    const updatedQuestion = prompt(
        "Edit Question:",
        flashcards[currentCard].question
    );

    const updatedAnswer = prompt(
        "Edit Answer:",
        flashcards[currentCard].answer
    );

    if (updatedQuestion && updatedAnswer) {

        flashcards[currentCard].question = updatedQuestion;
        flashcards[currentCard].answer = updatedAnswer;

        displayCard();

        alert("Flashcard Updated!");
    }

});

deleteBtn.addEventListener("click", () => {

    flashcards.splice(currentCard, 1);

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    if (flashcards.length === 0) {

        flashcards.push({
            question: "No Flashcards Left",
            answer: "Please Add New Flashcards"
        });

    }

    displayCard();

});