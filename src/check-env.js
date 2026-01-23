// src/check-env.js
import 'dotenv/config';

function mask(url) {
  if (!url) return '(vacío)';
  try {
    const u = new URL(url);
    if (u.password) u.password = '***';
    return u.toString();
  } catch (e) {
    return `No se pudo parsear: "${url}"`;
  }
}

console.log('DATABASE_URL =>', mask(process.env.DATABASE_URL));