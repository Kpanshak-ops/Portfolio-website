/*
  # Create Portfolio Schema

  1. New Tables
    - `projects` - Portfolio projects showcase
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `impact` (text)
      - `technologies` (text array)
      - `order` (integer) - for sorting display order
      - `created_at` (timestamp)
    
    - `messages` - Contact form submissions
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `message` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `projects` table (public read)
    - Enable RLS on `messages` table (public insert only)
    - Add policy for authenticated users to read all projects
    - Add policy for anyone to submit contact messages
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  impact text NOT NULL,
  technologies text[] NOT NULL,
  "order" integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are publicly readable"
  ON projects
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can submit contact messages"
  ON messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

INSERT INTO projects (title, description, impact, technologies, "order")
VALUES
  (
    'SIEM Implementation & Threat Monitoring System',
    'Designed and implemented a centralized security monitoring system to aggregate logs and detect abnormal activities. Created detection rules, analyzed event correlations, and simulated attack scenarios to evaluate system resilience.',
    'Improved visibility into system events and strengthened incident response readiness.',
    ARRAY['Linux', 'Log Monitoring Tools', 'SIEM Concepts'],
    1
  ),
  (
    'Secure Cloud Infrastructure Deployment (AWS)',
    'Architected and deployed a cloud-based web application using AWS S3 and EC2. Implemented IAM policies to enforce least-privilege access and validated secure configuration of resources.',
    'Ensured secure access management and reduced risk of misconfiguration exposure.',
    ARRAY['AWS (S3, EC2, IAM)', 'JavaScript', 'Node.js'],
    2
  ),
  (
    'Full-Stack Application with Secure Authentication',
    'Developed a full-stack web application with structured API architecture and user authentication. Tested login workflows, validated session handling, and analyzed API responses to ensure system integrity.',
    'Delivered a functional application with secure user interaction and reliable backend logic.',
    ARRAY['TypeScript', 'Node.js', 'Express', 'MongoDB'],
    3
  );
