import { useState } from "react";

function Card({ question, answer, rating, onRate }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="card">
        <h2>{question}</h2>

        {showAnswer && (
            <>
                <p>{answer}</p>
                <div className="rating">
                    <button onClick={() => onRate(true)}>Knew it</button>
                    <button onClick={() => onRate(false)}>Missed it</button>
                </div>
            </>
        )}

        {rating === true && <p className="knew">Great job! You knew the answer.</p>}
        {rating === false && <p className="missed">Don't worry! Keep practicing.</p>}

        <button onClick={() => setShowAnswer(!showAnswer)}>
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
    </div>
  );
}

export default Card