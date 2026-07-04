// Click Sound
const clickSound = new Audio("click.wav");

// Quotes Array
const quotes = [
{
text: "The best way to get started is to quit talking and begin doing.",
author: "Walt Disney"
},
{
text: "Don’t let yesterday take up too much of today.",
author: "Will Rogers"
},
{
text: "It’s not whether you get knocked down, it’s whether you get up.",
author: "Vince Lombardi"
},
{
text: "If you are working on something exciting, it will keep you motivated.",
author: "Steve Jobs"
},
{
text: "Success is not in what you have, but who you are.",
author: "Bo Bennett"
},
{
text: "The only way to do great work is to love what you do.",
author: "Steve Jobs"
},
{
text: "In the middle of difficulty lies opportunity.",
author: "Albert Einstein"
},
{
text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
author: "Winston Churchill"
},
{
text: "The future belongs to those who believe in the beauty of their dreams.",
author: "Eleanor Roosevelt"
},
{
text: "It does not matter how slowly you go as long as you do not stop.",
author: "Confucius"
},
{
text: "The only impossible journey is the one you never begin.",
author: "Tony Robbins"
},
{
text: "Innovation distinguishes between a leader and a follower.",
author: "Steve Jobs"
},
{
text: "Life is what happens when you're busy making other plans.",
author: "John Lennon"
}
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const btn = document.getElementById("btn");
const box = document.getElementById("quoteBox");

btn.addEventListener("click", () => {

clickSound.currentTime = 0;
clickSound.play();

// Fade effect
box.classList.add("fade");

setTimeout(() => {

const randomIndex = Math.floor(Math.random() * quotes.length);

quoteEl.textContent = `"${quotes[randomIndex].text}"`;
authorEl.textContent = `— ${quotes[randomIndex].author}`;

box.classList.remove("fade");
box.classList.add("show");

}, 300);

});