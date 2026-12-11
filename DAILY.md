# 매일 아침 업데이트 지침

이 저장소는 매일 바뀌는 두 페이지를 만든다.
- `index.html`: 집 TV에 띄우는 **오늘의 사진가 액자**
- `print.html`: 아침마다 A4로 출력하는 **오늘의 문학 한 장**

두 페이지 모두 `data/today.json` 하나만 읽는다. 매일 할 일은 이 파일을 새로 쓰는 것이다.

## 순서

1. 오늘 날짜를 **Asia/Seoul 기준**으로 정한다: `TZ=Asia/Seoul date +%F`.
   `data/today.json`의 `date`가 이미 오늘이면 아무것도 하지 않고 끝낸다.
2. `data/history.json`을 읽는다. `issue`는 마지막 값 + 1.
3. 아래 규칙대로 **사진가**를 고르고 사진 주소를 찾는다.
4. 아래 규칙대로 **문학**을 고른다.
5. `data/today.json`을 쓰고, 같은 내용을 `data/archive/<날짜>.json`에 복사하고, `data/history.json`에 한 줄을 더한다.
6. `python3 -c "import json;json.load(open('data/today.json'))"`로 JSON이 맞는지 확인한다.
7. `main` 브랜치에 커밋하고 푸시한다. 커밋 메시지: `Daily: <날짜> <사진가 영문명> / <작품 제목>`.

## 사진가

### 고르는 법
- 이 사람이 좋아하는 사진가: **가와우치 린코, 모리야마 다이도, 야나기 미와**. 이 세 사람과 이어지는 사진가를 보여 주는 게 목적이다.
- 세 계열을 돌아가며 고른다. 최근 3일 동안 같은 계열이 연달아 나오지 않게 한다.
  - `quiet` (가와우치 계열, 조용한 일상과 빛): 가와우치 린코, 야마모토 마사오, 나라하시 아사코, 하라 미키코, 혼마 다카시, 니나가와 미카
  - `provoke` (모리야마 계열, 거친 흑백과 거리): 모리야마 다이도, 나카히라 다쿠마, 후카세 마사히사, 도마쓰 쇼메이, 스다 잇세이, 아라키 노부요시, 호소에 에이코
  - `staged` (야나기 계열, 연출·정체성·개념): 야나기 미와, 사와다 도모코, 모리무라 야스마사, 시가 리에코, 스기모토 히로시, 모리 마리코, 나가시마 유리에
- **새 사진가 발견**이 이 프로젝트의 핵심이다. 열흘 중 서너 번은 목록에 없는 사진가를 고른다. 같은 계열에서 영향을 주고받은 일본 사진가부터 시작해, 시간이 지나면 다른 나라 사진가로도 넓힌다.
- 같은 사진가는 **30일 안에 다시 고르지 않는다**.
- 아라키 노부요시처럼 노출이 많은 작업이 있는 작가는 거실 TV에 띄우기 무난한 사진만 고른다.

### 사진 주소 찾기
- 사진은 **저장소에 복사하지 않는다.** 원래 사이트의 이미지 주소를 그대로 걸고(핫링크), 출처를 밝힌다.
- 이 환경의 네트워크에서 열리는 사이트: rinkokawauchi.com, www.moriyamadaido.com, www.yanagimiwa.net, www.takaishiigallery.com, mizuma-art.co.jp, www.yanceyrichardson.com, rosegallery.net, shashasha.co, collections.eastman.org, asia.si.edu, collections.artsmia.org, www.sfmoma.org, www.moma.org, ocula.com, api.artic.edu, www.artic.edu, collectionapi.metmuseum.org, www.metmuseum.org, www.bulgergallery.com, artplatform.go.jp.
  WebSearch로 작가의 공식 사이트나 갤러리 페이지를 찾은 뒤 `curl`로 페이지를 받아 작품 이미지 주소를 뽑는다. 위 목록에 없는 사이트는 막혀 있으니, 목록 안에서 찾는다.
- 이미지마다 다른 사이트에서 걸어도 열리는지 확인한다:
  `curl -s -o /dev/null -e https://renrenren1235.github.io/ -w "%{http_code} %{content_type}" <주소>` → `200`과 `image/...`가 나와야 한다.
- 로고, 아이콘, 전시장 설치 사진, 책 표지는 빼고 **작품 사진만** 4~8장 고른다. 가로 짧은 변이 600px 이상인 것을 우선한다.
- 확인된 사진이 3장 미만이면 다른 사진가를 고른다.

## 문학

### 요일별 주제
| 요일 | 종류 |
|---|---|
| 월 | 한국 현대시 |
| 화 | 외국 시 (원문 + 직접 번역) |
| 수 | 짧은 소설이나 산문 한 대목 |
| 목 | 한국 시 (고전 시가, 시조 포함) |
| 금 | 동서양 고전 한 대목 (논어, 장자, 그리스 비극, 셰익스피어 등) |
| 토 | 작가 이야기나 문학 개념 하나 + 짧은 작품 |
| 일 | 조금 긴 시, 또는 한 주 동안 나온 작가와 이어지는 작품 |

### 난이도
- `issue` 1~30: 짧고 쉬운 작품. 교과서에 나올 만한 시, 쉬운 말로 쓴 작품.
- 31~90: 조금 낯선 작가와 형식. 산문시, 모더니즘, 번역 문학.
- 91~: 고전 원문, 긴 작품의 핵심 대목, 비평적인 읽기.
- 같은 작품은 다시 싣지 않는다. 같은 작가는 14일 안에 다시 싣지 않는다.

### 저작권
- **전문을 실어도 되는 작품**: 한국 작가는 **1962년 이전에 세상을 떠난 작가**(윤동주, 김소월, 한용운, 이상, 이육사, 김유정, 현진건, 나도향, 정지용(1950) 등). 외국 작가는 1955년 이전에 세상을 떠난 작가.
- 외국 작품의 **번역은 직접** 한다. 기존 번역본을 옮겨 쓰지 않는다. `original`에 원문을, `text`에 번역을 넣는다.
- 그 밖의 작가(백석, 김수영, 기형도, 메리 올리버 등 저작권이 남은 작가)는 전문을 싣지 않는다. 시는 4행 이내, 산문은 3문장 이내만 인용하고, 나머지는 줄거리와 읽는 법으로 채운다. 이런 작가는 주로 `further`(더 읽을거리)에서 소개한다.
- 인용문은 정확해야 한다. 확실하지 않으면 그 작품을 고르지 않는다.

### 분량 (A4 한 장)
- 시: 25행 이내. 원문과 번역을 나란히 놓으면 각각 20행 이내.
- 산문: 700자 이내.
- `notes` 3~4개, 각 2문장 이내. 쉬운 말로 쓴다.
- `further` 2~3개.

## data/today.json 형식

```json
{
  "date": "YYYY-MM-DD",
  "issue": 2,
  "photographer": {
    "name_ko": "", "name_en": "", "name_ja": "", "born": "1957–",
    "group": "quiet | provoke | staged | other",
    "tagline": "한 문장",
    "intro": "3~4문장 소개",
    "why": "좋아하는 세 사람과 어떻게 이어지는지, 2~3문장",
    "key_works": ["대표 작업"],
    "images": [{"src": "직접 이미지 주소", "title": "", "year": "", "credit": "© 작가 / 출처", "source": "페이지 주소"}],
    "links": [{"label": "", "url": ""}],
    "source_note": "사진 출처: ..."
  },
  "literature": {
    "kind": "오늘의 시 · 한국 현대시",
    "form": "poem | prose",
    "title": "", "author": "", "author_years": "", "year": "",
    "original": "외국 작품일 때만 원문",
    "text": "본문 (줄바꿈은 \n)",
    "source_note": "출처, 번역자 표기(예: 번역 Claude), 저작권 상태",
    "notes": ["읽는 법"],
    "question": "생각해 볼 질문 하나",
    "term": {"word": "문학 용어", "meaning": "쉬운 설명"},
    "further": [{"title": "", "author": "", "why": ""}]
  }
}
```

`notes`나 `why`에서 오늘의 사진과 오늘의 글이 어떻게 이어지는지 한 번쯤 짚어 주면 좋다. 억지로 엮지는 않는다.

`data/history.json`의 `entries`에 이 형식으로 더한다:
`{"date": "", "issue": 0, "photographer": "영문명", "group": "", "literature": "작가 「제목」", "lit_category": "korean_poem | foreign_poem | prose | classic | concept | long_poem"}`
