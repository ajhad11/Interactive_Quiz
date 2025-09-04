// Confetti Animation System
class ConfettiSystem {
    constructor() {
        this.canvas = document.getElementById('confettiCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.confettiPieces = [];
        this.isActive = false;
        
        this.setupCanvas();
        this.bindEvents();
    }

    setupCanvas() {
        this.resizeCanvas();
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createConfettiPiece() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe'];
        
        return {
            x: Math.random() * this.canvas.width,
            y: -10,
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            angle: Math.random() * Math.PI * 2,
            velocity: {
                x: Math.random() * 6 - 3,
                y: Math.random() * 3 + 2
            },
            rotation: Math.random() * 0.2 - 0.1,
            gravity: 0.1
        };
    }

    updateConfetti() {
        this.confettiPieces.forEach((piece, index) => {
            // Update position
            piece.x += piece.velocity.x;
            piece.y += piece.velocity.y;
            piece.velocity.y += piece.gravity;
            piece.angle += piece.rotation;

            // Remove pieces that are off screen
            if (piece.y > this.canvas.height + 20 || 
                piece.x < -20 || 
                piece.x > this.canvas.width + 20) {
                this.confettiPieces.splice(index, 1);
            }
        });

        // Add new pieces while active
        if (this.isActive && this.confettiPieces.length < 150) {
            for (let i = 0; i < 5; i++) {
                this.confettiPieces.push(this.createConfettiPiece());
            }
        }
    }

    drawConfetti() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.confettiPieces.forEach(piece => {
            this.ctx.save();
            this.ctx.translate(piece.x, piece.y);
            this.ctx.rotate(piece.angle);
            this.ctx.fillStyle = piece.color;
            this.ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
            this.ctx.restore();
        });
    }

    animate() {
        this.updateConfetti();
        this.drawConfetti();
        
        if (this.isActive || this.confettiPieces.length > 0) {
            requestAnimationFrame(() => this.animate());
        }
    }

    start(duration = 5000) {
        this.isActive = true;
        this.canvas.style.display = 'block';
        this.animate();
        
        setTimeout(() => {
            this.stop();
        }, duration);
    }

    stop() {
        this.isActive = false;
        
        // Fade out remaining confetti
        setTimeout(() => {
            this.canvas.style.display = 'none';
            this.confettiPieces = [];
        }, 3000);
    }
}

// Sound effects system
class SoundSystem {
    constructor() {
        this.sounds = {};
        this.enabled = true;
    }

    // Simple sound generation using Web Audio API
    createSound(type) {
        if (!this.enabled) return;
        
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'correct':
                // High pitched success sound
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'incorrect':
                // Lower pitched error sound
                oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
                
            case 'tick':
                // Timer tick sound
                oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
                
            case 'complete':
                // Quiz completion fanfare
                const frequencies = [523, 659, 784, 1047]; // C, E, G, C
                frequencies.forEach((freq, index) => {
                    setTimeout(() => {
                        const osc = audioContext.createOscillator();
                        const gain = audioContext.createGain();
                        osc.connect(gain);
                        gain.connect(audioContext.destination);
                        osc.frequency.setValueAtTime(freq, audioContext.currentTime);
                        gain.gain.setValueAtTime(0.1, audioContext.currentTime);
                        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                        osc.start(audioContext.currentTime);
                        osc.stop(audioContext.currentTime + 0.3);
                    }, index * 100);
                });
                break;
        }
    }

    setEnabled(enabled) {
        this.enabled = enabled;
    }
}

// Timer management
class TimerManager {
    constructor(onTick, onComplete) {
        this.onTick = onTick;
        this.onComplete = onComplete;
        this.timeLeft = 0;
        this.interval = null;
        this.isRunning = false;
    }

    start(duration) {
        this.stop(); // Clear any existing timer
        this.timeLeft = duration;
        this.isRunning = true;
        
        this.interval = setInterval(() => {
            this.timeLeft--;
            this.onTick(this.timeLeft);
            
            if (this.timeLeft <= 0) {
                this.stop();
                this.onComplete();
            }
        }, 1000);
        
        // Initial tick
        this.onTick(this.timeLeft);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.isRunning = false;
    }

    pause() {
        this.stop();
    }

    resume(timeLeft) {
        if (timeLeft > 0) {
            this.start(timeLeft);
        }
    }

    getTimeLeft() {
        return this.timeLeft;
    }
}

// Export classes
if (typeof window !== 'undefined') {
    window.ConfettiSystem = ConfettiSystem;
    window.SoundSystem = SoundSystem;
    window.TimerManager = TimerManager;
}