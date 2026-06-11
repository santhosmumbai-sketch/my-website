import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface AuditRequest {
  name: string;
  businessName: string;
  website: string;
  email: string;
  challenge: string;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const data: AuditRequest = await req.json();
    const { name, businessName, website, email, challenge } = data;

    // Validate required fields
    if (!name || !businessName || !website || !email || !challenge) {
      return new Response(JSON.stringify({ error: "All fields are required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Get Resend API key from vault or environment
    const toEmail = "hello.emmanueldigital@gmail.com";
    let resendApiKey = Deno.env.get("RESEND_API_KEY");

    // Fallback: read from Supabase Vault
    if (!resendApiKey) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
      if (supabaseUrl && serviceRoleKey) {
        const vaultResponse = await fetch(
          `${supabaseUrl}/rest/v1/vault?select=decrypted_secret&name=eq.RESEND_API_KEY`,
          {
            headers: {
              apikey: serviceRoleKey,
              Authorization: `Bearer ${serviceRoleKey}`,
            },
          }
        );
        if (vaultResponse.ok) {
          const vaultData = await vaultResponse.json();
          if (vaultData.length > 0) {
            resendApiKey = vaultData[0].decrypted_secret;
          }
        }
      }
    }

    if (!resendApiKey) {
      console.error("RESEND_API_KEY not configured");
      return new Response(JSON.stringify({ error: "Email service not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Challenge label mapping
    const challengeLabels: Record<string, string> = {
      "visibility": "Not showing up in local search results",
      "reviews": "Not getting enough reviews",
      "negative-reviews": "Negative reviews affecting my business",
      "competition": "Competitors outranking me",
      "unoptimized": "Google profile needs optimization",
      "other": "Not sure / Other",
    };

    // Send email using Resend
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Emmanuel Digital <onboarding@resend.dev>",
        to: toEmail,
        subject: `New Audit Request from ${businessName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #0284c7; border-bottom: 2px solid #0284c7; padding-bottom: 10px;">
              New Free Audit Request
            </h1>

            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <h2 style="color: #1e293b; margin-top: 0;">Contact Information</h2>

              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Name:</td>
                  <td style="padding: 8px 0; color: #1e293b;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Business:</td>
                  <td style="padding: 8px 0; color: #1e293b;">${businessName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email:</td>
                  <td style="padding: 8px 0;">
                    <a href="mailto:${email}" style="color: #0284c7;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Website:</td>
                  <td style="padding: 8px 0;">
                    <a href="${website}" target="_blank" style="color: #0284c7;">${website}</a>
                  </td>
                </tr>
              </table>
            </div>

            <div style="background: #fef3c7; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <h2 style="color: #92400e; margin-top: 0;">Biggest Challenge</h2>
              <p style="margin: 0; color: #78350f; font-size: 16px;">
                ${challengeLabels[challenge] || challenge}
              </p>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
              <p style="color: #64748b; font-size: 14px;">
                This request was submitted through the Emmanuel Digital website contact form.
                <br>
                <a href="mailto:${email}" style="display: inline-block; margin-top: 10px; padding: 12px 24px; background: #0284c7; color: white; text-decoration: none; border-radius: 8px;">
                  Reply to ${name}
                </a>
              </p>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      console.error("Resend API error:", errorData);
      throw new Error("Failed to send email");
    }

    const result = await emailResponse.json();
    console.log("Email sent successfully:", result);

    return new Response(JSON.stringify({ success: true, message: "Audit request sent successfully" }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error processing audit request:", error);
    return new Response(JSON.stringify({ error: "Failed to process request" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
