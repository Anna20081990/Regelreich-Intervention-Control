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

## GitHub connection fails on Windows (port 443)

If GitHub works in the browser but Git cannot connect, Windows may use a system
proxy that Git does not automatically adopt. Run PowerShell outside the sandbox.
Resolve the proxy again before each Git operation; do not save its address in Git
configuration. Keep TLS verification enabled.

First verify read access to this project's remote and branch:

```powershell
$githubUri = [uri]'https://github.com'
$systemProxy = [Net.WebRequest]::DefaultWebProxy
$proxyArgs = if ($systemProxy.IsBypassed($githubUri)) { @() } else {
  @('-c', "http.proxy=$($systemProxy.GetProxy($githubUri).AbsoluteUri)")
}
git @proxyArgs -c http.sslVerify=true ls-remote anna refs/heads/control
```

Only after that succeeds, perform the authorized push. Resolve the proxy again:

```powershell
$githubUri = [uri]'https://github.com'
$systemProxy = [Net.WebRequest]::DefaultWebProxy
$proxyArgs = if ($systemProxy.IsBypassed($githubUri)) { @() } else {
  @('-c', "http.proxy=$($systemProxy.GetProxy($githubUri).AbsoluteUri)")
}
git @proxyArgs -c http.sslVerify=true push anna control
```

The remote `anna` points to `Anna20081990/Regelreich-Intervention-Control`.
These commands change neither global nor repository Git configuration.
