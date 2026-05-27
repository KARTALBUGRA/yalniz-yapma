import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { user, requestData } = await request.json();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"Yalnız Yapma" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      replyTo: user.email,
      subject: `🎫 Yeni Eşlikçi Talebi: ${requestData.concept}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #6366f1;">Yeni Eşlikçi Talebi Geldi!</h2>
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 10px; margin-top: 20px;">
            <h3 style="margin-top: 0; color: #1f2937;">Müşteri Bilgileri</h3>
            <p><strong>İsim:</strong> ${user.name}</p>
            <p><strong>E-posta:</strong> ${user.email}</p>
            ${user.tckn ? `<p><strong>TCKN:</strong> ${user.tckn}</p>` : ''}
            
            <h3 style="color: #1f2937; margin-top: 20px;">Talep Detayları</h3>
            <p><strong>Konsept:</strong> ${requestData.concept}</p>
            <p><strong>Tarih:</strong> ${requestData.date}</p>
            <p><strong>Süre:</strong> ${requestData.hours} Saat</p>
            ${requestData.timeDetails ? `<p><strong>Zamanlama Notu:</strong><br/>${requestData.timeDetails}</p>` : ''}
            ${requestData.details ? `<p><strong>Ekstra Detaylar:</strong><br/>${requestData.details}</p>` : ''}
          </div>
          <p style="margin-top: 20px; font-size: 14px; color: #6b7280;">Bu müşteriye yanıt vermek için doğrudan bu e-postayı yanıtlayabilirsiniz (Reply tuşuna basmanız yeterlidir).</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Email sending failed:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
