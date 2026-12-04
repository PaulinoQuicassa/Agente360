# Partilha via API REST (um pedido com varios utilizadores) — requer token ja autenticado.
# Antes: Add-PowerAppsAccount  (na mesma janela PowerShell normal)
param(
  [string]$CsvPath = "$PSScriptRoot\dev-app-share-users.csv"
)

$ErrorActionPreference = 'Stop'
. (Join-Path (Split-Path (Get-Module Microsoft.PowerApps.Administration.PowerShell -ListAvailable | Select-Object -First 1).Path 'Microsoft.PowerApps.AuthModule.psm1') 2>$null

# Fallback: modulo completo
if (-not (Get-Command Invoke-Api -ErrorAction SilentlyContinue)) {
  Import-Module Microsoft.PowerApps.Administration.PowerShell -ErrorAction Stop
}

$prodEnv = '5da9807d-8220-e193-bfc0-9ba3bc73bd46'
$prodApp = '78919d2d-b174-4fa0-9ef3-d5253419a447'
$rows = Import-Csv $CsvPath

$put = foreach ($row in $rows) {
  @{
    properties = @{
      roleName = 'CanView'
      NotifyShareTargetOption = 'DoNotNotify'
      capabilities = @()
      principal = @{
        id = $row.PrincipalObjectId
        type = 'User'
        email = $row.PrincipalEmail
        tenantId = $null
      }
    }
  }
}

$body = @{ put = $put }
$route = "https://api.powerapps.com/providers/Microsoft.PowerApps/scopes/admin/environments/$prodEnv/apps/$prodApp/modifyPermissions?api-version=2016-11-01"

$result = InvokeApi -Method POST -Route $route -Body $body -ApiVersion '2016-11-01'
Write-Host "Pedido enviado para $($rows.Count) utilizadores."
$result | ConvertTo-Json -Depth 6