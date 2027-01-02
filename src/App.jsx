import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Header } from './components/Header';
import { uploadAllToFirebase } from './uploadData';

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <button
        onClick={uploadAllToFirebase}
        style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 99999, padding: '14px 20px', background: '#6400dc', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        Գցել տվյալները Firebase
      </button>
    </BrowserRouter>
  );
}
