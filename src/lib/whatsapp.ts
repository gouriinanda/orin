export const BUSINESS_INFO = {
  name: 'Orin Studio',
  tagline: "Let's build what's next.",
  email: 'orinstudioin@gmail.com',
  phoneDisplay: '+91 91881 04801',
  whatsappNumber: '919188104801',
  addressLines: [
    'Orin Studio',
    'Keezhillam Canal P.O.',
    'Perumbavoor, Ernakulam',
    'Kerala, India',
  ],
  domain: 'https://orinstudio.in',
};

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ||
    "Hi Orin Studio! I'd like to discuss a website or digital system for my business.";
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
