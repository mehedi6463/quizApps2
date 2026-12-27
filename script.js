//section varriable
let mainSection = document.querySelector('.main');
let popupInfo = document.querySelector('.popup-info');
let quizSection = document.querySelector('.quiz-section')

//button varriable
let startBtn = document.querySelector('.start-btn');
let continueBtn = document.querySelector('.continue-btn');
let exitBtn = document.querySelector('.exit-btn');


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

}