// Emails contact-form questions through Gmail.
// Vercel environment variables: GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO (where questions go).
const nodemailer = require('nodemailer');
const line = (v, n) => String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ sent: false });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.company) return res.status(200).json({ sent: true }); // spam trap
  const name = line(b.name, 80), reach = line(b.reach, 120), topic = line(b.topic, 60);
  const message = String(b.message || '').trim().slice(0, 1500);
  if (!name || !reach || !message) return res.status(400).json({ sent: false });

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !CONTACT_TO) return res.status(503).json({ sent: false });
  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } }).sendMail({
      from: { name: 'HM Studio website', address: GMAIL_USER },
      to: CONTACT_TO,
      replyTo: /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(reach) ? reach : undefined,
      subject: `Website question from ${name}: ${topic}`,
      text: `Name: ${name}\nReach them at: ${reach}\nAbout: ${topic}\n\n${message}`
    });
    return res.status(200).json({ sent: true });
  } catch (err) {
    console.error('Contact email failed:', err.message);
    return res.status(502).json({ sent: false });
  }
};
