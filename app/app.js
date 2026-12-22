// DraftForge UI wiring
(function () {
  "use strict";
  const M = window.DraftModel;
  const byName = Object.fromEntries(window.CHAMPIONS.map((c) => [c.name, c]));
  const state = {
    opponent: Object.keys(window.OPPONENTS)[0],
    game: 1,
    seriesPicks: [], // completed games: array of pick-name arrays
    blue: [], red: [], blueBans: [], redBans: [],
    turn: "blue", mode: "pick",
  };

  const $ = (id) => document.getElementById(id);

  function renderScouting() {
    const opp = window.OPPONENTS[state.opponent];
    $("opp-meta").textContent =
      `${state.opponent}: ${opp.games} games sampled · first-pick rate ${(opp.firstPickRate * 100).toFixed(0)}% · blue-side rate ${(opp.blueRate * 100).toFixed(0)}% (demo dataset)`;
    const tb = document.querySelector("#tendencies tbody");
    tb.innerHTML = "";
    for (const r of M.tendencies(opp)) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${r.name}</td><td>${(r.presence * 100).toFixed(0)}%</td><td>${(r.pickRate * 100).toFixed(0)}%</td><td>${(r.winRate * 100).toFixed(0)}%</td><td>n=${r.sample}</td>`;
      tb.appendChild(tr);
    }
    $("counters").innerHTML = M.counterStrategies(state.opponent, opp).map((s) => `<li>${s}</li>`).join("");
    $("opp-notes").textContent = opp.notes;
  }

  function unavailable() {
    const used = M.fearlessUnavailable(state.seriesPicks);
    for (const n of [...state.blue, ...state.red]) used.add(n);
    return used;
  }

  function renderDraft() {
    const used = unavailable();
    const banned = new Set([...state.blueBans, ...state.redBans]);
    const grid = $("champion-grid");
    grid.innerHTML = "";
    for (const role of ["Top", "Jungle", "Mid", "ADC", "Support"]) {
      const h = document.createElement("h4"); h.textContent = role; grid.appendChild(h);
      const row = document.createElement("div"); row.className = "champ-row";
      for (const c of window.CHAMPIONS.filter((x) => x.role === role)) {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = c.name; b.className = "champ";
        if (used.has(c.name)) { b.disabled = true; b.classList.add("used"); b.title = "Picked earlier in this Fearless series"; }
        else if (banned.has(c.name)) { b.disabled = true; b.classList.add("banned"); b.title = "Banned this game"; }
        else b.addEventListener("click", () => choose(c.name));
        row.appendChild(b);
      }
      grid.appendChild(row);
    }
    const list = (el, arr) => { $(el).innerHTML = arr.map((n) => `<li>${n}</li>`).join(""); };
    list("blue-picks", state.blue); list("red-picks", state.red);
    $("blue-bans").textContent = state.blueBans.length ? "Bans: " + state.blueBans.join(", ") : "";
    $("red-bans").textContent = state.redBans.length ? "Bans: " + state.redBans.join(", ") : "";
    $("series-status").textContent =
      `Game ${state.game} of 5 · ${state.mode === "pick" ? "Picking" : "Banning"} · ${state.turn === "blue" ? "Blue (Cloud9)" : "Red (opponent)"} on the clock · ${state.seriesPicks.flat().length} champions permanently removed by Fearless rules so far`;
    const pool = M.poolByRole(window.CHAMPIONS, state.seriesPicks);
    $("pool-status").textContent =
      "Pool remaining for the next game — " + Object.entries(pool).map(([r, n]) => `${r}: ${n}`).join(" · ") +
      ` (of ${window.CHAMPIONS.length} in the demo pool)`;
    const blue = state.blue.map((n) => byName[n]), red = state.red.map((n) => byName[n]);
    if (blue.length || red.length) {
      const est = M.estimateWinRate(blue, red);
      $("winrate").textContent = `Blue ${est.bluePct}% — Red ${est.redPct}%`;
      $("factors").innerHTML = est.factors.map((f) => `<li>${f.label}: ${f.points > 0 ? "+" : ""}${f.points}</li>`).join("");
    } else { $("winrate").textContent = "Pick champions to see the estimate."; $("factors").innerHTML = ""; }
    $("ban-mode").textContent = state.mode === "pick" ? "Mode: Pick (click to switch to Ban)" : "Mode: Ban (click to switch to Pick)";
  }

  function choose(name) {
    const team = state.turn === "blue" ? "blue" : "red";
    if (state.mode === "ban") {
      state[team + "Bans"].push(name);
    } else {
      if (state[team].length >= 5) { alert(team + " already has 5 picks"); return; }
      state[team].push(name);
    }
    state.turn = state.turn === "blue" ? "red" : "blue";
    renderDraft();
  }

  function nextGame() {
    if (state.blue.length + state.red.length === 0) { alert("Play out at least one pick first."); return; }
    state.seriesPicks.push([...state.blue, ...state.red]);
    state.blue = []; state.red = []; state.blueBans = []; state.redBans = [];
    state.turn = "blue"; state.mode = "pick";
    if (state.game < 5) state.game += 1;
    renderDraft();
  }

  function exportSheet() {
    const opp = window.OPPONENTS[state.opponent];
    const lines = [
      `# DraftForge prep sheet — vs ${state.opponent}`,
      ``, `Sample: ${opp.games} games (demo dataset unless imported).`,
      ``, `## Counter-strategies`, ...M.counterStrategies(state.opponent, opp).map((s) => `- ${s}`),
      ``, `## Series so far`,
      ...state.seriesPicks.map((g, i) => `- Game ${i + 1} picks (now Fearless-unavailable): ${g.join(", ")}`),
      ``, `Generated by DraftForge.`,
    ];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/markdown" }));
    a.download = "draftforge-prep-sheet.md"; a.click();
    URL.revokeObjectURL(a.href);
  }

  // wiring
  const sel = $("opponent");
  sel.innerHTML = Object.keys(window.OPPONENTS).map((n) => `<option>${n}</option>`).join("");
  sel.addEventListener("change", () => { state.opponent = sel.value; renderScouting(); });
  $("demo").addEventListener("click", () => {
    // One finished Fearless game (its 10 picks are now unavailable) + a Game 2 draft in progress.
    state.seriesPicks = [["Aatrox", "Sejuani", "Azir", "Kalista", "Renata Glasc", "Renekton", "Vi", "Ahri", "Ashe", "Nautilus"]];
    state.game = 2;
    state.blue = ["K'Sante", "Pantheon", "Orianna"]; state.red = ["Jax", "Maokai", "Taliyah"];
    state.blueBans = ["Kindred"]; state.redBans = [];
    renderDraft();
    document.getElementById("draft").scrollIntoView();
  });
  $("ban-mode").addEventListener("click", () => { state.mode = state.mode === "pick" ? "ban" : "pick"; renderDraft(); });
  $("next-game").addEventListener("click", nextGame);
  $("reset").addEventListener("click", () => { Object.assign(state, { game: 1, seriesPicks: [], blue: [], red: [], blueBans: [], redBans: [], turn: "blue", mode: "pick" }); renderDraft(); });
  $("export").addEventListener("click", exportSheet);
  $("import-btn").addEventListener("click", () => {
    try {
      const obj = JSON.parse($("import-box").value);
      if (typeof obj.games !== "number" || typeof obj.picks !== "object") throw new Error("shape");
      obj.firstPickRate = obj.firstPickRate || 0.5; obj.blueRate = obj.blueRate || 0.5; obj.notes = obj.notes || "Imported opponent.";
      window.OPPONENTS["Imported opponent"] = obj;
      sel.innerHTML = Object.keys(window.OPPONENTS).map((n) => `<option>${n}</option>`).join("");
      sel.value = "Imported opponent"; state.opponent = "Imported opponent";
      renderScouting(); $("import-msg").textContent = "Imported. Scouting table updated.";
    } catch (e) { $("import-msg").textContent = "Import failed: paste JSON with numeric games and a picks object."; }
  });

  renderScouting(); renderDraft();
})();
