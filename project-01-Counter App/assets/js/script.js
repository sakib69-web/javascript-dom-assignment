let count = 0;
const counter = document.getElementById("count");

// Click Sound
const clickSound = new Audio("click.wav");

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

function updateCounter() {
    counter.textContent = count;
}

function increment() {
    count++;
    updateCounter();
    playSound();
}

function decrement() {
    if (count > 0) {
        count--;
        updateCounter();
    }
    playSound();
}

function resetCounter() {
    count = 0;
    updateCounter();
    playSound();
}