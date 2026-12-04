# Replica permissoes CanView da app DEV para PROD (utilizadores individuais).
# Executar: powershell -NoProfile -File docs\migration\share-prod-users.ps1

Import-Module Microsoft.PowerApps.Administration.PowerShell -ErrorAction Stop

$prodEnv = '5da9807d-8220-e193-bfc0-9ba3bc73bd46'
$prodApp = '78919d2d-b174-4fa0-9ef3-d5253419a447'
$devEnv  = '85de9078-2a11-e636-a7d4-4cfe77ad3656'
$devApp  = '65c47048-dcae-43a8-aa7d-e3916c319689'

$src = Get-AdminPowerAppRoleAssignment -EnvironmentName $devEnv -AppName $devApp |
  Where-Object { $_.RoleType -eq 'CanView' -and $_.PrincipalType -eq 'User' }

$ok = [System.Collections.Generic.List[string]]::new()
$fail = [System.Collections.Generic.List[object]]::new()

foreach ($a in $src) {
  try {
    Set-AdminPowerAppRoleAssignment `
      -EnvironmentName $prodEnv `
      -AppName $prodApp `
      -PrincipalType User `
      -PrincipalObjectId $a.PrincipalObjectId `
      -RoleName CanView `
      -Notify DoNotNotify `
      -ErrorAction Stop
    $ok.Add($a.PrincipalEmail)
    Write-Host "OK $($a.PrincipalEmail)"
  } catch {
    $fail.Add([PSCustomObject]@{ email = $a.PrincipalEmail; error = $_.Exception.Message })
    Write-Host "FAIL $($a.PrincipalEmail): $($_.Exception.Message)"
  }
}

Write-Host "---"
Write-Host "Sucesso: $($ok.Count) / $($src.Count)"
if ($fail.Count) {
  $fail | Format-Table -AutoSize
  exit 1
}
exit 0