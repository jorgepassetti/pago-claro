export const handleCTAClick = (event_label, event_category) => {
  if (window?.gtag) {
    window.gtag('event', 'click', {
      event_category,
      event_label,
    });
  }
};
