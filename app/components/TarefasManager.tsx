"use client";

import React, { useState } from 'react';
import NovaTarefa from './NovaTarefa';
import useContadorDeTarefas from '../../hooks/useContadorDeTarefas';

type Tarefa = {
  id: string;
  titulo: string;
};

type Props = {
  initialTarefas: Tarefa[];
};

export default function TarefasManager({ initialTarefas }: Props) {
  const [tarefas, setTarefas] = useState(initialTarefas);
  const contador = useContadorDeTarefas(tarefas);

  function handleAdd(titulo: string) {
    setTarefas([...tarefas, { id: Date.now().toString(), titulo }]);
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Você possui {contador} tarefas</h2>
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {tarefas.map((tarefa) => (
          <li
            key={tarefa.id}
            style={{
              backgroundColor: '#f9f9f9',
              border: '1px solid #e0e0e0',
              padding: '10px',
              marginBottom: '8px',
              borderRadius: '5px',
            }}
          >
            {tarefa.titulo}
          </li>
        ))}
      </ul>
      <NovaTarefa onAdd={handleAdd} />
    </div>
  );
}
