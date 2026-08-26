import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '로고 스튜디오',
  description: '아이콘과 두 단어의 글꼴, 배치, 색상을 조합하고 저장하는 브라우저 기반 로고 작업공간',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
