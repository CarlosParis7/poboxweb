import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://vmdtxlbtjfmdlzhujbmb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtZHR4bGJ0amZtZGx6aHVqYm1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzOTk2MzQsImV4cCI6MjA4Njk3NTYzNH0.vkaNfEy2NNneb9SEV8ZZ7IZAtlFXfEv4BzUhfcZ8rh0';

// Default company ID for the demo tenant
export const DEMO_COMPANY_ID = '00000000-0000-0000-0000-000000000001';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
