// CLICK SOUND
function clickSound(){
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "square";
    osc.frequency.value = 650;

    osc.connect(gain);
    gain.connect(audio.destination);

    gain.gain.setValueAtTime(0.1, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.1);

    osc.start();
    osc.stop(audio.currentTime + 0.1);
}

// PASSWORD GENERATOR
function generatePassword(){

    const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}<>?";

    let length = Math.floor(Math.random() * 8) + 8; // 8–15

    let password = "";

    for(let i = 0; i < length; i++){
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById("password").value = password;
    document.getElementById("result").innerHTML = "✅ Password Generated!";
}

// COPY PASSWORD
function copyPassword(){

    let passwordField = document.getElementById("password");

    if(passwordField.value === ""){
        document.getElementById("result").innerHTML = "⚠️ Nothing to copy!";
        return;
    }

    passwordField.select();
    passwordField.setSelectionRange(0, 99999);

    navigator.clipboard.writeText(passwordField.value);

    document.getElementById("result").innerHTML = "📋 Copied to clipboard!";
}

// EVENTS
document.getElementById("generate").onclick = function(){
    clickSound();
    generatePassword();
};

document.getElementById("copy").onclick = function(){
    clickSound();
    copyPassword();
};