import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../supabase';

const router = Router();

// POST /api/applications — submit adoption application
router.post('/', async (req: Request, res: Response) => {
  const { user_id, pet_id, applicant_name, phone, address, housing_type, reason } = req.body;

  if (!user_id || !pet_id || !applicant_name || !phone || !address) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const { data, error } = await supabaseAdmin
    .from('applications')
    .insert({
      user_id,
      pet_id,
      applicant_name,
      phone,
      address,
      housing_type,
      reason,
      status: 'pending',
    })
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  // Also create a notification for the user
  await supabaseAdmin.from('notifications').insert({
    user_id,
    title: '申请已提交！',
    content: '您的领养申请已成功提交，我们将尽快审核。请留意消息中心的通知。',
    type: 'application',
    is_read: false,
  });

  return res.status(201).json(data);
});

// GET /api/applications/:userId — get user's applications
router.get('/:userId', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('applications')
    .select('*, pets(*)')
    .eq('user_id', req.params.userId)
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  return res.json(data);
});

export default router;
