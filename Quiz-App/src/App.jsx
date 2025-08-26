import { useState } from "react";
import Questions from "./Components/Questions";
import questions from "../utils/questions.json";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  console.log(userAnswers);

  function handleAnswerClick(correctAnswer) {
    setCurrentQuestion((prev) => prev + 1);
    setUserAnswers((prev) => [...prev, correctAnswer]);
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
    </div>
  );
}

export default App;
