/*
  # Fix Security Issues - Version 2

  1. Primary Key Fix
    - Update existing null IDs in `public.visitors` with generated UUIDs
    - Set default value for future inserts
    - Add PRIMARY KEY constraint
  
  2. RLS Policies
    - Add SELECT policy to `public.prospectus` to allow public read access
    - Add SELECT policy to `public.visitors` to allow public read access
    - Both tables have RLS enabled but lacked policies, blocking all access

  3. Notes
    - These tables appear to be for system use (visitors tracking, prospectus data)
    - Policies allow public read access since no authentication needed
*/

-- Update null IDs in visitors table
UPDATE public.visitors 
SET id = gen_random_uuid() 
WHERE id IS NULL;

-- Make id column NOT NULL
ALTER TABLE public.visitors 
ALTER COLUMN id SET NOT NULL,
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Add primary key to visitors table
ALTER TABLE public.visitors 
ADD PRIMARY KEY (id);

-- Add RLS policy to prospectus table for SELECT
CREATE POLICY "Allow public read access to prospectus"
  ON public.prospectus
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Add RLS policy to visitors table for SELECT
CREATE POLICY "Allow public read access to visitors"
  ON public.visitors
  FOR SELECT
  TO anon, authenticated
  USING (true);
