// supabase.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = "https://ftwnykhlopabthpbfwgy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable__cgyJ9RpmIWOByVydpfNaw_Ugb0poWi";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;
