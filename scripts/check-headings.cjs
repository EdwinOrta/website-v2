/* Verifica que los encabezados (h1-h6) del HTML generado estén en secuencia
 * descendente (sin saltos de nivel, p.ej. h2 -> h4).
 * Uso: node scripts/check-headings.cjs [archivo.html]
 */
const fs = require('fs')
const path = require('path')

const file =
  process.argv[2] || path.join(__dirname, '..', 'out', 'index.html')
const html = fs.readFileSync(file, 'utf8')
const clean = html.replace(/<script[\s\S]*?<\/script>/g, '')

const re = /<h([1-6])(?:\s[^>]*)?>/g
let m
let prev = 1
let ok = true
const sequence = []

while ((m = re.exec(clean))) {
  const lvl = parseInt(m[1], 10)
  sequence.push(lvl)
  if (lvl > prev + 1) {
    ok = false
    console.log(`✗ Salto de nivel: h${prev} -> h${lvl}`)
  }
  prev = lvl
}

console.log(`\n--- ${path.basename(file)} ---`)
console.log('Secuencia:', sequence.join(' -> '))
console.log(ok ? '✓ Secuencia descendente correcta' : '✗ Hay saltos de nivel')
process.exit(ok ? 0 : 1)
