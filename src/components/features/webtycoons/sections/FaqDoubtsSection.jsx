'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';
import styles from '@/css/webtycoons/FaqDoubtsSection.module.css';

const FAQ_TOPICS = [
  'All Topics',
  'Website Designing',
  'Lead Generation',
  'CRM Solutions',
  'SEO & AEO/GEO',
  'Meta & Google Ads',
  'Social Media',
  'Domain & Hosting',
  'Branding & Logo',
  'Pricing & Support',
];

const MAIN_FAQS = [
  {
    topic: 'Website Designing',
    q: 'How long does it take to design and launch a business website?',
    a: 'A standard business or MSME website takes 7 to 14 business days from content finalization to live launch, including mobile responsiveness and basic SEO setup.',
  },
  {
    topic: 'Lead Generation',
    q: 'How do you ensure the leads from Meta & Google Ads are verified and filtered?',
    a: 'We build dedicated high-converting landing pages with OTP/form qualification, negative keyword filtering, and audience exclusions so you receive genuine, sales-ready inquiries.',
  },
  {
    topic: 'CRM Solutions',
    q: 'Can your CRM integrate with WhatsApp, Meta Lead Ads, and our sales team?',
    a: 'Yes. Leads from your website, Meta Ads, and Google Ads flow directly into your CRM with instant WhatsApp notifications, follow-up reminders, and pipeline tracking.',
  },
  {
    topic: 'SEO & AEO/GEO',
    q: 'What is AEO, GEO, and LLM optimization, and why does my business need it?',
    a: 'Beyond Google rankings (SEO), Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) help your brand appear in ChatGPT, Perplexity, and Google AI Overviews.',
  },
  {
    topic: 'Meta & Google Ads',
    q: 'What minimum monthly ad budget is recommended for MSMEs?',
    a: 'Most small businesses start comfortably with ₹15,000–₹30,000/month in ad spend, scaled based on cost-per-lead and conversion ROI.',
  },
  {
    topic: 'Social Media',
    q: 'What is included in your Social Media management package?',
    a: 'Our core plan includes 2 high-impact Instagram posts per week with content strategy, plus 3 authoritative LinkedIn blogs/articles every month.',
  },
  {
    topic: 'Domain & Hosting',
    q: 'Do I get 100% ownership of my domain, hosting, and website code?',
    a: 'Yes, 100%. All domains, cloud hosting accounts, and source code remain registered in your business name with full administrative access.',
  },
  {
    topic: 'Branding & Logo',
    q: 'Do you design company logos, brand identity kits, and brochures?',
    a: 'Yes. We create custom logos, color/typography systems, visiting cards, and print/digital company brochures tailored to your industry.',
  },
  {
    topic: 'Pricing & Support',
    q: 'Is post-launch support and maintenance included? (Kya support milega?)',
    a: 'Yes, our Indian support team provides dedicated post-launch technical support, security updates, and performance monitoring.',
  },
  {
    topic: 'Website Designing',
    q: 'Can you redesign my old website without losing existing Google rankings?',
    a: 'Absolutely. We preserve all URL structures, set up proper 301 redirects, and improve Core Web Vitals so your rankings grow stronger.',
  },
];

export default function FaqDoubtsSection() {
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs =
    selectedTopic === 'All Topics'
      ? MAIN_FAQS
      : MAIN_FAQS.filter((item) => item.topic === selectedTopic);

  return (
    <section className={styles.section} id="faq">
      <div className="container-fluid-px">
        <div className={styles.header}>
          <span className="section-label">LET&apos;S CLEAR YOUR DOUBTS</span>
          <h2 className="section-heading" style={{ color: 'var(--clr-white)' }}>
            Frequently Asked <span className={styles.highlight}>Questions</span> — Har Sawaal Ka Seedha Jawab
          </h2>
          <p className={styles.subtitle}>
            Chote vyapariyon aur growing brands ke har sawaal ka seedha jawab — 10 core topics across our 200+ FAQ knowledge base.
          </p>
        </div>

        {/* 10 Topic Filter Pills */}
        <div className={styles.topicsWrap} role="tablist" aria-label="FAQ Topics">
          {FAQ_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setSelectedTopic(topic);
                setOpenIndex(0);
              }}
              className={`${styles.topicBtn} ${selectedTopic === topic ? styles.topicBtnActive : ''}`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className={styles.faqList}>
          {filteredFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className={styles.faqQuestion}
                  aria-expanded={isOpen}
                >
                  <span className={styles.faqQText}>
                    <FiHelpCircle className={styles.faqIcon} />
                    <span>{item.q}</span>
                  </span>
                  <FiChevronDown className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className={styles.faqAnswer}>{item.a}</div>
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
