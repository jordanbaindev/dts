// scripts/gen-placeholders.mjs — generate v1 placeholder bitmap assets.
//   /public/reels/hero-reel-poster.jpg  (1920 x 1080)
//   /public/og/og-default.jpg           (1200 x 630)
//   /public/favicon.ico                  (icon.svg → 48x48 PNG renamed .ico —
//                                         valid, browsers accept PNG as ICO)
// Run from repo root: `node scripts/gen-placeholders.mjs`.
// These are scaffold-time placeholders only. Sally replaces og-default.jpg
// before the public-launch audit (OQ-3). Hero poster swaps with Cutover 2
// (real reel delivery).

import { readFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const iconSvg = readFileSync(join(ROOT, 'docs/brand assets/icon.svg'))

const SURFACE_BASE = '#14161A' // DESIGN.md colors.surface-base
const ACCENT_MUTED = '#5E4717'
const ACCENT = '#B8892B'

async function makePoster() {
  const w = 1920
  const h = 1080
  // Base dark surface with a subtle gold radial (SVG rendered by librsvg via sharp).
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <radialGradient id="g" cx="60%" cy="35%" r="70%">
          <stop offset="0%" stop-color="${ACCENT_MUTED}" stop-opacity="0.45"/>
          <stop offset="60%" stop-color="${SURFACE_BASE}" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="${SURFACE_BASE}" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="${SURFACE_BASE}"/>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
    </svg>`,
  )
  const iconBuf = await sharp(iconSvg).resize(540, 540).png().toBuffer()
  const out = await sharp(bg)
    .composite([{ input: iconBuf, left: Math.floor((w - 540) / 2), top: Math.floor((h - 540) / 2 - 40) }])
    .jpeg({ quality: 82, chromaSubsampling: '4:2:0', mozjpeg: true })
    .toBuffer()
  return out
}

async function makeOg() {
  const w = 1200
  const h = 630
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${SURFACE_BASE}"/>
          <stop offset="100%" stop-color="#0F1013"/>
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <rect x="40" y="520" width="24" height="24" fill="${ACCENT}"/>
      <text x="80" y="540" font-family="Archivo Black, Arial Black, sans-serif" font-size="22" fill="${ACCENT}" letter-spacing="4">D.T.S MEDIA</text>
      <text x="80" y="570" font-family="Inter, sans-serif" font-size="18" fill="#B8B4AB">Stories through the lens.</text>
    </svg>`,
  )
  const iconBuf = await sharp(iconSvg).resize(360, 360).png().toBuffer()
  const out = await sharp(bg)
    .composite([{ input: iconBuf, left: w - 360 - 60, top: Math.floor((h - 360) / 2) }])
    .jpeg({ quality: 85, chromaSubsampling: '4:2:0', mozjpeg: true })
    .toBuffer()
  return out
}

async function makeFavicon() {
  // 48x48 PNG renamed as favicon.ico — modern browsers accept PNG in ICO slot.
  const png = await sharp(iconSvg).resize(48, 48).png().toBuffer()
  return png
}

async function main() {
  mkdirSync(join(ROOT, 'public/reels'), { recursive: true })
  mkdirSync(join(ROOT, 'public/og'), { recursive: true })

  const poster = await makePoster()
  await sharp(poster).toFile(join(ROOT, 'public/reels/hero-reel-poster.jpg'))
  console.log('wrote public/reels/hero-reel-poster.jpg', poster.length, 'bytes')

  const og = await makeOg()
  await sharp(og).toFile(join(ROOT, 'public/og/og-default.jpg'))
  console.log('wrote public/og/og-default.jpg', og.length, 'bytes')

  const fav = await makeFavicon()
  await sharp(fav).toFile(join(ROOT, 'public/favicon.ico'))
  console.log('wrote public/favicon.ico', fav.length, 'bytes')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
