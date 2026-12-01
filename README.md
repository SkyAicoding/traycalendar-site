# TrayCalendar 홈페이지 배포 확인

이 저장소는 큰 달력의 공개 홈페이지와 개인정보처리방침을 GitHub Pages에 배포한다. Google Cloud의 OAuth 브랜딩에는 HTTPS 확인을 마친 공개 주소를 등록한다.

- 홈페이지 `https://traycalender.com/`
- 개인정보처리방침 `https://traycalender.com/privacy/`
- 공통 도메인 `traycalender.com`
- GitHub Pages 소스 `main` 브랜치의 루트

2026-12-01 확인 결과 HTTP, www, 기존 GitHub Pages 프로젝트 주소는 대표 HTTPS 홈페이지로 이동했고, 홈페이지와 개인정보처리방침은 각각 HTTP 200을 반환했다.

## 신규 연결 또는 DNS 변경

1. 신규 배포에서는 GitHub Pages 기본 프로젝트 URL에서 홈페이지와 개인정보처리방침을 확인한다. GitHub 계정의 Pages 설정에서 사용자 지정 도메인 소유권을 확인하고, 저장소의 **Settings → Pages → Custom domain**에 도메인을 저장한 뒤 DNS를 맞춘다.
2. 후이즈에서 루트 A 레코드에 `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`을 등록한다. 후이즈 화면에서는 루트의 호스트명을 비운다. `www` CNAME은 `skyaicoding.github.io`로 등록한다. [GitHub Pages 사용자 지정 도메인 안내](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. 후이즈의 등록 완료 화면, 공개 DNS 응답, 실제 방문을 각각 확인한다. DNS 조회가 정상인데 특정 PC에서 이전 화면이 나오면 그 PC의 시스템 조회와 네임서버 조회를 비교한다.
4. Pages 설정의 **DNS 검사 통과**와 **HTTPS 인증서 승인**을 확인한다. 둘 다 통과하면 **Enforce HTTPS**를 켠다. 홈페이지와 개인정보처리방침을 각각 HTTPS로 열고, `www`와 이전 프로젝트 주소도 대표 주소로 이동하는지 확인한다.
5. Google Search Console의 도메인 속성을 DNS TXT로 확인한다. Google Cloud의 브랜딩에서 `traycalender.com`을 승인된 도메인에 추가하고 위의 HTTPS 주소 두 개를 등록한다. **대상 → 앱 게시** 후 게시 상태를 확인한다. 저장된 계정의 인증이 만료됐다면 큰 달력에서 다시 연결한다. 공개 사용을 위한 추가 OAuth 검증 요청은 **인증 센터**에서 확인한다. [Google 브랜드 검증 안내](https://developers.google.com/identity/verification/authentication-verification)

## 증상별 확인

| 증상 | 확인할 곳 |
| --- | --- |
| 후이즈의 ‘도메인 셋팅이 잘못 되었습니다’ 팝업 | 시스템 DNS가 이전 후이즈 IP `118.67.131.217`을 쓰는지 확인한다. 권한 네임서버가 GitHub IP만 반환하면 남은 캐시의 TTL을 확인한다. |
| Chrome의 ‘연결이 비공개로 설정되어 있지 않습니다’ | GitHub Pages에서 인증서 상태와 DNS 검사를 확인한다. DNS가 통과했고 초기 등록 후 한 시간이 지나도 인증서 발급이 시작되지 않으면, GitHub 공식 안내에 따라 Pages에서 동일한 사용자 지정 도메인을 제거한 뒤 즉시 다시 추가한다. [GitHub HTTPS 문제 해결](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages#https-errors) |
| `skyaicoding.github.io/`의 404 | 계정 루트에 배포한 사이트가 없으면 정상이다. 프로젝트 주소는 `https://skyaicoding.github.io/traycalendar-site/`이며, 사용자 지정 도메인을 연결한 뒤에는 그 도메인으로 이동한다. |
| GitHub 배포 화면은 성공인데 홈페이지가 안 열림 | 성공 표시는 빌드 완료를 뜻한다. DNS와 HTTPS는 실제 방문으로 따로 확인한다. |

Windows에서 확인할 때는 다음 명령을 사용할 수 있다. `-I`는 응답 헤더를, `-L`은 주소 이동 이후의 응답까지 확인한다.

```powershell
Resolve-DnsName traycalender.com -Type A -Server ns1.whoisdomain.kr -DnsOnly
Resolve-DnsName www.traycalender.com -Type CNAME -Server ns1.whoisdomain.kr -DnsOnly
[Net.Dns]::GetHostAddresses('traycalender.com')
curl.exe -fIL https://traycalender.com/
curl.exe -fIL https://traycalender.com/privacy/
```
