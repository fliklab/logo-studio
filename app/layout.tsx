import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '로고 스튜디오',
  description: '18개 아이콘과 커스텀 업로드, 19개 글꼴, 다단어·슬로건·정밀 위치를 조합하고 저장하는 브라우저 기반 로고 작업공간',
  openGraph: {
    title: '다단어 로고 스튜디오',
    description: '18개 아이콘 · 커스텀 업로드 · 19개 글꼴 · 정밀 위치 · 슬로건 편집',
    type: 'website',
    url: 'https://logo-studio-sable.vercel.app',
    images: [{
      url: 'https://logo-studio-sable.vercel.app/og.png',
      width: 1200,
      height: 630,
      alt: '다단어 로고 스튜디오',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '다단어 로고 스튜디오',
    description: '18개 아이콘 · 커스텀 업로드 · 19개 글꼴 · 정밀 위치 · 슬로건 편집',
    images: ['https://logo-studio-sable.vercel.app/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
