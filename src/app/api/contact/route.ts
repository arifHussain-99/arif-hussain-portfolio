const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const type = typeof payload.type === "string" ? payload.type.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const honeypot = typeof payload.company_website === "string" ? payload.company_website.trim() : "";

  if (honeypot) {
    return Response.json({ ok: true });
  }

  if (!name || !emailPattern.test(email) || !message) {
    return Response.json(
      { error: "Please provide your name, a valid email, and a message." },
      { status: 400 }
    );
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) {
    return Response.json({ error: "Contact form is not configured." }, { status: 503 });
  }

  try {
    const formResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        type,
        message,
        _subject: `Project inquiry — ${type || "AI automation"}`,
      }),
    });

    if (!formResponse.ok) {
      return Response.json(
        { error: "The message could not be sent right now. Please try again." },
        { status: 502 }
      );
    }
  } catch {
    return Response.json(
      { error: "The message could not be sent right now. Please try again." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
