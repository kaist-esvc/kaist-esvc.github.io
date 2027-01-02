# KAIST ESVC 홈페이지

KAIST 친환경스마트자동차연구센터 홈페이지 소스입니다. Astro로 만든 정적 사이트입니다.

- 홈페이지: https://ecosmart.kaist.ac.kr/ (영문 https://ecosmart.kaist.ac.kr/en/)
- **처음 맡으셨다면 [운영가이드](docs/운영가이드.md)부터 보세요.** 메뉴별 업데이트 시기와 소식 올리기, 수정, 되돌리기 방법이 있습니다.
- 논문·특허·영문 입력 형식: [데이터 형식](docs/데이터형식.md)

> **이 저장소는 누구나 볼 수 있습니다.** 계획서, 미공개 수치, 개인정보, 공개 전 자료는 올리지 마세요. 삭제해도 수정 이력에 남습니다.

## 내용을 고치는 곳

| 바꾸려는 것 | 파일 |
|---|---|
| 소식(공지·행사) 추가 | `src/content/news/` 에 `.md` 파일 1개 추가 (기존 파일을 복사해 수정). 대표 사진은 `image:` (public/media/news/ 에 저장), 설명 그림처럼 잘리면 안 되면 `imageFit: contain`, 외부 사진은 `imageCredit: "사진: 출처"` |
| 논문 추가 | `src/data/publications.json` |
| 특허 추가 | `src/data/patents.json` |
| 연구과제·사업 | `src/data/projects.json` (`flagship: true` 이면 "대표 과제" 카드, `"kind": "지원"` 이면 연구가 아닌 기업지원·위탁 사업으로 `사업` 태그) |
| 연구 영역·연구 주제 | `src/data/topics.json` |
| EV-LAB 장비 | `src/data/equipment.json` |
| EV-LAB 이용 기관 로고 · 활용 논문 | `src/data/evlab-users.json` · `src/data/evlab-papers.json` (논문 형식은 publications.json 과 같음, 발표·게재된 것만) |
| 기업육성 성과·사례 | `src/data/incubation.json` (KAIST가 운영한 분야의 실적만. 다른 운영기관 실적은 합산하지 않습니다. `featured: true` 사례는 홈에도 표시. 투자유치는 총액만, 사례는 보도된 내용만 기사 링크와 함께. 공개 전 JDC 검토) |
| 연혁 | `src/data/history.json` |
| 구성원 | `src/data/people.json` |
| 연락처·주소 | `src/data/site.json` |
| 상단 메뉴 | `src/data/nav.json` |
| 사진·영상 | `public/media/` (대표 영상은 `public/media/hero/`) |
| 페이지 문구 (국문·영문) | `src/views/*.astro` — 문구가 `t('국문', 'English')` 형태로 함께 들어 있습니다 |

## 폴더 구조

```
src/content/news/   소식 글
src/data/           과제, 논문, 장비, 구성원 등 목록 데이터
src/views/          화면 (국문·영문 공통)
src/pages/          주소별 연결 파일 (보통 고칠 일이 없습니다)
src/components/     카드, 목록 등 화면 조각
src/styles/         색상, 글꼴 등 공통 디자인
public/             사진, 영상, 로고
docs/               운영가이드, 데이터 형식
```

`src/pages/_research.astro`는 내용이 준비될 때까지 숨겨 둔 "연구·실증" 페이지입니다. 파일 이름이 `_`로 시작하면 홈페이지에 나오지 않습니다.
