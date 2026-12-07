import Link from 'next/link';
import styles from './Footer.module.css';
import GlobalSetting from "src/app/models/GlobalSetting";
import { connectDB } from "src/app/lib/config";
import { Phone, Mail } from 'lucide-react';
import { FaArrowRight } from 'react-icons/fa';

const companyLinks = [
  { href: "/", label: "HOME" },
  { href: "/services", label: "SERVICES" },
  { href: "/about", label: "ABOUT US" },
  { href: "/projects", label: "PROJECTS" },
];

const Footer = async () => {
  let settings = null;
  try {
    await connectDB();
    settings = await GlobalSetting.findOne().lean();
  } catch (error) {
    console.error("Error fetching global settings for footer:", error);
  }

  // Filter active social links from DB or fallback to defaults
  const dynamicSocialLinks = settings?.socialLinks?.filter(link => link.isActive !== false) || [
    { platform: "LINKEDIN", url: "https://linkedin.com/company/thewebtycoons" },
    { platform: "FACEBOOK", url: "https://facebook.com/thewebtycoons" },
    { platform: "INSTAGRAM", url: "https://instagram.com/thewebtycoons" }
  ];

  return (
    <footer className={styles.footer}>
      <div className="container-fluid-px">
        <div className={styles.footerTop}>
          
          <div className={styles.footerCol}>
            <h5 className={styles.colTitle}>SERVICES & COMPANY</h5>
            <ul className={styles.footerLinks}>
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <FaArrowRight className={styles.arrowIcon} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className={styles.footerColCenter}>
            <h5 className={styles.colTitle}>REACH OUT TO US</h5>
            <a href={`tel:${settings?.footerPhone || "+918527458950"}`} className={styles.contactInfo}>
              <Phone className={styles.contactIcon} strokeWidth={1.8} />
              <span>{settings?.footerPhone || "+91 8527458950"}</span>
            </a>
            <a href={`mailto:${settings?.primaryEmail || "info@thewebtycoons.com"}`} className={styles.contactInfo}>
              <Mail className={styles.contactIcon} strokeWidth={1.8} />
              <span>{settings?.primaryEmail || "info@thewebtycoons.com"}</span>
            </a>
            <div className={styles.btnWrapper}>
              <Link href="/contact" className={styles.connectBtn}>
                <span>Let's Connect</span>
                <FaArrowRight className={styles.arrowIcon} aria-hidden="true" />
              </Link>
            </div>
          </div>
          
          <div className={styles.footerColRight}>
            <h5 className={styles.colTitle}>SOCIAL</h5>
            <ul className={styles.footerLinksRight}>
              {dynamicSocialLinks.map((social, index) => (
                <li key={index}>
                  <a href={social.url || social.href || "#"} target="_blank" rel="noopener noreferrer">
                    <FaArrowRight className={styles.arrowIcon} aria-hidden="true" />
                    <span>{social.platform?.toUpperCase() || social.name?.toUpperCase() || "LINK"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
        
        <div className={styles.footerMiddle}>
          <div className={styles.copyright}>&copy; {new Date().getFullYear()} ALL RIGHTS RESERVED</div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.bigBrandText}>
            {"WEBTYCOONS".split("").map((char, index) => (
              <span key={index} className={styles.brandChar}>{char}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
