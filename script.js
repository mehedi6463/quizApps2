let startBtn = document.querySelector('.start-btn');
let continueBtn = document.querySelector('.continue-btn');
let exitBtn = document.querySelector('.exit-btn');
let popupInfo = document.querySelector('.popup-info');

startBtn.onclick = () => {
    popupInfo.classList.add('active');
}
exitBtn.onclick = () => {
    popupInfo.classList.add('inactive');
}