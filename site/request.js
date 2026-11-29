// Request page: the form opens a pre-filled GitHub issue (template request.yml), and the
// board lists the open requests from the GitHub API, most 👍 first. Nothing is posted from here.
(() => {
  const form = document.getElementById("rq-form");
  if (!form) return;
  const UI = JSON.parse(document.getElementById("rq-ui").textContent);
  const VN = window.VN || {};
  const esc = VN.esc || ((s) => String(s));
  const $ = (s) => form.querySelector(s);
  const name = $("[name=name]"), source = $("[name=source]"), use = $("[name=use]");
  const have = document.getElementById("rq-have"), err = document.getElementById("rq-err"), ok = document.getElementById("rq-ok");
  const srcLabel = $("[data-rq-src]");
  const kind = () => $("[name=kind]:checked").value;

  // ---------- Form ----------
  function setKind() {
    const k = kind();
    name.placeholder = UI.ph[k];
    srcLabel.innerHTML = esc(UI.src[k]);
    source.placeholder = UI.srcPh[k];
    source.required = k !== "icon";
    checkHave();
  }
  // Is it already in the library? Show up to four matches as links.
  function checkHave() {
    const q = name.value.trim();
    const hits = q.length >= 2 && VN.search && kind() !== "own" ? VN.search(q).slice(0, 4) : [];
    have.hidden = !hits.length;
    if (hits.length) have.innerHTML = `${esc(UI.have)} ${hits.map((it) => `<a class="chip" href="${VN.url(it)}">${esc(it.name)}</a>`).join("")}`;
  }
  form.addEventListener("change", (e) => { if (e.target.name === "kind") setKind(); });
  name.addEventListener("input", () => { checkHave(); err.hidden = true; });
  source.addEventListener("input", () => { err.hidden = true; });

  // ?name= and ?kind= fill the form, so "Request it" links elsewhere carry the search.
  const params = new URLSearchParams(location.search);
  const pk = params.get("kind");
  if (pk && UI.ph[pk]) $(`[name=kind][value=${pk}]`).checked = true;
  if (params.get("name")) name.value = params.get("name").slice(0, 80);
  setKind();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const k = kind(), n = name.value.trim(), s = source.value.trim();
    const fail = (msg, field) => { err.textContent = msg; err.hidden = false; field.focus(); };
    if (!n) return fail(UI.needName, name);
    if (source.required && !s) return fail(UI.needSrc, source);
    err.hidden = true;
    const q = new URLSearchParams({ template: "request.yml", title: `[Request] ${n}`, kind: UI.kinds[k], name: n });
    if (s) q.set("source", s);
    if (use.value.trim()) q.set("use", use.value.trim());
    const href = `https://github.com/${UI.repo.split("github.com/")[1]}/issues/new?${q}`;
    const w = window.open(href, "_blank");
    if (w) { w.opener = null; ok.textContent = UI.opened; ok.hidden = false; }
    else location.href = href;
  });

  // ---------- Board ----------
  const list = document.getElementById("rq-list"), shipped = document.getElementById("rq-shipped");
  const repo = UI.repo.split("github.com/")[1];
  const rtf = new Intl.RelativeTimeFormat(document.documentElement.lang, { numeric: "auto" });
  const ago = (d) => {
    const s = (new Date(d) - Date.now()) / 1000;
    for (const [u, n] of [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]])
      if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u);
    return rtf.format(0, "minute");
  };
  // A request is an issue labelled request or add-logo, or titled [Request] / [Add] (labels are
  // only applied when they exist in the repo).
  const isRequest = (i) => !i.pull_request && (i.labels.some((l) => ["request", "add-logo"].includes(l.name)) || /^\[(request|add)\]/i.test(i.title));
  const kindOf = (i) => (/startup/i.test(i.body || "") ? "own" : /icon or drawing|hình vẽ mới/i.test(i.body || "") ? "icon" : "brand");
  const title = (i) => i.title.replace(/^\[(request|add)\]\s*/i, "") || i.title;

  function row(i) {
    const v = i.reactions?.["+1"] || 0, c = i.comments;
    const meta = [UI.kindShort[kindOf(i)], ago(i.created_at), c ? (c === 1 ? UI.comments1 : UI.comments.replace("{n}", c)) : ""].filter(Boolean).join(" · ");
    return `<li><a class="rq-item" href="${esc(i.html_url)}"><span class="rq-votes${v ? " on" : ""}"><b>${v}</b><small>👍</small></span><span class="rq-body"><b>${esc(title(i))}</b><small>${esc(meta)}</small></span></a></li>`;
  }
  function draw(issues) {
    const reqs = issues.filter(isRequest);
    const open = reqs.filter((i) => i.state === "open").sort((a, b) => (b.reactions?.["+1"] || 0) - (a.reactions?.["+1"] || 0) || new Date(b.created_at) - new Date(a.created_at));
    const done = reqs.filter((i) => i.state === "closed" && i.state_reason === "completed").sort((a, b) => new Date(b.closed_at) - new Date(a.closed_at)).slice(0, 5);
    list.innerHTML = open.length ? open.slice(0, 12).map(row).join("") : `<li class="rq-empty">${esc(UI.empty)}</li>`;
    list.removeAttribute("aria-busy");
    if (done.length) {
      shipped.querySelector("ul").innerHTML = done.map((i) => `<li><a href="${esc(i.html_url)}">${esc(title(i))}</a><small>${esc(ago(i.closed_at))}</small></li>`).join("");
      shipped.hidden = false;
    }
  }
  function fail() {
    list.innerHTML = `<li class="rq-empty">${esc(UI.error)} <a href="${UI.repo}/issues?q=is%3Aissue+is%3Aopen+label%3Arequest">${esc(UI.errorLink)}</a></li>`;
    list.removeAttribute("aria-busy");
  }
  // Cached for 10 minutes: the API allows 60 unauthenticated calls an hour.
  const KEY = "vn-requests", TTL = 6e5;
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(KEY)); } catch {}
  if (cached && Date.now() - cached.at < TTL) draw(cached.issues);
  else fetch(`https://api.github.com/repos/${repo}/issues?state=all&per_page=100&sort=updated`, { headers: { accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((all) => {
      const issues = all.map(({ title, body, html_url, state, state_reason, labels, reactions, comments, created_at, closed_at, pull_request }) =>
        ({ title, body: (body || "").slice(0, 400), html_url, state, state_reason, labels: labels.map((l) => ({ name: l.name })), reactions: { "+1": reactions?.["+1"] || 0 }, comments, created_at, closed_at, pull_request: !!pull_request }));
      try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), issues })); } catch {}
      draw(issues);
    })
    .catch(() => (cached ? draw(cached.issues) : fail()));
})();
