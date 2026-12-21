/* Yuni 화상영어 — 홈 화면에 추가했을 때 앱처럼 열리고, 한 번 연 뒤에는 오프라인에서도 뜨도록 */
const CACHE = "chaeyoon-english-v16";  /* v16: 한글 발화·무관한 1단어 잡음 무시 + STT 오인식 보정(on→an, song→some, uni/Union→Yuni, terrible hair→Tower of Hell, rollers game→Roblox game, cinema mortal→Cinnamoroll) */
const SHELL = [
  "./",
  "./index.html",
  "./plan-extra.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/Pretendard-Regular.woff2",
  "./fonts/Pretendard-Bold.woff2",
  "./fonts/Jua-Regular.woff2",
  "./fonts/DoHyeon-Regular.woff2",
  "./fonts/Hahmlet.woff2",
  "./fonts/JetBrainsMono.woff2",
  /* 0원 벤더 — CDN 장애·오프라인에서도 음성 감지·파형·연출이 그대로 돈다 */
  "./vendor/ort/ort.min.js",
  "./vendor/ort/ort-wasm-simd-threaded.mjs",
  "./vendor/ort/ort-wasm-simd-threaded.wasm",
  "./vendor/vad/bundle.min.js",
  "./vendor/vad/vad.worklet.bundle.min.js",
  "./vendor/vad/silero_vad_v5.onnx",
  "./vendor/wavesurfer/wavesurfer.min.js",
  "./vendor/gsap/gsap.min.js",
  "./vendor/confetti/confetti.browser.min.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => Promise.all(
      SHELL.map((u) => c.add(u).catch(() => null))
    )).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;   /* Gemini API 등 바깥 요청은 그대로 */

  /* 오디오·폰트·이미지·벤더 파일은 열 때 받아 캐시해 두고, 다음부터는 캐시에서 바로 꺼낸다 */
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && (url.pathname.endsWith(".mp3") || url.pathname.endsWith(".woff2") || url.pathname.endsWith(".png")
          || url.pathname.endsWith(".onnx") || url.pathname.endsWith(".wasm") || url.pathname.endsWith(".mjs")
          || url.pathname.includes("/vendor/"))) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => null);
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
