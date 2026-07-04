const dob=document.getElementById("dob");
const result=document.getElementById("result");
const button=document.getElementById("calculateBtn");

const clickSound=new Audio("click.mp3");

button.addEventListener("click",()=>{

clickSound.currentTime=0;
clickSound.play();

if(dob.value===""){
result.className="show error";
result.innerHTML="⚠ Please select your Date of Birth.";
return;
}

const birthDate=new Date(dob.value);
const today=new Date();

if(birthDate>today){
result.className="show error";
result.innerHTML="⚠ Date of Birth cannot be in the future.";
return;
}

let years=today.getFullYear()-birthDate.getFullYear();
let months=today.getMonth()-birthDate.getMonth();
let days=today.getDate()-birthDate.getDate();

if(days<0){
months--;
const lastMonthDays=new Date(
today.getFullYear(),
today.getMonth(),
0
).getDate();

days+=lastMonthDays;
}

if(months<0){
years--;
months+=12;
}

// Happy Birthday
if(
today.getDate()===birthDate.getDate() &&
today.getMonth()===birthDate.getMonth()
){

result.className="show";

result.innerHTML=`
<h2>🎉 Happy Birthday!</h2>

<div class="age">
${years} Years,
${months} Months,
${days} Days
</div>

<p> Have a wonderful day!</p>
`;

return;
}

// Next Birthday
let nextBirthday=new Date(
today.getFullYear(),
birthDate.getMonth(),
birthDate.getDate()
);

if(nextBirthday<today){
nextBirthday.setFullYear(today.getFullYear()+1);
}

const oneDay=1000*60*60*24;

const daysLeft=Math.ceil(
(nextBirthday-today)/oneDay
);

result.className="show";

result.innerHTML=`

<div class="age">

Your Age is

<br><br>

${years} Years,
${months} Months,
${days} Days

</div>

<div class="next">

Next Birthday in
<b>${daysLeft}</b> Days

</div>

`;

});