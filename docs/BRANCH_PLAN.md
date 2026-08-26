# 브랜치 작업 계획

## 운영 원칙

- `main`은 항상 검사와 프로덕션 빌드를 통과한 공개 배포 가능 상태로 유지한다.
- 모든 작업 브랜치는 최신 `main`에서 시작하고 `agent/` 접두사를 사용한다.
- 하나의 커밋에는 하나의 검증 가능한 작업 단위만 담는다.
- 기능 브랜치에서는 `lint → build`를 통과한 뒤 `main`에 병합한다.
- `main` 병합 후 Vercel 프로덕션 배포를 실행하고 공개 URL의 응답을 검증한다.
- 사용자 편집 데이터는 1~3단계 동안 `localStorage`에 유지하되, 저장 어댑터 경계를 보존해 추후 서버 저장소로 교체할 수 있게 한다.

## 브랜치별 계획

| 순서 | 브랜치 | 목표 | 주요 작업 단위 | 완료 조건 |
|---|---|---|---|---|
| 0 | `agent/docs-roadmap` | 저장소 사용법과 단계별 개발 계획 수립 | README, 브랜치 계획, 커밋·병합 규칙 | 문서가 `main`에 병합되고 원격 저장소에 공개됨 |
| 1 | `agent/vercel-deployment` | 현재 로고 스튜디오를 Vercel 표준 Next.js 프로젝트로 전환 | Sites/Vinext 의존성 제거, Next.js 스크립트 정리, Vercel 연결·빌드 검증 | `next build` 성공, Vercel 프로덕션 배포 READY, 공개 URL 200 응답 |
| 1.1 | `agent/multi-word-inheritance` | 다단어 편집과 상위 속성 상속 추가 | 가변 단어 배열, 기존 데이터 마이그레이션, 전체 텍스트 속성, 단어별 상속, 전체·개별 오프셋 | 3개 이상 단어 추가·삭제 가능, 상속 단어가 전체 속성을 즉시 반영, v1 저장 조합 복원 |
| 1.2 | `agent/slogan-block` | 로고 아래 슬로건 블록 추가 | 슬로건 제목·설명, 요소별 본문 타이포그래피와 오프셋, 표시·정렬·간격, 기존 저장 데이터 보완 | 슬로건이 로고 아래 렌더링되고 저장·복원되며 기존 조합에도 기본 슬로건이 안전하게 추가됨 |
| 1.3 | `agent/icon-font-position-library` | 정렬·아이콘·폰트 라이브러리 확장 | 캔버스 중앙 정렬 수정, 정밀 위치 조절, 18개 아이콘, 추천·최근·더보기, 이미지 업로드, 19개 폰트 | 로고가 실제 캔버스 중앙에 놓이고 사용자 위치 조절·아이콘 업로드·확장 라이브러리가 저장·복원됨 |
| 1.4 | `agent/canvas-preview-parity` | 실시간 캔버스와 저장 썸네일의 표현 일치 | 공통 2:1 작업 캔버스, 균일 축소, compact 전용 폰트·간격·offset 규칙 제거 | 아이콘·단어·슬로건·offset의 캔버스 내 상대 크기와 위치가 메인·썸네일에서 일치 |
| 1.5 | `agent/split-inheritance-collapsed-layout` | 상속 세분화와 제어판 밀도 개선 | 폰트·색상 독립 상속, 단어별 offset, 전체 배치 기본 접힘, 전체 아이콘 열림 시 빠른 목록 숨김 | 기존 저장 조합을 보존하며 폰트·색상을 각각 상속하고 offset을 독립 조절할 수 있음 |
| 1.6 | `agent/expanded-icon-library` | 로고 아이콘 선택지 대폭 확장 | 비즈니스·AI/기술·창작·커뮤니티·자연·여행·건강 아이콘 66개 추가 | 84개 기본 아이콘이 전체 목록에 표시되고 선택·저장·복원됨 |
| 1.7 | `agent/brand-palettes-editor-flow` | 색상 탐색과 텍스트 편집 흐름 개선 | 21개 브랜드 영감 팔레트, 대비 보장 랜덤, 아이콘 이름 숨김, 가변 슬로건 배열, 텍스트 섹션 재정렬 | 22개 색상 선택지가 표시되고 랜덤 대비 4.5:1 이상, 기본 슬로건 1개와 추가·삭제·기존 데이터 마이그레이션이 동작 |
| 1.8 | `agent/preview-element-navigation` | 미리보기 직접 선택과 작업 보조 도구 추가 | 아이콘·단어·슬로건 선택, 해당 편집 섹션 열기·이동·포커스, 모눈 배경 토글과 로컬 저장 | 데스크톱·모바일에서 미리보기 요소 선택 시 대응 편집기가 열리고 강조되며 모눈 표시 상태가 새로고침 후 유지됨 |
| 2 | `agent/phase-02-previews` | 로고의 실제 사용 환경 미리보기 확장 | 헤더, 파비콘, Google 검색결과, Android 앱 아이콘 미리보기 | 모든 미리보기가 동일한 편집 상태를 반영하고 반응형·접근성 검사 통과 |
| 3 | `agent/phase-03-composer` | 복수 텍스트 요소를 가진 디자인 컴포저 추가 | 헤더 본문, 명함, 자유 텍스트 레이어, 요소별 글꼴·좌표·색상, 조합 비교 | 각 텍스트 레이어를 독립 편집·저장·복원하고 여러 조합을 나란히 비교 가능 |
| 4 | `agent/storage-adapter` | 선택적으로 서버 저장소로 이전 가능한 저장 경계 완성 | 버전 스키마, 가져오기·내보내기, 저장소 인터페이스, 마이그레이션 테스트 | 기존 localStorage 데이터를 잃지 않고 다른 저장 구현으로 교체 가능 |

## 단계별 커밋 계획

### 0단계 — 저장소와 계획

1. `docs: add repository guide and branch roadmap`
2. `chore: publish repository branches`

### 1단계 — Vercel 공개 배포

1. `build: migrate runtime to standard Next.js`
2. `chore: add Vercel project configuration`
3. `docs: add production deployment URL`

### 2단계 — 사용 환경 미리보기

1. `feat: add shared preview state model`
2. `feat: add header and favicon previews`
3. `feat: add search result and Android icon previews`
4. `test: cover preview synchronization and responsive states`

### 3단계 — 디자인 컴포저

1. `feat: add editable text layer model`
2. `feat: add header and business card canvases`
3. `feat: add independent layer typography and position controls`
4. `feat: add side-by-side combination comparison`
5. `test: cover layer persistence and migration`

## 병합 및 배포 흐름

```text
작업 브랜치
  → 작업 단위 커밋
  → npm run lint
  → npm run build
  → main 병합
  → GitHub push
  → Vercel production deploy
  → 공개 URL 응답 및 배포 상태 확인
```

## 현재 상태

- 1단계 제품 범위인 다단어 로고 편집기, 상위 속성 상속, 슬로건 블록, 아이콘·폰트 라이브러리, 저장 썸네일 동기화와 미리보기 직접 편집 이동은 구현됨
- 핵심 기능과 소셜 미리보기는 별도 커밋으로 분리됨
- 다음 활성 브랜치는 `agent/phase-02-previews`
