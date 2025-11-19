import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 Optimized Gmail SMTP Transporter (Fast)
const transporter = nodemailer.createTransport({
  service: "gmail",
  pool: true,
  maxConnections: 5,
  maxMessages: 20,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS, // App Password
  },
});

// 📩 EMAIL ROUTE
app.post("/send-mail", async (req, res) => {
  const { name, email, message } = req.body;

  // 1️⃣ Email To YOU (Portfolio Owner)
  const toMe = {
    from: email,
    to: process.env.GMAIL_USER,
    subject: `📬 New Portfolio Message From ${name}`,
    html: `
      <h2>New Contact Form Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <hr />
      <p style="color:#777;">Portfolio Contact System</p>
    `,
  };

  // 2️⃣ Auto-Reply To User
  const autoReply = {
    from: process.env.GMAIL_USER,
    to: email,
    subject: "Thank You for Contacting Me!",
    html: `
      <h2 style="color:#4CAF50;">Thank You, ${name}!</h2>
      <p>I received your message successfully. I will get in touch with you shortly.</p>
      <br />
      <p>Regards,<br /><strong>Vetrivel G</strong></p>
      <hr />
      <p style="color:#777;font-size:12px;">This is an automated response from my portfolio.</p>
    `,
  };

  try {
    // ⚡ Send in Parallel (Fast)
    await Promise.all([transporter.sendMail(toMe), transporter.sendMail(autoReply)]);

    return res.json({
      success: true,
      message: "Emails sent instantly (Owner + Auto reply)",
    });
  } catch (error) {
    console.log("Mail Error →", error);
    return res.status(500).json({
      success: false,
      message: "Email sending failed",
      error,
    });
  }
});

// 🚀 START SERVER
app.listen(5000, () => console.log("🚀 Fast Email Server Running on PORT 5000"));
