import type { Metadata } from 'next';
import './globals.css';

const description = '로고 템플릿을 고르고 브랜드 이름, 아이콘, 글꼴, 색상과 배치를 편집하세요. 작업은 이 브라우저에 저장됩니다.';

export const metadata: Metadata = {
  title: '로고 스튜디오',
  description,
  openGraph: {
    title: '로고 스튜디오',
    description,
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
    title: '로고 스튜디오',
    description,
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
