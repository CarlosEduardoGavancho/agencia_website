import nodemailer from 'nodemailer';

export function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '',
    },
  });
}

export async function sendBookingConfirmation({
  to, name, tourName, date, people, phone, notes, locale,
}: {
  to: string; name: string; tourName: string;
  date: string; people: number; phone?: string;
  notes?: string; locale: string;
}) {
  const subjects: Record<string, string> = {
    en: `Booking Request Confirmed — ${tourName}`,
    es: `Solicitud de Reserva Recibida — ${tourName}`,
    pt: `Solicitação de Reserva Recebida — ${tourName}`,
  };

  const greetings: Record<string, string> = {
    en: `Thank you for choosing Machu Picchu Andean Trip, ${name}!`,
    es: `¡Gracias por elegir Machu Picchu Andean Trip, ${name}!`,
    pt: `Obrigado por escolher Machu Picchu Andean Trip, ${name}!`,
  };

  const paymentInstructions: Record<string, string> = {
    en: `Payment is processed directly with our agency. Please contact us to confirm availability and complete your payment:`,
    es: `El pago se realiza directamente con nuestra agencia. Por favor contáctanos para confirmar disponibilidad y completar tu pago:`,
    pt: `O pagamento é processado diretamente com nossa agência. Por favor, entre em contato para confirmar disponibilidade e concluir seu pagamento:`,
  };

  const closings: Record<string, string> = {
    en: `We look forward to guiding you through the wonders of the Andes!`,
    es: `¡Esperamos guiarte por las maravillas de los Andes!`,
    pt: `Esperamos guiá-lo pelas maravilhas dos Andes!`,
  };

  const agencyWhatsApp = process.env.AGENCY_WHATSAPP || '51984005363';
  const agencyEmail = process.env.AGENCY_EMAIL || 'cubyjuany@hotmail.com';
  const l = locale in subjects ? locale : 'en';

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4e4ca;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;margin-top:20px;margin-bottom:20px;">
    <!-- Header -->
    <div style="background:#413d24;padding:32px 24px;text-align:center;">
      <h1 style="color:#f4e4ca;font-size:22px;margin:0;font-family:Georgia,serif;">Machu Picchu Andean Trip</h1>
      <p style="color:#f4e4ca;opacity:0.7;font-size:12px;margin:4px 0 0;letter-spacing:2px;text-transform:uppercase;">Agencia de Viajes y Turismo · Cusco, Perú</p>
    </div>
    <!-- Body -->
    <div style="padding:32px 24px;">
      <p style="font-size:18px;color:#2a2d32;font-weight:bold;margin-bottom:8px;">${greetings[l]}</p>
      <div style="background:#f4e4ca;border-radius:8px;padding:20px;margin:20px 0;">
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:6px 0;color:#87908f;font-size:13px;width:40%;">Tour:</td><td style="padding:6px 0;color:#2a2d32;font-weight:bold;font-size:14px;">${tourName}</td></tr>
          <tr><td style="padding:6px 0;color:#87908f;font-size:13px;">Date / Fecha:</td><td style="padding:6px 0;color:#2a2d32;font-weight:bold;font-size:14px;">${date}</td></tr>
          <tr><td style="padding:6px 0;color:#87908f;font-size:13px;">People / Personas:</td><td style="padding:6px 0;color:#2a2d32;font-weight:bold;font-size:14px;">${people}</td></tr>
          ${phone ? `<tr><td style="padding:6px 0;color:#87908f;font-size:13px;">Phone / Tel:</td><td style="padding:6px 0;color:#2a2d32;font-size:14px;">${phone}</td></tr>` : ''}
          ${notes ? `<tr><td style="padding:6px 0;color:#87908f;font-size:13px;">Notes:</td><td style="padding:6px 0;color:#2a2d32;font-size:14px;">${notes}</td></tr>` : ''}
        </table>
      </div>
      <!-- Payment instructions -->
      <div style="border-left:4px solid #894c2d;padding:16px 20px;background:#fff8f3;border-radius:0 8px 8px 0;margin:20px 0;">
        <h3 style="color:#894c2d;margin:0 0 8px;font-size:15px;">💳 Payment Instructions / Instrucciones de Pago</h3>
        <p style="color:#2a2d32;font-size:13px;line-height:1.6;margin:0 0 12px;">${paymentInstructions[l]}</p>
        <p style="margin:6px 0;font-size:13px;">📱 <strong>WhatsApp:</strong> <a href="https://wa.me/${agencyWhatsApp}" style="color:#894c2d;">+${agencyWhatsApp}</a></p>
        <p style="margin:6px 0;font-size:13px;">✉️ <strong>Email:</strong> <a href="mailto:${agencyEmail}" style="color:#894c2d;">${agencyEmail}</a></p>
      </div>
      <p style="color:#87908f;font-size:13px;text-align:center;margin-top:24px;">${closings[l]}</p>
    </div>
    <!-- Footer -->
    <div style="background:#2a2d32;padding:20px 24px;text-align:center;">
      <p style="color:#f4e4ca;opacity:0.5;font-size:11px;margin:0;">© ${new Date().getFullYear()} Machu Picchu Andean Trip · Cusco, Perú</p>
      <p style="color:#f4e4ca;opacity:0.4;font-size:11px;margin:4px 0 0;">cubyjuany@hotmail.com · 984 005 363</p>
    </div>
  </div>
</body>
</html>`;

  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"Machu Picchu Andean Trip" <${process.env.EMAIL_FROM || agencyEmail}>`,
    to,
    subject: subjects[l],
    html,
  });
}
