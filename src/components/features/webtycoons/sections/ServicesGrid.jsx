'use client';
import React, { isValidElement, useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from '../animations/variants'
import { FiCode, FiCloud, FiShield, FiTrendingUp, FiSmartphone, FiCpu, FiMonitor, FiSearch, FiShoppingCart, FiPenTool, FiGlobe, FiMail, FiArrowRight } from 'react-icons/fi'
import { FaBuilding, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

import styles from '../../../../css/webtycoons/ServicesGrid.module.css'

const services = [
  {
    title: 'Website Designing',
    slug: 'website-designing',
    description: 'High-converting, responsive websites crafted for Indian MSMEs and growing brands.',
    icon: <FiMonitor />,
    image: './assets/img/homeservice/service2.svg',
    bgColor: '#ffffff',
    hoverTextColor: '#000000',
    imageStyle: 'small',
  },
  {
    title: 'Lead Generation (Meta + Google Ads)',
    slug: 'lead-generation-ads',
    description: 'Verified, filtered leads via dedicated landing pages, Meta Ads, and Google Ads campaigns.',
    icon: <FiTrendingUp />,
    image: './assets/img/homeservice/service7.webp',
    bgColor: 'linear-gradient(135deg, #1c1c1c, #333333, #4d4d4d)',
    hoverTextColor: '#ffffff',
    imageStyle: 'full',
  },
  {
    title: 'CRM (Customer Relationship Management)',
    slug: 'crm',
    description: 'Custom CRM workflows to track leads, automate follow-ups, and close more deals.',
    icon: <FiCpu />,
    image: './assets/img/homeservice/service5.svg',
    bgColor: '#f4f4f5',
    hoverTextColor: '#000000',
    imageStyle: 'small',
  },
  {
    title: 'AEO, GEO & LLM',
    slug: 'digital-marketing',
    description: 'Rank in AI answers, ChatGPT, Perplexity, and Google AI Overviews with AEO & GEO.',
    icon: <FiSearch />,
    image: './assets/img/homeservice/service8.webp',
    bgColor: '#ffffffff',
    hoverTextColor: '#000000ff',
    imageStyle: 'full',
  },
  {
    title: 'Logo & Brand Identity',
    slug: 'logo-brand-identity',
    description: 'Memorable custom logos, brand guidelines, and visual identity kits built for lasting recall.',
    icon: <FiPenTool />,
    image: './assets/img/homeservice/service2.svg',
    bgColor: '#ffffff',
    hoverTextColor: '#000000',
    imageStyle: 'small',
  },
  {
    title: 'Brochure Designing',
    slug: 'brochure-designing',
    description: 'Print-ready and digital corporate brochures that showcase your products and services clearly.',
    icon: <FiPenTool />,
    image: './assets/img/homeservice/service5.svg',
    bgColor: '#ffffff',
    hoverTextColor: '#000000',
    imageStyle: 'small',
  },
]

const BG_COLORS = [
  '#ffffff',
  'linear-gradient(135deg, #0b160c, #142616, #1d3820)',
  '#ffffff',
  'linear-gradient(135deg, #0c150d, #162918, #213d24)',
  '#f4f8f4',
  'linear-gradient(135deg, #0d190e, #182c1a)',
]
const HOVER_COLORS = ['#000000', '#ffffff', '#000000', '#ffffff', '#000000', '#ffffff']

const getServiceIcon = (service, index) => {
  // Only accept if it's already a valid React component element
  if (isValidElement(service.icon)) return service.icon;

  const t = (service.title || service.slug || '').toLowerCase();
  if (t.includes('design') || t.includes('logo') || t.includes('ui') || t.includes('ux')) return <FiPenTool />;
  if (t.includes('ecommerce') || t.includes('e-commerce') || t.includes('shop')) return <FiShoppingCart />;
  if (t.includes('dynamic') || t.includes('develop') || t.includes('code') || t.includes('software')) return <FiCode />;
  if (t.includes('static') || t.includes('website')) return <FiMonitor />;
  if (t.includes('domain') || t.includes('hosting') || t.includes('web')) return <FiGlobe />;
  if (t.includes('marketing') || t.includes('growth') || t.includes('ads')) return <FiTrendingUp />;
  if (t.includes('email') || t.includes('mail')) return <FiMail />;
  if (t.includes('seo') || t.includes('search') || t.includes('analytics')) return <FiSearch />;
  if (t.includes('cloud') || t.includes('devops')) return <FiCloud />;
  if (t.includes('security') || t.includes('cyber')) return <FiShield />;
  if (t.includes('mobile') || t.includes('app')) return <FiSmartphone />;
  if (t.includes('ai') || t.includes('ml') || t.includes('automation')) return <FiCpu />;
  
  const defaultIcons = [<FiMonitor />, <FiCode />, <FiSearch />, <FiShoppingCart />, <FiPenTool />, <FiGlobe />, <FiTrendingUp />, <FiMail />];
  return defaultIcons[index % defaultIcons.length];
};

const serviceCardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

const ServicesGrid = ({ servicesData, homeExtraData }) => {  
  const [isMounted, setIsMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredServices = Array.isArray(servicesData)
    ? servicesData.filter(s => (s.status ? s.status === 'active' : true) && Boolean(s.isFeatured))
    : services.filter(s => (s.status ? s.status === 'active' : true));

  const displayServices = [...services, ...services];

  const subtitle = homeExtraData?.service_subtitle || 'Our Services';
  const mainTitle = homeExtraData?.service_title || 'Innovative IT Solutions for <br /> Your Business Growth';
  const description = homeExtraData?.service_description || 'We provide cutting-edge IT services and digital solutions designed to elevate your brand, streamline your operations, and drive exceptional results in the digital landscape.';

  const activeDot = Math.min(2, Math.floor((activeIndex / (displayServices.length || 1)) * 3));

  const renderCardContent = (service, index, isMobile = false) => {
    const slideClass = index % 2 === 0 ? styles.slideLeft : styles.slideRight;
    const isDynamic = !!service._id;
    const bgColor = service.bgColor || (isDynamic ? BG_COLORS[index % BG_COLORS.length] : service.bgColor);
    const hoverColor = service.hoverTextColor || (isDynamic ? HOVER_COLORS[index % HOVER_COLORS.length] : service.hoverTextColor);
    const desc = isDynamic ? (service.shortDesc || service.description) : service.description;
    const imageSizeClass = (service.imageStyle === 'small' || service.image?.endsWith('.svg')) ? styles.imageSmall : styles.imageFull;
    const serviceIcon = getServiceIcon(service, index);
    const targetSlug = service.slug || 'static-website-development';

    return (
      <Link 
        href={`/services/${targetSlug}`}
        className={`${styles.card} ${slideClass} ${imageSizeClass} ${isMobile ? styles.carouselCard : ''}`}
        style={{
          '--bg-color': bgColor,
          '--hover-text': hoverColor,
          textDecoration: 'none',
          display: 'flex'
        }}
      >
        <div className={styles.cardBg}>
          {service.image && (
            <img 
              src={service.image} 
              alt={service.title} 
              className={styles.cardImage} 
              loading="lazy"
              decoding="async"
              width={280}
              height={430}
            />
          )}
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardHeader}>
            <span className={styles.label}>SERVICE</span>
            <div className={styles.iconBadge}>
              {serviceIcon}
            </div>
          </div>
          <div className={styles.title} style={{ color: service.hoverTextColor === '#ffffff' ? '#ffffff' : '#111827' }}>{service.title}</div>
          <div className={styles.description} dangerouslySetInnerHTML={{ __html: desc }} />
          <div className={styles.cardHoverArrow}>
            <span className={styles.expandText}>Explore Service</span>
            <span className={styles.arrowCircle}><FiArrowRight /></span>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <section className={`section-py ${styles.section}`} id="services">
      <div className="container-fluid-px">
        <div className={styles.roundedWrapper}>
          <motion.div 
            className="row mb-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
          >
            <div className="col-12 col-lg-8">
              <div style={{ marginBottom: '8px' }}>
                <span className="section-label" style={{ marginBottom: 0 }}>{subtitle}</span>
              </div>
              <h2 className="section-heading mb-3" style={{ color: 'var(--clr-white)', marginTop: 0 }} dangerouslySetInnerHTML={{ __html: `${mainTitle} — Aapke Business Ke Liye` }}>
              </h2>
              <p className="section-description" style={{ color: 'var(--clr-text-light)', fontSize: '1.1rem', lineHeight: '1.6' }}>
                {description}
              </p>
            </div>
          </motion.div>

          {/* Unified Responsive Swiper Slider (Desktop + Mobile) */}
          <div style={{ display: 'block', width: '100%' }}>
            {isMounted && (
              <Swiper
                direction="horizontal"
                modules={[Autoplay]}
                slidesPerView={1.18}
                spaceBetween={18}
                loop={true}
                autoplay={{
                  delay: 3600,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                speed={650}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex ?? 0);
                }}
                className={styles.mobileSwiper}
                breakpoints={{
                  320: { slidesPerView: 1.18, spaceBetween: 16 },
                  640: { slidesPerView: 2, spaceBetween: 18 },
                  992: { slidesPerView: 3, spaceBetween: 20 },
                  1200: { slidesPerView: 4, spaceBetween: 22 },
                }}
              >
                {displayServices.map((service, index) => (
                  <SwiperSlide key={index}>
                    {renderCardContent(service, index, true)}
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Controls with Prev/Next buttons and 3-dot pagination */}
            <div className={styles.controls}>
              <button 
                type="button"
                className={styles.controlBtn} 
                aria-label="Previous Service"
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <FaChevronLeft />
              </button>
              
              <div className={styles.threeDotsPagination}>
                {[0, 1, 2].map((dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    aria-label={`Go to service group ${dotIdx + 1}`}
                    className={`${styles.dotBtn} ${activeDot === dotIdx ? styles.activeDot : ''}`}
                    onClick={() => {
                      if (swiperRef.current) {
                        const target = Math.floor((dotIdx / 3) * displayServices.length);
                        swiperRef.current.slideToLoop(target, 600);
                      }
                    }}
                  />
                ))}
              </div>

              <button 
                type="button"
                className={styles.controlBtn} 
                aria-label="Next Service"
                onClick={() => swiperRef.current?.slideNext()}
              >
                <FaChevronRight />
              </button>
            </div>       
          </div>       

        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
