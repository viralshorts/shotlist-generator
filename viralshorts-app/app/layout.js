import './globals.css';

export const metadata = {
  title: 'ViralShorts - Shotlist Generator',
  description: 'Genereer virale video-scripts met AI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <link href="https://fonts.cdnfonts.com/css/gilroy-1" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
