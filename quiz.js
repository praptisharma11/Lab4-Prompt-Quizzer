
/*
   QUIZVERSE - WEB DEV I LAB 04
   Prompt Quizzer - A Quiz Game
===================================== */

// 1. Store questions and answers in an array

const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is commonly used to add interactivity to web pages?",
        answer: "javascript"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    }
];

// 2. Function to run the quiz

function runQuiz() {

    // Initialize score
    let score = 0;

    const result = document.getElementById("result");
    const startButton = document.getElementById("startQuiz");

    // Reset the result
    result.textContent = "Your quiz is in progress...";

    startButton.disabled = true;
    startButton.textContent = "Quiz Running...";

    // 3. Loop through all questions

    for (let i = 0; i < quizQuestions.length; i++) {

        // 4. Take user input using prompt()

        let userAnswer = prompt(
            "Question " + (i + 1) + " of " +
            quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        // Handle Cancel
        if (userAnswer === null) {

            alert("Quiz cancelled! You can try again.");

            result.textContent =
                "Quiz cancelled. Click Start Quiz to try again.";

            startButton.disabled = false;
            startButton.innerHTML = 'Start Quiz <span>→</span>';

            return;
        }

        // 5. Normalize the input

        userAnswer = userAnswer.toLowerCase().trim();

        // 6. Check the answer

        if (
            userAnswer ===
            quizQuestions[i].answer.toLowerCase().trim()
        ) {

            score++;

            // 7. Correct answer feedback

            alert("Correct! Great job!");

        } else {

            // 8. Incorrect answer feedback

            alert(
                "Wrong answer!\n\n" +
                "Correct answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score

    const finalMessage =
        "Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length;

    alert(finalMessage);

    // Display result on the webpage too

    result.textContent =
        "🎉 " + finalMessage;

    console.log(finalMessage);

    // Enable restart

    startButton.disabled = false;
    startButton.innerHTML = 'Play Again <span>↻</span>';
}

// 10. Connect Start Quiz button with runQuiz()

document
    .getElementById("startQuiz")
    .addEventListener("click", runQuiz);

