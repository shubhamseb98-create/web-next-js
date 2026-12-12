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
            background: '#0b110c',
            border: '1px solid rgba(82, 164, 54, 0.45)',
            borderRadius: '18px',
            overflow: 'hidden',
            boxShadow: '0 20px 55px rgba(0, 0, 0, 0.65)',
            marginBottom: '12px',
            color: '#fff',
          }}
        >
          {/* Header with Dheeraj Sir Face */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1rem', background: 'linear-gradient(135deg, rgba(82,164,54,0.22), rgba(10,16,11,0.95))', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', border: '2px solid #6edb4a', flexShrink: 0 }}>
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
                <div style={{ fontSize: '0.72rem', color: '#6edb4a' }}>● Video AI Assistant Online</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, minHeight: '160px', maxHeight: '250px', overflowY: 'auto', padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                    background: m.from === 'user' ? '#52a436' : 'rgba(255,255,255,0.08)',
                    color: m.from === 'user' ? '#060906' : '#fff',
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
          <div style={{ padding: '0 0.85rem 0.65rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.q}
                type="button"
                onClick={() => sendMessage(qr.q)}
                style={{
                  fontSize: '0.72rem',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '9999px',
                  background: 'rgba(82,164,54,0.16)',
                  border: '1px solid rgba(82,164,54,0.4)',
                  color: '#6edb4a',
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
            style={{ display: 'flex', gap: '0.5rem', padding: '0.65rem 0.85rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '9999px',
                padding: '0.45rem 0.85rem',
                color: '#fff',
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
                color: '#060906',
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
              position: 'relative',
              background: '#ffffff',
              color: '#111827',
              border: '1.5px solid #52a436',
              borderRadius: '18px 18px 18px 4px',
              padding: '7px 14px',
              fontSize: '0.8rem',
              fontWeight: 600,
              boxShadow: '0 8px 22px rgba(0, 0, 0, 0.16)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Ask anything...
          </button>
        )}
      </div>
    </div>
  );
}
