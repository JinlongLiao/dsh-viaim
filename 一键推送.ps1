# 将当前插件目录同步到 GitHub 插件仓库 main 并推送。
# 用法：pwsh -File .\agent-mcp\dsh\一键推送.ps1 [-Message "Update viaim DSH plugin"]
param(
    [string]$Message = 'Update viaim DSH plugin'
)
$ErrorActionPreference = 'Stop'
$scriptDir = $PSScriptRoot
$repoUrl = 'git@github.com:JinlongLiao/dsh-viaim.git'
$excludeNames = @('.git', '上线说明.md', '.DS_Store', 'node_modules', 'dist')
$workDir = Join-Path ([System.IO.Path]::GetTempPath()) ('dsh-viaim-push-' + [guid]::NewGuid().ToString('N'))
$repoDir = Join-Path $workDir 'repo'

function Invoke-Checked {
    param([string]$Command, [string[]]$Arguments)
    & $Command @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "命令失败（$LASTEXITCODE）：$Command $($Arguments -join ' ')"
    }
}

function Copy-SourceContents {
    param([string]$Source, [string]$Destination)
    New-Item -ItemType Directory -Path $Destination -Force | Out-Null
    foreach ($item in Get-ChildItem -LiteralPath $Source -Force) {
        if ($excludeNames -contains $item.Name) { continue }
        $target = Join-Path $Destination $item.Name
        if ($item.PSIsContainer) {
            Copy-SourceContents -Source $item.FullName -Destination $target
        } else {
            Copy-Item -LiteralPath $item.FullName -Destination $target -Force
        }
    }
}

foreach ($commandName in @('git', 'node')) {
    if (-not (Get-Command $commandName -CommandType Application -ErrorAction SilentlyContinue)) {
        throw "未找到 $commandName，请先安装并加入 PATH。"
    }
}

try {
    Write-Host '校验插件测试...'
    Push-Location $scriptDir
    try {
        $testFiles = @(Get-ChildItem -LiteralPath (Join-Path $scriptDir 'test') -Filter '*.test.mjs' | ForEach-Object { $_.FullName })
        if ($testFiles.Count -eq 0) { throw '未找到 test/*.test.mjs' }
        Invoke-Checked 'node' (@('--test') + $testFiles)
    } finally {
        Pop-Location
    }

    Write-Host '克隆插件仓库...'
    New-Item -ItemType Directory -Path $workDir -Force | Out-Null
    Invoke-Checked 'git' @('clone', '--quiet', '--depth', '1', $repoUrl, $repoDir)

    Copy-SourceContents -Source $scriptDir -Destination $repoDir

    $tracked = @(& git -C $repoDir ls-files)
    if ($LASTEXITCODE -ne 0) { throw '读取远端文件列表失败' }
    foreach ($relative in $tracked) {
        $sourcePath = Join-Path $scriptDir ($relative -replace '/', [System.IO.Path]::DirectorySeparatorChar)
        if (-not (Test-Path -LiteralPath $sourcePath)) {
            $targetPath = Join-Path $repoDir ($relative -replace '/', [System.IO.Path]::DirectorySeparatorChar)
            if (Test-Path -LiteralPath $targetPath) { Remove-Item -LiteralPath $targetPath -Force }
        }
    }

    Invoke-Checked 'git' @('-C', $repoDir, 'add', '-A')
    Invoke-Checked 'git' @('-C', $repoDir, 'add', '-f', '--', '*.json')
    & git -C $repoDir diff --cached --quiet
    $diffExit = $LASTEXITCODE
    if ($diffExit -eq 0) {
        Write-Host '没有需要推送的改动。'
        return
    }
    if ($diffExit -ne 1) { throw "检查暂存改动失败（$diffExit）" }

    Invoke-Checked 'git' @('-C', $repoDir, 'commit', '-m', $Message)
    Invoke-Checked 'git' @('-C', $repoDir, 'push', 'origin', 'HEAD:main')
    Write-Host '已推送到 https://github.com/JinlongLiao/dsh-viaim (main)。'
}
finally {
    if (Test-Path -LiteralPath $workDir) {
        Remove-Item -LiteralPath $workDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}
