/* Verifica que las URLs de Google Maps y coordenadas estén en el HTML generado.
 * Uso: node scripts/check-maps.cjs
 */
const fs = require('fs')
const path = require('path')

const html = fs.readFileSync(path.join(__dirname, '..', 'out', 'index.html'), 'utf8')
const checks = [
  ['Botón Mixcoac (perfil GBP)', 'maps/place/Somos+Candela+y+Pica+Pica/@19.3735666,-99.1903206,17z'],
  ['Iframe Mixcoac (embed oficial)', '0x85d1ffb3b82e4ff1'],
]

let ok = true
for (const [label, needle] of checks) {
  const count = html.split(needle).length - 1
  if (count === 0) ok = false
  console.log(`${count > 0 ? '✓' : '✗'} ${label} (apariencias: ${count})`)
}
process.exit(ok ? 0 : 1)
