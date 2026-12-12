# GitHub 쉬운 한국어 (github-korean-easy)

GitHub 화면의 영어 메뉴와 버튼을 **개발자가 아니어도 이해할 수 있는 한국어**로 바꿔 주는 개인용 유저스크립트입니다.
크롬 확장 프로그램 [Tampermonkey](https://www.tampermonkey.net/)에 설치해서 씁니다.

## 이렇게 바뀝니다

| 원래 화면 | 바뀐 화면 |
|---|---|
| Star | 별 주기 |
| Fork | 내 계정으로 복사 |
| Issues | 문의·버그(Issues) |
| Pull requests | 수정 제안(PR) |
| Commits | 저장 기록 |
| Releases | 배포판 |

- 지금은 자주 보는 화면부터 번역합니다: 상단 메뉴, 대시보드(로그인 후 첫 화면), 저장소 첫 화면, README 주변 버튼, Releases(배포판), 사용자·조직 프로필, Stars(별 준 저장소), Trending, Explore, 검색 결과.
- 아직 번역하지 않은 부분은 **영어 그대로** 보입니다.
- 화면의 글자를 단어장에서 찾아 바꿀 뿐이고, **다른 서버로 아무 내용도 보내지 않습니다.**

## 설치

설치 방법은 [설치 안내서(INSTALL_ko.md)](INSTALL_ko.md)를 보세요. Tampermonkey 설치부터 업데이트, 단어 고치는 방법까지 정리해 두었습니다.

## 파일 구성

| 파일 | 하는 일 |
|---|---|
| `main.user.js` | 번역하는 프로그램. 화면을 읽고 단어장에서 찾아 바꿔 끼웁니다. |
| `locals.js` | 단어장. "영어 → 한국어" 짝을 페이지별로 모아 둔 목록입니다. |
| `glossary_ko.json` | 용어표. 핵심 용어를 어떻게 옮길지 정해 둔 기준입니다. |
| `INSTALL_ko.md` | 설치 안내서 |
| `LICENSE` | 라이선스 전문 (GPL-3.0) |

## 원작자와 라이선스

이 프로젝트는 아래 프로젝트를 포크해서 한국어로 고친 것입니다. 번역하는 구조와 코드는 원작자들의 작업입니다.

- 원본: [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) (GitHub 중국어화 플러그인), 沙漠之子(maboloshi)
- 그 원본의 출발점: [52cik/github-hans](https://github.com/52cik/github-hans), 楼教主(52cik)

원본과 같이 **GNU General Public License v3.0 (GPL-3.0)** 을 따릅니다. 자세한 내용은 [LICENSE](LICENSE)를 보세요.
