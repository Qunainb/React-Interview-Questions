import { useState } from "react";
import Questions from "./Components/Questions";
import questions from "../utils/questions.json";
import Result from "./Components/Result";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  console.log(userAnswers);

  function handleAnswerClick(correctAnswer) {
    setCurrentQuestion((prev) => prev + 1);
    setUserAnswers((prev) => [...prev, correctAnswer]);
  }

  function handleReset() {
    setCurrentQuestion(0);
    setUserAnswers([]);
  }
  return (
    <div className="container">
      <h1>Quiz App</h1>
      {currentQuestion < questions.length && (
        <Questions
          question={questions[currentQuestion]}
          onAnswerClick={handleAnswerClick}
        />
      )}
      {currentQuestion === questions.length && (
        <Result
          answers={userAnswers}
          question={questions}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default App;
