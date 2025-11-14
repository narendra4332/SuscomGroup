require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const { google } = require('googleapis');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// ✅ Google Sheets Setup
const auth = new google.auth.JWT({
  keyFile: './google-service-account.json', // Service account JSON
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({ version: "v4", auth });

// ✅ Gmail Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password
  },
});

// ✅ Contact API
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'name, email and message required' });
    }

    const timestamp = new Date().toISOString();

    // ✅ Authorize JWT client
    await auth.authorize();

    // ✅ Append to Google Sheet (safe method)
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.SHEET_ID,
      range: "SG-Forms-Entries!A:D", // Just sheet name
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[timestamp, name, email, message]],
      },
    });

    // ✅ Send Email
    await transporter.sendMail({
      from: `"Contact Form" <${process.env.GMAIL_USER}>`,
      to: process.env.RECIPIENT_EMAIL,
      subject: `New contact form submission from ${name}`,
      text: `You have a new message from ${name} (${email}) at ${timestamp}:\n\n${message}`,
    });

    res.json({ ok: true, message: 'Google Sheet updated and email sent!' });

  } catch (err) {
    // ✅ Detailed error logging
    console.error("FULL ERROR:", err.response ? err.response.data : err);
    res.status(500).json({
      ok: false,
      error: 'Server error',
      details: err.response ? err.response.data : err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
