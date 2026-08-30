# MediaFetch 1.0.0

First public MediaFetch release.

## Highlights

- Windows desktop media downloader built around yt-dlp and FFmpeg.
- Analyze links before downloading.
- YouTube, YouTube Shorts, TikTok, Instagram, and other yt-dlp-supported sites.
- Best available video + audio downloads.
- Video-only downloads.
- Best-original-audio downloads.
- MP3 conversion at selectable bitrates.
- Resolution selection based on formats actually reported by the source.
- Playlist support.
- Subtitle download and language selection.
- Thumbnail saving.
- Metadata and chapter embedding.
- Browser-cookie integration for content the user is authorized to access.
- Advanced yt-dlp format selection.
- Multiple-URL downloads.
- Persistent local history.
- Optional verified yt-dlp updater.
- Self-contained .NET 8 Windows x64 build.
- yt-dlp, FFmpeg, and FFprobe bundled with the installer.

## Release asset

Upload:

```text
MediaFetch-Setup.exe
```

The SHA-256 value for the installer included with this package is recorded in `SHA256SUMS.txt`.

## Important

MediaFetch is intended for content you own or otherwise have permission or a legal right to download.

The application does not implement DRM circumvention.

The installer contains third-party GPL/MIT-licensed components. Keep `THIRD_PARTY_NOTICES.md` and the bundled license files with distributions.

If the installer is unsigned, Windows SmartScreen may display a warning. Authenticode signing is recommended before calling a release fully production-ready.
