param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('papermaster', 'revisemaster', 'promptmaster', 'readingmaster', 'codexmaster')]
  [string]$Tool,

  [Parameter(Mandatory = $true)]
  [string]$Version,

  [Parameter(Mandatory = $true)]
  [string[]]$Files,

  [string]$Notes = "",
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'

$displayNames = @{
  papermaster   = 'PaperMaster'
  revisemaster  = 'ReviseMaster'
  promptmaster  = 'PromptMaster'
  readingmaster = 'ReadingMaster'
  codexmaster   = 'CodexMaster'
}

$verTag = if ($Version.StartsWith('v')) { $Version } else { "v$Version" }
$releasesPath = Join-Path $PSScriptRoot '..\src\data\releases.json'
$releases = Get-Content $releasesPath -Raw -Encoding UTF8 | ConvertFrom-Json
$entry = $releases.$Tool
if (-not $entry) { throw "Unknown tool key: $Tool" }

$repo = $entry.repo
$stageDir = Join-Path $env:TEMP ("master-release-$Tool-$verTag")
if (Test-Path $stageDir) { Remove-Item -Recurse -Force $stageDir }
New-Item -ItemType Directory -Path $stageDir | Out-Null

$sumLines = @()
$uploadFiles = @()
$computed = @()

foreach ($spec in $Files) {
  $parts = $spec -split '\|', 2
  $srcPath = $parts[0]
  if (-not (Test-Path $srcPath)) { throw "File not found: $srcPath" }
  $item = Get-Item $srcPath
  $cleanName = if ($parts.Count -eq 2 -and $parts[1]) { $parts[1] } else { $item.Name -replace '\s+', '-' }
  $dest = Join-Path $stageDir $cleanName
  Copy-Item -Path $item.FullName -Destination $dest -Force

  $hash = (Get-FileHash -Path $dest -Algorithm SHA256).Hash.ToLowerInvariant()
  $sizeStr = if ($item.Length -ge 1MB) {
    "{0:N2} MB" -f ($item.Length / 1MB)
  } else {
    "{0:N0} KB" -f [Math]::Ceiling($item.Length / 1KB)
  }

  $sumLines += "$hash  $cleanName"
  $uploadFiles += $dest
  $computed += [PSCustomObject]@{
    Name   = $cleanName
    Size   = $sizeStr
    Sha256 = $hash
    Url    = "https://github.com/$repo/releases/download/$verTag/$cleanName"
  }
}

$sumsFile = Join-Path $stageDir 'SHA256SUMS.txt'
[System.IO.File]::WriteAllText($sumsFile, ($sumLines -join "`n") + "`n", [System.Text.UTF8Encoding]::new($false))
$uploadFiles += $sumsFile

Write-Host "Prepared release $verTag for $repo :"
$computed | Format-Table Name, Size, Sha256 -AutoSize

if (-not $DryRun) {
  $releaseNotes = if ($Notes) { $Notes } else { "Release $verTag" }
  $title = "$($displayNames[$Tool]) $verTag"
  $ghArgs = @('release', 'create', $verTag, '-R', $repo, '--title', $title, '--notes', $releaseNotes) + $uploadFiles
  & gh @ghArgs
  if ($LASTEXITCODE -ne 0) { throw "gh release create failed for $repo $verTag" }

  $entry.version = $verTag
  $entry.updatedAt = (Get-Date).ToString('yyyy-MM-dd')
  for ($i = 0; $i -lt $entry.downloads.Count -and $i -lt $computed.Count; $i++) {
    $entry.downloads[$i].filename = $computed[$i].Name
    $entry.downloads[$i].size = $computed[$i].Size
    $entry.downloads[$i].sha256 = $computed[$i].Sha256
    $entry.downloads[$i].url = $computed[$i].Url
  }

  $jsonOut = $releases | ConvertTo-Json -Depth 10
  [System.IO.File]::WriteAllText($releasesPath, $jsonOut + "`n", [System.Text.UTF8Encoding]::new($false))
  Write-Host "Updated src/data/releases.json for $Tool ($verTag)."
}
