import { NextApiRequest, NextApiResponse } from 'next';

const XOR_KEY = [0x1F, 0xA2, 0x4C, 0x7D, 0x88, 0x3B, 0x5E, 0x91, 0x6F, 0xD4, 0x2E, 0x73, 0x9B, 0x0C, 0xE7, 0x56];

function xorEncode(str: string) {
  return Array.from(str).map((ch, i) =>
    (ch.charCodeAt(0) ^ XOR_KEY[i % XOR_KEY.length])
      .toString(16)
      .padStart(2, '0')
  ).join('');
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { url } = req.query;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid url parameter' });
  }
  const encodedUrl = xorEncode(url);
  const proxyUrl = `/proxy/${encodedUrl}`;
  res.status(200).json({ proxyUrl });
}
