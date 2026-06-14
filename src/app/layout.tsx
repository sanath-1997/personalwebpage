
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sanath Portfolio Pro | Creative Designer & Web Developer',
  description: 'Personal portfolio of Sanath K S - Helping creators and small businesses build a better online presence through premium design and professional creative services.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
