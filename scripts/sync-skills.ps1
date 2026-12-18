param(
  [ValidateSet('all', 'papermaster', 'revisemaster')]
  [string]$Tool = 'all'
)

$ErrorActionPreference = 'Stop'

function Sync-PaperMasterSkill {
  $skillArchive = Join-Path $env:LOCALAPPDATA 'Programs\PaperMaster\resources\papermaster.skill'
  $agentExe = Join-Path $env:LOCALAPPDATA 'Programs\PaperMaster\resources\papermaster-agent\papermaster-agent.exe'
  if (-not (Test-Path $skillArchive)) {
    throw "PaperMaster skill archive not found: $skillArchive"
  }

  $targets = @(
    (Join-Path $env:USERPROFILE '.claude\skills'),
    (Join-Path $env:USERPROFILE '.agents\skills')
  )
  foreach ($root in $targets) {
    New-Item -ItemType Directory -Force -Path $root | Out-Null
    & tar.exe -xf $skillArchive -C $root
    if ($LASTEXITCODE -ne 0) { throw "tar.exe failed extracting papermaster.skill to $root" }
    Write-Host "[papermaster] synced -> $(Join-Path $root 'papermaster')"
  }

  if (Test-Path $agentExe) {
    $current = [Environment]::GetEnvironmentVariable('PAPERMASTER_EXE', 'User')
    if ($current -ne $agentExe) {
      [Environment]::SetEnvironmentVariable('PAPERMASTER_EXE', $agentExe, 'User')
      Write-Host "[papermaster] updated PAPERMASTER_EXE -> $agentExe"
    }
    $ver = (& $agentExe --version 2>&1) | Select-Object -First 1
    Write-Host "[papermaster] verified: $ver"
  }
}

function Sync-ReviseMasterSkill {
  $srcDir = Join-Path $env:LOCALAPPDATA 'Programs\ReviseMaster\resources\skills\revisemaster'
  if (-not (Test-Path $srcDir)) {
    throw "ReviseMaster installed skill directory not found: $srcDir"
  }

  $targets = @(
    (Join-Path $env:USERPROFILE '.claude\skills\revisemaster'),
    (Join-Path $env:USERPROFILE '.codex\skills\revisemaster')
  )
  $geminiConfig = Join-Path $env:USERPROFILE '.gemini\config'
  if (Test-Path $geminiConfig) {
    $targets += (Join-Path $geminiConfig 'skills\revisemaster')
  }

  foreach ($dest in $targets) {
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    Copy-Item (Join-Path $srcDir '*') $dest -Recurse -Force
    Write-Host "[revisemaster] synced -> $dest"
  }

  $agentScript = Join-Path $targets[0] 'scripts\agent.mjs'
  $line = (& node $agentScript --help 2>&1) | Select-Object -First 1
  Write-Host "[revisemaster] verified: $line"
}

if ($Tool -eq 'all' -or $Tool -eq 'papermaster') { Sync-PaperMasterSkill }
if ($Tool -eq 'all' -or $Tool -eq 'revisemaster') { Sync-ReviseMasterSkill }
Write-Host "Skill sync complete (Claude Code, Codex, Antigravity)."
