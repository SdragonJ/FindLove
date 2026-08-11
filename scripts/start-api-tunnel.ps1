# Cloudflare Quick Tunnel — 로컬 백엔드(8090)를 인터넷에 임시 공개
# 사용 전: winget install Cloudflare.cloudflared
#
# 실행 중 나오는 https://xxxx.trycloudflare.com 을
# mobile/.env 의 EXPO_PUBLIC_API_URL 에 넣고 Expo를 재시작하세요.

$cloudflared = Get-Command cloudflared -ErrorAction SilentlyContinue
if (-not $cloudflared) {
    Write-Host "cloudflared 가 PATH에 없습니다." -ForegroundColor Red
    Write-Host ""
    Write-Host "1) 설치:"
    Write-Host "   winget install --id Cloudflare.cloudflared -e"
    Write-Host "2) 터미널을 완전히 닫았다가 다시 연 뒤 이 스크립트를 재실행하세요."
    Write-Host ""
    exit 1
}

Write-Host "FindLove API tunnel starting (127.0.0.1:8090)..."
Write-Host "백엔드가 먼저 실행 중이어야 합니다 (IDE Run 또는 gradlew bootRun)."
Write-Host "Copy the https://....trycloudflare.com URL into mobile/.env as EXPO_PUBLIC_API_URL"
Write-Host ""

# localhost 대신 127.0.0.1 — Windows에서 ::1(IPv6) 거절 방지
& cloudflared tunnel --url http://127.0.0.1:8090
