# Enikio API

API (Node/Express) para Enikio: autenticación, publicaciones, visitas, contratos, documentos y pagos.

## Requisitos
- Node.js LTS (>=18)
- Git
- SQL Server accesible en local
- Flyway (migraciones)
- (Opcional) Prisma Client

## Variables de entorno
Copiar `.env.example` a `.env` y completar.

## Comandos típicos
npm install
npx expo start
# (opcional) npx prisma generate
# flyway -configFiles=flyway.conf info
# flyway -configFiles=flyway.conf migrate
npm run dev

## Endpoints (MVP)
- POST /auth/register, POST /auth/login, GET/PATCH /users/me
- POST /properties, PATCH /properties/:id, GET /properties
- GET/POST /availability
- POST /visits, PATCH /visits/:id/cancel, GET /visits?mine=1&role=tenant|owner
- POST /contracts, POST /contracts/:id/sign
- POST /documents/upload, GET /documents?...
