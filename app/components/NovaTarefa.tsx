import React, { useState } from 'react';

type Props = {
  onAdd: (titulo: string) => void;
};

export default function NovaTarefa({ onAdd }: Props) {
  const [titulo, setTitulo] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (titulo.trim()) {
      onAdd(titulo);
      setTitulo('');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Nova tarefa"
        style={{
          padding: '10px',
          width: '70%',
          borderRadius: '5px',
          border: '1px solid #ccc',
          marginRight: '10px',
        }}
      />
      <button
        type="submit"
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Adicionar
      </button>
    </form>
  );
}
