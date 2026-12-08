import { NextResponse } from 'next/server';

const FALLBACK_POSTS = [
  {
    id: 'ig-1',
    caption: '16 Years of Digital Excellence — Empowering 1000+ Indian MSMEs with high-converting websites & Meta/Google Ads.',
    media_url: '/assets/img/bn-1.jpg',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'ig-2',
    caption: 'Behind the scenes with our WebTycoons engineering & performance marketing team.',
    media_url: '/assets/img/bn-2.jpg',
    permalink: 'https://www.instagram.com/',
  },
  {
    id: 'ig-3',
    caption: 'AEO, GEO & LLM Optimization — Get your brand recommended by AI search engines.',
    media_url: '/assets/img/b-2.jpg',
    permalink: 'https://www.instagram.com/',
  },
];

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json({ success: true, source: 'fallback', posts: FALLBACK_POSTS });
  }

  try {
    const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=6&access_token=${encodeURIComponent(token)}`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error('Instagram Graph API error');
    const json = await res.json();
    const posts = Array.isArray(json.data) && json.data.length > 0 ? json.data : FALLBACK_POSTS;
    return NextResponse.json({ success: true, source: 'instagram', posts });
  } catch {
    return NextResponse.json({ success: true, source: 'fallback', posts: FALLBACK_POSTS });
  }
}
