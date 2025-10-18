import { useState } from 'react'
import './App.css'
import imageRickMorty from './img/rick-morty.png'
import Characters from './components/Characters'

/**
 * Main App Component
 * Manages the Rick and Morty character search application
 */
function App() {

  // State to store the fetched characters from API (null when on home page)
  const [characters, setCharacters] = useState(null);

  /**
   * Fetches characters from Rick and Morty API
   * Sets the characters state with the results
   */
  const reqApi = async () => {
    const api = await fetch("https://rickandmortyapi.com/api/character");
    const characterApi = await api.json();

    setCharacters(characterApi.results);
  };



  return (
    <div className='App'>
      <header className="App-header">
        <h1 className='title'> Rick & Morty</h1>

        {/* Conditional rendering: Show Characters component if data exists, otherwise show home page */}
        {characters ? (
          <Characters characters={characters} setCharacters={setCharacters} />
        ) : (
          <>
            <img src={imageRickMorty} alt="Rick & Morty" className='img-home' />
            <button onClick={reqApi} className='btn-search'>Search Characters</button>
          </>
        )}
      </header>

      {/* Watermark footer */}
      <footer className="watermark-footer">
        <p>Created by Victor Baeza Orellana / Aquiles | Rick & Morty © 2025</p>
        <p className="watermark-subtitle">Powered by Rick and Morty API</p>
      </footer>
    </div>

  );
}

export default App
