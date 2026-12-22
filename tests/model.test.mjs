import assert from "node:assert";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const M = require("../app/model.js");
const dataSrc = await import("node:fs").then(fs => fs.readFileSync(new URL("../app/data.js", import.meta.url), "utf8"));
const window = {}; eval(dataSrc.replace("window.", "window.")); // data.js assigns window.CHAMPIONS/OPPONENTS
const champs = window.CHAMPIONS;

// Fearless: picks from earlier games are unavailable, bans do not carry over (model only takes picks)
const used = M.fearlessUnavailable([["Sejuani", "Azir"], ["Vi"]]);
assert.deepEqual([...used].sort(), ["Azir", "Sejuani", "Vi"]);
assert.equal(M.poolRemaining(champs, [["Sejuani"]]).some(c => c.name === "Sejuani"), false);
assert.equal((M.poolByRole(champs, [champs.slice(0,10).map(c=>c.name)])["Top"] || 0) < 6, true);

// Win rate is bounded and explainable
const blue = champs.slice(0, 5), red = champs.slice(5, 10);
const est = M.estimateWinRate(blue, red);
assert.ok(est.bluePct >= 5 && est.bluePct <= 95 && est.bluePct + est.redPct === 100);
assert.ok(Array.isArray(est.factors));

// Tendencies sort by presence and surface sample size
const rows = M.tendencies(window.OPPONENTS["Team Nova"]);
assert.ok(rows[0].presence >= rows[1].presence);
assert.equal(rows.find(r => r.name === "Sejuani").sample, 16);

// Counter-strategies cite evidence numbers
const cs = M.counterStrategies("Team Nova", window.OPPONENTS["Team Nova"]);
assert.ok(cs.length >= 2 && cs[0].includes("42 games"));

console.log("model.test.mjs: all assertions passed");
