'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectCoverflow, Autoplay } from 'swiper/modules'
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import Image from 'next/image';
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'
import styles from '../../../../css/webtycoons/TestimonialsSection.module.css'

gsap.registerPlugin(ScrollTrigger)

const fallbackTestimonials = [
  {
    id: 1,
    quote: "It feels great to work with Team Web Tycoons. I got a lot of appreciation for unique and wonderful UI for my website.",
    name: "Mr. Vishesh Jindal",
    role: "CEO, Supply Wheels (www.supplywheels.com)",
    avatar: "/assets/img/testimonials/vishesh-jindal.jpg"
  },
  {
    id: 2,
    quote: "Their SEO services are just wonderful. First I got a website and followed by that got huge enquiries. Our site is almost on No. 1 Position of Google's first page with almost 20 keywords.",
    name: "Mr. Rajeev Tyagi",
    role: "Owner, RS Timber (www.rstimber.com)",
    avatar: "/assets/img/testimonials/rajeev-tyagi.png"
  },
  {
    id: 3,
    quote: "Team Web Tycoons is quite professional in what they are doing. They know what clients want and how to do that.",
    name: "Mr. Prateek Bhardwaj",
    role: "Director, CSB Skills (www.csbskills.com)",
    avatar: "/assets/img/testimonials/prateek-bhardwaj.jpg"
  },
  {
    id: 4,
    quote: "Pleasure to give testimonial to Dheeraj and Web Tycoons. They are best at what they do. Choose them if you want to be on top of Google.",
    name: "Mr. Ashok Aggarwal",
    role: "Director, Austro Labs (www.austrolabs.com)",
    avatar: "/assets/img/testimonials/ashok-aggarwal.jpg"
  },
  {
    id: 5,
    quote: "More than 15 websites and 7 SEO projects in past 6 years and still continuing. 100% satisfied and will recommend to people.",
    name: "Mr. Parmod Mittal",
    role: "Director, Shriram GPS (www.shriramgps.com)",
    avatar: "/assets/img/testimonials/parmod-mittal.jpg"
  },
  {
    id: 6,
    quote: "We had an old site and were looking for a makeover. Team Web Tycoons did a wonderful job with a nice revamp from a Dynamic site to an Ecommerce website. I am very happy.",
    name: "Mr. Nitin Goel",
    role: "Director, Coco Foam (www.cocofoam.in)",
    avatar: "/assets/img/testimonials/nitin-goel.jpg"
  }
]

const TestimonialsSection = ({ testimonialsData, homeExtraData }) => {
  const [isMounted, setIsMounted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const swiperRef = useRef(null)
  const rawData = (testimonialsData && testimonialsData.length > 0) ? testimonialsData : fallbackTestimonials;
  
  // Ensure we have at least 8 slides for Swiper coverflow to loop infinitely without boundary collision
  const displayData = rawData.length < 8
    ? Array.from({ length: Math.ceil(8 / rawData.length) }, () => rawData).flat()
    : rawData;

  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const carouselRef = useRef(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(headerRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
        }
      })

      // Carousel Animation
      gsap.from(carouselRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: carouselRef.current,
          start: 'top 85%',
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Calculate which of the 3 dots is active (0, 1, or 2)
  const activeDot = Math.min(2, Math.floor((activeIndex / displayData.length) * 3));

  return (
    <section className={styles.sectionWrapper} id="testimonials" ref={sectionRef} style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#050806' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#050806',
          backgroundImage: 'url(/images/testimonials-bg.jpg?v=2)',
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.75,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <div className="container-fluid-px">
        
        {/* Header */}
        <div className={styles.header} ref={headerRef}>
          <div className="d-flex justify-content-center" style={{ marginBottom: '8px' }}>
            <span className="section-label" style={{ marginBottom: 0 }}>
              {homeExtraData?.testimonial_label || 'VIDEO TESTIMONIALS'}
            </span>
          </div>
          <h2 className="section-heading text-center mb-3" style={{ color: 'var(--clr-white)', marginTop: 0 }}>
            {homeExtraData?.testimonial_title ? `${homeExtraData.testimonial_title} ${homeExtraData.testimonial_subtitle || ''}`.trim() : 'What Our Partners Say'} — Clients Ki Asli Kahani
          </h2>
          <p className="section-description text-center" style={{ color: 'var(--clr-text-light)', fontSize: '1.1rem', lineHeight: '1.6', margin: '0 auto' }}>
            {homeExtraData?.testimonial_description || "Don't just take our word for it. Here is what industry leaders have to say about our premium engineering and design capabilities."}
          </p>
        </div>

        {/* Carousel */}
        <div className={styles.carouselContainer} ref={carouselRef}>
          {isMounted ? (
            <Swiper
              modules={[Navigation, Autoplay]}
              grabCursor={true}
              loop={true}
              spaceBetween={20}
              slidesPerView={1.2}
              onSwiper={(swiper) => {
                swiperRef.current = swiper
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex ?? 0)
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                992: { slidesPerView: 3, spaceBetween: 22 },
                1200: { slidesPerView: 4, spaceBetween: 24 },
              }}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              speed={750}
              observer={true}
              observeParents={true}
              navigation={{
                nextEl: '.swiper-btn-next',
                prevEl: '.swiper-btn-prev',
              }}
              className={styles.swiperWrapper}
            >
              {displayData.map((t, idx) => {
                const quote = t.content || t.quote || 'WebTycoons helped us scale our business online with fast delivery and measurable ROI.';
                const role = t.role || (t.designation ? `${t.designation}${t.company ? `, ${t.company}` : ''}` : t.company);
                const dummyAvatars = [
                  'https://randomuser.me/api/portraits/men/32.jpg',
                  'https://randomuser.me/api/portraits/women/44.jpg',
                  'https://randomuser.me/api/portraits/men/45.jpg',
                  'https://randomuser.me/api/portraits/women/68.jpg',
                ];
                const avatarSrc = (t.avatar && !/rajeev-tyagi/i.test(t.avatar)) ? t.avatar : dummyAvatars[idx % dummyAvatars.length];
                const fallbackVideos = ['/assets/img/v1.mp4', '/assets/img/v2.mp4', '/assets/img/v3.mp4'];
                const videoSrc = t.videoUrl || t.video || fallbackVideos[idx % fallbackVideos.length];
                const isYouTube = /youtube\.com|youtu\.be/i.test(videoSrc);
                
                return (
                  <SwiperSlide key={`${t._id || t.id || 'testi'}-${idx}`}>
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '410px',
                        borderRadius: '22px',
                        overflow: 'hidden',
                        background: '#0b110a',
                        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.14)',
                        cursor: 'pointer',
                      }}
                      onClick={(e) => {
                        const vid = e.currentTarget.querySelector('video');
                        if (!vid) return;
                        if (vid.paused) {
                          vid.play().catch(() => {});
                        } else {
                          vid.pause();
                        }
                      }}
                    >
                      {isYouTube ? (
                        <iframe
                          src={videoSrc.replace('watch?v=', 'embed/')}
                          title={`${t.name} Video Testimonial`}
                          style={{ width: '100%', height: '100%', border: 0 }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          src={`${videoSrc}#t=0.5`}
                          playsInline
                          loop
                          preload="metadata"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      )}

                      {/* Bottom subtle dark gradient for readable name & role */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, transparent 58%, rgba(6,10,7,0.86) 100%)',
                          pointerEvents: 'none',
                        }}
                      />

                      {!isYouTube && (
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '54px',
                            height: '54px',
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.32)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            fontSize: '1.05rem',
                            paddingLeft: '3px',
                            pointerEvents: 'none',
                          }}
                        >
                          ▶
                        </div>
                      )}

                      {/* Bottom Client Name + Role inside card */}
                      <div
                        style={{
                          position: 'absolute',
                          left: '1.15rem',
                          right: '1.15rem',
                          bottom: '1.15rem',
                          pointerEvents: 'none',
                        }}
                      >
                        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>{t.name}</div>
                        <div style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.78)' }}>{role}</div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          ) : (
            <div style={{ minHeight: '380px' }} />
          )}

          <div className={styles.controls}>
            <button 
              type="button"
              className={`${styles.controlBtn} swiper-btn-prev`} 
              aria-label="Previous Testimonial"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <FaChevronLeft />
            </button>
            
            {/* Custom 3-circle pagination */}
            <div className={styles.threeDotsPagination}>
              {[0, 1, 2].map((dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  aria-label={`Go to slide group ${dotIdx + 1}`}
                  className={`${styles.dotBtn} ${activeDot === dotIdx ? styles.activeDot : ''}`}
                  onClick={() => {
                    if (swiperRef.current) {
                      const target = Math.floor((dotIdx / 3) * displayData.length);
                      swiperRef.current.slideToLoop(target, 600);
                    }
                  }}
                />
              ))}
            </div>

            <button 
              type="button"
              className={`${styles.controlBtn} swiper-btn-next`} 
              aria-label="Next Testimonial"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default TestimonialsSection
