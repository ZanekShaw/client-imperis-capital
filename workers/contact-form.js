// Cloudflare Worker — contact form handler for Imperis Capital
export default {
  async fetch(request, env) {
    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      })
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 })
    }

    let data
    try {
      data = await request.json()
    } catch {
      return Response.json({ error: 'Invalid JSON' }, { status: 400 })
    }

    const { name, email, phone, message } = data

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: 'Invalid email address' }, { status: 400 })
    }

    // Send via Cloudflare Email Routing
    await env.EMAIL.send({
      from: { email: 'forms@imperiscapital.com', name: 'Imperis Capital Website' },
      to: [{ email: env.NOTIFY_EMAIL }],
      subject: `New enquiry from ${name}`,
      text: [
        `New enquiry via imperiscapital.com`,
        ``,
        `Name:    ${name}`,
        `Email:   ${email}`,
        `Phone:   ${phone || 'Not provided'}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
    })

    return Response.json(
      { success: true },
      { headers: { 'Access-Control-Allow-Origin': '*' } }
    )
  },
}
