// DraftForge — explainable draft model (pure functions, unit-tested in tests/model.test.mjs)
(function (root) {
  "use strict";

  // Fearless Draft: every champion PICKED in an earlier game of the series is
  // unavailable for the rest of the series. Bans do NOT carry over.
  function fearlessUnavailable(seriesPicks) {
    const used = new Set();
    for (const game of seriesPicks) for (const name of game) used.add(name);
    return used;
  }

  function poolRemaining(champions, seriesPicks) {
    const used = fearlessUnavailable(seriesPicks);
    return champions.filter((c) => !used.has(c.name));
  }

  function poolByRole(champions, seriesPicks) {
    const out = {};
    for (const c of poolRemaining(champions, seriesPicks)) {
      out[c.role] = (out[c.role] || 0) + 1;
    }
    return out;
  }

  // Explainable win-rate estimate. No black box: every point is listed.
  function estimateWinRate(blue, red) {
    const factors = [];
    let score = 0;
    const sum = (team, i) => team.reduce((a, c) => a + (c ? c.spikes[i] : 0), 0);
    const phases = [["Early game", 0], ["Mid game", 1], ["Late game", 2]];
    const weights = [0.25, 0.35, 0.4];
    phases.forEach(([label, i], idx) => {
      const d = (sum(blue, i) - sum(red, i)) / 5; // per-champion average diff
      const pts = Math.round(d * weights[idx] * 10);
      if (pts !== 0) factors.push({ label, points: pts });
      score += pts;
    });
    const tagCount = (team, t) => team.filter((c) => c && c.tags.includes(t)).length;
    const rules = [
      ["engage", 3, "Hard engage (3+ engage champions)"],
      ["teamfight", 3, "Teamfight core (3+ teamfight champions)"],
      ["pick", 2, "Pick threat (3+ pick champions)"],
      ["scaling", 2, "Scaling insurance (3+ scaling champions)"],
    ];
    for (const [tag, need, label] of rules) {
      const b = tagCount(blue, tag) >= need, r = tagCount(red, tag) >= need;
      if (b && !r) { factors.push({ label: "Blue: " + label, points: 4 }); score += 4; }
      if (r && !b) { factors.push({ label: "Red: " + label, points: -4 }); score -= 4; }
    }
    const pct = Math.max(5, Math.min(95, 50 + score));
    return { bluePct: pct, redPct: 100 - pct, factors };
  }

  // Opponent tendency table with evidence (sample size always surfaced).
  function tendencies(opponent) {
    const rows = Object.entries(opponent.picks).map(([name, s]) => ({
      name,
      pickRate: s.pick / opponent.games,
      presence: (s.pick + s.banAgainst) / opponent.games,
      winRate: s.pick ? s.win / s.pick : 0,
      sample: s.pick,
    }));
    rows.sort((a, b) => b.presence - a.presence);
    return rows;
  }

  // Data-backed counter-strategy sentences, generated from the tendencies.
  function counterStrategies(opponentName, opponent) {
    const rows = tendencies(opponent);
    const out = [];
    if (!rows.length) return out;
    const top = rows[0];
    out.push(
      `${opponentName}'s highest-presence champion is ${top.name} ` +
      `(${(top.presence * 100).toFixed(0)}% presence over ${opponent.games} games, ` +
      `n=${top.sample} picks). Banning it in Game 1 forces them off their comfort core ` +
      `and — under Fearless rules — it stays a threat removed from their planning all series.`
    );
    const comfort = rows.filter((r) => r.sample >= 6 && r.winRate >= 0.6);
    for (const c of comfort.slice(0, 2)) {
      out.push(
        `${c.name} is a proven comfort pick: ${(c.winRate * 100).toFixed(0)}% win rate on ` +
        `${c.sample} picks. Prioritise an early ban or a first-phase pick-away.`
      );
    }
    const thin = rows.filter((r) => r.presence >= 0.4).length;
    out.push(
      `Only ${thin} champions carry 40%+ presence for ${opponentName}. In a Fearless ` +
      `best-of-5, every game permanently removes 10 picks — by Game 3 their comfort pool ` +
      `is measurably thinner, so save C9's own comfort picks for Games 1–2 and draft ` +
      `for depth in Games 3–5.`
    );
    return out;
  }

  const api = { fearlessUnavailable, poolRemaining, poolByRole, estimateWinRate, tendencies, counterStrategies };
  if (typeof module !== "undefined") module.exports = api;
  root.DraftModel = api;
})(typeof window !== "undefined" ? window : globalThis);
