#!/usr/bin/env node
/**
 * 안드로이드 매니페스트 패치 (npx cap add android 뒤에 한 번 실행)
 *
 *  - INTERNET              : Gemini API(실시간 AI 프리토킹) 호출
 *  - RECORD_AUDIO          : 마이크 → 음성인식(STT)
 *  - CAMERA                : 사진 촬영·카메라
 *  - MODIFY_AUDIO_SETTINGS : 오디오 포커스/음량
 *  - <queries> RecognitionService : Android 11+ 음성인식 서비스 조회
 *
 * 이미 들어 있는 항목은 건드리지 않으므로 여러 번 실행해도 안전합니다.
 */
import fs from "node:fs";
import path from "node:path";

const manifestPath = path.join(process.cwd(), "android", "app", "src", "main", "AndroidManifest.xml");

if (!fs.existsSync(manifestPath)) {
  console.error("[patch-manifest] AndroidManifest.xml 을 찾지 못했습니다:", manifestPath);
  console.error("[patch-manifest] 먼저 `npx cap add android` 를 실행하세요.");
  process.exit(1);
}

let xml = fs.readFileSync(manifestPath, "utf8");

const PERMISSIONS = [
  "android.permission.INTERNET",
  "android.permission.RECORD_AUDIO",
  "android.permission.CAMERA",
  "android.permission.MODIFY_AUDIO_SETTINGS",
];

const QUERIES = [
  "<queries>",
  '    <intent>',
  '        <action android:name="android.speech.RecognitionService" />',
  "    </intent>",
  "</queries>",
];

const added = [];

// 1) <manifest ...> 바로 아래에 없는 권한만 추가
const openTagMatch = xml.match(/<manifest[^>]*>/);
if (!openTagMatch) {
  console.error("[patch-manifest] <manifest> 태그를 찾지 못했습니다.");
  process.exit(1);
}
const openTag = openTagMatch[0];
const missing = PERMISSIONS.filter((p) => xml.indexOf(`android:name="${p}"`) < 0);
if (missing.length) {
  const block =
    "\n" +
    missing.map((p) => `    <uses-permission android:name="${p}" />`).join("\n") +
    "\n";
  xml = xml.replace(openTag, openTag + block);
  missing.forEach((p) => added.push("uses-permission " + p));
}

// 2) Android 11+ 음성인식 서비스 조회 (<queries>)
if (xml.indexOf("android.speech.RecognitionService") < 0 && /<application/.test(xml)) {
  xml = xml.replace(/([ \t]*)<application/, function (m, indent) {
    var block = QUERIES.map(function (line) { return indent + line; }).join("\n");
    return block + "\n\n" + indent + "<application";
  });
  added.push("<queries> RecognitionService");
}

fs.writeFileSync(manifestPath, xml, "utf8");

console.log("[patch-manifest] 완료:", manifestPath);
console.log("[patch-manifest] 추가:", added.length ? added.join(", ") : "없음(이미 설정됨)");
