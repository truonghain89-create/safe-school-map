import type { Metadata } from 'next';
import 'leaflet/dist/leaflet.css';
import './globals.css';
import { AuthProvider } from '@/lib/context/AuthContext';

export const metadata: Metadata = {
  title: 'SAFE SCHOOL MAP – CỔNG TRƯỜNG AN TOÀN',
  description: 'Nền tảng tiếp nhận, xác minh và tổng hợp thông tin an toàn giao thông khu vực cổng trường. Định hướng phát triển tại TP. Đồng Nai, triển khai ban đầu tại khu vực Biên Hòa (cũ).',
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'SAFE SCHOOL MAP – CỔNG TRƯỜNG AN TOÀN',
    description: 'Nền tảng theo dõi, tiếp nhận và xác minh an toàn giao thông cổng trường — Triển khai ban đầu tại khu vực TP. Biên Hòa (cũ), định hướng mở rộng TP. Đồng Nai.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
