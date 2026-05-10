import { Router, Request, Response } from 'express';
import { supabase } from '../supabase';

const router = Router();

// GET /api/notifications/:userId
router.get('/:userId', async (req: Request, res: Response) => {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', req.params.userId)
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  return res.json(data);
});

// PATCH /api/notifications/:id/read — mark as read
router.patch('/:id/read', async (req: Request, res: Response) => {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', req.params.id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  return res.json({ success: true });
});

export default router;
