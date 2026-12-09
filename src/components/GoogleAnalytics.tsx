import Script from "next/script";
import { analytics } from "@/content/site";

export function GoogleAnalytics() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        if (${JSON.stringify(analytics.hostnames)}.includes(window.location.hostname)) {
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          // Enhanced Measurement handles page views, including client-side navigation.
          gtag('config', ${JSON.stringify(analytics.measurementId)}, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
          var script = document.createElement('script');
          script.async = true;
          script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ${JSON.stringify(analytics.measurementId)};
          document.head.appendChild(script);
        }
      `}
    </Script>
  );
}
