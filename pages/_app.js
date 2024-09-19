import '../styles/tailwind.css';
import '../styles/slick.css';
import Script from 'next/script';

function MyApp({ Component, pageProps }) {
  const GA_TRACKING_ID = 'G-6EPDEGLWP6';
  return (
    <>
      <Script
        strategy='afterInteractive'
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      <Script
        id='google-analytics'
        strategy='afterInteractive'
        dangerouslySetInnerHTML={{
          __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_TRACKING_ID}');
      `,
        }}
      />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
