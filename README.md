# Time Keeper Chrome Extension

A sleek, **floating window** Chrome extension with three essential time tools: live clock, stopwatch, and countdown timer. The extension opens as a draggable window that you can position anywhere on your screen!

## Features

🪟 **Floating Window**
- Opens as a separate draggable window (not a popup)
- Compact size: ~220x140px (approximately 5.8cm x 3.7cm)
- Drag it anywhere on your screen
- Always accessible while browsing

🕐 **Current Time**
- Live updating clock (HH:MM:SS format)
- Current date display
- Beautiful gradient animation

⏱️ **Stopwatch**
- Precise timing with millisecond accuracy
- Start/Pause/Reset controls
- Automatic lap recording on pause
- Manual lap recording with 'L' key

⏲️ **Countdown Timer**
- Set custom hours, minutes, and seconds
- Visual progress bar
- Pause and resume functionality
- Audio notification when finished
- Desktop notification support

🎨 **Design**
- Ultra-compact interface optimized for small window
- Tab-based navigation for easy switching
- Retro-futuristic aesthetic
- Dark theme with cyan and purple accents
- Animated gradient background

## Installation

1. **Download ALL extension files** to a folder on your computer:
   - manifest.json
   - background.js (NEW!)
   - popup.html
   - popup.js
   - styles.css
   - icon16.png
   - icon48.png
   - icon128.png

2. **Unzip if needed**

3. **Load the extension in Chrome**:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the folder containing ALL your extension files
   - The extension icon will appear in your Chrome toolbar

## Usage

### Opening the Extension
**Click the extension icon** - A small, draggable window will appear on your screen!

### Moving the Window
- **Click and drag** the window title bar to move it anywhere
- Position it in a corner or wherever you prefer
- It stays on top until you close it

### Navigation
Use the **three tabs** at the top to switch between:
- 🕐 **CLOCK** - Current time and date
- ⏱️ **STOPWATCH** - Timing with lap recording
- ⏲️ **TIMER** - Countdown timer

### Stopwatch Controls
- **START**: Begin the stopwatch
- **PAUSE**: Pause and automatically record a lap
- **RESET**: Reset to zero and clear all laps

### Timer Controls
1. Set your desired time using the hour, minute, and second inputs
2. Click **START TIMER**
3. **PAUSE**: Pause the countdown (can resume)
4. **RESET**: Return to setup screen

### Keyboard Shortcuts

**Stopwatch Tab:**
- **SPACE**: Start/Pause
- **R**: Reset
- **L**: Record a lap while running

**Timer Tab:**
- **SPACE**: Pause/Resume (when running)
- **R**: Reset

## Files Included

- `manifest.json` - Extension configuration
- `background.js` - Service worker that creates the floating window
- `popup.html` - Main interface structure
- `popup.js` - All functionality and logic
- `styles.css` - Compact styling optimized for small window
- `icon16.png`, `icon48.png`, `icon128.png` - Extension icons
- `README.md` - This file

## Technical Details

### Window Behavior
- Opens as a Chrome popup window (type: 'popup')
- Dimensions: 220px × 140px (approximately 5.8cm × 3.7cm)
- Multiple windows can be opened by clicking the icon multiple times
- Each window is independent and draggable
- Window stays open until manually closed

### Data Persistence
- Timer and stopwatch states persist as long as the window remains open
- Closing the window resets all timers and stopwatches
- Each new window starts fresh

## Customization

Edit the CSS variables in `styles.css` (lines 1-10) to change colors and effects.

To change the window size, edit `background.js`:
```javascript
const width = 220;  // Change this
const height = 140; // Change this
```

## Browser Compatibility

Works with Chrome and Chromium-based browsers (Edge, Brave, Opera, etc.) using Manifest V3.

## Permissions

- **storage** - For future features (currently minimal use)
- **notifications** (requested on first timer use) - For timer completion alerts

## Notes

- The floating window can be positioned anywhere on your screen
- It stays on top of regular browser tabs
- Multiple instances can run simultaneously
- Perfect for keeping track of time while working!

Enjoy your floating Time Keeper! ⏰✨
