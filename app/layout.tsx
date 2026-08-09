import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Seraphic Estetic - Less Skincare More Effective",
  description:
    "Seraphic Estetic - Less skincare, more effective. Thương hiệu mỹ phẩm tiên phong mang đến giải pháp tối ưu hóa hiệu quả dưỡng da, tối giản chu trình skincare mà vẫn đảm bảo làn da đẹp bền vững.",
  alternates: {
    canonical: "https://seraphicestetic.com/",
  },
  openGraph: {
    type: "website",
    title: "Seraphic Estetic - Less Skincare More Effective",
    description:
      "Seraphic Estetic - Less skincare, more effective. Thương hiệu mỹ phẩm tiên phong mang đến giải pháp tối ưu hóa hiệu quả dưỡng da, tối giản chu trình skincare mà vẫn đảm bảo làn da đẹp bền vững.",
    url: "https://seraphicestetic.com/",
    images: [
      {
        url: "/images/spotless-glow-2.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seraphic Estetic - Less Skincare More Effective",
    description:
      "Seraphic Estetic - Less skincare, more effective. Thương hiệu mỹ phẩm tiên phong mang đến giải pháp tối ưu hóa hiệu quả dưỡng da, tối giản chu trình skincare mà vẫn đảm bảo làn da đẹp bền vững.",
    images: [
      "/images/spotless-glow-2.jpg",
    ],
  },
  robots: {
    "max-image-preview": "large",
  },
};

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans' // Matches your clean web layout
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-serif' // Matches your luxury typography
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
