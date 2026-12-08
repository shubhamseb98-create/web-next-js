'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiCheckCircle, FiChevronLeft, FiChevronRight, FiVolume2, FiVolumeX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import styles from '@/css/webtycoons/Hero.module.css'

const SERVICES = [
  'Web Development',
  'E-Commerce Store',
  'UI/UX Design',
  'Mobile Apps',
  'SEO & Marketing',
  'Real Estate Advisory',
]

/* ══════════════════════════════════════════════════════════
   FALLBACK SLIDES (Dynamic IT & Digital Engineering Agency)
══════════════════════════════════════════════════════════ */
const fallbackSlides = [
  {
    video: '/assets/img/v1.mp4',
    image: '/assets/img/bn-1.jpg',
    alt: 'WebTycoons Digital Products and Web Platforms',
    badge: 'CHOTE VYAPARIYON KA TRUSTED PARTNER',
    heading: 'Trusted by 1000+ MSME & Small Business Owners.',
    subtitle: 'WebTycoons — 16 years of digital excellence. Website Designing, Lead Generation (Meta + Google Ads), CRM & AEO/GEO solutions engineered for real business growth.',
    cta: 'Explore Our Services',
    ctaHref: '/services',
    secondaryCta: 'Get Free Consultation',
    secondaryIsModal: true,
  },
  {
    video: '/assets/img/v2.mp4',
    image: '/assets/img/bn-2.jpg',
    alt: 'WebTycoons Full-Stack Development Solutions',
    badge: 'FULL-STACK DEVELOPMENT',
    heading: 'Transforming Visions into High-Growth Reality.',
    subtitle: 'High-performance web applications, reactive mobile platforms, and secure microservices built for maximum speed and global reliability.',
    cta: 'Explore Cloud Solutions',
    ctaHref: '/services',
    secondaryCta: 'Schedule IT Audit',
    secondaryIsModal: true,
  },
  {
    video: '/assets/img/v3.mp4',
    image: '/assets/img/b-2.jpg',
    alt: 'WebTycoons UI/UX Design Studio',
    badge: 'LUXURY UI/UX DESIGN',
    heading: 'Human-Centered Design with Flawless Precision.',
    subtitle: 'Intuitive user journeys, conversion-optimized interfaces, and bespoke design systems that leave an indelible impression.',
    cta: 'See Featured Work',
    ctaHref: '/projects',
    secondaryCta: 'Start a Project',
    secondaryIsModal: true,
  }
]

function isVideo(url) {
  if (!url || typeof url !== 'string') return false
  const cleanUrl = url.split('?')[0].split('#')[0]
  return /\.(mp4|webm|ogg|mov)$/i.test(cleanUrl) || cleanUrl.includes('/video/upload/')
}

const slideVariants = {
  enter: (dir) => ({
    opacity: 0,
    y: dir >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
  exit: (dir) => ({
    opacity: 0,
    y: dir >= 0 ? -14 : 14,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1],
    },
  }),
}

const childVariants = {
  enter: (dir) => ({
    opacity: 0,
    y: dir >= 0 ? 14 : -14,
  }),
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: (dir) => ({
    opacity: 0,
    y: dir >= 0 ? -10 : 10,
    transition: { duration: 0.18 },
  }),
}

const Hero = ({ bannerData }) => {
  const [[activeSlide, direction], setSlide] = useState([0, 0])
  const [isMuted, setIsMuted] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  // Banner inquiry form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0],
    message: '',
  })
  const [formLoading, setFormLoading] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setFormLoading(true)
    setFormError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit inquiry.')
      }
      setFormSubmitted(true)
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setFormLoading(false)
    }
  }

  const handleFormReset = () => {
    setFormSubmitted(false)
    setFormError('')
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: SERVICES[0],
      message: '',
    })
  }

  const audioRef = useRef(null)
  const videoRefs = useRef({})

  const slides = Array.isArray(bannerData) && bannerData.length > 0
    ? bannerData.map((b, idx) => {
        const fallback = fallbackSlides[idx % fallbackSlides.length]
        const btnText = b.buttonText || 'Explore Our Services'
        const isConsult = /consult/i.test(btnText)
        const isMediaVideo = isVideo(b.video) || isVideo(b.image)
        const videoSrc = isVideo(b.video) ? b.video : (isVideo(b.image) ? b.image : null)
        const imageSrc = !isMediaVideo
          ? (b.image || fallback.image)
          : (b.poster || fallback.image)

        return {
          video: videoSrc,
          image: imageSrc,
          alt: b.alt || b.title || fallback.alt,
          badge: b.badge || 'INNOVATION · SCALE · PERFORMANCE',
          heading: b.title || fallback.heading,
          subtitle: b.subtitle || b.description || fallback.subtitle,
          titleFontSize: b.titleFontSize || '',
          cta: btnText,
          ctaHref: b.url || '/services',
          secondaryCta: isConsult ? 'Explore Our Services' : 'Get Free Consultation',
          secondaryIsModal: !isConsult,
          secondaryHref: '/services',
          audio: b.audio || null,
          enableSound: b.enableSound === true,
        }
      })
    : fallbackSlides

  const currentSlide = slides[activeSlide] || slides[0]

  // Autoplay functionality with pause on hover
  useEffect(() => {
    if (slides.length <= 1 || isHovered) return
    const timer = setInterval(() => {
      setSlide(([curr]) => [curr === slides.length - 1 ? 0 : curr + 1, 1])
    }, 6500)
    return () => clearInterval(timer)
  }, [slides.length, isHovered])

  // Sync audio / video mute state when slide changes
  useEffect(() => {
    if (audioRef.current) {
      if (!isMuted && currentSlide.audio) {
        audioRef.current.play().catch(() => {})
      } else {
        audioRef.current.pause()
      }
    }
    Object.entries(videoRefs.current).forEach(([idx, vid]) => {
      if (!vid) return
      if (Number(idx) === activeSlide && !currentSlide.audio) {
        vid.muted = isMuted
      } else {
        vid.muted = true
      }
    })
  }, [activeSlide, isMuted, currentSlide.audio])

  const handleOpenContactModal = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-contact-modal'))
    }
  }

  const handlePrevSlide = (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setSlide(([curr]) => [curr === 0 ? slides.length - 1 : curr - 1, -1])
  }

  const handleNextSlide = (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setSlide(([curr]) => [curr === slides.length - 1 ? 0 : curr + 1, 1])
  }

  const handleDotClick = (idx) => {
    setSlide(([curr]) => {
      if (idx === curr) return [curr, 0]
      return [idx, idx > curr ? 1 : -1]
    })
  }

  const toggleSound = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    const activeVideo = videoRefs.current[activeSlide]

    if (currentSlide.audio && audioRef.current) {
      if (!nextMuted) {
        audioRef.current.play().catch(() => {})
      } else {
        audioRef.current.pause()
      }
    } else if (activeVideo) {
      activeVideo.muted = nextMuted
      if (!nextMuted && activeVideo.paused) {
        activeVideo.play().catch(() => {})
      }
    }
  }

  const isLongHeading = currentSlide.heading && currentSlide.heading.length > 45

  return (
    <section
      id="hero"
      className={styles.hero}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Full-Bleed Background Media ── */}
      <div className={styles.heroMedia} aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`slide-media-${activeSlide}`}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={styles.heroMediaItemWrap}
          >
            {currentSlide.video ? (
              <video
                ref={(el) => {
                  if (el) {
                    videoRefs.current[activeSlide] = el
                  } else {
                    delete videoRefs.current[activeSlide]
                  }
                }}
                src={currentSlide.video}
                poster={currentSlide.image}
                autoPlay
                muted={currentSlide.audio ? true : isMuted}
                loop
                playsInline
                className={styles.heroMediaEl}
              />
            ) : (
              <img
                src={currentSlide.image || '/assets/img/bn-1.jpg'}
                alt={currentSlide.alt}
                className={styles.heroMediaEl}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Directional Readability Gradient Overlay ── */}
      <div className={styles.heroOverlay} aria-hidden="true" />

      {/* ── Banner Content Grid (Left: Copy & Controls | Right: Quick Inquiry Form) ── */}
      <div className={styles.heroContent}>
        <div className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`hero-copy-${activeSlide}`}
                custom={direction}
                variants={slideVariants}
                initial={direction === 0 && activeSlide === 0 ? 'center' : 'enter'}
                animate="center"
                exit="exit"
                className={styles.heroCopyInner}
              >
                {currentSlide.badge && (
                  <motion.div variants={childVariants} className={styles.heroBadgeWrap}>
                    <span className="section-label" style={{ marginBottom: 0 }}>
                      {currentSlide.badge}
                    </span>
                  </motion.div>
                )}

                <motion.h1
                  variants={childVariants}
                  className={`${styles.heroTitle} ${isLongHeading ? styles.heroTitleLong : ''}`}
                  style={currentSlide.titleFontSize ? { '--custom-title-size': currentSlide.titleFontSize } : undefined}
                >
                  {currentSlide.heading || (
                    <>
                      Architecting High-Growth <br />
                      <em>Digital Products</em> &amp; Web Platforms.
                    </>
                  )}
                </motion.h1>

                {currentSlide.subtitle && (
                  <motion.p variants={childVariants} className={styles.heroSub}>
                    {currentSlide.subtitle}
                  </motion.p>
                )}

                <motion.div variants={childVariants} className={styles.heroCta}>
                  <Link href={currentSlide.ctaHref || '/services'} className={styles.primaryBtn}>
                    <span>{currentSlide.cta || 'Explore Our Services'}</span>
                    <FiArrowRight size={16} />
                  </Link>
                  {currentSlide.secondaryIsModal ? (
                    <button
                      type="button"
                      onClick={handleOpenContactModal}
                      className={styles.secondaryBtn}
                    >
                      <span>{currentSlide.secondaryCta || 'Get Free Consultation'}</span>
                    </button>
                  ) : (
                    <Link href={currentSlide.secondaryHref || '/services'} className={styles.secondaryBtn}>
                      <span>{currentSlide.secondaryCta || 'Explore Our Services'}</span>
                    </Link>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* ── Banner Slider Controls (Left-aligned under CTA buttons) ── */}
            {slides.length > 1 && (
              <div className={styles.slideControls} aria-label="Banner navigation">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className={styles.slideNavBtn}
                  aria-label="Previous slide"
                  title="Previous slide"
                >
                  <FiChevronLeft size={18} />
                </button>

                <div className={styles.slideDots} aria-label="Banner slides">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleDotClick(idx)}
                      className={`${styles.slideDot} ${idx === activeSlide ? styles.slideDotActive : ''}`}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={idx === activeSlide ? 'true' : undefined}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  className={styles.slideNavBtn}
                  aria-label="Next slide"
                  title="Next slide"
                >
                  <FiChevronRight size={18} />
                </button>

                <div className={styles.slideCounter}>
                  <span className={styles.slideCounterCurrent}>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={activeSlide}
                        initial={{ opacity: 0, y: direction >= 0 ? 10 : -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: direction >= 0 ? -10 : 10 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        style={{ display: 'inline-block' }}
                      >
                        {String(activeSlide + 1).padStart(2, '0')}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span style={{ opacity: 0.4 }}> / </span>
                  {String(slides.length).padStart(2, '0')}
                </div>
              </div>
            )}
          </div>

          {/* ── Right Side: Quick Consultation Form ── */}
          <div className={styles.heroFormCard}>
            {formSubmitted ? (
              <div className={styles.formSuccess}>
                <FiCheckCircle size={36} className={styles.formSuccessIcon} />
                <h3 className={styles.formTitle}>Thank You!</h3>
                <p className={styles.formSub}>
                  Your inquiry has been received. Our team will contact you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleFormReset}
                  className={styles.formSubmitBtn}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className={styles.heroForm}>
                <div className={styles.formHeader}>
                  <h2 className={styles.formTitle}>Get a Free Consultation</h2>
                  <p className={styles.formSub}>Share your requirements &amp; get a quick quote.</p>
                </div>

                {formError && <div className={styles.formError}>{formError}</div>}

                <div className={styles.formField}>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Full Name *"
                    required
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formRow}>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="Phone Number *"
                    required
                    className={styles.formInput}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="Email Address *"
                    required
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formField}>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className={styles.formSelect}
                    aria-label="Select Service"
                  >
                    {SERVICES.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formField}>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="Brief project details (optional)"
                    rows={2}
                    className={styles.formTextarea}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formLoading}
                  className={styles.formSubmitBtn}
                >
                  <span>{formLoading ? 'Sending...' : 'Request Free Quote'}</span>
                  {!formLoading && <FiArrowRight size={16} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── Sound Toggle for Video/Audio ── */}
      {(currentSlide.audio || (currentSlide.enableSound && currentSlide.video)) && (
        <div className={styles.soundToggleWrap}>
          {currentSlide.audio && (
            <audio ref={audioRef} src={currentSlide.audio} loop preload="none" />
          )}
          <button
            type="button"
            onClick={toggleSound}
            className={styles.soundBtn}
            aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
          </button>
        </div>
      )}
    </section>
  )
}

export default Hero
