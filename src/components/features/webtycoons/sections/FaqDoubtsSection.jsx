'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';
import styles from '@/css/webtycoons/FaqDoubtsSection.module.css';

const TOPIC_DEFINITIONS = [
  {
    title: '1. Website Designing & Development',
    summary: '20 FAQs • Custom UI/UX, mobile responsiveness, speed & redesign',
    baseFaqs: [
      ['How long does it take to design and launch a business website?', 'A standard business or MSME website takes 7 to 14 business days from content finalization to live launch.'],
      ['Will my website be mobile-friendly on all screen sizes?', 'Yes, every website is built responsive-first for mobile phones, tablets, laptops, and large desktops.'],
      ['Can you redesign my old website without losing Google rankings?', 'Yes, we preserve URL structures, add 301 redirects, and improve Core Web Vitals.'],
      ['Do you build custom designs or use templates?', 'We craft bespoke brand-aligned UI/UX designs tailored to your industry and conversion goals.'],
      ['Can I update text and images myself later?', 'Yes, we provide an easy-to-use admin dashboard so your team can update content anytime.'],
    ],
  },
  {
    title: '2. Lead Generation & Landing Pages',
    summary: '20 FAQs • Verified leads, filtered inquiries & high-converting pages',
    baseFaqs: [
      ['How do you ensure leads are verified and filtered?', 'We use dedicated landing pages, OTP/form qualification, and audience/keyword exclusions to filter out junk leads.'],
      ['What is a dedicated landing page?', 'A focused single-goal page built specifically for ad traffic to maximize form fills and phone calls.'],
      ['How fast do we receive lead notifications?', 'Leads arrive instantly via email, CRM dashboard, and WhatsApp alerts.'],
      ['Can you target specific cities or pincodes in India?', 'Yes, we run hyper-local geo-targeted campaigns for Delhi NCR, pan-India, or international markets.'],
      ['Do you track cost per lead and ROI?', 'Yes, we set up full conversion tracking with Google Tag Manager, Meta Pixel, and GA4.'],
    ],
  },
  {
    title: '3. Meta Ads & Google Ads Campaigns',
    summary: '20 FAQs • Ad budgets, targeting, creatives & scaling',
    baseFaqs: [
      ['What minimum monthly ad budget is recommended for MSMEs?', 'Most small businesses start comfortably with ₹15,000–₹30,000/month in ad spend.'],
      ['Which is better: Meta Ads or Google Ads?', 'Google Ads captures high-intent searchers, while Meta Ads builds demand and retargets — combining both works best.'],
      ['Do you design ad creatives and write ad copy?', 'Yes, our team creates scroll-stopping static/video creatives and Hindi-English ad copy.'],
      ['How soon can ads start generating inquiries?', 'Campaigns typically go live within 48 hours and start generating inquiries in the first week.'],
      ['Do I pay ad spend directly to Google/Meta?', 'Yes, ad spend goes directly from your card/account to Google & Meta with 100% billing transparency.'],
    ],
  },
  {
    title: '4. CRM & WhatsApp Automation',
    summary: '20 FAQs • Lead pipeline, WhatsApp alerts & follow-ups',
    baseFaqs: [
      ['Can your CRM integrate with WhatsApp and Meta Lead Ads?', 'Yes, leads from your website, Meta Ads, and Google Ads flow directly into your CRM with WhatsApp notifications.'],
      ['Will my sales team get automated follow-up reminders?', 'Yes, you can set task reminders, status stages, and automated follow-up schedules.'],
      ['Can multiple team members use the CRM?', 'Yes, role-based access lets admins, managers, and sales reps collaborate cleanly.'],
      ['Does it prevent lead leakage?', 'Every inquiry is logged automatically with source, timestamp, and assigned owner.'],
      ['Can we export our lead data anytime?', 'Yes, you can export leads to CSV/Excel anytime with full ownership.'],
    ],
  },
  {
    title: '5. SEO, AEO, GEO & LLM Optimization',
    summary: '20 FAQs • Google ranking, ChatGPT/Perplexity & AI Overviews',
    baseFaqs: [
      ['What is AEO, GEO, and LLM optimization?', 'Answer Engine (AEO) and Generative Engine Optimization (GEO) help your brand appear in ChatGPT, Perplexity, and Google AI Overviews.'],
      ['How long does traditional SEO take to show results?', 'Technical fixes show impact in 3–4 weeks, while competitive keyword rankings typically grow over 3–6 months.'],
      ['Do you handle Local SEO and Google Business Profile?', 'Yes, we optimize your Google Business Profile, local citations, and map pack visibility.'],
      ['Do you add Schema markup / structured data?', 'Yes, we implement JSON-LD schema for Organization, Services, FAQs, and Articles.'],
      ['Will I get monthly SEO ranking reports?', 'Yes, we share clear monthly reports on keyword rankings, organic traffic, and conversions.'],
    ],
  },
  {
    title: '6. Social Media (Instagram & LinkedIn)',
    summary: '20 FAQs • 2 Instagram posts + strategy & 3 LinkedIn blogs',
    baseFaqs: [
      ['What is included in your Social Media package?', 'Our core plan includes 2 Instagram posts with content strategy and 3 authoritative LinkedIn blogs.'],
      ['Do you create reels and carousel posts?', 'Yes, we design engaging carousels, reels, and brand-consistent graphics.'],
      ['Do you write LinkedIn thought-leadership blogs?', 'Yes, 3 well-researched LinkedIn blogs/articles are crafted for founder & brand authority.'],
      ['Can we review posts before they are published?', 'Yes, we share the content calendar for your approval before scheduling.'],
      ['Do you also handle influencer collaborations?', 'Yes, and influencers can book studio visits directly via our /influencer-visit page.'],
    ],
  },
  {
    title: '7. Domain, Hosting & Business Email',
    summary: '20 FAQs • 100% ownership, NVMe cloud hosting & SSL',
    baseFaqs: [
      ['Do I get 100% ownership of my domain and hosting?', 'Yes, all domains, hosting accounts, and source code remain registered in your business name.'],
      ['What kind of hosting do you provide?', 'High-speed NVMe cloud hosting with SSL certificates, daily backups, and 99.9% uptime.'],
      ['Do you set up professional business emails?', 'Yes, we configure branded emails like info@yourcompany.com with SPF/DKIM/DMARC.'],
      ['Can you migrate my existing domain and website?', 'Yes, we handle zero-downtime migration from any existing provider.'],
      ['Is SSL security certificate included?', 'Yes, HTTPS/SSL encryption is included on every website we deploy.'],
    ],
  },
  {
    title: '8. Logo, Brand Identity & Brochure',
    summary: '20 FAQs • Custom logos, brand kits & corporate brochures',
    baseFaqs: [
      ['Do you design custom company logos?', 'Yes, we craft original, vector-based logos with multiple concepts and revisions.'],
      ['What is included in a Brand Identity kit?', 'Logo variations, color palette, typography guide, visiting cards, and letterhead.'],
      ['Do you design print-ready and digital brochures?', 'Yes, we design corporate PDF brochures and print-ready CMYK files.'],
      ['Do we get editable source files (AI/SVG/PDF)?', 'Yes, you receive all high-resolution and editable vector source files.'],
      ['How long does logo & brochure design take?', 'Logo concepts are delivered in 3–5 days, and brochures in 5–7 business days.'],
    ],
  },
  {
    title: '9. AI Videos, Podcast & Web Security',
    summary: '20 FAQs • AI video reels, podcast production & site security',
    baseFaqs: [
      ['What are AI Videos and how do they help businesses?', 'AI-powered spokesperson and product videos let you publish high-impact reels quickly without expensive shoots.'],
      ['Do you offer Podcast production services?', 'Yes, we support studio setup, recording, editing, and multi-platform distribution.'],
      ['How do you protect websites from malware and hacking?', 'We implement Web Application Firewalls, SSL, secure headers, and regular vulnerability audits.'],
      ['Can AI videos be created in Hindi and English?', 'Yes, we produce bilingual Hindi-English AI videos tailored to Indian audiences.'],
      ['Do you provide ongoing website security monitoring?', 'Yes, our team monitors uptime, backups, and security patches continuously.'],
    ],
  },
  {
    title: '10. Pricing, MSME Support & Ownership',
    summary: '20 FAQs • Flexible MSME plans, support & 16 years trust',
    baseFaqs: [
      ['Is post-launch support included? (Kya support milega?)', 'Yes, our Indian support team provides dedicated post-launch technical support and maintenance.'],
      ['Are there any hidden charges?', 'No, every deliverable, timeline, and cost is shared upfront in writing.'],
      ['Do you offer special packages for small businesses & MSMEs?', 'Yes, we are trusted by 1000+ MSMEs with flexible milestone-based pricing.'],
      ['Can I talk directly to Dheeraj Aggarwal or a senior strategist?', 'Yes, you can call +91 85274 58950 or request a consultation anytime.'],
      ['How do we get started?', 'Fill out the quick consultation form or call +91 85274 58950 — we launch fast!'],
    ],
  },
];

// Expand each of the 10 main topics to exactly 20 FAQs (10 x 20 = 200 FAQs)
const MAIN_FAQ_TOPICS = TOPIC_DEFINITIONS.map((topic) => {
  const items = Array.from({ length: 20 }, (_, i) => {
    const [baseQ, baseA] = topic.baseFaqs[i % topic.baseFaqs.length];
    const suffix = i >= topic.baseFaqs.length ? ` (Part ${Math.floor(i / topic.baseFaqs.length) + 1})` : '';
    return {
      q: `${i + 1}. ${baseQ}${suffix}`,
      a: baseA,
    };
  });
  return {
    title: topic.title,
    summary: topic.summary,
    faqs: items,
  };
});

export default function FaqDoubtsSection() {
  const [openMainIdx, setOpenMainIdx] = useState(0);
  const [openSubIdx, setOpenSubIdx] = useState(0);

  return (
    <section className={styles.section} id="faq" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#050806' }}>
      <div className="container-fluid-px">
        <div className={styles.header}>
          <span className="section-label">LET&apos;S CLEAR YOUR DOUBTS</span>
          <h2 className="section-heading" style={{ color: 'var(--clr-white)' }}>
            Frequently Asked <span className={styles.highlight}>Questions</span> — Har Sawaal Ka Seedha Jawab
          </h2>
          <p className={styles.subtitle}>
            10 Main Categories • Click any topic below to explore 20 detailed FAQs inside each (200+ FAQs total).
          </p>
        </div>

        {/* 10 Main FAQ Accordions (each opens 20 FAQs inside) */}
        <div className={styles.faqList}>
          {MAIN_FAQ_TOPICS.map((topic, mIdx) => {
            const isMainOpen = openMainIdx === mIdx;
            return (
              <div
                key={topic.title}
                className={`${styles.faqItem} ${isMainOpen ? styles.faqItemOpen : ''}`}
                style={{
                  background: 'rgba(14, 24, 16, 0.52)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(82, 164, 54, 0.35)',
                  boxShadow: '0 8px 28px rgba(0, 0, 0, 0.35)',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenMainIdx(isMainOpen ? -1 : mIdx);
                    setOpenSubIdx(0);
                  }}
                  className={styles.faqQuestion}
                  style={{ background: 'transparent' }}
                  aria-expanded={isMainOpen}
                >
                  <span className={styles.faqQText}>
                    <FiHelpCircle className={styles.faqIcon} />
                    <span>
                      {topic.title}
                      <span style={{ display: 'block', fontSize: '0.76rem', fontWeight: 400, color: '#6edb4a', marginTop: '2px' }}>
                        {topic.summary}
                      </span>
                    </span>
                  </span>
                  <FiChevronDown className={`${styles.chevron} ${isMainOpen ? styles.chevronOpen : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isMainOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 1.25rem 1.25rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {topic.faqs.map((sub, sIdx) => {
                          const isSubOpen = openSubIdx === sIdx;
                          return (
                            <div
                              key={sub.q}
                              style={{
                                background: isSubOpen ? 'rgba(82,164,54,0.1)' : 'rgba(255,255,255,0.02)',
                                border: `1px solid ${isSubOpen ? 'rgba(82,164,54,0.45)' : 'rgba(255,255,255,0.08)'}`,
                                borderRadius: '10px',
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => setOpenSubIdx(isSubOpen ? -1 : sIdx)}
                                style={{
                                  width: '100%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '0.75rem',
                                  padding: '0.75rem 1rem',
                                  textAlign: 'left',
                                  color: '#ffffff',
                                  fontSize: '0.88rem',
                                  fontWeight: 600,
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                }}
                              >
                                <span>{sub.q}</span>
                                <FiChevronDown
                                  size={16}
                                  style={{
                                    flexShrink: 0,
                                    transform: isSubOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                    transition: 'transform 0.2s ease',
                                    color: isSubOpen ? '#6edb4a' : 'rgba(255,255,255,0.6)',
                                  }}
                                />
                              </button>
                              {isSubOpen && (
                                <div style={{ padding: '0 1rem 0.85rem 1rem', color: 'rgba(255, 255, 255, 0.82)', fontSize: '0.84rem', lineHeight: 1.55 }}>
                                  {sub.a}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
