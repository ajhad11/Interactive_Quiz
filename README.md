# Interactive Quiz Web App 🧠

A modern, responsive quiz application built with vanilla HTML, CSS, JavaScript, and Bootstrap. Features real-time scoring, animated feedback, accessibility support, and a beautiful user interface.

## 🌟 Features

### Core Functionality
- **25 Multiple-Choice Questions** across various categories (Geography, Science, Art, Nature, History, etc.)
- **20-Second Timer** per question with visual countdown and automatic progression
- **Real-Time Scoring** with difficulty-based point multipliers and time bonuses
- **Progress Tracking** with animated progress bar and question navigation
- **Interactive Leaderboard** with dummy data and persistent local scores

### User Experience
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Smooth Animations** including question transitions, feedback effects, and micro-interactions
- **Accessibility Features** with keyboard navigation, ARIA labels, and screen reader support
- **High Contrast Mode** for improved visibility
- **Sound Effects** (toggleable) for enhanced feedback

### Advanced Features
- **Pause/Resume Functionality** with progress preservation
- **Question Flagging** system for review
- **Comprehensive Review Screen** showing all questions, answers, and explanations
- **Settings Panel** with customizable timer duration and accessibility options
- **Confetti Celebration** for high scores
- **Local Storage** for settings and leaderboard persistence

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation & Running

1. **Download or clone** the project files to your local machine

2. **Open the application:**
   - **Option 1:** Double-click `index.html` to open in your default browser
   - **Option 2:** Use a local server for best experience:
     ```bash
     # Using Python (if installed)
     python -m http.server 8000
     
     # Using Node.js (if installed)
     npx http-server
     
     # Using PHP (if installed)
     php -S localhost:8000
     ```

3. **Access the app:**
   - Direct file: `file:///path/to/your/project/index.html`
   - Local server: `http://localhost:8000`

## 📁 Project Structure

```
interactive-quiz-app/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Custom styles and animations
├── js/
│   ├── app.js              # Main application logic
│   ├── state.js            # State management and data structures
│   ├── questions.js        # Quiz questions and configuration
│   └── confetti.js         # Confetti animation system
├── README.md               # This file
└── assets/                 # (Optional) Additional assets
```

## 🎮 How to Use

### Starting a Quiz
1. Enter your name (optional) on the home screen
2. Click "Start Quiz" to begin
3. Answer questions within the 20-second time limit
4. Use keyboard shortcuts for faster navigation:
   - **1-4**: Select answer options A-D
   - **Space**: Pause/resume quiz
   - **F**: Flag current question
   - **S**: Skip current question
   - **← →**: Navigate between questions

### During the Quiz
- **Timer**: Watch the countdown timer in the top section
- **Score**: View your current score and correct/incorrect counts
- **Progress**: Track completion with the animated progress bar
- **Flag**: Mark difficult questions for later review
- **Pause**: Take breaks without losing progress

### After Completion
- **Results Summary**: View final score, accuracy, and time taken
- **Answer Review**: See all questions with explanations
- **Leaderboard**: Compare scores with other players
- **Retry**: Start a new quiz with shuffled questions

## ⚙️ Customization

### Adding Questions
Edit `js/questions.js` to add more questions:

```javascript
{
    id: 26,
    questionText: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correctOption: 0, // Index of correct answer (0-3)
    category: "Your Category",
    difficulty: "easy|medium|hard",
    explanation: "Explanation of the correct answer"
}
```

### Modifying Settings
- **Timer Duration**: Change default in `js/state.js` or use settings panel
- **Scoring System**: Modify `DIFFICULTY_MULTIPLIERS` in `js/questions.js`
- **Colors**: Update CSS custom properties in `css/styles.css`
- **Categories**: Add new categories and colors in `js/questions.js`

### Styling
- **Custom Themes**: Modify CSS variables in `:root` selector
- **Animations**: Adjust transition timings and effects in `css/styles.css`
- **Layout**: Bootstrap classes can be modified for different layouts

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Custom properties, flexbox, grid, animations, and responsive design
- **JavaScript ES6+**: Modular code with classes and modern syntax
- **Bootstrap 5.3**: Responsive grid system and components
- **Web APIs**: Local Storage, Session Storage, Canvas (for confetti)

### Browser Compatibility
- **Chrome/Chromium**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

### Performance Features
- **Lazy Loading**: Content loaded as needed
- **Efficient Animations**: CSS transforms and GPU acceleration
- **Memory Management**: Proper cleanup of timers and event listeners
- **Optimized Rendering**: Minimal DOM manipulation

## 🎯 Accessibility

The application includes comprehensive accessibility features:
- **Keyboard Navigation**: Full functionality without mouse
- **Screen Reader Support**: ARIA labels and live regions
- **High Contrast Mode**: Enhanced visibility option
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper heading hierarchy and landmarks

## 🐛 Troubleshooting

### Common Issues

**Timer not working properly:**
- Ensure JavaScript is enabled in your browser
- Try refreshing the page

**Styles not loading:**
- Verify Bootstrap CDN connection
- Check that `css/styles.css` is in the correct location

**Questions not displaying:**
- Make sure `js/questions.js` is loaded before `js/app.js`
- Check browser console for JavaScript errors

**Local storage issues:**
- Ensure third-party cookies are enabled
- Try clearing browser cache and localStorage

## 📝 Development Notes

### Code Organization
- **Modular Design**: Separated concerns across multiple files
- **State Management**: Centralized state in `QuizState` class
- **Event Handling**: Comprehensive event binding with proper cleanup
- **Error Handling**: Graceful degradation and user feedback

### Future Enhancements
- Category/difficulty filtering before quiz start
- Multiplayer support with real-time updates
- Question bank expansion with user submissions
- Advanced analytics and progress tracking
- Social sharing of results
- PWA capabilities for offline use

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Feel free to submit issues and pull requests to improve the quiz application!

---

**Enjoy the quiz! 🎉**