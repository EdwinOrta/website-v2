/*
 * Genera los assets de marca para el navegador:
 *  - public/og-image.jpg        (1200x630, preview al compartir el link)
 *  - public/apple-touch-icon.png(180x180, icono de inicio de pantalla iOS)
 * Uso: npm run generate:assets
 */
const path = require('path')
const sharp = require('sharp')

const publicDir = path.join(__dirname, '..', 'public')
const logoPath = path.join(publicDir, 'logo.webp')

const BRAND = {
  cream: '#F5F0E6',
  green: '#0F7654',
  red: '#DA1B2B',
  gold: '#FFB300',
  ink: '#162B25',
  muted: '#726666',
}

async function loadLogo(size) {
  const { data, info } = await sharp(logoPath)
    .resize({ height: size, fit: 'inside', withoutEnlargement: false })
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .png()
    .toBuffer({ resolveWithObject: true })
  return { buffer: data, width: info.width, height: info.height }
}

async function makeOgImage() {
  const W = 1200
  const H = 630
  const chip = 240
  const chipX = (W - chip) / 2
  const chipY = 50
  const logo = await loadLogo(200)
  const logoX = chipX + (chip - logo.width) / 2
  const logoY = chipY + (chip - logo.height) / 2

  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="${BRAND.cream}"/>
    <circle cx="1090" cy="40" r="230" fill="${BRAND.green}" opacity="0.12"/>
    <circle cx="70" cy="600" r="170" fill="${BRAND.red}" opacity="0.10"/>
    <circle cx="150" cy="90" r="56" fill="${BRAND.gold}" opacity="0.20"/>
    <rect x="0" y="616" width="400" height="14" fill="${BRAND.green}"/>
    <rect x="400" y="616" width="400" height="14" fill="${BRAND.red}"/>
    <rect x="800" y="616" width="400" height="14" fill="${BRAND.gold}"/>
    <rect x="${chipX}" y="${chipY}" width="${chip}" height="${chip}" rx="30" fill="#FFFFFF"/>
    <text x="${W / 2}" y="388" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="bold" fill="${BRAND.ink}">Somos Candela y Pica Pica</text>
    <text x="${W / 2}" y="444" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${BRAND.muted}">Escuela de baile &#183; Salsa para todos los niveles</text>
    <text x="${W / 2}" y="556" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="bold" fill="${BRAND.green}">somoscandelaypicapica.com</text>
  </svg>`

  await sharp(Buffer.from(svg))
    .composite([{ input: logo.buffer, top: Math.round(logoY), left: Math.round(logoX) }])
    .jpeg({ quality: 88 })
    .toFile(path.join(publicDir, 'og-image.jpg'))
  console.log('✓ public/og-image.jpg (1200x630)')
}

async function makeAppleIcon() {
  const S = 180
  const logo = await loadLogo(148)
  await sharp({
    create: {
      width: S,
      height: S,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([
      {
        input: logo.buffer,
        top: Math.round((S - logo.height) / 2),
        left: Math.round((S - logo.width) / 2),
      },
    ])
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'))
  console.log('✓ public/apple-touch-icon.png (180x180)')
}

async function main() {
  await makeOgImage()
  await makeAppleIcon()
  console.log('Assets sociales generados.')
}

main().catch((err) => {
  console.error('Error generando assets:', err)
  process.exit(1)
})