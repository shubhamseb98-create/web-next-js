'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeUp, viewportOptions } from '../animations/variants';

const CallToAction = ({ ctaData }) => {
  const title = ctaData?.title || 'Ready to move faster, together?';
  const rawContent =
    ctaData?.content ||
    'Partner with WebTycoons to build scalable websites, CRM, and performance ad campaigns for your business.';
  const description = rawContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  return (
    <section id="cta" style={{ padding: '40px 1rem 60px', background: '#f8faf8' }}>
      <div className="container-fluid-px" style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '18px',
            padding: 'clamp(2.75rem, 5.5vw, 4.25rem) clamp(1.75rem, 5vw, 4rem)',
            textAlign: 'left',
            background: '#090a0d',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.18)',
          }}
        >
          {/* Right-side glossy 3D liquid-glass shape */}
          <img
            src="/assets/img/cta-3d-shape.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '58%',
              height: '100%',
              objectFit: 'cover',
              pointerEvents: 'none',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 38%, black 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, black 38%, black 100%)',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '580px' }}>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 3.3vw, 2.5rem)',
                fontWeight: 500,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                margin: '0 0 0.75rem 0',
              }}
              dangerouslySetInnerHTML={{ __html: title }}
            />
            <p
              style={{
                fontSize: 'clamp(0.92rem, 1.1vw, 1rem)',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.72)',
                margin: '0 0 1.85rem 0',
              }}
            >
              {description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('open-contact-modal'));
                  }
                }}
                style={{
                  padding: '0.7rem 1.45rem',
                  borderRadius: '8px',
                  background: '#ffffff',
                  color: '#090a0d',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Get Started Free
              </button>
              <Link
                href="/contact"
                style={{
                  color: '#ffffff',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                }}
              >
                Request a demo
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
