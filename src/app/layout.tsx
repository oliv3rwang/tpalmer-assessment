import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fustat = localFont({
  src: [
    {
      path: "../../public/fonts/Fustat-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Fustat-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Fustat-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-fustat",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  title: "T Palmer Agency - Full-Stack Web Development",
  description: "Professional web development services and digital solutions for modern businesses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fustat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
