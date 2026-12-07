import {
  createWidget,
  widget,
  align,
  text_style,
  prop,
  show_level
} from '@zos/ui'
import { Time, Battery, TIME_HOUR_FORMAT_12 } from '@zos/sensor'
import { loadWatchfaceConfig } from './config-loader'

const SCREEN_SIZE = 466
const LEVEL_NORMAL = show_level.ONLY_NORMAL
const LEVEL_AOD =
  show_level.ONLY_AOD !== undefined ? show_level.ONLY_AOD : show_level.ONAL_AOD

// Zepp OS ARC: 0 deg = 12 o'clock, increases clockwise
const BATT_ARC_START = -34
const BATT_ARC_SPAN = 68
const BATT_SEGMENTS = 5

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
]

function pad2(num) {
  return num < 10 ? `0${num}` : `${num}`
}

function withFont(opts, fontPath) {
  if (fontPath && fontPath.length > 0) {
    opts.font = fontPath
  }
  return opts
}

WatchFace({
  onInit() {
    this.config = loadWatchfaceConfig('raw/config.json')
    this.time = new Time()
    this.battery = new Battery()
    this.batteryCells = []
    this.lastUse12h = null
  },

  build() {
    const { colors, layout, badgeText, font } = this.config

    // 1. Backgrounds
    createWidget(widget.FILL_RECT, {
      x: 0,
      y: 0,
      w: SCREEN_SIZE,
      h: SCREEN_SIZE,
      color: colors.background,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.FILL_RECT, {
      x: 0,
      y: 0,
      w: SCREEN_SIZE,
      h: SCREEN_SIZE,
      color: 0x000000,
      show_level: LEVEL_AOD
    })

    // 2. Calibrated Doomsday Armored Bezel
    if (layout.showBezel) {
      createWidget(widget.ARC, {
        x: 4,
        y: 4,
        w: 458,
        h: 458,
        start_angle: 0,
        end_angle: 360,
        line_width: 2,
        color: colors.bezelOuter,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.ARC, {
        x: 24,
        y: 24,
        w: 418,
        h: 418,
        start_angle: 0,
        end_angle: 360,
        line_width: 1,
        color: colors.steelDark,
        show_level: LEVEL_NORMAL
      })

      // Left (9 o'clock) & Right (3 o'clock) brushed titanium armor wings
      createWidget(widget.ARC, {
        x: 11,
        y: 11,
        w: 444,
        h: 444,
        start_angle: 244,
        end_angle: 296,
        line_width: 5,
        color: colors.steel,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.ARC, {
        x: 11,
        y: 11,
        w: 444,
        h: 444,
        start_angle: 64,
        end_angle: 116,
        line_width: 5,
        color: colors.steel,
        show_level: LEVEL_NORMAL
      })

      // Side emerald reactor cores
      createWidget(widget.ARC, {
        x: 20,
        y: 20,
        w: 426,
        h: 426,
        start_angle: 256,
        end_angle: 284,
        line_width: 3,
        color: colors.accent,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.ARC, {
        x: 20,
        y: 20,
        w: 426,
        h: 426,
        start_angle: 76,
        end_angle: 104,
        line_width: 3,
        color: colors.accent,
        show_level: LEVEL_NORMAL
      })

      // Bottom (6 o'clock) armor anchor + emerald lock
      createWidget(widget.ARC, {
        x: 13,
        y: 13,
        w: 440,
        h: 440,
        start_angle: 156,
        end_angle: 204,
        line_width: 4,
        color: colors.steelDark,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.ARC, {
        x: 13,
        y: 13,
        w: 440,
        h: 440,
        start_angle: 174,
        end_angle: 186,
        line_width: 4,
        color: colors.accent,
        show_level: LEVEL_NORMAL
      })
    }

    // Minimal AOD visor arcs
    createWidget(widget.ARC, {
      x: 13,
      y: 13,
      w: 440,
      h: 440,
      start_angle: -22,
      end_angle: 22,
      line_width: 2,
      color: colors.aodAccent,
      show_level: LEVEL_AOD
    })

    createWidget(widget.ARC, {
      x: 13,
      y: 13,
      w: 440,
      h: 440,
      start_angle: 158,
      end_angle: 202,
      line_width: 2,
      color: colors.aodAccent,
      show_level: LEVEL_AOD
    })

    // 3. Top: Dual-Layer Battery Power Core
    createWidget(widget.ARC, {
      x: 13,
      y: 13,
      w: 440,
      h: 440,
      start_angle: -39,
      end_angle: -36,
      line_width: 8,
      color: colors.steel,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.ARC, {
      x: 13,
      y: 13,
      w: 440,
      h: 440,
      start_angle: 36,
      end_angle: 39,
      line_width: 8,
      color: colors.steel,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.ARC, {
      x: 13,
      y: 13,
      w: 440,
      h: 440,
      start_angle: BATT_ARC_START,
      end_angle: BATT_ARC_START + BATT_ARC_SPAN,
      line_width: 8,
      color: colors.batteryTrack,
      show_level: LEVEL_NORMAL
    })

    this.batteryArcWidget = createWidget(widget.ARC, {
      x: 13,
      y: 13,
      w: 440,
      h: 440,
      start_angle: BATT_ARC_START,
      end_angle: BATT_ARC_START + BATT_ARC_SPAN,
      line_width: 8,
      color: colors.accent,
      show_level: LEVEL_NORMAL
    })

    // Armored Battery HUD Pill
    createWidget(widget.FILL_RECT, {
      x: 146,
      y: 44,
      w: 174,
      h: 36,
      radius: 18,
      color: colors.quoteCard,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.STROKE_RECT, {
      x: 146,
      y: 44,
      w: 174,
      h: 36,
      radius: 18,
      line_width: 1,
      color: colors.cardBorder,
      show_level: LEVEL_NORMAL
    })

    for (let i = 0; i < BATT_SEGMENTS; i++) {
      const cell = createWidget(widget.FILL_RECT, {
        x: 162 + i * 11,
        y: 55,
        w: 8,
        h: 14,
        radius: 2,
        color: colors.batteryTrack,
        show_level: LEVEL_NORMAL
      })
      this.batteryCells.push(cell)
    }

    createWidget(widget.FILL_RECT, {
      x: 223,
      y: 53,
      w: 1,
      h: 18,
      color: colors.steelDark,
      show_level: LEVEL_NORMAL
    })

    this.batteryTextWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 228,
          y: 45,
          w: 82,
          h: 34,
          color: colors.batteryText,
          text_size: 21,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: '--%',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    // Badge micro-header
    if (badgeText && badgeText.trim().length > 0) {
      createWidget(widget.FILL_RECT, {
        x: 132,
        y: 97,
        w: 16,
        h: 2,
        radius: 1,
        color: colors.steelDark,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.FILL_RECT, {
        x: 318,
        y: 97,
        w: 16,
        h: 2,
        radius: 1,
        color: colors.steelDark,
        show_level: LEVEL_NORMAL
      })

      createWidget(
        widget.TEXT,
        withFont(
          {
            x: 152,
            y: 86,
            w: 162,
            h: 22,
            color: colors.accentDim,
            text_size: 13,
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text: badgeText.trim().toUpperCase(),
            show_level: LEVEL_NORMAL
          },
          font
        )
      )
    }

    // 4. Center: Armored Multiline Quote Chamber
    if (layout.showQuoteCard) {
      createWidget(widget.STROKE_RECT, {
        x: 58,
        y: 118,
        w: 350,
        h: 160,
        radius: 16,
        line_width: 2,
        color: colors.cardBorder,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.FILL_RECT, {
        x: 60,
        y: 120,
        w: 346,
        h: 156,
        radius: 14,
        color: colors.quoteCard,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.FILL_RECT, {
        x: 183,
        y: 117,
        w: 100,
        h: 3,
        radius: 1,
        color: colors.accent,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.FILL_RECT, {
        x: 198,
        y: 277,
        w: 70,
        h: 2,
        radius: 1,
        color: colors.accentSoft,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.FILL_RECT, {
        x: 57,
        y: 156,
        w: 4,
        h: 84,
        radius: 2,
        color: colors.accent,
        show_level: LEVEL_NORMAL
      })

      createWidget(widget.FILL_RECT, {
        x: 405,
        y: 156,
        w: 4,
        h: 84,
        radius: 2,
        color: colors.accent,
        show_level: LEVEL_NORMAL
      })

      const rivets = [
        [72, 132],
        [394, 132],
        [72, 264],
        [394, 264]
      ]
      for (let i = 0; i < rivets.length; i++) {
        createWidget(widget.CIRCLE, {
          center_x: rivets[i][0],
          center_y: rivets[i][1],
          radius: 2,
          color: colors.steel,
          show_level: LEVEL_NORMAL
        })
      }
    }

    this.quoteWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 72,
          y: 128,
          w: 322,
          h: 140,
          color: colors.quoteText,
          text_size: layout.quoteTextSize || 23,
          line_space: layout.quoteLineSpace || 5,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text_style: text_style.WRAP,
          text: '',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    this.authorWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 80,
          y: 249,
          w: 306,
          h: 22,
          color: colors.authorText,
          text_size: 14,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: '',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    if (layout.showQuoteInAod) {
      this.aodQuoteWidget = createWidget(
        widget.TEXT,
        withFont(
          {
            x: 72,
            y: 128,
            w: 322,
            h: 140,
            color: colors.aodText,
            text_size: layout.quoteTextSize || 21,
            line_space: layout.quoteLineSpace || 5,
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.WRAP,
            text: '',
            show_level: LEVEL_AOD
          },
          font
        )
      )
    }

    // 5. Bottom: Armored Split-Color Chronometer Deck
    createWidget(widget.FILL_RECT, {
      x: 92,
      y: 292,
      w: 282,
      h: 74,
      radius: 18,
      color: colors.timeDeck,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.STROKE_RECT, {
      x: 92,
      y: 292,
      w: 282,
      h: 74,
      radius: 18,
      line_width: 1,
      color: colors.steelDark,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.FILL_RECT, {
      x: 102,
      y: 313,
      w: 3,
      h: 32,
      radius: 1,
      color: colors.accentSoft,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.FILL_RECT, {
      x: 361,
      y: 313,
      w: 3,
      h: 32,
      radius: 1,
      color: colors.accentSoft,
      show_level: LEVEL_NORMAL
    })

    this.hourWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 112,
          y: 294,
          w: 108,
          h: 70,
          color: colors.timeHour,
          text_size: 58,
          align_h: align.RIGHT,
          align_v: align.CENTER_V,
          text: '00',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    this.colonWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 220,
          y: 290,
          w: 26,
          h: 70,
          color: colors.timeColon,
          text_size: 52,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: ':',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    this.minuteWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 246,
          y: 294,
          w: 108,
          h: 70,
          color: colors.timeMinute,
          text_size: 58,
          align_h: align.LEFT,
          align_v: align.CENTER_V,
          text: '00',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    this.ampmPill = createWidget(widget.FILL_RECT, {
      x: 304,
      y: 316,
      w: 44,
      h: 26,
      radius: 6,
      color: colors.accentSoft,
      show_level: LEVEL_NORMAL
    })

    this.ampmBorder = createWidget(widget.STROKE_RECT, {
      x: 304,
      y: 316,
      w: 44,
      h: 26,
      radius: 6,
      line_width: 1,
      color: colors.cardBorder,
      show_level: LEVEL_NORMAL
    })

    this.ampmWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 304,
          y: 316,
          w: 44,
          h: 26,
          color: colors.accent,
          text_size: 13,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: 'AM',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    // Date Row
    createWidget(widget.FILL_RECT, {
      x: 102,
      y: 393,
      w: 12,
      h: 2,
      radius: 1,
      color: colors.accent,
      show_level: LEVEL_NORMAL
    })

    createWidget(widget.FILL_RECT, {
      x: 352,
      y: 393,
      w: 12,
      h: 2,
      radius: 1,
      color: colors.accent,
      show_level: LEVEL_NORMAL
    })

    this.dateWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 120,
          y: 378,
          w: 226,
          h: 32,
          color: colors.dateText,
          text_size: 18,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: '',
          show_level: LEVEL_NORMAL
        },
        font
      )
    )

    // 6. Seamless Matching Split-Style AOD Time & Date
    this.aodHourWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 112,
          y: 294,
          w: 108,
          h: 70,
          color: colors.aodText,
          text_size: 58,
          align_h: align.RIGHT,
          align_v: align.CENTER_V,
          text: '00',
          show_level: LEVEL_AOD
        },
        font
      )
    )

    this.aodColonWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 220,
          y: 290,
          w: 26,
          h: 70,
          color: colors.aodAccent,
          text_size: 52,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: ':',
          show_level: LEVEL_AOD
        },
        font
      )
    )

    this.aodMinuteWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 246,
          y: 294,
          w: 108,
          h: 70,
          color: colors.aodText,
          text_size: 58,
          align_h: align.LEFT,
          align_v: align.CENTER_V,
          text: '00',
          show_level: LEVEL_AOD
        },
        font
      )
    )

    this.aodAmpmWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 304,
          y: 316,
          w: 44,
          h: 26,
          color: colors.aodAccent,
          text_size: 13,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: '',
          show_level: LEVEL_AOD
        },
        font
      )
    )

    this.aodDateWidget = createWidget(
      widget.TEXT,
      withFont(
        {
          x: 120,
          y: 378,
          w: 226,
          h: 32,
          color: colors.aodText,
          text_size: 18,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text: '',
          show_level: LEVEL_AOD
        },
        font
      )
    )

    // Initial render
    this.updateAll()

    // Event listeners
    this.onMinuteTick = () => {
      this.updateTimeAndDate()
      this.updateQuote()
    }
    this.onBatteryChange = () => {
      this.updateBattery()
    }

    this.time.onPerMinute(this.onMinuteTick)
    this.battery.onChange(this.onBatteryChange)

    createWidget(widget.WIDGET_DELEGATE, {
      resume_call: () => {
        this.updateAll()
      },
      pause_call: () => {}
    })
  },

  updateAll() {
    this.updateBattery()
    this.updateQuote()
    this.updateTimeAndDate()
  },

  getBatteryColor(level) {
    const { accent, batteryMid, batteryLow } = this.config.colors
    if (level <= 20) return batteryLow
    if (level <= 40) return batteryMid
    return accent
  },

  updateBattery() {
    const level = Math.max(0, Math.min(100, this.battery.getCurrent() || 0))
    const activeColor = this.getBatteryColor(level)
    const { batteryTrack, batteryText, batteryLow } = this.config.colors

    this.batteryTextWidget.setProperty(prop.TEXT, `${level}%`)
    this.batteryTextWidget.setProperty(
      prop.COLOR,
      level <= 20 ? batteryLow : batteryText
    )

    if (level <= 1) {
      this.batteryArcWidget.setProperty(prop.VISIBLE, false)
    } else {
      const span = Math.max(2, Math.round((BATT_ARC_SPAN * level) / 100))
      this.batteryArcWidget.setProperty(prop.VISIBLE, true)
      this.batteryArcWidget.setProperty(prop.MORE, {
        x: 13,
        y: 13,
        w: 440,
        h: 440,
        start_angle: BATT_ARC_START,
        end_angle: BATT_ARC_START + span,
        line_width: 8,
        color: activeColor
      })
    }

    const litSegments = level === 0 ? 0 : Math.ceil(level / 20)
    for (let i = 0; i < this.batteryCells.length; i++) {
      this.batteryCells[i].setProperty(
        prop.COLOR,
        i < litSegments ? activeColor : batteryTrack
      )
    }
  },

  getActiveQuote() {
    const { quotes, rotation } = this.config
    if (!quotes || quotes.length === 0) {
      return { text: '', author: '' }
    }

    let index = 0
    if (quotes.length > 1 && rotation !== 'fixed') {
      const month = this.time.getMonth()
      const day = this.time.getDate()
      const hour = this.time.getHours()
      const minute = this.time.getMinutes()

      if (rotation === 'minute') {
        index = (hour * 60 + minute) % quotes.length
      } else if (rotation === 'hourly') {
        index = (day * 24 + hour) % quotes.length
      } else {
        index = (month * 31 + day) % quotes.length
      }
    }

    const entry = quotes[index]
    if (typeof entry === 'string') {
      return { text: entry, author: '' }
    }
    return {
      text: entry && entry.text ? String(entry.text) : '',
      author: entry && entry.author ? String(entry.author) : ''
    }
  },

  updateQuote() {
    const { text, author } = this.getActiveQuote()
    const baseSize = this.config.layout.quoteTextSize || 23
    const { font, colors, layout } = this.config

    let fontSize = baseSize
    if (text.length > 78) {
      fontSize = Math.max(17, baseSize - 5)
    } else if (text.length > 52) {
      fontSize = Math.max(19, baseSize - 3)
    }

    const hasAuthor = author.trim().length > 0
    this.quoteWidget.setProperty(
      prop.MORE,
      withFont(
        {
          x: 72,
          y: 128,
          w: 322,
          h: hasAuthor ? 116 : 140,
          color: colors.quoteText,
          text_size: fontSize,
          line_space: layout.quoteLineSpace || 5,
          align_h: align.CENTER_H,
          align_v: align.CENTER_V,
          text_style: text_style.WRAP,
          text
        },
        font
      )
    )

    this.authorWidget.setProperty(prop.TEXT, hasAuthor ? `// ${author}` : '')

    if (this.aodQuoteWidget) {
      this.aodQuoteWidget.setProperty(prop.TEXT, text)
    }
  },

  applyTimeLayout(use12h) {
    if (this.lastUse12h === use12h) return
    this.lastUse12h = use12h

    const { colors, font } = this.config

    if (use12h) {
      this.hourWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 96, y: 295, w: 94, h: 68,
            color: colors.timeHour, text_size: 52,
            align_h: align.RIGHT, align_v: align.CENTER_V
          },
          font
        )
      )
      this.colonWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 190, y: 291, w: 22, h: 68,
            color: colors.timeColon, text_size: 46,
            align_h: align.CENTER_H, align_v: align.CENTER_V, text: ':'
          },
          font
        )
      )
      this.minuteWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 212, y: 295, w: 88, h: 68,
            color: colors.timeMinute, text_size: 52,
            align_h: align.LEFT, align_v: align.CENTER_V
          },
          font
        )
      )

      this.ampmPill.setProperty(prop.VISIBLE, true)
      this.ampmBorder.setProperty(prop.VISIBLE, true)
      this.ampmWidget.setProperty(prop.VISIBLE, true)

      this.aodHourWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 96, y: 295, w: 94, h: 68,
            color: colors.aodText, text_size: 52,
            align_h: align.RIGHT, align_v: align.CENTER_V
          },
          font
        )
      )
      this.aodColonWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 190, y: 291, w: 22, h: 68,
            color: colors.aodAccent, text_size: 46,
            align_h: align.CENTER_H, align_v: align.CENTER_V, text: ':'
          },
          font
        )
      )
      this.aodMinuteWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 212, y: 295, w: 88, h: 68,
            color: colors.aodText, text_size: 52,
            align_h: align.LEFT, align_v: align.CENTER_V
          },
          font
        )
      )
      this.aodAmpmWidget.setProperty(prop.VISIBLE, true)
    } else {
      this.hourWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 112, y: 294, w: 108, h: 70,
            color: colors.timeHour, text_size: 58,
            align_h: align.RIGHT, align_v: align.CENTER_V
          },
          font
        )
      )
      this.colonWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 220, y: 290, w: 26, h: 70,
            color: colors.timeColon, text_size: 52,
            align_h: align.CENTER_H, align_v: align.CENTER_V, text: ':'
          },
          font
        )
      )
      this.minuteWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 246, y: 294, w: 108, h: 70,
            color: colors.timeMinute, text_size: 58,
            align_h: align.LEFT, align_v: align.CENTER_V
          },
          font
        )
      )

      this.ampmPill.setProperty(prop.VISIBLE, false)
      this.ampmBorder.setProperty(prop.VISIBLE, false)
      this.ampmWidget.setProperty(prop.VISIBLE, false)

      this.aodHourWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 112, y: 294, w: 108, h: 70,
            color: colors.aodText, text_size: 58,
            align_h: align.RIGHT, align_v: align.CENTER_V
          },
          font
        )
      )
      this.aodColonWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 220, y: 290, w: 26, h: 70,
            color: colors.aodAccent, text_size: 52,
            align_h: align.CENTER_H, align_v: align.CENTER_V, text: ':'
          },
          font
        )
      )
      this.aodMinuteWidget.setProperty(
        prop.MORE,
        withFont(
          {
            x: 246, y: 294, w: 108, h: 70,
            color: colors.aodText, text_size: 58,
            align_h: align.LEFT, align_v: align.CENTER_V
          },
          font
        )
      )
      this.aodAmpmWidget.setProperty(prop.VISIBLE, false)
    }
  },

  updateTimeAndDate() {
    const rawHours = this.time.getHours()
    const minutes = this.time.getMinutes()
    const formatMode = this.config.layout.timeFormat || 'auto'

    let use12h = false
    if (formatMode === '12h') {
      use12h = true
    } else if (formatMode === 'auto' && typeof this.time.getHourFormat === 'function') {
      use12h = this.time.getHourFormat() === TIME_HOUR_FORMAT_12
    }

    this.applyTimeLayout(use12h)

    const hourStr = use12h ? `${rawHours % 12 || 12}` : pad2(rawHours)
    const minStr = pad2(minutes)
    const suffix = rawHours >= 12 ? 'PM' : 'AM'

    this.hourWidget.setProperty(prop.TEXT, hourStr)
    this.minuteWidget.setProperty(prop.TEXT, minStr)
    this.aodHourWidget.setProperty(prop.TEXT, hourStr)
    this.aodMinuteWidget.setProperty(prop.TEXT, minStr)

    if (use12h) {
      this.ampmWidget.setProperty(prop.TEXT, suffix)
      this.aodAmpmWidget.setProperty(prop.TEXT, suffix)
    }

    const dayIndex = this.time.getDay() % 7
    const dayName = DAYS[dayIndex] || ''
    const dateNum = pad2(this.time.getDate())
    const monthName = MONTHS[this.time.getMonth() - 1] || ''
    const dateText = `${dayName} // ${dateNum} ${monthName}`

    this.dateWidget.setProperty(prop.TEXT, dateText)
    this.aodDateWidget.setProperty(prop.TEXT, dateText)
  },

  onDestroy() {
    if (this.time && this.onMinuteTick && typeof this.time.offPerMinute === 'function') {
      this.time.offPerMinute(this.onMinuteTick)
    }
    if (this.battery && this.onBatteryChange && typeof this.battery.offChange === 'function') {
      this.battery.offChange(this.onBatteryChange)
    }
  }
})