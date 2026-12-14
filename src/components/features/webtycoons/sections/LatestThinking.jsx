'use client';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import styles from '../../../../css/webtycoons/LatestThinking.module.css';

const fallbackBlogData = [
  {
    id: 1,
    slug: 'zero-trust-security',
    category: 'SECURITY | CLOUD DEFENSE',
    title: 'Zero-Trust Security & DevSecOps: Hardening Enterprise Web Applications',
    image: '/images/blogs/zero-trust-security.jpg',
  },
  {
    id: 2,
    slug: 'design-systems-ui-ux',
    category: 'DESIGN | PRODUCT ENGINEERING',
    title: 'Design Systems & UI/UX Engineering: Driving 3x Conversions in Digital Products',
    image: '/images/blogs/design-systems-ui-ux.jpg',
  },
  {
    id: 3,
    slug: 'devops-ci-cd-automation',
    category: 'DEVOPS | CLOUD INFRASTRUCTURE',
    title: 'DevOps & CI/CD Automation: Zero-Downtime Deployment at Scale',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    slug: 'microservices-cloud-backends',
    category: 'SOFTWARE | BACKEND',
    title: 'Microservices vs. Modular Monoliths: Designing Scalable Cloud Backends',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    slug: 'scaling-nextjs-apps',
    category: 'ENGINEERING | FULL-STACK',
    title: 'Scaling Enterprise Next.js Applications: Cloud Architecture & Edge Performance',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
  },
];

const LatestThinking = ({ blogsData, homeExtraData }) => {
  const displayData = (blogsData && blogsData.length > 0 ? blogsData : fallbackBlogData).slice(0, 5);

  return (
    <section id="blog" className={`py-100 ${styles.sectionWrapper}`} style={{ background: '#f8faf8' }}>
      <div className="container-fluid-px">
        {/* Header Section */}
        <div className={styles.headerArea}>
          <div className={styles.headerLeft}>
            <div style={{ marginBottom: '8px' }}>
              <span className="section-label" style={{ marginBottom: 0 }}>
                {homeExtraData?.blog_label || 'OUR BLOGS & INSIGHTS'}
              </span>
            </div>
            <h2 className={`section-heading mb-0 ${styles.sectionHeading}`} style={{ color: '#111827', marginTop: 0 }}>
              {homeExtraData?.blog_title || 'Latest Thinking'} — Naye Ideas Aur Insights
            </h2>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.headerDesc} style={{ color: '#4b5563' }}>
              {homeExtraData?.blog_subtitle ||
                "Read what we're thinking. Research that uncovers what's next. Ideas that help your business grow faster."}
            </p>
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gridAutoRows: '240px',
            gap: '1.15rem',
            marginTop: '1rem',
          }}
        >
          {displayData.map((post, idx) => {
            const href = post.slug ? `/blog/${post.slug}` : '/blog';
            const imgSrc =
              post.image ||
              post.coverImage ||
              post.featuredImage ||
              post.thumbnail ||
              post.img ||
              fallbackBlogData[idx % fallbackBlogData.length].image;
            const spanStyles = [
              { gridRow: 'span 2' }, // 0: Tall left
              {},                    // 1: Top middle
              {},                    // 2: Top right
              { gridRow: 'span 2' }, // 3: Tall right/middle
              { gridColumn: 'span 2' }, // 4: Wide bottom
            ][idx] || {};

            return (
              <Link
                key={post._id || post.id || idx}
                href={href}
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 28px rgba(0, 0, 0, 0.1)',
                  textDecoration: 'none',
                  display: 'block',
                  ...spanStyles,
                }}
              >
                <img
                  src={imgSrc}
                  alt={post.title || 'Blog Post'}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(6, 10, 7, 0.92) 0%, rgba(6, 10, 7, 0.38) 55%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: '1.25rem',
                    zIndex: 2,
                  }}
                >
                  {post.category && (
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.22rem 0.65rem',
                        borderRadius: '9999px',
                        background: 'rgba(110, 219, 74, 0.22)',
                        border: '1px solid rgba(110, 219, 74, 0.5)',
                        color: '#6edb4a',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {post.category}
                    </span>
                  )}
                  <div
                    className={styles.cardTitle}
                    style={{
                      fontSize: idx === 0 || idx === 3 ? '1.22rem' : '1rem',
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: '#ffffff',
                      margin: 0,
                    }}
                  >
                    {post.title}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View More Button */}
        <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.75rem',
              borderRadius: '9999px',
              background: '#111827',
              color: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <span>View All Articles</span>
            <FaArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestThinking;
