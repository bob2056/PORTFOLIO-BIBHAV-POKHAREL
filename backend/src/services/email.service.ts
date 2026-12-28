import nodemailer from "nodemailer";

interface ContactEmail {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Hosts such as Render's free tier block SMTP ports, so an HTTPS API is used when a key is set
const sendWithResend = async (
  apiKey: string,
  to: string,
  replyTo: string,
  subject: string,
  text: string,
): Promise<void> => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to,
      reply_to: replyTo,
      subject,
      text,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Resend rejected the email (${response.status}): ${await response.text()}`);
  }

  console.info("[Contact] Email accepted by Resend.");
};

export const sendContactEmail = async ({
  name,
  email,
  subject,
  message,
}: ContactEmail): Promise<void> => {
  const recipient =
    process.env.CONTACT_EMAIL?.trim() || "bibhav.bale@gmail.com";
  const mailSubject = `Portfolio contact: ${subject}`;
  const text = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (apiKey) {
    await sendWithResend(apiKey, recipient, email, mailSubject, text);
    return;
  }

  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s/g, "");

  if (!host || !user || !pass) {
    throw new Error("Set RESEND_API_KEY, or SMTP_HOST, SMTP_USER and SMTP_PASS");
  }

  const port = Number(process.env.SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port number");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });

  const result = await transporter.sendMail({
    from: { name: "Portfolio Contact Form", address: user },
    to: recipient,
    replyTo: email,
    subject: mailSubject,
    text,
  });

  console.info(
    `[Contact] Email accepted by SMTP. Message ID: ${result.messageId}`,
  );
};
