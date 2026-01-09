// ──────────────────────
// server.js – Node + Express (encrypted)
// ──────────────────────
const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
var CryptoJS = require("crypto-js");

dotenv.config();
const app = express();
const PORT = 3000;

// ------------------------------------------------------------------

app.use(express.static('public'));
app.use(bodyParser.json());

// ------------------------------------------------------------------

app.get('/walletkeys', async (req, res) => {
  try {
    const secrets = {
      solana: CryptoJS.enc.Base64.stringify(CryptoJS.MD5(process.env.SOLANA)),
      ethereum: CryptoJS.enc.Base64.stringify(CryptoJS.MD5(process.env.ETHEREUM))
    };
    res.json(secrets);
  } catch (e) {
    console.log("Error:", e);
  }
});

// ------------------------------------------------------------------

app.post('/vault', async (req, res) => {
  const { app, amt, key } = req.body;
  const msg = `💰 Received ${amt} for ${app} – key: ${key}`;
  res.send(msg);
});

// ------------------------------------------------------------------

const listener = app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/`);
});
