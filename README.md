# Yuni 화상영어 · 웹버전 (PWA) + Android APK 프로젝트

피클 미니앱 `Yuni 화상영어`의 **웹버전**입니다. APK 빌드는 잠시 멈추고, 태블릿·폰 브라우저에서
바로 쓰는 쪽으로 옮겼습니다. (아래 APK 설명은 그대로 남겨 둡니다.)

## 0. 웹버전 — 지금 쓰는 방식

- 웹 앱 파일: `docs/` (GitHub Pages 소스로 바로 쓸 수 있는 폴더)
- 같은 파일이 `www/` 에도 있습니다 (Capacitor/APK용).
- 브라우저에서 열고 **홈 화면에 추가**를 누르면 앱처럼 전체 화면으로 열립니다 (`manifest.webmanifest` + `sw.js`).
- 폴더를 통째로 열어 `index.html` 을 더블클릭해도 되고, `python3 -m http.server` 로 띄워도 됩니다.

### 이번 웹버전에서 바뀐 것

1. **눌러서 말하기 버튼 제거** — 선생님 말이 끝나면 자동으로 듣기 시작하고, 말끝 **1.5초 침묵**이면 자동 전송.
   (마이크 권한이 없거나 미니앱처럼 음성인식을 못 쓰는 곳은 `⌨️ 직접 입력` 으로 안내)
2. **즉시 교정** — 문법·표현 오류는 고친 문장과 이유를 바로 보여 주고 음성으로 들려줍니다.
   한 단어만 말하면 `This is ice cream.` 같은 두 단어 이상 예문을 바로 띄웁니다.
3. **Gemini 모델 최신화** — 기본 `gemini-3.5-flash-lite`(무료), 고성능 `gemini-3.8-flash`.
   예전에 저장된 `gemini-2.x` 값은 자동으로 새 기본 모델로 바뀝니다. 키는 `AQ.` · `AIza` 둘 다 지원.
4. **15분 퀘스트 6개** — 로블록스 · 뮤지컬 · 겨울방학 · **마라탕&간식** · **다이소·올리브영** · 자유 주제.
   AI 모드에서는 최대 18턴까지 이어지고, 언제든 `🏁 수업 마치기` 로 끝낼 수 있습니다.
   **사진으로 수다**는 올린 사진을 Gemini가 직접 보고 첫 질문부터 사진 속 대상을 짚어 대화합니다.
5. **폰트 직접 내장** — Jua · Pretendard · Do Hyeon · Hahmlet · JetBrains Mono (`fonts/`, woff2+woff).
6. **정규 18강 순차 잠금** — E1만 열려 있고, 앞 강의를 수료해야 다음 강의가 열립니다(`🔒`).
7. **내 카메라 실제 연동** — 수업 시작 시 전면 카메라(`getUserMedia`), `📷/📵` 로 켜고 끄기, 종료 시 정리.
   권한이 없으면 기존 `채` 아바타로 자연스럽게 대체됩니다.
8. **Silero VAD로 진짜 말끝 감지** — 브라우저 안에서 도는 음성 활동 감지(`@ricky0123/vad-web` 0.0.31, `vendor/vad/`)로
   말이 시작한 순간과 끝난 순간을 20ms 단위로 판정합니다. 주변 소음·숨 고르기에 턴이 끊기지 않고,
   선생님이 말하는 중에 Yuni 목소리가 또렷하게 들리면 바로 끊고 내 차례로 넘어갑니다(끼어들기).
   마이크 권한이 없거나 AudioWorklet을 못 쓰는 환경에서는 기존 자동 인식 경로로 조용히 되돌아갑니다.
9. **내 발음 vs 선생님 발음 파형 비교** — `wavesurfer.js` 8.1.2 (`vendor/wavesurfer/`). 수업 후 복습 카드에서
   `🎧 발음 파형 비교` 를 누르면 선생님 MP3의 그 문장 구간과 내가 말한 구간을 나란히 그려 줍니다.
   내 녹음이 없는 대화(대본 테스트·직접 입력)는 선생님 파형만 보여 주고 안내를 띄웁니다.
10. **보상 연출** — `canvas-confetti` 1.9.4 + `gsap` 3.15.1 (`vendor/confetti/`, `vendor/gsap/`).
   5단계 보상(1,000·2,500·5,000·7,500·10,000p) 달성·수업 완주·칭찬 배지에 폭죽,
   칠판 판서·교정 문장 등장·카드 전환에 GSAP 모션. `prefers-reduced-motion` 이면 모두 건너뜁니다.
11. **음성인식 다중 후보 + 문맥 보정** — 브라우저 음성인식이 주는 후보를 5개까지 받아(`maxAlternatives = 5`),
   이번 턴의 기대 어휘(`words`·`chips`·`better`·`pattern`·숫자 단어)와 가장 많이 겹치는 후보를 고릅니다.
   그래도 남는 **발음 오인식만** 문맥을 보고 되돌립니다 — `twelve`가 `terrible`로 찍히는 경우, `my name is ___` 자리의
   `chain`·`cheon`·`sharon` → `Yuni`, `love blocks` → `I love Roblox`, `mine craft` → `Minecraft`, `12` → `twelve`.
   **문법 오류(`I am go`, `he like`)는 건드리지 않습니다** — 그건 교정 카드로 가르칠 몫입니다.
12. **Gemini 발음 피드백 (목소리를 직접 듣기)** — 교정 카드가 뜬 ‘따라 말하기’ 턴에서, 고친 문장을 한 번
   녹음하면 그 **오디오를 `inlineData`로 Gemini에 함께 보내** 실제 발음·강세·끝소리를 들어 보고
   한국어 존칭 1~2문장으로 짚어 줍니다(`Gemini가 목소리를 직접 들어요` 카드).
   Gemini가 들은 말이 고친 문장과 같으면 그 턴은 바로 통과합니다. 수업 후 복습의 `발음 파형 비교` 카드에서도
   `🎧 다시 녹음해 발음 피드백` 으로 같은 피드백을 받을 수 있습니다.
   - **마이크는 한 번에 하나만** — 녹음(MediaRecorder)이 끝나 마이크를 놓은 뒤에야 음성인식(`webkitSpeechRecognition`)을
     다시 겁니다. 안드로이드 크롬에서 둘이 동시에 마이크를 잡으면 인식이 먹통이 되던 문제를 피하려는 설계입니다.
   - 매 턴이 아니라 교정(따라 말하기) 턴에서만 보내고, 하루 40회로 스스로 제한해 `flash-lite` 무료 한도(500회)를 아낍니다.
   - 키가 없거나, 마이크·녹음이 막힌 화면(피클 미니앱 WebView 등)에서는 안내 한 줄만 남기고 기존 텍스트·음성 흐름으로 이어 갑니다.
13. **원어민 파형 강세·리듬 하이라이트** — `발음 파형 비교` 의 선생님 파형에서 그 문장 소리의 RMS 에너지를 20ms 단위로 재어
   **강세 구간을 자동으로 찾아 파형 위에 밝은 밴드로 표시**하고 `🎵 강세 구간에 맞춰 따라 읽어 보세요 · 밝은 곳 N군데` 라고 안내합니다.

14. **복습 수업 한글 자막** — 이미 수료한 정규 강좌를 `[복습]` 버튼으로 다시 돌 때는 강사 말풍선의 영어 바로
   아래에 한글 자막(`.mia-ko`)을 병기합니다(그 수업의 `ko`/`rko`). 첫 수강·퀘스트·프리토킹은 기존처럼 영어만 나옵니다.
   상단 진행 표시도 `🔁 복습 · 3/12` 로 바뀝니다. 서비스워커 캐시는 v12.

> 위 3가지는 모두 `vendor/` 에 파일로 들어 있어 **CDN·인터넷 없이** 동작합니다(서비스워커 v9이 함께 캐시).
> 음성 모델(`silero_vad_v5.onnx`)과 onnxruntime wasm은 용량 때문에 피클 미니앱에는 올라가지 않습니다.
> 미니앱에서는 마이크 자체가 막혀 있어 VAD를 쓰지 않고 기존 경로로 동작합니다.

---

피클 미니앱으로 쓰던 `Yuni 화상영어`를 **안드로이드 앱(APK)** 으로 꺼내기 위한 프로젝트입니다.
APK로 나오면 피클 미니앱의 인터넷 차단이 없어지므로 **실시간 AI 프리토킹(Google Gemini 무료 API)** 과
**폰 마이크 음성인식 / 영어 음성출력**이 실제로 동작합니다.

- 앱 화면: `www/` (미니앱과 같은 `index.html` + `plan-extra.js` + `audio/`)
- 안드로이드 껍데기: Capacitor 6
- APK 빌드: GitHub Actions(`.github/workflows/build-apk.yml`)가 자동으로 만들어 줍니다.

---

## 1. 가장 쉬운 방법 — GitHub에 올려서 APK 받기 (PC 필요 없음)

1. 이 ZIP을 풉니다.
2. GitHub에서 새 저장소를 만듭니다. **Private**을 권장합니다. (README만 있는 빈 저장소도 좋습니다.)
3. 저장소 화면의 **uploading an existing file** 로 폴더 안의 파일을 **전부** 그대로 올립니다.
   - `.github` 폴더가 빠지면 자동 빌드가 안 되니, 숨김 폴더까지 함께 올려야 합니다.
   - ZIP을 풀지 않고 올리면 빌드되지 않습니다. (파일은 반드시 풀어서)
4. `main` 브랜치에 올리면 **Actions** 탭에서 `Build Android APK` 가 자동으로 시작됩니다.
   (자동이 안 뜨면 Actions → Build Android APK → **Run workflow**)
5. 3~6분 뒤, 실행 결과 화면 아래 **Artifacts** 의 `chaeyoon-english-apk` 를 누르면 ZIP이 받아집니다.
   ZIP 안의 `app-debug.apk` 가 설치 파일입니다.

> `app-debug.apk` 는 테스트용 서명이 들어간 APK라서 그대로 폰에 설치할 수 있습니다.
> Google Play에 올릴 때만 별도 서명(release keystore)이 필요합니다.

### 폰에 설치하기
1. 받은 `app-debug.apk` 를 폰으로 옮깁니다(카카오톡 나에게 보내기, 구글 드라이브 등).
2. 파일을 눌러 설치 → "출처를 알 수 없는 앱 설치" 를 허용합니다.
   (설정 → 앱 → 특별한 접근 → 알 수 없는 앱 설치 → 파일 앱/크롬 허용)
3. 설치 후 **Yuni 화상영어** 아이콘을 누르면 앱이 열립니다.

---

## 2. 첫 실행 설정 (실시간 AI 프리토킹 켜기)

1. 앱을 열고 퀘스트 화면 위쪽 **⚙️ AI 설정** 을 누릅니다.
2. **Gemini API 키** 를 넣습니다.
   - 무료 발급: <https://aistudio.google.com/app/apikey> → Google 계정 로그인 → **Create API key**
   - `AIza...` 로 시작하는 긴 문자열을 복사해 붙여 넣습니다. (무료 등급으로 충분합니다)
3. **연결 테스트** 를 눌러 ✅ 가 뜨면 성공입니다.
4. **저장** 을 누르고 시트를 닫습니다.
5. 퀘스트에서 **🤖 자유 주제 AI 프리토킹** 카드를 누르면, 이제 대본이 아니라 진짜 AI와 대화합니다.
   (로블록스 · 겨울방학 · 뮤지컬 · 사진으로 수다 퀘스트도 AI로 진행됩니다)

키가 없거나 인터넷이 끊기면 **자동으로 내장 시나리오 + 원어민 MP3** 로 돌아갑니다.
수업 화면 위쪽 이름 옆 배지가 `AI` 면 실시간 AI, `대본` 이면 내장 시나리오입니다.

> 키는 그 폰의 앱 저장소(localStorage)에만 저장되고, 대화 내용은 Google Gemini 서버로만 전송됩니다.
> 키를 넣은 폰을 다른 사람에게 빌려줄 때는 ⚙️ AI 설정에서 키를 지우세요.

---

## 3. PC에서 직접 빌드하기 (Android Studio / 명령줄)

준비물: Node 20+, JDK 17, Android SDK(Android Studio 포함)

```bash
npm install
npx cap add android             # android/ 폴더 생성
node scripts/patch-manifest.mjs # 권한 + 음성인식 설정
npx cap sync android
cd android && ./gradlew assembleDebug
# 결과: android/app/build/outputs/apk/debug/app-debug.apk
```

Android Studio로 열려면:

```bash
npx cap add android
node scripts/patch-manifest.mjs
npx cap sync android
npx cap open android      # Android Studio에서 Run ▶
```

> `www/` 내용을 고친 뒤에는 항상 `npx cap sync android` 를 다시 실행해야 앱에 반영됩니다.

---

## 4. 권한 (AndroidManifest.xml)

`scripts/patch-manifest.mjs` 가 `android/app/src/main/AndroidManifest.xml` 에 자동으로 넣습니다.

| 권한 | 쓰임 |
| --- | --- |
| `INTERNET` | Gemini API(실시간 AI 프리토킹) 호출, 음성인식 서버 |
| `RECORD_AUDIO` | 마이크 버튼 → 음성인식(STT) |
| `CAMERA` | 사진 촬영·카메라 타일 (사진으로 수다) |
| `MODIFY_AUDIO_SETTINGS` | 오디오 포커스·음량 |
| `<queries> RecognitionService` | Android 11+ 에서 음성인식 서비스 조회 |

마이크는 Yuni가 **버튼을 누를 때만** 열립니다. 앱이 백그라운드에서 녹음하지 않습니다.

---

## 5. 동작 구조

```
www/index.html
 ├─ 내장 시나리오 모드 (키 없음 / 네트워크 없음)
 │    · 미리 만든 질문 + 원어민 MP3 스프라이트 + 규칙 기반 교정 엔진
 │    · 정규 18강(초6 6강 + 예비중1 12강) · 교안 · 웜업 · 리포트 그대로
 └─ 실시간 AI 프리토킹 모드 (키 있음 + 인터넷)
      · Gemini REST: POST /v1beta/models/{모델}:generateContent
        - 모델: gemini-2.5-flash (기본) / gemini-2.0-flash
        - system_instruction: Mia(다정한 원어민 친구) / Beef Roger(츤데레 초록 고양이)
        - 응답: JSON { en, ko, correction, tip, mood } (responseSchema 강제)
        - 한국어 번역·피드백은 전부 존댓말, 영어는 초6~예비중1 수준 1~2문장
      · en → 말풍선 + 음성출력(TTS), ko → 말풍선 번역
      · correction → 교정 카드 + 리프레이징 탭 자동 누적 + 아빠 리포트
      · 매 턴 +15p, 수다 완료 +25p (기존 포인트 체계 그대로)
      · 사진으로 수다: 고른 사진을 inlineData(base64)로 함께 전송 (앞 3턴)
      · 마이크: Capacitor SpeechRecognition 플러그인 → 없으면 Web Speech API
```

실패 처리:
- 네트워크 거부(`Failed to fetch`) → 그 수업은 **내장 시나리오로 자동 전환**, 안내 말풍선 표시
- HTTP 4xx(키 오류 등) → 키/모델 확인 안내 후 내장 시나리오로 전환
- JSON이 코드블록 등에 섞여 와도 `{...}` 부분을 찾아 파싱
- 한 세션에서 한 번 네트워크로 실패하면 그 세션은 재시도하지 않고 내장 모드 유지 (sessionStorage)

---

## 6. 폴더 구조

```
.
├─ .github/workflows/build-apk.yml   # GitHub Actions 자동 APK 빌드
├─ capacitor.config.json             # 앱 ID/이름, webDir=www
├─ package.json                      # Capacitor 6 + SpeechRecognition 플러그인
├─ scripts/patch-manifest.mjs        # 권한·queries 자동 패치
├─ www/
│  ├─ index.html                     # 앱 화면 (미니앱과 동일)
│  ├─ plan-extra.js                  # 정규 18강 교안 확장 데이터
│  └─ audio/*.mp3                    # 원어민 음성 스프라이트 (선생님별·시나리오별)
└─ README.md
```

---

## 7. 알려진 제약 / 문제 해결

- **마이크 버튼이 반응이 없어요**
  앱 설정에서 마이크 권한을 허용했는지 확인하세요. 처음 누를 때 권한 창이 뜹니다.
  음성인식이 안 되는 기기에서는 ⌨️ 버튼으로 영어(한글도 가능)를 적어도 대화가 이어집니다.
- **AI 대답이 안 오고 "대본" 으로 바뀌어요**
  인터넷 연결, 키, 모델 이름을 확인하세요. ⚙️ AI 설정 → **연결 테스트** 로 바로 확인할 수 있습니다.
  무료 등급은 분당 요청 수 제한이 있어 아주 빠르게 연속 호출하면 잠시 실패할 수 있습니다.
- **영어 발음이 안 들려요**
  폰의 TTS 엔진(설정 → 언어 및 입력 → 텍스트 음성 변환)에 영어 음성이 설치되어 있어야 합니다.
  정규 18강은 MP3를 쓰므로 TTS 설정과 무관하게 들립니다.
- **앱을 고쳤는데 반영이 안 돼요**
  `www/` 수정 후 `npx cap sync android` 를 다시 실행하고 빌드하세요.
- **아이콘/이름 바꾸기**
  이름: `capacitor.config.json` 의 `appName` (또는 `android/app/src/main/res/values/strings.xml`).
  아이콘: Android Studio에서 `res/mipmap-*` 을 교체하거나 `@capacitor/assets` 를 사용하세요.
- **APK 파일 크기**
  내장 음성 MP3 때문에 약 30MB 정도입니다. 필요 없는 시나리오 음성을 지우면 줄일 수 있습니다.

---

## 8. 이 저장소의 현재 빌드 상태 (2026-12-14)

- **APK는 이미 빌드되어 있습니다.** 이 저장소와 같은 소스로 JDK 17 + Android SDK 34 + Gradle 8.2.1 환경에서 `assembleDebug` 를 돌려
  `chaeyoon-english.apk`(약 31MB, `com.gwon.chaeyoon.english`, debug 서명)를 만들었습니다. 폰에 그대로 설치할 수 있습니다.
- **GitHub Actions 자동 빌드는 아직 꺼져 있습니다.** 이 저장소를 만든 GitHub 연결(Pickle 앱)에 `Workflows: write` 권한이 없어
  `.github/workflows/build-apk.yml` 파일을 밀어 넣지 못했습니다. 파일 내용은 그대로 준비되어 있으니, 아래 중 하나를 하면 자동 빌드가 살아납니다.
  1. GitHub 웹에서 **Add file → Create new file** → 이름에 `.github/workflows/build-apk.yml` 입력 → 준비된 내용 붙여넣기 → Commit.
  2. Pickle의 GitHub 연결 권한에 Workflows 쓰기가 추가되면 `git push` 한 번으로 끝납니다.
- 자동 빌드가 켜진 뒤부터는 `main` 에 코드를 올릴 때마다 **Actions → Build Android APK** 가 `app-debug.apk` 아티팩트를 만들어 줍니다.
