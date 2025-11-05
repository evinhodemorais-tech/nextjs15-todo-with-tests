import { renderHook } from '@testing-library/react';
import useContadorDeTarefas from '../hooks/useContadorDeTarefas';

describe('useContadorDeTarefas', () => {
  test('retorna 0 quando array vazio', () => {
    const { result } = renderHook(() => useContadorDeTarefas([]));
    expect(result.current).toBe(0);
  });

  test('retorna o tamanho correto do array', () => {
    const tarefas = [
      { id: '1', titulo: 'A' },
      { id: '2', titulo: 'B' },
    ];
    const { result } = renderHook(() => useContadorDeTarefas(tarefas as any));
    expect(result.current).toBe(2);
  });
});
