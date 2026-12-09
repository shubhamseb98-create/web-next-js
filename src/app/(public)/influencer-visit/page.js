'use client';
import { useState } from 'react';
import { FiCalendar, FiCheckCircle, FiInstagram, FiSend } from 'react-icons/fi';
import PageHeader from 'src/components/layout/PageHeader';
import CallToAction from 'src/components/features/webtycoons/sections/CallToAction';

export default function InfluencerVisitPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    instagramHandle: '',
    followersCount: '',
    preferredVisitDate: '',
    preferredTimeSlot: 'Afternoon (12 PM - 4 PM)',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/influencer-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not submit visit request.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: '#f8faf8', color: '#111827' }}>
      <PageHeader
        title="Influencer & Studio Visit"
        description="Book your podcast, reel shoot, or brand collaboration slot with WebTycoons."
        breadcrumb={[
          { name: 'Home', href: '/' },
          { name: 'Influencer Visit' },
        ]}
      />

      <section style={{ padding: '60px 0 80px', background: '#f8faf8' }}>
        <div className="container-fluid-px" style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-label">INFLUENCER COLLABORATION</span>
            <h2 className="section-heading" style={{ color: '#111827', marginTop: '0.5rem' }}>
              Schedule Your Studio Visit
            </h2>
            <p style={{ color: '#4b5563', fontSize: '0.98rem', marginTop: '0.6rem', maxWidth: '640px', marginInline: 'auto' }}>
              Batayein aap kab aa sakte hain visit ke liye — book your podcast, reel shoot, or brand collaboration slot with WebTycoons.
            </p>
          </div>

          <div className="row align-items-stretch g-4">
            {/* Left Side: Studio Image */}
            <div className="col-lg-5">
              <div
                style={{
                  height: '100%',
                  minHeight: '380px',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(17,24,39,0.08)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80"
                  alt="Influencer & Podcast Studio"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="col-lg-7">
              <div
                className="influencer-form-card"
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(17,24,39,0.08)',
                  borderRadius: '18px',
                  padding: '2rem',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
                  height: '100%',
                }}
              >
                <style>{`
                  .influencer-form-card label {
                    color: #374151 !important;
                    font-weight: 600 !important;
                    font-size: 0.85rem !important;
                    margin-bottom: 6px !important;
                    display: block !important;
                  }
                  .influencer-form-card input,
                  .influencer-form-card select,
                  .influencer-form-card textarea {
                    background: #f9fafb !important;
                    border: 1px solid #d1d5db !important;
                    color: #111827 !important;
                    border-radius: 10px !important;
                    padding: 10px 14px !important;
                    font-size: 0.92rem !important;
                    width: 100% !important;
                    outline: none !important;
                  }
                  .influencer-form-card input:focus,
                  .influencer-form-card select:focus,
                  .influencer-form-card textarea:focus {
                    border-color: #52a436 !important;
                    box-shadow: 0 0 0 3px rgba(82, 164, 54, 0.14) !important;
                    background: #ffffff !important;
                  }
                `}</style>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <FiCheckCircle size={44} style={{ color: '#6edb4a', margin: '0 auto 1rem' }} />
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>Visit Request Confirmed!</h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.5rem' }}>
                Thank you! Our team will call you shortly to confirm your visit slot.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                style={{
                  padding: '0.75rem 1.75rem',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #6edb4a 0%, #469a2c 100%)',
                  color: '#060906',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {error && (
                <div style={{ padding: '0.65rem 0.9rem', borderRadius: '10px', background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.35)', color: '#fca5a5', fontSize: '0.86rem' }}>
                  {error}
                </div>
              )}

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>Full Name *</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your Name" className="form-control" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }} />
                </div>
                <div className="col-12 col-md-6">
                  <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>Phone / WhatsApp *</label>
                  <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+91 98XXXXXXXX" className="form-control" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }} />
                </div>
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>
                    <FiInstagram style={{ display: 'inline', marginRight: '4px' }} /> Instagram Handle *
                  </label>
                  <input type="text" name="instagramHandle" required value={form.instagramHandle} onChange={handleChange} placeholder="@yourhandle" className="form-control" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }} />
                </div>
                <div className="col-12 col-md-6">
                  <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>Followers Count</label>
                  <input type="text" name="followersCount" value={form.followersCount} onChange={handleChange} placeholder="e.g. 50K+" className="form-control" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }} />
                </div>
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>
                    <FiCalendar style={{ display: 'inline', marginRight: '4px' }} /> Kab Aa Sakte Hain (Visit Date) *
                  </label>
                  <input type="date" name="preferredVisitDate" required value={form.preferredVisitDate} onChange={handleChange} className="form-control" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }} />
                </div>
                <div className="col-12 col-md-6">
                  <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>Preferred Time Slot</label>
                  <select name="preferredTimeSlot" value={form.preferredTimeSlot} onChange={handleChange} className="form-select" style={{ background: '#0e150f', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }}>
                    <option value="Morning (10 AM - 12 PM)">Morning (10 AM - 12 PM)</option>
                    <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                    <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)' }}>Collaboration Topic / Notes</label>
                <textarea name="notes" rows={3} value={form.notes} onChange={handleChange} placeholder="Podcast, Reel Shoot, Brand Promo..." className="form-control" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '10px', padding: '0.65rem 0.9rem' }} />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: '0.5rem',
                  padding: '0.85rem 1.75rem',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #6edb4a 0%, #469a2c 100%)',
                  color: '#060906',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                <FiSend size={16} />
                <span>{loading ? 'Submitting...' : 'Confirm Visit Slot'}</span>
              </button>
            </form>
          )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </main>
  );
}
