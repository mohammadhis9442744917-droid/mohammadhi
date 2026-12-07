import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RISEFLOW AI — Create. Rise. Repeat.',
  description: 'Your motivational content studio. Create, plan, and grow with RISEFLOW AI.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
