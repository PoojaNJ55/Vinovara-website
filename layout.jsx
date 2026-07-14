import './globals.css';

export const metadata = {
  title: 'Vinovara — Bestowed by Nature | Handcrafted Haircare',
  description:
    'Vinovara Intensive Hair Care Oil — cold-pressed, slow-infused with 30+ botanicals including Bhringraj, Rosehip, Blue Pea and Vetiver. Handcrafted in small batches, rooted in the Gaaniga oil-pressing tradition of Karnataka, India.',
  keywords: [
    'Vinovara',
    'hair oil',
    'natural haircare',
    'cold pressed hair oil',
    'Bhringraj oil',
    'handcrafted haircare India',
  ],
  openGraph: {
    title: 'Vinovara — Bestowed by Nature',
    description:
      'Handcrafted, cold-pressed haircare rooted in the Gaaniga tradition.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
