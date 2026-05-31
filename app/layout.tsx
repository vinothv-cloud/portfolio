import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinoth Venkatesan | Data Engineer",
  description:
    "Vinoth Venkatesan — Data Engineer specializing in Databricks, Snowflake, ETL/ELT pipelines, and cloud data platforms.",
  openGraph: {
    title: "Vinoth Venkatesan | Data Engineer",
    description:
      "Data Engineer building reliable, scalable data pipelines, cloud infrastructure, and transformation layers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans leading-relaxed text-slate antialiased">
        {children}
      </body>
    </html>
  );
}
