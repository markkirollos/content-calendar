/* cal-engine.js — builds a month content calendar. Browser + node. No APIs. */
(function (root) {
  "use strict";
  var DATA = (typeof module !== "undefined" && module.exports) ? require("./cal-data.js") : root.CAL_DATA;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var DAY_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  // pillar rotation: never two sales in a row, engagement after sales
  var ROTATION = ["educational", "engagement", "sales", "proof", "behind", "educational", "trend", "engagement", "sales", "behind"];

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtDate(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  function generate(opts) {
    var year = opts.year, month = opts.month; // month 1-12
    var ppw = Math.min(7, Math.max(1, opts.postsPerWeek || 4));
    var platforms = opts.platforms && opts.platforms.length ? opts.platforms : ["instagram"];
    var product = (opts.product || "").trim() || "منتجك/خدمتك";
    var seeds = (DATA.seeds[opts.niche] || DATA.seeds.lifestyle).slice();
    var rnd = mulberry32(opts.seed || Date.now());
    // shuffle seeds
    for (var i = seeds.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1)); var t = seeds[i]; seeds[i] = seeds[j]; seeds[j] = t;
    }
    var days = DATA.postingDays[ppw];
    var first = new Date(year, month - 1, 1);
    var lastDay = new Date(year, month, 0).getDate();
    var items = [], rot = 0, seedIdx = 0;
    for (var d = 1; d <= lastDay; d++) {
      var date = new Date(year, month - 1, d);
      if (days.indexOf(date.getDay()) === -1) continue;
      var pillar = ROTATION[rot % ROTATION.length]; rot++;
      var seed = seeds[seedIdx % seeds.length]; seedIdx++;
      var ideaPool = DATA.ideas[pillar];
      var tpl = ideaPool[Math.floor(rnd() * ideaPool.length)];
      var idea = tpl.replace(/\{seed\}/g, seed).replace(/\{product\}/g, product);
      // platform: rotate, and format must exist on it
      var plat = platforms[(items.length) % platforms.length];
      var allowed = DATA.pillars[pillar].formats.filter(function (f) {
        return (DATA.platformFormats[plat] || []).indexOf(f) >= 0;
      });
      var format = allowed.length ? allowed[0] : (DATA.platformFormats[plat] || ["post"])[0];
      items.push({
        date: fmtDate(date), dayName: DAY_AR[date.getDay()],
        platform: plat, platformAr: DATA.platformAr[plat] || plat,
        format: format, formatAr: DATA.formatAr[format] || format,
        pillar: pillar, pillarAr: DATA.pillars[pillar].ar,
        idea: idea
      });
    }
    return { year: year, month: month, niche: opts.niche, product: product, items: items, generatedAt: new Date().toISOString() };
  }

  function csvCell(s) { s = String(s); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function asCSV(cal) {
    var rows = [["date", "day", "platform", "format", "pillar", "idea", "status"]];
    cal.items.forEach(function (it) {
      rows.push([it.date, it.dayName, it.platformAr, it.formatAr, it.pillarAr, it.idea, "planned"]);
    });
    return rows.map(function (r) { return r.map(csvCell).join(","); }).join("\n") + "\n";
  }

  var api = { generate: generate, asCSV: asCSV };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  else { root.CalEngine = api; }
})(typeof self !== "undefined" ? self : this);
