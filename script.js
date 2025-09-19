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
    question: "Which Tag is used for Javascript",
    options: ["<js>", "<javascript>", "<script>"],
    answer: "<script>"
  },
  {
    question: "What does CSS Stand for?",
    options: ["Cascading Style Sheet", "Computer Style Sheet", "Creative Style System"],
    answer: "Cascading Style Sheet"
  }
];
console.log(questions);