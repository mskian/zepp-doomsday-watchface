# Doomsday Quotes — Zepp OS Watch Face

An offline-first, **Avengers: Doomsday (2026)** inspired digital quote watch face for the **Amazfit Active 2 (Round, 466×466)**, built purely with JavaScript and `@zeppos/zeus-cli`—no visual Watchface Maker editor and no extra icon PNGs required.

All quotes, colors, font paths, badge text, and layout toggles are driven by a single `assets/raw/config.json` file for fast customization.

---

## Screenshots

| Watchface | AOD | Random | Random |
| :--: | :--: | :--: | :--: |
| <img src="screenshots/1.jpg" alt="Watchface"> | <img src="screenshots/2.jpg" alt="AOD"> | <img src="screenshots/3.jpg" alt="Watchface"> | <img src="screenshots/4.jpg" alt="Watchface"> |

---

## Features

- **100% Vector HUD Design:** Built entirely with native Zepp OS vector widgets (`ARC`, `CIRCLE`, `FILL_RECT`, `STROKE_RECT`, `TEXT`)—only the required `icon.png` preview thumbnail is needed.
- **Dual-Layer Battery Power Core (Top):** Curved 12 o'clock power arc with titanium end-caps paired with an armored HUD pill containing a 5-segment power bar and live percentage, with automatic 3-tier color thresholds (Emerald `> 40%`, Amber `21–40%`, Crimson `≤ 20%`).
- **Armored Multiline Quote Chamber (Center):** Centered multiline wrapping (`text_style.WRAP`) with automatic font scaling for longer quotes, optional author tag, and automatic vertical centering when the author is omitted.
- **Split-Color Chronometer Deck (Bottom):** Framed time readout with separate hour, glowing colon, and minute colors, automatic `12h`/`24h` layout switching (with a styled `AM`/`PM` badge pill in `12h` mode), and a tactical date row (`DAY // DD MON`).
- **Custom `.ttf` Font Support:** Configured out of the box for `Google Sans Code` with automatic fallback to the watch system font.
- **AMOLED Always-On Display (AOD):** Automatically switches to pure black (`#000000`) with dimmed visor arcs, time, and date to save battery and prevent burn-in.
- **100% Offline & Privacy-Friendly:** Zero network permissions, zero trackers, and clean sensor listener cleanup on destroy.
- **Zepp OS 2026 Ready:** Uses Manifest `v3` (`configVersion: "v3"`), explicit `en-US` localization, `show_level` state separation, and all eight Amazfit Active 2 (Round) `deviceSource` IDs.

---

## Compatibility

| Spec | Details |
| --- | --- |
| **Target Device** | Amazfit Active 2 (Round) — all standard & NFC revisions |
| **Display** | 466 × 466 px Round AMOLED (`designWidth: 466`) |
| **Preview Icon** | 314 × 314 px PNG (`icon.png`) |
| **Zepp OS API** | Compatible `3.0.0` / Target `4.2.0+` (Zepp OS 4.x / 5.x) |
| **Manifest** | `configVersion: "v3"` (`appType: "watchface"`) |

---

## Project Structure

```text
.
├── app.json
├── assets/
│   ├── 466x466-amazfit-active-2-round/
│   │   ├── icon.png                     # 314x314 circular watch face preview
│   │   └── fonts/
│   │       └── GoogleSansCode.ttf       # Single custom TTF font
│   └── raw/
│       └── config.json                  # Quotes, colors, badge, font & layout config
├── watchface/
│   ├── config-loader.js                 # Offline UTF-8 JSON reader & hex color parser
│   └── index.js                         # Main WatchFace UI, sensors & AOD logic
├── README.md
└── SETUP.md                             # Detailed config.json customization guide
```

---

## Prerequisites

- **Node.js** (LTS / v18+) and **npm**
- **Zeus CLI** (`@zeppos/zeus-cli`)
- **Zepp App** on Android or iOS with Developer Mode enabled

Install or update Zeus CLI and sync device definitions:

```bash
npm install -g @zeppos/zeus-cli@latest
zeus cache update
```

---

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/mskian/zepp-doomsday-watchface.git
cd zepp-doomsday-watchface
```

### 2. Add Required Assets

1. **Preview Icon (`icon.png`):** Place a circular `314 × 314 px` transparent PNG at:
   ```text
   assets/466x466-amazfit-active-2-round/icon.png
   ```
2. **Custom Font (`GoogleSansCode.ttf`):** Download [Google Sans Code](https://fonts.google.com/specimen/Google+Sans+Code), rename the `.ttf` file to `GoogleSansCode.ttf`, and place it at:
   ```text
   assets/466x466-amazfit-active-2-round/fonts/GoogleSansCode.ttf
   ```
   *(If you prefer the watch's built-in system font, set `"font": ""` in `assets/raw/config.json`.)*

### 3. Customize Quotes & Theme

Edit `assets/raw/config.json` to change quotes, rotation frequency, badge text, or hex colors. See **[SETUP.md](./SETUP.md)** for the full configuration reference and ready-made color presets.

### 4. Preview & Install on Amazfit Active 2

Run the simulator or generate a QR code for direct watch sideloading:

```bash
# Test in the Zepp OS Simulator
zeus dev

# Generate QR code to install directly on your watch
zeus preview

# Build release .zab package (outputs to dist/)
zeus build
```

#### Sideloading via Zepp App Developer Mode

1. Open the **Zepp App** on your phone.
2. Go to **Profile → Settings → About** and tap the **Zepp logo 7 times** to unlock Developer Mode.
3. Go to **Profile → Amazfit Active 2 → Developer Mode → Scan**.
4. Scan the QR code generated by `zeus preview`.

---

## Updating Quotes or Colors Later

Because Zepp OS watch faces run offline without direct internet fetch access:

1. Edit `assets/raw/config.json`.
2. Run `zeus preview` and scan the new QR code in the Zepp App.

---

## Packaging Notes (Zepp Store)

- For personal sideloading via `zeus preview`, the default numeric `appId` in `app.json` works as-is.
- Before submitting a `dist/*.zab` build to the Zepp Open Platform Console, replace `appId` in `app.json` with your assigned Console App ID and prepare a `466 × 466 px` circular store preview PNG outside `assets/`.

---

## License

This project is licensed under the **MIT License**. Custom fonts bundled by the user (such as Google Sans Code) remain subject to their respective open font licenses.
