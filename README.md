# FOLIT — Fashion Archive

개인 디지털 패션 아카이브 웹사이트입니다. (HOME · CLOSET · STYLING · DISCOVER · MY PAGE)

빌드 과정이 필요 없는 정적 사이트라서, 이 폴더를 그대로 GitHub에 올리면 됩니다.

## GitHub Pages로 공개하기

1. GitHub에서 새 저장소를 만듭니다. (예: `folit`)
2. 이 폴더 안의 **모든 파일과 폴더**를 저장소 맨 위(root)에 올립니다.
   - `index.html`이 저장소 맨 위에 있어야 합니다.
   - 숨김 파일 `.nojekyll`도 함께 올려 주세요.
   - 웹에서 올릴 때: 저장소 → **Add file → Upload files** → 폴더 안 내용을 끌어다 놓기 → **Commit changes**
   - GitHub 웹 업로드는 한 번에 100개 파일까지만 받습니다. 전체가 175개라 세 번에 나눠 올려 주세요. 폴더째 끌어다 놓으면 폴더 구조가 그대로 유지됩니다.
     1. `assets/items` 안의 `item-01` ~ `item-25` 파일 (50개)
     2. `assets/items` 안의 `item-26` ~ `item-51` 파일 (52개)
     3. 나머지 전부 (`index.html`, `.nojekyll`, `README.md`, `LICENSES`, `assets`의 다른 폴더와 파일)
   - GitHub Desktop이나 `git push`로 올리면 한 번에 올라갑니다.
3. 저장소 **Settings → Pages**로 갑니다.
   - Source: **Deploy from a branch**
   - Branch: **main**, 폴더 **/(root)** → **Save**
4. 1~2분 뒤 `https://<내 아이디>.github.io/<저장소 이름>/`에서 사이트가 열립니다.

## 내 컴퓨터에서 미리 보기

`index.html`을 바로 더블클릭하면 브라우저 보안 규칙 때문에 화면이 뜨지 않습니다. 함께 전달된 `FOLIT.html` 단일 파일을 쓰거나, 이 폴더에서 간단한 서버를 켜 주세요.

```bash
cd folit
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 알아 둘 점

- 옷장, 코디, 위시리스트, 캘린더, 프로필 같은 데이터는 **보는 사람 각자의 브라우저**(localStorage, IndexedDB)에 저장됩니다. 서버로 전송되지 않고, 다른 사람과 공유되지 않습니다.
- ADD ITEM의 AI 배경 제거는 브라우저 안에서 실행됩니다. (onnxruntime-web, U²-Net) 처음 누를 때 모델(약 15MB)을 불러와서 몇 초 걸립니다.
- 처음 열거나 새로고침하면 항상 HOME부터 시작합니다.
- 글꼴(Pretendard, Unbounded, TeX Gyre Adventor)은 사이트 안에 함께 들어 있어서 외부 서버 없이 똑같이 보입니다.

## 폴더 구성

```
index.html            사이트 시작 파일
assets/               스크립트, 스타일, 글꼴, 이미지
  items/              CLOSET 옷 사진
  products/           DISCOVER 상품 사진
  models/             HOME 모델 이미지
  ai/                 배경 제거 AI (onnxruntime-web + U²-Net 모델)
  fonts/              Pretendard, Unbounded
LICENSES/             글꼴, 라이브러리 라이선스
```
