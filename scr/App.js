import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [cards, setCards] = useState([]);
  const [types, setTypes] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cargar tipos al inicio
  useEffect(() => {
    axios.get('http://localhost:4000/api/types')
      .then(res => setTypes(res.data))
      .catch(err => console.error(err));
  }, []);

  // Cargar cartas cuando cambia el tipo
  useEffect(() => {
    const params = selectedType ? { params: { type: selectedType } } : {};
    axios.get('http://localhost:4000/api/cards', params)
      .then(res => {
        setCards(res.data);
        setCurrentIndex(0); // reset al cambiar filtro
      })
      .catch(err => console.error(err));
  }, [selectedType]);

  const currentCard = cards[currentIndex] || null;

  const handleNext = () => {
    if (cards.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    if (cards.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Galería de cartas Pokémon</h1>

      {/* Desplegable de tipos */}
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="type-select">Tipo: </label>
        <select
          id="type-select"
          value={selectedType}
          onChange={handleTypeChange}
        >
          <option value="">Todos</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Carta actual */}
      {currentCard ? (
        <div>
          <h2>{currentCard.name} ({currentCard.type})</h2>
          <img
            src={currentCard.image_url}
            alt={currentCard.name}
            style={{ maxWidth: '300px', borderRadius: '8px' }}
          />
        </div>
      ) : (
        <p>No hay cartas para mostrar.</p>
      )}

      {/* Botones de navegación */}
      <div style={{ marginTop: '20px' }}>
        <button onClick={handlePrev} disabled={cards.length === 0}>
          Anterior
        </button>
        <button
          onClick={handleNext}
          disabled={cards.length === 0}
          style={{ marginLeft: '10px' }}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default App;
