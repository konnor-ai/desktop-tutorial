// Attach the UI to regenerated reports. Leave ciphertext and inline scripts untouched.
import { readFileSync, writeFileSync } from 'node:fs'
const version = 'coverage1221v1'
for (const [file, prefix] of [['index.html', './assets-ui/'], ['h/index.html', '../assets-ui/'], ['mobile-holdings.html', './assets-ui/']]) {
  const text = readFileSync(file, 'utf8')
  const split = text.indexOf('</head>')
  if (split < 0) throw new Error(`${file}: missing head`)
  let head = text.slice(0, split)
  if (!/<script\b[^>]*\ssrc=["'](?:\.\.?\/)?assets-ui\/ui\.js[?"']/i.test(head)) {
    head = head.replace("style-src 'unsafe-inline'", "style-src 'self' 'unsafe-inline'").replace('script-src ', "script-src 'self' ")
    head += `<link rel="stylesheet" href="${prefix}ui.css?v=${version}">\n<script type="module" src="${prefix}ui.js?v=${version}"></script>\n`
  } else {
    const asset = /(<(?:script|link)\b[^>]*\s(?:src|href)=["'](?:\.\.?\/)?assets-ui\/ui\.(?:css|js))(?:\?v=[\w-]+)?(?=["'])/gi
    head = head.replace(asset, `$1?v=${version}`)
  }
  const updated = head + text.slice(split).replace(/<nav class="site-tabs"[^>]*>[\s\S]*?<\/nav>/, '<nav class="site-tabs" hidden></nav>')
  if (updated !== text) writeFileSync(file, updated)
}
