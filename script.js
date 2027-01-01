//button varriable
let startBtn = document.querySelector('.start-btn');
let continueBtn = document.querySelector('.continue-btn');
let exitBtn = document.querySelector('.exit-btn');
let nextBtn = document.querySelector('.next-btn');
let submitBtn =document.querySelector('submit-btn');


//section varriable
let mainSection = document.querySelector('.main');
let popupInfo = document.querySelector('.popup-info');
let quizSection = document.querySelector('.quiz-section');
let quizBox = document.querySelector('.quiz-box');
let questionText = document.querySelector('.question-text');
let optionList = document.querySelector('.option-list');
let questionProgress = document.querySelector('.question-progress');
let scoreDisplay = document.querySelector('.header-score');

// start btn open popup
startBtn.onclick = () => {
    popupInfo.classList.add('active');
    mainSection.classList.add('active');
}

//exit btn remove popup
exitBtn.onclick = () => {
    popupInfo.classList.remove('active');
    mainSection.classList.remove('active');
    // quizSection.classList.remove('active');
}

//quiz continue btn
continueBtn.onclick =() =>{
    quizSection.classList.add('active');
    popupInfo.classList.remove('active');
    mainSection.classList.remove('active');
    quizBox.classList.add('active');

    showQuestion(0);
    questionNumber(1);
}
//next button
let questionCount = 0;
let questionNumb = 1;

nextBtn.onclick = () => {
    if (questionCount < questions.length -1) {
        questionCount ++;
        showQuestion(questionCount);
        
        questionNumb++;
        questionNumber(questionNumb);

    }else{
        console.log('done')
    }

}


//getting question and option from array
function showQuestion(index) {
    questionText.textContent = `${questions[index].id}. ${questions[index].question}`;

    let optionTag =`
    <div class="option"><span>${questions[index].options[0]}</span></div>
    <div class="option"><span>${questions[index].options[1]}</span></div>
    <div class="option"><span>${questions[index].options[2]}</span></div>
    <div class="option"><span>${questions[index].options[3]}</span></div>
    `
   optionList.innerHTML = optionTag;

   //selecting option onclick
    const option = optionList.querySelectorAll('.option');
    for (let i = 0; i < option.length; i++) {
        option[i].setAttribute('onclick', 'optionSelected(this)');
    }

}
//answer checking
function optionSelected(answer) {
    let userAns = answer.textContent.trim()[0];
    let correctAns = questions[questionCount].answer;
    let allOptions = optionList.children.length;

    if (userAns === correctAns) {
        console.log('correct answer');
        answer.classList.add('correct');

    }else{
        // console.log('wrong answer');
        answer.classList.add('incorrect');

        //if answer is incorrect then automatically selected the correct answer
        for (let i = 0; i < allOptions; i++) {
            if (optionList.children[i].textContent.trim()[0] === correctAns) {
                optionList.children[i].classList.add('correct');
            }
        }
    }
    

    //if user selected answer then disabled all options
    for (let i = 0; i < allOptions; i++) {
        optionList.children[i].classList.add('disabled');
    }
}

//question count
function questionNumber(p) {
    const questionTotal = document.querySelector('.question-total');
    questionTotal.textContent =`${p} of ${questions.length} Questions`;
}