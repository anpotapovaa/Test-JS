const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionContainer = document.getElementById('question-container');
const answerButtons = document.getElementById('answer-buttons');
const resultContainer = document.getElementById('result');

let currentQuestionIndex = 0; //указывает на каком вопросе мы сейчас
let score = 0;//считает правильные ответы

const bestScoreDisplay = document.getElementById('best-score');
const savedBest = localStorage.getItem('bestScore');
if (savedBest !== null) {
    bestScoreDisplay.textContent = `Лучший результат: ${savedBest} баллов`;
}


const timerDisplay = document.getElementById('timer');
let timeLeft = 10;
let timer;

function startTimer() {
    clearInterval(timer); // сбрасываем старый таймер, если он был
    timeLeft = 10;
    document.getElementById("timer").textContent = `Осталось времени: ${timeLeft} сек`;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = `Осталось времени: ${timeLeft} сек`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            showAnswer(false); // считаем, что ответ неправильный
        }
    }, 1000);
}

const questions = [ //сначала задаём вопросы, потом при помощи correct присваиваем значени true или false, в зависимости от правильности ответов.
    {
        question: "Что такое переменная в JavaScript?",
        answers: [
            { text: "Контейнер для хранения данных", correct: true },
            { text: "Функция", correct: false },
            { text: "Тип данных", correct: false }
        ]
    },
    {
        question: "Какой метод добавляет элемент в конец массива?",
        answers: [
            { text: "pop()", correct: false },
            { text: "shift()", correct: false },
            { text: "push()", correct: true },
        ]
    },
    {
        question: "Как объявить функцию в JS?",
        answers: [
            { text: "func myFunc {}", correct: false },
            { text: "function myFunc() {}", correct: true },
            { text: "function = myFunc()", correct: false }
        ]
    },
    {
        question: "Какое значение вернет следующий код? console.log(typeof null);",
        answers: [
            { text: "null", correct: false },
            { text: "object", correct: true },
            { text: "underfined", correct: false }
        ]
    },
    {
        question: "Что выведет следующий код? console.log(2 + '2');",
        answers: [
            { text: "4", correct: false },
            { text: "NaN", correct: false },
            { text: "22", correct: true }
        ]
    },
    {
        question: "Какого ключевого слова не существует в JavaScript для объявления переменной?",
        answers: [
            { text: "set", correct: true },
            { text: "let", correct: false },
            { text: "const", correct: false }
        ]
    },
    {
        question: "Какой оператор используется для присваивания значений?",
        answers: [
            { text: "!==", correct: false },
            { text: "=", correct: true },
            { text: "===", correct: false }
        ]
    },
    {
        question: "Что из перечисленного не является типом по typeof?",
        answers: [
            { text: "function", correct: false },
            { text: "symbol", correct: false },
            { text: "array", correct: true }
        ]
    }
];

startBtn.addEventListener('click', startQuiz);//обработчики события на кнопке перезапуска и запуска
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    startBtn.style.display = 'none';
    currentQuestionIndex = 0;
    score = 0;
    questionContainer.style.display = 'block';
    resultContainer.innerText = '';
    restartBtn.style.display = 'none';
    showQuestion();
}

function showQuestion() {
    clearAnswers();
    clearInterval(timer);

    const question = questions[currentQuestionIndex];
    questionContainer.innerText = question.question;

    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(answer.correct, button));
        answerButtons.appendChild(button);
    });

    startTimer();
}


function clearAnswers() {
    answerButtons.innerHTML = '';
}

function selectAnswer(correct, selectedButton) {
    clearInterval(timer); // Остановить таймер

    const buttons = answerButtons.querySelectorAll('button');

    buttons.forEach(button => {
        const isCorrect = button.textContent === questions[currentQuestionIndex].answers.find(a => a.correct).text;
        if (isCorrect) {
            button.classList.add('correct');
        } else if (button === selectedButton && !correct) {
            button.classList.add('incorrect');
        }
        button.classList.add('disabled');
    });

    if (correct) score++;

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            endQuiz();
        }
    }, 1000);
}


function endQuiz() {
    questionContainer.innerText = '';
    clearAnswers();
    resultContainer.innerText = `Ваш результат: ${score} из ${questions.length}`;
    restartBtn.style.display = 'inline-block';
    const best = localStorage.getItem('bestScore');
    if (best === null || score > Number(best)) {
        localStorage.setItem('bestScore', score);
        bestScoreDisplay.textContent = `Новый лучший результат: ${score} баллов`;
    }

}

function restartQuiz() {
    startQuiz();
}
