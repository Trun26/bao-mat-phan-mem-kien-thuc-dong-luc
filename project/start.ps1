$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Can cai Node.js 24 tu nodejs.org truoc.' }
if ((node -p "process.versions.node.split('.')[0]") -ne '24') { throw 'Du an su dung Node.js 24. Hay kiem tra node --version.' }
if (-not (Test-Path -LiteralPath 'node_modules')) {
    npm.cmd ci
    if ($LASTEXITCODE -ne 0) { throw 'Cai thu vien that bai.' }
}
Write-Host 'Mo dia chi in ben duoi bang Chrome hoac Edge. Ctrl+C de dung.'
npm.cmd start
