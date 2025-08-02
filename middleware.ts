import { NextRequest, NextResponse } from 'next/server';

const XOR_KEY = [0x1F, 0xA2, 0x4C, 0x7D, 0x88, 0x3B, 0x5E, 0x91, 0x6F, 0xD4, 0x2E, 0x73, 0x9B, 0x0C, 0xE7, 0x56];

function xorDecode(hexStr: string) {
  let result = '';
  for (let i = 0; i < hexStr.length; i += 2) {
    const byte = parseInt(hexStr.substr(i, 2), 16);
    result += String.fromCharCode(byte ^ XOR_KEY[(i / 2) % XOR_KEY.length]);
  }
  return result;
}

export const config = {
  matcher: ['/proxy/:path*'],
};

export async function middleware(req: NextRequest) {
  const encodedUrl = req.nextUrl.pathname.replace('/proxy/', '');
  try {
    const decodedUrl = xorDecode(encodedUrl);
    const fetchRes = await fetch(decodedUrl);
    const contentType = fetchRes.headers.get('content-type') || 'application/octet-stream';
    const body = fetchRes.body;

    return new NextResponse(body, {
      headers: {
        'content-type': contentType,
        'cache-control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new NextResponse('Failed to fetch origin', { status: 500 });
  }
}
