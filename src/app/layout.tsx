import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'MrMarket — Everything Digital, One Marketplace.', template: '%s | MrMarket' },
  description: 'Temukan aset digital berkualitas dari kreator independen Indonesia.',
  applicationName: 'MrMarket',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
