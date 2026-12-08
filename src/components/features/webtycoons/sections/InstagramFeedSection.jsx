'use client';
import { useEffect, useState } from 'react';
import { FiInstagram, FiExternalLink } from 'react-icons/fi';

export default function InstagramFeedSection() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let active = true;
    fetch('/api/instagram')
      .then((r) => r.json())
      .then((d) => {
        if (active && Array.isArray(d.posts)) {
          setPosts(d.posts.slice(0, 6));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (posts.length === 0) return null;

  return (
    <section style={{ paddingBlock: '60px', background: '#070b07' }} id="instagram-feed">
      <div className="container-fluid-px">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="section-label">LIVE FROM INSTAGRAM</span>
            <h2 className="section-heading" style={{ color: '#fff', marginBottom: 0 }}>
              Latest Updates &amp; Reels — Naye Updates Aur Reels
            </h2>
          </div>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.6rem 1.25rem',
              borderRadius: '9999px',
              background: 'rgba(82,164,54,0.16)',
              border: '1px solid rgba(82,164,54,0.45)',
              color: '#6edb4a',
              fontSize: '0.85rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <FiInstagram size={16} />
            <span>Follow @webtycoons</span>
            <FiExternalLink size={14} />
          </a>
        </div>

        <div className="row g-3 g-lg-4">
          {posts.map((post) => {
            const imgSrc = post.thumbnail_url || post.media_url || '/assets/img/bn-1.jpg';
            return (
              <div key={post.id} className="col-12 col-sm-6 col-lg-4">
                <a
                  href={post.permalink || 'https://www.instagram.com/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    textDecoration: 'none',
                    height: '100%',
                  }}
                >
                  <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: '#0b110a' }}>
                    <img
                      src={imgSrc}
                      alt={post.caption || 'Instagram Post'}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div style={{ padding: '1rem', color: 'rgba(255,255,255,0.82)', fontSize: '0.86rem', lineHeight: 1.5 }}>
                    {post.caption ? (post.caption.length > 110 ? `${post.caption.slice(0, 110)}...` : post.caption) : 'View on Instagram'}
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
