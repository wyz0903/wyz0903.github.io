param(
  [Parameter(Mandatory)]
  [ValidateSet('papermaster','revisemaster','promptmaster','readingmaster','codexmaster')]
  [string]$Tool,
  [Parameter(Mandatory)]
  [string]$Version,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$cleanVer = $Version.Trim() -replace '^[vV]', ''
if ($cleanVer -notmatch '^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$') {
  throw "Invalid semantic version: $Version"
}
$project = @{
  papermaster = 'PaperMaster'; revisemaster = 'ReviseMaster'; promptmaster = 'PromptMaster'
  readingmaster = 'ReadingMaster'; codexmaster = 'CodexMaster'
}[$Tool.ToLowerInvariant()]
$repo = Join-Path (Split-Path -Parent (Split-Path -Parent $PSScriptRoot)) $project
$pending = @{}

function Set-ReleaseField([string]$File, [regex]$Field, [string]$Value = $cleanVer) {
  $path = Join-Path $repo $File
  $text = if ($pending.ContainsKey($path)) { $pending[$path] } else { [IO.File]::ReadAllText($path) }
  $match = $Field.Match($text)
  if (!$match.Success) { throw "Missing version field in $File" }
  $fieldValue = $match.Groups[1]
  if ($fieldValue.Value -cne $Value) {
    $pending[$path] = $text.Remove($fieldValue.Index, $fieldValue.Length).Insert($fieldValue.Index, $Value)
  }
}

if ($Tool -ne 'readingmaster') {
  Set-ReleaseField 'package.json' '"version":\s*"([^"]+)"'
  Set-ReleaseField 'package-lock.json' '"version":\s*"([^"]+)"'
  Set-ReleaseField 'package-lock.json' '"packages":\s*\{\s*"":\s*\{[^{}]*"version":\s*"([^"]+)"'
}
switch ($Tool) {
  'papermaster' {
    Set-ReleaseField 'pyproject.toml' '(?m)^version\s*=\s*"([^"]+)"'
    Set-ReleaseField 'papermaster\__init__.py' '(?m)^__version__\s*=\s*"([^"]+)"'
  }
  'revisemaster' {
    Set-ReleaseField 'skills\revisemaster\scripts\agent.mjs' 'const appVersion\s*=\s*"([^"]+)"'
  }
}
if ($Tool -in 'readingmaster','codexmaster') {
  $file = if ($Tool -eq 'readingmaster') { 'app\build.gradle' } else { 'android\AndroidManifest.xml' }
  $codePattern = [regex]'versionCode[= "]+(\d+)'
  $code = $codePattern.Match([IO.File]::ReadAllText((Join-Path $repo $file)))
  Set-ReleaseField $file 'versionName[= "''\t]+([^"''\s]+)'
  if ($pending.ContainsKey((Join-Path $repo $file))) {
    Set-ReleaseField $file $codePattern ([int]$code.Groups[1].Value + 1)
  }
}
foreach ($path in $pending.Keys) {
  Write-Host "$path -> $cleanVer"
  if (!$DryRun) { [IO.File]::WriteAllText($path, $pending[$path], [Text.UTF8Encoding]::new($false)) }
}
