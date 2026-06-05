import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const outDir = path.resolve('public/brand')

const COLORS = {
  black: '#111111',
  charcoal: '#2B2B2B',
  green: '#7B8F3B',
  greenSoft: '#8FA24A',
  white: '#F7F7F4',
}

const logoSvg = (variant = 'light') => {
  const textColor = variant === 'dark' ? COLORS.white : COLORS.black
  const subColor = COLORS.green
  const markFill = variant === 'dark' ? COLORS.white : COLORS.black
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="420" viewBox="0 0 1200 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GutGuard logo">
  <rect width="1200" height="420" fill="${variant === 'dark' ? COLORS.black : COLORS.white}"/>
  <g transform="translate(56 56)">
    <g transform="translate(0 0)">
      <path d="M160 24H88C44.9218 24 10 58.9218 10 102V206C10 250.18 45.8202 286 90 286C134.18 286 170 250.18 170 206V144H126C126 172.509 102.509 196 74 196C45.4909 196 22 172.509 22 144V112C22 66.7127 58.7127 30 104 30H170V78C170 94.5685 183.432 108 200 108V44C200 32.9543 191.046 24 180 24H160Z" fill="${markFill}"/>
      <path d="M139 152H84C69.0883 152 56 161.595 51.5034 175.8H120.5C146.511 175.8 169 160.935 181.66 139H145.2C143.293 139 141.495 140.027 140.5 141.7L139 152Z" fill="${markFill}"/>
      <path d="M116 170C93.6 178 77.3 196.2 75 222.3C73.6 238 67 252 55 264C71.8 281.4 92.7 286 104.2 286C154 286 198 241.3 198 182.8V160.7C180.9 178.4 159.3 189.7 135.7 194.5L116 170Z" fill="${COLORS.greenSoft}"/>
      <path d="M122 286C154.4 272.7 177.8 247 183.8 209.9L132.6 277.9C129.6 281.8 126.1 284.8 122 286Z" fill="${COLORS.white}"/>
    </g>
    <g transform="translate(248 118)">
      <path d="M0 57.5C0 25.7596 25.7596 0 57.5 0H302.5C309.404 0 315 5.59644 315 12.5V35.5H145.5C127.551 35.5 113 50.0512 113 68V68C113 85.9488 127.551 100.5 145.5 100.5H224.5C245.763 100.5 263 117.737 263 139V139C263 160.263 245.763 177.5 224.5 177.5H57.5C25.7596 177.5 0 151.74 0 120V57.5Z" fill="${textColor}"/>
      <rect x="142" y="82" width="83" height="24" rx="12" fill="${COLORS.green}"/>
      <path d="M285 12.5C285 5.59644 290.596 0 297.5 0H330V57C330 74.6731 315.673 89 298 89H285V12.5Z" fill="${textColor}"/>
      <path d="M0 226H30V242C30 259.673 44.3269 274 62 274H268C296.718 274 320 296.282 320 325V336H57.5C25.7596 336 0 310.24 0 278.5V226Z" fill="${textColor}"/>
      <text x="0" y="170" font-family="Inter, Arial, sans-serif" font-size="108" font-weight="700" letter-spacing="-3" fill="${textColor}">GutGuard</text>
      <text x="4" y="232" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="600" letter-spacing="8" fill="${COLORS.green}">OREGANOÖL-KAPSELN</text>
    </g>
  </g>
</svg>`
}

const faviconSvg = (dark = false) => `<?xml version="1.0" encoding="UTF-8"?>
<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="120" fill="${dark ? COLORS.black : COLORS.white}"/>
  <path d="M318 92H232C173.438 92 126 139.438 126 198V288C126 348.751 175.249 398 236 398C296.751 398 346 348.751 346 288V221H287C287 248.062 264.978 270 238 270C211.022 270 189 248.062 189 221V195C189 161.863 215.863 135 249 135H346V184C346 195.046 354.954 204 366 204V116C366 102.745 355.255 92 342 92H318Z" fill="${dark ? COLORS.white : COLORS.black}"/>
  <path d="M298 223H232C214.326 223 198.338 233.085 190.729 248.493H260C289.33 248.493 313.071 233.27 328.409 211H300.499C299.06 211 297.733 211.807 297.085 213.1L298 223Z" fill="${dark ? COLORS.white : COLORS.black}"/>
  <path d="M241 247C218 254.5 201.5 272.5 198 298C196.6 308.2 194.2 317.2 190 326C208.5 346.2 231.7 355 246.1 355C299.8 355 344 311.7 344 258V239C328.5 257.9 308.4 270.1 285.2 275.8L241 247Z" fill="${COLORS.greenSoft}"/>
  <path d="M247 356C280 343.5 304.2 318.5 311.7 281.5L258.7 349.7C254.2 354.3 250 357 247 356Z" fill="${COLORS.white}"/>
</svg>`

const ogSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${COLORS.white}"/>
  <rect x="48" y="48" width="1104" height="534" rx="32" fill="#FFFFFF" stroke="#E7E7E0"/>
  <g transform="translate(84 120)">
    <g transform="translate(0 18)">
      <path d="M170 30H94C47.6079 30 10 67.6079 10 114V220C10 267.46 48.5401 306 96 306C143.46 306 182 267.46 182 220V153H135C135 183.928 109.928 209 79 209C48.0721 209 23 183.928 23 153V123C23 76.6479 60.6479 39 107 39H182V84C182 100.569 195.432 114 212 114V45C212 33.9543 203.046 25 192 25H170Z" fill="${COLORS.black}"/>
      <path d="M145 164H87C71.536 164 58.6407 173.965 54.033 188H125.5C152.726 188 176.019 173.124 189 151H149.3C147.411 151 145.626 152.019 144.633 153.66L145 164Z" fill="${COLORS.black}"/>
      <path d="M121 184C98.4 192.5 82.2 211.2 79.8 237C78.4 252.8 71.8 266.8 60 279C77.1 296.6 98.3 302.8 110.4 302.8C160.2 302.8 204 258 204 199.4V178.3C187 196.1 165.4 207.4 141.8 212.2L121 184Z" fill="${COLORS.green}"/>
      <path d="M127 302.8C159.4 289.5 182.8 263.8 188.8 226.7L137.7 294.7C134.7 298.6 131.2 301.7 127 302.8Z" fill="${COLORS.white}"/>
    </g>
    <g transform="translate(270 98)">
      <text x="0" y="96" font-family="Inter, Arial, sans-serif" font-size="96" font-weight="700" letter-spacing="-3" fill="${COLORS.black}">GutGuard</text>
      <text x="2" y="154" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="600" letter-spacing="8" fill="${COLORS.green}">OREGANOÖL-KAPSELN</text>
      <text x="0" y="246" font-family="Inter, Arial, sans-serif" font-size="36" font-weight="500" fill="${COLORS.charcoal}">Premium Oreganoöl-Kapseln für moderne Gesundheit.</text>
      <text x="0" y="292" font-family="Inter, Arial, sans-serif" font-size="36" font-weight="500" fill="${COLORS.charcoal}">Minimalistisch. Vertrauenswürdig. Für den Alltag gemacht.</text>
    </g>
  </g>
</svg>`

async function writeSvg(fileName, svg) {
  await fs.writeFile(path.join(outDir, fileName), svg, 'utf8')
}

async function rasterizeSvg(svg, size, outputFile, options = {}) {
  const image = sharp(Buffer.from(svg)).resize(size.width, size.height, {
    fit: options.fit ?? 'contain',
    background: options.background ?? { r: 0, g: 0, b: 0, alpha: 0 },
  })

  await image.png().toFile(outputFile)
}

async function writeIcoFromSvg(svg, size, outputFile) {
  const png = await sharp(Buffer.from(svg))
    .resize(size.width, size.height, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer()

  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(1, 4)

  const dir = Buffer.alloc(16)
  dir.writeUInt8(size.width >= 256 ? 0 : size.width, 0)
  dir.writeUInt8(size.height >= 256 ? 0 : size.height, 1)
  dir.writeUInt8(0, 2)
  dir.writeUInt8(0, 3)
  dir.writeUInt16LE(1, 4)
  dir.writeUInt16LE(32, 6)
  dir.writeUInt32LE(png.length, 8)
  dir.writeUInt32LE(6 + 16, 12)

  await fs.writeFile(outputFile, Buffer.concat([header, dir, png]))
}

async function main() {
  await fs.mkdir(outDir, { recursive: true })

  await writeSvg('logo.svg', logoSvg('light'))
  await writeSvg('logo-dark.svg', logoSvg('dark'))
  await writeSvg('favicon.svg', faviconSvg(false))

  const faviconPath = path.join(outDir, 'favicon.ico')
  await writeIcoFromSvg(faviconSvg(false), { width: 256, height: 256 }, faviconPath)

  const appleTouch = path.join(outDir, 'apple-touch-icon.png')
  await rasterizeSvg(faviconSvg(false), { width: 180, height: 180 }, appleTouch, {
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  await rasterizeSvg(faviconSvg(false), { width: 192, height: 192 }, path.join(outDir, 'icon-192.png'))
  await rasterizeSvg(faviconSvg(false), { width: 512, height: 512 }, path.join(outDir, 'icon-512.png'))
  await rasterizeSvg(ogSvg, { width: 1200, height: 630 }, path.join(outDir, 'og-image.png'), {
    fit: 'cover',
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
