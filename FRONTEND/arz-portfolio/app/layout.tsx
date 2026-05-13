import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arz Muhammad | Advocate High Court | Constitutional & Criminal Law',
  description: 'Advocate High Court specializing in constitutional, criminal, civil, and family law. 14+ years practicing in Sindh courts with AI-enhanced legal research.'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
