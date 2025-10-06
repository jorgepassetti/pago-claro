import { handleCTAClick } from './googleTagManager';

export function openWhatsApp(message) {
  const encodedMessage = encodeURIComponent(message);
  const phoneNumber = 543512136977;

  // If phone number is provided, include it in the URL
  const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;

  handleCTAClick(message, 'CTA');
  // Open WhatsApp in a new tab/window
  window.open(url, '_blank');
}
