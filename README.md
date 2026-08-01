# 우리 가족 나트랑 여행

2026년 8월 19–23일 가족여행을 위한 모바일 우선 웹앱입니다. 일정 타임라인, 예약 및 준비물 체크, 나트랑 실시간 날씨, VND/KRW 양방향 환율 계산기를 제공합니다.

## 실행

```bash
npm install
npm run dev
```

프로덕션 빌드는 `npm run build`, 로컬 미리보기는 `npm run preview`로 실행합니다.

## 배포

Vite 정적 사이트이므로 Vercel, Netlify, GitHub Pages 등에 배포할 수 있습니다. Vercel에서는 저장소를 연결하고 프레임워크를 Vite로 감지한 뒤 기본 설정 그대로 배포하면 됩니다.

## 데이터

- 날씨: [Open-Meteo](https://open-meteo.com/) · API 키 불필요
- 환율: [Frankfurter](https://frankfurter.dev/) · API 키 불필요
- 준비물 체크 상태: 각 기기의 브라우저 `localStorage`에 저장

일정과 준비물은 `src/data.ts`에서 관리합니다.
