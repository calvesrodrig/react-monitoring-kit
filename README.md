# React Monitoring Kit

Biblioteca React para captura e monitoramento de erros que quebram a aplicação.

## Instalação

```bash
npm install react-monitoring-kit
```

## Uso básico

```tsx
import { ErrorMonitoringProvider } from 'react-monitoring-kit';

function App() {
  return (
    <ErrorMonitoringProvider
      config={{
        onError: (errorDetails) => {
          // Enviar para seu serviço de logging
          console.log('Erro capturado:', errorDetails);
          
          // Exemplo: enviar para API
          fetch('/api/log-error', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(errorDetails),
          });
        },
      }}
    >
      <SuaAplicacao />
    </ErrorMonitoringProvider>
  );
}
```

## Recursos

- 🎯 Captura erros que quebram componentes React
- 📊 Extrai informações detalhadas (stack trace, componente, URL, linha, arquivo)
- 🔧 Contexto customizável
- 🚀 TypeScript first
- 📦 Zero dependências obrigatórias (exceto React)
- 🛣️ Suporte opcional para React Router

## Uso avançado

### Com React Router

```tsx
import { ErrorMonitoringProvider, useRouteTracking } from 'react-monitoring-kit';
import { BrowserRouter } from 'react-router-dom';

function RouteTracker() {
  useRouteTracking();
  return null;
}

function App() {
  return (
    <ErrorMonitoringProvider
      config={{
        onError: (errorDetails) => {
          // errorDetails.additionalContext.route terá informações da rota
          console.log('Erro na rota:', errorDetails.additionalContext?.route);
        },
      }}
    >
      <BrowserRouter>
        <RouteTracker />
        <SuaAplicacao />
      </BrowserRouter>
    </ErrorMonitoringProvider>
  );
}
```

### Adicionando contexto customizado

```tsx
import { useErrorMonitoring } from 'react-monitoring-kit';

function UserProfile({ userId }) {
  const { addContext, removeContext } = useErrorMonitoring();

  useEffect(() => {
    addContext('userId', userId);
    return () => removeContext('userId');
  }, [userId]);

  return <div>Profile</div>;
}
```

### Usando ErrorBoundary diretamente

```tsx
import { ErrorBoundary } from 'react-monitoring-kit';

function App() {
  return (
    <ErrorBoundary
      onError={(errorDetails) => {
        console.log('Erro:', errorDetails);
      }}
      fallback={<div>Algo deu errado</div>}
    >
      <ComponenteQuePoderDarErro />
    </ErrorBoundary>
  );
}
```

## API

### ErrorDetails

Objeto com informações detalhadas do erro:

```typescript
interface ErrorDetails {
  // Dados básicos
  message: string;              // Mensagem do erro
  name: string;                 // Nome do erro (ex: TypeError)
  stack?: string;               // Stack trace completo
  componentStack: string;       // Árvore de componentes React
  
  // Informações estruturadas (NOVO!)
  sourceFile?: string;          // Arquivo exato onde o erro ocorreu
  sourceLine?: number;          // Linha exata do erro
  sourceColumn?: number;        // Coluna exata do erro
  componentName?: string;       // Nome do componente React que falhou
  userStack?: string[];         // Stack filtrado (só código do usuário, sem node_modules)
  
  // Contexto
  timestamp: Date;              // Quando o erro ocorreu
  url: string;                  // URL onde o erro aconteceu
  userAgent: string;            // Navegador do usuário
  additionalContext?: {         // Contexto adicional customizável
    route?: object;             // Informações da rota (se usar useRouteTracking)
    // ... outros contextos adicionados via addContext
  };
}
```

**Exemplo de erro capturado:**

```javascript
{
  message: "Cannot read property 'map' of undefined",
  name: "TypeError",
  sourceFile: "http://localhost:5173/src/components/UserList.tsx",
  sourceLine: 42,
  sourceColumn: 15,
  componentName: "UserList",
  userStack: [
    "UserList@http://localhost:5173/src/components/UserList.tsx:42:15",
    "Dashboard@http://localhost:5173/src/pages/Dashboard.tsx:28:10"
  ],
  url: "http://localhost:5173/dashboard",
  timestamp: "2025-10-17T14:54:18.123Z"
}
```

## Licença

MIT

