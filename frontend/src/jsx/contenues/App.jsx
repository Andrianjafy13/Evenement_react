// frontend/src/App.jsx
import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then(res => res.text())
      .then(data => setMessage(data));
  }, []);

  return (
    <div>
      <h1>Frontend Événement 🎉</h1>
      <p>Message du backend : {message}</p>
    </div>
  );
}

export default App;
