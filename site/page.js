const $ = id => document.getElementById(id);
const make = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children); return node; };

/* Format planner: plans.json holds what the app itself answered for each choice. */
const plans = await (await fetch("plans.json")).json();
const names = { mp4: "MP4", mkv: "MKV", webm: "WebM", mov: "MOV", original: "Original", mp3: "MP3", m4a: "M4A", aac: "AAC", opus: "Opus", flac: "FLAC", wav: "WAV" };
const kinds = { video: ["mp4", "mkv", "webm", "mov"], audio: ["original", "mp3", "m4a", "aac", "opus", "flac", "wav"] };
const qualityName = q => q === "2160" ? "4K" : q === "original" ? "Original" : +q > 400 ? q + "p" : q + " kbps";
const chosen = { kind: "video", format: "mp4", quality: "2160" };

function options(where, name, values, label) {
  $(where).querySelectorAll(".pick").forEach(old => old.remove());
  for (const value of values) {
    const input = make("input", { type: "radio", name, value, checked: chosen[name] === value });
    input.addEventListener("change", () => { chosen[name] = value; refresh(name); $(where).querySelector(`[value="${value}"]`)?.focus({ preventScroll: true }); });
    $(where).append(make("label", { className: "pick" }, input, make("span", { textContent: label(value) })));
  }
}

const copied = '<svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path d="M8 20h104" vector-effect="non-scaling-stroke"/></svg>';
const converted = '<svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path d="M8 20h18l10-14 14 28 14-28 14 28 10-14h24" vector-effect="non-scaling-stroke"/></svg>';

function track(what, from, to, changed) {
  const reel = ([name, detail]) => make("div", { className: "reel" }, make("b", { textContent: name }), make("small", { textContent: detail }));
  const row = make("div", { className: "track" + (changed ? " changed" : "") }, reel(from));
  row.insertAdjacentHTML("beforeend", changed ? converted : copied);
  row.append(reel(to));
  row.setAttribute("role", "img");
  row.setAttribute("aria-label", `${what}: ${from.join(", ")} ${changed ? "is converted to" : "is copied as"} ${to.join(", ")}`);
  return row;
}

function refresh(changed) {
  const formats = kinds[chosen.kind];
  if (!formats.includes(chosen.format)) chosen.format = formats[0];
  const offers = plans.filter(p => p.format === chosen.format);
  // "Original" only makes sense where the source has this format. Otherwise the app starts at a bitrate.
  const qualities = offers.filter(p => !(p.quality === "original" && p.converts && offers.length > 1)).map(p => p.quality);
  if (!qualities.includes(chosen.quality) || (changed === "format" && chosen.kind === "audio")) chosen.quality = qualities.includes("192") && !qualities.includes("original") ? "192" : qualities[0];
  if (changed !== "format" && changed !== "quality") { options("pick-kind", "kind", ["video", "audio"], k => k === "video" ? "Video" : "Audio"); options("pick-format", "format", formats, f => names[f]); }
  if (changed !== "quality") options("pick-quality", "quality", qualities, q => chosen.format === "flac" || chosen.format === "wav" ? "Lossless file" : qualityName(q));

  const plan = offers.find(p => p.quality === chosen.quality);
  const rows = [];
  if (chosen.kind === "video") {
    const [size, video, sound] = plan.from, [, outSize, outVideo, outSound] = plan.to;
    rows.push(track("Picture", [video, size], [outVideo, outSize], video !== outVideo));
    rows.push(track("Sound", [sound, "Sound"], [sound.startsWith(outSound) ? sound : outSound, "Sound"], !sound.startsWith(outSound)));
  } else {
    const codec = chosen.format === "m4a" ? "AAC" : names[chosen.format];
    rows.push(track("Sound", [plan.from[0], "Sound"], plan.converts ? [`${codec}${/kbps/.test(plan.to[1]) ? " " + plan.to[1] : ""}`, /kbps/.test(plan.to[1]) ? "Sound" : "Lossless file"] : [plan.from[0], "Sound"], plan.converts));
  }
  $("tracks").replaceChildren(...rows);
  $("verdict").textContent = (plan.converts ? "Converted" : "Original quality") + (plan.size ? `, about ${plan.size}` : ", size known once converted");
  $("note").textContent = plan.note || (plan.converts ? "Converting takes a little longer and cannot add quality." : "Copied exactly as the source has it. Nothing is lost.");
}
refresh();

/* Queue: a small model of the real one. */
const jobs = [
  { title: "Big Buck Bunny", as: "MP4, 4K", image: "bunny", total: 698.4, done: 211, rate: 9.2 },
  { title: "Sintel", as: "MP4, 1152p", image: "sintel", total: 179.8, done: 32, rate: 5.1 },
  { title: "Tears of Steel", as: "MP3, 192 kbps", image: "tears", total: 16.8, done: 16.8, rate: 0 }
];
const pauseIcon = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1h3.4v12H2zM8.6 1H12v12H8.6z"/></svg>';
const playIcon = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1l10 6-10 6z"/></svg>';
const againIcon = '<svg viewBox="0 0 14 14" aria-hidden="true"><path class="line" d="M12 7a5 5 0 1 1-1.6-3.7L12 4.6M12 1.4v3.2H8.8"/></svg>';
for (const job of jobs) {
  job.running = job.done < job.total;
  job.bar = make("i"); job.text = make("span"); job.percent = make("b");
  job.button = make("button", { type: "button" });
  job.button.addEventListener("click", () => { if (job.done >= job.total) Object.assign(job, { done: 0, rate: 4.4 }); job.running = !job.running; draw(); });
  job.node = make("li", { className: "job" }, make("img", { src: `img/${job.image}.webp`, alt: "", width: 254, height: 142 }),
    make("div", {}, make("h3", {}, job.title, make("small", { textContent: job.as })), make("div", { className: "rail" }, job.bar), make("div", { className: "state" }, job.text, job.percent)), job.button);
  $("jobs").append(job.node);
}
const left = s => s >= 60 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")} left` : `${Math.ceil(s)}s left`;

function draw() {
  for (const job of jobs) {
    const finished = job.done >= job.total, now = job.rate * (0.92 + 0.08 * Math.sin(performance.now() / 900 + job.total));
    job.node.classList.toggle("done", finished);
    job.bar.style.transform = `scaleX(${job.done / job.total})`;
    job.text.textContent = finished ? `Saved, ${job.total} MB` : job.running ? `${job.done.toFixed(1)} of ${job.total} MB, ${now.toFixed(1)} MB/s, ${left((job.total - job.done) / job.rate)}` : `Paused at ${job.done.toFixed(1)} of ${job.total} MB`;
    job.percent.textContent = finished ? "" : Math.floor(job.done / job.total * 100) + "%";
    const label = (finished ? "Download again: " : job.running ? "Pause " : "Resume ") + job.title;
    if (job.button.ariaLabel !== label) { job.button.ariaLabel = job.button.title = label; job.button.innerHTML = finished ? againIcon : job.running ? pauseIcon : playIcon; }
  }
  const running = jobs.filter(j => j.running), waiting = jobs.some(j => j.done < j.total);
  $("speed").textContent = running.length ? `${running.length} downloading, ${running.reduce((sum, j) => sum + j.rate, 0).toFixed(1)} MB/s` : waiting ? "Paused" : "All done";
  $("pause-all").textContent = running.length ? "Pause all" : "Resume all";
  $("pause-all").disabled = !waiting;
}
$("pause-all").addEventListener("click", () => { const stop = jobs.some(j => j.running); for (const job of jobs) job.running = !stop && job.done < job.total; draw(); });
$("close").addEventListener("click", () => { for (const job of jobs) job.running = false; $("app").classList.add("gone"); $("closed").hidden = false; $("reopen").focus({ preventScroll: true }); draw(); });
$("reopen").addEventListener("click", () => { $("app").classList.remove("gone"); $("closed").hidden = true; draw(); $("pause-all").focus({ preventScroll: true }); });

let visible = false;
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe($("demo"));
setInterval(() => {
  if (!visible || document.hidden) return;
  for (const job of jobs) if (job.running && (job.done = Math.min(job.total, job.done + job.rate / 4)) >= job.total) job.running = false;
  draw();
}, 250);
draw();
