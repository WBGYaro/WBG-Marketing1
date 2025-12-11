import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1448620670450798736/u67f_Okv6wpFQpVqnh-6a7UjlFfO9iIXomjEcCVZbU-MdBnghux_jApY0rhnktt3lTwN";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  problem: string;
  timeline: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  try {
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      });
    }

    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const formData: ContactFormData = await req.json();

    const embed = {
      title: "Ny Kontaktformular Indsendelse",
      color: 5763719,
      fields: [
        { name: "Navn", value: formData.name || "Ikke angivet", inline: true },
        { name: "Email", value: formData.email || "Ikke angivet", inline: true },
        { name: "Telefon", value: formData.phone || "Ikke angivet", inline: true },
        { name: "Virksomhed", value: formData.company || "Ikke angivet", inline: true },
        { name: "Hjemmeside", value: formData.website || "Ikke angivet", inline: true },
        { name: "Tidshorisont", value: formData.timeline || "Ikke angivet", inline: true },
        { name: "Problem", value: formData.problem || "Ikke angivet", inline: false },
        { name: "Ekstra note", value: formData.message || "Ingen ekstra note", inline: false },
      ],
      timestamp: new Date().toISOString(),
      footer: { text: "Kontaktformular" },
    };

    const discordResponse = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embeds: [embed] }),
    });

    if (!discordResponse.ok) {
      throw new Error(`Discord webhook failed: ${discordResponse.status}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Failed to send notification" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
