# MediaFetch

**MediaFetch** is a Windows desktop app for downloading media from supported links with control over format, quality, subtitles, metadata, playlists, and advanced yt-dlp options.

It is built around **yt-dlp** and **FFmpeg**, with the required tools bundled in the installer so there is no first-run tool download.

> MediaFetch is intended for content you own or otherwise have permission or a legal right to download. It does not implement DRM circumvention and is not affiliated with YouTube, TikTok, Instagram, or their parent companies.

## Features

- Paste one link or multiple links at once.
- Supports YouTube, YouTube Shorts, TikTok, Instagram, and other sites supported by yt-dlp.
- Analyze a link before downloading.
- Choose the actual resolutions available from the source.
- Download best video + best audio.
- Download video only.
- Download the best original audio stream without re-encoding.
- Convert audio to MP3 at 128, 192, 256, or 320 kbps.
- Download playlists when explicitly enabled.
- Download real or auto-generated subtitles when available.
- Save thumbnails.
- Embed metadata and chapters.
- Use browser cookies for media your browser account can access.
- Advanced format selection with raw yt-dlp format expressions.
- Configurable filename template, retry count, and parallel fragments.
- Persistent local download history.
- Optional yt-dlp tool updater with verification and rollback.

## Output modes

| Mode | Behavior |
| --- | --- |
| **MP4 — Video + Audio** | Downloads the selected/best video and audio streams and merges them without re-encoding when possible. |
| **Video Only — No Audio** | Keeps the source video stream without an audio track. |
| **Audio — Best Original** | Keeps the best source audio stream in its original codec. |
| **MP3 — Audio** | Re-encodes audio to MP3 at the chosen bitrate. |

For maximum audio fidelity, use **Audio — Best Original** instead of MP3.

## Installation

1. Open the repository's **Releases** page.
2. Download `MediaFetch-Setup.exe`.
3. Run the installer.
4. Launch **MediaFetch** from the Start menu.

The current installer is designed for Windows x64 and includes the self-contained .NET runtime, yt-dlp, FFmpeg, and FFprobe.

Windows SmartScreen may warn about builds that have not yet been Authenticode signed.

## Basic usage

1. Copy a supported media link.
2. Paste it into MediaFetch.
3. Click **Analyze**.
4. Choose your format and quality.
5. Choose the download location.
6. Click **Download**.

For multiple downloads, place one URL per line.

## Browser cookies

MediaFetch can ask yt-dlp to use a supported browser's cookies for content you can already access while signed in.

MediaFetch stores the selected **browser name**, not the cookie values themselves. The browser cookie store is read by yt-dlp when the download runs.

Do not use this feature to access content you are not authorized to access.

## History and local data

MediaFetch stores local application data under:

```text
%LOCALAPPDATA%\MediaFetch
```

This can include:

- settings
- download history
- logs
- optional updated media tools

Logs are intended for troubleshooting. Sensitive-looking URL query parameters are redacted before logging.

Downloaded files are stored wherever you choose, with Windows Downloads used as the normal default.

## Updating yt-dlp

The optional **Update Tools** feature can update yt-dlp without replacing the installed MediaFetch application.

Updated tools are stored under:

```text
%LOCALAPPDATA%\MediaFetch\Tools
```

The updater verifies the downloaded binary, checks that it runs, and rolls back if replacement fails.

## Building from source

Development requirements:

- Windows
- .NET 8 SDK
- Inno Setup 6 for installer builds

The source project includes build and verification scripts. Typical release commands are:

```powershell
.\prepare-tools.ps1
.\build-release.ps1
```

The installer build produces:

```text
release\
    MediaFetch-win-x64\
    MediaFetch-Setup.exe
    SHA256SUMS.txt
```

Use the repository's own scripts and documentation as the source of truth for the exact build pipeline in the checked-out version.

## Testing

The project includes automated tests for application behavior and release payload validation. Tests may interact with real supported media services, so availability can change independently of MediaFetch.

Run the repository's test scripts before publishing a release.

## Security

Please read [SECURITY.md](SECURITY.md) before reporting a vulnerability.

## Privacy

Please read [PRIVACY.md](PRIVACY.md) for details about local history, logs, browser-cookie integration, and third-party network requests.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MediaFetch is licensed under the [MIT License](LICENSE).

The installer also contains third-party software under separate licenses, including yt-dlp, FFmpeg/FFprobe, and the .NET runtime. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Legal / acceptable use

MediaFetch is a general-purpose download interface. You are responsible for making sure your use complies with applicable law, copyright rules, and the terms that apply to the source service and content.

Do not use MediaFetch to bypass DRM, paid-content access controls, authentication you are not authorized to use, or other technical protections.
