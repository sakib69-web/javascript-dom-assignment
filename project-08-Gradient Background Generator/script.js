const body = document.body;

const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");

const color1Box = document.getElementById("color1Box");
const color2Box = document.getElementById("color2Box");

const cssCode = document.getElementById("cssCode");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const toast = document.getElementById("toast");

/* Random Color */

function randomColor(){

    const letters = "0123456789ABCDEF";

    let color = "#";

    for(let i=0;i<6;i++){

        color += letters[Math.floor(Math.random()*16)];

    }

    return color;

}

/* Random Direction */

function randomDirection(){

    const directions = [

        "to right",

        "to left",

        "to bottom",

        "to top",

        "45deg",

        "90deg",

        "135deg",

        "225deg"

    ];

    return directions[Math.floor(Math.random()*directions.length)];

}

/* Button Click Sound */

function playSound(){

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    const ctx = new AudioContext();

    const oscillator = ctx.createOscillator();

    const gainNode = ctx.createGain();

    oscillator.type = "triangle";

    oscillator.frequency.value = 700;

    gainNode.gain.value = 0.08;

    oscillator.connect(gainNode);

    gainNode.connect(ctx.destination);

    oscillator.start();

    oscillator.stop(ctx.currentTime + 0.08);

}

/* Generate Gradient */

function generateGradient(){

    playSound();

    const first = randomColor();

    const second = randomColor();

    const direction = randomDirection();

    body.style.background =
        `linear-gradient(${direction}, ${first}, ${second})`;

    color1.innerText = first;
    color2.innerText = second;

    color1Box.style.background = first;
    color2Box.style.background = second;

    cssCode.innerText =
`background: linear-gradient(${direction}, ${first}, ${second});`;

}

generateBtn.addEventListener("click", generateGradient);

/* Copy CSS */

copyBtn.addEventListener("click", ()=>{

    playSound();

    navigator.clipboard.writeText(cssCode.innerText);

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

});

/* Default Colors */

color1Box.style.background = "#4F46E5";
color2Box.style.background = "#EC4899";