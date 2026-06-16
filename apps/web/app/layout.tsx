import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TutorEval Agent',
  description: 'Agentic evaluation platform for educational AI content.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
