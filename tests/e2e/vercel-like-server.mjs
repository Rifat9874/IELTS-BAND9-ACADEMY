// Serves dist/ the way Vercel does for this project: real files first, then the
// rewrites from vercel.json (here: everything → /index.html). Used to verify deep links.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2] ?? 'dist')
const port = Number(process.argv[3] ?? 4174)
const config = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'))
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json', '.txt': 'text/plain', '.xml': 'application/xml' }

http.createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0])
  let file = path.join(root, url)
  if (!file.startsWith(root)) { res.writeHead(400); return res.end() }
  if (!(fs.existsSync(file) && fs.statSync(file).isFile())) {
    const rule = config.rewrites.find((r) => new RegExp(`^${r.source}$`).test(url))
    file = rule ? path.join(root, rule.destination) : file
  }
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end('not found') }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
}).listen(port, () => console.log(`vercel-like server on ${port}`))
