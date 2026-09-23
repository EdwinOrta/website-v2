/* Valida que los bloques JSON-LD del HTML generado sean JSON válido.
 * Uso: node scripts/validate-ldjson.cjs [ruta-del-html]
 */
const fs = require('fs')
const path = require('path')

const file =
  process.argv[2] || path.join(__dirname, '..', 'out', 'index.html')

const html = fs.readFileSync(file, 'utf8')
const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
let m
let i = 0
let ok = true

while ((m = re.exec(html))) {
  i++
  try {
    const j = JSON.parse(m[1])
    const types = j['@graph']
      ? j['@graph'].map((e) => e['@type'])
      : [j['@type']]
    const count = j['@graph']
      ? j['@graph'].length
      : j.mainEntity
        ? j.mainEntity.length
        : 1
    console.log(`✓ Bloque ${i}: JSON válido | tipos: ${JSON.stringify(types)} | entidades: ${count}`)
  } catch (e) {
    ok = false
    console.error(`✗ Bloque ${i}: JSON INVÁLIDO -> ${e.message}`)
  }
}

console.log(`Total bloques JSON-LD: ${i} (${file})`)
process.exit(ok ? 0 : 1)
