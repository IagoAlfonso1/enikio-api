// src/repo/properties.js
import prisma from '../db.js';

export async function listProperties({ q, barrio, limit = 20 } = {}) {
  const take = Math.min(parseInt(limit || 20, 10), 100);

  const where = {};
  if (q) {
    where.OR = [
      { barrio: { contains: q } },
      { titulo: { contains: q } }
    ];
  }
  if (barrio) {
    where.barrio = barrio;
  }

  return prisma.propiedad.findMany({
    where,
    take,
    orderBy: { id: 'desc' }
  });
}

export async function getPropertyById(id) {
  return prisma.propiedad.findUnique({
    where: { id: Number(id) }
  });
}
