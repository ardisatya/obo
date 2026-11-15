param([Parameter(Mandatory=$true)][string]$Executable,[Parameter(Mandatory=$true)][string]$Installer,[Parameter(Mandatory=$true)][string]$WindowHandleText)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type @'
using System;
using System.Runtime.InteropServices;
public static class OboIconWindow {
 [DllImport("user32.dll")] public static extern IntPtr SendMessage(IntPtr window,uint message,IntPtr wParam,IntPtr lParam);
}
'@
$projectRoot=Split-Path -Parent $PSScriptRoot
$outputDir=Join-Path $projectRoot '.impeccable/review'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null
foreach($entry in @(@{Name='page-loop-exe';Path=$Executable},@{Name='page-loop-installer';Path=$Installer})) {
 $icon=[System.Drawing.Icon]::ExtractAssociatedIcon((Resolve-Path -LiteralPath $entry.Path).Path)
 if($null -eq $icon){throw "Missing embedded icon: $($entry.Name)"}
 $bitmap=$icon.ToBitmap()
 try { $bitmap.Save((Join-Path $outputDir ($entry.Name+'.png')),[System.Drawing.Imaging.ImageFormat]::Png); Write-Output "$($entry.Name): $($bitmap.Width)x$($bitmap.Height)" }
 finally { $bitmap.Dispose();$icon.Dispose() }
}
$handle=[IntPtr]::new([long]::Parse($WindowHandleText))
$iconHandle=[OboIconWindow]::SendMessage($handle,0x007F,[IntPtr]::new(1),[IntPtr]::Zero)
if($iconHandle -eq [IntPtr]::Zero){throw 'Window has no explicit large icon.'}
$windowIcon=[System.Drawing.Icon]::FromHandle($iconHandle)
$windowBitmap=$windowIcon.ToBitmap()
try { $windowBitmap.Save((Join-Path $outputDir 'page-loop-window.png'),[System.Drawing.Imaging.ImageFormat]::Png); Write-Output "page-loop-window: $($windowBitmap.Width)x$($windowBitmap.Height)" }
finally { $windowBitmap.Dispose();$windowIcon.Dispose() }
