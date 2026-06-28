# 📚 Guia de Desenvolvimento - Onda Mental

## 🚀 Começando

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Git
- Docker (opcional)

### Setup Rápido

```bash
# 1. Clone o repositório
git clone https://github.com/Davidferrari91/Clone-bruesky.git
cd Clone-bruesky

# 2. Instale dependências
cd backend && npm install
cd ../frontend && npm install

# 3. Configure variáveis de ambiente
cd ../backend
cp .env.example .env

# 4. Inicie o backend
npm run dev

# 5. Em outro terminal, inicie o frontend
cd frontend
npm start
```

## 🏗️ Estrutura do Projeto

### Backend (`/backend`)
- **src/server.ts** - Arquivo principal do servidor
- **src/routes/** - Definições de rotas da API
- **src/controllers/** - Lógica de negócio
- **src/models/** - Modelos de dados
- **src/middleware/** - Middlewares Express
- **src/services/** - Serviços (IA, email, etc)

### Frontend (`/frontend`)
- **src/App.tsx** - Componente principal
- **src/components/** - Componentes React reutilizáveis
- **src/pages/** - Páginas da aplicação
- **src/services/** - Serviços API
- **src/hooks/** - Custom hooks React

## 🔄 Fluxo de Trabalho

1. **Criar uma branch** para cada feature
   ```bash
   git checkout -b feature/nome-da-feature
   ```

2. **Fazer commits significativos**
   ```bash
   git commit -m "feat: descrição do que foi feito"
   ```

3. **Push e abra um Pull Request**
   ```bash
   git push origin feature/nome-da-feature
   ```

## 🧪 Testes

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 🔗 API Endpoints (Em Desenvolvimento)

### Autenticação
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### Posts
- `GET /api/posts`
- `POST /api/posts`
- `DELETE /api/posts/:id`

### Usuários
- `GET /api/users/:id`
- `PUT /api/users/:id`

### IA
- `POST /api/ai/suggest-posts`
- `POST /api/ai/analyze-sentiment`

## 🤖 Integração com Ollama

Para usar IA local, você precisa ter o Ollama instalado:

```bash
# Instale Ollama de: https://ollama.ai

# Puxe um modelo
ollama pull llama2

# Inicie o Ollama
ollama serve
```

O backend se conectará automaticamente em `http://localhost:11434`

## 🎨 Paleta de Cores

- **Roxo Primário**: `#667EEA`
- **Roxo Escuro**: `#764BA2`
- **Rosa Acento**: `#F093FB`
- **Fundo Escuro**: `#0F0F1E`
- **Texto Claro**: `#FFFFFF`

## 📦 Dependências Principais

### Backend
- express
- jsonwebtoken
- bcryptjs
- better-sqlite3
- axios

### Frontend
- react 18
- react-router-dom
- tailwindcss
- axios

## 🐛 Debugging

```bash
# Backend com debug
DEBUG=* npm run dev

# Frontend com React DevTools
# Instale extensão no Chrome/Firefox
```

## 📝 Convenções de Código

### Commits
```
feat: nova funcionalidade
fix: correção de bug
docs: documentação
style: formatação
refactor: refatoração
test: testes
chore: tarefas
```

### Nomes de Branch
```
feature/nome-da-feature
bugfix/nome-do-bug
docs/nome-da-doc
```

## 🚀 Deploy

### Heroku
```bash
heroku create onda-mental
git push heroku main
```

### Railway/Render
Ver configuração nos arquivos de CI/CD

## ❓ Perguntas Frequentes

**P: Como adiciono uma nova rota?**
R: Crie um arquivo em `src/routes/`, defina os handlers em `src/controllers/` e importe em `server.ts`

**P: Como conecto com a IA?**
R: Use o serviço em `src/services/aiService.ts` que se conecta ao Ollama

**P: Como faço deploy?**
R: Use Docker ou plataformas como Railway, Render, Heroku

## 📞 Suporte

**CEO & Criador**: David Adriano Ferrari dos Santos

---

**Última atualização**: 28 de Junho de 2026
