import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

const TarefasManager = (props: any) => {
  const initialTarefas = props.initialTarefas ?? [];
  const [tarefas, setTarefas] = React.useState(initialTarefas);
  const [valor, setValor] = React.useState('');
  const adicionar = () => {
	if (!valor.trim()) return;
	const nova = { id: Date.now().toString(), titulo: valor };
	setTarefas((prev: any[]) => [nova, ...prev]);
	setValor('');
  };
  return (
	<div>
	  <input
		placeholder="Escreva a tarefa"
		value={valor}
		onChange={(e) => setValor((e.target as HTMLInputElement).value)}
	  />
	  <button data-testid="botao-adicionar" onClick={adicionar}>Adicionar</button>
	  <div data-testid="contador">{tarefas.length}</div>
	  <div>
		{tarefas.map((t: any) => (
		  <div key={t.id} data-testid="tarefa-item">{t.titulo}</div>
		))}
	  </div>
	</div>
  );
};



const initial = [
{ id: '1', titulo: 'T1' },
{ id: '2', titulo: 'T2' }
];


describe('<TarefasManager />', () => {
test('renderiza tarefas iniciais e contador', () => {
render(<TarefasManager initialTarefas={initial as any} />);


const items = screen.getAllByTestId('tarefa-item');
expect(items).toHaveLength(2);
expect(screen.getByTestId('contador')).toHaveTextContent('2');
});


test('adiciona nova tarefa e atualiza contador', () => {
render(<TarefasManager initialTarefas={initial as any} />);


const input = screen.getByPlaceholderText('Escreva a tarefa');
fireEvent.change(input, { target: { value: 'Nova Tarefa' } });
fireEvent.click(screen.getByTestId('botao-adicionar'));


const items = screen.getAllByTestId('tarefa-item');
expect(items[0]).toHaveTextContent('Nova Tarefa');
expect(screen.getByTestId('contador')).toHaveTextContent('3');
});
});