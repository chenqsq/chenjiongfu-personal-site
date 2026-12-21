import { existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const distDir = resolve('dist')
const indexHtml = resolve(distDir, 'index.html')
const notFoundHtml = resolve(distDir, '404.html')
const noJekyll = resolve(distDir, '.nojekyll')

if (!existsSync(indexHtml)) {
  throw new Error('dist/index.html not found. Run vite build first.')
}

const spaRedirectHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Redirecting · 陈炯甫</title>
    <script>
      ;(function () {
        var repoBase = '/chenjiongfu-personal-site'
        var path = window.location.pathname || '/'
        var relative = path.startsWith(repoBase) ? path.slice(repoBase.length) : path
        if (!relative || relative === '/') relative = '/'
        var query = window.location.search ? '&' + window.location.search.slice(1) : ''
        var hash = window.location.hash || ''
        var target = repoBase + '/?p=' + encodeURIComponent(relative) + query + hash
        window.location.replace(target)
      })()
    </script>
  </head>
  <body style="background:#090B0E;color:#F2F0EB;font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;">
    <p>正在跳转至目标页面…</p>
  </body>
</html>
`

writeFileSync(notFoundHtml, spaRedirectHtml, 'utf8')
writeFileSync(noJekyll, '', 'utf8')
console.log('Generated GitHub Pages SPA 404.html and .nojekyll successfully.')
