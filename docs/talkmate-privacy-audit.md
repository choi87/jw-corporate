# 톡메이트 개인정보 처리방침 실사 기록 (2026-12-15)

## 범위 및 판단
- 대상: 톡메이트 Android 앱. 현재 공식 홈페이지의 앱 소개 페이지 `src/pages/talkmate.astro`는 `v2.0.109`을 안내.
- GitHub 공식 최신 공개 릴리즈 태그 `talkmate-v2.0.109`, APK `talkmate-android.apk` 약 64.1MB, 게시일 2026-12-02(UTC).
- `choi87/talkmate-android` (비공개)는 요청관리/운영 문서 위주이며 APK와 실제 Android 소스는 GitHub 트리에 없음.
- 본 작업 환경에서는 공개 GitHub 릴리즈 바이너리를 프로그램적으로 다운로드할 수 없었으므로 `AndroidManifest.xml`, DEX, 네트워크 트래픽, 저장소를 직접 분석하지 **못함**.
- JW 웹사이트 소스에는 `src/pages/privacy.astro`(일반 기업 홈페이지용)가 존재. 톡메이트 전용은 이번 검토 브랜치에 신설.
- 이번 `privacy.astro`는 확정 방침이 아닌 공개 전 검토 **초안**으로 작성: `noindex, nofollow`, **초안 경고** 표시. 검증 전에는 심사 제출하지 말 것.

## 저장소 기록으로 확인한 사실과 한계
1. 알림 기반 AI 자동응답, 메시지 수신 저장과 사용자 규칙/페르소나 구성: `choi87/talkmate-android/AGENTS.md`, `TASKS.md` 및 요약 문서의 개발 기록상 존재. 최신 APK 실제 동작은 미검증.
2. Android 접근성 권한을 사용한 화면 관찰 관련 작업 기록: `TASKS.md` (A1, BUG-002). 실제 현재 선언 권한/활성화 여부는 미검증.
3. 로컬 Gemma LiteRT-LM, 외부 API 선택 기능과 로컬 모드 외부전송 차단의 설계 기록: `AGENTS.md`, `docs/current-request-summary.md`. 선택한 외부 사업자, 실제 전송 항목은 미검증.
4. 2026-12-03 미션/추천 코드·카카오 SDK·5P 보상 및 미션 운영 서버 배포 이력: `TASKS.md` MISSION-001~007. 외부 공유·보유 데이터 필드는 서버 코드와 트래픽 미검증.
5. 공식 추천 페이지 `src/pages/talkmate/referral/index.astro`: URL 쿼리에 추천 코드(`ref`) 및 64자리 요청 토큰(`mission`) 포함, sessionStorage 사용. 이 프론트엔드만으로 운영 서버의 개인정보 보유 여부를 판별할 수 없음.
6. 결제·금융 알림: Android 알림권한으로 접근할 수 있는 민감한 알림 가능성은 존재. 결제 자체를 앱에서 직접 처리하는지, 카드정보를 수집하는지는 **확인할 자료 없음**.

## APK와 서버 실사 체크리스트 (실제 완료 전)
- [ ] 동일한 배포 APK SHA256과 앱 버전코드·패키지명 확인
- [ ] AndroidManifest: 알림 리스너, 접근성 서비스, INTERNET, 기타 위험 권한 및 export 상태
- [ ] DEX/리소스: 수신 알림 필터, 결제 알림 처리, 민감 정보 로깅 및 데이터 최소화
- [ ] 영구저장: Room/SQLite, SharedPreferences, 파일, 백업, 삭제 및 retention
- [ ] 온라인 AI/서버 API: 호출 목적지, 요청 본문, 대화/식별자 전송, 응답 캐시, 안전한 전송
- [ ] 미션 서버: 추천코드, 요청토큰, 기기식별, IP, 계정, 포인트 지급 기록의 실제 처리와 보존
- [ ] 결제: PG/Play Billing/외부 결제, 카드정보 직접 취급 여부, 포인트/구매내역 저장 항목
- [ ] 제3자 제공/처리위탁: 실제 AI·SDK·클라우드 제공자 및 사업자 연락처
- [ ] 국외 이전의 국가·수신자·항목·시기·거부 방법·보관기간
- [ ] 개인정보 문의처/보호책임자 확정 및 권리행사 절차
- [ ] 앱 권한 요청 전에 눈에 띄는 인앱 고지·동의 화면과 접근성 정책 준수
- [ ] 최종 방침으로 확정 후 초안 경고·noindex 삭제, sitemap/robots/모바일/내부링크/HTTPS 검사
- [ ] 앱과 스토어 등록정보의 개인정보처리방침 URL을 실제 공개 경로로 일치

## 법률·플랫폼 자료
- 개인정보 보호법 제30조 및 개인정보보호위원회 개인정보 처리방침 작성지침 (2025)
- Google Play User Data policy: https://support.google.com/googleplay/android-developer/answer/10144311
- Google Play Accessibility API policy: https://support.google.com/googleplay/android-developer/answer/16558241
- Google Play Data safety: https://support.google.com/googleplay/android-developer/answer/10787469

## 주의
개발 기록은 실제 처리 흐름의 검증을 대신할 수 없다. 회사의 실제 서버 로그·운영계약·SDK 계약·배포 APK 확인 없이 개인정보의 제3자 제공/국외 이전/보관기간을 확정하지 않는다.
