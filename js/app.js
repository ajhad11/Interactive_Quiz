// Main Application Logic
class QuizApp {
    constructor() {
        this.state = window.quizState;
        this.leaderboard = window.leaderboardManager;
        this.confetti = new ConfettiSystem();
        this.sound = new SoundSystem();
        this.timer = new TimerManager(
            (timeLeft) => this.updateTimerDisplay(timeLeft),
            () => this.handleTimeOut()
        );
        
        this.currentQuestionStartTime = null;
        this.bindEvents();
        this.initializeApp();
    }

    bindEvents() {
        // Navigation buttons
        document.getElementById('startQuizBtn').addEventListener('click', () => this.startQuiz());
        document.getElementById('viewLeaderboardBtn').addEventListener('click', () => this.showLeaderboard());
        document.getElementById('homeBtn').addEventListener('click', () => this.showHome());
        document.getElementById('retryBtn').addEventListener('click', () => this.startQuiz());
        document.getElementById('leaderboardBtn').addEventListener('click', () => this.showLeaderboard());
        document.getElementById('reviewBtn').addEventListener('click', () => this.showReview());
        document.getElementById('backToResultsBtn').addEventListener('click', () => this.showResults());

        // Quiz controls
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('resumeBtn').addEventListener('click', () => this.resumeQuiz());
        document.getElementById('skipBtn').addEventListener('click', () => this.skipQuestion());
        document.getElementById('flagBtn').addEventListener('click', () => this.toggleFlag());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevBtn').addEventListener('click', () => this.previousQuestion());

        // Settings
        document.getElementById('settingsBtn').addEventListener('click', () => this.showSettings());
        document.getElementById('soundToggle').addEventListener('change', (e) => this.toggleSound(e.target.checked));
        document.getElementById('highContrastToggle').addEventListener('change', (e) => this.toggleHighContrast(e.target.checked));
        document.getElementById('timerDuration').addEventListener('change', (e) => this.setTimerDuration(parseInt(e.target.value)));

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Player name input
        document.getElementById('playerName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.startQuiz();
            }
        });
    }

    initializeApp() {
        // Hide loading screen after a brief delay
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
            document.getElementById('mainContainer').style.display = 'block';
            this.showHome();
        }, 1500);

        // Initialize settings UI
        this.updateSettingsUI();
    }

    showHome() {
        this.hideAllScreens();
        document.getElementById('homeScreen').classList.add('active');
        document.getElementById('pauseBtn').style.display = 'none';
    }

    showQuiz() {
        this.hideAllScreens();
        document.getElementById('quizScreen').classList.add('active');
        document.getElementById('pauseBtn').style.display = 'inline-block';
    }

    showPause() {
        this.hideAllScreens();
        document.getElementById('pauseScreen').classList.add('active');
        this.updatePauseInfo();
    }

    showResults() {
        this.hideAllScreens();
        document.getElementById('resultsScreen').classList.add('active');
        document.getElementById('pauseBtn').style.display = 'none';
        this.displayResults();
    }

    showReview() {
        this.hideAllScreens();
        document.getElementById('reviewScreen').classList.add('active');
        document.getElementById('pauseBtn').style.display = 'none';
        this.displayReview();
    }

    showLeaderboard() {
        this.hideAllScreens();
        document.getElementById('leaderboardScreen').classList.add('active');
        document.getElementById('pauseBtn').style.display = 'none';
        this.displayLeaderboard();
    }

    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }

    startQuiz() {
        const playerName = document.getElementById('playerName').value.trim();
        this.state.initializeQuiz(playerName);
        this.showQuiz();
        this.displayQuestion();
        this.updateProgress();
        this.updateScore();
    }

    displayQuestion() {
        const question = this.state.getCurrentQuestion();
        if (!question) {
            this.completeQuiz();
            return;
        }

        // Update question content
        document.getElementById('questionText').textContent = question.questionText;
        document.getElementById('questionCategory').textContent = question.category;
        document.getElementById('questionCategory').style.backgroundColor = CATEGORY_COLORS[question.category] || '#6c757d';
        
        const difficultyElement = document.getElementById('questionDifficulty');
        difficultyElement.textContent = question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1);
        difficultyElement.className = `difficulty-badge ${question.difficulty}`;

        // Display options
        this.displayOptions(question.options);

        // Update navigation
        this.updateNavigation();
        
        // Update flag button
        this.updateFlagButton();

        // Start timer
        this.startQuestionTimer();

        // Update question counter
        this.updateQuestionCounter();

        // Add entrance animation
        const questionCard = document.querySelector('.question-card');
        questionCard.classList.remove('slide-in-left', 'slide-in-right', 'correct', 'incorrect');
        questionCard.classList.add(this.state.currentQuestionIndex % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
    }

    displayOptions(options) {
        const container = document.getElementById('optionsContainer');
        container.innerHTML = '';
        
        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option-item';
            optionElement.tabIndex = 0;
            optionElement.setAttribute('role', 'button');
            optionElement.setAttribute('aria-pressed', 'false');
            
            optionElement.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;

            optionElement.addEventListener('click', () => this.selectOption(index));
            optionElement.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectOption(index);
                }
            });

            container.appendChild(optionElement);
        });

        // Check if question was already answered
        const userAnswer = this.state.userAnswers[this.state.currentQuestionIndex];
        if (userAnswer.selectedOption !== null) {
            this.highlightUserAnswer(userAnswer.selectedOption);
        }
    }

    selectOption(optionIndex) {
        if (this.state.isPaused) return;

        const timeTaken = this.currentQuestionStartTime ? 
            Math.round((Date.now() - this.currentQuestionStartTime) / 1000) : 0;
        
        // Stop timer
        this.timer.stop();

        // Record answer
        const isCorrect = this.state.answerQuestion(optionIndex, timeTaken);

        // Visual feedback
        this.showAnswerFeedback(optionIndex, isCorrect);

        // Sound feedback
        this.sound.createSound(isCorrect ? 'correct' : 'incorrect');

        // Update UI
        this.updateScore();
        this.updateProgress();

        // Auto advance after delay
        setTimeout(() => {
            this.nextQuestion();
        }, 2000);
    }

    showAnswerFeedback(selectedIndex, isCorrect) {
        const options = document.querySelectorAll('.option-item');
        const correctIndex = this.state.getCurrentQuestion().correctOption;
        
        // Disable all options
        options.forEach(option => {
            option.style.pointerEvents = 'none';
        });

        // Show correct answer
        options[correctIndex].classList.add('correct');
        
        // Show user's selection if incorrect
        if (!isCorrect) {
            options[selectedIndex].classList.add('incorrect');
        }

        // Animate question card
        const questionCard = document.querySelector('.question-card');
        questionCard.classList.add(isCorrect ? 'correct' : 'incorrect');
    }

    highlightUserAnswer(selectedIndex) {
        const options = document.querySelectorAll('.option-item');
        if (options[selectedIndex]) {
            options[selectedIndex].classList.add('selected');
        }
    }

    startQuestionTimer() {
        this.currentQuestionStartTime = Date.now();
        const duration = this.state.settings.timerDuration;
        this.timer.start(duration);
    }

    updateTimerDisplay(timeLeft) {
        const display = document.getElementById('timerDisplay');
        const circle = document.querySelector('.timer-circle');
        
        display.textContent = timeLeft;
        
        // Visual warnings
        circle.classList.remove('warning', 'danger');
        if (timeLeft <= 5) {
            circle.classList.add('danger');
            if (timeLeft <= 3) {
                this.sound.createSound('tick');
            }
        } else if (timeLeft <= 10) {
            circle.classList.add('warning');
        }
    }

    handleTimeOut() {
        // Auto-select incorrect answer
        this.selectOption(-1); // Invalid index to mark as timeout
    }

    nextQuestion() {
        if (this.state.nextQuestion()) {
            this.displayQuestion();
        } else {
            this.completeQuiz();
        }
    }

    previousQuestion() {
        if (this.state.previousQuestion()) {
            this.displayQuestion();
        }
    }

    skipQuestion() {
        if (confirm('Are you sure you want to skip this question?')) {
            const timeTaken = this.currentQuestionStartTime ? 
                Math.round((Date.now() - this.currentQuestionStartTime) / 1000) : 0;
            
            this.timer.stop();
            this.state.answerQuestion(-1, timeTaken); // Mark as skipped
            this.updateScore();
            this.updateProgress();
            this.nextQuestion();
        }
    }

    toggleFlag() {
        const isFlagged = this.state.flagQuestion();
        this.updateFlagButton();
        
        // Visual feedback
        const flagBtn = document.getElementById('flagBtn');
        flagBtn.classList.add('animate');
        setTimeout(() => flagBtn.classList.remove('animate'), 300);
    }

    updateFlagButton() {
        const flagBtn = document.getElementById('flagBtn');
        const isFlagged = this.state.isQuestionFlagged();
        
        flagBtn.innerHTML = isFlagged ? '🏳️ Unflag' : '🏳️ Flag';
        flagBtn.className = isFlagged ? 'btn btn-warning btn-sm me-2' : 'btn btn-outline-warning btn-sm me-2';
    }

    togglePause() {
        if (this.state.isPaused) {
            this.resumeQuiz();
        } else {
            this.pauseQuiz();
        }
    }

    pauseQuiz() {
        this.state.pause();
        this.timer.pause();
        this.showPause();
    }

    resumeQuiz() {
        this.state.resume();
        this.showQuiz();
        
        // Resume timer with remaining time
        const timeLeft = this.timer.getTimeLeft();
        if (timeLeft > 0) {
            this.timer.resume(timeLeft);
        } else {
            this.startQuestionTimer();
        }
    }

    updatePauseInfo() {
        const progress = this.state.getProgress();
        document.getElementById('pauseProgress').textContent = `${progress.current - 1} of ${progress.total}`;
        document.getElementById('pauseScore').textContent = this.state.score;
    }

    updateProgress() {
        const progress = this.state.getProgress();
        document.getElementById('progressBar').style.width = `${progress.percentage}%`;
        document.getElementById('progressPercent').textContent = `${progress.percentage}%`;
    }

    updateScore() {
        document.getElementById('currentScore').textContent = this.state.score;
        document.getElementById('correctCount').textContent = this.state.correctAnswers;
        document.getElementById('incorrectCount').textContent = this.state.incorrectAnswers;
    }

    updateQuestionCounter() {
        const progress = this.state.getProgress();
        document.getElementById('currentQuestion').textContent = progress.current;
        document.getElementById('totalQuestions').textContent = progress.total;
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.disabled = this.state.currentQuestionIndex === 0;
        
        // Enable next if question is answered
        const userAnswer = this.state.userAnswers[this.state.currentQuestionIndex];
        nextBtn.disabled = userAnswer.selectedOption === null;
        
        // Update button text for last question
        if (this.state.currentQuestionIndex === this.state.questions.length - 1) {
            nextBtn.textContent = 'Finish Quiz';
        } else {
            nextBtn.textContent = 'Next →';
        }
    }

    completeQuiz() {
        this.timer.stop();
        this.state.isQuizActive = false;
        
        const results = this.state.getQuizResults();
        
        // Add to leaderboard
        this.leaderboard.addScore(results);
        
        // Show confetti for good scores
        if (results.accuracy >= 70) {
            this.confetti.start();
        }
        
        // Play completion sound
        this.sound.createSound('complete');
        
        this.showResults();
    }

    displayResults() {
        const results = this.state.getQuizResults();
        
        // Update results display
        document.getElementById('finalScore').textContent = results.score;
        document.getElementById('finalCorrect').textContent = results.correctAnswers;
        document.getElementById('finalIncorrect').textContent = results.incorrectAnswers;
        document.getElementById('finalAccuracy').textContent = `${results.accuracy}%`;
        document.getElementById('finalTime').textContent = this.state.formatTime(results.timeSpent);
        
        // Update results icon based on performance
        const resultsIcon = document.getElementById('resultsIcon');
        if (results.accuracy >= 90) {
            resultsIcon.textContent = '🏆';
        } else if (results.accuracy >= 70) {
            resultsIcon.textContent = '🎉';
        } else if (results.accuracy >= 50) {
            resultsIcon.textContent = '👍';
        } else {
            resultsIcon.textContent = '📚';
        }
    }

    displayReview() {
        const container = document.getElementById('reviewContainer');
        container.innerHTML = '';
        
        this.state.questions.forEach((question, index) => {
            const userAnswer = this.state.userAnswers[index];
            const isCorrect = userAnswer.isCorrect;
            
            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
            
            const selectedOptionText = userAnswer.selectedOption >= 0 ? 
                question.options[userAnswer.selectedOption] : 'No answer / Skipped';
            const correctOptionText = question.options[question.correctOption];
            
            reviewItem.innerHTML = `
                <div class="review-question">
                    <span class="question-number">${index + 1}. </span>
                    ${question.questionText}
                </div>
                <div class="review-answers">
                    <div class="review-answer user">
                        <strong>Your answer:</strong> ${selectedOptionText}
                    </div>
                    <div class="review-answer correct">
                        <strong>Correct answer:</strong> ${correctOptionText}
                    </div>
                </div>
                <div class="review-explanation">
                    <strong>Explanation:</strong> ${question.explanation}
                </div>
                <div class="review-stats mt-2">
                    <small class="text-muted">
                        Time taken: ${userAnswer.timeTaken}s | 
                        Category: ${question.category} | 
                        Difficulty: ${question.difficulty}
                    </small>
                </div>
            `;
            
            container.appendChild(reviewItem);
        });
    }

    displayLeaderboard() {
        const container = document.getElementById('leaderboardList');
        container.innerHTML = '';
        
        const leaderboard = this.leaderboard.getLeaderboard();
        
        leaderboard.forEach((entry, index) => {
            const isCurrentUser = entry.name === this.state.playerName && 
                                 entry.date === new Date().toISOString().split('T')[0];
            
            const item = document.createElement('div');
            item.className = `leaderboard-item ${isCurrentUser ? 'current-user' : ''}`;
            
            let rankDisplay = index + 1;
            if (index === 0) rankDisplay = '🥇';
            else if (index === 1) rankDisplay = '🥈';
            else if (index === 2) rankDisplay = '🥉';
            
            item.innerHTML = `
                <div class="leaderboard-rank">${rankDisplay}</div>
                <div class="leaderboard-info">
                    <h4>${entry.name} ${isCurrentUser ? '(You)' : ''}</h4>
                    <p>${entry.accuracy}% accuracy • ${this.state.formatTime(entry.time)} • ${entry.date}</p>
                </div>
                <div class="leaderboard-score">${entry.score}</div>
            `;
            
            container.appendChild(item);
        });
    }

    // Settings methods
    showSettings() {
        const modal = new bootstrap.Modal(document.getElementById('settingsModal'));
        modal.show();
    }

    updateSettingsUI() {
        document.getElementById('soundToggle').checked = this.state.settings.soundEnabled;
        document.getElementById('highContrastToggle').checked = this.state.settings.highContrast;
        document.getElementById('timerDuration').value = this.state.settings.timerDuration;
        
        this.sound.setEnabled(this.state.settings.soundEnabled);
    }

    toggleSound(enabled) {
        this.state.settings.soundEnabled = enabled;
        this.sound.setEnabled(enabled);
        this.state.saveSettings();
    }

    toggleHighContrast(enabled) {
        this.state.settings.highContrast = enabled;
        document.body.classList.toggle('high-contrast', enabled);
        this.state.saveSettings();
    }

    setTimerDuration(duration) {
        this.state.settings.timerDuration = duration;
        this.state.saveSettings();
    }

    // Keyboard navigation
    handleKeyboard(e) {
        if (!this.state.isQuizActive || this.state.isPaused) return;
        
        switch (e.key) {
            case '1':
            case '2':
            case '3':
            case '4':
                const optionIndex = parseInt(e.key) - 1;
                const options = document.querySelectorAll('.option-item');
                if (options[optionIndex]) {
                    this.selectOption(optionIndex);
                }
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previousQuestion();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextQuestion();
                break;
            case ' ':
                e.preventDefault();
                this.togglePause();
                break;
            case 'f':
                e.preventDefault();
                this.toggleFlag();
                break;
            case 's':
                e.preventDefault();
                this.skipQuestion();
                break;
        }
    }

    // Accessibility helpers
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.className = 'sr-only';
        announcement.setAttribute('aria-live', 'polite');
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // Utility methods
    formatTime(seconds) {
        return this.state.formatTime(seconds);
    }

    // Auto-save progress
    saveProgress() {
        const progressData = {
            currentQuestionIndex: this.state.currentQuestionIndex,
            score: this.state.score,
            correctAnswers: this.state.correctAnswers,
            incorrectAnswers: this.state.incorrectAnswers,
            userAnswers: this.state.userAnswers,
            flaggedQuestions: Array.from(this.state.flaggedQuestions),
            playerName: this.state.playerName,
            startTime: this.state.startTime
        };
        
        sessionStorage.setItem('quizProgress', JSON.stringify(progressData));
    }

    loadProgress() {
        const savedProgress = sessionStorage.getItem('quizProgress');
        if (savedProgress) {
            const data = JSON.parse(savedProgress);
            Object.assign(this.state, data);
            this.state.flaggedQuestions = new Set(data.flaggedQuestions);
            return true;
        }
        return false;
    }

    clearProgress() {
        sessionStorage.removeItem('quizProgress');
    }
}

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.startTime = performance.now();
        this.metrics = {};
    }

    mark(label) {
        this.metrics[label] = performance.now() - this.startTime;
    }

    getMetrics() {
        return this.metrics;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const monitor = new PerformanceMonitor();
    monitor.mark('DOMContentLoaded');
    
    window.quizApp = new QuizApp();
    
    monitor.mark('AppInitialized');
    console.log('Quiz App Performance:', monitor.getMetrics());
});

// Service worker registration for offline support (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (window.quizApp && window.quizApp.state.isQuizActive) {
        if (document.hidden) {
            // Page is hidden, pause the quiz
            if (!window.quizApp.state.isPaused) {
                window.quizApp.pauseQuiz();
            }
        }
    }
});

// Handle beforeunload to warn about losing progress
window.addEventListener('beforeunload', (e) => {
    if (window.quizApp && window.quizApp.state.isQuizActive) {
        e.preventDefault();
        return e.returnValue = 'Your quiz progress will be lost. Are you sure you want to leave?';
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Quiz App Error:', e.error);
    
    // Show user-friendly error message
    if (window.quizApp) {
        alert('An error occurred. Please refresh the page to continue.');
    }
});

// Export for global access
window.QuizApp = QuizApp;