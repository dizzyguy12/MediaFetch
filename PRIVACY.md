# Privacy Policy

_Last updated: August 30, 2026_

MediaFetch is a Windows desktop application for downloading media through bundled command-line tools such as yt-dlp and FFmpeg.

This document describes the data handled by the application itself. It does not replace the privacy policies of websites or services that you access through MediaFetch.

## Data stored locally

MediaFetch may store the following data on your computer:

- application settings
- download history
- source URLs associated with download history
- output file paths
- selected format and quality
- timestamps and download status
- troubleshooting logs
- optional locally updated media tools

Application data is normally stored under:

```text
%LOCALAPPDATA%\MediaFetch
```

Downloaded media is stored in the folder selected by the user.

## Browser cookies

MediaFetch can optionally instruct yt-dlp to use cookies from a supported browser for content that the user can already access while signed in.

MediaFetch is designed to store only the selected browser name for this feature. Cookie values are read by yt-dlp from the browser's own cookie store when needed.

Users should only use browser-cookie integration with accounts and content they are authorized to access.

## Network requests

When you analyze or download a URL, yt-dlp and the relevant website or service communicate over the network as required to retrieve metadata or media.

Those third-party services may receive information normally included in internet requests, such as IP address, request headers, account/session information when browser cookies are used, and the requested media URL.

MediaFetch does not control how those third-party services process data.

## Logs

MediaFetch keeps local logs for troubleshooting.

The application is designed to redact URL query parameters that appear to contain tokens or signatures before writing them to logs. Logs should still be reviewed before being shared publicly because they may contain URLs, file paths, error messages, or other environment-specific information.

## Tool updates

If the user chooses the optional tool-update feature, MediaFetch may contact the upstream source used to retrieve a newer yt-dlp binary and related verification information.

Tool updates are optional and separate from normal application startup.

## Deleting local MediaFetch data

MediaFetch application data can be removed from:

```text
%LOCALAPPDATA%\MediaFetch
```

Deleting this folder can remove settings, history, logs, and optional tool updates. It does not remove media files that you downloaded to other folders.

## Third-party software and services

MediaFetch uses third-party software including yt-dlp, FFmpeg/FFprobe, and .NET. It can also interact with third-party websites supplied by the user.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for bundled software licensing information.

## Changes

This policy may be updated when MediaFetch changes how it handles data. Changes should be published with the corresponding repository or release.
