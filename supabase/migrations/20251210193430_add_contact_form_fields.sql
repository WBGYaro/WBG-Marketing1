/*
  # Add new fields to contacts table

  1. Changes
    - Add `website` column for company website URL
    - Add `problem` column for company's biggest problem description
    - Add `timeline` column for when they want to solve the problem
  
  2. Notes
    - All fields are optional (nullable) with empty string defaults
    - Using IF NOT EXISTS to prevent errors if columns already exist
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contacts' AND column_name = 'website'
  ) THEN
    ALTER TABLE contacts ADD COLUMN website text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contacts' AND column_name = 'problem'
  ) THEN
    ALTER TABLE contacts ADD COLUMN problem text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contacts' AND column_name = 'timeline'
  ) THEN
    ALTER TABLE contacts ADD COLUMN timeline text DEFAULT '';
  END IF;
END $$;