param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('papermaster', 'revisemaster', 'promptmaster')]
  [string]$Tool,

  [Parameter(Mandatory = $true)]
  [string]$Version,

  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$cleanVer = $Version.Trim() -replace '^[vV]', ''
if ($cleanVer -notmatch '^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$') {
  throw "Invalid Semantic Version: $Version"
}

$projectsRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)

function Update-RegexFile {
  param([string]$FilePath, [string]$Pattern, [string]$Replacement)
  $raw = [System.IO.File]::ReadAllText($FilePath, [System.Text.UTF8Encoding]::new($false))
  $updated = [regex]::Replace($raw, $Pattern, $Replacement, 1)
  if ($updated -eq $raw) {
    Write-Host "  [unchanged] $FilePath"
    return
  }
  if ($DryRun) {
    Write-Host "  [dry-run]   $FilePath -> $cleanVer"
    return
  }
  [System.IO.File]::WriteAllText($FilePath, $updated, [System.Text.UTF8Encoding]::new($false))
  Write-Host "  [updated]   $FilePath -> $cleanVer"
}

function Update-PackageLock {
  param([string]$FilePath)
  $raw = [System.IO.File]::ReadAllText($FilePath, [System.Text.UTF8Encoding]::new($false))
  $step1 = [regex]::Replace($raw, '("version":\s*")[^"]+(")', "`${1}$cleanVer`${2}", 1)
  $step2 = [regex]::Replace($step1, '("packages":\s*\{\s*"":\s*\{[\s\S]*?"version":\s*")[^"]+(")', "`${1}$cleanVer`${2}", 1)
  if ($step2 -eq $raw) {
    Write-Host "  [unchanged] $FilePath"
    return
  }
  if ($DryRun) {
    Write-Host "  [dry-run]   $FilePath -> $cleanVer"
    return
  }
  [System.IO.File]::WriteAllText($FilePath, $step2, [System.Text.UTF8Encoding]::new($false))
  Write-Host "  [updated]   $FilePath -> $cleanVer"
}

switch ($Tool) {
  'papermaster' {
    $repo = Join-Path $projectsRoot 'PaperMaster'
    Write-Host "Bumping PaperMaster to $cleanVer ($repo):"
    Update-RegexFile (Join-Path $repo 'package.json') '("version":\s*")[^"]+(")' "`${1}$cleanVer`${2}"
    Update-PackageLock (Join-Path $repo 'package-lock.json')
    Update-RegexFile (Join-Path $repo 'pyproject.toml') '(?m)^(version\s*=\s*")[^"]+(")' "`${1}$cleanVer`${2}"
    Update-RegexFile (Join-Path $repo 'papermaster\__init__.py') '(?m)^(__version__\s*=\s*")[^"]+(")' "`${1}$cleanVer`${2}"
  }
  'revisemaster' {
    $repo = Join-Path $projectsRoot 'ReviseMaster'
    Write-Host "Bumping ReviseMaster to $cleanVer ($repo):"
    Update-RegexFile (Join-Path $repo 'package.json') '("version":\s*")[^"]+(")' "`${1}$cleanVer`${2}"
    Update-PackageLock (Join-Path $repo 'package-lock.json')
    Update-RegexFile (Join-Path $repo 'skills\revisemaster\scripts\agent.mjs') '(const appVersion\s*=\s*")[^"]+(";)' "`${1}$cleanVer`${2}"
  }
  'promptmaster' {
    $repo = Join-Path $projectsRoot 'PromptMaster'
    Write-Host "Bumping PromptMaster to $cleanVer ($repo):"
    Update-RegexFile (Join-Path $repo 'package.json') '("version":\s*")[^"]+(")' "`${1}$cleanVer`${2}"
    Update-PackageLock (Join-Path $repo 'package-lock.json')
    Update-RegexFile (Join-Path $repo 'src\renderer\index.html') '(id="app-version"[^>]*>v)[^<]+(<)' "`${1}$cleanVer`${2}"
  }
}
