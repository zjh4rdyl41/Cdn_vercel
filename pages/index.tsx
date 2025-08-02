import { useState } from 'react';

// XOR Key (16 bytes)
const XOR_KEY = [0x1F, 0xA2, 0x4C, 0x7D, 0x88, 0x3B, 0x5E, 0x91, 0x6F, 0xD4, 0x2E, 0x73, 0x9B, 0x0C, 0xE7, 0x56];

function xorEncode(str: string) {
  return Array.from(str).map((ch, i) =>
    (ch.charCodeAt(0) ^ XOR_KEY[i % XOR_KEY.length])
      .toString(16)
      .padStart(2, '0')
  ).join('');
}

export default function Home() {
  const [url, setUrl] = useState('');
  const [cdnLink, setCdnLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    const encodedUrl = xorEncode(url);
    const proxyUrl = `/proxy/${encodedUrl}`;
    setCdnLink(proxyUrl);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen space-y-4 p-4">
      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          placeholder="Paste URL here"
          value={url}
          onChange={e => setUrl(e.target.value)}
          className="border p-2 w-96"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded">
          Submit
        </button>
      </form>

      {cdnLink && (
        <div>
          <p>Your CDN Link:</p>
          <a href={cdnLink} target="_blank" rel="noopener noreferrer" className="text-blue-600">
            {typeof window !== 'undefined' ? window.location.origin + cdnLink : cdnLink}
          </a>
        </div>
      )}
    </main>
  );
}
