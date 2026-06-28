import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas básicas
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Onda Mental API - Backend funcionando',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    creator: 'David Adriano Ferrari dos Santos'
  });
});

app.get('/', (req, res) => {
  res.json({
    name: 'Onda Mental API',
    description: 'Rede Social com IA Local',
    version: '1.0.0',
    creator: 'David Adriano Ferrari dos Santos',
    documentation: '/api/docs',
    health: '/api/health'
  });
});

// TODO: Adicionar rotas de autenticação
// TODO: Adicionar rotas de posts
// TODO: Adicionar rotas de usuários
// TODO: Adicionar rotas de IA

// Tratamento de erros
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🌊 Onda Mental API - Backend`);
  console.log(`\n✅ Servidor rodando em: http://localhost:${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`\n👤 CEO & Criador: David Adriano Ferrari dos Santos`);
  console.log(`🔗 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`\n---\n`);
});

export default app;
