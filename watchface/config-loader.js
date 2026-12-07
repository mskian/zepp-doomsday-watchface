import {
  statAssetsSync,
  openAssetsSync,
  readSync,
  closeSync,
  O_RDONLY
} from '@zos/fs'

export const DEFAULT_CONFIG = {
  badgeText: 'DOOMSDAY',
  font: 'fonts/GoogleSansCode.ttf',
  colors: {
    background: '#040706',
    bezelOuter: '#18241F',
    steel: '#8CA39A',
    steelDark: '#1E2D26',
    accent: '#00FF88',
    accentSoft: '#0F3D29',
    accentDim: '#3B8F69',
    quoteCard: '#0A130F',
    cardBorder: '#255940',
    quoteText: '#F2FFF9',
    authorText: '#6EE7B7',
    batteryText: '#E6FFF3',
    batteryTrack: '#13231C',
    batteryMid: '#F59E0B',
    batteryLow: '#FF3B30',
    timeDeck: '#09110E',
    timeHour: '#FFFFFF',
    timeMinute: '#D8F3E6',
    timeColon: '#00FF88',
    dateText: '#9BB3A8',
    aodText: '#6C7D75',
    aodAccent: '#19613D'
  },
  layout: {
    showBezel: true,
    showQuoteCard: true,
    showQuoteInAod: false,
    quoteTextSize: 23,
    quoteLineSpace: 5,
    timeFormat: 'auto'
  },
  rotation: 'daily',
  quotes: [
    { text: 'Hope waits for mercy. Willpower bends fate.', author: 'DOOM' }
  ]
}

export function parseColor(value, fallback = 0xffffff) {
  if (typeof value === 'number' && !isNaN(value)) {
    return value & 0xffffff
  }
  if (typeof value === 'string') {
    const cleaned = value.trim().replace(/^#/, '').replace(/^0x/i, '')
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
      return parseInt(cleaned, 16)
    }
  }
  return fallback
}

function decodeUtf8(bytes) {
  let out = ''
  let i = 0
  const len = bytes.length

  while (i < len) {
    const c = bytes[i++]
    if (c < 0x80) {
      out += String.fromCharCode(c)
    } else if (c >= 0xc0 && c < 0xe0 && i < len) {
      const c2 = bytes[i++]
      out += String.fromCharCode(((c & 0x1f) << 6) | (c2 & 0x3f))
    } else if (c >= 0xe0 && c < 0xf0 && i + 1 < len) {
      const c2 = bytes[i++]
      const c3 = bytes[i++]
      out += String.fromCharCode(
        ((c & 0x0f) << 12) | ((c2 & 0x3f) << 6) | (c3 & 0x3f)
      )
    } else if (c >= 0xf0 && i + 2 < len) {
      const c2 = bytes[i++]
      const c3 = bytes[i++]
      const c4 = bytes[i++]
      const cp =
        (((c & 0x07) << 18) |
          ((c2 & 0x3f) << 12) |
          ((c3 & 0x3f) << 6) |
          (c4 & 0x3f)) -
        0x10000
      out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff))
    }
  }
  return out
}

export function loadWatchfaceConfig(assetPath = 'raw/config.json') {
  let parsed = null
  let fd = null

  try {
    const stat = statAssetsSync({ path: assetPath })
    if (stat && stat.size > 0) {
      fd = openAssetsSync({ path: assetPath, flag: O_RDONLY })
      const buffer = new ArrayBuffer(stat.size)
      readSync({ fd, buffer, offset: 0, length: stat.size })
      const rawText = decodeUtf8(new Uint8Array(buffer)).replace(/^\uFEFF/, '')
      parsed = JSON.parse(rawText)
    }
  } catch (e) {
    parsed = null
  } finally {
    if (fd !== null && fd !== undefined && fd >= 0) {
      try {
        closeSync({ fd })
      } catch (e) {}
    }
  }

  const rawColors = Object.assign({}, DEFAULT_CONFIG.colors, parsed && parsed.colors)
  const rawLayout = Object.assign({}, DEFAULT_CONFIG.layout, parsed && parsed.layout)
  const quotes =
    parsed && Array.isArray(parsed.quotes) && parsed.quotes.length > 0
      ? parsed.quotes
      : DEFAULT_CONFIG.quotes
  const badgeText =
    parsed && typeof parsed.badgeText === 'string'
      ? parsed.badgeText
      : DEFAULT_CONFIG.badgeText

  let font = DEFAULT_CONFIG.font
  if (parsed && typeof parsed.font === 'string') {
    font = parsed.font.trim()
  }

  return {
    badgeText,
    font,
    colors: {
      background: parseColor(rawColors.background, 0x040706),
      bezelOuter: parseColor(rawColors.bezelOuter, 0x18241f),
      steel: parseColor(rawColors.steel, 0x8ca39a),
      steelDark: parseColor(rawColors.steelDark, 0x1e2d26),
      accent: parseColor(rawColors.accent, 0x00ff88),
      accentSoft: parseColor(rawColors.accentSoft, 0x0f3d29),
      accentDim: parseColor(rawColors.accentDim, 0x3b8f69),
      quoteCard: parseColor(rawColors.quoteCard, 0x0a130f),
      cardBorder: parseColor(rawColors.cardBorder, 0x255940),
      quoteText: parseColor(rawColors.quoteText, 0xf2fff9),
      authorText: parseColor(rawColors.authorText, 0x6ee7b7),
      batteryText: parseColor(rawColors.batteryText, 0xe6fff3),
      batteryTrack: parseColor(rawColors.batteryTrack, 0x13231c),
      batteryMid: parseColor(rawColors.batteryMid, 0xf59e0b),
      batteryLow: parseColor(rawColors.batteryLow, 0xff3b30),
      timeDeck: parseColor(rawColors.timeDeck, 0x09110e),
      timeHour: parseColor(rawColors.timeHour, 0xffffff),
      timeMinute: parseColor(rawColors.timeMinute, 0xd8f3e6),
      timeColon: parseColor(rawColors.timeColon, 0x00ff88),
      dateText: parseColor(rawColors.dateText, 0x9bb3a8),
      aodText: parseColor(rawColors.aodText, 0x6c7d75),
      aodAccent: parseColor(rawColors.aodAccent, 0x19613d)
    },
    layout: rawLayout,
    rotation: (parsed && parsed.rotation) || DEFAULT_CONFIG.rotation,
    quotes
  }
}