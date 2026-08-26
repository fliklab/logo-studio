# 로고 스튜디오

두 단어로 구성된 로고의 아이콘, 글꼴, 배치, 색상과 세부 타이포그래피를 한 화면에서 조절하고 브라우저에 저장하는 작업공간입니다.

**공개 서비스:** [logo-studio-sable.vercel.app](https://logo-studio-sable.vercel.app)

## 현재 제공 기능

- 6개 기본 아이콘과 아이콘 배경 모양
- 두 단어의 가로·세로 배치
- 단어별 글꼴, 크기, 굵기, 자간, 색상, X/Y 오프셋
- 추천 색상 조합과 캔버스 색상
- 실시간 로고 미리보기
- 편집 초안 자동 저장
- 로고 조합 저장, 불러오기, 업데이트, 삭제
- 공개 Google Fonts 및 눈누 공개 폰트 조합

모든 사용자 데이터는 현재 브라우저의 `localStorage`에만 저장됩니다.

## 로컬 실행

```bash
npm install
npm run dev
```

검증 명령:

```bash
npm run lint
npm run build
```

## 개발 방식

기능 단위 브랜치와 Conventional Commit 형식의 작업 단위 커밋을 사용합니다. 단계별 브랜치, 완료 조건과 병합 순서는 [브랜치 작업 계획](docs/BRANCH_PLAN.md)을 참고하세요.
