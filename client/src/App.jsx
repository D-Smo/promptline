import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    fetch('/api/prompts')
      .then((res) => res.json())
      .then((data) => setPrompts(data));
  }, []);

  return (
    <div>
      <h1>Promptline</h1>
      <ul>
        {prompts.map((prompt) => (
          <li key={prompt.id}>{prompt.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
