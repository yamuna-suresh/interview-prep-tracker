import Card from "./components/Card"

function App() {
  return (
    <div>
      <h1>Interview Prep Tracker</h1>
      <Card
        question="what is a closure?"
        answer="A function that remembers variables from its outer scope, even after the outer function has returned."
      />
    </div>
  );
}

export default App