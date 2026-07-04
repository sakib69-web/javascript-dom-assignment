const textarea=document.getElementById("text");
const charCount=document.getElementById("charCount");
const wordCount=document.getElementById("wordCount");
const clearBtn=document.getElementById("clearBtn");

// Click Sound
const clickSound=new Audio("click.wav");

// Live Counter
textarea.addEventListener("input",()=>{

charCount.textContent=textarea.value.length;

const words=textarea.value
.trim()
.split(/\s+/)
.filter(word=>word.length>0);

wordCount.textContent=words.length;

});

// Clear Button
clearBtn.addEventListener("click",()=>{

clickSound.currentTime=0;
clickSound.play();

textarea.classList.add("fade-out");

setTimeout(()=>{

textarea.value="";
charCount.textContent=0;
wordCount.textContent=0;

textarea.classList.remove("fade-out");
textarea.classList.add("fade-in");

setTimeout(()=>{
textarea.classList.remove("fade-in");
},300);

},300);

});
