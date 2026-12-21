param(
  [Parameter(Mandatory)]
  [ValidateSet('papermaster','revisemaster','promptmaster','readingmaster','codexmaster','ieee-paper-writing')]
  [string]$Tool,
  [Parameter(Mandatory)]
  [ValidatePattern('^v?\d+\.\d+\.\d+$')]
  [string]$Version,
  [Parameter(Mandatory)]
  [string[]]$Files,
  [string]$Notes = '',
  [switch]$DryRun,
  [switch]$SyncOnly
)

$ErrorActionPreference = 'Stop'
$versionNumber = $Version -replace '^v', ''
$tag = "v$versionNumber"
$isSkill = $Tool -eq 'ieee-paper-writing'
$relFile = if ($isSkill) { '..\src\data\skills.json' } else { '..\src\data\releases.json' }
$path = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot $relFile))
$entry = ([IO.File]::ReadAllText($path) | ConvertFrom-Json).$Tool
$repo = $entry.repo
if (!$entry -or $repo -ine "wyz0903/$Tool") { throw "Invalid repository for $Tool" }
if ($Files.Count -ne $entry.downloads.Count) { throw "Expected $($entry.downloads.Count) assets for $Tool" }
$expected = @($entry.downloads | ForEach-Object { $_.filename.Replace($entry.version.Substring(1), $versionNumber) })
$computed = @{}
$utf8 = [Text.UTF8Encoding]::new($false)
foreach ($spec in $Files) {
  $parts = $spec -split '\|', 2
  $item = Get-Item -LiteralPath $parts[0]
  $name = if ($parts[1]) { $parts[1] } else { $item.Name -replace '\s+', '-' }
  if (!$item.Length -or $name -cnotin $expected -or $computed.ContainsKey($name) -or $name -cnotmatch '^[A-Za-z0-9][A-Za-z0-9._-]+$') {
    throw "Empty, unexpected or duplicate asset $name. Expected $($expected -join ', ')"
  }
  if ($name.EndsWith('.exe') -and $item.VersionInfo.ProductVersion -notin @($versionNumber, "$versionNumber.0")) {
    throw "Windows installer version mismatch for $name"
  }
  $computed[$name] = [pscustomobject]@{
    Name = $name
    Source = $item.FullName
    Bytes = $item.Length
    Hash = (Get-FileHash -LiteralPath $item.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
  }
}
$checksums = @($expected | ForEach-Object { "$($computed[$_].Hash)  $_" })
$computed.Values | Format-Table Name, Bytes, Hash -AutoSize
if ($DryRun) { return }

$stage = Join-Path ([IO.Path]::GetTempPath()) ("master-release-" + [guid]::NewGuid().ToString('N'))
[void][IO.Directory]::CreateDirectory($stage)
try {
  $sums = Join-Path $stage 'SHA256SUMS.txt'
  [IO.File]::WriteAllLines($sums, [string[]]$checksums, $utf8)
  $computed['SHA256SUMS.txt'] = @{
    Bytes = (Get-Item -LiteralPath $sums).Length
    Hash = (Get-FileHash -LiteralPath $sums -Algorithm SHA256).Hash.ToLowerInvariant()
  }
  if (!$SyncOnly) {
    $uploads = @(foreach ($name in $expected) {
      $src = $computed[$name].Source
      if ([IO.Path]::GetFileName($src) -cne $name) {
        $dest = Join-Path $stage $name
        [IO.File]::Copy($src, $dest)
        $dest
      } else { $src }
    })
    $notesFile = Join-Path $stage 'notes.md'
    if (!$Notes) { $Notes = "Release $tag" }
    [IO.File]::WriteAllText($notesFile, $Notes, $utf8)
    $title = "$($repo.Split('/')[1]) $tag"
    & gh release create $tag -R $repo --verify-tag --title $title --notes-file $notesFile @uploads $sums
    if ($LASTEXITCODE) { throw "Release creation failed for $repo $tag" }
  }
  $response = & gh api "repos/$repo/releases/tags/$tag"
  if ($LASTEXITCODE) { throw "Release lookup failed for $repo $tag" }
  $release = $response | ConvertFrom-Json
  if ($release.draft -or $release.prerelease -or $release.tag_name -cne $tag) { throw "$tag is not a public stable release" }
  foreach ($name in $computed.Keys) {
    $asset = $release.assets | Where-Object name -CEQ $name
    $local = $computed[$name]
    if ($asset.state -ne 'uploaded' -or $asset.size -ne $local.Bytes -or $asset.digest -cne "sha256:$($local.Hash)") {
      throw "Remote asset verification failed for $repo $tag $name"
    }
  }

  # Read again after the upload so changes to other products are preserved.
  $catalog = [IO.File]::ReadAllText($path) | ConvertFrom-Json
  $new = $catalog.$Tool
  if ($new.version -ne $entry.version) { throw "The $Tool entry changed during the upload" }
  $new.version = $tag
  $new.updatedAt = ([DateTimeOffset]$release.published_at).ToOffset([TimeSpan]::FromHours(8)).ToString('yyyy-MM-dd')
  foreach ($download in $new.downloads) {
    $name = $download.filename.Replace($entry.version.Substring(1), $versionNumber)
    $local = $computed[$name]
    $asset = $release.assets | Where-Object name -CEQ $name
    $download.filename = $name
    $download.sha256 = $local.Hash
    $download.url = $asset.browser_download_url
    $download.bytes = $local.Bytes
  }
  [IO.File]::WriteAllText($path, ($catalog | ConvertTo-Json -Depth 10) + "`n", $utf8)
  Write-Host "Verified and synced $repo $tag"
} finally {
  foreach ($file in [IO.Directory]::GetFiles($stage)) { Remove-Item -LiteralPath $file }
  [IO.Directory]::Delete($stage)
}
