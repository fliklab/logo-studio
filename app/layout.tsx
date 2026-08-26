import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '로고 스튜디오',
  description: '아이콘, 여러 단어와 슬로건의 글꼴, 배치, 색상과 오프셋을 조합하고 저장하는 브라우저 기반 로고 작업공간',
  openGraph: {
    title: '다단어 로고 스튜디오',
    description: '단어 추가 · 상위 속성 상속 · 슬로건 편집 · 개별 오프셋',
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
    description: '단어 추가 · 상위 속성 상속 · 슬로건 편집 · 개별 오프셋',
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
