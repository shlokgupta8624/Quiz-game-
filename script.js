const nextButton = document.getElementById("next-btn");
const questionbox = document.getElementById("question");
const choicesbox = document.getElementById("choices");
const scorecade = document.getElementById("scorecade");
const quizContainer = document.querySelector(".quiz-container");
const resetButton = document.querySelector(".resetbtn")
const removebtn = document.querySelector(".reset");

let currentQuestionIndex = 0;
let score = 0;

const quiz = [
    {
        question: "Q1. What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Q2. Who wrote 'To Kill a Mockingbird'?",
        options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"],
        answer: "Harper Lee"
    },
    {
        question: "Q3. What is the chemical symbol for water?",
        options: ["H2O", "CO2", "O2", "NaCl"],
        answer: "H2O"
    },
    {
        question: "Q4. Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: "Mars"
    },
    {
        question: "Q5. What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Q6. Which of these is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Flask"],
        answer: "Flask"
    },
    {
        question: "Q7. What year was JavaScript first released?",
        options: ["1990", "1995", "2000", "2005"],
        answer: "1995"
    },
    {
        question: "Q8. Which programming language is known as the 'language of the web'?",
        options: ["Python", "JavaScript", "Java", "C++"],
        answer: "JavaScript"
    },
    {
        question: "Q9. What is the largest mammal in the world?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Great White Shark"],
        answer: "Blue Whale"
    },
    {
        question: "Q10. Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
        answer: "Leonardo da Vinci"
    }
];



const showNextQuestion = () => {
    if (currentQuestionIndex >= quiz.length) {
        console.log("End of quiz");
        const finalbtn = document.createElement("button");
        finalbtn.textContent = "Finish Quiz";
        finalbtn.classList.add("final-btn");
        quizContainer.appendChild(finalbtn);
        showScore();

        console.log(finalbtn);
        finalbtn.addEventListener("click", () => {
            window.location.href = "page3.html"; 
        });
        
    }
   
    

    const questionContainer = quiz[currentQuestionIndex];
    questionbox.textContent = questionContainer.question;
    choicesbox.textContent = ""; 
    console.log(questionContainer.question);
    questionContainer.options.forEach((currentChoice) => {
        const choice = document.createElement("div");
        choice.classList.add("choice");
        choice.textContent = currentChoice;
        choicesbox.appendChild(choice);

        choice.addEventListener("click", () => {
            const allChoices = document.querySelectorAll(".choice");
            allChoices.forEach(c => c.classList.remove("selected"));
            choice.classList.add("selected");
        });
    });
};

const checkAnswer = () => {
    const selectedChoice = document.querySelector(".choice.selected");
    if (!selectedChoice) {
        alert("Please select an answer before proceeding.");
        return; 
    }

    if (selectedChoice.textContent === quiz[currentQuestionIndex].answer) {
        score++;
    } 
};

const showScore = () => {
    scorecade.textContent = `Your score is ${score} out of ${quiz.length}`;
    
};

showNextQuestion();

nextButton.addEventListener("click", () => {
    checkAnswer(); 
    currentQuestionIndex++;
    showNextQuestion(); 
});

if (resetButton) {
    resetButton.addEventListener("click", () => {
        currentQuestionIndex = 0;
        score = 0;
        scorecade.textContent = "";
        showNextQuestion(); 
    });
}















