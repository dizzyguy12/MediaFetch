// Builds the website into dist/. Version, size, checksum and changelog come from the latest published release,
// so publishing one updates the site without anyone editing it.
//   node build.mjs            build
//   node build.mjs --serve    build, then show it on http://localhost:8080/
import { cp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const repo = "dizzyguy12/MediaFetch", setupName = "MediaFetch-Setup.exe";
const headers = { "User-Agent": "MediaFetch-site", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
const release = await response.json();
const setup = release.assets.find(a => a.name === setupName);
if (!setup?.digest?.startsWith("sha256:")) throw new Error("The latest release has no installer with a checksum.");
const version = release.tag_name.replace(/^v/, "");

const escape = text => text.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const inline = text => escape(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
const date = iso => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Every release carries the complete changelog as a file, except 1.0.0, which only has its own notes.
const full = release.assets.find(a => a.name === "CHANGELOG.md");
const log = (full ? await (await fetch(full.browser_download_url)).text() : `## ${version} - ${release.published_at.slice(0, 10)}\n${release.body}`).replaceAll("\r\n", "\n");
const entries = [...log.matchAll(/^## (\d+\.\d+\.\d+) - (\d{4}-\d\d-\d\d)\n([\s\S]*?)(?=^## \d|$(?![\s\S]))/gm)];
if (!entries.length) throw new Error("The changelog has no versions.");
const changelog = entries.map(([, v, day, body], i) =>
  `<details${i ? "" : " open"}><summary>${v}<time datetime="${day}">${date(day)}</time></summary><ul>${body.trim().split("\n").filter(l => l.startsWith("- ")).map(l => `<li>${inline(l.slice(2))}</li>`).join("")}</ul></details>`).join("\n");

const values = { version, changelog, size: `${Math.round(setup.size / 2 ** 20)} MB`, sha: setup.digest.slice(7).toUpperCase(),
  download: `https://github.com/${repo}/releases/latest/download/${setupName}` };
await rm("dist", { recursive: true, force: true });
await cp("site", "dist", { recursive: true });
const page = (await readFile("site/index.html", "utf8")).replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] ?? (() => { throw new Error("Unknown placeholder " + key); })());
await writeFile("dist/index.html", page);
await writeFile("dist/latest.json", JSON.stringify({ version, size: setup.size, sha256: setup.digest.slice(7) }));
console.log(`Built for version ${version}.`);

if (process.argv.includes("--serve")) {
  const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".ttf": "font/ttf" };
  createServer(async (request, answer) => {
    const path = normalize(decodeURIComponent(new URL(request.url, "http://x").pathname)).replace(/^[\\/]+/, "") || "index.html";
    try { answer.writeHead(200, { "Content-Type": types[extname(path)] ?? "application/octet-stream" }).end(await readFile(join("dist", path))); }
    catch { answer.writeHead(404).end("Not found"); }
  }).listen(8080, "127.0.0.1", () => console.log("http://localhost:8080/"));
}
