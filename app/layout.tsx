import './globals.css';

export const metadata = {
  title: 'Gestor de Tarefas',
  description: 'App simples de tarefas com contagem e testes unitários',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f4f4f9',
          color: '#333',
        }}
      >
        <header
          style={{
            backgroundColor: '#0000FF',
            color: 'white',
            padding: '20px 0',
            textAlign: 'center',
            fontSize: '1.5rem',
          }}
        >
          Gestor de Tarefas
        </header>
        <main
          style={{
            maxWidth: '800px',
            margin: '20px auto',
            padding: '20px',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          }}
        >
          {children}
        </main>
        <footer
          style={{
            textAlign: 'center',
            padding: '10px 0',
            fontSize: '0.9rem',
            backgroundColor: '#0000FF',
            color: 'white',
            marginTop: '20px',
            position: 'fixed',
            bottom: 0,
            width: '100%',
          }}
        >
          Feito com  Next.js 15
        </footer>
      </body>
    </html>
  );
}
