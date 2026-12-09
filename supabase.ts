import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const isConfigured = Boolean(url && anonKey &&
  !url.includes('YOUR_PROJECT') && !anonKey.includes('YOUR_SUPABASE'));

export const supabase = createClient(
  url || 'https://example.supabase.co',
  anonKey || 'placeholder-key',
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }
);
