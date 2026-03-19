## Nexus Wiki (Payletter Style Workspace)

Next.js 14 + TypeScript 기반의 개인 업무 위키 & To-do & Vault 통합 워크스페이스입니다.  
`prd.md`에 정의된 요구사항을 단계적으로 구현합니다.

### 1. 개발 환경 준비

- **필수**: Node.js 18 이상 (LTS 권장)

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:3000` 으로 접속합니다.

### 2. 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand (추후 단계에서 도입)
- **Icons**: lucide-react (추후 단계에서 도입)

### 3. 현재 구현 범위 (Phase 1)

- Payletter 컬러 팔레트 기반 레이아웃 셸
- 좌측 네이비 사이드바 + 상단 헤더 구조
- `Ctrl + K` 단축키 힌트를 포함한 워크스페이스 프레임

다음 단계에서는 위키 엔진, To-do, Command Palette, Vault 기능을 이 레이아웃 안에 채워 넣습니다.

