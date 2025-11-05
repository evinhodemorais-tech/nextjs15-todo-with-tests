import React from 'react';
import { Tarefa } from '../../lib/tarefas';


export default function TarefaList({ tarefas }: { tarefas: Tarefa[] }) {
if (!tarefas || tarefas.length === 0) return <p>Nenhuma tarefa.</p>;


return (
<ul>
{tarefas.map(t => (
<li key={t.id} data-testid="tarefa-item">{t.titulo}</li>
))}
</ul>
);
}