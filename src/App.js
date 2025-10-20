// src/App.js
import { useState } from 'react';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');

  const handleCleanText = () => {
    let text = inputText
      .replace(/\.+/g, ' ')          // Replace one or more dots with a single space
      .replace(/[^a-zA-Z\s]/g, '')   // Remove all other symbols except letters and spaces
      .replace(/\s+/g, ' ')          // Replace multiple spaces with a single space
      .trim()                         // Remove leading/trailing spaces
      .toLowerCase();                 // Convert all to lowercase

    // Capitalize first letter of each word
    text = text.split(' ').map(word => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');

    setInputText(text); // Replace input with cleaned text
  }

  return (
    <div className="App" style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Ugly Text Cleaner</h1>
      <textarea
        rows="5"
        style={{ width: '100%', fontSize: '16px' }}
        placeholder="Enter ugly text..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      ></textarea>
      <button
        onClick={handleCleanText}style={{ marginTop: '10px', padding: '10px 20px', fontSize: '16px', backgroundColor: 'blue' }}
        
      >
        Clean Text
      </button>
    </div>
  );
}

export default App;
