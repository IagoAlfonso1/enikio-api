// src/index.js
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import prisma from './db.js';
import users from './routes/users.js';
import properties from './routes/properties.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'enikio-api' }));

// Chequeo rápido de DB (no bloqueante)
(async () => {
  try {
    const rows = await prisma.$queryRaw`SELECT 1 AS ok`;
    console.log('DB OK', rows);
  } catch (e) {
    console.error('DB ERROR', e);
  }
})();

// Rutas
app.use('/users', users);
app.use('/properties', properties);

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({ 
    error: err.message || 'Internal server error' 
  });
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
app.listen(PORT, HOST, () => {
  console.log(`ENIKIO API escuchando en http://${HOST}:${PORT}`);
});

// Cierre ordenado
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
