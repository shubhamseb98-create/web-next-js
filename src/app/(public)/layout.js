import Header from "src/components/layout/WebTycoonsHeader/Header";
import Footer from "src/components/layout/WebTycoonsFooter/Footer";
import MaintenanceScreen from "src/components/core/MaintenanceScreen";
import Script from "next/script";
import FloatingContactButtons from "src/components/layout/FloatingContactButtons";
import ScrollToTopButton from "src/components/layout/ScrollToTopButton";
import DheerajPopup from "src/components/layout/DheerajPopup";
import VideoAiChatbot from "src/components/layout/VideoAiChatbot";
import Preloader from "src/components/features/webtycoons/Preloader";
// swiper/css is imported here to apply to all public pages (hero, testimonials, clients sliders)
import 'swiper/css';

import { connectDB } from "src/app/lib/config";
import GlobalSetting from "src/app/models/GlobalSetting";
import { HeaderMenuItem, HeaderConfig } from "src/app/models/HeaderMenu";
import { DEFAULT_HEADER_ITEMS } from "src/data/headerMenuDefaults";

// ISR: rebuild layout data every 5 minutes (revalidated on updates)
export const revalidate = 300;

// Fallback base navigation structure if DB empty
const BASE_NAV = DEFAULT_HEADER_ITEMS;

export default async function PublicLayout({ children }) {
  let globalSettings = null;
  let navData = [];
  let headerConfig = null;

  try {
    await connectDB();
    const settings = await GlobalSetting.findOne().lean();
    if (settings) {
      globalSettings = JSON.parse(JSON.stringify(settings));
    }

    // Load header navigation strictly from HeaderMenuItem collection
    const dbMenuItems = await HeaderMenuItem.find().sort({ order: 1 }).lean();
    if (dbMenuItems && dbMenuItems.length > 0) {
      navData = JSON.parse(JSON.stringify(dbMenuItems));
    } else {
      navData = JSON.parse(JSON.stringify(BASE_NAV));
    }

    const dbConfig = await HeaderConfig.findOne().lean();
    if (dbConfig) {
      headerConfig = JSON.parse(JSON.stringify(dbConfig));
    }
  } catch (error) {
    console.error("Failed to fetch global settings or header menu:", error);
    navData = JSON.parse(JSON.stringify(BASE_NAV));
  }

  if (globalSettings?.emergencyShutdown || globalSettings?.isMaintenanceMode) {
    return (
      <>
        <MaintenanceScreen
          isEmergency={globalSettings?.emergencyShutdown}
          message={globalSettings?.maintenanceMessage}
        />
      </>
    );
  }

  return (
    <>
      <Preloader />
      <Header initialNavData={navData} initialGlobalSettings={globalSettings} initialHeaderConfig={headerConfig} />
      {children}
      <Footer />
      {globalSettings?.googleAnalyticsId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${globalSettings.googleAnalyticsId}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${globalSettings.googleAnalyticsId}');
            `}
          </Script>
        </>
      )}
      {globalSettings?.googleTagManagerId && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${globalSettings.googleTagManagerId}');
          `}
        </Script>
      )}
      {globalSettings?.customBodyCode && (
        <div
          id="custom-body-code"
          dangerouslySetInnerHTML={{ __html: globalSettings.customBodyCode }}
        />
      )}
      <FloatingContactButtons
        config={globalSettings?.floatingButtons}
        phoneNumber={globalSettings?.primaryPhone || "+91 8527458950"}
        socialLinks={globalSettings?.socialLinks || []}
      />
      <VideoAiChatbot />
      <DheerajPopup />
      <ScrollToTopButton />
    </>
  );
}