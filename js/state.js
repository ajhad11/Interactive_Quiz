// Quiz State Management
class QuizState {
    constructor() {
        this.reset();
        this.loadSettings();
    }

    reset() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.timeSpent = 0;
        this.startTime = null;
        this.userAnswers = [];
        this.flaggedQuestions = new Set();
        this.isQuizActive = false;
        this.isPaused = false;
        this.currentTimer = null;
        this.playerName = '';
        this.questions = [];
    }

    loadSettings() {
        this.settings = {
            soundEnabled: localStorage.getItem('quizSoundEnabled') !== 'false',
            highContrast: localStorage.getItem('quizHighContrast') === 'true',
            timerDuration: parseInt(localStorage.getItem('quizTimerDuration')) || 20
        };
        
        // Apply high contrast mode
        if (this.settings.highContrast) {
            document.body.classList.add('high-contrast');
        }
    }

    saveSettings() {
        localStorage.setItem('quizSoundEnabled', this.settings.soundEnabled);
        localStorage.setItem('quizHighContrast', this.settings.highContrast);
        localStorage.setItem('quizTimerDuration', this.settings.timerDuration);
    }

    initializeQuiz(playerName = '') {
        this.reset();
        this.playerName = playerName || 'Anonymous';
        this.questions = this.shuffleArray([...QUIZ_QUESTIONS]);
        this.startTime = Date.now();
        this.isQuizActive = true;
        
        // Initialize user answers array
        this.userAnswers = this.questions.map(() => ({
            selectedOption: null,
            isCorrect: false,
            timeTaken: 0,
            timeLimit: this.settings.timerDuration
        }));
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    answerQuestion(selectedOptionIndex, timeTaken = 0) {
        const question = this.getCurrentQuestion();
        const isCorrect = selectedOptionIndex === question.correctOption;
        
        // Record the answer
        this.userAnswers[this.currentQuestionIndex] = {
            selectedOption: selectedOptionIndex,
            isCorrect: isCorrect,
            timeTaken: timeTaken,
            timeLimit: this.settings.timerDuration
        };

        // Update score and counters
        if (isCorrect) {
            this.correctAnswers++;
            const basePoints = 10;
            const difficultyMultiplier = DIFFICULTY_MULTIPLIERS[question.difficulty] || 1;
            const timeBonus = Math.max(0, (this.settings.timerDuration - timeTaken) / this.settings.timerDuration);
            this.score += Math.round(basePoints * difficultyMultiplier * (1 + timeBonus * 0.5));
        } else {
            this.incorrectAnswers++;
        }

        return isCorrect;
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            return true;
        }
        return false;
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            return true;
        }
        return false;
    }

    flagQuestion() {
        const questionId = this.getCurrentQuestion().id;
        if (this.flaggedQuestions.has(questionId)) {
            this.flaggedQuestions.delete(questionId);
            return false;
        } else {
            this.flaggedQuestions.add(questionId);
            return true;
        }
    }

    isQuestionFlagged() {
        return this.flaggedQuestions.has(this.getCurrentQuestion().id);
    }

    getProgress() {
        return {
            current: this.currentQuestionIndex + 1,
            total: this.questions.length,
            percentage: Math.round(((this.currentQuestionIndex + 1) / this.questions.length) * 100)
        };
    }

    getQuizResults() {
        const totalQuestions = this.questions.length;
        const accuracy = totalQuestions > 0 ? Math.round((this.correctAnswers / totalQuestions) * 100) : 0;
        const totalTime = this.startTime ? Math.round((Date.now() - this.startTime) / 1000) : 0;
        
        return {
            score: this.score,
            correctAnswers: this.correctAnswers,
            incorrectAnswers: this.incorrectAnswers,
            totalQuestions: totalQuestions,
            accuracy: accuracy,
            timeSpent: totalTime,
            playerName: this.playerName
        };
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    pause() {
        this.isPaused = true;
        if (this.currentTimer) {
            clearInterval(this.currentTimer);
            this.currentTimer = null;
        }
    }

    resume() {
        this.isPaused = false;
    }

    isComplete() {
        return this.currentQuestionIndex >= this.questions.length;
    }
}

// Leaderboard management
class LeaderboardManager {
    constructor() {
        this.dummyData = [
            { name: "Alex Johnson", score: 185, accuracy: 92, date: "2024-12-15", time: 280 },
            { name: "Sarah Chen", score: 178, accuracy: 89, date: "2024-12-15", time: 295 },
            { name: "Michael Rodriguez", score: 172, accuracy: 86, date: "2024-12-14", time: 315 },
            { name: "Emily Davis", score: 165, accuracy: 83, date: "2024-12-14", time: 330 },
            { name: "David Kim", score: 158, accuracy: 79, date: "2024-12-13", time: 345 },
            { name: "Jessica Wilson", score: 152, accuracy: 76, date: "2024-12-13", time: 360 },
            { name: "Ryan Thompson", score: 145, accuracy: 73, date: "2024-12-12", time: 375 },
            { name: "Lisa Anderson", score: 138, accuracy: 69, date: "2024-12-12", time: 390 }
        ];
    }

    getLeaderboard() {
        // Get saved scores from localStorage
        const savedScores = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
        
        // Combine with dummy data
        const allScores = [...this.dummyData, ...savedScores];
        
        // Sort by score descending
        return allScores.sort((a, b) => b.score - a.score).slice(0, 10);
    }

    addScore(playerData) {
        const savedScores = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
        const newEntry = {
            name: playerData.playerName,
            score: playerData.score,
            accuracy: playerData.accuracy,
            date: new Date().toISOString().split('T')[0],
            time: playerData.timeSpent
        };
        
        savedScores.push(newEntry);
        localStorage.setItem('quizLeaderboard', JSON.stringify(savedScores));
        
        return newEntry;
    }

    getPlayerRank(score) {
        const leaderboard = this.getLeaderboard();
        const rank = leaderboard.findIndex(entry => entry.score <= score) + 1;
        return rank || leaderboard.length + 1;
    }
}

// Export state instances
if (typeof window !== 'undefined') {
    window.quizState = new QuizState();
    window.leaderboardManager = new LeaderboardManager();
}