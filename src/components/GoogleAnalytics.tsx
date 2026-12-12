import Script from "next/script";
import { ScrollDepthAnalytics } from "./ScrollDepthAnalytics";
import { analytics } from "@/content/site";

export function GoogleAnalytics() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
    <ScrollDepthAnalytics />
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
          // Delegate listeners so tracking survives client-side route changes.
          function trackLink(event) {
            if (event.type === 'auxclick' && event.button !== 1) return;
            var link = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (!link) return;
            var url = new URL(link.href, window.location.href);
            if (url.protocol === 'mailto:') {
              gtag('event', 'email_click', { page_path: window.location.pathname });
            } else if (url.hostname === 'audible.com' || url.hostname.endsWith('.audible.com')) {
              gtag('event', 'audible_click', {
                book_id: link.dataset.bookId,
                book_title: link.dataset.bookTitle,
                link_url: url.origin + url.pathname,
                page_path: window.location.pathname
              });
            }
          }
          document.addEventListener('click', trackLink);
          document.addEventListener('auxclick', trackLink);
          var playedSamples = new WeakSet();
          // Count actual playback, not a failed play attempt or a pause/resume.
          document.addEventListener('playing', function(event) {
            var audio = event.target;
            if (!(audio instanceof HTMLAudioElement) || !audio.dataset.sampleTitle || playedSamples.has(audio)) return;
            playedSamples.add(audio);
            gtag('event', 'audio_sample_play', {
              sample_title: audio.dataset.sampleTitle,
              sample_path: new URL(audio.currentSrc || audio.src, window.location.href).pathname,
              page_path: window.location.pathname
            });
          }, true);
          document.addEventListener('ended', function(event) {
            if (event.target instanceof HTMLAudioElement) playedSamples.delete(event.target);
          }, true);
          var script = document.createElement('script');
          script.async = true;
          script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ${JSON.stringify(analytics.measurementId)};
          document.head.appendChild(script);
        }
      `}
    </Script>
    </>
  );
}
