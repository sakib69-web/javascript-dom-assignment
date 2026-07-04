/**
 * Click Sound
const clickSound = new Audio("click.mp3");

function playSound(){
    clickSound.currentTime = 0;
    clickSound.play();
}

function randomColor(){
    const letters = "0123456789ABCDEF";
    let color = "#";

    for(let i=0;i<6;i++){
        color += letters[Math.floor(Math.random()*16)];
    }

    return color;
}

function changeColor(){

    const color = randomColor();

    document.body.style.background = color;

    document.getElementById("colorBox").style.background = color;

    document.getElementById("colorCode").textContent = color;

    playSound();

} */


// Click Sound
const clickSound = new Audio("click.wav");

const button = document.getElementById("changeBtn");

button.addEventListener("click", () => {

    clickSound.currentTime = 0;
    clickSound.play();

    changeColor();

});

function randomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

function changeColor() {
    const color = randomColor();

    document.body.style.backgroundColor = color;
    document.getElementById("colorBox").style.backgroundColor = color;
    document.getElementById("colorCode").textContent = color;
}