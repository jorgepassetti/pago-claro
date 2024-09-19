export const handleCTAClick = (event_label, event_category) => {
  if (window?.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'click',
      event_category,
      event_label,
    });
  }
};
