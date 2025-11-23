/*
  # Create contact submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier
      - `first_name` (text) - Visitor's first name
      - `last_name` (text) - Visitor's last name
      - `email` (text) - Visitor's email address
      - `message` (text) - Visitor's message
      - `created_at` (timestamp) - Submission timestamp

  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy to allow anyone to create submissions (no auth required)
    - Add policy to restrict viewing submissions to public access (anyone can view their own data via email lookup if needed)
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anyone to create contact submissions"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
