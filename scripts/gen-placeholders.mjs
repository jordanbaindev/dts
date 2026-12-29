// scripts/gen-placeholders.mjs — generate v1 placeholder bitmap assets.
//   /public/reels/hero-reel-poster.jpg           (1920 x 1080)
//   /public/reels/weddings-hero-poster.jpg       (1920 x 1080)
//   /public/reels/music-video-hero-poster.jpg    (1920 x 1080)
//   /public/og/og-default.jpg                    (1200 x 630)
//   /public/favicon.png                          (icon.svg → 48x48 PNG, linked as PNG)
// Run from repo root: `node scripts/gen-placeholders.mjs`.
// These are scaffold-time placeholders only. Sally replaces og-default.jpg
// before the public-launch audit (OQ-3). Hero posters swap with Cutover 2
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

async function makeWeddingsPoster() {
  const w = 1920
  const h = 1080
  // Warmer gold-tinted vignette so the Weddings hero reads as "wedding"
  // rather than the cooler Home gradient. The accent-at-center → accent-muted
  // ring → surface fade keeps the aperture mark legible against a softer glow.
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <radialGradient id="g" cx="50%" cy="42%" r="78%">
          <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.35"/>
          <stop offset="35%" stop-color="${ACCENT_MUTED}" stop-opacity="0.55"/>
          <stop offset="75%" stop-color="${SURFACE_BASE}" stop-opacity="0.95"/>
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

async function makeMusicVideoPoster() {
  const w = 1920
  const h = 1080
  // Off-center accent highlight with a tight ring and a longer, moodier fade
  // than Home or Weddings — reads as "stage light" rather than "sun" so the
  // three posters are distinguishable at a glance even as pure placeholders.
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <radialGradient id="g" cx="70%" cy="28%" r="60%">
          <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.55"/>
          <stop offset="18%" stop-color="${ACCENT_MUTED}" stop-opacity="0.55"/>
          <stop offset="55%" stop-color="${SURFACE_BASE}" stop-opacity="0.92"/>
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
  // 48x48 PNG served as favicon.png (link rel="icon" type="image/png").
  const png = await sharp(iconSvg).resize(48, 48).png().toBuffer()
  return png
}

async function main() {
  mkdirSync(join(ROOT, 'public/reels'), { recursive: true })
  mkdirSync(join(ROOT, 'public/og'), { recursive: true })

  const poster = await makePoster()
  await sharp(poster).toFile(join(ROOT, 'public/reels/hero-reel-poster.jpg'))
  console.log('wrote public/reels/hero-reel-poster.jpg', poster.length, 'bytes')

  const weddingsPoster = await makeWeddingsPoster()
  await sharp(weddingsPoster).toFile(join(ROOT, 'public/reels/weddings-hero-poster.jpg'))
  console.log('wrote public/reels/weddings-hero-poster.jpg', weddingsPoster.length, 'bytes')

  const mvPoster = await makeMusicVideoPoster()
  await sharp(mvPoster).toFile(join(ROOT, 'public/reels/music-video-hero-poster.jpg'))
  console.log('wrote public/reels/music-video-hero-poster.jpg', mvPoster.length, 'bytes')

  const og = await makeOg()
  await sharp(og).toFile(join(ROOT, 'public/og/og-default.jpg'))
  console.log('wrote public/og/og-default.jpg', og.length, 'bytes')

  const fav = await makeFavicon()
  await sharp(fav).toFile(join(ROOT, 'public/favicon.png'))
  console.log('wrote public/favicon.png', fav.length, 'bytes')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
