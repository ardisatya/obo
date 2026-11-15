param([string]$Source = 'docs/mockups/app-icons/01-page-loop.png')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$projectRoot = Split-Path -Parent $PSScriptRoot
$sourcePath = (Resolve-Path -LiteralPath (Join-Path $projectRoot $Source)).Path
$brandDir = Join-Path $projectRoot 'assets/branding'
$iconDir = Join-Path $brandDir 'page-loop-sizes'
$resourceDir = Join-Path $projectRoot 'resources'
$publicDir = Join-Path $projectRoot 'public'
New-Item -ItemType Directory -Force -Path $brandDir,$iconDir,$resourceDir,$publicDir | Out-Null
Copy-Item -LiteralPath $sourcePath -Destination (Join-Path $brandDir 'page-loop-master.png')
$sourceImage = [System.Drawing.Bitmap]::new($sourcePath)
$sizes = @(16,20,24,32,40,48,64,96,128,256)
$frames = [System.Collections.Generic.List[byte[]]]::new()
try {
  foreach ($size in $sizes) {
    $bitmap = [System.Drawing.Bitmap]::new($size,$size,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $attributes = [System.Drawing.Imaging.ImageAttributes]::new()
    try {
      $graphics.Clear([System.Drawing.Color]::Transparent)
      $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
      $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $attributes.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
      $graphics.DrawImage($sourceImage,[System.Drawing.Rectangle]::new(0,0,$size,$size),0,0,$sourceImage.Width,$sourceImage.Height,[System.Drawing.GraphicsUnit]::Pixel,$attributes)
      $filename = Join-Path $iconDir "$size.png"
      $bitmap.Save($filename,[System.Drawing.Imaging.ImageFormat]::Png)
      $frames.Add([System.IO.File]::ReadAllBytes($filename))
    } finally { $attributes.Dispose(); $graphics.Dispose(); $bitmap.Dispose() }
  }
} finally { $sourceImage.Dispose() }
$stream = [System.IO.MemoryStream]::new()
$writer = [System.IO.BinaryWriter]::new($stream)
try {
  $writer.Write([uint16]0); $writer.Write([uint16]1); $writer.Write([uint16]$sizes.Count)
  $offset = 6 + 16 * $sizes.Count
  for ($i = 0; $i -lt $sizes.Count; $i++) {
    $dimension = if ($sizes[$i] -eq 256) { 0 } else { $sizes[$i] }
    $writer.Write([byte]$dimension); $writer.Write([byte]$dimension)
    $writer.Write([byte]0); $writer.Write([byte]0)
    $writer.Write([uint16]1); $writer.Write([uint16]32)
    $writer.Write([uint32]$frames[$i].Length); $writer.Write([uint32]$offset)
    $offset += $frames[$i].Length
  }
  foreach ($frame in $frames) { $writer.Write([byte[]]$frame) }
  [System.IO.File]::WriteAllBytes((Join-Path $resourceDir 'obo.ico'),$stream.ToArray())
} finally { $writer.Dispose(); $stream.Dispose() }
Copy-Item -LiteralPath (Join-Path $iconDir '32.png') -Destination (Join-Path $publicDir 'obo.png')
Write-Output "Exported Page Loop PNG sizes and resources/obo.ico from approved artwork."
