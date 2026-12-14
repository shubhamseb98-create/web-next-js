'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FiMessageSquare, FiSend, FiUser, FiX } from 'react-icons/fi';

const QUICK_REPLIES = [
  {
    q: 'Website Designing & Pricing?',
    a: 'Hamari MSME & business websites 7–14 days mein launch hoti hain with mobile responsiveness & SEO. Free quote ke liye "Get Free Consultation" par click karein ya +91 85274 58950 par call karein.',
  },
  {
    q: 'Lead Generation (Meta + Google Ads)?',
    a: 'Hum dedicated landing pages aur verified/filtered lead campaigns (Meta + Google Ads) run karte hain taaki aapko genuine business inquiries milein.',
  },
  {
    q: 'CRM & WhatsApp Automation?',
    a: 'Hamara CRM aapke website forms, Meta Ads, aur WhatsApp se connect hota hai — zero lead leakage aur instant follow-up reminders.',
  },
];

export default function VideoAiChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Namaste! Main Dheeraj Aggarwal (Founder, WebTycoons) ka AI Assistant hoon. Aap apne business growth ke liye kya puchna chahte hain?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, open]);

  const hasGreetedRef = useRef(false);

  const speakGreeting = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (hasGreetedRef.current) return;
    hasGreetedRef.current = true;
    try {
      window.speechSynthesis.resume();
      const utterance = new SpeechSynthesisUtterance(
        'Hello, I am Dheeraj Aggarwal from WebTycoons! How can I help you grow your business today?'
      );
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech errors
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const handleFirstGesture = () => {
      speakGreeting();
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('touchend', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('click', handleFirstGesture, { once: true });
    window.addEventListener('touchend', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('touchend', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: data.reply || 'Thanks for reaching out! Call +91 85274 58950 for quick assistance.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: 'Network issue — please call +91 85274 58950 or try again.' },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '16px', left: '12px', zIndex: 10020 }}>
      {open && (
        <div
          style={{
            width: 'min(360px, calc(100vw - 24px))',
            maxHeight: 'calc(100vh - 140px)',
            display: 'flex',
            flexDirection: 'column',
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 55px rgba(0, 0, 0, 0.16)',
            marginBottom: '12px',
            color: '#111827',
          }}
        >
          {/* Header with Dheeraj Sir Face */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.9rem 1rem', background: '#ffffff', borderBottom: '1px solid #f1f5f9', color: '#0f172a' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', overflow: 'hidden', border: '2px solid #52a436', flexShrink: 0 }}>
                <Image
                  src="/images/ai-avatar.png"
                  alt="Dheeraj Sir AI Video Chat"
                  width={40}
                  height={40}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>Dheeraj Sir AI Chat</div>
                <div style={{ fontSize: '0.72rem', color: '#52a436', fontWeight: 500 }}>● Online</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{ background: '#f1f5f9', border: 'none', color: '#64748b', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, minHeight: '160px', maxHeight: '250px', overflowY: 'auto', padding: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: '#f8fafc' }}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: '0.5rem',
                  flexDirection: m.from === 'user' ? 'row-reverse' : 'row',
                }}
              >
                {m.from === 'bot' ? (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #6edb4a', flexShrink: 0 }}>
                    <Image
                      src="/images/ai-avatar.png"
                      alt="Dheeraj Sir"
                      width={28}
                      height={28}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ) : (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(82,164,54,0.22)', border: '1px solid #6edb4a', color: '#6edb4a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FiUser size={14} />
                  </div>
                )}

                <div
                  style={{
                    maxWidth: '78%',
                    padding: '0.55rem 0.8rem',
                    borderRadius: m.from === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                    fontSize: '0.82rem',
                    lineHeight: 1.45,
                    background: m.from === 'user' ? '#52a436' : '#ffffff',
                    color: m.from === 'user' ? '#ffffff' : '#1e293b',
                    border: m.from === 'user' ? 'none' : '1px solid #e2e8f0',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                    fontWeight: m.from === 'user' ? 600 : 400,
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ fontSize: '0.76rem', color: '#6edb4a', paddingLeft: '36px' }}>
                Typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{ padding: '0.5rem 0.85rem 0.65rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', background: '#f8fafc' }}>
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.q}
                type="button"
                onClick={() => sendMessage(qr.q)}
                style={{
                  fontSize: '0.72rem',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '9999px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  color: '#334155',
                  fontWeight: 500,
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)',
                  cursor: 'pointer',
                }}
              >
                {qr.q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            style={{ display: 'flex', gap: '0.5rem', padding: '0.65rem 0.85rem', borderTop: '1px solid #e5e7eb', background: '#ffffff' }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              style={{
                flex: 1,
                background: '#f9fafb',
                border: '1px solid #d1d5db',
                borderRadius: '9999px',
                padding: '0.45rem 0.85rem',
                color: '#111827',
                fontSize: '0.82rem',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#52a436',
                color: '#ffffff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <FiSend size={14} />
            </button>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open Video AI Chat with Dheeraj Sir"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '90px',
            height: '90px',
            padding: 0,
            borderRadius: 0,
            background: 'transparent',
            border: 'none',
            boxShadow: 'none',
            overflow: 'visible',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Image
            src="/images/ai-avatar.png"
            alt="Dheeraj Sir"
            width={90}
            height={90}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </button>

        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            style={{
              position: 'absolute',
              bottom: '100%',
              left: '56px',
              marginBottom: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              background: '#ffffff',
              color: '#111827',
              border: '1.5px solid rgba(82, 164, 54, 0.45)',
              borderRadius: '24px',
              padding: '7px 14px',
              fontSize: '0.78rem',
              fontWeight: 600,
              boxShadow: '0 10px 26px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.06)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {/* Thinking cloud trailing bubbles pointing down to avatar head */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '14px',
                bottom: '-9px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#ffffff',
                border: '1.5px solid rgba(82, 164, 54, 0.45)',
                boxShadow: '0 3px 8px rgba(0, 0, 0, 0.1)',
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '8px',
                bottom: '-16px',
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: '#ffffff',
                border: '1.5px solid rgba(82, 164, 54, 0.45)',
                boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
              }}
            />
            <span>Ask me anything...</span>
          </button>
        )}
      </div>
    </div>
  );
}
