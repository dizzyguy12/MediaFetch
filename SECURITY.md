# Security

Only the [latest version](https://github.com/dizzyguy12/MediaFetch/releases/latest) gets security fixes.

## Report a problem

Please do not put details of a vulnerability in a public issue. If this page offers **Report a vulnerability**, use it. If not, open an issue that only asks for a private way to contact the maintainer.

Say which version you use, what can go wrong, and how to reproduce it. Leave out cookies, tokens and private links.

Most useful are problems with updates, the installer, file names and paths, arguments passed to yt-dlp or FFmpeg, and anything that exposes a sign-in.

## How updates are protected

MediaFetch downloads updates over HTTPS from this repository's releases only, and compares them with the SHA-256 checksum GitHub publishes for the file. That catches a damaged or swapped download. It would not catch someone who had taken over this repository, because the installer does not carry a code-signing certificate yet.

## Downloaded files

A finished download is not proof that a file is safe. Be careful with anything from a source you do not trust.
