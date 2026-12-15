# 톡메이트 개인정보처리방침 실사 기록 (2026-12-15, 소스·APK 확인)

## 대상
- 원스토어 제출용 APK `net.jwcorp.talkmate` 2.0.113(157), SHA-256 `92fe8960faf112265ce73c07e46e2f8e2a3898dc3900e7b184a32a64e2ddbb0e`
- Android 소스와 운영 서버(talkmate-p2p) 소스. 실기기 통신 캡처와 Cloudflare 대시보드 설정은 확인하지 않음.
- 공식 홈페이지의 소개 페이지는 아직 v2.0.109 배포를 안내함. 이 방침은 2.0.113 기준.

## 검증 결과
| 검증 대상 | 실제 확인 내용 | 법률·정책 검토 | 조치 |
|---|---|---|---|
| 알림 접근 | `NotificationListener.onNotificationPosted`가 카카오톡(및 자체·shell 시험) 외 알림은 extras를 읽기 전에 반환. 카카오톡 알림톡은 일반 메시지로 저장됨 | 보완 | 방침 3항 |
| 접근성 서비스 | `kakao_send_accessibility.xml` 대상 `com.kakao.talk` 한정. 대화방 정보·참여자 저장(`RoomSelectionStore`) | 보완 | 4항. 스토어 권한 고지 화면 검토 필요 |
| 메시지 저장 | `RoomStore` 방별 80건, `LogStore` 100줄·7일 | 보완 | 2항 |
| 기기 백업 | manifest `allowBackup=true`, API 키·추천 설정만 제외 | 보완 | 2항 |
| AI 외부 전송 | `OnlineReplyClient`·`OnlineProtocol`: OpenAI/Gemini/Claude로 메시지(모아 받은 것 포함)와 지침 전송. 사용자 API 키, 회사 서버 미경유 | 보완 | 5항 |
| 서버 통신 | 앱 시작 시 `p2p-ui.js`가 추천 상태 확인·지갑 생성. `ledger.mjs` 테이블: wallets, listings, trades, referral_devices, base_grants, promo_missions, promo_rewards, purchases | 보완(시작 시 접속 고지·동의 검토) | 6항 |
| P2P | SDP(IP 주소 포함)를 거래 동안 보관, Google STUN 사용 | 보완 | 7항 |
| 결제정보 | 원스토어 IAP. 서버는 구매 토큰·번호·상품·수량·포인트·시각만 저장 | 적합(고지 기준) | 8항. 실제 결제 미검증 |
| 국외 이전 | Cloudflare Workers/Durable Objects, 저장 지역 미지정 | 처리위탁·보관으로 판단(법률 확인 권장) | 9항 |
| 제3자 SDK | 카카오 공유 SDK, 원스토어 IAP SDK. 광고·분석·오류수집 SDK 없음 | 보완 | 10항 |
| 보유·파기 | 서버에 자동 삭제·삭제 요청 처리 기능 없음 | **미확정** | 11항 |
| 앱 내 삭제 | 초기화 메뉴는 대화 원본 유지. 전체 삭제는 Android 저장공간 삭제/앱 삭제 | 개선 검토 | 11항 |

## 게시 전 남은 결정
- [ ] 서버 지갑·추천·미션·거래 기록의 보유기간과 삭제 요청 처리 방법(현재 도구 없음, 거래 기록은 법정 기간 후 삭제 절차 필요)
- [ ] 만 14세 미만 이용 여부와 처리 방법
- [ ] 개인정보 보호책임자 성명 또는 담당부서 표기
- [ ] 시행일
- [ ] 앱 실행 시 서버 접속에 대한 앱 내 고지·동의 여부
- [ ] 국외 이전·위탁 분류의 법률 확인
- [ ] 확정 후 초안 경고·noindex 제거, 배포, 공개 URL 확인

## 근거 자료
- 개인정보 보호법 제28조의8, 제30조, 같은 법 시행령 제31조
- 전자상거래 등에서의 소비자보호에 관한 법률 시행령 제6조
- 개인정보보호위원회 개인정보 처리방침 작성지침
