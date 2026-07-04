(function() {
        "use strict";

        // DOM refs
        const num1Input = document.getElementById('num1');
        const num2Input = document.getElementById('num2');
        const resultDisplay = document.getElementById('resultDisplay');
        const clearBtn = document.getElementById('clearBtn');

        // all operation buttons
        const opBtns = document.querySelectorAll('.op-btn');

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
                osc.frequency.value = 800;
                gain.gain.setValueAtTime(0.10, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.12);
            } catch (_) { /* ignore */ }
        }

        // ----- helper: get numeric value from input -----
        function getNumber(inputElement) {
            const raw = inputElement.value.trim();
            if (raw === '') return null;
            const num = Number(raw);
            if (isNaN(num) || !isFinite(num)) return null;
            return num;
        }

        // ----- perform operation -----
        function operate(op) {
            const a = getNumber(num1Input);
            const b = getNumber(num2Input);

            // validate
            if (a === null || b === null) {
                resultDisplay.textContent = '⚠️ Enter both numbers';
                resultDisplay.className = 'result-value error';
                playClickSound();
                return;
            }

            let result;
            let valid = true;
            switch (op) {
                case 'add':
                    result = a + b;
                    break;
                case 'subtract':
                    result = a - b;
                    break;
                case 'multiply':
                    result = a * b;
                    break;
                case 'divide':
                    if (b === 0) {
                        resultDisplay.textContent = '❌ Cannot divide by zero';
                        resultDisplay.className = 'result-value error';
                        playClickSound();
                        return;
                    }
                    result = a / b;
                    break;
                default:
                    return;
            }

            // format result: if integer, show integer; else show with 4 decimal max
            let displayValue;
            if (Number.isInteger(result)) {
                displayValue = result.toString();
            } else {
                // limit to 6 decimal places to avoid floating noise
                displayValue = parseFloat(result.toFixed(6)).toString();
            }

            resultDisplay.textContent = displayValue;
            resultDisplay.className = 'result-value'; // remove error class
            playClickSound();
        }

        // ----- clear all -----
        function clearAll() {
            num1Input.value = '';
            num2Input.value = '';
            resultDisplay.textContent = '0';
            resultDisplay.className = 'result-value';
            num1Input.focus();
            playClickSound();
        }

        // ----- attach event listeners to operation buttons -----
        opBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                const op = this.dataset.op;
                operate(op);
            });
        });

        // clear button
        clearBtn.addEventListener('click', clearAll);

        // keyboard support: Enter on any input triggers last operation? 
        // we'll make it neutral: just focus next, but we can add 
        // a shortcut: press Enter to calculate (we'll use the first op? better: none)
        // Instead, allow user to press Enter on inputs to trigger add (most common)
        // but we let them click buttons. 
        // However we can add: if input has focus, press Enter = add? 
        // I'll keep it simple: just buttons.

        // sanitize inputs: prevent 'e', negative sign etc (allow negative numbers)
        [num1Input, num2Input].forEach(inp => {
            inp.addEventListener('input', function() {
                // allow negative numbers: only if first char is '-'
                // but we want to keep it clean, we use type="number" so browser handles
                // but we can strip extra 'e' if present
                if (this.value.includes('e')) {
                    this.value = this.value.replace('e', '');
                }
                // remove double minus
                if (this.value.startsWith('--')) {
                    this.value = this.value.replace('--', '-');
                }
            });

            // on Enter key, trigger add operation (as a convenience)
            inp.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    // trigger add operation
                    operate('add');
                }
            });
        });

        // resume audio context on first user interaction
        document.addEventListener('click', function() {
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        }, { once: false });

        // ----- initial state -----
        window.addEventListener('load', function() {
            // set default example values?
            // leave empty, show 0
            resultDisplay.textContent = '0';
            resultDisplay.className = 'result-value';
        });

    })();