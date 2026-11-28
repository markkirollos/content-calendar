/* app.js — wires the form to the calendar engine. Everything runs locally. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var last = null;
  var MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var PLATS = ["instagram", "tiktok", "facebook", "x", "linkedin", "youtube"];
  var SAMPLE = { niche: "food", product: "مطعم تجريبي", ppw: 4, platforms: ["instagram", "tiktok", "facebook"] };

  function readOpts() {
    var mv = $("month").value;
    var now = new Date();
    var year = now.getFullYear(), month = now.getMonth() + 2; // default: next month
    if (month > 12) { month = 1; year++; }
    if (mv) { var p = mv.split("-"); year = parseInt(p[0], 10); month = parseInt(p[1], 10); }
    var platforms = PLATS.filter(function (p) { return $("pl_" + p).checked; });
    return {
      year: year, month: month, niche: $("niche").value, product: $("product").value,
      postsPerWeek: parseInt($("ppw").value, 10), platforms: platforms, seed: Date.now()
    };
  }

  function run(opts) {
    var err = $("err");
    if (!opts.platforms.length) { err.style.display = "block"; err.textContent = "اختار منصة واحدة على الأقل."; return; }
    err.style.display = "none";
    var cal = CalEngine.generate(opts);
    last = cal;
    $("calTitle").textContent = "تقويم " + MONTHS_AR[cal.month - 1] + " " + cal.year + " — " + cal.items.length + " بوست";
    var html = "<tr><th>التاريخ</th><th>اليوم</th><th>المنصة</th><th>الفورمات</th><th>العمود</th><th>الفكرة</th></tr>";
    cal.items.forEach(function (it) {
      html += "<tr><td>" + it.date + "</td><td>" + it.dayName + "</td><td>" + it.platformAr + "</td><td>" + it.formatAr +
        '</td><td><span class="pill p-' + it.pillar + '">' + it.pillarAr + "</span></td><td></td></tr>";
    });
    $("calTable").innerHTML = html;
    var tds = $("calTable").querySelectorAll("tr td:last-child");
    cal.items.forEach(function (it, i) { tds[i].textContent = it.idea; });
    $("result").style.display = "block";
    $("result").scrollIntoView({ behavior: "smooth" });
  }

  function download(filename, text) {
    var blob = new Blob(["﻿" + text], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  $("go").addEventListener("click", function () { run(readOpts()); });
  $("regen").addEventListener("click", function () { run(readOpts()); });
  $("dlCsv").addEventListener("click", function () { if (last) download("content-calendar-" + last.year + "-" + last.month + ".csv", CalEngine.asCSV(last)); });
  $("sample").addEventListener("click", function () {
    $("niche").value = SAMPLE.niche; $("product").value = SAMPLE.product; $("ppw").value = String(SAMPLE.ppw);
    PLATS.forEach(function (p) { $("pl_" + p).checked = SAMPLE.platforms.indexOf(p) >= 0; });
    run(readOpts());
  });
  // default the month input to next month
  (function () {
    var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1);
    $("month").value = d.getFullYear() + "-" + (d.getMonth() + 1 < 10 ? "0" : "") + (d.getMonth() + 1);
  })();
})();

/* Dev/demo helper: open index.html#demo to auto-run the sample. */
window.addEventListener("load", function () {
  if (location.hash === "#demo") {
    var b = document.getElementById("sample");
    if (b) b.click();
  }
});
