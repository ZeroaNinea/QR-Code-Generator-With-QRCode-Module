import dot from 'dotenv';
dot.config();

import QRCode from 'qrcode';

QRCode.toFile(
  'website-qr.svg',
  process.env.URL || 'https://your-domain.vercel.app',
  { type: 'svg' },
  (err: unknown) => {
    if (err) throw err;
    console.log('QR code created!');
  },
);
