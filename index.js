import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// email route
app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }
  const formattedMessage = message
    .replace(/\n/g, "<br/>")
    .replace(/\s{2,}/g, " ");

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Roomora Interiors" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `🏡 New Design Inquiry from ${name}`,
      html: `
  <div style="font-family: Arial, sans-serif; background:#0f1a17; padding:40px;">

    <div style="max-width:680px; margin:auto; background:#ffffff; border-radius:16px; overflow:hidden;">

      <!-- HEADER -->
      <div style="background:#1b3a33; padding:25px 30px;">
        <h1 style="color:#ffffff; margin:0; font-size:20px;">
          Roomora Interiors
        </h1>
        <p style="color:#9fd8c5; margin:5px 0 0; font-size:12px;">
          New Client Inquiry Notification
        </p>
      </div>

      <!-- BODY -->
      <div style="padding:30px;">

        <h2 style="color:#1b3a33; margin-bottom:10px;">
          You received a new message 🏡
        </h2>

        <p style="color:#666; font-size:14px;">
          A potential client has submitted a design inquiry.
        </p>

        <div style="margin-top:20px; padding:15px; background:#f3f7f6; border-radius:10px;">
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Project Type:</b> ${req.body.type || "Not specified"}</p>
        </div>

        <div style="margin-top:20px;">
          <h3 style="color:#34d399;">Message</h3>
          <div style="padding:15px; background:#fafafa; border-left:4px solid #34d399; white-space:pre-line;">
            ${formattedMessage}
          </div>
        </div>

      </div>

      <!-- FOOTER -->
      <div style="background:#f4f7f6; padding:15px; text-align:center; font-size:12px; color:#777;">
        © ${new Date().getFullYear()} Md Fuad Amir • All rights reserved
      </div>

    </div>
  </div>
  `,
    });

    await transporter.sendMail({
      from: `"Roomora Interiors" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "✨ We received your inquiry - Roomora Interiors",
      html: `
  <div style="font-family: Arial, sans-serif; background:#f6f7f9; padding:40px;">

    <div style="max-width:650px; margin:auto; background:#ffffff; border-radius:16px; overflow:hidden;">

      <!-- HEADER -->
      <div style="background:linear-gradient(135deg,#1b3a33,#34d399); padding:30px;">
        <h1 style="color:white; margin:0;">Roomora Interiors</h1>
        <p style="color:#d1fae5; font-size:12px;">Luxury Interior Design Studio</p>
      </div>

      <!-- BODY -->
      <div style="padding:30px;">

        <h2 style="color:#1b3a33;">
          Hi ${name}, 👋
        </h2>

        <p style="color:#555; line-height:1.6;">
          Thank you for contacting <b>Roomora Interiors</b>.  
          We’ve received your request and our design team will review it shortly.
        </p>

        <div style="margin:20px 0; padding:15px; background:#f3f7f6; border-radius:10px;">
          <p style="margin-bottom:8px;"><b>Your Message:</b></p>
          <div style="white-space:pre-line; color:#333;">
            ${formattedMessage}
          </div>
        </div>

        <p style="color:#555;">
          Expect a response within 24–48 hours.
        </p>

        <hr style="margin:25px 0;" />

        <p style="color:#1b3a33;">
          Best Regards,<br/>
          <b>Md Fuad Amir</b><br/>
          Founder & Lead Developer
        </p>

        <p style="font-size:12px; color:#888;">
          Roomora Interiors • Bespoke Luxury Spaces
        </p>

      </div>

      <!-- FOOTER -->
      <div style="text-align:center; padding:15px; font-size:12px; color:#aaa;">
        © ${new Date().getFullYear()} Md Fuad Amir. All rights reserved.
      </div>

    </div>
  </div>
  `,
    });

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});

app.post("/newsletter", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 📩 1. Admin notification (you)
    await transporter.sendMail({
      from: `"Roomora Interiors" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "📰 New Newsletter Subscription",
      html: `
      <div style="font-family:Arial;background:#0f172a;padding:30px;">
        <div style="max-width:600px;margin:auto;background:white;padding:25px;border-radius:12px;">
          
          <h2 style="color:#1b3a33;">New Subscriber 🎉</h2>
          
          <p style="color:#555;">
            Someone just joined your Roomora Interiors design journal.
          </p>

          <div style="padding:15px;background:#f3f4f6;border-radius:8px;margin-top:15px;">
            <b>Email:</b> ${email}
          </div>

          <p style="margin-top:20px;font-size:12px;color:#888;">
            © ${new Date().getFullYear()} Md Fuad Amir • Roomora Interiors
          </p>

        </div>
      </div>
      `,
    });

    // 📩 2. Auto reply (user)
    await transporter.sendMail({
      from: `"Roomora Interiors" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "✨ Welcome to Roomora Interiors Journal",
      html: `
      <div style="font-family:Arial;background:#f5f5f5;padding:30px;">
        <div style="max-width:600px;margin:auto;background:white;padding:25px;border-radius:12px;">
          
          <h2 style="color:#1b3a33;">Welcome to Roomora Interiors ✨</h2>

          <p style="color:#555;line-height:1.6;">
            Thank you for subscribing to our design journal.  
            You’ll now receive curated interior inspirations, project updates, and exclusive design insights.
          </p>

          <p style="color:#555;line-height:1.6;">
            We believe great spaces shape great lives — and we’re excited to share our journey with you.
          </p>

          <p style="margin-top:20px;color:#1b3a33;">
            — Md Fuad Amir<br/>
            Founder, Roomora Interiors
          </p>

          <hr/>

          <p style="font-size:12px;color:#999;text-align:center;">
            © ${new Date().getFullYear()} Md Fuad Amir • All rights reserved
          </p>

        </div>
      </div>
      `,
    });

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});

if (process.env.VERCEL !== "1") {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

export default app;
