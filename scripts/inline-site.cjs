const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const distName = process.argv[2] || 'dist-v4'
const inputName = process.argv[3] || 'index-v4.html'
const outputName = process.argv[4] || 'di-matrix_website_standalone.html'
const distDir = path.join(root, distName)
const inputPath = path.join(distDir, inputName)
const outputPath = path.join(root, outputName)

function read(file) {
  return fs.readFileSync(file, 'utf8')
}

function dataUrl(file) {
  const ext = path.extname(file).toLowerCase()
  const mime =
    ext === '.png' ? 'image/png' :
    ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
    ext === '.webp' ? 'image/webp' :
    ext === '.svg' ? 'image/svg+xml' :
    'application/octet-stream'
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`
}

function inlineAssetUrls(content, baseDir) {
  return content.replace(/(['"(])\/?images\/([^'")]+)(['")])/g, (match, prefix, name, suffix) => {
    const imagePath = path.join(baseDir, 'images', name)
    if (!fs.existsSync(imagePath)) return match
    return `${prefix}${dataUrl(imagePath)}${suffix}`
  })
}

let html = read(inputPath)

html = html.replace(
  /<link[^>]+href="([^"]+\.css)"[^>]*>/g,
  (_match, href) => {
    const cssPath = path.join(distDir, href.replace(/^\//, ''))
    let css = read(cssPath)
    css = inlineAssetUrls(css, distDir)
    return `<style>\n${css}\n</style>`
  }
)

html = html.replace(
  /<script type="module" crossorigin src="([^"]+\.js)"><\/script>/g,
  (_match, src) => {
    const jsPath = path.join(distDir, src.replace(/^\//, ''))
    let js = read(jsPath)
    js = inlineAssetUrls(js, distDir)
    return `<script type="module">\n${js}\n</script>`
  }
)

html = inlineAssetUrls(html, distDir)

html = html.replace(
  '</head>',
  `<script>
    (function () {
      var originalPushState = history.pushState;
      history.pushState = function () {
        originalPushState.apply(this, arguments);
        window.dispatchEvent(new Event('locationchange'));
      };
      window.addEventListener('popstate', function () {
        window.dispatchEvent(new Event('locationchange'));
      });
    })();
  </script>\n</head>`
)

fs.writeFileSync(outputPath, html, 'utf8')
console.log(outputPath)
