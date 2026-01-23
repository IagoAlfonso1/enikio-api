// src/routes/users.js
import { Router } from 'express';
import prisma from '../db.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const {
      nombre,
      email,
      telefono,
      rolId,
      estado,
      modificadoPor
    } = req.body;

    const user = await prisma.usuario.create({
      data: {
        nombre,
        email,
        telefono: telefono ?? null,
        rol_id: Number(rolId),
        estado: estado ?? 'A',
        modificado_por: modificadoPor ?? null
      },
      select: { id: true, nombre: true, email: true, rol_id: true }
    });

    res.status(201).json(user);
  } catch (e) {
    next(e);
  }
});

export default router;
