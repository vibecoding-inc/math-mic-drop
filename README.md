# Math Mic Drop 🎤⬇️

A browser extension that replaces mathematical QED symbols with a mic drop emoji, because ending a proof deserves style!

## What it does

This extension automatically replaces the following symbols with 🎤⬇️:
- `∎` (U+220E) - End of proof symbol
- `■` (U+25A0) - Black square
- `□` (U+25A1) - White square

It works dynamically on pages with constantly updating content like ChatGPT and Google Gemini!

## Installation

### Chrome/Edge/Brave

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked"
5. Select the folder containing this extension
6. The extension is now active! 🎉

### Firefox

1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Navigate to the extension folder and select the `manifest.json` file
5. The extension is now active! 🎉

## Testing

Open the included `test.html` file in your browser after installing the extension to see it in action!

## How it works

- **Content Script**: Runs on all web pages and replaces QED symbols
- **MutationObserver**: Monitors the page for dynamic changes (perfect for AI chat interfaces)
- **Lightweight**: No permissions required, no data collection

## Development

The extension consists of:
- `manifest.json` - Extension configuration
- `content.js` - Main script that performs symbol replacement
- `icon*.png` - Extension icons in various sizes

## License

MIT License - Feel free to use and modify!