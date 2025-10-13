// src/pages/Navbar.jsx
import React, { useState } from 'react';

const chats = [
  { id: 1, name: 'Chat 1', img: '/img1.webp' },
  { id: 2, name: 'Chat 2', img: '/img1.webp' },
  { id: 3, name: 'Chat 3', img: '/img1.webp' },
  { id: 4, name: 'Chat 4', img: '/img1.webp' },
  { id: 5, name: 'Chat 5', img: '/img1.webp' },
  { id: 6, name: 'Chat 6', img: '/img1.webp' },
  { id: 7, name: 'Chat 7', img: '/img1.webp' },
  { id: 8, name: 'Chat 8', img: '/img1.webp' },
  { id: 9, name: 'Chat 9', img: '/img1.webp' },
  { id: 10, name: 'Chat 10', img: '/img1.webp' },
  { id: 11, name: 'Chat 11', img: '/img1.webp' },
  { id: 12, name: 'Chat 12', img: '/img1.webp' },
  { id: 13, name: 'Chat 13', img: '/img1.webp' },
  { id: 14, name: 'Chat 14', img: '/img1.webp' },
  { id: 15, name: 'Chat 15', img: '/img1.webp' },
];


function Navbar({ onSelectChat }) {
  const [selectedChat, setSelectedChat] = useState(null);

  const handleClick = (chat) => {
    setSelectedChat(chat.id);
    onSelectChat(chat); // notifica al componente padre
  };

  return (
    <div
      style={{
        width: '250px',
        height: 'calc(100vh - 50px)', // alto total menos el header
        backgroundColor: '#333', // gris oscuro
        overflowY: 'auto',
        padding: '10px',
        boxSizing: 'border-box',
      }}
    >
      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => handleClick(chat)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px',
            marginBottom: '10px',
            backgroundColor: selectedChat === chat.id ? '#555' : '#444',
            borderRadius: '8px',
            cursor: 'pointer',
            color: 'white',
          }}
        >
          <img
            src={chat.img}
            alt={chat.name}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%', // imagen circular
              objectFit: 'cover',
            }}
          />
          <span>{chat.name}</span>
        </div>
      ))}
    </div>
  );
}

export default Navbar;
