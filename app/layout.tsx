import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LM Arena AI',
  description: 'Edited prompt for the LM Arena AI website',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
