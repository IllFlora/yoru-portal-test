(() => {
  var __freeze = Object.freeze;
  var __defProp = Object.defineProperty;
  var __template = (cooked, raw2) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw2 || cooked.slice()) }));

  // src/lib.js
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
  var Raw = class {
    constructor(s) {
      this.s = s;
    }
    toString() {
      return this.s;
    }
  };
  var raw = (s) => new Raw(String(s));
  var part = (v) => v == null || v === false ? "" : v instanceof Raw ? v.s : Array.isArray(v) ? v.map(part).join("") : esc(v);
  function html(strings, ...vals) {
    let out = strings[0];
    for (let i = 0; i < vals.length; i++) out += part(vals[i]) + strings[i + 1];
    return new Raw(out);
  }
  function token(bytes = 18) {
    const a = crypto.getRandomValues(new Uint8Array(bytes));
    return btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function shortId() {
    const abc = "abcdefghjkmnpqrstuvwxyz23456789";
    const a = crypto.getRandomValues(new Uint8Array(8));
    return Array.from(a, (b) => abc[b % abc.length]).join("");
  }
  var DAY_START = 6 * 60;
  function nowMs(env) {
    if (env && env.DEV_NOW) {
      const t = Date.parse(env.DEV_NOW);
      if (!Number.isNaN(t)) return t;
    }
    return Date.now();
  }
  function jstNow(env) {
    const d = new Date(nowMs(env) + 9 * 36e5);
    let min = d.getUTCHours() * 60 + d.getUTCMinutes();
    let day = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    if (min < DAY_START) {
      day = new Date(day.getTime() - 864e5);
      min += 1440;
    }
    return { date: ymd(day), min };
  }
  var ymd = (d) => d.toISOString().slice(0, 10);
  function addDays(date, n) {
    return ymd(new Date(Date.parse(date + "T00:00:00Z") + n * 864e5));
  }
  var WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var WD_JA = { sun: "\u65E5", mon: "\u6708", tue: "\u706B", wed: "\u6C34", thu: "\u6728", fri: "\u91D1", sat: "\u571F" };
  var weekday = (date) => WD[(/* @__PURE__ */ new Date(date + "T00:00:00Z")).getUTCDay()];
  function md(date) {
    const [, m, d] = date.split("-");
    return `${+m}/${+d}`;
  }
  function hm(min) {
    const h = Math.floor(min / 60) % 24, m = min % 60;
    return `${h}:${String(m).padStart(2, "0")}`;
  }
  function hmLong(min) {
    return (min >= 1440 ? "\u7FCC" : "") + hm(min);
  }
  function isoNow(env) {
    return new Date(nowMs(env)).toISOString();
  }
  function dateLabelJa(iso) {
    const d = new Date(Date.parse(iso) + 9 * 36e5);
    return `${d.getUTCFullYear()}\u5E74${d.getUTCMonth() + 1}\u6708${d.getUTCDate()}\u65E5`;
  }
  var KINDS = { bar: "\u30D0\u30FC", concafe: "\u30B3\u30F3\u30BB\u30D7\u30C8\u30AB\u30D5\u30A7", gbar: "\u30AC\u30FC\u30EB\u30BA\u30D0\u30FC" };
  var CONCEPTS = { maid: "\u30E1\u30A4\u30C9", butler: "\u57F7\u4E8B", school: "\u5B66\u6821", wa: "\u548C", fantasy: "\u30D5\u30A1\u30F3\u30BF\u30B8\u30FC", other: "\u305D\u306E\u4ED6" };
  var TAGS = { solo: "\u4E00\u4EBA\u3067\u5165\u308A\u3084\u3059\u3044", quiet: "\u9759\u304B", lively: "\u306B\u304E\u3084\u304B", nonalc: "\u30CE\u30F3\u30A2\u30EB\u30B3\u30FC\u30EB\u304C\u591A\u3044" };
  var PAYS = { cash: "\u73FE\u91D1", card: "\u30AB\u30FC\u30C9", ic: "\u4EA4\u901A\u7CFBIC", qr: "QR\u6C7A\u6E08" };
  var SMOKING = { no: "\u5E97\u5185\u7981\u7159", separate: "\u5206\u7159", yes: "\u55AB\u7159\u3067\u304D\u307E\u3059" };
  var PHOTO_SLOTS = { inside: "\u5E97\u5185", entrance: "\u30D3\u30EB\u306E\u5165\u53E3", outside: "\u5916\u89B3", menu: "\u6599\u91D1\u8868" };
  var MODELS = { set: "\u30BB\u30C3\u30C8\u5236", charge: "\u30C1\u30E3\u30FC\u30B8\u5236", cashon: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30AA\u30F3" };
  var NG_WORDS = ["\u6307\u540D", "\u96A3\u306B\u5EA7", "\u540C\u4F34", "\u30A2\u30D5\u30BF\u30FC", "\u30B2\u30FC\u30E0\u3067\u904A", "\u30E9\u30F3\u30AD\u30F3\u30B0", "\u58F2\u4E0ANo", "\u58F2\u4E0A\u30CA\u30F3\u30D0\u30FC", "\u58F2\u4E0A1\u4F4D", "\u63A5\u5F85"];
  function estimate(p) {
    if (!p || !p.model) return null;
    const n = (v) => Math.max(0, Math.round(Number(v) || 0));
    const lines = [];
    let base, label;
    if (p.model === "set") {
      lines.push([`\u30BB\u30C3\u30C8 ${n(p.set_min)}\u5206`, n(p.set_yen)]);
      base = n(p.set_yen);
      if (!p.nomihodai) {
        lines.push(["\u30C9\u30EA\u30F3\u30AF 1\u676F", n(p.drink_yen)]);
        base += n(p.drink_yen);
      }
      label = `1\u4EBA\u30FB${n(p.set_min)}\u5206`;
    } else if (p.model === "charge") {
      lines.push(["\u30C1\u30E3\u30FC\u30B8", n(p.charge_yen)], ["\u30C9\u30EA\u30F3\u30AF 2\u676F", n(p.drink_yen) * 2]);
      base = n(p.charge_yen) + n(p.drink_yen) * 2;
      label = "1\u4EBA\u30FB2\u676F";
    } else {
      lines.push(["\u30C9\u30EA\u30F3\u30AF 2\u676F", n(p.drink_yen) * 2]);
      base = n(p.drink_yen) * 2;
      label = "1\u4EBA\u30FB2\u676F";
    }
    const svc = Math.round(base * n(p.service_pct) / 100);
    if (svc) lines.push([`\u30B5\u30FC\u30D3\u30B9\u6599 ${n(p.service_pct)}%`, svc]);
    const tax = p.tax === "excl" ? Math.round((base + svc) * 0.1) : 0;
    if (tax) lines.push(["\u6D88\u8CBB\u7A0E 10%", tax]);
    return { total: base + svc + tax, label, lines };
  }
  var yen = (v) => Number(v).toLocaleString("ja-JP");
  function slotsFor(shopData, date) {
    const h = shopData.hours && shopData.hours[weekday(date)];
    if (!h) return [];
    const step = Number(shopData.booking?.slot_min) || 30;
    const out = [];
    for (let m = h.open; m <= h.close - 60; m += step) out.push(m);
    return out;
  }
  var LEAD_MIN = 30;
  function availability(shop, data, date, now, taken, closed) {
    if (closed.has(date)) return { closed: true, slots: [] };
    const cap = Math.max(1, Number(data.booking?.per_slot) || 1);
    const all = slotsFor(data, date);
    if (!all.length) return { closed: true, slots: [] };
    const slots = all.map((m) => {
      const past = date < now.date || date === now.date && m < now.min + LEAD_MIN;
      const used = taken[`${date}|${m}`] || 0;
      return { min: m, ok: !past && used < cap, past, full: !past && used >= cap };
    });
    return { closed: false, slots };
  }
  async function takenMap(DB, shopIds, dates) {
    if (!shopIds.length) return {};
    const q = `SELECT shop_id, date, slot, COUNT(*) n FROM reservations
    WHERE status IN ('pending','confirmed') AND date IN (${dates.map(() => "?").join(",")})
    AND shop_id IN (${shopIds.map(() => "?").join(",")}) GROUP BY shop_id, date, slot`;
    const { results } = await DB.prepare(q).bind(...dates, ...shopIds).all();
    const map = {};
    for (const r of results) (map[r.shop_id] ||= {})[`${r.date}|${r.slot}`] = r.n;
    return map;
  }
  async function closedMap(DB, shopIds, dates) {
    if (!shopIds.length) return {};
    const q = `SELECT shop_id, date FROM closed_days WHERE date IN (${dates.map(() => "?").join(",")})
    AND shop_id IN (${shopIds.map(() => "?").join(",")})`;
    const { results } = await DB.prepare(q).bind(...dates, ...shopIds).all();
    const map = {};
    for (const r of results) (map[r.shop_id] ||= /* @__PURE__ */ new Set()).add(r.date);
    return map;
  }
  function hoursText(hours) {
    const order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    const openDays = order.filter((k) => hours?.[k]);
    const off = order.filter((k) => !hours?.[k]);
    const offText = off.length && off.length < 7 ? off.map((d) => WD_JA[d]).join("\u30FB") + "\u66DC" : "";
    const t = (h) => `${hm(h.open)}\u301C${hmLong(h.close)}`;
    const uniq = [...new Set(openDays.map((k) => t(hours[k])))];
    if (uniq.length <= 1) return { lines: uniq.length ? [`${off.length ? "" : "\u6BCE\u65E5 "}${uniq[0]}`] : [], off: offText };
    const groups = [];
    for (const k of openDays) {
      const key = t(hours[k]);
      const g = groups.find((x) => x.key === key);
      if (g) g.days.push(k);
      else groups.push({ key, days: [k] });
    }
    return { lines: groups.map((g) => `${g.days.map((d) => WD_JA[d]).join("\u30FB")} ${g.key}`), off: offText };
  }
  async function rateLimit(DB, key, max, windowSec, env) {
    const now = Math.floor(nowMs(env) / 1e3);
    const row = await DB.prepare("SELECT n, reset_at FROM rate WHERE k = ?").bind(key).first();
    if (!row || row.reset_at < now) {
      await DB.prepare("INSERT OR REPLACE INTO rate (k, n, reset_at) VALUES (?, 1, ?)").bind(key, now + windowSec).run();
      return true;
    }
    if (row.n >= max) return false;
    await DB.prepare("UPDATE rate SET n = n + 1 WHERE k = ?").bind(key).run();
    return true;
  }
  async function sendMail(env, to, subject, body) {
    await env.DB.prepare("INSERT INTO outbox (to_addr, subject, body, created_at) VALUES (?, ?, ?, ?)").bind(to, subject, body, isoNow(env)).run();
  }

  // src/view.js
  var SITE = "\u3088\u308B\u3057\u308B\u3079";
  var FLAGS = { dev: false, pages: false };
  async function liveAreas(DB) {
    const { results } = await DB.prepare(
      `SELECT a.id, a.name, a.pref, COUNT(s.id) n FROM areas a JOIN shops s ON s.area_id = a.id AND s.status = 'live'
     GROUP BY a.id ORDER BY a.sort`
    ).all();
    return results;
  }
  var _a;
  function page({ title, body, areas: areas2 = [], current = "", scripts = [], noindex = false, bodyClass = "", minimal = false }) {
    const doc = html`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title ? `${title}\uFF5C${SITE}` : SITE}</title>
${noindex || FLAGS.pages ? raw('<meta name="robots" content="noindex">') : ""}
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<link rel="stylesheet" href="/assets/site.css?v=3">
${scripts.map((s) => html(_a || (_a = __template(['<script src="/assets/', '?v=2" defer><\/script>'])), s))}
</head>
<body${bodyClass ? raw(` class="${bodyClass}"`) : ""}>
<a class="skip" href="#main">本文へ</a>
<header class="site">
  <div class="wrap site-in">
    <a class="mark" href="/">${SITE}</a>
    ${minimal ? "" : html`<nav class="areas" aria-label="地域">
      ${areas2.map((a) => html`<a href="/a/${a.id}"${a.id === current ? raw(' aria-current="page"') : ""}>${a.name}</a>`)}
    </nav>`}
    <a class="owner" href="/owner"${current === "owner" ? raw(' aria-current="page"') : ""}>お店の掲載</a>
  </div>
</header>
<main id="main" class="wrap">
${body}
</main>
<footer class="site-foot">
  <div class="wrap foot-in">
    <p class="mark">${SITE}</p>
    <ul><li><a href="/owner">お店の掲載（無料）</a></li><li><a href="/terms">利用規約</a></li><li><a href="/privacy">プライバシー</a></li><li><a href="/report">情報の誤りを知らせる</a></li></ul>
    <p class="law">20歳未満の方の飲酒と、飲酒運転は法律で禁止されています。掲載店は、接待を行わない飲食店です。</p>
    ${FLAGS.pages ? html`<p class="law">テスト用の試作です。店・ビル・料金・予約は架空で、写真は試作用の生成画像です（本番は店が撮った写真だけを載せます）。入力した内容とメールは、この端末のブラウザの中にだけ保存され、どこにも送られません。</p>` : html`<p class="law">手元で動かす試作です。店・ビル・料金・予約は架空で、写真は試作用の生成画像です（本番は店が撮った写真だけを載せます）。</p>`}
    ${FLAGS.dev ? html`<ul class="dev-links"><li><a href="/dev/mail">試作の受信箱（届いたメール）</a></li><li><a href="/admin">運営の画面</a></li>${FLAGS.pages ? html`<li><form method="post" action="/dev/reset"><button type="submit" class="btn-quiet">データを最初に戻す</button></form></li>` : ""}</ul>` : ""}
  </div>
</footer>
</body>
</html>`;
    return doc.toString();
  }
  function respond(htmlText, status = 200, extra = {}) {
    return new Response(htmlText, { status, headers: { "Content-Type": "text/html; charset=utf-8", ...extra } });
  }
  var redirect = (to, status = 303) => new Response(null, { status, headers: { Location: to } });
  function notFound(areas2) {
    return respond(page({ title: "\u30DA\u30FC\u30B8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093", areas: areas2, body: html`
  <div class="narrow"><h1 class="h-page">ページが見つかりません</h1>
  <p class="lead-plain">掲載をやめた店か、アドレスが違います。</p>
  <p class="actions"><a class="btn" href="/">店の一覧へ</a></p></div>` }), 404);
  }
  function message({ title, lines = [], actions = [], areas: areas2 = [], noindex = true, dev }) {
    return page({ title, areas: areas2, noindex, body: html`
  <div class="narrow">
    <h1 class="h-page">${title}</h1>
    ${lines.map((l) => html`<p class="lead-plain">${l}</p>`)}
    ${actions.length ? html`<p class="actions">${actions.map((a, i) => html`<a class="${i === 0 ? "btn" : "link"}" href="${a.href}">${a.label}</a>`)}</p>` : ""}
    ${dev ? html`<p class="dev-note">試作：メールは送らず <a href="/dev/mail">手元の受信箱</a> に入ります。</p>` : ""}
  </div>` });
  }

  // src/public.js
  var parse = (s) => {
    try {
      return JSON.parse(s || "{}");
    } catch {
      return {};
    }
  };
  var photoUrl = (key) => key.startsWith("/seed/") ? key : `/p/${encodeURIComponent(key)}`;
  var dayLabel = (i) => ["\u4ECA\u65E5", "\u660E\u65E5", "\u3042\u3055\u3063\u3066"][i];
  var dayShort = (i, date) => i < 2 ? dayLabel(i) : `${WD_JA[weekday(date)]}\u66DC`;
  function threeDays(now) {
    return [0, 1, 2].map((i) => addDays(now.date, i));
  }
  async function photosOf(DB, ids) {
    if (!ids.length) return {};
    const { results } = await DB.prepare(`SELECT shop_id, slot, key, caption FROM photos WHERE slot != 'doc_latenight'
    AND shop_id IN (${ids.map(() => "?").join(",")})`).bind(...ids).all();
    const map = {};
    for (const r of results) (map[r.shop_id] ||= {})[r.slot] = r;
    return map;
  }
  var ORDER = ["inside", "outside", "entrance", "menu"];
  var mainPhoto = (ph) => ph ? ORDER.map((k) => ph[k]).find(Boolean) : null;
  function routeText(d) {
    const parts = [];
    if (d.station) parts.push(`${d.station}${d.exit ? " " + d.exit : ""} \u5F92\u6B69${d.walk_min}\u5206`);
    const fl = d.floor ? /^[0-9]+$/.test(d.floor) ? `${d.floor}F` : d.floor : "";
    if (fl) parts.push(d.building ? fl : fl);
    return parts.join("\u30FB");
  }
  var floorText = (d) => d.floor ? /^[0-9]+$/.test(d.floor) ? `${d.floor}F` : d.floor : "";
  async function list(ctx, areaId) {
    const { env, request } = ctx;
    const DB = env.DB;
    const url = new URL(request.url);
    const q = url.searchParams;
    const areas2 = await liveAreas(DB);
    const area = areaId ? areas2.find((a) => a.id === areaId) : null;
    if (areaId && !area) return respond(notFound(areas2), 404);
    const now = jstNow(env);
    const days = threeDays(now);
    const date = days.includes(q.get("d")) ? q.get("d") : days[0];
    const dayIdx = days.indexOf(date);
    const n = Math.min(10, Math.max(1, parseInt(q.get("n") || "2", 10) || 2));
    const fromQ = q.get("from") || "now";
    const fromMin = fromQ === "now" ? dayIdx === 0 ? now.min : 0 : Math.max(0, parseInt(fromQ, 10) || 0);
    const kinds = q.getAll("k").filter((k) => KINDS[k]);
    const budget = ["3000", "5000"].includes(q.get("b")) ? +q.get("b") : 0;
    const flags = q.getAll("f");
    const sort = ["soon", "cheap", "near"].includes(q.get("sort")) ? q.get("sort") : "soon";
    const { results: rows } = await DB.prepare(
      `SELECT id, name, kind, area_id, data, est_yen, walk_min, updated_at FROM shops WHERE status = 'live' ${area ? "AND area_id = ?" : ""}`
    ).bind(...area ? [area.id] : []).all();
    const ids = rows.map((r) => r.id);
    const [taken, closed, photos] = await Promise.all([takenMap(DB, ids, [date]), closedMap(DB, ids, [date]), photosOf(DB, ids)]);
    const kindCount = { bar: 0, concafe: 0, gbar: 0 };
    let shops2 = rows.map((r) => {
      const d = parse(r.data);
      kindCount[r.kind]++;
      const av = availability(r, d, date, now, taken[r.id] || {}, closed[r.id] || /* @__PURE__ */ new Set());
      const maxP = Number(d.booking?.max_people) || 6;
      const okSlots = n > maxP ? [] : av.slots.filter((s) => s.ok && s.min >= fromMin);
      let state = "";
      if (av.closed) state = `${dayLabel(dayIdx)}\u306F\u4F11\u307F`;
      else if (n > maxP) state = `\u4E88\u7D04\u306F${maxP}\u540D\u307E\u3067`;
      else if (!okSlots.length) state = av.slots.every((s) => s.past) ? `${dayLabel(dayIdx)}\u306E\u53D7\u4ED8\u306F\u7D42\u308F\u308A\u307E\u3057\u305F` : `${dayLabel(dayIdx)}\u306F\u6E80\u5E2D`;
      return { ...r, d, okSlots, state, est: estimate(d.price), ph: mainPhoto(photos[r.id]) };
    });
    if (kinds.length) shops2 = shops2.filter((s) => kinds.includes(s.kind));
    if (budget) shops2 = shops2.filter((s) => s.est_yen != null && s.est_yen <= budget);
    if (flags.includes("now") && dayIdx === 0) shops2 = shops2.filter((s) => s.okSlots.length && s.okSlots[0].min <= now.min + LEAD_MIN + 30);
    if (flags.includes("solo")) shops2 = shops2.filter((s) => (s.d.tags || []).includes("solo"));
    if (flags.includes("nosmoke")) shops2 = shops2.filter((s) => s.d.smoking === "no");
    if (flags.includes("card")) shops2 = shops2.filter((s) => (s.d.pay || []).includes("card"));
    const big = 1e9;
    const key = {
      soon: (s) => s.okSlots[0]?.min ?? big,
      cheap: (s) => s.est_yen ?? big,
      near: (s) => s.walk_min ?? big
    }[sort];
    shops2.sort((a, b) => key(a) - key(b) || (a.est_yen ?? big) - (b.est_yen ?? big) || a.name.localeCompare(b.name, "ja"));
    const keep = (over) => {
      const p = new URLSearchParams(q);
      for (const [k, v] of Object.entries(over)) {
        if (v == null) p.delete(k);
        else p.set(k, v);
      }
      const s = p.toString();
      return s ? `?${s}` : "";
    };
    const base = area ? `/a/${area.id}` : "/";
    const sortLabel = { soon: "\u7A7A\u304D\u304C\u65E9\u3044", cheap: "\u5B89\u3044", near: "\u99C5\u304B\u3089\u8FD1\u3044" };
    const whenText = `${dayLabel(dayIdx)} ${fromQ === "now" ? dayIdx === 0 ? hm(now.min) : "\u958B\u5E97" : hm(fromMin)}\u304B\u3089\u30FB${n}\u540D`;
    const linkQS = (s, t) => `?d=${date}&n=${n}${t != null ? `&t=${t}` : ""}`;
    const fromOpts = [];
    for (let m = 17 * 60; m <= 26 * 60; m += 60) fromOpts.push(m);
    const body = html`
  <div class="head">
    <h1>${area ? area.name : "\u6771\u4EAC\u30FB\u5343\u8449"}</h1>
    <p class="sub">${area ? `${area.pref}\u3000` : ""}バー・コンセプトカフェ・ガールズバー　<b class="num">${rows.length}</b>件</p>
  </div>
  <div class="layout">
    <form class="side" action="${base}" method="get" aria-label="絞り込み" data-autosubmit>
      <details class="filters" open data-mobile-close>
        <summary><span>条件</span><b>${whenText}</b></summary>
        <div class="when">
          <fieldset class="seg3">
            <legend class="lab">日にち</legend>
            ${days.map((dd, i) => html`<label><input type="radio" name="d" value="${dd}"${dd === date ? raw(" checked") : ""}><span>${dayShort(i, dd)}<small class="num">${md(dd)}</small></span></label>`)}
          </fieldset>
          <div class="when-row">
            <label class="fld"><span class="lab">何時から</span>
              <select name="from" class="sel">
                <option value="now"${fromQ === "now" ? raw(" selected") : ""}>${dayIdx === 0 ? "\u3044\u307E\u304B\u3089" : "\u958B\u5E97\u304B\u3089"}</option>
                ${fromOpts.map((m) => html`<option value="${m}"${String(m) === fromQ ? raw(" selected") : ""}>${hmLong(m)}</option>`)}
              </select></label>
            <label class="fld"><span class="lab">人数</span>
              <select name="n" class="sel">${[1, 2, 3, 4, 5, 6].map((i) => html`<option value="${i}"${i === n ? raw(" selected") : ""}>${i}名</option>`)}</select></label>
          </div>
        </div>
        <fieldset>
          <legend>業態</legend>
          ${Object.entries(KINDS).map(([k, v]) => html`<label class="ck"><input type="checkbox" name="k" value="${k}"${kinds.includes(k) ? raw(" checked") : ""}><i></i>${v}<span class="num">${kindCount[k]}</span></label>`)}
        </fieldset>
        <fieldset>
          <legend>1人の目安</legend>
          ${[[0, "\u6307\u5B9A\u3057\u306A\u3044"], [3e3, "3,000\u5186\u307E\u3067"], [5e3, "5,000\u5186\u307E\u3067"]].map(([v, l]) => html`<label class="rd"><input type="radio" name="b" value="${v || ""}"${v === budget ? raw(" checked") : ""}><i></i>${l}</label>`)}
        </fieldset>
        <fieldset>
          <legend>こだわり</legend>
          ${[["now", "\u3044\u307E\u5165\u308C\u308B"], ["solo", "\u4E00\u4EBA\u3067\u5165\u308A\u3084\u3059\u3044"], ["nosmoke", "\u7981\u7159"], ["card", "\u30AB\u30FC\u30C9\u6255\u3044"]].filter(([k]) => k !== "now" || dayIdx === 0).map(([k, l]) => html`<label class="ck"><input type="checkbox" name="f" value="${k}"${flags.includes(k) ? raw(" checked") : ""}><i></i>${l}</label>`)}
        </fieldset>
        <input type="hidden" name="sort" value="${sort}">
        <button class="btn btn-block js-hide" type="submit">この条件で探す</button>
      </details>
    </form>

    <div class="results">
      <div class="sortbar">
        <p><b class="num">${shops2.length}</b>件　${whenText}</p>
        <nav aria-label="並び順">${Object.entries(sortLabel).map(([k, l]) => html`<a href="${base}${keep({ sort: k === "soon" ? null : k })}"${k === sort ? raw(' aria-current="true"') : ""}>${l}</a>`)}</nav>
      </div>
      ${shops2.length ? html`<ol class="list">
        ${shops2.map((s) => html`<li class="row${s.ph ? "" : " no-ph"}">
          ${s.ph ? html`<a class="ph" href="/s/${s.id}${linkQS(s)}" tabindex="-1" aria-hidden="true"><img src="${photoUrl(s.ph.key)}" alt="" width="1200" height="800" loading="lazy" decoding="async"></a>` : ""}
          <div class="body">
            <div class="who">
              <p class="kind">${KINDS[s.kind]}${s.kind === "concafe" && s.d.concept ? html`<span>${s.d.concept === "other" ? s.d.concept_note || "\u305D\u306E\u4ED6" : CONCEPTS[s.d.concept]}</span>` : ""}</p>
              <h2><a href="/s/${s.id}${linkQS(s)}">${s.name}</a></h2>
              <p class="route">${routeText(s.d)}</p>
              <p class="hours">${(() => {
      const h = hoursText(s.d.hours);
      return html`<span class="nw">${h.lines.join("\uFF0F")}</span>${h.off ? html`　<span class="nw">${h.off}休み</span>` : ""}${s.d.price?.model ? html`　<span class="nw">${MODELS[s.d.price.model]}</span>` : ""}`;
    })()}</p>
            </div>
            <div class="foot">
              ${s.est ? html`<p class="price"><b class="num">${yen(s.est.total)}</b>円<span>${s.est.label}の目安</span></p>` : ""}
              ${s.okSlots.length ? html`<div class="slots" aria-label="${dayLabel(dayIdx)}の空き">${s.okSlots.slice(0, 4).map((t) => html`<a href="/s/${s.id}${linkQS(s, t.min)}#book" aria-label="${dayLabel(dayIdx)} ${hm(t.min)}から ${n}名で予約へ">${hm(t.min)}</a>`)}</div>` : html`<p class="full">${s.state}</p>`}
            </div>
          </div>
        </li>`)}
      </ol>` : html`<div class="empty"><p>この条件に合う店はありません。</p><p><a class="link" href="${base}">条件を外す</a></p></div>`}
      <p class="how-sort">並び順は、選んだ時刻から先の空きが早い順です。お金で順位が上がる枠はありません。料金の目安は、各店がフォームに書いた料金から同じ決まりで計算しています。</p>
    </div>
  </div>`;
    return respond(page({ title: area ? `${area.name}\u306E\u30D0\u30FC\u30FB\u30B3\u30F3\u30BB\u30D7\u30C8\u30AB\u30D5\u30A7\u30FB\u30AC\u30FC\u30EB\u30BA\u30D0\u30FC` : "\u6771\u4EAC\u30FB\u5343\u8449\u306E\u30D0\u30FC\u30FB\u30B3\u30F3\u30BB\u30D7\u30C8\u30AB\u30D5\u30A7\u30FB\u30AC\u30FC\u30EB\u30BA\u30D0\u30FC", areas: areas2, current: area?.id, body, scripts: ["list.js"] }));
  }
  async function loadShop(DB, id, { live = true } = {}) {
    const r = await DB.prepare("SELECT * FROM shops WHERE id = ?").bind(id).first();
    if (!r || live && r.status !== "live") return null;
    return { ...r, d: parse(r.data) };
  }
  function bookState(shop, q, now, days, taken, closed) {
    const date = days.includes(q.get("d")) ? q.get("d") : days[0];
    const maxP = Number(shop.d.booking?.max_people) || 6;
    const n = Math.min(maxP, Math.max(1, parseInt(q.get("n") || "2", 10) || 2));
    const av = availability(shop, shop.d, date, now, taken, closed);
    const t = parseInt(q.get("t"), 10);
    const chosen = av.slots.find((s) => s.ok && s.min === t);
    return { date, n, maxP, av, t: chosen ? chosen.min : null, dayIdx: days.indexOf(date) };
  }
  function bookAside(shop, st, days) {
    const { date, n, maxP, av, t, dayIdx } = st;
    const action = `/s/${shop.id}`;
    const okCount = av.slots.filter((s) => s.ok).length;
    return html`<aside class="book" id="book" aria-label="予約">
    <h2>予約する</h2>
    <form action="${action}#book" method="get" data-book>
      <p class="book-label" id="bl-d">日にち</p>
      <div class="days" role="group" aria-labelledby="bl-d">
        ${days.map((dd, i) => html`<button type="submit" name="d" value="${dd}" aria-pressed="${dd === date}">${dayShort(i, dd)}<small><span class="num">${md(dd)}</span>${i < 2 ? ` ${WD_JA[weekday(dd)]}` : ""}</small></button>`)}
      </div>
      <p class="book-label" id="bl-n">人数</p>
      <div class="ppl" role="group" aria-labelledby="bl-n">
        <button type="submit" name="n" value="${Math.max(1, n - 1)}" aria-label="1名減らす"${n <= 1 ? raw(" disabled") : ""}>−</button>
        <output class="num" aria-live="polite">${n}名</output>
        <button type="submit" name="n" value="${Math.min(maxP, n + 1)}" aria-label="1名増やす"${n >= maxP ? raw(" disabled") : ""}>＋</button>
      </div>
      <p class="book-label" id="bl-t">時間</p>
      ${av.closed ? html`<p class="book-empty">${dayLabel(dayIdx)}は休みです。</p>` : okCount === 0 ? html`<p class="book-empty">${av.slots.every((s) => s.past) ? `${dayLabel(dayIdx)}\u306E\u53D7\u4ED8\u306F\u7D42\u308F\u308A\u307E\u3057\u305F\u3002` : `${dayLabel(dayIdx)}\u306F\u6E80\u5E2D\u3067\u3059\u3002`}</p>` : html`<div class="tgrid" role="group" aria-labelledby="bl-t">
            ${av.slots.filter((s) => !s.past).map((s) => s.ok ? html`<button type="submit" name="t" value="${s.min}" aria-pressed="${s.min === t}">${hm(s.min)}</button>` : html`<button type="button" disabled aria-label="${hm(s.min)} 満席">${hm(s.min)}</button>`)}
          </div>`}
      <input type="hidden" name="d" value="${date}"><input type="hidden" name="n" value="${n}">${t != null ? html`<input type="hidden" name="t" value="${t}">` : ""}
    </form>
    ${t != null ? html`<a class="go" href="/s/${shop.id}/book?d=${date}&amp;n=${n}&amp;t=${t}">${dayLabel(dayIdx)} ${hm(t)}から ${n}名で予約</a>` : html`<p class="go go-off" aria-disabled="true">時間を選んでください</p>`}
    <p class="book-note">名前とメールを入れて送ると、確認のメールが届きます。${shop.d.booking?.auto_confirm ? "\u30E1\u30FC\u30EB\u306E\u30EA\u30F3\u30AF\u3092\u62BC\u3057\u305F\u6642\u70B9\u3067\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3059\u3002" : "\u5E97\u304C\u53D7\u3051\u305F\u6642\u70B9\u3067\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3059\u3002"}来店の時に年齢の確認があります。</p>
  </aside>`;
  }
  async function shopPage(ctx, id) {
    const { env, request } = ctx;
    const DB = env.DB;
    const q = new URL(request.url).searchParams;
    const shop = await loadShop(DB, id);
    const areas2 = await liveAreas(DB);
    if (!shop) return respond(notFound(areas2), 404);
    const now = jstNow(env);
    const days = threeDays(now);
    const [taken, closed, photos] = await Promise.all([takenMap(DB, [id], days), closedMap(DB, [id], days), photosOf(DB, [id])]);
    const st = bookState(shop, q, now, days, taken[id] || {}, closed[id] || /* @__PURE__ */ new Set());
    const aside = bookAside(shop, st, days);
    if (q.get("partial") === "book") return respond(aside.toString(), 200, { "Cache-Control": "no-store" });
    const d = shop.d, p = d.price || {};
    const area = areas2.find((a) => a.id === shop.area_id);
    const ph = photos[id] || {};
    const gal = ORDER.map((k) => ph[k] && { ...ph[k], label: ph[k].caption || PHOTO_SLOTS[k] }).filter(Boolean);
    const est = estimate(p);
    const ht = hoursText(d.hours);
    const nextOk = st.av.slots.find((s) => s.ok);
    const extras = [];
    if (p.model === "set" && p.ext_yen) extras.push(["\u5EF6\u9577 30\u5206", `${yen(p.ext_yen)}\u5186`]);
    if (p.model === "set" && !p.nomihodai && p.drink_yen) extras.push(["\u30C9\u30EA\u30F3\u30AF", `${yen(p.drink_yen)}\u5186\u304B\u3089`]);
    if (p.model === "set" && p.nomihodai) extras.push(["\u98F2\u307F\u653E\u984C", "\u30BB\u30C3\u30C8\u306B\u542B\u3080"]);
    if (p.staff_drink_yen) extras.push(["\u30B9\u30BF\u30C3\u30D5\u306E\u30C9\u30EA\u30F3\u30AF", `${yen(p.staff_drink_yen)}\u5186`]);
    if (p.cheki_yen) extras.push(["\u30C1\u30A7\u30AD", `${yen(p.cheki_yen)}\u5186`]);
    if (p.extras) extras.push(["\u5225\u6599\u91D1", p.extras]);
    const body = html`
  <p class="crumb">${area ? html`<a href="/a/${area.id}">${area.name}</a>　›　` : ""}${shop.name}</p>
  ${gal.length ? html`<div class="gallery g${Math.min(gal.length, 3)}">
    ${gal.slice(0, 3).map((g, i) => html`<figure><img src="${photoUrl(g.key)}" alt="${g.label}" width="1200" height="800"${i ? raw(' loading="lazy"') : ""} decoding="async"><figcaption>${g.label}</figcaption></figure>`)}
  </div>` : ""}
  <div class="shop-body${gal.length ? "" : " no-gal"}">
    <div>
      <div class="shop-title">
        <p class="kind">${KINDS[shop.kind]}${shop.kind === "concafe" && d.concept ? html`<span>${d.concept === "other" ? d.concept_note || "\u305D\u306E\u4ED6" : CONCEPTS[d.concept]}</span>` : ""}<span>${[d.building, floorText(d)].filter(Boolean).join(" ")}</span></p>
        <h1>${shop.name}</h1>
        <p class="route">${d.station ? html`<span class="nw">${d.station}${d.exit ? " " + d.exit : ""}から徒歩${d.walk_min}分</span>　` : ""}${ht.lines.map((l) => html`<span class="nw">${l}</span>　`)}${ht.off ? html`<span class="nw">${ht.off}定休</span>` : ""}</p>
        <p class="updated">最終更新 ${dateLabelJa(shop.updated_at)}</p>
      </div>

      ${est ? html`<section class="sec">
        <h2>料金</h2>
        <dl class="bill">
          ${est.lines.map(([k, v]) => html`<div><dt>${k}</dt><dd>${yen(v)}円</dd></div>`)}
          <div class="total"><dt>1人の目安（${est.label.replace("1\u4EBA\u30FB", "")}）</dt><dd>${yen(est.total)}円</dd></div>
        </dl>
        ${extras.length ? html`<dl class="bill bill-sub">${extras.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>` : ""}
        <p class="bill-note">${MODELS[p.model]}。${p.tax === "excl" ? "\u8868\u306E\u6599\u91D1\u306F\u7A0E\u629C\u3067\u3001\u76EE\u5B89\u306B\u306F\u6D88\u8CBB\u7A0E\u3092\u8DB3\u3057\u3066\u3044\u307E\u3059\u3002" : "\u6599\u91D1\u306F\u7A0E\u8FBC\u3067\u3059\u3002"}${(d.pay || []).includes("card") ? Number(p.card_fee_pct) ? `\u30AB\u30FC\u30C9\u306F\u624B\u6570\u6599${p.card_fee_pct}%\u304C\u304B\u304B\u308A\u307E\u3059\u3002` : "\u30AB\u30FC\u30C9\u306F\u624B\u6570\u6599\u306A\u3057\u3067\u4F7F\u3048\u307E\u3059\u3002" : ""}店がフォームに書いた料金から計算した目安で、実際の会計は注文によって変わります。</p>
      </section>` : ""}

      ${(d.route || []).length ? html`<section class="sec">
        <h2>行き方</h2>
        <ol class="steps">${d.route.map((r) => html`<li><div><b>${r.t}</b>${r.s ? html`<span>${r.s}</span>` : ""}</div></li>`)}</ol>
        ${d.address ? html`<p class="addr">${d.address}${d.building ? ` ${d.building}` : ""}${floorText(d) ? ` ${floorText(d)}` : ""}　<a class="link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(d.address)}" rel="noopener" target="_blank">地図アプリで開く</a></p>` : ""}
      </section>` : ""}

      <section class="sec">
        <h2>店の情報</h2>
        <dl class="info">
          <dt>営業時間</dt><dd>${ht.lines.map((l, i) => html`${i ? raw("<br>") : ""}${l}`)}</dd>
          ${ht.off ? html`<dt>定休日</dt><dd>${ht.off}</dd>` : ""}
          ${d.seats ? html`<dt>席</dt><dd>${d.seats}</dd>` : ""}
          ${(d.pay || []).length ? html`<dt>支払い</dt><dd>${d.pay.map((k) => PAYS[k]).join("\u30FB")}</dd>` : ""}
          ${d.smoking ? html`<dt>たばこ</dt><dd>${SMOKING[d.smoking]}</dd>` : ""}
          ${(d.tags || []).length ? html`<dt>雰囲気</dt><dd>${d.tags.map((k) => TAGS[k]).join("\u30FB")}</dd>` : ""}
          ${d.phone ? html`<dt>電話</dt><dd class="num">${d.phone}</dd>` : ""}
          ${d.latenight ? html`<dt>深夜の営業</dt><dd>深夜酒類提供飲食店営業の届出あり</dd>` : ""}
        </dl>
      </section>

      ${d.message ? html`<section class="sec"><h2>店から</h2><p class="msg">${d.message}</p></section>` : ""}

      <p class="report-link"><a class="link" href="/report?shop=${shop.id}">この店の情報の誤りを知らせる</a></p>
    </div>
    ${aside}
  </div>
  <div class="mbar"><p>${dayLabel(st.dayIdx)} ${st.n}名<b class="num">${st.t != null ? hm(st.t) : nextOk ? `${hm(nextOk.min)}\u304B\u3089\u7A7A\u304D` : "\u7A7A\u304D\u306A\u3057"}</b></p><a href="#book">予約する</a></div>`;
    return respond(page({ title: `${shop.name}\uFF08${area ? area.name + "\u306E" : ""}${KINDS[shop.kind]}\uFF09`, areas: areas2, current: shop.area_id, body, scripts: ["book.js"], bodyClass: "has-mbar" }));
  }
  function bookForm(shop, st, vals = {}, errors = {}) {
    const t = st.t;
    const err = (k) => errors[k] ? html`<p class="err" id="e-${k}">${errors[k]}</p>` : "";
    const inv = (k) => errors[k] ? raw(` aria-invalid="true" aria-describedby="e-${k}"`) : "";
    return html`
  <div class="narrow form-page">
    <p class="crumb"><a href="/s/${shop.id}?d=${st.date}&amp;n=${st.n}&amp;t=${t}#book">${shop.name}</a>　›　予約</p>
    <h1 class="h-page">予約の内容</h1>
    <dl class="summary">
      <div><dt>店</dt><dd>${shop.name}</dd></div>
      <div><dt>日時</dt><dd>${md(st.date)}（${WD_JA[weekday(st.date)]}） <b class="num">${hm(t)}</b>から</dd></div>
      <div><dt>人数</dt><dd><b class="num">${st.n}</b>名</dd></div>
    </dl>
    ${Object.keys(errors).length ? html`<div class="err-box" role="alert" tabindex="-1" data-focus><p>入力を確かめてください。</p></div>` : ""}
    <form method="post" action="/s/${shop.id}/book" class="form" novalidate>
      <input type="hidden" name="d" value="${st.date}"><input type="hidden" name="n" value="${st.n}"><input type="hidden" name="t" value="${t}">
      <label class="field"><span class="lab-f">お名前<em>必須</em></span><span class="hint">店が呼ぶ時の名前です。ニックネームでもかまいません。</span>
        <input class="inp" name="name" autocomplete="name" maxlength="40" value="${vals.name || ""}"${inv("name")}>${err("name")}</label>
      <label class="field"><span class="lab-f">メール<em>必須</em></span><span class="hint">確認のリンクと、店の返事が届きます。</span>
        <input class="inp" name="email" type="email" autocomplete="email" maxlength="120" value="${vals.email || ""}"${inv("email")}>${err("email")}</label>
      <label class="field"><span class="lab-f">電話<em class="opt">任意</em></span><span class="hint">遅れる時など、店から連絡が要る時だけ使います。</span>
        <input class="inp" name="phone" type="tel" autocomplete="tel" maxlength="20" value="${vals.phone || ""}"${inv("phone")}>${err("phone")}</label>
      <div class="field">
        <label class="ck"><input type="checkbox" name="adult" value="1"${vals.adult ? raw(" checked") : ""}${inv("adult")}><i></i>来店する全員が20歳以上です</label>${err("adult")}
        <label class="ck"><input type="checkbox" name="share" value="1"${vals.share ? raw(" checked") : ""}${inv("share")}><i></i>名前・メール・電話・人数・日時を${shop.name}に渡すことに同意します</label>${err("share")}
      </div>
      <p class="form-note">来店の時に身分証で年齢の確認があります。予約はメールのリンクを押すまで店に届きません。</p>
      <button class="go" type="submit">確認のメールを送る</button>
    </form>
  </div>`;
  }
  async function bookContext(ctx, id, params) {
    const { env } = ctx;
    const shop = await loadShop(env.DB, id);
    if (!shop) return { shop: null };
    const now = jstNow(env);
    const days = threeDays(now);
    const [taken, closed] = await Promise.all([takenMap(env.DB, [id], days), closedMap(env.DB, [id], days)]);
    const st = bookState(shop, params, now, days, taken[id] || {}, closed[id] || /* @__PURE__ */ new Set());
    return { shop, st, now };
  }
  async function bookGet(ctx, id) {
    const areas2 = await liveAreas(ctx.env.DB);
    const q = new URL(ctx.request.url).searchParams;
    const { shop, st } = await bookContext(ctx, id, q);
    if (!shop) return respond(notFound(areas2), 404);
    if (st.t == null) return redirect(`/s/${id}?d=${st.date}&n=${st.n}#book`);
    return respond(page({ title: `${shop.name}\u306E\u4E88\u7D04`, areas: areas2, current: shop.area_id, noindex: true, body: bookForm(shop, st) }));
  }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  async function bookPost(ctx, id) {
    const { env, request } = ctx;
    const areas2 = await liveAreas(env.DB);
    const f = await request.formData();
    const params = new URLSearchParams({ d: f.get("d") || "", n: f.get("n") || "", t: f.get("t") || "" });
    const { shop, st } = await bookContext(ctx, id, params);
    if (!shop) return respond(notFound(areas2), 404);
    if (st.t == null) {
      return respond(message({ title: "\u305D\u306E\u6642\u9593\u306F\u57CB\u307E\u308A\u307E\u3057\u305F", areas: areas2, lines: ["\u307B\u304B\u306E\u6642\u9593\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002"], actions: [{ href: `/s/${id}?d=${st.date}&n=${st.n}#book`, label: "\u6642\u9593\u3092\u9078\u3073\u76F4\u3059" }] }), 409);
    }
    const vals = {
      name: String(f.get("name") || "").trim().slice(0, 40),
      email: String(f.get("email") || "").trim().slice(0, 120),
      phone: String(f.get("phone") || "").trim().slice(0, 20),
      adult: f.get("adult") === "1",
      share: f.get("share") === "1"
    };
    const errors = {};
    if (!vals.name) errors.name = "\u304A\u540D\u524D\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002";
    if (!EMAIL_RE.test(vals.email)) errors.email = "\u30E1\u30FC\u30EB\u306E\u5F62\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\uFF08\u4F8B name@example.com\uFF09\u3002";
    if (vals.phone && !/^[0-9０-９+\-‐ー() ]{8,20}$/.test(vals.phone)) errors.phone = "\u96FB\u8A71\u306F\u6570\u5B57\u3068\u30CF\u30A4\u30D5\u30F3\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002";
    if (!vals.adult) errors.adult = "20\u6B73\u672A\u6E80\u306E\u65B9\u306F\u4E88\u7D04\u3067\u304D\u307E\u305B\u3093\u3002";
    if (!vals.share) errors.share = "\u5E97\u306B\u4E88\u7D04\u306E\u5185\u5BB9\u3092\u6E21\u3059\u305F\u3081\u3001\u540C\u610F\u304C\u5FC5\u8981\u3067\u3059\u3002";
    if (Object.keys(errors).length) {
      return respond(page({ title: `${shop.name}\u306E\u4E88\u7D04`, areas: areas2, noindex: true, body: bookForm(shop, st, vals, errors), scripts: ["form.js"] }), 422);
    }
    const ip = request.headers.get("CF-Connecting-IP") || "local";
    if (!await rateLimit(env.DB, `book:${ip}`, 10, 3600, env) || !await rateLimit(env.DB, `bookmail:${vals.email.toLowerCase()}`, 5, 3600, env)) {
      return respond(message({ title: "\u5C11\u3057\u6642\u9593\u3092\u304A\u3044\u3066\u304F\u3060\u3055\u3044", areas: areas2, lines: ["\u77ED\u3044\u9593\u306B\u4E88\u7D04\u306E\u9001\u4FE1\u304C\u7D9A\u3044\u305F\u305F\u3081\u3001\u53D7\u4ED8\u3092\u6B62\u3081\u3066\u3044\u307E\u3059\u30021\u6642\u9593\u307B\u3069\u304A\u3044\u3066\u3001\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002"] }), 429);
    }
    const tok = token();
    await env.DB.prepare(`INSERT INTO reservations (id, shop_id, date, slot, people, name, email, phone, status, token, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'unverified', ?, ?)`).bind(shortId(), id, st.date, st.t, st.n, vals.name, vals.email, vals.phone || null, tok, isoNow(env)).run();
    const origin = new URL(request.url).origin;
    await sendMail(
      env,
      vals.email,
      `\u3010\u78BA\u8A8D\u3011${shop.name}\u306E\u4E88\u7D04\uFF08${md(st.date)} ${hm(st.t)}\uFF09`,
      `${vals.name} \u69D8

${shop.name}\u306E\u4E88\u7D04\u306F\u3001\u307E\u3060\u5E97\u306B\u5C4A\u3044\u3066\u3044\u307E\u305B\u3093\u3002
\u4E0B\u306E\u30EA\u30F3\u30AF\u3092\u958B\u304D\u3001\u300C\u4E88\u7D04\u3092\u5E97\u306B\u9001\u308B\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002

${origin}/r/${tok}

\u65E5\u6642\uFF1A${md(st.date)}\uFF08${WD_JA[weekday(st.date)]}\uFF09${hm(st.t)}\u304B\u3089
\u4EBA\u6570\uFF1A${st.n}\u540D

\u6765\u5E97\u306E\u6642\u306B\u8EAB\u5206\u8A3C\u3067\u5E74\u9F62\u306E\u78BA\u8A8D\u304C\u3042\u308A\u307E\u3059\u3002
\u5FC3\u5F53\u305F\u308A\u304C\u7121\u3044\u5834\u5408\u306F\u3001\u3053\u306E\u30E1\u30FC\u30EB\u3092\u6368\u3066\u3066\u304F\u3060\u3055\u3044\u3002`
    );
    return redirect(`/r/${tok}?sent=1`);
  }
  var RES_STATUS = {
    unverified: "\u30E1\u30FC\u30EB\u306E\u78BA\u8A8D\u5F85\u3061",
    pending: "\u5E97\u306E\u8FD4\u4E8B\u5F85\u3061",
    confirmed: "\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3057\u305F",
    declined: "\u5E97\u304C\u304A\u65AD\u308A\u3057\u307E\u3057\u305F",
    cancelled: "\u53D6\u308A\u6D88\u3057\u307E\u3057\u305F",
    full: "\u67A0\u304C\u57CB\u307E\u308A\u307E\u3057\u305F"
  };
  async function reservation(ctx, tok) {
    const { env, request } = ctx;
    const DB = env.DB;
    const areas2 = await liveAreas(DB);
    const r = await DB.prepare("SELECT * FROM reservations WHERE token = ?").bind(tok).first();
    if (!r) return respond(notFound(areas2), 404);
    const shop = await loadShop(DB, r.shop_id, { live: false });
    const now = jstNow(env);
    const origin = new URL(request.url).origin;
    if (request.method === "POST") {
      const f = await request.formData();
      const act = f.get("act");
      if (act === "send" && r.status === "unverified") {
        const d = shop.d;
        const cap = Math.max(1, Number(d.booking?.per_slot) || 1);
        const next = d.booking?.auto_confirm ? "confirmed" : "pending";
        const open = shop.status === "live" && (r.date > now.date || r.date === now.date && r.slot >= now.min + LEAD_MIN);
        const res = open ? await DB.prepare(`UPDATE reservations SET status = ?, verified_at = ?
        WHERE token = ? AND status = 'unverified'
        AND NOT EXISTS (SELECT 1 FROM closed_days c WHERE c.shop_id = reservations.shop_id AND c.date = reservations.date)
        AND (SELECT COUNT(*) FROM reservations r2 WHERE r2.shop_id = reservations.shop_id AND r2.date = reservations.date
             AND r2.slot = reservations.slot AND r2.status IN ('pending','confirmed')) < ?`).bind(next, isoNow(env), tok, cap).run() : { meta: { changes: 0 } };
        if (!res.meta.changes) {
          await DB.prepare(`UPDATE reservations SET status = 'full' WHERE token = ? AND status = 'unverified'`).bind(tok).run();
        } else {
          const when = `${md(r.date)}\uFF08${WD_JA[weekday(r.date)]}\uFF09${hm(r.slot)}\u304B\u3089 ${r.people}\u540D`;
          await sendMail(
            env,
            shop.email,
            `\u3010${next === "confirmed" ? "\u4E88\u7D04" : "\u4E88\u7D04\u306E\u7533\u3057\u8FBC\u307F"}\u3011${when} ${r.name} \u69D8`,
            `${shop.name} \u69D8

${next === "confirmed" ? "\u4E88\u7D04\u304C\u5165\u308A\u307E\u3057\u305F\uFF08\u81EA\u52D5\u3067\u78BA\u5B9A\uFF09\u3002" : "\u4E88\u7D04\u306E\u7533\u3057\u8FBC\u307F\u304C\u5C4A\u304D\u307E\u3057\u305F\u3002\u7BA1\u7406\u30DA\u30FC\u30B8\u3067\u300C\u53D7\u3051\u308B\u300D\u304B\u300C\u304A\u65AD\u308A\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}

${when}
\u304A\u540D\u524D\uFF1A${r.name}
\u30E1\u30FC\u30EB\uFF1A${r.email}
\u96FB\u8A71\uFF1A${r.phone || "\u306A\u3057"}

\u7BA1\u7406\u30DA\u30FC\u30B8\uFF1A${origin}/m/${shop.manage_token}`
          );
          if (next === "confirmed") {
            await sendMail(env, r.email, `\u3010\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3057\u305F\u3011${shop.name} ${when}`, `${r.name} \u69D8

${shop.name}\u306E\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3057\u305F\u3002
${when}

\u53D6\u308A\u6D88\u3057\uFF1A${origin}/r/${tok}
\u6765\u5E97\u306E\u6642\u306B\u8EAB\u5206\u8A3C\u3067\u5E74\u9F62\u306E\u78BA\u8A8D\u304C\u3042\u308A\u307E\u3059\u3002`);
          }
        }
        return redirect(`/r/${tok}`);
      }
      if (act === "cancel" && ["pending", "confirmed"].includes(r.status)) {
        await DB.prepare(`UPDATE reservations SET status = 'cancelled', decided_at = ? WHERE token = ?`).bind(isoNow(env), tok).run();
        await sendMail(env, shop.email, `\u3010\u53D6\u308A\u6D88\u3057\u3011${md(r.date)} ${hm(r.slot)} ${r.name} \u69D8`, `${shop.name} \u69D8

\u304A\u5BA2\u3055\u3093\u304C\u4E88\u7D04\u3092\u53D6\u308A\u6D88\u3057\u307E\u3057\u305F\u3002
${md(r.date)} ${hm(r.slot)}\u304B\u3089 ${r.people}\u540D ${r.name} \u69D8

\u7BA1\u7406\u30DA\u30FC\u30B8\uFF1A${origin}/m/${shop.manage_token}`);
        return redirect(`/r/${tok}`);
      }
      return redirect(`/r/${tok}`);
    }
    const sent = new URL(request.url).searchParams.get("sent");
    const st = r.status;
    const past = r.date < now.date || r.date === now.date && r.slot < now.min;
    const body = html`
  <div class="narrow form-page">
    <p class="crumb"><a href="/s/${shop.id}">${shop.name}</a>　›　予約</p>
    <p class="status-label s-${st}">${RES_STATUS[st]}</p>
    <h1 class="h-page">${sent && st === "unverified" ? "\u78BA\u8A8D\u306E\u30E1\u30FC\u30EB\u3092\u9001\u308A\u307E\u3057\u305F" : st === "unverified" ? "\u4E88\u7D04\u3092\u5E97\u306B\u9001\u308A\u307E\u3059" : RES_STATUS[st]}</h1>
    <dl class="summary">
      <div><dt>店</dt><dd>${shop.name}</dd></div>
      <div><dt>日時</dt><dd>${md(r.date)}（${WD_JA[weekday(r.date)]}） <b class="num">${hm(r.slot)}</b>から</dd></div>
      <div><dt>人数</dt><dd><b class="num">${r.people}</b>名</dd></div>
      <div><dt>お名前</dt><dd>${r.name}</dd></div>
    </dl>
    ${st === "unverified" && sent ? html`<p class="lead-plain">${r.email} に届いたメールのリンクを開き、「予約を店に送る」を押してください。押すまで予約は店に届きません。</p>
      <p class="dev-note">試作：メールは送らず <a href="/dev/mail">手元の受信箱</a> に入ります。</p>` : ""}
    ${st === "unverified" && !sent ? html`<form method="post"><input type="hidden" name="act" value="send"><button class="go" type="submit">予約を店に送る</button></form>
      <p class="form-note">${shop.d.booking?.auto_confirm ? "\u9001\u3063\u305F\u6642\u70B9\u3067\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3059\u3002" : "\u5E97\u304C\u53D7\u3051\u308B\u3068\u3001\u4E88\u7D04\u304C\u6C7A\u307E\u3063\u305F\u30E1\u30FC\u30EB\u304C\u5C4A\u304D\u307E\u3059\u3002"}</p>` : ""}
    ${st === "pending" ? html`<p class="lead-plain">店が受けると、予約が決まったメールが届きます。</p>` : ""}
    ${st === "confirmed" ? html`<p class="lead-plain">来店の時に身分証で年齢の確認があります。</p>` : ""}
    ${st === "full" ? html`<p class="lead-plain">確認の間に、ほかの方の予約で枠が埋まりました。ほかの時間を選んでください。</p><p class="actions"><a class="btn" href="/s/${shop.id}?d=${r.date}&amp;n=${r.people}#book">時間を選び直す</a></p>` : ""}
    ${st === "declined" ? html`<p class="lead-plain">${r.decline_reason || ""}</p><p class="actions"><a class="btn" href="/s/${shop.id}#book">ほかの時間を見る</a></p>` : ""}
    ${["pending", "confirmed"].includes(st) && !past ? html`<form method="post" class="cancel-form"><input type="hidden" name="act" value="cancel"><button class="btn-quiet" type="submit">この予約を取り消す</button></form>` : ""}
  </div>`;
    return respond(page({ title: "\u4E88\u7D04", areas: areas2, noindex: true, body }), 200, { "Cache-Control": "no-store" });
  }
  async function report(ctx) {
    const { env, request } = ctx;
    const areas2 = await liveAreas(env.DB);
    const q = new URL(request.url).searchParams;
    if (request.method === "POST") {
      const f = await request.formData();
      const body = String(f.get("body") || "").trim().slice(0, 1e3);
      const ip = request.headers.get("CF-Connecting-IP") || "local";
      if (!body) return redirect(`/report?shop=${encodeURIComponent(f.get("shop") || "")}&e=1`);
      if (!await rateLimit(env.DB, `report:${ip}`, 5, 3600, env)) return respond(message({ title: "\u5C11\u3057\u6642\u9593\u3092\u304A\u3044\u3066\u304F\u3060\u3055\u3044", areas: areas2, lines: ["\u77ED\u3044\u9593\u306B\u9001\u4FE1\u304C\u7D9A\u3044\u305F\u305F\u3081\u3001\u53D7\u4ED8\u3092\u6B62\u3081\u3066\u3044\u307E\u3059\u3002"] }), 429);
      await env.DB.prepare("INSERT INTO reports (shop_id, body, email, created_at) VALUES (?, ?, ?, ?)").bind(String(f.get("shop") || "") || null, body, String(f.get("email") || "").slice(0, 120) || null, isoNow(env)).run();
      return respond(message({ title: "\u53D7\u3051\u4ED8\u3051\u307E\u3057\u305F", areas: areas2, lines: ["\u904B\u55B6\u304C\u78BA\u304B\u3081\u3066\u3001\u5FC5\u8981\u306A\u3089\u5E97\u306B\u76F4\u3057\u3066\u3082\u3089\u3046\u304B\u3001\u63B2\u8F09\u3092\u6B62\u3081\u307E\u3059\u3002"], actions: [{ href: "/", label: "\u5E97\u306E\u4E00\u89A7\u3078" }] }));
    }
    const shopId = q.get("shop") || "";
    const shop = shopId ? await env.DB.prepare(`SELECT id, name FROM shops WHERE id = ? AND status = 'live'`).bind(shopId).first() : null;
    return respond(page({ title: "\u60C5\u5831\u306E\u8AA4\u308A\u3092\u77E5\u3089\u305B\u308B", areas: areas2, noindex: true, body: html`
  <div class="narrow form-page">
    <h1 class="h-page">情報の誤りを知らせる</h1>
    <p class="lead-plain">${shop ? `${shop.name}\u306B\u3064\u3044\u3066\u3002` : ""}料金や営業時間の違い、接待や客引きを見た時などに使ってください。</p>
    <form method="post" class="form">
      <input type="hidden" name="shop" value="${shop?.id || ""}">
      <label class="field"><span class="lab-f">内容<em>必須</em></span>
        <textarea class="inp" name="body" rows="6" maxlength="1000"${q.get("e") ? raw(' aria-invalid="true" aria-describedby="e-body"') : ""}></textarea>
        ${q.get("e") ? html`<p class="err" id="e-body">内容を書いてください。</p>` : ""}</label>
      <label class="field"><span class="lab-f">メール<em class="opt">任意</em></span><span class="hint">運営から聞き返す時だけ使います。</span>
        <input class="inp" name="email" type="email" maxlength="120"></label>
      <button class="go" type="submit">送る</button>
    </form>
  </div>` }));
  }
  function legal(ctx, kind, areasP) {
    const t = kind === "terms" ? "\u5229\u7528\u898F\u7D04" : "\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC";
    return areasP.then((areas2) => respond(message({ title: t, areas: areas2, noindex: true, lines: ["\u516C\u958B\u306E\u524D\u306B\u3001\u5C02\u9580\u5BB6\u306E\u78BA\u8A8D\u3092\u7D4C\u3066\u66F8\u304D\u307E\u3059\uFF08\u8A66\u4F5C\u306E\u6BB5\u968E\u3067\u306F\u672A\u4F5C\u6210\u3067\u3059\uFF09\u3002"] })));
  }

  // src/owner.js
  var parse2 = (s) => {
    try {
      return JSON.parse(s || "{}");
    } catch {
      return {};
    }
  };
  var EMAIL_RE2 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var DAYS7 = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var MAX_PHOTO = 8 * 1024 * 1024;
  async function ownerLanding(ctx) {
    const { env, request } = ctx;
    const areas2 = await liveAreas(env.DB);
    const q = new URL(request.url).searchParams;
    const e = q.get("e");
    const body = html`
  <div class="owner-page">
    <div class="head"><h1>お店の掲載</h1><p class="sub">東京都・千葉県の バー・コンセプトカフェ・ガールズバー</p></div>
    <div class="owner-grid">
      <div>
        <section class="sec sec-first">
          <h2>条件</h2>
          <dl class="info info-wide">
            <dt>費用</dt><dd>かかりません。掲載も予約の受付も無料です。お金で並び順が上がる枠は無く、後から有料に切り替わることもありません。</dd>
            <dt>やめる時</dt><dd>管理ページの「掲載をやめる」を押せば、その場で消えます。</dd>
            <dt>載せられる店</dt><dd>接待（隣に座る・指名など）をしない飲食店。0時以降に酒を出す店は、深夜酒類提供飲食店営業の届出をしていること。</dd>
            <dt>守ること</dt><dd>20歳未満に酒を出さない。18歳未満を22時以降に働かせない・客として入れない。客引きを使わず、客引きが連れてきた客を受け入れない。</dd>
          </dl>
        </section>
        <section class="sec">
          <h2>手順</h2>
          <ol class="steps">
            <li><div><b>メールと店名を入れて始める</b><span>書きかけのフォームのアドレスがメールで届きます。途中で保存して、後から続けられます。</span></div></li>
            <li><div><b>フォームに店の情報・料金・写真を書く</b><span>10分ほどです。料金は全部の欄を埋めてもらい、1人の目安はサイトが計算します。</span></div></li>
            <li><div><b>届いたメールのリンクを押す</b><span>店の同意の記録になります。</span></div></li>
            <li><div><b>その場で掲載と予約の受付が始まる</b><span>運営は後から内容を見て、条件に合わない店だけ止めます。</span></div></li>
          </ol>
        </section>
        <section class="sec">
          <h2>手元に用意する物</h2>
          <ul class="plain">
            <li>飲食店営業許可の番号</li>
            <li>0時以降に酒を出す店は、深夜酒類提供飲食店営業の届出の控え（写真を送ります）</li>
            <li>写真：店内・ビルの入口・外観・料金表（スマホで撮った物で十分です。スタッフの顔は写さないでください）</li>
          </ul>
        </section>
      </div>
      <form class="start" method="post" action="/owner/start" novalidate>
        <h2>フォームを始める</h2>
        ${e ? html`<p class="err" role="alert">${e === "rate" ? "\u77ED\u3044\u9593\u306B\u7D9A\u3051\u3066\u9001\u3089\u308C\u305F\u305F\u3081\u3001\u53D7\u4ED8\u3092\u6B62\u3081\u3066\u3044\u307E\u3059\u30021\u6642\u9593\u307B\u3069\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002" : "3\u3064\u306E\u6B04\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002"}</p>` : ""}
        <label class="field"><span class="lab-f">メール</span><span class="hint">店の連絡先。予約の通知もここに届きます。</span><input class="inp" name="email" type="email" autocomplete="email" maxlength="120" required></label>
        <label class="field"><span class="lab-f">店名</span><input class="inp" name="name" maxlength="40" required></label>
        <fieldset class="field"><legend class="lab-f">業態</legend>
          ${Object.entries(KINDS).map(([k, v]) => html`<label class="rd"><input type="radio" name="kind" value="${k}" required><i></i>${v}</label>`)}
        </fieldset>
        <button class="go" type="submit">フォームを開く</button>
      </form>
    </div>
  </div>`;
    return respond(page({ title: "\u304A\u5E97\u306E\u63B2\u8F09", areas: areas2, current: "owner", body }));
  }
  async function ownerStart(ctx) {
    const { env, request } = ctx;
    const f = await request.formData();
    const email = String(f.get("email") || "").trim().slice(0, 120);
    const name = String(f.get("name") || "").trim().slice(0, 40);
    const kind = String(f.get("kind") || "");
    if (!EMAIL_RE2.test(email) || !name || !KINDS[kind]) return redirect("/owner?e=1");
    const ip = request.headers.get("CF-Connecting-IP") || "local";
    if (!await rateLimit(env.DB, `start:${ip}`, 5, 3600, env)) return redirect("/owner?e=rate");
    const id = shortId(), edit = token(), now = isoNow(env);
    await env.DB.prepare(`INSERT INTO shops (id, status, email, name, kind, data, edit_token, created_at, updated_at)
    VALUES (?, 'draft', ?, ?, ?, ?, ?, ?, ?)`).bind(id, email, name, kind, JSON.stringify({ name, kind }), edit, now, now).run();
    const origin = new URL(request.url).origin;
    await sendMail(
      env,
      email,
      `\u3010\u3088\u308B\u3057\u308B\u3079\u3011${name}\u306E\u63B2\u8F09\u30D5\u30A9\u30FC\u30E0`,
      `${name} \u69D8

\u63B2\u8F09\u306E\u30D5\u30A9\u30FC\u30E0\u3067\u3059\u3002\u9014\u4E2D\u3067\u4FDD\u5B58\u3059\u308C\u3070\u3001\u3053\u306E\u30A2\u30C9\u30EC\u30B9\u304B\u3089\u3044\u3064\u3067\u3082\u7D9A\u3051\u3089\u308C\u307E\u3059\u3002

${origin}/owner/f/${edit}

\u3053\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u77E5\u3063\u3066\u3044\u308B\u4EBA\u306F\u3001\u30D5\u30A9\u30FC\u30E0\u3092\u66F8\u304D\u66FF\u3048\u3089\u308C\u307E\u3059\u3002\u4EBA\u306B\u6E21\u3055\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002`
    );
    return redirect(`/owner/f/${edit}?started=1`);
  }
  function timeOptions(from, to, sel) {
    const o = [];
    for (let m = from; m <= to; m += 30) o.push(html`<option value="${m}"${m === sel ? raw(" selected") : ""}>${hmLong(m)}</option>`);
    return o;
  }
  function readForm(f, old) {
    const s = (k, max = 80) => String(f.get(k) ?? "").trim().slice(0, max);
    const num = (k) => {
      const v = s(k, 12).replace(/[,，円%分]/g, "").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248));
      return v === "" ? "" : Number(v);
    };
    const d = { ...old };
    Object.assign(d, {
      name: s("name", 40),
      kind: KINDS[s("kind")] ? s("kind") : old.kind,
      concept: s("concept"),
      concept_note: s("concept_note", 20),
      area_id: s("area_id"),
      address: s("address", 120),
      building: s("building", 40),
      floor: s("floor", 12),
      station: s("station", 30),
      exit: s("exit", 20),
      walk_min: num("walk_min"),
      phone: s("phone", 20),
      route: [1, 2, 3].map((i) => ({ t: s(`route_t${i}`, 40), s: s(`route_s${i}`, 60) })).filter((r) => r.t || r.s),
      seats: s("seats", 40),
      pay: f.getAll("pay").filter((k) => PAYS[k]),
      smoking: SMOKING[s("smoking")] ? s("smoking") : "",
      tags: f.getAll("tags").filter((k) => TAGS[k]),
      message: s("message", 200),
      license_no: s("license_no", 40),
      alcohol: ["yes", "no"].includes(s("alcohol")) ? s("alcohol") : "",
      pledges: f.getAll("pledge").filter((k) => /^p[1-5]$/.test(k))
    });
    d.hours = {};
    for (const k of DAYS7) {
      const off = f.get(`h_${k}_off`) === "1";
      const o = Number(f.get(`h_${k}_open`)), c = Number(f.get(`h_${k}_close`));
      d.hours[k] = off || !o || !c ? null : { open: o, close: c };
    }
    d.price = {
      model: MODELS[s("model")] ? s("model") : "",
      set_yen: num("set_yen"),
      set_min: num("set_min"),
      ext_yen: num("ext_yen"),
      nomihodai: f.get("nomihodai") === "1",
      charge_yen: num("charge_yen"),
      drink_yen: num("drink_yen"),
      staff_drink_yen: num("staff_drink_yen"),
      cheki_yen: num("cheki_yen"),
      service_pct: num("service_pct"),
      tax: ["incl", "excl"].includes(s("tax")) ? s("tax") : "",
      card_fee_pct: num("card_fee_pct"),
      extras: s("extras", 60)
    };
    d.booking = {
      slot_min: [30, 60].includes(Number(f.get("slot_min"))) ? Number(f.get("slot_min")) : 30,
      per_slot: Math.min(10, Math.max(1, Number(f.get("per_slot")) || 1)),
      max_people: Math.min(10, Math.max(1, Number(f.get("max_people")) || 6)),
      auto_confirm: f.get("auto_confirm") === "1"
    };
    return d;
  }
  var lateNight = (d) => DAYS7.some((k) => d.hours?.[k] && d.hours[k].close > 1440);
  function validate(d, photos) {
    const e = {};
    const need = (k, msg) => {
      if (d[k] === "" || d[k] == null) e[k] = msg;
    };
    need("name", "\u5E97\u540D\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    if (!d.area_id) e.area_id = "\u8857\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    need("address", "\u4F4F\u6240\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    need("floor", "\u968E\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\uFF08\u4F8B 3\u3001B1\u3001\u8DEF\u9762 1F\uFF09\u3002");
    need("station", "\u6700\u5BC4\u308A\u99C5\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    if (d.walk_min === "" || !(d.walk_min >= 0 && d.walk_min <= 60)) e.walk_min = "\u5F92\u6B69\u306E\u5206\u3092 0\u301C60 \u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002";
    if (!d.route.length || !d.route[0].t) e.route_t1 = "\u99C5\u304B\u3089\u5E97\u307E\u3067\u306E1\u3064\u76EE\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002";
    if (d.kind === "concafe" && !d.concept) e.concept = "\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    if (d.concept === "other" && !d.concept_note) e.concept_note = "\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u77ED\u304F\u66F8\u3044\u3066\u304F\u3060\u3055\u3044\u3002";
    const open = DAYS7.filter((k) => d.hours[k]);
    if (!open.length) e.hours = "\u55B6\u696D\u3059\u308B\u66DC\u65E5\u30921\u3064\u4EE5\u4E0A\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002";
    for (const k of open) if (d.hours[k].close < d.hours[k].open + 60) e.hours = `${WD_JA[k]}\u66DC\u306E\u9589\u5E97\u304C\u3001\u958B\u5E97\u306E1\u6642\u9593\u5F8C\u3088\u308A\u524D\u306B\u306A\u3063\u3066\u3044\u307E\u3059\u3002`;
    const p = d.price, pe = (k, msg) => {
      if (p[k] === "" || Number.isNaN(p[k]) || p[k] < 0) e[k] = msg;
    };
    if (!p.model) e.model = "\u6599\u91D1\u306E\u5F62\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    if (p.model === "set") {
      pe("set_yen", "\u30BB\u30C3\u30C8\u6599\u91D1\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
      if (!(p.set_min >= 30)) e.set_min = "\u30BB\u30C3\u30C8\u306E\u6642\u9593\u309230\u5206\u4EE5\u4E0A\u3067\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002";
      pe("ext_yen", "\u5EF6\u9577\u6599\u91D1\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\uFF08\u5EF6\u9577\u304C\u7121\u3044\u5E97\u306F 0\uFF09\u3002");
      if (!p.nomihodai) pe("drink_yen", "1\u676F\u306E\u3044\u3061\u3070\u3093\u5B89\u3044\u5024\u6BB5\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    if (p.model === "charge") {
      pe("charge_yen", "\u30C1\u30E3\u30FC\u30B8\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
      pe("drink_yen", "1\u676F\u306E\u3044\u3061\u3070\u3093\u5B89\u3044\u5024\u6BB5\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    if (p.model === "cashon") pe("drink_yen", "1\u676F\u306E\u3044\u3061\u3070\u3093\u5B89\u3044\u5024\u6BB5\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    pe("service_pct", "\u30B5\u30FC\u30D3\u30B9\u6599\u30FBTAX \u306E\u7387\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\uFF08\u7121\u3044\u5E97\u306F 0\uFF09\u3002");
    if (!p.tax) e.tax = "\u7A0E\u8FBC\u304B\u7A0E\u629C\u304B\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    if (d.pay.includes("card")) pe("card_fee_pct", "\u30AB\u30FC\u30C9\u306E\u624B\u6570\u6599\u306E\u7387\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\uFF08\u7121\u3044\u5E97\u306F 0\uFF09\u3002");
    if (!d.pay.length) e.pay = "\u652F\u6255\u3044\u306E\u65B9\u6CD5\u30921\u3064\u4EE5\u4E0A\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    if (!d.smoking) e.smoking = "\u305F\u3070\u3053\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    need("license_no", "\u98F2\u98DF\u5E97\u55B6\u696D\u8A31\u53EF\u306E\u756A\u53F7\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    if (!d.alcohol) e.alcohol = "0\u6642\u4EE5\u964D\u306B\u9152\u3092\u51FA\u3059\u304B\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
    if (d.alcohol === "yes" && lateNight(d) && !photos.doc_latenight) e.doc_latenight = "0\u6642\u4EE5\u964D\u306B\u9152\u3092\u51FA\u3059\u5E97\u306F\u3001\u6DF1\u591C\u9152\u985E\u63D0\u4F9B\u98F2\u98DF\u5E97\u55B6\u696D\u306E\u5C4A\u51FA\u306E\u63A7\u3048\u306E\u5199\u771F\u304C\u8981\u308A\u307E\u3059\u3002";
    if (d.alcohol === "yes" && !lateNight(d)) e.alcohol = "\u9589\u5E97\u304C0\u6642\u3088\u308A\u524D\u306B\u306A\u3063\u3066\u3044\u307E\u3059\u30020\u6642\u4EE5\u964D\u3082\u55B6\u696D\u3059\u308B\u66DC\u65E5\u306E\u9589\u5E97\u306E\u6642\u523B\u3092\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002";
    if (d.pledges.length < 5) e.pledge = "5\u3064\u3059\u3079\u3066\u306B\u540C\u610F\u304C\u5FC5\u8981\u3067\u3059\u3002";
    return e;
  }
  function autoFlags(d) {
    const flags = [];
    const text = [d.name, d.message, d.concept_note, d.price.extras, d.seats, ...d.route.flatMap((r) => [r.t, r.s])].join(" ");
    const hits = NG_WORDS.filter((w) => text.includes(w));
    if (hits.length) flags.push(`\u63A5\u5F85\u3092\u601D\u308F\u305B\u308B\u8A00\u8449\uFF1A${hits.join("\u30FB")}`);
    const est = estimate(d.price);
    if (est && est.total >= 15e3) flags.push(`1\u4EBA\u306E\u76EE\u5B89\u304C\u9AD8\u3044\uFF08${yen(est.total)}\u5186\uFF09`);
    if (d.price.model === "set" && d.price.set_min > 120) flags.push("\u30BB\u30C3\u30C8\u306E\u6642\u9593\u304C\u9577\u3044");
    return flags;
  }
  var FIELD_LABEL = {
    name: "\u5E97\u540D",
    area_id: "\u8857",
    address: "\u4F4F\u6240",
    floor: "\u968E",
    station: "\u6700\u5BC4\u308A\u99C5",
    walk_min: "\u5F92\u6B69",
    route_t1: "\u884C\u304D\u65B9",
    concept: "\u30B3\u30F3\u30BB\u30D7\u30C8",
    concept_note: "\u30B3\u30F3\u30BB\u30D7\u30C8",
    hours: "\u55B6\u696D\u6642\u9593",
    model: "\u6599\u91D1\u306E\u5F62",
    set_yen: "\u30BB\u30C3\u30C8\u6599\u91D1",
    set_min: "\u30BB\u30C3\u30C8\u306E\u6642\u9593",
    ext_yen: "\u5EF6\u9577",
    drink_yen: "\u30C9\u30EA\u30F3\u30AF",
    charge_yen: "\u30C1\u30E3\u30FC\u30B8",
    service_pct: "\u30B5\u30FC\u30D3\u30B9\u6599",
    tax: "\u7A0E",
    card_fee_pct: "\u30AB\u30FC\u30C9\u306E\u624B\u6570\u6599",
    pay: "\u652F\u6255\u3044",
    smoking: "\u305F\u3070\u3053",
    license_no: "\u55B6\u696D\u8A31\u53EF",
    alcohol: "\u6DF1\u591C\u306E\u9152",
    doc_latenight: "\u5C4A\u51FA\u306E\u63A7\u3048",
    pledge: "\u8A93\u7D04"
  };
  function formPage(shop, d, photos, areasAll, errors = {}, note = "") {
    const tok = shop.edit_token;
    const v = (x) => x === "" || x == null ? "" : x;
    const err = (k) => errors[k] ? html`<p class="err" id="e-${k}">${errors[k]}</p>` : "";
    const inv = (k) => errors[k] ? raw(` aria-invalid="true" aria-describedby="e-${k}"`) : "";
    const chk = (c) => c ? raw(" checked") : "";
    const sel = (c) => c ? raw(" selected") : "";
    const p = d.price || {}, b = d.booking || {};
    const money = (k, label, hint = "", unit = "\u5186") => html`<label class="field fld-num" id="f-${k}"><span class="lab-f">${label}</span>${hint ? html`<span class="hint">${hint}</span>` : ""}
    <span class="unit"><input class="inp num" name="${k}" inputmode="numeric" maxlength="7" value="${v(p[k])}"${inv(k)}><span>${unit}</span></span>${err(k)}</label>`;
    const photoField = (slot, label, hint) => html`<div class="field photo-f" id="f-${slot}">
    <span class="lab-f">${label}</span>${hint ? html`<span class="hint">${hint}</span>` : ""}
    ${photos[slot] ? html`<div class="have"><img src="/owner/f/${tok}/photo/${slot}" alt="" width="240" height="160"><label class="ck"><input type="checkbox" name="rm_${slot}" value="1"><i></i>この写真を外す</label></div>` : ""}
    <label class="file"><input type="file" name="photo_${slot}" accept="image/jpeg,image/png,image/webp"${inv(slot)}><span class="file-btn">${photos[slot] ? "\u64AE\u308A\u76F4\u3057\u305F\u5199\u771F\u306B\u66FF\u3048\u308B" : "\u5199\u771F\u3092\u9078\u3076"}</span><span class="file-name" data-file-name></span></label>
    ${err(slot)}</div>`;
    const errKeys = Object.keys(errors);
    const sections = [["s-basic", "\u5E97\u306E\u57FA\u672C"], ["s-place", "\u5834\u6240\u3068\u884C\u304D\u65B9"], ["s-hours", "\u55B6\u696D\u6642\u9593"], ["s-price", "\u6599\u91D1"], ["s-info", "\u5E97\u306E\u60C5\u5831"], ["s-photo", "\u5199\u771F"], ["s-law", "\u8A31\u53EF\u3068\u5C4A\u51FA"], ["s-book", "\u4E88\u7D04\u306E\u53D7\u3051\u65B9"], ["s-pledge", "\u8A93\u7D04"]];
    const areaGroups = {};
    for (const a of areasAll) (areaGroups[a.pref] ||= []).push(a);
    const body = html`
  <div class="head head-form">
    <h1>掲載のフォーム</h1>
    <p class="sub">${shop.status === "live" ? "\u63B2\u8F09\u4E2D\u306E\u5185\u5BB9\u3092\u76F4\u3057\u3066\u3044\u307E\u3059\u3002\u9001\u308B\u3068\u3059\u3050\u306B\u53CD\u6620\u3057\u307E\u3059\u3002" : `\u66F8\u304D\u304B\u3051\u3000\u4FDD\u5B58 ${dateLabelJa(shop.updated_at)}`}</p>
  </div>
  ${note ? html`<p class="notice" role="status">${note}</p>` : ""}
  ${errKeys.length ? html`<div class="err-box" role="alert" tabindex="-1" data-focus><p>送れませんでした。${errKeys.length}か所を直してください。</p>
    <ul>${errKeys.map((k) => html`<li><a href="#f-${k}">${FIELD_LABEL[k] || k}</a>：${errors[k]}</li>`)}</ul></div>` : ""}
  <form class="layout form-layout" method="post" action="/owner/f/${tok}" enctype="multipart/form-data" novalidate data-shop-form>
    <nav class="side toc" aria-label="フォームの節">
      <ol>${sections.map(([id, l], i) => html`<li><a href="#${id}"><span class="num">${i + 1}</span>${l}</a></li>`)}</ol>
      <button class="btn btn-line btn-block" type="submit" name="act" value="save">途中で保存</button>
      <p class="toc-note">このページのアドレスから、いつでも続けられます（メールでも送っています）。</p>
    </nav>
    <div class="form-body">
      <section class="sec sec-first" id="s-basic"><h2><span class="num">1</span>店の基本</h2>
        <label class="field" id="f-name"><span class="lab-f">店名</span><input class="inp" name="name" maxlength="40" value="${v(d.name)}"${inv("name")}>${err("name")}</label>
        <fieldset class="field"><legend class="lab-f">業態</legend><div class="opts">
          ${Object.entries(KINDS).map(([k, l]) => html`<label class="rd"><input type="radio" name="kind" value="${k}"${chk(d.kind === k)}><i></i>${l}</label>`)}</div></fieldset>
        <fieldset class="field" id="f-concept" data-show-if="kind=concafe"><legend class="lab-f">コンセプト（コンセプトカフェだけ）</legend><div class="opts">
          ${Object.entries(CONCEPTS).map(([k, l]) => html`<label class="rd"><input type="radio" name="concept" value="${k}"${chk(d.concept === k)}${inv("concept")}><i></i>${l}</label>`)}</div>${err("concept")}
          <label class="field sub-field" id="f-concept_note"><span class="hint">「その他」の時：20字まで（例 時計工房）</span><input class="inp" name="concept_note" maxlength="20" value="${v(d.concept_note)}"${inv("concept_note")}>${err("concept_note")}</label>
        </fieldset>
      </section>

      <section class="sec" id="s-place"><h2><span class="num">2</span>場所と行き方</h2>
        <label class="field" id="f-area_id"><span class="lab-f">街</span><span class="hint">一覧のどの街に出すか。無い時は運営に知らせてください。</span>
          <select class="sel inp" name="area_id"${inv("area_id")}><option value="">選ぶ</option>
          ${Object.entries(areaGroups).map(([pref, list2]) => html`<optgroup label="${pref}">${list2.map((a) => html`<option value="${a.id}"${sel(d.area_id === a.id)}>${a.name}（${a.city}）</option>`)}</optgroup>`)}
          </select>${err("area_id")}</label>
        <label class="field" id="f-address"><span class="lab-f">住所</span><span class="hint">番地まで。ビル名と階は下の欄に。</span><input class="inp" name="address" maxlength="120" autocomplete="street-address" value="${v(d.address)}"${inv("address")}>${err("address")}</label>
        <div class="two">
          <label class="field"><span class="lab-f">ビル名<em class="opt">任意</em></span><input class="inp" name="building" maxlength="40" value="${v(d.building)}"></label>
          <label class="field" id="f-floor"><span class="lab-f">階</span><input class="inp" name="floor" maxlength="12" value="${v(d.floor)}" placeholder="3"${inv("floor")}>${err("floor")}</label>
        </div>
        <div class="three">
          <label class="field" id="f-station"><span class="lab-f">最寄り駅</span><input class="inp" name="station" maxlength="30" value="${v(d.station)}"${inv("station")}>${err("station")}</label>
          <label class="field"><span class="lab-f">出口<em class="opt">任意</em></span><input class="inp" name="exit" maxlength="20" value="${v(d.exit)}" placeholder="C3出口"></label>
          <label class="field fld-num" id="f-walk_min"><span class="lab-f">徒歩</span><span class="unit"><input class="inp num" name="walk_min" inputmode="numeric" maxlength="2" value="${v(d.walk_min)}"${inv("walk_min")}><span>分</span></span>${err("walk_min")}</label>
        </div>
        <fieldset class="field route-f" id="f-route_t1"><legend class="lab-f">駅から店まで（3つまで）</legend>
          <span class="hint">初めての人が迷わない順に。左に目印、右に補足（例：末広通りを右へ 3分／コンビニの角を過ぎて2つ目のビル）。</span>
          ${[0, 1, 2].map((i) => html`<div class="route-row"><span class="num">${i + 1}</span>
            <input class="inp" name="route_t${i + 1}" maxlength="40" aria-label="${i + 1}つ目の目印" value="${v(d.route?.[i]?.t)}"${i === 0 ? inv("route_t1") : ""}>
            <input class="inp" name="route_s${i + 1}" maxlength="60" aria-label="${i + 1}つ目の補足" value="${v(d.route?.[i]?.s)}"></div>`)}
          ${err("route_t1")}</fieldset>
        <label class="field"><span class="lab-f">店の電話<em class="opt">任意</em></span><span class="hint">店のページに出します。</span><input class="inp" name="phone" type="tel" maxlength="20" value="${v(d.phone)}"></label>
      </section>

      <section class="sec" id="s-hours"><h2><span class="num">3</span>営業時間</h2>
        <div class="field" id="f-hours"><span class="hint">0時を過ぎる閉店は「翌」で選んでください。休みの曜日は「休み」に印を。</span>
          <div class="hours-t" role="table" aria-label="曜日ごとの営業時間">
          ${DAYS7.map((k) => {
      const h = d.hours?.[k];
      return html`<div class="hrow" role="row"><span class="wd" role="rowheader">${WD_JA[k]}</span>
            <select class="sel inp" name="h_${k}_open" aria-label="${WD_JA[k]}曜の開店">${timeOptions(600, 1680, h ? h.open : 1140)}</select>
            <span class="tilde">〜</span>
            <select class="sel inp" name="h_${k}_close" aria-label="${WD_JA[k]}曜の閉店">${timeOptions(720, 1800, h ? h.close : 1500)}</select>
            <label class="ck"><input type="checkbox" name="h_${k}_off" value="1"${chk(d.hours && !h)}><i></i>休み</label></div>`;
    })}
          </div>${err("hours")}</div>
      </section>

      <section class="sec" id="s-price"><h2><span class="num">4</span>料金</h2>
        <p class="sec-lead">全部の欄を埋めてください。1人の目安は、この欄からサイトが同じ決まりで計算して、一覧と店のページに出します。</p>
        <fieldset class="field" id="f-model"><legend class="lab-f">料金の形</legend><div class="opts">
          ${Object.entries(MODELS).map(([k, l]) => html`<label class="rd"><input type="radio" name="model" value="${k}"${chk(p.model === k)}${inv("model")}><i></i>${l}</label>`)}</div>${err("model")}</fieldset>
        <div class="price-grid">
          <div class="pg" data-show-if="model=set">${money("set_yen", "\u30BB\u30C3\u30C8\u6599\u91D1")}${money("set_min", "\u30BB\u30C3\u30C8\u306E\u6642\u9593", "", "\u5206")}${money("ext_yen", "\u5EF6\u9577 30\u5206", "\u5EF6\u9577\u304C\u7121\u3044\u5E97\u306F 0")}
            <label class="ck ck-wide"><input type="checkbox" name="nomihodai" value="1"${chk(p.nomihodai)}><i></i>セットに飲み放題が含まれる</label></div>
          <div class="pg" data-show-if="model=charge">${money("charge_yen", "\u30C1\u30E3\u30FC\u30B8", "\u5E2D\u6599\u30FB\u304A\u901A\u3057")}</div>
          <div class="pg">${money("drink_yen", "\u30C9\u30EA\u30F3\u30AF 1\u676F", "\u3044\u3061\u3070\u3093\u5B89\u3044\u5024\u6BB5")}${money("service_pct", "\u30B5\u30FC\u30D3\u30B9\u6599\u30FBTAX", "\u7121\u3044\u5E97\u306F 0", "%")}</div>
          <div class="pg">${money("staff_drink_yen", "\u30B9\u30BF\u30C3\u30D5\u306E\u30C9\u30EA\u30F3\u30AF", "\u3042\u308B\u5E97\u3060\u3051")}${money("cheki_yen", "\u30C1\u30A7\u30AD", "\u3042\u308B\u5E97\u3060\u3051")}${money("card_fee_pct", "\u30AB\u30FC\u30C9\u306E\u624B\u6570\u6599", "\u30AB\u30FC\u30C9\u3092\u4F7F\u3048\u308B\u5E97\u3002\u7121\u3044\u5E97\u306F 0", "%")}</div>
        </div>
        <fieldset class="field" id="f-tax"><legend class="lab-f">上の料金は</legend><div class="opts">
          <label class="rd"><input type="radio" name="tax" value="incl"${chk(p.tax === "incl")}${inv("tax")}><i></i>税込</label>
          <label class="rd"><input type="radio" name="tax" value="excl"${chk(p.tax === "excl")}><i></i>税抜</label></div>${err("tax")}</fieldset>
        <label class="field"><span class="lab-f">ほかの別料金<em class="opt">任意</em></span><span class="hint">60字まで（例 カラオケ 1曲200円）</span><input class="inp" name="extras" maxlength="60" value="${v(p.extras)}"></label>
        <output class="est" data-est>${(() => {
      const e = estimate(p);
      return e ? html`1人の目安 <b class="num">${yen(e.total)}</b>円（${e.label}）` : "\u6599\u91D1\u306E\u5F62\u3068\u91D1\u984D\u3092\u5165\u308C\u308B\u3068\u30011\u4EBA\u306E\u76EE\u5B89\u304C\u51FA\u307E\u3059\u3002";
    })()}</output>
      </section>

      <section class="sec" id="s-info"><h2><span class="num">5</span>店の情報</h2>
        <label class="field"><span class="lab-f">席<em class="opt">任意</em></span><input class="inp" name="seats" maxlength="40" value="${v(d.seats)}" placeholder="カウンター8席・テーブル2卓"></label>
        <fieldset class="field" id="f-pay"><legend class="lab-f">支払い</legend><div class="opts">
          ${Object.entries(PAYS).map(([k, l]) => html`<label class="ck"><input type="checkbox" name="pay" value="${k}"${chk((d.pay || []).includes(k))}><i></i>${l}</label>`)}</div>${err("pay")}</fieldset>
        <fieldset class="field" id="f-smoking"><legend class="lab-f">たばこ</legend><div class="opts">
          ${Object.entries(SMOKING).map(([k, l]) => html`<label class="rd"><input type="radio" name="smoking" value="${k}"${chk(d.smoking === k)}><i></i>${l}</label>`)}</div>${err("smoking")}</fieldset>
        <fieldset class="field"><legend class="lab-f">雰囲気<em class="opt">任意</em></legend><div class="opts">
          ${Object.entries(TAGS).map(([k, l]) => html`<label class="ck"><input type="checkbox" name="tags" value="${k}"${chk((d.tags || []).includes(k))}><i></i>${l}</label>`)}</div></fieldset>
        <label class="field"><span class="lab-f">店から<em class="opt">任意</em></span><span class="hint">200字まで。お酒や料理、どんな人が来ているかなど、事実を書いてください。</span>
          <textarea class="inp" name="message" rows="4" maxlength="200" data-count>${v(d.message)}</textarea></label>
      </section>

      <section class="sec" id="s-photo"><h2><span class="num">6</span>写真</h2>
        <p class="sec-lead">店が撮った写真だけを載せます。横長で、明るい時間に撮ると見やすくなります。スタッフやお客さんの顔は写さないでください。1枚 8MB まで。</p>
        <div class="photo-grid">
          ${photoField("inside", "\u5E97\u5185", "\u30AB\u30A6\u30F3\u30BF\u30FC\u3084\u5E2D\u304C\u5206\u304B\u308B\u3088\u3046\u306B")}
          ${photoField("entrance", "\u30D3\u30EB\u306E\u5165\u53E3", "\u521D\u3081\u3066\u306E\u4EBA\u304C\u898B\u3064\u3051\u3089\u308C\u308B\u3088\u3046\u306B")}
          ${photoField("outside", "\u5916\u89B3", "\u901A\u308A\u304B\u3089\u898B\u305F\u69D8\u5B50")}
          ${photoField("menu", "\u6599\u91D1\u8868", "\u5E97\u306B\u7F6E\u3044\u3066\u3044\u308B\u6599\u91D1\u8868")}
        </div>
      </section>

      <section class="sec" id="s-law"><h2><span class="num">7</span>許可と届出</h2>
        <label class="field" id="f-license_no"><span class="lab-f">飲食店営業許可の番号</span><span class="hint">店のページには出しません。運営の確認に使います。</span><input class="inp" name="license_no" maxlength="40" value="${v(d.license_no)}"${inv("license_no")}>${err("license_no")}</label>
        <fieldset class="field" id="f-alcohol"><legend class="lab-f">0時以降に酒を出しますか</legend><div class="opts">
          <label class="rd"><input type="radio" name="alcohol" value="yes"${chk(d.alcohol === "yes")}${inv("alcohol")}><i></i>出す</label>
          <label class="rd"><input type="radio" name="alcohol" value="no"${chk(d.alcohol === "no")}><i></i>出さない</label></div>${err("alcohol")}</fieldset>
        <div data-show-if="alcohol=yes">${photoField("doc_latenight", "\u6DF1\u591C\u9152\u985E\u63D0\u4F9B\u98F2\u98DF\u5E97\u55B6\u696D\u306E\u5C4A\u51FA\u306E\u63A7\u3048", "\u8B66\u5BDF\u7F72\u306E\u53D7\u7406\u5370\u304C\u5206\u304B\u308B\u5199\u771F\u3002\u5E97\u306E\u30DA\u30FC\u30B8\u306B\u306F\u51FA\u3057\u307E\u305B\u3093\u3002")}</div>
      </section>

      <section class="sec" id="s-book"><h2><span class="num">8</span>予約の受け方</h2>
        <div class="three">
          <label class="field"><span class="lab-f">枠の長さ</span><select class="sel inp" name="slot_min"><option value="30"${sel(b.slot_min !== 60)}>30分ごと</option><option value="60"${sel(b.slot_min === 60)}>60分ごと</option></select></label>
          <label class="field"><span class="lab-f">1つの枠で受ける組数</span><select class="sel inp" name="per_slot">${[1, 2, 3, 4, 5].map((i) => html`<option value="${i}"${sel((b.per_slot || 1) === i)}>${i}組</option>`)}</select></label>
          <label class="field"><span class="lab-f">1組の人数の上限</span><select class="sel inp" name="max_people">${[2, 3, 4, 5, 6, 8, 10].map((i) => html`<option value="${i}"${sel((b.max_people || 6) === i)}>${i}名</option>`)}</select></label>
        </div>
        <label class="ck ck-wide"><input type="checkbox" name="auto_confirm" value="1"${chk(b.auto_confirm)}><i></i>申し込みを自動で受ける（印が無い時は、管理ページで店が「受ける」を押すまで決まりません）</label>
        <p class="hint">受付は開店から閉店の1時間前まで、来店の30分前に締め切ります。日ごとの休みは管理ページから止められます。</p>
      </section>

      <section class="sec" id="s-pledge"><h2><span class="num">9</span>誓約</h2>
        <fieldset class="field" id="f-pledge"><legend class="vh">誓約</legend>
          ${[["p1", "\u63A5\u5F85\uFF08\u96A3\u306B\u5EA7\u308B\u30FB\u6307\u540D\u30FB\u540C\u4F34\u30FB\u30B2\u30FC\u30E0\u306E\u76F8\u624B\u306A\u3069\uFF09\u3092\u3057\u307E\u305B\u3093"], ["p2", "20\u6B73\u672A\u6E80\u306E\u4EBA\u306B\u9152\u3092\u51FA\u3057\u307E\u305B\u3093"], ["p3", "18\u6B73\u672A\u6E80\u306E\u4EBA\u309222\u6642\u4EE5\u964D\u306B\u50CD\u304B\u305B\u305A\u3001\u5BA2\u3068\u3057\u3066\u5165\u308C\u307E\u305B\u3093"], ["p4", "\u5BA2\u5F15\u304D\uFF08\u8DEF\u4E0A\u306E\u547C\u3073\u8FBC\u307F\u3092\u542B\u3080\uFF09\u3092\u4F7F\u308F\u305A\u3001\u5BA2\u5F15\u304D\u304C\u9023\u308C\u3066\u304D\u305F\u5BA2\u3092\u53D7\u3051\u5165\u308C\u307E\u305B\u3093"], ["p5", "\u53CD\u793E\u4F1A\u7684\u52E2\u529B\u3067\u306F\u306A\u304F\u3001\u95A2\u308F\u308A\u3082\u3042\u308A\u307E\u305B\u3093"]].map(([k, l]) => html`<label class="ck ck-wide"><input type="checkbox" name="pledge" value="${k}"${chk((d.pledges || []).includes(k))}${inv("pledge")}><i></i>${l}</label>`)}
          ${err("pledge")}</fieldset>
        <p class="hint">違反が分かった時は、運営が掲載を止めます。年に1回、書類と誓約の更新をメールでお願いします。</p>
      </section>

      <div class="form-send">
        <button class="go" type="submit" name="act" value="send">${shop.status === "live" ? "\u76F4\u3057\u305F\u5185\u5BB9\u3092\u9001\u308B" : "\u5185\u5BB9\u3092\u9001\u308B"}</button>
        <button class="btn btn-line" type="submit" name="act" value="save">途中で保存</button>
        <p class="form-note">${shop.status === "live" ? "\u6599\u91D1\u3092\u5909\u3048\u305F\u6642\u306F\u3001\u904B\u55B6\u304C\u5F8C\u304B\u3089\u78BA\u304B\u3081\u307E\u3059\u3002" : `\u9001\u308B\u3068 ${shop.email} \u306B\u78BA\u8A8D\u306E\u30E1\u30FC\u30EB\u304C\u5C4A\u304D\u307E\u3059\u3002\u30EA\u30F3\u30AF\u3092\u62BC\u3057\u305F\u6642\u70B9\u3067\u3001\u63B2\u8F09\u3068\u4E88\u7D04\u306E\u53D7\u4ED8\u304C\u59CB\u307E\u308A\u307E\u3059\u3002`}</p>
      </div>
    </div>
  </form>`;
    return body;
  }
  async function shopByEdit(DB, tok) {
    const r = await DB.prepare("SELECT * FROM shops WHERE edit_token = ?").bind(tok).first();
    return r ? { ...r, d: parse2(r.data) } : null;
  }
  async function photoMap(DB, id) {
    const { results } = await DB.prepare("SELECT slot, key FROM photos WHERE shop_id = ?").bind(id).all();
    return Object.fromEntries(results.map((r) => [r.slot, r.key]));
  }
  async function allAreas(DB) {
    return (await DB.prepare("SELECT * FROM areas ORDER BY sort").all()).results;
  }
  function sniff(buf) {
    const b = new Uint8Array(buf.slice(0, 12));
    if (b[0] === 255 && b[1] === 216) return ["image/jpeg", "jpg"];
    if (b[0] === 137 && b[1] === 80 && b[2] === 78 && b[3] === 71) return ["image/png", "png"];
    if (b[0] === 82 && b[1] === 73 && b[8] === 87 && b[9] === 69) return ["image/webp", "webp"];
    return null;
  }
  async function savePhotos(env, shop, f, errors) {
    const slots = [...Object.keys(PHOTO_SLOTS), "doc_latenight"];
    for (const slot of slots) {
      if (f.get(`rm_${slot}`) === "1") await env.DB.prepare("DELETE FROM photos WHERE shop_id = ? AND slot = ?").bind(shop.id, slot).run();
      const file = f.get(`photo_${slot}`);
      if (!file || typeof file === "string" || !file.size) continue;
      if (file.size > MAX_PHOTO) {
        errors[slot] = "8MB \u3088\u308A\u5927\u304D\u3044\u5199\u771F\u306F\u9001\u308C\u307E\u305B\u3093\u3002";
        continue;
      }
      const buf = await file.arrayBuffer();
      const t = sniff(buf);
      if (!t) {
        errors[slot] = "JPEG\u30FBPNG\u30FBWebP \u306E\u5199\u771F\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
        continue;
      }
      const key = `${slot === "doc_latenight" ? "docs" : "shops"}/${shop.id}/${slot}-${token(6)}.${t[1]}`;
      await env.PHOTOS.put(key, buf, { httpMetadata: { contentType: t[0] } });
      await env.DB.prepare("INSERT OR REPLACE INTO photos (shop_id, slot, key, created_at) VALUES (?, ?, ?, ?)").bind(shop.id, slot, key, isoNow(env)).run();
    }
  }
  async function ownerForm(ctx, tok) {
    const { env, request } = ctx;
    const DB = env.DB;
    const areas2 = await liveAreas(DB);
    const shop = await shopByEdit(DB, tok);
    if (!shop || shop.status === "stopped") return respond(notFound(areas2), 404);
    const areasAll = await allAreas(DB);
    const q = new URL(request.url).searchParams;
    if (request.method === "POST") {
      const f = await request.formData();
      const act = f.get("act") === "send" ? "send" : "save";
      const d = readForm(f, shop.d);
      const errors = {};
      await savePhotos(env, shop, f, errors);
      const photos2 = await photoMap(DB, shop.id);
      const now = isoNow(env);
      const est = estimate(d.price);
      d.latenight = !!(d.alcohol === "yes" && photos2.doc_latenight);
      const cols = [d.name || shop.name, d.kind || shop.kind, d.area_id || null, JSON.stringify(d), est ? est.total : null, d.walk_min === "" ? null : d.walk_min, now];
      const upd = `UPDATE shops SET name = ?, kind = ?, area_id = ?, data = ?, est_yen = ?, walk_min = ?, updated_at = ?`;
      if (act === "save" || Object.keys(errors).length) {
        await DB.prepare(`${upd} WHERE id = ?`).bind(...cols, shop.id).run();
        const s2 = await shopByEdit(DB, tok);
        return respond(page({
          title: "\u63B2\u8F09\u306E\u30D5\u30A9\u30FC\u30E0",
          areas: areas2,
          current: "owner",
          noindex: true,
          scripts: ["form.js"],
          body: formPage(s2, d, photos2, areasAll, errors, Object.keys(errors).length ? "" : "\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002")
        }), Object.keys(errors).length ? 422 : 200, { "Cache-Control": "no-store" });
      }
      Object.assign(errors, validate(d, photos2));
      if (Object.keys(errors).length) {
        await DB.prepare(`${upd} WHERE id = ?`).bind(...cols, shop.id).run();
        const s2 = await shopByEdit(DB, tok);
        return respond(page({ title: "\u63B2\u8F09\u306E\u30D5\u30A9\u30FC\u30E0", areas: areas2, current: "owner", noindex: true, scripts: ["form.js"], body: formPage(s2, d, photos2, areasAll, errors) }), 422, { "Cache-Control": "no-store" });
      }
      const flags = autoFlags(d);
      const origin = new URL(request.url).origin;
      if (shop.status === "live" || shop.status === "paused" || shop.status === "review") {
        const priceChanged = JSON.stringify(shop.d.price) !== JSON.stringify(d.price);
        const allFlags = [...flags, ...priceChanged && shop.status === "live" ? ["\u6599\u91D1\u3092\u5909\u3048\u305F\uFF08\u904B\u55B6\u304C\u5F8C\u304B\u3089\u78BA\u8A8D\uFF09"] : []];
        const status = flags.length ? "review" : shop.status === "review" ? "review" : shop.status;
        await DB.prepare(`${upd}, status = ?, flags = ? WHERE id = ?`).bind(...cols, status, JSON.stringify(allFlags), shop.id).run();
        return redirect(`/m/${shop.manage_token}?saved=1`);
      }
      const vt = token();
      await DB.prepare(`${upd}, status = 'await_email', verify_token = ?, flags = ? WHERE id = ?`).bind(...cols, vt, JSON.stringify(flags), shop.id).run();
      await sendMail(
        env,
        shop.email,
        `\u3010\u3088\u308B\u3057\u308B\u3079\u3011${d.name}\u306E\u63B2\u8F09\u3092\u59CB\u3081\u308B\u306B\u306F`,
        `${d.name} \u69D8

\u30D5\u30A9\u30FC\u30E0\u3092\u53D7\u3051\u4ED8\u3051\u307E\u3057\u305F\u3002\u4E0B\u306E\u30EA\u30F3\u30AF\u3092\u958B\u304D\u3001\u300C\u63B2\u8F09\u3092\u59CB\u3081\u308B\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u62BC\u3057\u305F\u6642\u70B9\u3067\u3001\u63B2\u8F09\u3068\u4E88\u7D04\u306E\u53D7\u4ED8\u304C\u59CB\u307E\u308A\u307E\u3059\u3002

${origin}/owner/v/${vt}

\u8CBB\u7528\u306F\u4E00\u5207\u304B\u304B\u308A\u307E\u305B\u3093\u3002\u5F8C\u304B\u3089\u6709\u6599\u306B\u5207\u308A\u66FF\u308F\u308B\u3053\u3068\u3082\u3042\u308A\u307E\u305B\u3093\u3002\u63B2\u8F09\u306F\u7BA1\u7406\u30DA\u30FC\u30B8\u304B\u3089\u3044\u3064\u3067\u3082\u3084\u3081\u3089\u308C\u307E\u3059\u3002`
      );
      return respond(message({
        title: "\u78BA\u8A8D\u306E\u30E1\u30FC\u30EB\u3092\u9001\u308A\u307E\u3057\u305F",
        areas: areas2,
        dev: env.DEV_MAIL === "1",
        lines: [`${shop.email} \u306B\u5C4A\u3044\u305F\u30E1\u30FC\u30EB\u306E\u30EA\u30F3\u30AF\u3092\u958B\u304D\u3001\u300C\u63B2\u8F09\u3092\u59CB\u3081\u308B\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002`, "\u30E1\u30FC\u30EB\u304C\u5C4A\u304B\u306A\u3044\u6642\u306F\u3001\u8FF7\u60D1\u30E1\u30FC\u30EB\u306E\u30D5\u30A9\u30EB\u30C0\u3082\u898B\u3066\u304F\u3060\u3055\u3044\u3002"]
      }), 200, { "Cache-Control": "no-store" });
    }
    const photos = await photoMap(DB, shop.id);
    return respond(page({
      title: "\u63B2\u8F09\u306E\u30D5\u30A9\u30FC\u30E0",
      areas: areas2,
      current: "owner",
      noindex: true,
      scripts: ["form.js"],
      body: formPage(shop, shop.d, photos, areasAll, {}, q.get("started") ? `\u30D5\u30A9\u30FC\u30E0\u306E\u30A2\u30C9\u30EC\u30B9\u3092 ${shop.email} \u306B\u3082\u9001\u308A\u307E\u3057\u305F\u3002` : "")
    }), 200, { "Cache-Control": "no-store" });
  }
  async function ownerFormPhoto(ctx, tok, slot) {
    const shop = await shopByEdit(ctx.env.DB, tok);
    if (!shop) return new Response("Not found", { status: 404 });
    const row = await ctx.env.DB.prepare("SELECT key FROM photos WHERE shop_id = ? AND slot = ?").bind(shop.id, slot).first();
    return servePhotoKey(ctx.env, row?.key, true);
  }
  async function servePhotoKey(env, key, priv = false) {
    if (!key) return new Response("Not found", { status: 404 });
    if (key.startsWith("/seed/")) return new Response(null, { status: 302, headers: { Location: key } });
    const obj = await env.PHOTOS.get(key);
    if (!obj) return new Response("Not found", { status: 404 });
    return new Response(obj.body, { headers: { "Content-Type": obj.httpMetadata?.contentType || "image/jpeg", "Cache-Control": priv ? "private, no-store" : "public, max-age=86400" } });
  }
  async function publicPhoto(ctx, key) {
    const row = await ctx.env.DB.prepare(`SELECT p.key FROM photos p JOIN shops s ON s.id = p.shop_id
    WHERE p.key = ? AND p.slot != 'doc_latenight' AND s.status = 'live'`).bind(key).first();
    return servePhotoKey(ctx.env, row?.key);
  }
  async function ownerVerify(ctx, vt) {
    const { env, request } = ctx;
    const DB = env.DB;
    const areas2 = await liveAreas(DB);
    const r = await DB.prepare("SELECT * FROM shops WHERE verify_token = ?").bind(vt).first();
    if (!r) return respond(notFound(areas2), 404);
    if (r.status !== "await_email") return redirect(`/m/${r.manage_token || ""}`);
    if (request.method === "POST") {
      const flags = parse2(r.flags);
      const mt = r.manage_token || token();
      const now = isoNow(env);
      const ip = request.headers.get("CF-Connecting-IP") || "local";
      const status = Array.isArray(flags) && flags.length ? "review" : "live";
      await DB.prepare(`UPDATE shops SET status = ?, manage_token = ?, consent_at = ?, consent_ip = ?, published_at = ?, updated_at = ? WHERE id = ?`).bind(status, mt, now, ip, status === "live" ? now : null, now, r.id).run();
      const origin = new URL(request.url).origin;
      await sendMail(
        env,
        r.email,
        `\u3010\u3088\u308B\u3057\u308B\u3079\u3011${r.name}\u306E\u7BA1\u7406\u30DA\u30FC\u30B8`,
        `${r.name} \u69D8

${status === "live" ? "\u63B2\u8F09\u3068\u4E88\u7D04\u306E\u53D7\u4ED8\u3092\u59CB\u3081\u307E\u3057\u305F\u3002" : "\u904B\u55B6\u304C\u5185\u5BB9\u3092\u78BA\u304B\u3081\u3066\u304B\u3089\u63B2\u8F09\u3057\u307E\u3059\u3002"}

\u7BA1\u7406\u30DA\u30FC\u30B8\uFF08\u4E88\u7D04\u306E\u78BA\u8A8D\u30FB\u53D7\u4ED8\u306E\u4F11\u307F\u30FB\u63B2\u8F09\u3092\u3084\u3081\u308B\uFF09\uFF1A
${origin}/m/${mt}

\u5E97\u306E\u30DA\u30FC\u30B8\uFF1A${origin}/s/${r.id}

\u3053\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u77E5\u3063\u3066\u3044\u308B\u4EBA\u306F\u3001\u4E88\u7D04\u3092\u53D7\u3051\u305F\u308A\u65AD\u3063\u305F\u308A\u3067\u304D\u307E\u3059\u3002\u4EBA\u306B\u6E21\u3055\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002`
      );
      return redirect(`/m/${mt}?new=1`);
    }
    const d = parse2(r.data);
    const body = html`<div class="narrow form-page">
    <h1 class="h-page">掲載を始める</h1>
    <dl class="summary">
      <div><dt>店</dt><dd>${r.name}（${KINDS[r.kind]}）</dd></div>
      <div><dt>場所</dt><dd>${d.address} ${d.building || ""}</dd></div>
      <div><dt>メール</dt><dd>${r.email}</dd></div>
    </dl>
    <ul class="plain">
      <li>費用は一切かかりません。後から有料に切り替わることもありません。</li>
      <li>掲載は、管理ページの「掲載をやめる」でいつでもやめられます。</li>
      <li>フォームの誓約に反することが分かった時は、運営が掲載を止めます。</li>
    </ul>
    <form method="post"><button class="go" type="submit">この内容で掲載を始める</button></form>
  </div>`;
    return respond(page({ title: "\u63B2\u8F09\u3092\u59CB\u3081\u308B", areas: areas2, noindex: true, body }), 200, { "Cache-Control": "no-store" });
  }
  var SHOP_STATUS = { live: "\u63B2\u8F09\u4E2D", review: "\u904B\u55B6\u306E\u78BA\u8A8D\u5F85\u3061", paused: "\u63B2\u8F09\u3092\u3084\u3081\u3066\u3044\u307E\u3059", stopped: "\u904B\u55B6\u304C\u505C\u6B62\u3057\u3066\u3044\u307E\u3059", await_email: "\u30E1\u30FC\u30EB\u306E\u78BA\u8A8D\u5F85\u3061", draft: "\u66F8\u304D\u304B\u3051" };
  var RES_LABEL = { pending: "\u8FD4\u4E8B\u5F85\u3061", confirmed: "\u6C7A\u307E\u308A", declined: "\u304A\u65AD\u308A", cancelled: "\u53D6\u308A\u6D88\u3057", unverified: "\u30E1\u30FC\u30EB\u306E\u78BA\u8A8D\u5F85\u3061", full: "\u67A0\u304C\u57CB\u307E\u3063\u305F" };
  var DECLINE = ["\u6E80\u5E2D\u306B\u306A\u308A\u307E\u3057\u305F", "\u8CB8\u5207\u306E\u305F\u3081", "\u81E8\u6642\u4F11\u696D\u306E\u305F\u3081", "\u4EBA\u6570\u306B\u5BFE\u5FDC\u3067\u304D\u307E\u305B\u3093"];
  async function manage(ctx, mt) {
    const { env, request } = ctx;
    const DB = env.DB;
    const areas2 = await liveAreas(DB);
    const shop = mt ? await DB.prepare("SELECT * FROM shops WHERE manage_token = ?").bind(mt).first() : null;
    if (!shop) return respond(notFound(areas2), 404);
    const d = parse2(shop.data);
    const now = jstNow(env);
    const days = [0, 1, 2].map((i) => addDays(now.date, i));
    const url = new URL(request.url);
    const origin = url.origin;
    if (request.method === "POST") {
      const f = await request.formData();
      const act = f.get("act");
      const back = `/m/${mt}${f.get("d") ? `?d=${f.get("d")}` : ""}`;
      if (act === "accept" || act === "decline") {
        const r = await DB.prepare(`SELECT * FROM reservations WHERE id = ? AND shop_id = ? AND status = 'pending'`).bind(f.get("id"), shop.id).first();
        if (r) {
          const reason = DECLINE.includes(f.get("reason")) ? f.get("reason") : DECLINE[0];
          await DB.prepare(`UPDATE reservations SET status = ?, decline_reason = ?, decided_at = ? WHERE id = ?`).bind(act === "accept" ? "confirmed" : "declined", act === "decline" ? reason : null, isoNow(env), r.id).run();
          const when = `${md(r.date)}\uFF08${WD_JA[weekday(r.date)]}\uFF09${hm(r.slot)}\u304B\u3089 ${r.people}\u540D`;
          await sendMail(
            env,
            r.email,
            act === "accept" ? `\u3010\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3057\u305F\u3011${shop.name} ${when}` : `\u3010\u304A\u65AD\u308A\u3011${shop.name} ${when}`,
            act === "accept" ? `${r.name} \u69D8

${shop.name}\u306E\u4E88\u7D04\u304C\u6C7A\u307E\u308A\u307E\u3057\u305F\u3002
${when}

\u53D6\u308A\u6D88\u3057\uFF1A${origin}/r/${r.token}
\u6765\u5E97\u306E\u6642\u306B\u8EAB\u5206\u8A3C\u3067\u5E74\u9F62\u306E\u78BA\u8A8D\u304C\u3042\u308A\u307E\u3059\u3002` : `${r.name} \u69D8

${shop.name}\u304B\u3089\u3001\u4ECA\u56DE\u306E\u4E88\u7D04\u306F\u304A\u53D7\u3051\u3067\u304D\u306A\u3044\u3068\u8FD4\u4E8B\u304C\u3042\u308A\u307E\u3057\u305F\u3002
\u7406\u7531\uFF1A${reason}
${when}

\u307B\u304B\u306E\u6642\u9593\uFF1A${origin}/s/${shop.id}`
          );
        }
        return redirect(back);
      }
      if (act === "close" || act === "open") {
        const day2 = days.includes(f.get("day")) ? f.get("day") : null;
        if (day2) await DB.prepare(act === "close" ? "INSERT OR IGNORE INTO closed_days (shop_id, date) VALUES (?, ?)" : "DELETE FROM closed_days WHERE shop_id = ? AND date = ?").bind(shop.id, day2).run();
        return redirect(back);
      }
      if (act === "pause" && shop.status === "live") await DB.prepare(`UPDATE shops SET status = 'paused', updated_at = ? WHERE id = ?`).bind(isoNow(env), shop.id).run();
      if (act === "resume" && shop.status === "paused") await DB.prepare(`UPDATE shops SET status = 'live', updated_at = ? WHERE id = ?`).bind(isoNow(env), shop.id).run();
      return redirect(back);
    }
    const day = days.includes(url.searchParams.get("d")) ? url.searchParams.get("d") : days[0];
    const { results: res } = await DB.prepare(`SELECT * FROM reservations WHERE shop_id = ? AND date = ? AND status IN ('pending','confirmed','declined','cancelled') ORDER BY slot, created_at`).bind(shop.id, day).all();
    const { results: counts } = await DB.prepare(`SELECT date, SUM(status = 'pending') p, SUM(status IN ('pending','confirmed')) n FROM reservations WHERE shop_id = ? AND date IN (?, ?, ?) GROUP BY date`).bind(shop.id, ...days).all();
    const cnt = Object.fromEntries(counts.map((c) => [c.date, c]));
    const { results: closed } = await DB.prepare(`SELECT date FROM closed_days WHERE shop_id = ? AND date IN (?, ?, ?)`).bind(shop.id, ...days).all();
    const closedSet = new Set(closed.map((c) => c.date));
    const flags = parse2(shop.flags);
    const dl = (i) => ["\u4ECA\u65E5", "\u660E\u65E5", "\u3042\u3055\u3063\u3066"][i];
    const notice = url.searchParams.get("new") ? shop.status === "live" ? "\u63B2\u8F09\u3068\u4E88\u7D04\u306E\u53D7\u4ED8\u3092\u59CB\u3081\u307E\u3057\u305F\u3002\u3053\u306E\u30DA\u30FC\u30B8\u306F\u5E97\u306E\u7BA1\u7406\u7528\u3067\u3059\u3002\u30A2\u30C9\u30EC\u30B9\u306F\u30E1\u30FC\u30EB\u3067\u3082\u9001\u3063\u3066\u3044\u307E\u3059\u3002" : "\u53D7\u3051\u4ED8\u3051\u307E\u3057\u305F\u3002\u904B\u55B6\u304C\u5185\u5BB9\u3092\u78BA\u304B\u3081\u3066\u304B\u3089\u63B2\u8F09\u3057\u307E\u3059\u3002" : url.searchParams.get("saved") ? "\u76F4\u3057\u305F\u5185\u5BB9\u3092\u53CD\u6620\u3057\u307E\u3057\u305F\u3002" : "";
    const body = html`
  <div class="manage">
    <div class="head head-manage">
      <div><p class="kind">店の管理<span>${KINDS[shop.kind]}</span></p><h1>${shop.name}</h1></div>
      <p class="sub"><span class="st st-${shop.status}">${SHOP_STATUS[shop.status]}</span>${shop.status === "live" ? html`　<a class="link" href="/s/${shop.id}">店のページを見る</a>` : ""}</p>
    </div>
    ${notice ? html`<p class="notice" role="status">${notice}</p>` : ""}
    ${shop.status === "review" && flags.length ? html`<p class="notice notice-warn">運営が確かめている点：${flags.join("\uFF0F")}</p>` : ""}
    <div class="manage-grid">
      <section class="sec sec-first">
        <h2>予約</h2>
        <nav class="day-tabs" aria-label="日にち">${days.map((dd, i) => html`<a href="?d=${dd}"${dd === day ? raw(' aria-current="page"') : ""}>${dl(i)}<span class="num">${md(dd)}</span>${cnt[dd]?.n ? html`<b class="num">${cnt[dd].n}組</b>` : ""}${cnt[dd]?.p ? html`<em>返事待ち ${cnt[dd].p}</em>` : ""}</a>`)}</nav>
        ${closedSet.has(day) ? html`<p class="book-empty">この日は予約の受付を止めています。</p>` : ""}
        ${res.length ? html`<ol class="res-list">${res.map((r) => html`<li class="res res-${r.status}">
          <p class="res-time num">${hm(r.slot)}</p>
          <div class="res-who"><b>${r.name}</b><span class="num">${r.people}名</span><span class="res-c">${r.email}${r.phone ? `\u30FB${r.phone}` : ""}</span></div>
          <div class="res-act">${r.status === "pending" ? html`
            <form method="post"><input type="hidden" name="act" value="accept"><input type="hidden" name="id" value="${r.id}"><input type="hidden" name="d" value="${day}"><button class="btn" type="submit">受ける</button></form>
            <form method="post" class="decline"><input type="hidden" name="act" value="decline"><input type="hidden" name="id" value="${r.id}"><input type="hidden" name="d" value="${day}">
              <select class="sel inp" name="reason" aria-label="お断りの理由">${DECLINE.map((x) => html`<option>${x}</option>`)}</select><button class="btn-quiet" type="submit">お断り</button></form>` : html`<span class="res-st">${RES_LABEL[r.status]}${r.decline_reason ? `\uFF08${r.decline_reason}\uFF09` : ""}</span>`}</div>
        </li>`)}</ol>` : html`<p class="book-empty">${dl(days.indexOf(day))}の予約はまだありません。</p>`}
      </section>
      <aside class="manage-side">
        <section class="sec sec-first">
          <h2>受付の休み</h2>
          <ul class="close-list">${days.map((dd, i) => html`<li><span>${dl(i)} <span class="num">${md(dd)}</span>（${WD_JA[weekday(dd)]}）</span>
            <form method="post"><input type="hidden" name="act" value="${closedSet.has(dd) ? "open" : "close"}"><input type="hidden" name="day" value="${dd}"><input type="hidden" name="d" value="${day}">
            <button class="${closedSet.has(dd) ? "btn" : "btn-quiet"}" type="submit">${closedSet.has(dd) ? "\u53D7\u4ED8\u3092\u518D\u958B" : "\u3053\u306E\u65E5\u3092\u6B62\u3081\u308B"}</button></form></li>`)}</ul>
        </section>
        <section class="sec">
          <h2>店の情報</h2>
          <p class="side-p">料金・営業時間・写真・予約の受け方は、フォームから直せます。</p>
          <p><a class="btn btn-line" href="/owner/f/${shop.edit_token}">フォームを開く</a></p>
        </section>
        <section class="sec">
          <h2>掲載</h2>
          ${shop.status === "live" ? html`<form method="post"><input type="hidden" name="act" value="pause"><button class="btn-quiet" type="submit">掲載をやめる</button></form><p class="side-p">押すと、その場で一覧と店のページから消えます。後から再開できます。</p>` : shop.status === "paused" ? html`<form method="post"><input type="hidden" name="act" value="resume"><button class="btn" type="submit">掲載を再開する</button></form>` : html`<p class="side-p">${SHOP_STATUS[shop.status]}</p>`}
        </section>
      </aside>
    </div>
  </div>`;
    return respond(page({ title: `${shop.name}\u306E\u7BA1\u7406`, areas: areas2, noindex: true, body, current: "owner" }), 200, { "Cache-Control": "no-store" });
  }

  // src/admin.js
  var parse3 = (s) => {
    try {
      return JSON.parse(s || "[]");
    } catch {
      return [];
    }
  };
  var adminAllowed = (env, request) => env.ADMIN_DEV === "1" || !!request.headers.get("Cf-Access-Authenticated-User-Email");
  var ST = { review: "\u8981\u78BA\u8A8D", live: "\u63B2\u8F09\u4E2D", paused: "\u5E97\u304C\u505C\u6B62", stopped: "\u904B\u55B6\u304C\u505C\u6B62", await_email: "\u30E1\u30FC\u30EB\u5F85\u3061", draft: "\u66F8\u304D\u304B\u3051" };
  async function admin(ctx) {
    const { env, request } = ctx;
    const DB = env.DB;
    if (!adminAllowed(env, request)) return new Response("Forbidden", { status: 403 });
    if (request.method === "POST") {
      const f = await request.formData();
      const id = f.get("id"), act = f.get("act"), now = isoNow(env);
      if (act === "stop") await DB.prepare(`UPDATE shops SET status = 'stopped', updated_at = ? WHERE id = ?`).bind(now, id).run();
      if (act === "publish") await DB.prepare(`UPDATE shops SET status = 'live', flags = '[]', published_at = COALESCE(published_at, ?), updated_at = ? WHERE id = ? AND manage_token IS NOT NULL`).bind(now, now, id).run();
      if (act === "clear") await DB.prepare(`UPDATE shops SET flags = '[]' WHERE id = ?`).bind(id).run();
      if (act === "resolve") await DB.prepare(`UPDATE reports SET status = 'done' WHERE id = ?`).bind(id).run();
      return redirect("/admin");
    }
    const { results: shops2 } = await DB.prepare(`SELECT s.id, s.name, s.kind, s.status, s.flags, s.email, s.updated_at, s.consent_at, a.name area,
      (SELECT COUNT(*) FROM reservations r WHERE r.shop_id = s.id AND r.status IN ('pending','confirmed')) nres,
      (SELECT COUNT(*) FROM photos p WHERE p.shop_id = s.id AND p.slot = 'doc_latenight') ndoc
    FROM shops s LEFT JOIN areas a ON a.id = s.area_id
    ORDER BY CASE s.status WHEN 'review' THEN 0 WHEN 'live' THEN 1 ELSE 2 END, (s.flags != '[]') DESC, s.updated_at DESC`).all();
    const { results: reports } = await DB.prepare(`SELECT r.*, s.name FROM reports r LEFT JOIN shops s ON s.id = r.shop_id WHERE r.status = 'open' ORDER BY r.id DESC`).all();
    const body = html`
  <div class="head"><h1>運営</h1><p class="sub">店 <b class="num">${shops2.length}</b>　通報 <b class="num">${reports.length}</b></p></div>
  <section class="sec sec-first"><h2>店</h2>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>状態</th><th>店</th><th>街</th><th>確かめる点</th><th class="r">予約</th><th>同意</th><th></th></tr></thead>
      <tbody>${shops2.map((s) => {
      const fl = parse3(s.flags);
      return html`<tr>
        <td><span class="st st-${s.status}">${ST[s.status] || s.status}</span></td>
        <td><b>${s.name}</b><br><span class="muted">${KINDS[s.kind]}・${s.email}</span></td>
        <td>${s.area || "\u2014"}</td>
        <td>${fl.length ? fl.join("\uFF0F") : ""}${s.ndoc ? html`${fl.length ? raw("<br>") : ""}<a class="link" href="/admin/doc/${s.id}">届出の控え</a>` : ""}</td>
        <td class="r num">${s.nres}</td>
        <td>${s.consent_at ? dateLabelJa(s.consent_at) : ""}</td>
        <td class="acts">
          ${s.status === "live" ? html`<a class="link" href="/s/${s.id}">見る</a>` : ""}
          ${["review", "stopped"].includes(s.status) ? html`<form method="post"><input type="hidden" name="id" value="${s.id}"><input type="hidden" name="act" value="publish"><button class="btn" type="submit">掲載する</button></form>` : ""}
          ${s.status === "live" && fl.length ? html`<form method="post"><input type="hidden" name="id" value="${s.id}"><input type="hidden" name="act" value="clear"><button class="btn-quiet" type="submit">確かめた</button></form>` : ""}
          ${["live", "review", "paused"].includes(s.status) ? html`<form method="post"><input type="hidden" name="id" value="${s.id}"><input type="hidden" name="act" value="stop"><button class="btn-quiet" type="submit">停止</button></form>` : ""}
        </td></tr>`;
    })}</tbody>
    </table></div>
  </section>
  <section class="sec"><h2>通報・情報の誤り</h2>
    ${reports.length ? html`<ol class="plain">${reports.map((r) => html`<li><b>${r.name || "\u5E97\u306E\u6307\u5B9A\u306A\u3057"}</b>　${r.body}${r.email ? `\uFF08${r.email}\uFF09` : ""}
      <form method="post" class="inline"><input type="hidden" name="id" value="${r.id}"><input type="hidden" name="act" value="resolve"><button class="btn-quiet" type="submit">片づけた</button></form></li>`)}</ol>` : html`<p class="side-p">ありません。</p>`}
  </section>`;
    return respond(page({ title: "\u904B\u55B6", noindex: true, minimal: true, body }), 200, { "Cache-Control": "no-store" });
  }
  async function adminDoc(ctx, id) {
    if (!adminAllowed(ctx.env, ctx.request)) return new Response("Forbidden", { status: 403 });
    const row = await ctx.env.DB.prepare(`SELECT key FROM photos WHERE shop_id = ? AND slot = 'doc_latenight'`).bind(id).first();
    return servePhotoKey(ctx.env, row?.key, true);
  }
  async function devMail(ctx) {
    const { env } = ctx;
    if (env.DEV_MAIL !== "1") return new Response("Not found", { status: 404 });
    const { results } = await env.DB.prepare("SELECT * FROM outbox ORDER BY id DESC LIMIT 50").all();
    const linkify = (t) => esc(t).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');
    const body = html`
  <div class="head"><h1>手元の受信箱</h1><p class="sub">試作だけの画面です。本番ではメールで届きます。</p></div>
  <ol class="mail-list">${results.map((m) => html`<li class="mail"><p class="mail-h"><span class="num">#${m.id}</span>${m.to_addr}<span class="muted">${m.created_at.slice(11, 16)}</span></p>
    <h2>${m.subject}</h2><pre>${raw(linkify(m.body))}</pre></li>`)}</ol>`;
    return respond(page({ title: "\u624B\u5143\u306E\u53D7\u4FE1\u7BB1", noindex: true, minimal: true, body }), 200, { "Cache-Control": "no-store" });
  }

  // functions/[[path]].js
  var routes = [
    ["GET", /^\/$/, (c) => list(c, null)],
    ["GET", /^\/a\/([a-z0-9-]+)\/?$/, (c, m) => list(c, m[1])],
    ["GET", /^\/s\/([a-z0-9]+)\/?$/, (c, m) => shopPage(c, m[1])],
    ["GET", /^\/s\/([a-z0-9]+)\/book$/, (c, m) => bookGet(c, m[1])],
    ["POST", /^\/s\/([a-z0-9]+)\/book$/, (c, m) => bookPost(c, m[1])],
    ["*", /^\/r\/([A-Za-z0-9_-]{10,})$/, (c, m) => reservation(c, m[1])],
    ["*", /^\/report$/, (c) => report(c)],
    ["GET", /^\/(terms|privacy)$/, (c, m) => legal(c, m[1], liveAreas(c.env.DB))],
    ["GET", /^\/owner\/?$/, (c) => ownerLanding(c)],
    ["POST", /^\/owner\/start$/, (c) => ownerStart(c)],
    ["*", /^\/owner\/f\/([A-Za-z0-9_-]{10,})$/, (c, m) => ownerForm(c, m[1])],
    ["GET", /^\/owner\/f\/([A-Za-z0-9_-]{10,})\/photo\/([a-z_]+)$/, (c, m) => ownerFormPhoto(c, m[1], m[2])],
    ["*", /^\/owner\/v\/([A-Za-z0-9_-]{10,})$/, (c, m) => ownerVerify(c, m[1])],
    ["*", /^\/m\/([A-Za-z0-9_-]{6,})$/, (c, m) => manage(c, m[1])],
    ["GET", /^\/p\/(.+)$/, (c, m) => publicPhoto(c, decodeURIComponent(m[1]))],
    ["*", /^\/admin\/?$/, (c) => admin(c)],
    ["GET", /^\/admin\/doc\/([a-z0-9]+)$/, (c, m) => adminDoc(c, m[1])],
    ["GET", /^\/dev\/mail$/, (c) => devMail(c)]
  ];
  async function onRequest(ctx) {
    FLAGS.dev = ctx.env.DEV_MAIL === "1";
    FLAGS.pages = ctx.env.PAGES === "1";
    const { pathname } = new URL(ctx.request.url);
    const method = ctx.request.method;
    for (const [mth, re, fn] of routes) {
      const m = pathname.match(re);
      if (m && (mth === "*" ? ["GET", "POST", "HEAD"].includes(method) : mth === method || mth === "GET" && method === "HEAD")) return fn(ctx, m);
    }
    const res = await ctx.next();
    if (res.status === 404 && method === "GET") return respond(notFound(await liveAreas(ctx.env.DB)), 404);
    return res;
  }

  // migrations/0001_init.sql
  var init_default = "-- \u8857\uFF08\u5730\u57DF\u306E\u30BF\u30D6\u3068\u7D5E\u308A\u8FBC\u307F\uFF09\nCREATE TABLE areas (\n  id TEXT PRIMARY KEY,\n  name TEXT NOT NULL,\n  pref TEXT NOT NULL,\n  city TEXT NOT NULL,\n  sort INTEGER NOT NULL\n);\n\n-- \u5E97\u3002\u30D5\u30A9\u30FC\u30E0\u306E\u4E2D\u8EAB\u306F data\uFF08JSON\uFF09\u306B\u307E\u3068\u3081\u3001\u63A2\u3059\u30FB\u4E26\u3079\u308B\u306E\u306B\u4F7F\u3046\u5024\u3060\u3051\u5217\u306B\u51FA\u3059\u3002\n-- status: draft\uFF08\u66F8\u304D\u304B\u3051\uFF09/ await_email\uFF08\u30E1\u30FC\u30EB\u306E\u78BA\u8A8D\u5F85\u3061\uFF09/ live\uFF08\u63B2\u8F09\u4E2D\uFF09/ review\uFF08\u904B\u55B6\u306E\u78BA\u8A8D\u5F85\u3061\uFF09/ stopped\uFF08\u904B\u55B6\u304C\u505C\u6B62\uFF09/ paused\uFF08\u5E97\u304C\u505C\u6B62\uFF09\nCREATE TABLE shops (\n  id TEXT PRIMARY KEY,\n  status TEXT NOT NULL,\n  email TEXT NOT NULL,\n  name TEXT NOT NULL,\n  kind TEXT NOT NULL,\n  area_id TEXT,\n  data TEXT NOT NULL DEFAULT '{}',\n  est_yen INTEGER,\n  walk_min INTEGER,\n  flags TEXT NOT NULL DEFAULT '[]',\n  edit_token TEXT NOT NULL UNIQUE,\n  verify_token TEXT UNIQUE,\n  manage_token TEXT UNIQUE,\n  consent_at TEXT,\n  consent_ip TEXT,\n  created_at TEXT NOT NULL,\n  updated_at TEXT NOT NULL,\n  published_at TEXT\n);\nCREATE INDEX shops_live ON shops(status, area_id);\n\n-- \u5199\u771F\u3068\u66F8\u985E\u3002slot: outside / entrance / inside / menu\uFF08\u516C\u958B\uFF09\u3001doc_latenight\uFF08\u975E\u516C\u958B\uFF09\nCREATE TABLE photos (\n  shop_id TEXT NOT NULL,\n  slot TEXT NOT NULL,\n  key TEXT NOT NULL,\n  caption TEXT,\n  created_at TEXT NOT NULL,\n  PRIMARY KEY (shop_id, slot)\n);\n\n-- \u5E97\u304C\u9589\u3058\u305F\u65E5\nCREATE TABLE closed_days (\n  shop_id TEXT NOT NULL,\n  date TEXT NOT NULL,\n  PRIMARY KEY (shop_id, date)\n);\n\n-- \u4E88\u7D04\u3002date \u306F\u55B6\u696D\u65E5\uFF08\u671D6\u6642\u3067\u5207\u308A\u66FF\u3048\uFF09\u3001slot \u306F\u305D\u306E\u65E5\u306E0\u6642\u304B\u3089\u306E\u5206\uFF08\u7FCC1\u6642\uFF1D1500\uFF09\u3002\n-- status: unverified\uFF08\u30E1\u30FC\u30EB\u306E\u78BA\u8A8D\u5F85\u3061\uFF09/ pending\uFF08\u5E97\u306E\u8FD4\u4E8B\u5F85\u3061\uFF09/ confirmed / declined / cancelled / full\uFF08\u78BA\u8A8D\u306E\u6642\u306B\u67A0\u304C\u57CB\u307E\u3063\u3066\u3044\u305F\uFF09\nCREATE TABLE reservations (\n  id TEXT PRIMARY KEY,\n  shop_id TEXT NOT NULL,\n  date TEXT NOT NULL,\n  slot INTEGER NOT NULL,\n  people INTEGER NOT NULL,\n  name TEXT NOT NULL,\n  email TEXT NOT NULL,\n  phone TEXT,\n  status TEXT NOT NULL,\n  token TEXT NOT NULL UNIQUE,\n  decline_reason TEXT,\n  created_at TEXT NOT NULL,\n  verified_at TEXT,\n  decided_at TEXT\n);\nCREATE INDEX res_slot ON reservations(shop_id, date, slot, status);\n\n-- \u624B\u5143\u306E\u30E1\u30FC\u30EB\uFF08\u672C\u756A\u306F\u9001\u4FE1\u30B5\u30FC\u30D3\u30B9\u3078\uFF09\nCREATE TABLE outbox (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  to_addr TEXT NOT NULL,\n  subject TEXT NOT NULL,\n  body TEXT NOT NULL,\n  created_at TEXT NOT NULL\n);\n\n-- \u60C5\u5831\u306E\u8AA4\u308A\u30FB\u901A\u5831\nCREATE TABLE reports (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  shop_id TEXT,\n  body TEXT NOT NULL,\n  email TEXT,\n  status TEXT NOT NULL DEFAULT 'open',\n  created_at TEXT NOT NULL\n);\n\n-- \u56DE\u6570\u306E\u4E0A\u9650\nCREATE TABLE rate (\n  k TEXT PRIMARY KEY,\n  n INTEGER NOT NULL,\n  reset_at INTEGER NOT NULL\n);\n";

  // scripts/seed.mjs
  var areas = [
    ["shinjuku", "\u65B0\u5BBF", "\u6771\u4EAC\u90FD", "\u65B0\u5BBF\u533A", 10],
    ["shibuya", "\u6E0B\u8C37", "\u6771\u4EAC\u90FD", "\u6E0B\u8C37\u533A", 20],
    ["ikebukuro", "\u6C60\u888B", "\u6771\u4EAC\u90FD", "\u8C4A\u5CF6\u533A", 30],
    ["akihabara", "\u79CB\u8449\u539F", "\u6771\u4EAC\u90FD", "\u5343\u4EE3\u7530\u533A", 40],
    ["ueno", "\u4E0A\u91CE", "\u6771\u4EAC\u90FD", "\u53F0\u6771\u533A", 50],
    ["chiba", "\u5343\u8449", "\u5343\u8449\u770C", "\u5343\u8449\u5E02\u4E2D\u592E\u533A", 60],
    ["funabashi", "\u8239\u6A4B", "\u5343\u8449\u770C", "\u8239\u6A4B\u5E02", 70],
    ["kashiwa", "\u67CF", "\u5343\u8449\u770C", "\u67CF\u5E02", 80]
  ];
  var H = (o, c, off = []) => Object.fromEntries(["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((k) => [k, off.includes(k) ? null : { open: o, close: c }]));
  var T = (h, m = 0) => h * 60 + m;
  var shops = [
    {
      id: "izayoi",
      manage: "dev-izayoi",
      name: "\u5341\u516D\u591C",
      kind: "bar",
      area: "shinjuku",
      photos: { inside: "bar_izayoi.jpg" },
      d: {
        address: "\u6771\u4EAC\u90FD\u65B0\u5BBF\u533A\u65B0\u5BBF1\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "",
        floor: "\u8DEF\u9762 1F",
        station: "\u65B0\u5BBF\u5FA1\u82D1\u524D",
        exit: "2\u756A\u51FA\u53E3",
        walk_min: 4,
        route: [{ t: "\u65B0\u5BBF\u5FA1\u82D1\u524D\u99C5 2\u756A\u51FA\u53E3", s: "\u4E38\u30CE\u5185\u7DDA" }, { t: "\u65B0\u5BBF\u901A\u308A\u3092\u56DB\u8C37\u65B9\u9762\u3078 3\u5206", s: "\u5DE6\u624B\u306E1\u968E\u3001\u6728\u306E\u6249" }],
        hours: H(T(18), T(25), ["mon"]),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC10\u5E2D",
        pay: ["cash"],
        smoking: "no",
        tags: ["solo", "quiet"],
        message: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30AA\u30F3\u3067\u30011\u676F\u305A\u3064\u305D\u306E\u5834\u3067\u6255\u3044\u307E\u3059\u3002\u65E5\u672C\u306E\u30A6\u30A4\u30B9\u30AD\u30FC\u3068\u3001\u5B63\u7BC0\u306E\u679C\u7269\u306E\u30AB\u30AF\u30C6\u30EB\u3092\u7F6E\u3044\u3066\u3044\u307E\u3059\u3002",
        price: { model: "cashon", drink_yen: 900, service_pct: 0, tax: "incl" },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 2, max_people: 4, auto_confirm: true }
      }
    },
    {
      id: "toudaimori",
      manage: "dev-toudaimori",
      name: "\u706F\u53F0\u5B88",
      kind: "bar",
      area: "shinjuku",
      photos: { inside: "bar_toudaimori.jpg", entrance: "bldg_entrance.jpg", outside: ["street_night.jpg", "\u672B\u5E83\u901A\u308A"] },
      d: {
        address: "\u6771\u4EAC\u90FD\u65B0\u5BBF\u533A\u65B0\u5BBF3\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "\u65B0\u5BBF\u672B\u5E83\u30D3\u30EB",
        floor: "3",
        station: "\u65B0\u5BBF\u4E09\u4E01\u76EE",
        exit: "C3\u51FA\u53E3",
        walk_min: 3,
        route: [{ t: "\u65B0\u5BBF\u4E09\u4E01\u76EE\u99C5 C3\u51FA\u53E3", s: "\u4E38\u30CE\u5185\u7DDA\u30FB\u526F\u90FD\u5FC3\u7DDA\u30FB\u90FD\u55B6\u65B0\u5BBF\u7DDA" }, { t: "\u672B\u5E83\u901A\u308A\u3092\u53F3\u3078 3\u5206", s: "\u30B3\u30F3\u30D3\u30CB\u306E\u89D2\u3092\u904E\u304E\u30662\u3064\u76EE\u306E\u30D3\u30EB" }, { t: "\u65B0\u5BBF\u672B\u5E83\u30D3\u30EB 3F", s: "\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3042\u308A\u3002\u964D\u308A\u3066\u5DE6\u306E\u6249" }],
        hours: H(T(19), T(27), ["sun"]),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC8\u5E2D",
        pay: ["cash", "card", "ic"],
        smoking: "no",
        tags: ["solo", "quiet", "nonalc"],
        message: "\u30A6\u30A4\u30B9\u30AD\u30FC\u3068\u30B8\u30F3\u304C\u4E2D\u5FC3\u3067\u3059\u30021\u676F900\u5186\u304B\u3089\u3001\u30CE\u30F3\u30A2\u30EB\u30B3\u30FC\u30EB\u306E\u30AB\u30AF\u30C6\u30EB\u3082\u4F5C\u308A\u307E\u3059\u3002",
        price: { model: "charge", charge_yen: 500, drink_yen: 900, service_pct: 10, tax: "incl", card_fee_pct: 0 },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 2, max_people: 4, auto_confirm: false }
      }
    },
    {
      id: "nejimaki",
      manage: "dev-nejimaki",
      name: "\u306D\u3058\u307E\u304D\u55AB\u8336",
      kind: "concafe",
      area: "shinjuku",
      photos: { inside: "cafe_nejimaki.jpg" },
      d: {
        concept: "other",
        concept_note: "\u6642\u8A08\u5DE5\u623F",
        address: "\u6771\u4EAC\u90FD\u65B0\u5BBF\u533A\u65B0\u5BBF3\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "\u6771\u53E3\u30D3\u30EB",
        floor: "4",
        station: "\u65B0\u5BBF",
        exit: "\u6771\u53E3",
        walk_min: 5,
        route: [{ t: "JR\u65B0\u5BBF\u99C5 \u6771\u53E3", s: "" }, { t: "\u9756\u56FD\u901A\u308A\u3092\u6E21\u3063\u3066 4\u5206", s: "1\u968E\u304C\u697D\u5668\u5E97\u306E\u30D3\u30EB" }],
        hours: H(T(17), T(23), ["tue"]),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC6\u5E2D\u30FB\u30C6\u30FC\u30D6\u30EB3\u5353",
        pay: ["cash", "card", "qr"],
        smoking: "no",
        tags: ["solo", "nonalc"],
        message: "\u5E97\u5185\u306F\u53E4\u3044\u6642\u8A08\u306E\u5DE5\u623F\u306E\u4F5C\u308A\u3067\u3059\u3002\u30CE\u30F3\u30A2\u30EB\u30B3\u30FC\u30EB\u306E\u30C9\u30EA\u30F3\u30AF\u3082\u540C\u3058\u5024\u6BB5\u3067\u9078\u3079\u307E\u3059\u3002",
        price: { model: "set", set_yen: 2600, set_min: 60, ext_yen: 1300, drink_yen: 600, cheki_yen: 1e3, service_pct: 0, tax: "excl", card_fee_pct: 0 },
        alcohol: "no",
        booking: { slot_min: 30, per_slot: 2, max_people: 4, auto_confirm: true }
      }
    },
    {
      id: "hinata",
      manage: "dev-hinata",
      name: "\u3072\u306A\u305F",
      kind: "gbar",
      area: "shinjuku",
      photos: { inside: "gbar_hinata.jpg" },
      d: {
        address: "\u6771\u4EAC\u90FD\u65B0\u5BBF\u533A\u6B4C\u821E\u4F0E\u753A1\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "\u897F\u65B0\u30D3\u30EB",
        floor: "2",
        station: "\u897F\u6B66\u65B0\u5BBF",
        exit: "\u6B63\u9762\u53E3",
        walk_min: 2,
        route: [{ t: "\u897F\u6B66\u65B0\u5BBF\u99C5 \u6B63\u9762\u53E3", s: "" }, { t: "\u6B63\u9762\u306E\u901A\u308A\u3092\u6E21\u3063\u3066 2\u5206", s: "\u89D2\u306E\u767D\u3044\u30D3\u30EB\u306E2F" }],
        hours: H(T(20), T(29)),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC12\u5E2D",
        pay: ["cash", "card"],
        smoking: "separate",
        tags: ["lively"],
        message: "\u30AB\u30A6\u30F3\u30BF\u30FC\u8D8A\u3057\u306B\u8A71\u3059\u5E97\u3067\u3059\u3002\u30BB\u30C3\u30C8\u306F\u98F2\u307F\u653E\u984C\u3067\u3001\u713C\u914E\u30FB\u30CF\u30A4\u30DC\u30FC\u30EB\u30FB\u30BD\u30D5\u30C8\u30C9\u30EA\u30F3\u30AF\u304B\u3089\u9078\u3079\u307E\u3059\u3002",
        price: { model: "set", set_yen: 3500, set_min: 60, ext_yen: 1750, nomihodai: true, staff_drink_yen: 1e3, service_pct: 20, tax: "incl", card_fee_pct: 10 },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 2, max_people: 6, auto_confirm: false }
      }
    },
    {
      id: "luna",
      manage: "dev-luna",
      name: "\u56F3\u66F8\u5BA4\u30EB\u30CA",
      kind: "concafe",
      area: "shinjuku",
      photos: { inside: "cafe_luna.jpg" },
      d: {
        concept: "other",
        concept_note: "\u56F3\u66F8\u5BA4",
        address: "\u6771\u4EAC\u90FD\u65B0\u5BBF\u533A\u6B4C\u821E\u4F0E\u753A1\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "\u897F\u65B0\u30D3\u30EB",
        floor: "5",
        station: "\u897F\u6B66\u65B0\u5BBF",
        exit: "\u6B63\u9762\u53E3",
        walk_min: 2,
        route: [{ t: "\u897F\u6B66\u65B0\u5BBF\u99C5 \u6B63\u9762\u53E3", s: "" }, { t: "\u6B63\u9762\u306E\u901A\u308A\u3092\u6E21\u3063\u3066 2\u5206", s: "\u89D2\u306E\u767D\u3044\u30D3\u30EB\u306E5F" }],
        hours: H(T(18), T(26), ["wed"]),
        seats: "\u30C6\u30FC\u30D6\u30EB14\u5E2D",
        pay: ["cash", "card", "ic", "qr"],
        smoking: "no",
        tags: ["quiet", "nonalc"],
        message: "\u672C\u68DA\u306B\u56F2\u307E\u308C\u305F\u5E2D\u3067\u3001\u672C\u3092\u8AAD\u307F\u306A\u304C\u3089\u904E\u3054\u305B\u307E\u3059\u3002\u7D05\u8336\u3068\u30CE\u30F3\u30A2\u30EB\u30B3\u30FC\u30EB\u306E\u30AB\u30AF\u30C6\u30EB\u304C\u591A\u3081\u3067\u3059\u3002",
        price: { model: "set", set_yen: 2200, set_min: 60, ext_yen: 1100, drink_yen: 600, cheki_yen: 800, service_pct: 0, tax: "excl", card_fee_pct: 0 },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 3, max_people: 4, auto_confirm: true }
      }
    },
    {
      id: "niko",
      manage: "dev-niko",
      name: "\u30CB\u30B3",
      kind: "gbar",
      area: "shinjuku",
      photos: { inside: "gbar_niko.jpg" },
      d: {
        address: "\u6771\u4EAC\u90FD\u65B0\u5BBF\u533A\u65B0\u5BBF3\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "\u672B\u5E83\u5730\u4E0B\u8857",
        floor: "B1",
        station: "\u65B0\u5BBF\u4E09\u4E01\u76EE",
        exit: "C3\u51FA\u53E3",
        walk_min: 3,
        route: [{ t: "\u65B0\u5BBF\u4E09\u4E01\u76EE\u99C5 C3\u51FA\u53E3", s: "" }, { t: "\u672B\u5E83\u901A\u308A\u3092\u53F3\u3078 3\u5206", s: "\u9EC4\u8272\u3044\u770B\u677F\u306E\u968E\u6BB5\u3092\u5730\u4E0B\u3078" }],
        hours: H(T(19), T(28)),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC10\u5E2D",
        pay: ["cash"],
        smoking: "yes",
        tags: ["lively"],
        message: "\u98F2\u307F\u653E\u984C\u306E\u30BB\u30C3\u30C8\u3067\u3001\u30AB\u30E9\u30AA\u30B1\u3082\u3042\u308A\u307E\u3059\u3002",
        price: { model: "set", set_yen: 3e3, set_min: 60, ext_yen: 1500, nomihodai: true, staff_drink_yen: 1e3, service_pct: 0, tax: "incl", extras: "\u30AB\u30E9\u30AA\u30B1 1\u66F2200\u5186" },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 1, max_people: 4, auto_confirm: false }
      }
    },
    {
      id: "kotonoha",
      manage: "dev-kotonoha",
      name: "\u3053\u3068\u306E\u306F",
      kind: "concafe",
      area: "akihabara",
      photos: {},
      d: {
        concept: "maid",
        address: "\u6771\u4EAC\u90FD\u5343\u4EE3\u7530\u533A\u5916\u795E\u75303\u4E01\u76EE\uFF08\u67B6\u7A7A\uFF09",
        building: "\u96FB\u6C17\u8857\u30D3\u30EB",
        floor: "6",
        station: "\u79CB\u8449\u539F",
        exit: "\u96FB\u6C17\u8857\u53E3",
        walk_min: 3,
        route: [{ t: "JR\u79CB\u8449\u539F\u99C5 \u96FB\u6C17\u8857\u53E3", s: "" }, { t: "\u4E2D\u592E\u901A\u308A\u3092\u5317\u3078 3\u5206", s: "\u30B2\u30FC\u30E0\u30BB\u30F3\u30BF\u30FC\u306E\u96A3\u306E\u30D3\u30EB" }],
        hours: H(T(12), T(22)),
        seats: "\u30C6\u30FC\u30D6\u30EB20\u5E2D",
        pay: ["cash", "card", "qr"],
        smoking: "no",
        tags: ["solo", "nonalc"],
        message: "\u30BD\u30D5\u30C8\u30C9\u30EA\u30F3\u30AF\u3068\u30AA\u30E0\u30E9\u30A4\u30B9\u304C\u4E2D\u5FC3\u3067\u3059\u3002",
        price: { model: "set", set_yen: 1e3, set_min: 60, ext_yen: 500, drink_yen: 700, cheki_yen: 800, service_pct: 0, tax: "excl", card_fee_pct: 0 },
        alcohol: "no",
        booking: { slot_min: 60, per_slot: 3, max_people: 4, auto_confirm: true }
      }
    },
    {
      id: "tomarigi",
      manage: "dev-tomarigi",
      name: "\u6B62\u307E\u308A\u6728",
      kind: "bar",
      area: "funabashi",
      photos: {},
      d: {
        address: "\u5343\u8449\u770C\u8239\u6A4B\u5E02\u672C\u753A\uFF08\u67B6\u7A7A\uFF09",
        building: "\u672C\u753A\u30D3\u30EB",
        floor: "2",
        station: "\u8239\u6A4B",
        exit: "\u5357\u53E3",
        walk_min: 2,
        route: [{ t: "JR\u8239\u6A4B\u99C5 \u5357\u53E3", s: "" }, { t: "\u99C5\u524D\u306E\u901A\u308A\u3092\u5DE6\u3078 2\u5206", s: "1\u968E\u304C\u305D\u3070\u5C4B\u306E\u30D3\u30EB" }],
        hours: H(T(20), T(26), ["sun", "mon"]),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC7\u5E2D",
        pay: ["cash", "card"],
        smoking: "no",
        tags: ["solo", "quiet"],
        message: "\u5E38\u9023\u304C\u591A\u3044\u5C0F\u3055\u306A\u5E97\u3067\u3059\u304C\u3001\u521D\u3081\u3066\u306E\u65B9\u3082\u6C17\u8EFD\u306B\u3069\u3046\u305E\u3002",
        price: { model: "charge", charge_yen: 300, drink_yen: 800, service_pct: 0, tax: "incl", card_fee_pct: 0 },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 1, max_people: 3, auto_confirm: false }
      }
    },
    {
      id: "rumi",
      manage: "dev-rumi",
      name: "\u30EB\u30DF",
      kind: "gbar",
      area: "chiba",
      photos: {},
      d: {
        address: "\u5343\u8449\u770C\u5343\u8449\u5E02\u4E2D\u592E\u533A\u5BCC\u58EB\u898B\uFF08\u67B6\u7A7A\uFF09",
        building: "\u5BCC\u58EB\u898B\u30D3\u30EB",
        floor: "3",
        station: "\u5343\u8449",
        exit: "\u6771\u53E3",
        walk_min: 4,
        route: [{ t: "JR\u5343\u8449\u99C5 \u6771\u53E3", s: "" }, { t: "\u5BCC\u58EB\u898B\u306E\u901A\u308A\u3092\u9032\u3093\u3067 4\u5206", s: "\u89D2\u306B\u85AC\u5C40\u304C\u3042\u308B\u30D3\u30EB" }],
        hours: H(T(20), T(28), ["sun"]),
        seats: "\u30AB\u30A6\u30F3\u30BF\u30FC9\u5E2D",
        pay: ["cash", "card"],
        smoking: "separate",
        tags: ["lively"],
        message: "\u98F2\u307F\u653E\u984C\u306E\u30BB\u30C3\u30C8\u3067\u3059\u3002",
        price: { model: "set", set_yen: 3e3, set_min: 60, ext_yen: 1500, nomihodai: true, staff_drink_yen: 1e3, service_pct: 10, tax: "excl", card_fee_pct: 5 },
        alcohol: "yes",
        latenight: true,
        booking: { slot_min: 30, per_slot: 2, max_people: 6, auto_confirm: false }
      }
    }
  ];
  var reservations = (today) => [
    ...[T(19), T(19, 30), T(20), T(20, 30), T(21), T(21, 30), T(22), T(22, 30), T(23), T(23, 30)].map((s, i) => ["niko", today, s, 2, `\u67B6\u7A7A\u306E\u4E88\u7D04${i + 1}`, "confirmed"]),
    ["toudaimori", today, T(22), 2, "\u67B6\u7A7A\u306E\u4E88\u7D04A", "pending"],
    ["toudaimori", today, T(23), 3, "\u67B6\u7A7A\u306E\u4E88\u7D04B", "confirmed"],
    ["toudaimori", today, T(23), 2, "\u67B6\u7A7A\u306E\u4E88\u7D04C", "confirmed"]
  ];
  function seedSql(today, now = (/* @__PURE__ */ new Date()).toISOString()) {
    const q = (v) => v == null ? "NULL" : typeof v === "number" ? String(v) : `'${String(v).replace(/'/g, "''")}'`;
    const sql = [];
    for (const a of areas) sql.push(`INSERT INTO areas VALUES (${a.map(q).join(",")});`);
    for (const s of shops) {
      const d = { name: s.name, kind: s.kind, area_id: s.area, pledges: ["p1", "p2", "p3", "p4", "p5"], license_no: "\uFF08\u67B6\u7A7A\uFF09", ...s.d };
      const est = estimate(d.price);
      sql.push(`INSERT INTO shops (id, status, email, name, kind, area_id, data, est_yen, walk_min, flags, edit_token, manage_token, consent_at, created_at, updated_at, published_at)
      VALUES (${[s.id, "live", `${s.id}@example.test`, s.name, s.kind, s.area, JSON.stringify(d), est.total, d.walk_min, "[]", `dev-edit-${s.id}`, s.manage, now, now, now, now].map(q).join(",")});`);
      for (const [slot, v] of Object.entries(s.photos)) {
        const [file, cap] = Array.isArray(v) ? v : [v, null];
        sql.push(`INSERT INTO photos VALUES (${[s.id, slot, `/seed/${file}`, cap, now].map(q).join(",")});`);
      }
    }
    let i = 0;
    for (const [shop, date, slot, people, name, status] of reservations(today)) {
      i++;
      sql.push(`INSERT INTO reservations (id, shop_id, date, slot, people, name, email, status, token, created_at, verified_at)
      VALUES (${[`seed${i}`, shop, date, slot, people, name, `guest${i}@example.test`, status, `seed-token-${i}-xxxxxxxx`, now, now].map(q).join(",")});`);
    }
    return sql.join(String.fromCharCode(10));
  }

  // src/sw.js
  var CSP = "default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'";
  var DB_KEY = "db-v1";
  var STATIC = /^\/(assets|seed)\//;
  importScripts(`${"/yoru-portal-test"}/sql-wasm.js`);
  var idb = () => new Promise((res, rej) => {
    const r = indexedDB.open("yoru-portal", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  async function idbGet(k) {
    const d = await idb();
    return new Promise((res, rej) => {
      const t = d.transaction("kv").objectStore("kv").get(k);
      t.onsuccess = () => res(t.result);
      t.onerror = () => rej(t.error);
    });
  }
  async function idbPut(k, v) {
    const d = await idb();
    return new Promise((res, rej) => {
      const t = d.transaction("kv", "readwrite");
      t.objectStore("kv").put(v, k);
      t.oncomplete = () => res();
      t.onerror = () => rej(t.error);
    });
  }
  var Stmt = class _Stmt {
    constructor(db, sql, args = []) {
      this.db = db;
      this.sql = sql;
      this.args = args;
    }
    bind(...args) {
      return new _Stmt(this.db, this.sql, args.map((a) => a === void 0 ? null : typeof a === "boolean" ? Number(a) : a));
    }
    rows() {
      const st = this.db.prepare(this.sql);
      try {
        st.bind(this.args);
        const out = [];
        while (st.step()) out.push(st.getAsObject());
        return out;
      } finally {
        st.free();
      }
    }
    async all() {
      return { results: this.rows(), success: true };
    }
    async first() {
      return this.rows()[0] ?? null;
    }
    async run() {
      this.db.run(this.sql, this.args);
      dirty = true;
      return { success: true, meta: { changes: this.db.getRowsModified() } };
    }
  };
  var dirty = false;
  function makeEnv(db) {
    return {
      DEV_MAIL: "1",
      ADMIN_DEV: "1",
      PAGES: "1",
      DB: { prepare: (sql) => new Stmt(db, sql) },
      PHOTOS: {
        async put(key, buf, opt) {
          db.run("INSERT OR REPLACE INTO blobs (key, type, data) VALUES (?, ?, ?)", [key, opt?.httpMetadata?.contentType || "application/octet-stream", new Uint8Array(buf)]);
          dirty = true;
        },
        async get(key) {
          const st = db.prepare("SELECT type, data FROM blobs WHERE key = ?");
          try {
            st.bind([key]);
            if (!st.step()) return null;
            const r = st.getAsObject();
            return { body: r.data, httpMetadata: { contentType: r.type } };
          } finally {
            st.free();
          }
        }
      }
    };
  }
  var ready = null;
  function fresh(SQL) {
    const db = new SQL.Database();
    db.exec(init_default);
    db.run("CREATE TABLE blobs (key TEXT PRIMARY KEY, type TEXT NOT NULL, data BLOB NOT NULL)");
    db.exec(seedSql(jstNow({}).date));
    return db;
  }
  function boot() {
    ready ||= (async () => {
      const SQL = await initSqlJs({ locateFile: (f) => `${"/yoru-portal-test"}/${f}` });
      const saved = await idbGet(DB_KEY);
      const db = saved ? new SQL.Database(saved) : fresh(SQL);
      if (!saved) await idbPut(DB_KEY, db.export());
      return { SQL, db };
    })();
    return ready;
  }
  async function save(db) {
    if (dirty) {
      dirty = false;
      await idbPut(DB_KEY, db.export());
    }
  }
  function rebase(text, origin) {
    const esc2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return text.replace(/((?:href|src|action)=")\/(?!\/)/g, `$1${"/yoru-portal-test"}/`).replace(new RegExp(`${esc2(origin)}/(?!${esc2("/yoru-portal-test".slice(1))}/)`, "g"), `${origin}${"/yoru-portal-test"}/`);
  }
  async function handle(request) {
    const url = new URL(request.url);
    const path = url.pathname.slice("/yoru-portal-test".length) || "/";
    let { SQL, db } = await boot();
    if (path === "/dev/reset" && request.method === "POST") {
      db.close();
      db = fresh(SQL);
      await idbPut(DB_KEY, db.export());
      ready = Promise.resolve({ SQL, db });
      return new Response(null, { status: 303, headers: { Location: `${"/yoru-portal-test"}/` } });
    }
    const init = { method: request.method, headers: request.headers };
    if (!["GET", "HEAD"].includes(request.method)) init.body = await request.arrayBuffer();
    const inner = new Request(url.origin + path + url.search, init);
    let res;
    try {
      res = await onRequest({ request: inner, env: makeEnv(db), next: async () => fetch(request) });
    } catch (e) {
      console.error(e);
      res = new Response('<!doctype html><meta charset="utf-8"><title>\u30A8\u30E9\u30FC</title><p>\u30A8\u30E9\u30FC\u304C\u8D77\u304D\u307E\u3057\u305F\u3002\u8DB3\u5143\u306E\u300C\u30C7\u30FC\u30BF\u3092\u6700\u521D\u306B\u623B\u3059\u300D\u3067\u76F4\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002</p>', { status: 500, headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    await save(db);
    const headers = new Headers(res.headers);
    const loc = headers.get("Location");
    if (loc && loc.startsWith("/")) headers.set("Location", "/yoru-portal-test" + loc);
    headers.set("Content-Security-Policy", CSP);
    headers.set("X-Content-Type-Options", "nosniff");
    if ((headers.get("Content-Type") || "").startsWith("text/html")) {
      const body = rebase(await res.text(), url.origin);
      return new Response(body, { status: res.status, headers });
    }
    return new Response(res.body, { status: res.status, headers });
  }
  self.addEventListener("install", (e) => {
    e.waitUntil(boot().then(() => self.skipWaiting()));
  });
  self.addEventListener("activate", (e) => {
    e.waitUntil(self.clients.claim());
  });
  self.addEventListener("fetch", (e) => {
    const url = new URL(e.request.url);
    if (url.origin !== location.origin || !url.pathname.startsWith("/yoru-portal-test")) return;
    const path = url.pathname.slice("/yoru-portal-test".length) || "/";
    if (STATIC.test(path) || /^\/[^/]+\.(js|wasm|txt|ico|svg|html)$/.test(path)) return;
    e.respondWith(handle(e.request));
  });
})();
