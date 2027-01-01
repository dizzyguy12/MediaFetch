# MediaFetch

Paste a link. Keep the file. MediaFetch is a free Windows download manager for online video and audio.

**[Website and download](https://dizzyguy12.github.io/MediaFetch/)** | [All versions](https://github.com/dizzyguy12/MediaFetch/releases) | [Report a problem](https://github.com/dizzyguy12/MediaFetch/issues/new/choose)

![MediaFetch with a video analysed and ready to download](site/img/new-small.webp)

- Shows the source and the resulting file before anything downloads, and says when something has to be converted.
- Video as MP4, MKV, WebM or MOV, in every resolution the source has. Audio as the original, MP3, M4A, AAC, Opus, FLAC or WAV.
- A queue with pause, resume and retry that survives a restart, for single links, lists and playlists.
- Searchable history, and a warning before you download something twice.
- Works with the sites [yt-dlp](https://github.com/yt-dlp/yt-dlp) supports.
- Updates itself when you agree, after checking the download, and goes back to the old version if the new one does not start.

## Install

Download [MediaFetch-Setup.exe](https://github.com/dizzyguy12/MediaFetch/releases/latest/download/MediaFetch-Setup.exe) and open it. It needs 64-bit Windows 10 (1903 or later) or 11 and no administrator rights.

The installer is not signed yet, so Windows may warn you. Choose **More info**, then **Run anyway**. Every release lists the SHA-256 checksum to compare with.

## This repository

It holds the website, the documents and the published installers. The source code of the app is not public.

The website is in `site/`. `node build.mjs --serve` shows it on your own computer, with version and changelog taken from the latest release. Pushing to `main` puts it online, and so does every new release.

## Fair use

Download only what you own or are allowed to keep, and respect the terms of the site it comes from. MediaFetch does not break DRM or other access restrictions, and it is not affiliated with any site it downloads from.

[Privacy](PRIVACY.md) | [Security](SECURITY.md) | [Licence](LICENSE) | [Third-party software](THIRD_PARTY_NOTICES.md)
