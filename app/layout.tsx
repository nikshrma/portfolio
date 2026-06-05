import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Sharma | Full Stack Developer",
  description:
    "Computer Science student building scalable web applications, distributed systems, and developer tools.",
  metadataBase: new URL("https://nikshrma.dev")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
