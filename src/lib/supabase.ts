import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yvghyfwuawnumqekesca.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl2Z2h5Znd1YXdudW1xZWtlc2NhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMTk5NzQsImV4cCI6MjA3NzU5NTk3NH0.dOoqrC5PC4uVK4mE_-3IEYCdnbh28KecijVVeNi8BvM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);