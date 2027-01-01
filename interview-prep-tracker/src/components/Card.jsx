function Card({ question, answer }) {
  return (
    <div className="card">
        <h2>{question}</h2>
        <p>{answer}</p>
    </div>
  );
}

export default Card