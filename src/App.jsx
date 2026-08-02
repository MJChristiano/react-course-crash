import './App.css';

function App() {
  const studentName = 'Michael';
  const todayGoal = 'Understand JSX and how React renders UI';
  const basicsLearned = [
    'A component is just a JavaScript function that returns JSX.',
    'JSX looks like HTML, but it is JavaScript under the hood.',
    'You can inject variables into JSX with curly braces: {variable}.',
    'Changes in code update the UI instantly with the dev server.',
  ];

  return (
    <main className="app">
      <section className="card">
        <p className="eyebrow">React Course Crash</p>
        <h1>Welcome, {studentName}</h1>
        <p>
          Today&apos;s goal: <strong>{todayGoal}</strong>
        </p>

        <h2>What this file teaches</h2>
        <ul>
          {basicsLearned.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Next Up</h2>
        <p>Next lesson: break this screen into reusable components.</p>
      </section>
    </main>
  );
}

export default App;
