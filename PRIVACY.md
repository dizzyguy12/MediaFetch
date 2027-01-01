# Privacy

_For MediaFetch 2.1.0 and later. Last changed on 1 January 2027._

MediaFetch has no account, no analytics and no advertising. Nothing about you or your downloads is sent to its maker.

## What it connects to

| To | When | What for |
| --- | --- | --- |
| The site a link belongs to, and the servers that site uses | When you look up or download a link, or check your sign-in | Information, pictures and the media itself. The site sees your IP address as it would in a browser, and your account if you choose to use a sign-in. |
| GitHub | Once a day, and when you press a check or update button | The newest version of MediaFetch and of yt-dlp, and the update itself if you agree to it. GitHub sees your IP address and that MediaFetch is asking. |

Both daily checks can be turned off in Settings. What those services do with requests is described in their own policies.

## What it keeps on your computer

In `%LOCALAPPDATA%\MediaFetch`:

- your settings
- the queue and the download history, including links, titles and file locations
- logs for solving problems. Tokens and signatures in links are removed, and cookies are never written to them. Links and file locations can still appear, so read a log before you share it.
- an updated yt-dlp, if you installed one
- an imported sign-in, if you added one

Downloads go to the folder you choose.

## Signing in

Signing in is optional. There are two ways:

- **A cookies.txt file.** MediaFetch keeps a copy that is encrypted for your Windows account. While a download needs it, a readable copy exists in a private temporary folder and is deleted afterwards. You can remove the sign-in in Settings, and uninstalling always removes it.
- **A browser.** Only the name of the browser is stored. Its cookies are read at the moment they are needed.

By default MediaFetch tries without your account first. Programs running under your Windows account could decrypt the stored sign-in, as they could read your browser's.

## Removing everything

Uninstall MediaFetch in Windows Settings and agree to remove settings and history, or delete `%LOCALAPPDATA%\MediaFetch`. Your downloads stay where they are.

## The website

The website is hosted by GitHub Pages, so GitHub sees your IP address. The page sets no cookies and loads nothing from anyone else.
