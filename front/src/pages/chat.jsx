// src/pages/Chat.jsx
import React, { useEffect, useState, useRef } from 'react';
import chatData from './chatData.json';

function Chat() {
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    setMessages(chatData);
  }, []);

  // Scroll automático al final
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#222', // fondo gris oscuro
        color: '#fff',
        height: 'calc(100vh - 50px)', // altura menos header
      }}
    >
      {/* Mensajes */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: msg.sender === 'user' ? '#1a1a1a' : '#333',
              border: `1px solid ${msg.sender === 'user' ? '#ff6f00' : '#0066ff'}`,
              borderRadius: '10px',
              padding: '8px 12px',
              maxWidth: '70%',
              wordBreak: 'break-word',
            }}
          >
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      {/* Input para escribir */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '10px',
          gap: '10px',
          borderTop: '1px solid #444',
          backgroundColor: '#111',
        }}
      >
        {/* Botón + a la izquierda */}
        <button
          style={{
            backgroundColor: '#333',
            border: 'none',
            color: '#fff',
            padding: '8px',
            borderRadius: '50%',
            cursor: 'pointer',
          }}
        >
          +
        </button>

        {/* Input */}
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          style={{
            flex: 1,
            padding: '8px 40px 8px 40px', // espacio para iconos dentro
            borderRadius: '20px',
            border: '1px solid #444',
            backgroundColor: '#222',
            color: '#fff',
            outline: 'none',
          }}
        />

        {/* Micrófono */}
        <button
          style={{
            backgroundColor: '#333',
            border: 'none',
            color: '#fff',
            padding: '8px',
            borderRadius: '50%',
            cursor: 'pointer',
          }}
        >
          🎤
        </button>

        {/* Botón enviar */}
        <button
          style={{
            backgroundColor: '#ff6f00',
            border: 'none',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
          }}
        >
          Enviar
        </button>
      </div>
    </div>
  );
}

export default Chat;
