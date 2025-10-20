import { useState } from 'react';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');

  const handleCleanText = () => {
    let text = inputText
      .replace(/\.+/g, ' ')          // Replace one or more dots with a single space
      .replace(/[^a-zA-Z0-9\s]/g, '')   // Remove all other symbols except letters and spaces
      .replace(/\s+/g, ' ')          // Replace multiple spaces with a single space
      .trim()
      .toLowerCase();                 // Convert all to lowercase

    // Capitalize only the first letter of the sentence
    if (text.length > 0) {
      text = text.charAt(0).toUpperCase() + text.slice(1);
    }

    setInputText(text); // Replace input with cleaned text
  }

  return (
    <div className="app-container">
      <h1>🛸 Futuristic Text Cleaner</h1>
      <textarea
        className="input-area"
        rows="5"
        placeholder="Enter your ugly text..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      ></textarea>
      <button className="clean-btn" onClick={handleCleanText}>
        Clean Text
      </button>
    </div>
  );
}

export default App;
