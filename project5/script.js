document.addEventListener("DOMContentLoaded", () => {
  const startbtn = document.getElementById("start-btn");
  const nextbtn = document.getElementById("next-btn");
  const restartbtn = document.getElementById("restart-btn");

  const questioncontainer = document.getElementById("question-container");
  const questiontext = document.getElementById("question-text");
  const choicelist = document.getElementById("choices-list");
  const resultcontainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote 'Hamlet'?",
      choices: [
        "Charles Dickens",
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
      ],
      answer: "William Shakespeare",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  startbtn.addEventListener("click", startQuiz);
  nextbtn.addEventListener("click", ()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showresult();
    }

  });

  restartbtn.addEventListener('click',()=>{
    currentQuestionIndex=0;
    score=0;
    resultcontainer.classList.add("hidden");
    startQuiz();

  })
  

  function startQuiz() {
    startbtn.classList.add("hidden");
    resultcontainer.classList.add("hidden");
    questioncontainer.classList.remove("hidden");
    showQuestion();
  }

  function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questiontext.textContent = currentQuestion.question;
    choicelist.innerHTML = "";
    nextbtn.classList.add("hidden");

    currentQuestion.choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(choice));
      choicelist.appendChild(li);
    });
  }
  function selectAnswer(choice){
    const correctAnswer=questions[coreectAnswer].answer;
    if(choice=== correctAnswer){
        score++
    }
    nextbtn.classList.remove("hidden");
  }


  function showresult(){
    questioncontainer.classList.add('hidden');
    resultcontainer.classList.remove("hidden");
    scoreDisplay.textContent=`${score} out of ${questions.length}`
  }

 

 
});
