# Uma atribuicao por processo PowerShell limpo (evita function capacity 4096 no terminal pai).
param(
  [string]$CsvPath = "$PSScriptRoot\dev-app-share-users.csv"
)

$prodEnv = '5da9807d-8220-e193-bfc0-9ba3bc73bd46'
$prodApp = '78919d2d-b174-4fa0-9ef3-d5253419a447'

$rows = Import-Csv $CsvPath
$ok = 0
$fail = @()

foreach ($row in $rows) {
  $oid = $row.PrincipalObjectId
  $email = $row.PrincipalEmail
  $cmd = @"
Import-Module Microsoft.PowerApps.Administration.PowerShell -ErrorAction Stop
Set-AdminPowerAppRoleAssignment -EnvironmentName '$prodEnv' -AppName '$prodApp' -PrincipalType User -PrincipalObjectId '$oid' -RoleName CanView -Notify DoNotNotify -ErrorAction Stop
"@
  $p = Start-Process -FilePath powershell.exe -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', $cmd) -Wait -PassThru -WindowStyle Hidden
  if ($p.ExitCode -eq 0) {
    $ok++
    Write-Host "OK $email"
  } else {
    $fail += $email
    Write-Host "FAIL $email (exit $($p.ExitCode))"
  }
}

Write-Host "--- Sucesso: $ok / $($rows.Count)"
if ($fail.Count) {
  Write-Host "Falhas:" ($fail -join ', ')
  exit 1
}
exit 0