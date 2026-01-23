// src/routes/properties.js
import { Router } from 'express';
import { listProperties, getPropertyById } from '../repo/properties.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const items = await listProperties(req.query);
    res.json({ items });
  } catch (e) { 
    next(e); 
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await getPropertyById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (e) { 
    next(e); 
  }
});

export default router;
