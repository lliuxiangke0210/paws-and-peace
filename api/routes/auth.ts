import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../supabase';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Missing required fields: email, password, name' });
  }

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name },
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  // Insert into public users table
  await supabaseAdmin.from('users').insert({
    id: data.user.id,
    email,
    name,
    avatar: '',
    created_at: new Date().toISOString(),
  });

  return res.status(201).json({ user: data.user });
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Missing required fields: email, password' });
  }

  const { data, error } = await supabaseAdmin.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return res.status(401).json({ error: error.message });
  }

  // Fetch user profile
  const { data: profile } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('id', data.user.id)
    .single();

  return res.json({
    session: data.session,
    user: data.user,
    profile,
  });
});

export default router;
