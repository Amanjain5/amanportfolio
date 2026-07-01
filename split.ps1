$html = [System.IO.File]::ReadAllText("aman-portfolio.html")

# 1. Extract CSS
$styleStart = $html.IndexOf("<style>")
$styleEnd = $html.LastIndexOf("</style>")
if ($styleStart -eq -1 -or $styleEnd -eq -1) {
    Write-Error "Could not find style tags!"
    exit 1
}
$css = $html.Substring($styleStart + 7, $styleEnd - $styleStart - 7).Trim()

# 2. Extract JS
$scriptStart = $html.LastIndexOf("<script>")
$scriptEnd = $html.LastIndexOf("</script>")
if ($scriptStart -eq -1 -or $scriptEnd -eq -1) {
    Write-Error "Could not find script tags!"
    exit 1
}
$js = $html.Substring($scriptStart + 8, $scriptEnd - $scriptStart - 8).Trim()

# 3. Clean HTML
$fullStyle = $html.Substring($styleStart, $styleEnd - $styleStart + 8)
$cleanHtml = $html.Replace($fullStyle, "  <link rel=""stylesheet"" href=""style.css"">")

$scriptStart2 = $cleanHtml.LastIndexOf("<script>")
$scriptEnd2 = $cleanHtml.LastIndexOf("</script>")
$fullScript = $cleanHtml.Substring($scriptStart2, $scriptEnd2 - $scriptStart2 + 9)
$cleanHtml = $cleanHtml.Replace($fullScript, "  <script src=""script.js"" defer></script>")

# Write files
[System.IO.File]::WriteAllText("style.css", $css, [System.Text.Encoding]::UTF8)
[System.IO.File]::WriteAllText("script.js", $js, [System.Text.Encoding]::UTF8)
[System.IO.File]::WriteAllText("index.html", $cleanHtml, [System.Text.Encoding]::UTF8)

Write-Host "Successfully split monolithic portfolio into index.html, style.css, and script.js using PowerShell!"
