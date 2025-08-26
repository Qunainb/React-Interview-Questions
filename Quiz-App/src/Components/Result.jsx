export default function Result({ answers, question, onReset }) {
  const correctAnswer = answers.filter((answer) => answer).length;

  console.log(answers);

  return (
    <div className="results">
      <h2>Results</h2>
      <p>
        You answered {correctAnswer} out of {question.length} questions
        <span onClick={onReset}>Click here to retry</span>
      </p>

      <ul>
        {question.map((question, index) => (
          <li key={index} data-correct={answers[index]}>
            Q{index + 1}. {question.question}
          </li>
        ))}
      </ul>
    </div>
  );
}
