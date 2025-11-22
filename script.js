// Quiz Data
const quizData = {
  c: {
    id: "c",
    title: "C Programming",
    description: "Test your knowledge of C programming fundamentals",
    icon: "💻",
    color: "linear-gradient(135deg, #3b82f6, #2563eb)",
    duration: 600,
    questions: [
      {
        id: 1,
        question: 'What is the correct syntax to output "Hello World" in C?',
        options: [
          'echo("Hello World");',
          'printf("Hello World");',
          'Console.WriteLine("Hello World");',
          'System.out.println("Hello World");',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: "Which header file is used for standard input/output in C?",
        options: ["<iostream>", "<stdlib.h>", "<stdio.h>", "<string.h>"],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: "What is the size of int data type in C (on most systems)?",
        options: ["2 bytes", "4 bytes", "8 bytes", "1 byte"],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "Which operator is used to access the address of a variable?",
        options: ["*", "&", "#", "@"],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: "What does NULL represent in C?",
        options: ["Zero", "Empty string", "Null pointer", "Undefined"],
        correctAnswer: 2,
      },
      {
        id: 6,
        question: "Which function is used to allocate memory dynamically?",
        options: ["alloc()", "malloc()", "new()", "memalloc()"],
        correctAnswer: 1,
      },
      {
        id: 7,
        question: "What is the correct way to declare a pointer in C?",
        options: ["int ptr;", "int *ptr;", "int &ptr;", "pointer int ptr;"],
        correctAnswer: 1,
      },
      {
        id: 8,
        question: "Which loop is guaranteed to execute at least once?",
        options: ["for loop", "while loop", "do-while loop", "foreach loop"],
        correctAnswer: 2,
      },
      {
        id: 9,
        question: "What is the return type of the main function?",
        options: ["void", "int", "char", "float"],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: "Which operator is used for modulus operation?",
        options: ["/", "%", "mod", "//"],
        correctAnswer: 1,
      },
    ],
  },
  cpp: {
    id: "cpp",
    title: "C++ Programming",
    description: "Evaluate your C++ and OOP concepts",
    icon: "⚙️",
    color: "linear-gradient(135deg, #6366f1, #4f46e5)",
    duration: 600,
    questions: [
      {
        id: 1,
        question: "What is the correct way to declare a class in C++?",
        options: [
          "class MyClass {}",
          "Class MyClass {}",
          "new class MyClass {}",
          "define class MyClass {}",
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: "Which header file is required for cout and cin?",
        options: ["<stdio.h>", "<iostream>", "<stdlib.h>", "<string>"],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: "What does OOP stand for?",
        options: [
          "Object-Oriented Programming",
          "Order Of Precedence",
          "Open-Source Programming",
          "Output-Oriented Process",
        ],
        correctAnswer: 0,
      },
      {
        id: 4,
        question:
          "Which access specifier makes members accessible only within the class?",
        options: ["public", "protected", "private", "internal"],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: "What is the correct syntax for inheritance in C++?",
        options: [
          "class Child extends Parent",
          "class Child : Parent",
          "class Child(Parent)",
          "class Child <- Parent",
        ],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: "Which keyword is used to prevent inheritance?",
        options: ["sealed", "final", "static", "const"],
        correctAnswer: 1,
      },
      {
        id: 7,
        question: "What is a constructor in C++?",
        options: [
          "A function that destroys objects",
          "A function that initializes objects",
          "A function that copies objects",
          "A function that compares objects",
        ],
        correctAnswer: 1,
      },
      {
        id: 8,
        question: "Which operator is overloadable in C++?",
        options: ["::", ".", "sizeof", "+"],
        correctAnswer: 3,
      },
      {
        id: 9,
        question: "What does the virtual keyword do?",
        options: [
          "Makes a variable virtual",
          "Enables runtime polymorphism",
          "Creates virtual memory",
          "Defines virtual functions only",
        ],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: "What is the correct way to declare a reference variable?",
        options: ["int ref;", "int *ref;", "int &ref = var;", "ref int = var;"],
        correctAnswer: 2,
      },
    ],
  },
  java: {
    id: "java",
    title: "Java Programming",
    description: "Challenge your Java programming skills",
    icon: "☕",
    color: "linear-gradient(135deg, #f97316, #ea580c)",
    duration: 600,
    questions: [
      {
        id: 1,
        question: "Which method is the entry point of a Java application?",
        options: ["start()", "main()", "run()", "init()"],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: "What is the default value of a boolean variable in Java?",
        options: ["true", "false", "null", "0"],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: "Which keyword is used to inherit a class in Java?",
        options: ["inherits", "extends", "implements", "super"],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "What is the size of char in Java?",
        options: ["8 bits", "16 bits", "32 bits", "64 bits"],
        correctAnswer: 1,
      },
      {
        id: 5,
        question:
          "Which package is automatically imported in every Java program?",
        options: ["java.util", "java.io", "java.lang", "java.awt"],
        correctAnswer: 2,
      },
      {
        id: 6,
        question: "What is encapsulation in Java?",
        options: [
          "Wrapping data and code together",
          "Creating multiple objects",
          "Using multiple classes",
          "Importing packages",
        ],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: "Which keyword is used to create an interface?",
        options: ["interface", "class", "abstract", "implements"],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: "What does JVM stand for?",
        options: [
          "Java Virtual Machine",
          "Java Variable Method",
          "Java Visual Module",
          "Java Version Manager",
        ],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: "Which collection class allows duplicate elements?",
        options: ["Set", "List", "Map", "Queue"],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: "What is the correct way to create an ArrayList?",
        options: [
          "ArrayList list = new ArrayList();",
          "List list = new List();",
          "ArrayList<String> list = new ArrayList<>();",
          "ArrayList list[];",
        ],
        correctAnswer: 2,
      },
    ],
  },
  python: {
    id: "python",
    title: "Python Programming",
    description: "Master Python programming concepts",
    icon: "🐍",
    color: "linear-gradient(135deg, #10b981, #059669)",
    duration: 600,
    questions: [
      {
        id: 1,
        question:
          "Which of the following is the correct way to print in Python?",
        options: [
          'echo("Hello")',
          'print("Hello")',
          'printf("Hello")',
          'console.log("Hello")',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: "What is the correct file extension for Python files?",
        options: [".pyth", ".pt", ".py", ".pyt"],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: "Which keyword is used to create a function in Python?",
        options: ["function", "def", "func", "define"],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "What is the output of: type([1, 2, 3])?",
        options: [
          '<class "array">',
          '<class "list">',
          '<class "tuple">',
          '<class "dict">',
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: "Which operator is used for exponentiation in Python?",
        options: ["^", "**", "exp", "pow"],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: "What is a correct syntax to create a dictionary?",
        options: [
          'dict = {"key": "value"}',
          'dict = ("key": "value")',
          'dict = ["key": "value"]',
          'dict = <"key": "value">',
        ],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: "Which method is used to add an element to a list?",
        options: ["add()", "append()", "insert()", "push()"],
        correctAnswer: 1,
      },
      {
        id: 8,
        question: "What does the len() function do?",
        options: [
          "Returns the length of an object",
          "Returns the last element",
          "Returns the type",
          "Returns the first element",
        ],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: "Which statement is used to handle exceptions?",
        options: ["try-catch", "try-except", "catch-throw", "error-handle"],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: "What is the correct way to import a module named math?",
        options: ["include math", "import math", "require math", "using math"],
        correctAnswer: 1,
      },
    ],
  },
  flutter: {
    id: "flutter",
    title: "Flutter Development",
    description: "Test your Flutter and Dart knowledge",
    icon: "📱",
    color: "linear-gradient(135deg, #06b6d4, #0891b2)",
    duration: 600,
    questions: [
      {
        id: 1,
        question: "What language is Flutter based on?",
        options: ["Java", "Kotlin", "Dart", "Swift"],
        correctAnswer: 2,
      },
      {
        id: 2,
        question: "Which widget is used to create a button in Flutter?",
        options: ["Button", "ElevatedButton", "PressButton", "ClickButton"],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: "What is a StatelessWidget?",
        options: [
          "A widget that has no state",
          "A widget that changes state",
          "A widget for layouts",
          "A widget for animations",
        ],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: "Which method is called when a StatefulWidget is created?",
        options: ["build()", "initState()", "createState()", "setState()"],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: "What is the purpose of setState() in Flutter?",
        options: [
          "To initialize state",
          "To update the UI when state changes",
          "To destroy state",
          "To create new state",
        ],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: "Which widget is used for scrollable content?",
        options: ["Container", "Scroll", "ListView", "ScrollView"],
        correctAnswer: 2,
      },
      {
        id: 7,
        question: "What does pubspec.yaml file contain?",
        options: [
          "Source code",
          "Dependencies and project configuration",
          "Widget definitions",
          "Database schema",
        ],
        correctAnswer: 1,
      },
      {
        id: 8,
        question: "Which widget is used to stack widgets on top of each other?",
        options: ["Row", "Column", "Stack", "Layer"],
        correctAnswer: 2,
      },
      {
        id: 9,
        question: "What is Hot Reload in Flutter?",
        options: [
          "Restarting the app",
          "Updating code changes instantly without losing state",
          "Reloading images",
          "Clearing cache",
        ],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: "Which widget is used for layout in a single row?",
        options: ["Column", "Stack", "Row", "Container"],
        correctAnswer: 2,
      },
    ],
  },
};

// App State
let currentPage = "home";
let currentQuiz = null;
let currentQuestionIndex = 0;
let selectedAnswers = {};
let timeLeft = 0;
let timerInterval = null;

// Initialize App
function init() {
  navigateTo("home");
}

// Navigation
function navigateTo(page, data = null) {
  currentPage = page;
  updateActiveNav();

  switch (page) {
    case "home":
      renderHomePage();
      break;
    case "quizzes":
      renderQuizzesPage();
      break;
    case "dashboard":
      renderDashboardPage();
      break;
    case "quiz":
      startQuiz(data);
      break;
    case "result":
      renderResultPage(data);
      break;
  }

  window.scrollTo(0, 0);
}

function updateActiveNav() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  const navMap = {
    home: "nav-home",
    quizzes: "nav-quizzes",
    quiz: "nav-quizzes",
    dashboard: "nav-dashboard",
    result: "nav-dashboard",
  };

  const activeNav = document.getElementById(navMap[currentPage]);
  if (activeNav) {
    activeNav.classList.add("active");
  }
}

// Home Page
function renderHomePage() {
  const app = document.getElementById("app");
  app.innerHTML = `
        <div class="hero">
            <div class="hero-content">
                <div class="hero-badge">
                    <span>🏆</span>
                    <span>Test Your Programming Skills</span>
                </div>
                <h1>
                    Master Programming<br>
                    <span class="hero-gradient">One Quiz at a Time</span>
                </h1>
                <p>
                    Challenge yourself with quizzes across C, C++, Java, Python, and Flutter. Track your progress and become a better developer.
                </p>
                <div class="hero-buttons">
                    <button class="btn btn-primary" onclick="navigateTo('quizzes')">
                        Start Learning
                    </button>
                    <button class="btn btn-secondary" onclick="navigateTo('dashboard')">
                        View Dashboard
                    </button>
                </div>
            </div>
        </div>
        
        <div class="features">
            <div class="section-header">
                <h2>Why Choose Our Platform?</h2>
                <p>Everything you need to excel in programming</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon" style="background: linear-gradient(135deg, #3b82f6, #06b6d4);">
                        📚
                    </div>
                    <h3>Multiple Languages</h3>
                    <p>Master C, C++, Java, Python, and Flutter with comprehensive quizzes designed for all skill levels.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon" style="background: linear-gradient(135deg, #10b981, #059669);">
                        🎯
                    </div>
                    <h3>Instant Feedback</h3>
                    <p>Get immediate results with detailed explanations to help you understand and improve your skills.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon" style="background: linear-gradient(135deg, #f97316, #ea580c);">
                        📈
                    </div>
                    <h3>Track Progress</h3>
                    <p>Monitor your performance over time with detailed analytics and personalized insights.</p>
                </div>
            </div>
        </div>
        
        <div class="cta-section">
            <h2>Ready to Start Your Journey?</h2>
            <p>Join thousands of developers improving their skills every day</p>
            <button class="btn btn-primary" onclick="navigateTo('quizzes')">
                Browse All Quizzes
            </button>
        </div>
    `;
}

// Quizzes Page
function renderQuizzesPage() {
  const app = document.getElementById("app");
  const quizzes = Object.values(quizData);

  app.innerHTML = `
        <div class="container">
            <div class="section-header">
                <h1 style="font-size: 3rem;">Choose Your Quiz</h1>
                <p>Select a programming language and test your knowledge with 10 challenging questions</p>
            </div>
            
            <div class="quiz-grid">
                ${quizzes
                  .map(
                    (quiz) => `
                    <div class="quiz-card" onclick="navigateTo('quiz', '${
                      quiz.id
                    }')">
                        <div class="quiz-card-header">
                            <div class="quiz-icon" style="background: ${
                              quiz.color
                            };">
                                ${quiz.icon}
                            </div>
                            <div class="quiz-duration">
                                <span>⏱️</span>
                                <span>${quiz.duration / 60} min</span>
                            </div>
                        </div>
                        <h3>${quiz.title}</h3>
                        <p>${quiz.description}</p>
                        <div class="quiz-info">
                            <span>❓</span>
                            <span>${quiz.questions.length} Questions</span>
                        </div>
                        <button class="btn btn-primary" style="width: 100%; background: ${
                          quiz.color
                        };" onclick="event.stopPropagation(); navigateTo('quiz', '${
                      quiz.id
                    }')">
                            Start Quiz
                        </button>
                    </div>
                `
                  )
                  .join("")}
            </div>
            
            <div style="background: linear-gradient(135deg, #1e293b, #334155); color: white; border-radius: 16px; padding: 2rem; margin-top: 3rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 2rem;">
                    <div>
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">How It Works</h3>
                        <ul style="color: #cbd5e1; line-height: 2;">
                            <li>• Each quiz contains 10 multiple-choice questions</li>
                            <li>• You have 10 minutes to complete each quiz</li>
                            <li>• Get instant results with detailed scoring</li>
                            <li>• Track your progress on the dashboard</li>
                        </ul>
                    </div>
                    <button class="btn btn-secondary" onclick="navigateTo('dashboard')">
                        View Dashboard
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Start Quiz
function startQuiz(quizId) {
  currentQuiz = quizData[quizId];
  currentQuestionIndex = 0;
  selectedAnswers = {};
  timeLeft = currentQuiz.duration;

  if (timerInterval) {
    clearInterval(timerInterval);
  }

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      submitQuiz();
    }
  }, 1000);

  renderQuizPage();
}

function renderQuizPage() {
  const app = document.getElementById("app");
  const question = currentQuiz.questions[currentQuestionIndex];
  const progress =
    ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;

  app.innerHTML = `
        <div class="container">
            <div class="quiz-header">
                <h1 class="quiz-title">${currentQuiz.title}</h1>
                <div class="timer ${
                  timeLeft < 60 ? "warning" : "normal"
                }" id="timer">
                    <span>⏱️</span>
                    <span id="timer-text">${formatTime(timeLeft)}</span>
                </div>
            </div>
            
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%;"></div>
            </div>
            <p class="progress-text">Question ${currentQuestionIndex + 1} of ${
    currentQuiz.questions.length
  }</p>
            
            <div class="question-card">
                <h2 class="question-text">${question.question}</h2>
                <div class="options">
                    ${question.options
                      .map(
                        (option, index) => `
                        <button class="option ${
                          selectedAnswers[question.id] === index
                            ? "selected"
                            : ""
                        }" onclick="selectAnswer(${question.id}, ${index})">
                            <div class="option-radio"></div>
                            <span>${option}</span>
                        </button>
                    `
                      )
                      .join("")}
                </div>
            </div>
            
            <div class="quiz-navigation">
                <button class="btn btn-outline" onclick="previousQuestion()" ${
                  currentQuestionIndex === 0
                    ? 'disabled style="opacity: 0.5; cursor: not-allowed;"'
                    : ""
                }>
                    Previous
                </button>
                
                <div class="question-numbers">
                    ${currentQuiz.questions
                      .map(
                        (q, index) => `
                        <button class="question-number ${
                          index === currentQuestionIndex
                            ? "current"
                            : selectedAnswers[q.id] !== undefined
                            ? "answered"
                            : ""
                        }" onclick="goToQuestion(${index})">
                            ${index + 1}
                        </button>
                    `
                      )
                      .join("")}
                </div>
                
                ${
                  currentQuestionIndex === currentQuiz.questions.length - 1
                    ? `
                    <button class="btn btn-primary" style="background: linear-gradient(135deg, #10b981, #059669);" onclick="submitQuiz()">
                        Submit Quiz
                    </button>
                `
                    : `
                    <button class="btn btn-primary" onclick="nextQuestion()">
                        Next
                    </button>
                `
                }
            </div>
            
            ${
              Object.keys(selectedAnswers).length < currentQuiz.questions.length
                ? `
                <div class="warning-box">
                    <span>⚠️</span>
                    <span>You have ${
                      currentQuiz.questions.length -
                      Object.keys(selectedAnswers).length
                    } unanswered question(s)</span>
                </div>
            `
                : ""
            }
        </div>
    `;
}

function selectAnswer(questionId, answerIndex) {
  selectedAnswers[questionId] = answerIndex;
  renderQuizPage();
}

function nextQuestion() {
  if (currentQuestionIndex < currentQuiz.questions.length - 1) {
    currentQuestionIndex++;
    renderQuizPage();
  }
}

function previousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuizPage();
  }
}

function goToQuestion(index) {
  currentQuestionIndex = index;
  renderQuizPage();
}

function updateTimer() {
  const timerText = document.getElementById("timer-text");
  const timer = document.getElementById("timer");
  if (timerText) {
    timerText.textContent = formatTime(timeLeft);
  }
  if (timer && timeLeft < 60) {
    timer.className = "timer warning";
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function submitQuiz() {
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  const correctAnswers = currentQuiz.questions.filter(
    (q) => selectedAnswers[q.id] === q.correctAnswer
  ).length;

  const score = Math.round(
    (correctAnswers / currentQuiz.questions.length) * 100
  );

  const result = {
    quizId: currentQuiz.id,
    quizTitle: currentQuiz.title,
    score: score,
    correct: correctAnswers,
    total: currentQuiz.questions.length,
    date: new Date().toISOString(),
  };

  // Save to localStorage
  const savedScores = JSON.parse(localStorage.getItem("quizScores") || "[]");
  savedScores.push(result);
  localStorage.setItem("quizScores", JSON.stringify(savedScores));

  navigateTo("result", result);
}

// Result Page
function renderResultPage(result) {
  const app = document.getElementById("app");

  const getGrade = (score) => {
    if (score >= 90) return { grade: "A+", color: "#10b981", bg: "#d1fae5" };
    if (score >= 80) return { grade: "A", color: "#10b981", bg: "#d1fae5" };
    if (score >= 70) return { grade: "B", color: "#3b82f6", bg: "#dbeafe" };
    if (score >= 60) return { grade: "C", color: "#f59e0b", bg: "#fef3c7" };
    return { grade: "D", color: "#ef4444", bg: "#fee2e2" };
  };

  const getMessage = (score) => {
    if (score >= 90) return "Outstanding! You're a master!";
    if (score >= 80) return "Excellent work! Keep it up!";
    if (score >= 70) return "Good job! Room for improvement.";
    if (score >= 60) return "Not bad! Practice more.";
    return "Keep learning and try again!";
  };

  const gradeInfo = getGrade(result.score);

  app.innerHTML = `
        <div class="container results-container">
            <div class="trophy-icon">🏆</div>
            <h1 class="results-title">Quiz Complete!</h1>
            <p class="results-message">${getMessage(result.score)}</p>
            
            <div class="results-card">
                <div class="results-grid">
                    <div class="result-item">
                        <div class="result-circle" style="background: ${
                          gradeInfo.bg
                        }; color: ${gradeInfo.color};">
                            ${gradeInfo.grade}
                        </div>
                        <p class="result-label">Grade</p>
                    </div>
                    <div class="result-item">
                        <div class="result-circle" style="background: #dbeafe; color: #2563eb;">
                            ${result.score}%
                        </div>
                        <p class="result-label">Score</p>
                    </div>
                    <div class="result-item">
                        <div class="result-circle" style="background: #d1fae5; color: #059669;">
                            ${result.correct}/${result.total}
                        </div>
                        <p class="result-label">Correct Answers</p>
                    </div>
                </div>
                
                <div class="performance-bar">
                    <div class="performance-header">
                        <span>Performance</span>
                        <span>${result.score}%</span>
                    </div>
                    <div class="performance-track">
                        <div class="performance-fill" style="width: ${
                          result.score
                        }%;"></div>
                    </div>
                </div>
                
                <div class="stats-row">
                    <div class="stat-box correct">
                        <span class="stat-box-icon">✅</span>
                        <div>
                            <div class="stat-box-value" style="color: #059669;">${
                              result.correct
                            }</div>
                            <div class="stat-box-label" style="color: #059669;">Correct</div>
                        </div>
                    </div>
                    <div class="stat-box incorrect">
                        <span class="stat-box-icon">❌</span>
                        <div>
                            <div class="stat-box-value" style="color: #dc2626;">${
                              result.total - result.correct
                            }</div>
                            <div class="stat-box-label" style="color: #dc2626;">Incorrect</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="info-card">
                <div>
                    <h3>${result.quizTitle}</h3>
                    <p>Completed on ${new Date(result.date).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}</p>
                </div>
                <span style="font-size: 3rem;">🎯</span>
            </div>
            
            <div class="results-actions">
                <button class="btn btn-primary" onclick="navigateTo('quizzes')">
                    <span>🔄</span>
                    Take Another Quiz
                </button>
                <button class="btn btn-outline" onclick="navigateTo('dashboard')">
                    <span>🎯</span>
                    View Dashboard
                </button>
                <button class="btn btn-outline" onclick="navigateTo('home')">
                    <span>🏠</span>
                    Go Home
                </button>
            </div>
        </div>
    `;
}

// Dashboard Page
function renderDashboardPage() {
  const app = document.getElementById("app");
  const scores = JSON.parse(localStorage.getItem("quizScores") || "[]");

  let stats = {
    totalQuizzes: 0,
    averageScore: 0,
    bestScore: 0,
    totalAttempts: 0,
  };

  if (scores.length > 0) {
    const total = scores.reduce((sum, score) => sum + score.score, 0);
    const avg = Math.round(total / scores.length);
    const best = Math.max(...scores.map((s) => s.score));

    stats = {
      totalQuizzes: new Set(scores.map((s) => s.quizId)).size,
      averageScore: avg,
      bestScore: best,
      totalAttempts: scores.length,
    };
  }

  const getScoreClass = (score) => {
    if (score >= 80) return "high";
    if (score >= 60) return "medium";
    return "low";
  };

  const getGrade = (score) => {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    return "D";
  };

  app.innerHTML = `
        <div class="container">
            <div class="section-header" style="text-align: left; margin-bottom: 2rem;">
                <h1 style="font-size: 2.5rem;">Dashboard</h1>
                <p>Track your progress and performance</p>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card" style="border-left: 4px solid #3b82f6;">
                    <div class="stat-header">
                        <span class="stat-title">Total Quizzes</span>
                        <span class="stat-icon" style="color: #3b82f6;">📚</span>
                    </div>
                    <div class="stat-value">${stats.totalQuizzes}</div>
                    <div class="stat-label">Unique quizzes taken</div>
                </div>
                
                <div class="stat-card" style="border-left: 4px solid #10b981;">
                    <div class="stat-header">
                        <span class="stat-title">Average Score</span>
                        <span class="stat-icon" style="color: #10b981;">🎯</span>
                    </div>
                    <div class="stat-value">${stats.averageScore}%</div>
                    <div class="stat-label">Overall performance</div>
                </div>
                
                <div class="stat-card" style="border-left: 4px solid #f59e0b;">
                    <div class="stat-header">
                        <span class="stat-title">Best Score</span>
                        <span class="stat-icon" style="color: #f59e0b;">🏆</span>
                    </div>
                    <div class="stat-value">${stats.bestScore}%</div>
                    <div class="stat-label">Your highest achievement</div>
                </div>
                
                <div class="stat-card" style="border-left: 4px solid #8b5cf6;">
                    <div class="stat-header">
                        <span class="stat-title">Total Attempts</span>
                        <span class="stat-icon" style="color: #8b5cf6;">📈</span>
                    </div>
                    <div class="stat-value">${stats.totalAttempts}</div>
                    <div class="stat-label">Quiz attempts made</div>
                </div>
            </div>
            
            <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin-bottom: 2rem;">
                <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #3b82f6;">🏅</span>
                    Recent Quiz Attempts
                </h2>
                
                ${
                  scores.length === 0
                    ? `
                    <div class="empty-state">
                        <div class="empty-icon">⏱️</div>
                        <p>No quiz attempts yet</p>
                        <button class="btn btn-primary" onclick="navigateTo('quizzes')">
                            Take Your First Quiz
                        </button>
                    </div>
                `
                    : `
                    <div class="score-list">
                        ${scores
                          .slice()
                          .reverse()
                          .slice(0, 10)
                          .map(
                            (score) => `
                            <div class="score-item">
                                <div class="score-left">
                                    <div class="grade-circle">${getGrade(
                                      score.score
                                    )}</div>
                                    <div class="score-info">
                                        <h4>${score.quizTitle}</h4>
                                        <p>${new Date(
                                          score.date
                                        ).toLocaleDateString("en-US", {
                                          year: "numeric",
                                          month: "short",
                                          day: "numeric",
                                          hour: "2-digit",
                                          minute: "2-digit",
                                        })}</p>
                                    </div>
                                </div>
                                <div class="score-right">
                                    <div class="score-percentage ${getScoreClass(
                                      score.score
                                    )}">${score.score}%</div>
                                    <div class="score-details">${
                                      score.correct
                                    }/${score.total} correct</div>
                                </div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                `
                }
            </div>
            
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <button class="btn btn-primary" onclick="navigateTo('quizzes')">
                    Take Another Quiz
                </button>
                <button class="btn btn-outline" onclick="clearHistory()">
                    Clear History
                </button>
            </div>
        </div>
    `;
}

function clearHistory() {
  if (confirm("Are you sure you want to clear all scores?")) {
    localStorage.removeItem("quizScores");
    navigateTo("dashboard");
  }
}

// Initialize on load
window.addEventListener("DOMContentLoaded", init);
