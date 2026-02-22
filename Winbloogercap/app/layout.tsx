import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Bi-feed | Рекламная биржа",
  description: "Биржа блогеров — взаимный пиар, живая аудитория",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        {/* App styles — served as static file to bypass Next.js CSS pipeline */}
        <link rel="stylesheet" href="/styles.css" />
        {/* Phosphor Icons */}
        <link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css" />
        <link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/fill/style.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
