import { createClient } from '@supabase/supabase-js';
import { Database } from '../_types/database';

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) {
  throw new Error('Supabase env variables are missing.');
}

const supabase = createClient<Database>(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

export default supabase;
