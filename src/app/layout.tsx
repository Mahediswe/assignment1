import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Employee Onboarding Form",
  description: "Multi-step employee onboarding form",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Tailwind CSS CDN */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
          {`
            tailwind.config = {
              theme: {
                extend: {
                  colors: {
                    primary: '#2563eb',
                    secondary: '#64748b',
                    success: '#10b981',
                    danger: '#ef4444',
                    warning: '#f59e0b',
                  }
                }
              }
            }
          `}
        </script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}