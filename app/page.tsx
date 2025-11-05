import React from 'react';
import { fetchTarefas } from '../lib/tarefas';
import TarefasManager from './components/TarefasManager';

export default async function Page() {
  const tarefas = await fetchTarefas();

  return (
    <div>
      <TarefasManager initialTarefas={tarefas} />
    </div>
  );
}
