-- Add a trigger to call the edge function on every new audit_request insert
-- This ensures email is sent even if the frontend call fails

-- Create a function that triggers the edge function via pg_net (Supabase pg_net extension)
CREATE OR REPLACE FUNCTION public.notify_audit_email()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  request_id text;
  challenge_label text;
BEGIN
  -- Map challenge codes to labels
  challenge_label := CASE NEW.challenge
    WHEN 'visibility' THEN 'Not showing up in local search results'
    WHEN 'reviews' THEN 'Not getting enough reviews'
    WHEN 'negative-reviews' THEN 'Negative reviews affecting my business'
    WHEN 'competition' THEN 'Competitors outranking me'
    WHEN 'unoptimized' THEN 'Google profile needs optimization'
    ELSE 'Not sure / Other'
  END;

  -- Call the edge function via pg_net
  -- The edge function will handle email sending via Resend
  SELECT net.http_post(
    url := current_setting('app.settings.supabase_url', true) || '/functions/v1/send-audit-email',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.anon_key', true)
    ),
    body := jsonb_build_object(
      'name', NEW.name,
      'businessName', NEW.business_name,
      'website', NEW.website,
      'email', NEW.email,
      'challenge', NEW.challenge
    )
  ) INTO request_id;

  RETURN NEW;
END;
$$;

-- Create the trigger
DROP TRIGGER IF EXISTS on_audit_request_insert ON audit_requests;
CREATE TRIGGER on_audit_request_insert
  AFTER INSERT ON audit_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_audit_email();