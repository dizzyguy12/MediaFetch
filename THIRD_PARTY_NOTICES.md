# Third-party notices

MediaFetch is distributed with the third-party components listed below. Each is
redistributed unmodified, exactly as published by its upstream project, and each
is verified against the publisher's own SHA-256 checksum at packaging time (see
`prepare-tools.ps1`).

Settings > Engine in the app shows the exact versions.

MediaFetch itself is MIT licensed (see `LICENSE`). It **invokes** the tools below
as separate processes and does not link against, statically include, or derive
from any of them. They are aggregated with MediaFetch on the installation medium;
each remains under its own licence.

---

## yt-dlp

* **Component:** `Tools/yt-dlp.exe`
* **Project:** <https://github.com/yt-dlp/yt-dlp>
* **Obtained from:** <https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe>
* **Licence:** The yt-dlp source is released into the public domain under the
  [Unlicense](https://unlicense.org/). The official Windows executable is a
  PyInstaller bundle that also contains third-party GPLv3+ components, and the
  combined executable is therefore distributed under the **GNU General Public
  License v3 or later**.
* **Licence text supplied with MediaFetch:** `Licenses/yt-dlp-LICENSE.txt`
* **Component licences:** <https://github.com/yt-dlp/yt-dlp/blob/master/THIRD_PARTY_LICENSES.txt>
* **Corresponding source:** <https://github.com/yt-dlp/yt-dlp> — the tagged
  release matching the bundled version contains the complete source.

## FFmpeg (ffmpeg.exe and ffprobe.exe)

* **Components:** `Tools/ffmpeg.exe`, `Tools/ffprobe.exe`
* **Project:** <https://ffmpeg.org/>
* **Build used:** the "release essentials" Windows build published by Gyan Doyle
  at <https://www.gyan.dev/ffmpeg/builds/>, which is one of the Windows builds
  linked from the official FFmpeg download page,
  <https://ffmpeg.org/download.html>.
* **Licence:** This build is configured with `--enable-gpl` and
  `--enable-version3`, so the binaries are distributed under the **GNU General
  Public License v3 or later**. Parts of FFmpeg are LGPL; the combined binary as
  configured here is GPLv3+.
* **Licence text supplied with MediaFetch:** `Licenses/FFmpeg-LICENSE.txt`
  (and `Licenses/FFmpeg-README.txt`, the build's own build/configuration notes)
* **Corresponding source:**
  * FFmpeg source: <https://ffmpeg.org/download.html#get-sources> and
    <https://git.ffmpeg.org/ffmpeg.git>
  * Build configuration and scripts for these Windows builds:
    <https://github.com/GyanD/codexffmpeg> and
    <https://www.gyan.dev/ffmpeg/builds/>

### Written offer for source code

The binaries above are redistributed unmodified. In accordance with GPLv3
section 6, the complete corresponding source code for the exact versions
distributed with this copy of MediaFetch is available from the upstream
locations listed above.

If those locations are unavailable to you, whoever distributed this copy of
MediaFetch to you is obliged to provide the corresponding source code on
request, for no more than the cost of physically performing the distribution.
Ask at <https://github.com/dizzyguy12/MediaFetch/issues>.

---

## .NET 8 runtime

* **Components:** the .NET runtime and WPF assemblies included by the
  self-contained publish (`hostfxr.dll`, `coreclr.dll`, `System.*.dll`,
  `PresentationFramework.dll`, and related files in the application folder).
* **Project:** <https://github.com/dotnet/runtime> and
  <https://github.com/dotnet/wpf>
* **Licence:** MIT — <https://github.com/dotnet/runtime/blob/main/LICENSE.TXT>
* **Copyright:** © .NET Foundation and Contributors

---

## Notes on what MediaFetch does not do

* It does not modify, patch or repackage any of the binaries above.
* It does not bundle unofficial or third-party rebuilds of yt-dlp or FFmpeg.
* It does not implement, include or enable any circumvention of digital rights
  management or of access controls on paid or protected content.

## On the website

* The typeface is Figtree, © 2022 The Figtree Project Authors, under the
  [SIL Open Font License 1.1](site/fonts/OFL.txt).
* Pictures from Big Buck Bunny, Sintel and Tears of Steel are © Blender
  Foundation, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
* Pictures in this repository also show Cosmos Laundromat and Spring, © Blender
  Foundation, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
