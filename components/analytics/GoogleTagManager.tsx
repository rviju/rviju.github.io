import siteMetadata from '@/data/siteMetadata';
import Script from 'next/script';

const GoogleTagManager = () => {
  return (
    <>
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtm.js?id=${siteMetadata.analytics.googleTagManagerId}`}
      />

      <Script strategy="lazyOnload" id="gtm-script">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
        `}
      </Script>
    </>
  );
};

export default GoogleTagManager;

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const logEvent = (action, category, label, value) => {
  window.gtag?.('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
