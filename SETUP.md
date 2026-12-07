# Configuration Guide (`assets/raw/config.json`)

Every visual and content setting for the watch face is controlled through `assets/raw/config.json`. You do not need to modify any JavaScript files to change colors, quotes, badge text, time format, or fonts.

If any key is omitted—or if `config.json` contains a syntax error—`watchface/config-loader.js` automatically falls back to built-in defaults so the watch face never crashes.

---

## Full Default `assets/raw/config.json`

```json
{
  "badgeText": "DOOMSDAY",
  "font": "fonts/GoogleSansCode.ttf",
  "colors": {
    "background": "#040706",
    "bezelOuter": "#18241F",
    "steel": "#8CA39A",
    "steelDark": "#1E2D26",
    "accent": "#00FF88",
    "accentSoft": "#0F3D29",
    "accentDim": "#3B8F69",
    "quoteCard": "#0A130F",
    "cardBorder": "#255940",
    "quoteText": "#F2FFF9",
    "authorText": "#6EE7B7",
    "batteryText": "#E6FFF3",
    "batteryTrack": "#13231C",
    "batteryMid": "#F59E0B",
    "batteryLow": "#FF3B30",
    "timeDeck": "#09110E",
    "timeHour": "#FFFFFF",
    "timeMinute": "#D8F3E6",
    "timeColon": "#00FF88",
    "dateText": "#9BB3A8",
    "aodText": "#6C7D75",
    "aodAccent": "#19613D"
  },
  "layout": {
    "showBezel": true,
    "showQuoteCard": true,
    "showQuoteInAod": false,
    "quoteTextSize": 23,
    "quoteLineSpace": 5,
    "timeFormat": "auto"
  },
  "rotation": "daily",
  "quotes": [
    {
      "text": "Hope waits for mercy. Willpower bends fate.",
      "author": "DOOM"
    },
    {
      "text": "No one is coming to save you. Become the answer.",
      "author": "DOOM"
    }
  ]
}
```

---

## 1. Top-Level Settings

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `badgeText` | `string` | `"DOOMSDAY"` | Micro-header displayed below the top battery pill (auto-uppercased). Set to `""` to hide the header and its flanking ticks. |
| `font` | `string` | `"fonts/GoogleSansCode.ttf"` | Relative path to a `.ttf` font inside `assets/466x466-amazfit-active-2-round/`. Set to `""` to use the watch's built-in system font. |
| `rotation` | `string` | `"daily"` | Controls how the watch face cycles through the `quotes` list. Options: `"daily"`, `"hourly"`, `"minute"`, `"fixed"`. |

---

## 2. Custom `.ttf` Font Setup

1. Place your `.ttf` file inside `assets/466x466-amazfit-active-2-round/fonts/`.
2. Avoid spaces or brackets (`[`, `]`) in the filename—use clean names like `GoogleSansCode.ttf`.
3. Reference it in `config.json` without the `assets/466x466-amazfit-active-2-round/` prefix:
   ```json
   "font": "fonts/GoogleSansCode.ttf"
   ```

### Optional: Baking a Static Weight from a Variable `.ttf`

If a variable `.ttf` renders too thin or falls back to the system font on your firmware, bake a smaller static Medium (`500`) or SemiBold (`600`) `.ttf` file with `fonttools`:

```bash
pip install fonttools
fonttools varLib.instancer GoogleSansCode.ttf wght=600 -o assets/466x466-amazfit-active-2-round/fonts/GoogleSansCode.ttf
```

This keeps everything in a single `.ttf` file while shrinking the `.zab` package size.

---

## 3. Layout Options (`layout`)

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `showBezel` | `boolean` | `true` | Shows or hides the armored bezel rings, titanium side wings, side emerald reactor cores, and bottom lock arc. |
| `showQuoteCard` | `boolean` | `true` | Shows or hides the center steel quote chamber, visor crown, glowing side rails, and corner rivets. |
| `showQuoteInAod` | `boolean` | `false` | When `true`, displays a dimmed version of the active quote in Always-On Display mode. Keeping it `false` maximizes AMOLED battery life. |
| `quoteTextSize` | `number` | `23` | Base font size (in px) for quote text. Automatically scales down by `-3` above 52 characters and `-5` above 78 characters. |
| `quoteLineSpace` | `number` | `5` | Vertical spacing (in px) between wrapped quote lines. |
| `timeFormat` | `string` | `"auto"` | `"auto"` follows the watch's system 12h/24h setting; `"12h"` forces 12-hour format with an `AM`/`PM` badge pill; `"24h"` forces 24-hour zero-padded format. |

---

## 4. Color Reference (`colors`)

All colors accept standard 6-digit hex strings (`"#RRGGBB"` or `"0xRRGGBB"`).

### Base & Armored Bezel
| Key | Default | Controls |
| --- | --- | --- |
| `background` | `#040706` | Full-screen background in Normal mode (AOD is always pure `#000000`) |
| `bezelOuter` | `#18241F` | Outer hairline bezel ring |
| `steel` | `#8CA39A` | Left/right titanium armor wings, battery arc end-caps, and card corner rivets |
| `steelDark` | `#1E2D26` | Inner chassis ring, bottom anchor track, pill divider, and time deck border |
| `accent` | `#00FF88` | Primary Doomsday emerald (side reactor cores, quote rails, battery full state, `AM`/`PM` text, date ticks) |
| `accentSoft` | `#0F3D29` | Subtle dark emerald highlights (quote bottom trim, time deck ribs, `AM`/`PM` pill fill) |
| `accentDim` | `#3B8F69` | `badgeText` micro-header color |

### Quote Chamber
| Key | Default | Controls |
| --- | --- | --- |
| `quoteCard` | `#0A130F` | Fill color of the center quote chamber and top battery pill |
| `cardBorder` | `#255940` | Border stroke around the quote chamber, battery pill, and `AM`/`PM` pill |
| `quoteText` | `#F2FFF9` | Main multiline quote text |
| `authorText` | `#6EE7B7` | Author line (`// AUTHOR`) beneath the quote |

### Battery Power Core
| Key | Default | Controls |
| --- | --- | --- |
| `batteryText` | `#E6FFF3` | Battery percentage text when above `20%` |
| `batteryTrack` | `#13231C` | Unfilled curved arc track and unlit segmented power cells |
| `batteryMid` | `#F59E0B` | Arc and segmented cells color between `21%` and `40%` |
| `batteryLow` | `#FF3B30` | Arc, segmented cells, and percentage text color at `20%` or lower |

### Time & Date Deck
| Key | Default | Controls |
| --- | --- | --- |
| `timeDeck` | `#09110E` | Background plate behind the digital clock |
| `timeHour` | `#FFFFFF` | Hour digits |
| `timeMinute` | `#D8F3E6` | Minute digits |
| `timeColon` | `#00FF88` | Center `:` separator between hours and minutes |
| `dateText` | `#9BB3A8` | Date readout (`MON // 07 DEC`) |

### Always-On Display (AOD)
| Key | Default | Controls |
| --- | --- | --- |
| `aodText` | `#6C7D75` | Dimmed AOD hour, minute, date, and optional AOD quote text |
| `aodAccent` | `#19613D` | Dimmed AOD top/bottom visor arcs, colon, and `AM`/`PM` text |

---

## 5. Quote Rotation Modes (`rotation`)

Quotes rotate offline using the watch's system clock—no background timers or internet required:

| Mode | Formula | Behavior |
| --- | --- | --- |
| `"daily"` | `(month * 31 + day) % quotes.length` | One quote per calendar day; switches automatically at midnight. |
| `"hourly"` | `(day * 24 + hour) % quotes.length` | Switches to the next quote at the top of every hour. |
| `"minute"` | `(hour * 60 + minute) % quotes.length` | Switches every minute (useful for testing all quotes on your watch). |
| `"fixed"` | Always index `0` | Always displays the first item in `quotes`. |

---

## 6. Formatting the `quotes` Array

You can write entries as objects with an optional `author`, or as plain strings:

```json
"quotes": [
  {
    "text": "Hope waits for mercy. Willpower bends fate.",
    "author": "DOOM"
  },
  {
    "text": "I have lost much. Still, I do not kneel.",
    "author": ""
  },
  "Power without discipline is only noise."
]
```

- **No author?** Leave `"author": ""` (or use a plain string). The quote box automatically expands vertically and stays centered inside the chamber.
- **Recommended length:** Keep quotes between **30 and 90 characters** for crisp 2–4 line rendering on the `466 × 466` display.
- **Unicode / UTF-8:** Smart punctuation (`—`, `’`) and non-ASCII characters are decoded natively by `config-loader.js` (ensure your chosen `.ttf` includes the glyphs you need).

---

## 7. Ready-to-Use Color Presets

Replace the `"colors"` block in `assets/raw/config.json` with either preset below.

### Pure AMOLED Stealth (Maximum Battery)
```json
"colors": {
  "background": "#000000",
  "bezelOuter": "#121A16",
  "steel": "#647870",
  "steelDark": "#16211C",
  "accent": "#00E676",
  "accentSoft": "#0B2B1D",
  "accentDim": "#2E7D57",
  "quoteCard": "#050A08",
  "cardBorder": "#1B4230",
  "quoteText": "#E8FFF4",
  "authorText": "#34D399",
  "batteryText": "#D1FAE5",
  "batteryTrack": "#0E1A14",
  "batteryMid": "#F59E0B",
  "batteryLow": "#EF4444",
  "timeDeck": "#040806",
  "timeHour": "#FFFFFF",
  "timeMinute": "#C8E6D7",
  "timeColon": "#00E676",
  "dateText": "#7C9489",
  "aodText": "#5E6E66",
  "aodAccent": "#144D31"
}
```

### Latverian Steel & Ice Cyan
```json
"colors": {
  "background": "#04080D",
  "bezelOuter": "#162230",
  "steel": "#8DA2B5",
  "steelDark": "#1B2938",
  "accent": "#00E5FF",
  "accentSoft": "#0D3545",
  "accentDim": "#3A8DA8",
  "quoteCard": "#09121C",
  "cardBorder": "#1E4B63",
  "quoteText": "#F0F9FF",
  "authorText": "#67E8F9",
  "batteryText": "#E0F2FE",
  "batteryTrack": "#11202E",
  "batteryMid": "#F59E0B",
  "batteryLow": "#FF3B30",
  "timeDeck": "#071018",
  "timeHour": "#FFFFFF",
  "timeMinute": "#BAE6FD",
  "timeColon": "#00E5FF",
  "dateText": "#8CA4B8",
  "aodText": "#64748B",
  "aodAccent": "#155E75"
}
```

---

## 8. Applying Changes & Troubleshooting

After saving `assets/raw/config.json`, rebuild and push to your watch:

```bash
zeus preview
```

| Symptom | Cause & Fix |
| --- | --- |
| Watch shows the single fallback quote and default colors | `assets/raw/config.json` has invalid JSON (trailing comma, unescaped `"` inside a quote, or missing bracket). Validate it with `node -e "JSON.parse(require('fs').readFileSync('assets/raw/config.json','utf8'))"` before running `zeus preview`. |
| Custom font does not appear on the watch | Verify the file exists at `assets/466x466-amazfit-active-2-round/fonts/GoogleSansCode.ttf` and matches the `"font"` value in `config.json` (case-sensitive). If using a variable `.ttf`, convert it to a static weight using the `fonttools` command in Section 2. |
| Changes don't show up after scanning QR code | Switch to a built-in watch face on your Amazfit Active 2, delete the old preview watch face from the watch switcher, and scan the new QR code again. |
