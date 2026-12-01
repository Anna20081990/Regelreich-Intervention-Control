# Runbook

## Setup
- Requirements: Node 20+, npm.
- Install: `npm install`

## Run
- Full stack: `npm run dev:full`
- Frontend only: `npm run dev`
- Backend only: `npm run server`

## Build
- `npm run build`

## Health Checks
- Backend health: `GET http://127.0.0.1:3001/api/health`
- Scene list: `GET http://127.0.0.1:3001/api/scenes`
- Scene flow: `GET http://127.0.0.1:3001/api/scenes/2/flow`

## Common Failure
- Admin empty lists:
  - Cause: backend unavailable.
  - Fix: start backend (`npm run server` or `npm run dev:full`) and hard reload frontend.

## GitHub unter Windows: Browser funktioniert, Git meldet Port-443-Verbindungsfehler

Windows kann automatisch einen Proxy verwenden, den Git nicht übernimmt. Die
folgenden Befehle in PowerShell außerhalb der Codex-Sandbox ausführen. Den Proxy
für jeden Netzwerkaufruf neu ermitteln; keine Adresse dauerhaft hinterlegen.

Zuerst den Remote-Branch lesend prüfen:

```powershell
$githubUri = [uri]'https://github.com'
$systemProxy = [Net.WebRequest]::DefaultWebProxy
if ($systemProxy.IsBypassed($githubUri)) {
  throw 'Windows verwendet für GitHub keinen Proxy; direkten Zugriff prüfen.'
}
$githubProxyAddress = $systemProxy.GetProxy($githubUri).AbsoluteUri
git -c "http.proxy=$githubProxyAddress" -c http.sslVerify=true ls-remote anna refs/heads/main
```

Nach erfolgreicher Leseprüfung und bei bereits autorisiertem Push:

```powershell
$githubUri = [uri]'https://github.com'
$systemProxy = [Net.WebRequest]::DefaultWebProxy
if ($systemProxy.IsBypassed($githubUri)) {
  throw 'Windows verwendet für GitHub keinen Proxy; direkten Zugriff prüfen.'
}
$githubProxyAddress = $systemProxy.GetProxy($githubUri).AbsoluteUri
git -c "http.proxy=$githubProxyAddress" -c http.sslVerify=true push anna main
```

`anna` verweist hier auf `Anna20081990/Regelreich-Intervention-Control`;
bei anderen Repositories Remote und Branch gezielt anpassen. `-c` gilt nur für
den jeweiligen Git-Aufruf. Keine globalen Git-Einstellungen ändern und die
TLS-Zertifikatsprüfung eingeschaltet lassen.
