import { useMemo } from 'react';

export default function useContadorDeTarefas(tarefas: any[]) {
  return useMemo(() => tarefas.length, [tarefas]);
}
