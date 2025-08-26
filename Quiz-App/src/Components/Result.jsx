export default function Result({ answers, question, onReset }) {
  const correctAnswer = answers.filter((answer) => answer).length;

  return (
    <div className="results">
      <h2>Results</h2>
      <p>
        You answered {correctAnswer} out of {question.length} questions
        <span onClick={onReset}>Click here to retry</span>
      </p>

      <ul>
        {question.map((question, index) => {
          const correctOption = question.answers.find(
            (answer) => answer.isCorrect
          );
          console.log(correctOption);

          return (
            <li key={index} data-correct={answers[index]}>
              Q{index + 1}. {question.question}
              {!answers[index] && (
                <p className="correct-answer">
                  Correct Answer: {correctOption.text}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
