
        const questionEl = document.getElementById('question');
        const optionsEl = document.getElementById('options');
        const nextBtn = document.getElementById('next-btn');

        // Questions Array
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

        let currentQuestionIndex = 0;
        let score = 0;

        function showQuestion() {
            let currentQuestion = questions[currentQuestionIndex];
            questionEl.textContent = currentQuestion.question;
            optionsEl.innerHTML = "";

            currentQuestion.options.forEach(option => {
                let btn = document.createElement('button');
                btn.textContent = option;
                btn.classList.add('option-btn');

                btn.addEventListener("click", () => {
                    // Check answer
                    if (option === currentQuestion.answer) {
                        score++;
                        btn.style.backgroundColor = "lightgreen";
                    } else {
                        btn.style.backgroundColor = "lightcoral";
                    }

        //             // Highlight correct answer
                    Array.from(optionsEl.children).forEach(b => {
                        if (b.textContent === currentQuestion.answer) {
                            b.style.backgroundColor = "lightgreen";
                        }
                        b.disabled = true;
                    });
                });

                optionsEl.appendChild(btn);
            });
        }

    