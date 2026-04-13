import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lofi Project",
  description:
    "Late-night focus, biblical reflection, and immersive lofi soundscapes for peace, prayer, and creative rest.",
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
