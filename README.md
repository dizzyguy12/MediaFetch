<p align="center">
  <a href="https://dizzyguy12.github.io/MediaFetch/"><img src=".github/media/banner.webp" width="1280" alt="Paste a link. Keep the file. MediaFetch, a free video and audio downloader for Windows."></a>
</p>

<p align="center">
  <a href="https://github.com/dizzyguy12/MediaFetch/releases/latest/download/MediaFetch-Setup.exe"><b>Download for Windows</b></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;<a href="https://dizzyguy12.github.io/MediaFetch/">Website</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;<a href="https://github.com/dizzyguy12/MediaFetch/releases">What is new</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;<a href="https://github.com/dizzyguy12/MediaFetch/issues/new/choose">Report a problem</a>
</p>

<p align="center">
  <a href="https://github.com/dizzyguy12/MediaFetch/releases/latest"><img src="https://img.shields.io/github/v/release/dizzyguy12/MediaFetch?label=version&color=a53d0c" alt="Latest version"></a>
  <img src="https://img.shields.io/badge/Windows-10%20and%2011%2C%2064--bit-1e0f06" alt="Windows 10 and 11, 64-bit">
  <img src="https://img.shields.io/badge/price-free-1e0f06" alt="Free">
</p>

MediaFetch saves online video and audio to your PC. Its engine is [yt-dlp](https://github.com/yt-dlp/yt-dlp), so it works with YouTube, Vimeo, SoundCloud and [many other sites](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md), without a command line. No ads, no account, no tracking.

## Pick what you want, see what you get

<img src=".github/media/choose.webp" width="1000" alt="A link is pasted. MediaFetch shows the film with its qualities and sizes, switches between video and audio, and starts the download.">

Every quality the source really has is listed with its size. The line above the Download button compares the source with your file, so there are no surprises afterwards.

<sub>A real recording. Only the wait for the site is shortened.</sub>

## Copied or converted? It tells you first

Not every video fits every format. If it fits, MediaFetch copies it untouched. If it has to be converted, which takes longer and can never add quality, it says so before you start.

<img src=".github/media/compare.webp" width="1000" alt="The same film in 4K. As MP4, picture and sound are copied, about 698.4 MB. As MOV, the picture is converted from AV1 to H.264.">

The same film on YouTube, and what each choice does to it:

| You choose | Picture | Sound | What happens | Size |
| --- | --- | --- | --- | --- |
| MP4, 4K | AV1 | AAC | copied | 698.4 MB |
| MP4, 1080p | H.264 | AAC | copied, plays nearly everywhere | 574.8 MB |
| MKV, 1080p | AV1 | AAC | copied, far smaller, needs a newer player | 159 MB |
| MOV, 4K | AV1 to H.264 | AAC | picture converted | known afterwards |
| Original audio | | AAC, 388 kbps | copied | 29.3 MB |
| MP3, 320 kbps | | AAC to MP3 | converted, not better than the original | 24.2 MB |

<sub>The app's own answers for Big Buck Bunny, recorded on 1 January 2027. More in [MP4, MKV, WebM or MOV?](https://dizzyguy12.github.io/MediaFetch/guides/which-format.html)</sub>

## Close it halfway, carry on tomorrow

<img src=".github/media/resume.webp" width="1000" alt="Three downloads are running. One is paused, MediaFetch is closed and opened again, and all three continue from where they were.">

Downloads run side by side. Pause, resume or retry each one. What is already on your disk stays there, even if you close MediaFetch or restart the PC.

## Also inside

- **Eleven formats.** MP4, MKV, WebM and MOV. Original audio, MP3, M4A, AAC, Opus, FLAC and WAV.
- **Lists and playlists.** Paste many links, or tick the items you want from a playlist or channel.
- **Subtitles, covers and chapters**, saved with the file when the source has them.
- **Searchable history**, and a warning before you download something twice.
- **Updates that can be undone.** A new version is verified first, and the old one comes back if the new one does not start.
- **Private by design.** What it connects to fits in [one small table](PRIVACY.md).

## Install

1. Download **[MediaFetch-Setup.exe](https://github.com/dizzyguy12/MediaFetch/releases/latest/download/MediaFetch-Setup.exe)** and open it.
2. Windows may say it protected your PC, because the installer does not have a paid signature yet. Choose **More info**, then **Run anyway**.
3. Press **Install**. It takes about a minute and needs no administrator rights.

It needs 64-bit Windows 10 (1903 or later) or 11 and about 400 MB. An older MediaFetch is updated, and your settings and history stay.

<details>
<summary>Check that your download is genuine</summary>

Run this in PowerShell and compare the result with the SHA-256 shown next to the file on the [release page](https://github.com/dizzyguy12/MediaFetch/releases/latest):

```powershell
(Get-FileHash .\MediaFetch-Setup.exe).Hash
```

</details>

## Good to know

- **The source code is not public.** This repository holds the website, the documents and the installers. The tools inside, yt-dlp and FFmpeg, are open source and [credited here](THIRD_PARTY_NOTICES.md).
- **YouTube sometimes asks for a sign-in.** [What that message means and what helps](https://dizzyguy12.github.io/MediaFetch/guides/not-a-bot.html).
- **It does not break DRM** or open anything your own account cannot open. Download only what you own or are allowed to keep.

Something wrong or missing? [Tell us](https://github.com/dizzyguy12/MediaFetch/issues/new/choose). If MediaFetch is useful to you, a star helps others find it.

<sub>[Privacy](PRIVACY.md) | [Security](SECURITY.md) | [Contributing](CONTRIBUTING.md) | [Licence](LICENSE) | Films shown, © Blender Foundation: Big Buck Bunny ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)), Cosmos Laundromat and Spring ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). MediaFetch is not affiliated with Blender, yt-dlp or any site it downloads from.</sub>
