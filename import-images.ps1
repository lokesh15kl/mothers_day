param(
  [string]$Source
)

if (-not $Source) {
  $Source = Read-Host "Path to folder containing your images (e.g. C:\Users\You\Downloads)"
}

if (-not (Test-Path $Source)) {
  Write-Error "Source path '$Source' does not exist."
  exit 1
}

$dst = Join-Path (Get-Location) 'src\assets'
if (-not (Test-Path $dst)) {
  Write-Error "Destination folder '$dst' not found. Run this script from the project root where 'src\assets' exists."
  exit 1
}

# Find image files (jpg, jpeg, png)
$files = Get-ChildItem -Path $Source -Include *.jpg, *.jpeg, *.png -File | Sort-Object Name
if ($files.Count -eq 0) {
  Write-Host "No image files found in $Source"
  exit 0
}

$max = 12
$copyCount = [math]::Min($files.Count, $max)
for ($i = 0; $i -lt $copyCount; $i++) {
  $file = $files[$i]
  $ext = $file.Extension.ToLower()
  $destName = "mom$($i+1)$ext"
  $destPath = Join-Path $dst $destName
  Copy-Item -Path $file.FullName -Destination $destPath -Force
  Write-Host "Copied: $($file.Name) -> $destName"
}

if ($files.Count -gt $max) { Write-Host "Note: More than $max images found; only the first $max were copied (alphabetical order)." }
Write-Host "Done. Verify images in: $dst"