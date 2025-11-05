# Next.js 15 - Todo com testes


Instalação


1. Clone o repositório

2. `npm install`


Executar em modo dev:

npm run dev

Executar testes:


npm test

Observações
- Os dados são simulados (lib/tarefas.ts) usando `Promise.resolve`.
- `app/page.tsx` é um Server Component que passa dados iniciais para um Client Component `TarefasManager`.
- Os testes cobrem: formulário (validação e submissão), hook (`useContadorDeTarefas`) e renderização do manager.