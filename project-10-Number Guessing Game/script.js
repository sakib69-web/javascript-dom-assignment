 (function() {
    "use strict";

    // ----- DOM refs -----
    const guessInput = document.getElementById('guessInput');
    const guessBtn = document.getElementById('guessBtn');
    const newGameBtn = document.getElementById('newGameBtn');
    const resetBtn = document.getElementById('resetBtn');
    const feedbackText = document.getElementById('feedbackText');
    const secretDisplay = document.getElementById('secretDisplay');
    const attemptSpan = document.getElementById('attemptCount');

    // ----- game state -----
    let secretNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    let gameOver = false;          // true when correct answer found

    // ----- audio context (sound) -----
    let audioCtx = null;

    function playClickSound() {
      try {
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        // short beep
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.value = 820;
        gain.gain.setValueAtTime(0.10, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.12);
      } catch (_) { /* ignore */ }
    }

    // ----- helper: update UI after guess or reset -----
    function updateUI(message, isCorrect = false, isHigh = false, isLow = false) {
      feedbackText.innerHTML = message;
      // remove all highlight classes
      feedbackText.classList.remove('highlight-correct', 'highlight-high', 'highlight-low');
      if (isCorrect) {
        feedbackText.classList.add('highlight-correct');
        secretDisplay.textContent = secretNumber;
        secretDisplay.classList.remove('hidden');
      } else if (isHigh) {
        feedbackText.classList.add('highlight-high');
      } else if (isLow) {
        feedbackText.classList.add('highlight-low');
      }
      attemptSpan.textContent = attempts;
    }

    // ----- reset game (keep same secret? or new?) -----
    function resetGame(newSecret = true) {
      if (newSecret) {
        secretNumber = Math.floor(Math.random() * 100) + 1;
      }
      attempts = 0;
      gameOver = false;
      secretDisplay.textContent = '??';
      secretDisplay.classList.add('hidden');
      guessInput.value = '';
      guessInput.disabled = false;
      guessBtn.disabled = false;
      updateUI(' New game! Enter your guess.', false, false, false);
      // play a soft sound on reset
      playClickSound();
    }

    // ----- new game (force new secret) -----
    function newGame() {
      resetGame(true);
    }

    // ----- handle guess -----
    function handleGuess() {
      // if game over, prevent further guesses
      if (gameOver) {
        feedbackText.innerHTML = ' Game is over! Start a new game.';
        playClickSound();
        return;
      }

      const rawValue = guessInput.value.trim();
      if (rawValue === '') {
        feedbackText.innerHTML = '⚠️ Please enter a number.';
        playClickSound();
        return;
      }

      const guess = Number(rawValue);
      if (isNaN(guess) || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        feedbackText.innerHTML = '❌ Enter a whole number between 1 and 100.';
        playClickSound();
        guessInput.value = '';
        return;
      }

      // valid guess
      attempts++;
      let msg = '';
      let isCorrect = false, isHigh = false, isLow = false;

      if (guess === secretNumber) {
        // correct!
        gameOver = true;
        isCorrect = true;
        msg = ` Correct! The number was ${secretNumber}. You won in ${attempts} attempts!`;
        secretDisplay.textContent = secretNumber;
        secretDisplay.classList.remove('hidden');
        guessInput.disabled = true;
        guessBtn.disabled = true;
        // special correct sound (two tones)
        playClickSound();
        setTimeout(() => playClickSound(), 120);
        updateUI(msg, true, false, false);
        return;
      } else if (guess > secretNumber) {
        isHigh = true;
        msg = `Too High! (${guess})`;
      } else { // guess < secretNumber
        isLow = true;
        msg = `Too Low! (${guess})`;
      }

      updateUI(msg, false, isHigh, isLow);
      guessInput.value = '';
      guessInput.focus();
      playClickSound();
    }

    // ----- reset to initial state (keep existing secret) -----
    function softReset() {
      // keep secret, reset attempts, enable, hide secret
      attempts = 0;
      gameOver = false;
      secretDisplay.textContent = '??';
      secretDisplay.classList.add('hidden');
      guessInput.value = '';
      guessInput.disabled = false;
      guessBtn.disabled = false;
      updateUI('🔄 Reset. Try again!', false, false, false);
      playClickSound();
    }

    // ----- event listeners -----
    guessBtn.addEventListener('click', handleGuess);

    guessInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        guessBtn.click();
      }
    });

    newGameBtn.addEventListener('click', newGame);

    resetBtn.addEventListener('click', softReset);

    // ----- extra: on load, set initial state -----
    window.addEventListener('load', function() {
      // ensure secret is set (already done)
      resetGame(true);  // new secret & reset UI
      // small audio context warmup (optional)
    });

    // ----- handle audio context resume on first user interaction -----
    document.addEventListener('click', function() {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    }, { once: false });

    // ----- prevent negative sign / e etc. in input -----
    guessInput.addEventListener('input', function() {
      if (this.value.startsWith('-')) this.value = this.value.replace('-', '');
      if (this.value.includes('e')) this.value = this.value.replace('e', '');
    });

  })();