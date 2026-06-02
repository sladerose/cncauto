import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { name, phone, email, message } = await request.json();

  if (!name || !email) {
    return Response.json({ error: 'Name and email are required' }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: 'CNC Auto Website <onboarding@resend.dev>',
    to: 'cxavier@polka.co.za',
    replyTo: email,
    subject: `New enquiry from ${name}`,
    text: `Name: ${name}\nPhone: ${phone || 'Not provided'}\nEmail: ${email}\n\nMessage:\n${message || 'No message provided'}`,
  });

  if (error) {
    return Response.json({ error: 'Failed to send message' }, { status: 500 });
  }

  return Response.json({ success: true });
}
