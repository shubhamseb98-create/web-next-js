'use client';
import { useEffect, useRef } from 'react';

export default function DheerajPopup() {
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const triggerPopup = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && scrollTop / docHeight >= 0.1) {
        triggerPopup();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (window.lenis?.on) {
      window.lenis.on('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (window.lenis?.off) {
        window.lenis.off('scroll', handleScroll);
      }
    };
  }, []);

  return null;
}
