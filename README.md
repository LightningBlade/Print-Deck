# Print Desk

An all-in-one printing workstation for Windows. Print PDFs, Word files and pictures, write and edit documents, work with PDFs, and use a built-in calculator, all in one program that works offline.

## Features

**Print**
- Print PDF, Word (`.docx`) and picture files from one list, with a live preview
- Choose paper size (A4, Letter, Legal), direction, margins and black-and-white
- Print only chosen pages (for example `1-3, 5`)
- 2 or 4 pages per sheet, odd or even pages only (hand double-sided printing), last page first, turn pages

**Write**
- Word-style editor: headings, fonts, sizes, colours, highlight, lists, alignment, tables, pictures and page breaks
- Find and replace, live word count
- Open `.docx` or `.txt`, save as Word (`.docx`), print

**PDF tools**
- Merge PDFs or keep chosen pages
- Add page numbers
- Add a watermark
- Turn pages 90 degrees

**Calculator**
- Brackets and percentages (`200 + 10%` gives 220), keyboard support
- A running tape you can print

## Install

1. Go to the [Releases page](../../releases/latest).
2. Download **Print Desk Setup x.x.x.exe** and run it.
3. Windows may show a blue "Windows protected your PC" screen because the app is not code-signed. Click **More info**, then **Run anyway**.

## Updates

Print Desk updates itself. Each time it opens (and every few hours while it is running) it checks this repository's Releases for a newer version, downloads it in the background, and offers to restart. If you choose **Later**, the update installs when you close the app.

## Publishing a new version

1. Change the `"version"` number in `package.json` (for example `1.0.0` to `1.0.1`) and commit.
2. Go to **Releases**, then **Draft a new release**.
3. Type a new tag that matches the version with a `v` in front (for example `v1.0.1`), choose **Create new tag on publish**, then click **Publish release**.
4. GitHub Actions builds the Windows installer and attaches it to the release (about 5 minutes). Watch it under the **Actions** tab. Installed copies update after it finishes.

The tag must match `package.json`: version `1.0.1` needs tag `v1.0.1`.

## Build it yourself

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm start        # run the app
npm run dist     # build the installer into the dist folder
```

## Built with

[Electron](https://www.electronjs.org), [PDF.js](https://mozilla.github.io/pdf.js/), [pdf-lib](https://pdf-lib.js.org), [Mammoth](https://github.com/mwilliamson/mammoth.js) and [html-docx-js](https://github.com/evidenceprime/html-docx-js).

## License

MIT
