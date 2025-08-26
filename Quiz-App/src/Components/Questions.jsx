export default function Questions({ question, onAnswerClick }) {
  return (
    <div className="questions">
      <h2>{question.question}?</h2>
      <ul className="answers">
        {question.answers.map((answer) => (
          <li key={answer.text}>
            <button onClick={() => onAnswerClick(answer.isCorrect)}>
              {answer.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
