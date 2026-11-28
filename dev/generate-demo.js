/* dev/generate-demo.js — regenerates demo-output/ from sample/sample-brief.json.
 * Developer utility only; the tool itself (index.html) needs no node and no terminal.
 * Usage: node dev/generate-demo.js
 */
var fs = require("fs");
var path = require("path");
var engine = require(path.join(__dirname, "..", "cal-engine.js"));
var brief = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "sample", "sample-brief.json"), "utf8"));
brief.seed = 20261128;
var cal = engine.generate(brief);
fs.writeFileSync(path.join(__dirname, "..", "demo-output", "content-calendar-" + cal.year + "-" + cal.month + ".csv"), "﻿" + engine.asCSV(cal), "utf8");
console.log("demo output regenerated:", cal.items.length, "posts for", cal.year + "-" + cal.month);
