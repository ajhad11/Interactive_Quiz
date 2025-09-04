// Quiz Questions Data
const QUIZ_QUESTIONS = [
    {
        id: 1,
        questionText: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctOption: 2,
        category: "Geography",
        difficulty: "easy",
        explanation: "Paris is the capital and largest city of France, known for landmarks like the Eiffel Tower and Louvre Museum."
    },
    {
        id: 2,
        questionText: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctOption: 1,
        category: "Science",
        difficulty: "easy",
        explanation: "Mars is called the Red Planet due to iron oxide (rust) on its surface, giving it a reddish appearance."
    },
    {
        id: 3,
        questionText: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correctOption: 2,
        category: "Art",
        difficulty: "medium",
        explanation: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519. It's housed in the Louvre Museum in Paris."
    },
    {
        id: 4,
        questionText: "What is the largest mammal in the world?",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
        correctOption: 1,
        category: "Nature",
        difficulty: "easy",
        explanation: "The Blue Whale is the largest animal known to have ever existed, reaching lengths of up to 100 feet."
    },
    {
        id: 5,
        questionText: "In which year did World War II end?",
        options: ["1944", "1945", "1946", "1947"],
        correctOption: 1,
        category: "History",
        difficulty: "medium",
        explanation: "World War II ended in 1945 with Germany's surrender in May and Japan's surrender in September."
    },
    {
        id: 6,
        questionText: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correctOption: 2,
        category: "Science",
        difficulty: "medium",
        explanation: "Gold's chemical symbol 'Au' comes from the Latin word 'aurum', meaning gold."
    },
    {
        id: 7,
        questionText: "Which Shakespeare play features the character Romeo?",
        options: ["Hamlet", "Macbeth", "Romeo and Juliet", "Othello"],
        correctOption: 2,
        category: "Literature",
        difficulty: "easy",
        explanation: "Romeo is the male protagonist in Shakespeare's tragedy 'Romeo and Juliet', written in the early 1590s."
    },
    {
        id: 8,
        questionText: "What is the fastest land animal?",
        options: ["Lion", "Cheetah", "Leopard", "Gazelle"],
        correctOption: 1,
        category: "Nature",
        difficulty: "easy",
        explanation: "The cheetah can reach speeds of up to 70 mph, making it the fastest land animal."
    },
    {
        id: 9,
        questionText: "Which element has the atomic number 1?",
        options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
        correctOption: 1,
        category: "Science",
        difficulty: "medium",
        explanation: "Hydrogen is the lightest and most abundant element in the universe, with atomic number 1."
    },
    {
        id: 10,
        questionText: "Who composed 'The Four Seasons'?",
        options: ["Bach", "Mozart", "Vivaldi", "Beethoven"],
        correctOption: 2,
        category: "Music",
        difficulty: "hard",
        explanation: "Antonio Vivaldi composed 'The Four Seasons' around 1720, a set of four violin concertos."
    },
    {
        id: 11,
        questionText: "What is the smallest country in the world?",
        options: ["Monaco", "Nauru", "Vatican City", "San Marino"],
        correctOption: 2,
        category: "Geography",
        difficulty: "medium",
        explanation: "Vatican City is the smallest sovereign nation in the world, with an area of just 0.17 square miles."
    },
    {
        id: 12,
        questionText: "Which programming language was created by Guido van Rossum?",
        options: ["Java", "Python", "C++", "JavaScript"],
        correctOption: 1,
        category: "Technology",
        difficulty: "medium",
        explanation: "Python was created by Guido van Rossum and first released in 1991."
    },
    {
        id: 13,
        questionText: "What is the longest river in the world?",
        options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
        correctOption: 1,
        category: "Geography",
        difficulty: "medium",
        explanation: "The Nile River is generally considered the longest river in the world at approximately 4,135 miles."
    },
    {
        id: 14,
        questionText: "Which artist cut off his ear?",
        options: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Salvador Dalí"],
        correctOption: 1,
        category: "Art",
        difficulty: "medium",
        explanation: "Vincent van Gogh cut off part of his left ear in 1888 during a mental breakdown in Arles, France."
    },
    {
        id: 15,
        questionText: "What is the hardest natural substance on Earth?",
        options: ["Quartz", "Iron", "Diamond", "Granite"],
        correctOption: 2,
        category: "Science",
        difficulty: "easy",
        explanation: "Diamond is the hardest naturally occurring substance, rating 10 on the Mohs hardness scale."
    },
    {
        id: 16,
        questionText: "Which ocean is the largest?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctOption: 3,
        category: "Geography",
        difficulty: "easy",
        explanation: "The Pacific Ocean is the largest ocean, covering about one-third of Earth's surface."
    },
    {
        id: 17,
        questionText: "Who wrote '1984'?",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Kurt Vonnegut"],
        correctOption: 1,
        category: "Literature",
        difficulty: "medium",
        explanation: "George Orwell (Eric Blair) wrote '1984', published in 1949, a dystopian novel about totalitarian control."
    },
    {
        id: 18,
        questionText: "What is the square root of 144?",
        options: ["11", "12", "13", "14"],
        correctOption: 1,
        category: "Mathematics",
        difficulty: "easy",
        explanation: "The square root of 144 is 12, since 12 × 12 = 144."
    },
    {
        id: 19,
        questionText: "Which philosopher is known for the phrase 'I think, therefore I am'?",
        options: ["Aristotle", "Plato", "René Descartes", "Immanuel Kant"],
        correctOption: 2,
        category: "Philosophy",
        difficulty: "hard",
        explanation: "René Descartes coined this phrase (Cogito ergo sum) as a fundamental element of Western philosophy."
    },
    {
        id: 20,
        questionText: "What is the most abundant gas in Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
        correctOption: 2,
        category: "Science",
        difficulty: "medium",
        explanation: "Nitrogen makes up about 78% of Earth's atmosphere, while oxygen comprises about 21%."
    },
    {
        id: 21,
        questionText: "Which city hosted the first modern Olympic Games?",
        options: ["Paris", "London", "Athens", "Rome"],
        correctOption: 2,
        category: "Sports",
        difficulty: "medium",
        explanation: "Athens, Greece hosted the first modern Olympic Games in 1896, reviving the ancient Olympic tradition."
    },
    {
        id: 22,
        questionText: "What is the currency of Japan?",
        options: ["Won", "Yuan", "Yen", "Ringgit"],
        correctOption: 2,
        category: "Geography",
        difficulty: "easy",
        explanation: "The Japanese yen (¥) has been Japan's currency since 1871."
    },
    {
        id: 23,
        questionText: "Who developed the theory of relativity?",
        options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
        correctOption: 1,
        category: "Science",
        difficulty: "easy",
        explanation: "Albert Einstein developed both the special (1905) and general (1915) theories of relativity."
    },
    {
        id: 24,
        questionText: "Which instrument did Louis Armstrong famously play?",
        options: ["Piano", "Saxophone", "Trumpet", "Clarinet"],
        correctOption: 2,
        category: "Music",
        difficulty: "medium",
        explanation: "Louis Armstrong was a virtuoso trumpet player and one of the most influential figures in jazz history."
    },
    {
        id: 25,
        questionText: "What is the largest desert in the world?",
        options: ["Sahara Desert", "Arabian Desert", "Gobi Desert", "Antarctica"],
        correctOption: 3,
        category: "Geography",
        difficulty: "hard",
        explanation: "Antarctica is technically the world's largest desert, as deserts are defined by lack of precipitation, not temperature."
    }
];

// Difficulty scoring multipliers
const DIFFICULTY_MULTIPLIERS = {
    easy: 1,
    medium: 1.5,
    hard: 2
};

// Category colors for UI
const CATEGORY_COLORS = {
    "Geography": "#17a2b8",
    "Science": "#28a745",
    "Art": "#dc3545",
    "Nature": "#20c997",
    "History": "#6f42c1",
    "Literature": "#fd7e14",
    "Mathematics": "#6610f2",
    "Philosophy": "#e83e8c",
    "Sports": "#ffc107",
    "Music": "#795548",
    "Technology": "#007bff"
};

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.QUIZ_QUESTIONS = QUIZ_QUESTIONS;
    window.DIFFICULTY_MULTIPLIERS = DIFFICULTY_MULTIPLIERS;
    window.CATEGORY_COLORS = CATEGORY_COLORS;
}