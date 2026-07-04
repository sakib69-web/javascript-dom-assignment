(function() {
        "use strict";

        // ----- DOM refs -----
        const secondsDisplay = document.getElementById('secondsDisplay');
        const millisecondsDisplay = document.getElementById('millisecondsDisplay');
        const startBtn = document.getElementById('startBtn');
        const stopBtn = document.getElementById('stopBtn');
        const resetBtn = document.getElementById('resetBtn');
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');
        const statusBadge = document.getElementById('statusBadge');
        const lapCount = document.getElementById('lapCount');

        // ----- state -----
        let startTime = 0;
        let elapsedTime = 0; // in milliseconds
        let timerInterval = null;
        let isRunning = false;
        let lapCounter = 0;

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
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.type = 'sine';
                osc.frequency.value = 780;
                gain.gain.setValueAtTime(0.10, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.12);
            } catch (_) { /* ignore */ }
        }

        // ----- format time (MM:SS.mm) -----
        function formatTime(ms) {
            const totalSeconds = Math.floor(ms / 1000);
            const seconds = totalSeconds % 60;
            const milliseconds = Math.floor((ms % 1000) / 10);
            return {
                seconds: String(seconds).padStart(2, '0'),
                milliseconds: String(milliseconds).padStart(2, '0')
            };
        }

        // ----- update display -----
        function updateDisplay(ms) {
            const formatted = formatTime(ms);
            secondsDisplay.textContent = formatted.seconds;
            millisecondsDisplay.textContent = formatted.milliseconds;
        }

        // ----- update status UI -----
        function updateStatus(state) {
            // state: 'running', 'stopped', 'reset'
            statusDot.className = 'dot';
            if (state === 'running') {
                statusDot.classList.add('running');
                statusText.textContent = 'Running';
                statusBadge.textContent = '▶ running';
            } else if (state === 'stopped') {
                statusDot.classList.add('stopped');
                statusText.textContent = 'Paused';
                statusBadge.textContent = '⏸ paused';
            } else {
                statusDot.classList.add('reset');
                statusText.textContent = 'Ready';
                statusBadge.textContent = '● idle';
            }
        }

        // ----- timer tick -----
        function tick() {
            const now = Date.now();
            elapsedTime = now - startTime;
            updateDisplay(elapsedTime);
        }

        // ----- start timer -----
        function startTimer() {
            if (isRunning) return;

            // if elapsedTime is 0, start fresh; otherwise resume
            if (elapsedTime === 0) {
                startTime = Date.now();
            } else {
                // resume: adjust startTime based on current elapsed
                startTime = Date.now() - elapsedTime;
            }

            isRunning = true;
            timerInterval = setInterval(tick, 10); // update every 10ms

            // update UI
            startBtn.disabled = true;
            stopBtn.disabled = false;
            updateStatus('running');

            playClickSound();
        }

        // ----- stop timer -----
        function stopTimer() {
            if (!isRunning) return;

            clearInterval(timerInterval);
            timerInterval = null;
            isRunning = false;

            // elapsedTime is already up-to-date from tick
            // but just in case, get final value
            elapsedTime = Date.now() - startTime;

            startBtn.disabled = false;
            stopBtn.disabled = true;
            updateStatus('stopped');

            // increment lap counter on stop (like a split)
            lapCounter++;
            lapCount.textContent = lapCounter;

            playClickSound();
        }

        // ----- reset timer -----
        function resetTimer() {
            // stop if running
            if (isRunning) {
                clearInterval(timerInterval);
                timerInterval = null;
                isRunning = false;
            }

            elapsedTime = 0;
            startTime = 0;
            updateDisplay(0);

            // reset lap counter
            lapCounter = 0;
            lapCount.textContent = '0';

            startBtn.disabled = false;
            stopBtn.disabled = true;
            updateStatus('reset');

            playClickSound();
        }

        // ----- event listeners -----
        startBtn.addEventListener('click', startTimer);
        stopBtn.addEventListener('click', stopTimer);
        resetBtn.addEventListener('click', resetTimer);

        // resume audio context on first interaction
        document.addEventListener('click', function() {
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        }, { once: false });

        // ----- keyboard shortcuts (optional) -----
        document.addEventListener('keydown', function(e) {
            // Spacebar to start/stop
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            if (e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                if (isRunning) {
                    stopBtn.click();
                } else {
                    startBtn.click();
                }
            }
            if (e.key === 'r' || e.key === 'R') {
                resetBtn.click();
            }
        });

        // ----- initial state -----
        window.addEventListener('load', function() {
            updateDisplay(0);
            updateStatus('reset');
            startBtn.disabled = false;
            stopBtn.disabled = true;
            lapCount.textContent = '0';
        });

    })();