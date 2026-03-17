import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  is_featured: boolean;
  location: string | null;
  date: string | null;
  category: string | null;
  created_at: string;
}

export interface SliderImage {
  id: string;
  image_url: string;
  title: string;
  subtitle: string | null;
  order_index: number;
  created_at: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}
