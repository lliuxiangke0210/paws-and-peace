import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Provide WebSocket polyfill for Node.js < 22 (local dev + Vercel serverless)
let realtimeTransport: any = undefined;
if (typeof globalThis.WebSocket === 'undefined') {
  try {
    const WebSocket = await import('ws');
    realtimeTransport = WebSocket.default;
  } catch {
    // Fallback: realtime features won't work, but REST API will still function
  }
}

const clientOpts = realtimeTransport
  ? { realtime: { transport: realtimeTransport } }
  : {};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, clientOpts);
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  ...clientOpts,
  auth: { persistSession: false },
});
