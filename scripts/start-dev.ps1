$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$node = Join-Path $root ".tools\node-v24.15.0-win-x64\node.exe"
$next = Join-Path $root "node_modules\next\dist\bin\next"

& $node $next dev -H 0.0.0.0 -p 3000 *>> (Join-Path $root ".next-dev.log")
