'use client'
import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView, useMotionValue, useTransform, useScroll, animate } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { staggerContainer, staggerItem } from '../animations/variants'
import { useIsMobile } from '../hooks/useIsMobile'
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { FiBriefcase, FiGlobe, FiAward, FiHeadphones } from 'react-icons/fi'
import Image from 'next/image';
import SectionHeading from '../SectionHeading'
import styles from '../../../../css/webtycoons/StatsCounter.module.css'

  const stats = [
    { 
      value: 2400, suffix: '+', label: 'Clients\nServed', 
      image: '/assets/img/whychoose/choose1.webp' 
    },
    { 
      value: 2000, suffix: '+', label: 'Websites\nDelivered', 
      image: '/assets/img/whychoose/choose2.webp' 
    },
    { 
      value: 15, suffix: '+', label: 'Years of\nExcellence', 
      image: '/assets/img/whychoose/choose3.webp' 
    },
    { 
      value: 70, suffix: '+', label: 'Cities across\n10+ Countries', 
      image: '/assets/img/whychoose/choose4.webp' 
    },
  ]

  const STAT_DEFAULT_ICONS = [
    <FiBriefcase key="biz" />,
    <FiGlobe key="web" />,
    <FiAward key="award" />,
    <FiHeadphones key="support" />,
  ];

  const getStatIcon = (stat, index) => {
    const lbl = (stat.label || '').toLowerCase();
    if (lbl.includes('business') || lbl.includes('client') || lbl.includes('served')) return <FiBriefcase />;
    if (lbl.includes('website') || lbl.includes('project') || lbl.includes('delivered')) return <FiGlobe />;
    if (lbl.includes('year') || lbl.includes('excellence') || lbl.includes('experience')) return <FiAward />;
    if (lbl.includes('city') || lbl.includes('cities') || lbl.includes('country') || lbl.includes('countries') || lbl.includes('domain')) return <FiGlobe />;
    if (lbl.includes('support') || lbl.includes('maintenance') || lbl.includes('24/7') || lbl.includes('service')) return <FiHeadphones />;
    return STAT_DEFAULT_ICONS[index % STAT_DEFAULT_ICONS.length];
  };

  // Custom framer-motion based counter (displays exact numbers like 3700 instead of 3.7K)
  const Counter = ({ value }) => {
    const count = useMotionValue(0)
    const rounded = useTransform(count, (latest) => Math.round(latest).toString())

    useEffect(() => {
      const controls = animate(count, value, { duration: 2.2, ease: 'easeOut' })
      return controls.stop
    }, [value, count])

    return <motion.span>{rounded}</motion.span>
  }

  const StatsCounter = ({ achievementsData, homeExtraData }) => {
    const ref = useRef(null)
    const timelineWrapperRef = useRef(null)
    const trackRef = useRef(null)
    const lineRef = useRef(null)
    const swiperRef = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.1 })
    const isMobile = useIsMobile()
    const [activeIndex, setActiveIndex] = useState(0)
    const displayStats = achievementsData?.length > 0 ? achievementsData : stats;

    useGSAP(() => {
      if (typeof window === 'undefined' || window.innerWidth < 768) return
      if (!timelineWrapperRef.current || !trackRef.current || !lineRef.current) return
      gsap.registerPlugin(ScrollTrigger)

      const getScrollAmount = () => {
        if (!trackRef.current || !timelineWrapperRef.current) return 500
        return Math.max(trackRef.current.scrollWidth - timelineWrapperRef.current.clientWidth + 80, 500)
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: timelineWrapperRef.current,
          start: 'top 120px',
          end: () => `+=${Math.max(getScrollAmount() * 2.5, 1400)}`,
          pin: true,
          pinType: 'transform',
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.to(trackRef.current, { x: () => -getScrollAmount(), ease: 'none' }, 0)
      tl.fromTo(lineRef.current, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
    }, { scope: ref, dependencies: [displayStats.length] })

    const renderStatCard = (stat, index, extraCardClass = '') => {
      const cleanLabel = (stat.label || '').replace(/\\+/g, '\n').trim();
      const labelLines = cleanLabel.includes('\n')
        ? cleanLabel.split('\n')
        : cleanLabel.split(' ');

      return (
        <div className={`${styles.statCard} ${styles.timelineCard} ${extraCardClass}`.trim()}>
          <Image
            src={typeof stat.image === 'string' ? stat.image : (stat.image?.src || stat.image)}
            alt="Abstract Background"
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            style={{ objectFit: 'cover' }}
            className={styles.cardBg}
          />
          <div className={styles.cardOverlay}></div>

          <div className={styles.cardContent}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBadge}>
                {getStatIcon(stat, index)}
              </div>
              <div className={styles.cardLabel}>
                {labelLines.map((line, i) => (
                  <span key={i}>{line}<br/></span>
                ))}
              </div>
            </div>

            <div className={styles.cardBottom}>
              <div className={styles.cardValue}>
                {isInView ? <Counter value={stat.value} /> : '0'}
                <span className={styles.suffix}>{stat.suffix}</span>
              </div>
              <div className={styles.cardArrowCircle}>
                <FaArrowRight className={styles.cardArrow} />
              </div>
            </div>
          </div>
        </div>
      );
    };

    return (
      <section className={`section-py-sm ${styles.section}`} ref={ref} style={{ position: 'relative', zIndex: 10, paddingTop: '36px', paddingBottom: '36px', overflowX: 'clip' }}>
        <div className="container position-relative z-1">
          <SectionHeading 
            subtitle={homeExtraData?.achievement_subtitle || "Why Choose Us"}
            title={`${homeExtraData?.achievement_title || "Numbers That Matter"} — Hamari Kamyabi Ki Kahani`}
            description={homeExtraData?.achievement_description || "Before creating a website we think by putting ourselves in customer’s shoes. Over 15 years of excellence delivering 2,000+ websites, managing 2,800+ domains, and serving 2,400+ clients across 70+ cities and 10+ countries."}
          center={true}
        />
        
        {/* Staggered Horizontal GSAP Pinned Timeline Layout (Tablet & Desktop >= 768px) */}
        <div
          ref={timelineWrapperRef}
          className="d-none d-md-block position-relative"
          style={{ padding: '16px 0 28px', marginTop: '0', overflow: 'visible' }}
        >
          <div
            ref={trackRef}
            style={{
              position: 'relative',
              display: 'inline-flex',
              gap: '48px',
              paddingLeft: '4vw',
              paddingRight: '8vw',
              alignItems: 'center',
              minWidth: '100%',
            }}
          >
            {/* Scroll-Driven Glowing Green Horizontal Timeline Line */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                left: '2%',
                right: '2%',
                height: '3px',
                transform: 'translateY(-50%)',
                background: 'rgba(82, 164, 54, 0.14)',
                zIndex: 0,
              }}
            />
            <div
              ref={lineRef}
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                left: '2%',
                right: '2%',
                height: '3px',
                transform: 'translateY(-50%) scaleX(0)',
                transformOrigin: 'left center',
                background: 'linear-gradient(90deg, #52a436 0%, #6edb4a 100%)',
                boxShadow: '0 0 14px rgba(82, 164, 54, 0.55)',
                zIndex: 1,
              }}
            />

            {displayStats.map((stat, index) => {
              const isTop = index % 2 === 0;
              const numVal = `${stat.value || stat.number || ''}${stat.suffix || ''}`;
              return (
                <div
                  key={stat._id || stat.id || index}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    position: 'relative',
                    minHeight: '290px',
                    width: '280px',
                    flexShrink: 0,
                    justifyContent: isTop ? 'flex-start' : 'flex-end',
                  }}
                >
                  {/* Ghost Number Behind Node */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      fontSize: '3rem',
                      fontWeight: 800,
                      color: 'rgba(82, 164, 54, 0.14)',
                      pointerEvents: 'none',
                      userSelect: 'none',
                      zIndex: 0,
                    }}
                  >
                    {numVal}
                  </div>

                  {/* Center Timeline Node */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: '#52a436',
                      border: '3px solid #ffffff',
                      boxShadow: '0 0 0 4px rgba(82, 164, 54, 0.25)',
                      zIndex: 3,
                    }}
                  />

                  {/* White Milestone Card */}
                  <div
                    style={{
                      width: '100%',
                      background: '#ffffff',
                      border: '1px solid rgba(82, 164, 54, 0.35)',
                      borderRadius: '16px',
                      padding: '24px 18px',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
                      textAlign: 'center',
                      position: 'relative',
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '5px 16px',
                        borderRadius: '9999px',
                        background: '#52a436',
                        color: '#ffffff',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        marginBottom: '10px',
                      }}
                    >
                      {numVal}
                    </span>
                    <div style={{ fontSize: '1.08rem', fontWeight: 600, color: '#111827', lineHeight: 1.35 }}>
                      {stat.label || stat.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Slider Layout (Active only below 768px) */}
        <div className={styles.mobileCarouselWrapper}>
          {isMobile && (
            <>
              <Swiper
                direction="horizontal"
                modules={[Autoplay]}
                slidesPerView={1.22}
                centeredSlides={true}
                spaceBetween={16}
                rewind={displayStats.length > 1}
                grabCursor={true}
                observer={true}
                observeParents={true}
                autoplay={{
                  delay: 3600,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                speed={550}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper
                  setActiveIndex(swiper.activeIndex ?? 0)
                }}
                onDestroy={() => {
                  swiperRef.current = null
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.activeIndex ?? 0)
                }}
                className={styles.mobileSwiper}
                breakpoints={{
                  320: {
                    slidesPerView: 1.18,
                    centeredSlides: true,
                    spaceBetween: 14,
                  },
                  480: {
                    slidesPerView: 1.35,
                    centeredSlides: true,
                    spaceBetween: 16,
                  },
                  640: {
                    slidesPerView: 1.65,
                    centeredSlides: true,
                    spaceBetween: 20,
                  },
                }}
              >
                {displayStats.map((stat, index) => (
                  <SwiperSlide
                    key={stat._id || stat.id || index}
                    className={styles.carouselSlide}
                  >
                    {renderStatCard(stat, index, styles.carouselCard)}
                  </SwiperSlide>
                ))}
              </Swiper>

              {displayStats.length > 1 && (
                <div className={styles.controls}>
                  <button
                    type="button"
                    className={styles.controlBtn}
                    aria-label="Previous stat"
                    onClick={() => swiperRef.current?.slidePrev()}
                  >
                    <FaChevronLeft />
                  </button>

                  <div className={styles.dotsPagination}>
                    {displayStats.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Go to stat ${idx + 1}`}
                        className={`${styles.dotBtn} ${activeIndex === idx ? styles.activeDot : ''}`}
                        onClick={() => swiperRef.current?.slideTo(idx, 500)}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className={styles.controlBtn}
                    aria-label="Next stat"
                    onClick={() => swiperRef.current?.slideNext()}
                  >
                    <FaChevronRight />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default StatsCounter
