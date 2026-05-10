import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import WebSocket from 'ws';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const clientOpts = {
  realtime: { transport: WebSocket },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, clientOpts);
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  ...clientOpts,
  auth: { persistSession: false },
});
