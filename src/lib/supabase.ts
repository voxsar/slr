import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

if (!isSupabaseConfigured) {
  console.warn(
    'Supabase environment variables are missing. Falling back to static content.',
  );
}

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

export const fallbackSlides: SliderImage[] = [
  {
    id: 'fallback-slide-1',
    image_url:
      'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1600',
    title: 'Building Bridges of Peace',
    subtitle:
      'Working together to heal communities and foster reconciliation across Sri Lanka.',
    order_index: 0,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'fallback-slide-2',
    image_url:
      'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1600',
    title: 'Community Dialogue in Action',
    subtitle:
      'Creating shared spaces for listening, trust-building, and lasting social change.',
    order_index: 1,
    created_at: '2026-01-02T00:00:00.000Z',
  },
];

export const fallbackFeaturedProject: Project = {
  id: 'fallback-featured',
  title: 'Easter Attacks Recovery Program',
  description:
    'Supporting survivors and families through counselling, community dialogue, and practical assistance as part of long-term reconciliation work.',
  image_url:
    'https://images.pexels.com/photos/6995247/pexels-photo-6995247.jpeg?auto=compress&cs=tinysrgb&w=1200',
  is_featured: true,
  location: 'Colombo, Sri Lanka',
  date: 'Ongoing',
  category: 'Recovery',
  created_at: '2026-01-03T00:00:00.000Z',
};

export const fallbackProjects: Project[] = [
  {
    id: 'fallback-project-1',
    title: 'Civil War Survivors Support',
    description:
      'A community-led initiative focused on psychosocial support, livelihoods, and rebuilding trust for affected families.',
    image_url:
      'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1200',
    is_featured: false,
    location: 'Northern Province',
    date: '2026',
    category: 'Support',
    created_at: '2026-01-04T00:00:00.000Z',
  },
  {
    id: 'fallback-project-2',
    title: 'Youth Peace Forums',
    description:
      'Bringing young leaders together for structured dialogue, conflict transformation, and local peacebuilding projects.',
    image_url:
      'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1200',
    is_featured: false,
    location: 'Kandy',
    date: '2026',
    category: 'Dialogue',
    created_at: '2026-01-05T00:00:00.000Z',
  },
  {
    id: 'fallback-project-3',
    title: 'Women for Reconciliation',
    description:
      'Workshops and community networks that strengthen women-led peacebuilding and local leadership.',
    image_url:
      'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=1200',
    is_featured: false,
    location: 'Galle',
    date: '2026',
    category: 'Empowerment',
    created_at: '2026-01-06T00:00:00.000Z',
  },
];
