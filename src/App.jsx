import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "Which of the following is used to style web pages?",
    options: ["HTML", "JavaScript", "CSS", "Java"],
    correctAnswer: 2
  },
  {
    question: "CSS stands for ?",
    options: [
      "Cascading Style Sheet",
      "Cascading Sheet Style",
      "Cascade Sheet Style",
      "Cascade Style Sheet"
    ],
    correctAnswer: 0
  },
  {
    question: "React is",
    options: ["Library", "Framework", "Language", "Tool"],
    correctAnswer: 0
  },
  {
    question: "JavaScript is used to",
    options: [
      "Write business logic",
      "Define structure",
      "Style web page",
      "Create frontend"
    ],
    correctAnswer: 0
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }

    setSelectedOption(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  const percentage = (score / questions.length) * 100;

  return (
    <div className="container">
      <h1>Quiz App</h1>

      {showResult ? (
        <div className="result">
          <h2
            style={{
              color: score === questions.length ? "green" : "black"
            }}
          >
            Quiz Completed 
          </h2>
          <p
            style={{
              color: score === questions.length ? "green" : "red",
              fontWeight: "bold"
            }}
          >
            Score: {score} / {questions.length}
          </p>

          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz">
          <h3>
            Question {currentQuestion + 1} of {questions.length}
          </h3>

          <p className="question">
            {questions[currentQuestion].question}
          </p>

          {questions[currentQuestion].options.map((option, index) => (
            <label key={index} className="option">
              <input
                type="radio"
                name="option"
                checked={selectedOption === index}
                onChange={() => setSelectedOption(index)}
              />
              {option}
            </label>
          ))}

          <button
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
