const controlBtn = document.getElementById('control-btn');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlink and Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which Tag is used for Javascript?",
        options: ["<js>", "<javascript>", "<script>"],
        answer: "<script>"
    },
    {
        question: "What does CSS Stand for?",
        options: ["Cascading Style Sheet", "Computer Style Sheet", "Creative Style System"],
        answer: "Cascading Style Sheet"
    }
];

let currentQuestionIndex = -1; // -1 means quiz not started
let score = 0;

// Control button click (Start / Next)
controlBtn.addEventListener('click', () => {
    // If quiz not started
    if (currentQuestionIndex === -1) {
        currentQuestionIndex = 0;
        score = 0;
        controlBtn.textContent = "Next"; // change button text to Next
        showQuestion();
    } else {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showScore();
        }
    }
});

function showQuestion() {
    let currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = "";

    currentQuestion.options.forEach(option => {
        let btn = document.createElement('button');
        btn.textContent = option;
        btn.classList.add('option-btn');

        btn.addEventListener("click", () => {
            // Highlight correct + wrong
            Array.from(optionsEl.children).forEach(b => {
                if (b.textContent === currentQuestion.answer) {
                    b.style.backgroundColor = "lightgreen";
                } else if (b === btn && option !== currentQuestion.answer) {
                    b.style.backgroundColor = "lightcoral";
                }
                b.disabled = true;
            });

            if (option === currentQuestion.answer) score++;
        });

        optionsEl.appendChild(btn);
    });
}

function showScore() {
    questionEl.textContent = `Quiz Finished! 🎉`;
    optionsEl.innerHTML = `<p>Your Score: ${score} / ${questions.length}</p>`;
    controlBtn.textContent = "Restart Quiz";
    controlBtn.addEventListener('click', restartQuiz, { once: true }); // restart only once
}

function restartQuiz() {
    currentQuestionIndex = -1;
    score = 0;
    questionEl.textContent = "";
    optionsEl.innerHTML = "";
    controlBtn.textContent = "Start Quiz";
}
