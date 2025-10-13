// src/pages/index.jsx
import React from 'react';
import Header from './Header';
import Navbar from './Navbar';
import Chat from './Chat';

export default function HomePage() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: 'white',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column', // columna: header arriba, resto abajo
      }}
    >
      {/* Header arriba */}
      <Header />

      {/* Contenedor principal debajo del header */}
      <div
        style={{
          display: 'flex',
          flex: 1, // ocupa todo el espacio restante
          overflow: 'hidden',
        }}
      >
        {/* Navbar a la izquierda */}
        <Navbar />

        {/* Chat al lado derecho */}
        <Chat />
      </div>
    </div>
  );
}
