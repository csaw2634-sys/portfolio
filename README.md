# 김경민 포트폴리오

## 배포
`main` 브랜치에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 타입 검사와 빌드를 거쳐 GitHub Pages에 배포합니다. 진행 상황은 저장소의 Actions 탭에서 볼 수 있습니다.

## 내용 수정
Node.js 22 이상에서 `npm install`을 한 번 실행한 뒤 `npm run dev`를 실행하고, 터미널에 표시된 주소를 엽니다.

| 바꿀 내용 | 파일 |
| --- | --- |
| 첫 화면, 핵심 수치, 프로필 | `src/App.tsx` |
| 직무와 연결되는 경험 | `src/Highlights.tsx` |
| 들고모여 요약, 화면 캡처 | `src/Projects.tsx`, `src/imports/deulgo/` |
| 들고모여 문제 해결 과정 | `src/Troubleshooting.tsx` |
| 들고모여 역할, 회고 | `src/ProjectRole.tsx` |
| 들고모여 개요, 기술 스택, GitHub 주소 | `src/ProjectSummary.tsx` |
| 현장 경험 | `src/FieldExperience.tsx` |
| 연락처, GitHub·블로그 주소 | `src/Closing.tsx` |

배포될 결과를 내 PC에서 미리 보려면 `npm run build:site`로 `website/`를 만든 뒤 `python -m http.server 8000 --directory website`를 실행하고 http://localhost:8000 을 엽니다.
