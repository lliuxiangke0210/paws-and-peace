import { Router, Request, Response } from 'express';
import { supabase } from '../supabase';

const router = Router();

// GET /api/pets — list all available pets
router.get('/', async (_req: Request, res: Response) => {
  const { data, error } = await supabase
    .from('pets')
    .select('*')
    .eq('status', 'available')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  return res.json(data);
});

// GET /api/pets/:id — get single pet detail
router.get('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabase
    .from('pets')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    return res.status(404).json({ error: 'Pet not found' });
  }
  return res.json(data);
});

export default router;
