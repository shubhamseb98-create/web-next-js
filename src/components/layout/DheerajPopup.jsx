'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FiX, FiPhoneCall, FiArrowRight } from 'react-icons/fi';

export default function DheerajPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('dheeraj_popup_shown')) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem('dheeraj_popup_shown', '1');
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        background: 'rgba(4, 8, 5, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={() => setIsOpen(false)}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '520px',
          background: 'linear-gradient(160deg, #0f1810 0%, #070b08 100%)',
          border: '1px solid rgba(82, 164, 54, 0.5)',
          borderRadius: '22px',
          padding: '2rem 1.75rem',
          color: '#ffffff',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.75)',
          textAlign: 'center',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.18)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <FiX size={18} />
        </button>

        <div style={{ width: '96px', height: '96px', margin: '0 auto 1rem', borderRadius: '50%', overflow: 'hidden', border: '2.5px solid #6edb4a', background: '#121c13', boxShadow: '0 0 24px rgba(110, 219, 74, 0.35)' }}>
          <Image
            src="/assets/img/team/sitara-removebg-preview.png"
            alt="Dheeraj Aggarwal - Founder, WebTycoons"
            width={96}
            height={96}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.3rem 0.85rem',
            borderRadius: '9999px',
            background: 'rgba(82, 164, 54, 0.16)',
            border: '1px solid rgba(82, 164, 54, 0.4)',
            color: '#6edb4a',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.85rem',
          }}
        >
          Dheeraj Aggarwal • Founder, WebTycoons
        </div>

        <h3 style={{ fontSize: '1.45rem', fontWeight: 800, lineHeight: 1.25, margin: '0 0 0.5rem 0' }}>
          You are just 1 step away to grow your business
        </h3>

        <p style={{ color: '#6edb4a', fontWeight: 600, fontSize: '1rem', margin: '0 0 0.9rem 0' }}>
          Don&apos;t hesitate, talk to me now
        </p>

        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.5, margin: '0 0 1.4rem 0' }}>
          16+ Years of Digital Excellence • Website Designing, Meta &amp; Google Ads, CRM &amp; AEO/GEO.
          <br />
          <strong>Direct:</strong> +91 85274 58950 • info@thewebtycoons.com
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="tel:+918527458950"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #6edb4a 0%, #469a2c 100%)',
              color: '#060906',
              fontWeight: 700,
              fontSize: '0.9rem',
              textDecoration: 'none',
            }}
          >
            <FiPhoneCall size={16} />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              window.dispatchEvent(new CustomEvent('open-contact-modal'));
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.24)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            <span>Book Free Consultation</span>
            <FiArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
