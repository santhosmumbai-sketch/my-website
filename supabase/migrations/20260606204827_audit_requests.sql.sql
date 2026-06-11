-- Create audit_requests table
CREATE TABLE audit_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  website TEXT NOT NULL,
  email TEXT NOT NULL,
  challenge TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE audit_requests ENABLE ROW LEVEL SECURITY;

-- Allow inserts from anyone (public form submission)
CREATE POLICY "allow_insert_audit_requests" ON audit_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow reads for authenticated users only
CREATE POLICY "allow_read_audit_requests" ON audit_requests
  FOR SELECT
  TO authenticated
  USING (true);

-- Create index for faster queries
CREATE INDEX idx_audit_requests_created_at ON audit_requests(created_at DESC);
