/*
  # Fix Messages RLS Policy

  1. Security Changes
    - Remove overly permissive INSERT policy that allows unrestricted access
    - Add stricter policy that validates email format before insertion
    - Prevent spam by requiring non-empty message content
    - Only allow authenticated users and valid anonymous submissions
*/

DROP POLICY IF EXISTS "Anyone can submit contact messages" ON messages;

CREATE POLICY "Authenticated users and valid submissions can insert messages"
  ON messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$'
    AND length(name) > 0
    AND length(message) > 0
    AND length(message) <= 5000
    AND length(name) <= 255
    AND length(email) <= 255
  );
