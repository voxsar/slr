/*
  # Sri Lanka Reconciliation Movement Database Schema

  1. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `image_url` (text)
      - `is_featured` (boolean)
      - `location` (text)
      - `date` (text)
      - `category` (text)
      - `created_at` (timestamptz)
    
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `message` (text)
      - `created_at` (timestamptz)
    
    - `slider_images`
      - `id` (uuid, primary key)
      - `image_url` (text)
      - `title` (text)
      - `subtitle` (text)
      - `order_index` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access on projects and slider images
    - Add policies for insert access on contact submissions
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  is_featured boolean DEFAULT false,
  location text,
  date text,
  category text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS slider_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  title text NOT NULL,
  subtitle text,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE slider_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view projects"
  ON projects FOR SELECT
  USING (true);

CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view slider images"
  ON slider_images FOR SELECT
  USING (true);

INSERT INTO slider_images (image_url, title, subtitle, order_index) VALUES
  ('https://images.pexels.com/photos/3778966/pexels-photo-3778966.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Building Bridges of Understanding', 'Together we create a harmonious future for Sri Lanka', 1),
  ('https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1920', 'Empowering Communities', 'Fostering dialogue and reconciliation across our nation', 2),
  ('https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1920', 'United in Diversity', 'Celebrating our shared heritage and common future', 3);

INSERT INTO projects (title, description, image_url, is_featured, location, date, category) VALUES
  ('Community Dialogue Forum', 'A groundbreaking initiative bringing together diverse communities for meaningful conversations about peace, reconciliation, and shared prosperity. Over 500 participants from different backgrounds engaged in constructive dialogue.', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800', true, 'Colombo', 'March 2024', 'Dialogue'),
  ('Youth Leadership Program', 'Empowering the next generation of peacebuilders through leadership training, conflict resolution skills, and intercultural exchange programs.', 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800', false, 'Kandy', 'February 2024', 'Education'),
  ('Interfaith Peace Initiative', 'Building bridges between religious communities through joint community service projects and interfaith dialogue sessions.', 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800', false, 'Galle', 'January 2024', 'Interfaith'),
  ('Women Empowerment Workshop', 'Supporting women as agents of change in reconciliation efforts through skills training and economic empowerment programs.', 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800', false, 'Jaffna', 'December 2023', 'Empowerment'),
  ('Cultural Exchange Festival', 'Celebrating Sri Lankas rich cultural diversity through music, dance, art, and culinary traditions from all communities.', 'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=800', false, 'Batticaloa', 'November 2023', 'Culture'),
  ('Transitional Justice Program', 'Supporting communities in addressing past grievances through truth-telling, documentation, and restorative justice approaches.', 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800', false, 'Trincomalee', 'October 2023', 'Justice');