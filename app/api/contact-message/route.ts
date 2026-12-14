import { Resend } from "resend";
import { siteConfig } from "@/data/site";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, phone, email, message } = await req.json();

    if (!name?.trim() || !phone?.trim() || !message?.trim()) {
      return Response.json({ success: false }, { status: 400 });
    }

    const phoneDigits = String(phone).replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      return Response.json({ success: false }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email?.trim() && !emailRegex.test(String(email).trim())) {
      return Response.json({ success: false }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: "Reviva Nutrition <onboarding@resend.dev>",
      to: [siteConfig.contact.email],
      subject: `New Contact Message from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || "Not provided"}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    if (error) {
      return Response.json({ success: false }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false }, { status: 500 });
  }
}
