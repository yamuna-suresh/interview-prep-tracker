import { useState } from "react";

function Card({ question, answer }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="card">
        <h2>{question}</h2>
        {showAnswer && <p>{answer}</p>}
        <button onClick={() => setShowAnswer(!showAnswer)}>
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
    </div>
  );
}

export default Card