(function() {
    "use strict";

    // DOM refs
    const banglaInput = document.getElementById('banglaInput');
    const englishInput = document.getElementById('englishInput');
    const mathInput = document.getElementById('mathInput');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const totalDisplay = document.getElementById('totalDisplay');
    const averageDisplay = document.getElementById('averageDisplay');
    const gradeDisplay = document.getElementById('gradeDisplay');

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
        // short blip
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.value = 780;
        gain.gain.setValueAtTime(0.10, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.13);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.13);
      } catch (_) { /* ignore */ }
    }

    // ----- grade calculation -----
    function getGrade(avg) {
      if (avg >= 80) return 'A+';
      if (avg >= 70) return 'A';
      if (avg >= 60) return 'B';
      if (avg >= 50) return 'C';
      if (avg >= 40) return 'D';
      return 'F';
    }

    // ----- validate and parse input -----
    function getValidMark(inputElement) {
      const raw = inputElement.value.trim();
      if (raw === '') return null;
      const num = Number(raw);
      if (isNaN(num) || !Number.isFinite(num)) return null;
      if (!Number.isInteger(num)) return null;
      if (num < 0 || num > 100) return null;
      return num;
    }

    // ----- calculate result -----
    function calculateResult() {
      const bangla = getValidMark(banglaInput);
      const english = getValidMark(englishInput);
      const math = getValidMark(mathInput);

      // check if any invalid
      if (bangla === null || english === null || math === null) {
        // show a friendly message in result fields
        totalDisplay.textContent = '⚠️';
        averageDisplay.textContent = '—';
        gradeDisplay.textContent = '—';
        gradeDisplay.className = 'value grade'; // reset style
        playClickSound();
        // small visual feedback: maybe flash
        return;
      }

      // calculate
      const total = bangla + english + math;
      const average = total / 3;
      const grade = getGrade(average);

      // update display
      totalDisplay.textContent = total;
      averageDisplay.textContent = average.toFixed(1);
      gradeDisplay.textContent = grade;

      // apply special style for A+
      gradeDisplay.className = 'value grade';
      if (grade === 'A+') {
        gradeDisplay.classList.add('aplus');
      }

      // play sound on successful calculation
      playClickSound();
    }

    // ----- reset / clear all fields and results -----
    function resetAll() {
      banglaInput.value = '';
      englishInput.value = '';
      mathInput.value = '';
      totalDisplay.textContent = '—';
      averageDisplay.textContent = '—';
      gradeDisplay.textContent = '—';
      gradeDisplay.className = 'value grade';
      // focus on first input
      banglaInput.focus();
      playClickSound();
    }

    // ----- event listeners -----
    calculateBtn.addEventListener('click', calculateResult);

    resetBtn.addEventListener('click', resetAll);

    // press Enter on any input triggers calculate
    const inputs = [banglaInput, englishInput, mathInput];
    inputs.forEach(inp => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          calculateBtn.click();
        }
      });
      // sanitize: prevent negative sign, 'e', etc.
      inp.addEventListener('input', function() {
        if (this.value.startsWith('-')) this.value = this.value.replace('-', '');
        if (this.value.includes('e')) this.value = this.value.replace('e', '');
        // if more than 3 digits, trim (for 100 max)
        if (this.value.length > 3) this.value = this.value.slice(0, 3);
      });
    });

    // ----- on load: initial state (optional) -----
    window.addEventListener('load', function() {
      // set placeholder example
      // not needed, but ensure audio context can resume
    });

    // ----- resume audio on first user interaction -----
    document.addEventListener('click', function() {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    }, { once: false });

    // ----- bonus: if user types out of range, reset on blur? not needed -----

  })();