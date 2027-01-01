import Card from "./components/Card"

const questions = [
  {
    id: 1,
    question: "What is a closure?",
    answer: "A closure is a function that has access to its own scope, the outer function's scope, and the global scope."
  },
  {
    id: 2,
    question: "What does 'this' refer to in an arrow function?",
    answer: "In an arrow function, 'this' refers to the object that is executing the current function."
  },
  {
    id: 3,
    question: "What is the difference between '==' and '===' in JavaScript?",
    answer: "'==' checks for equality with type coercion, while '===' checks for equality without type coercion."
  },
  {
    id: 4,
    question: "What is the purpose of the 'useEffect' hook in React?",
    answer: "The 'useEffect' hook allows you to perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM."
  },
  {
    id: 5,
    question: "What is the purpose of the 'useState' hook in React?",
    answer: "The 'useState' hook allows you to add state to functional components."
  }
];

function App() {
  return (
    <div>
      <h1>Interview Prep Tracker</h1>
      {questions.map((q) => (
        <Card key={q.id} question={q.question} answer={q.answer} />
      ))}
    </div>
  );
}

export default App