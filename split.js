const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, 'aman-portfolio.html');
if (!fs.existsSync(srcPath)) {
  console.error("aman-portfolio.html does not exist!");
  process.exit(1);
}

const html = fs.readFileSync(srcPath, 'utf8');

// 1. Extract CSS
const styleStartTag = '<style>';
const styleEndTag = '</style>';
const firstStyleIdx = html.indexOf(styleStartTag);
const lastStyleIdx = html.lastIndexOf(styleEndTag);

if (firstStyleIdx === -1 || lastStyleIdx === -1) {
  console.error("Could not find style tags!");
  process.exit(1);
}

const cssContent = html.substring(firstStyleIdx + styleStartTag.length, lastStyleIdx).trim();

// 2. Extract JS
const scriptStartTag = '<script>';
const scriptEndTag = '</script>';
const lastScriptIdx = html.lastIndexOf(scriptStartTag);
const lastScriptEndIdx = html.lastIndexOf(scriptEndTag);

if (lastScriptIdx === -1 || lastScriptEndIdx === -1) {
  console.error("Could not find script tags!");
  process.exit(1);
}

const jsContent = html.substring(lastScriptIdx + scriptStartTag.length, lastScriptEndIdx).trim();

// 3. Clean HTML
let cleanHtml = html;

// We will replace the entire style block from <style> to </style>
const fullStyleBlock = html.substring(firstStyleIdx, lastStyleIdx + styleEndTag.length);
cleanHtml = cleanHtml.replace(fullStyleBlock, '  <link rel="stylesheet" href="style.css">');

// We will replace the entire script block from <script> to </script>
const fullScriptBlock = html.substring(lastScriptIdx, lastScriptEndIdx + scriptEndTag.length);
cleanHtml = cleanHtml.replace(fullScriptBlock, '  <script src="script.js" defer></script>');

// Write out the separated files
fs.writeFileSync(path.join(__dirname, 'style.css'), cssContent, 'utf8');
fs.writeFileSync(path.join(__dirname, 'script.js'), jsContent, 'utf8');
fs.writeFileSync(path.join(__dirname, 'index.html'), cleanHtml, 'utf8');

console.log("Successfully split monolithic portfolio into index.html, style.css, and script.js!");
