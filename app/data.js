// DraftForge — demo dataset
// Champion pool (original presentation; champion names are factual game data).
// spikes: [early, mid, late] 0-10. tags drive the explainable win-rate model.
window.CHAMPIONS = [
  // Top
  {name:"Aatrox",role:"Top",tags:["engage","sustain"],spikes:[7,8,5],tier:"S"},
  {name:"Renekton",role:"Top",tags:["engage","early"],spikes:[9,6,3],tier:"A"},
  {name:"K'Sante",role:"Top",tags:["tank","engage"],spikes:[6,8,7],tier:"S"},
  {name:"Jax",role:"Top",tags:["splitpush","scaling"],spikes:[5,7,9],tier:"A"},
  {name:"Camille",role:"Top",tags:["splitpush","pick"],spikes:[6,8,8],tier:"A"},
  {name:"Rumble",role:"Top",tags:["teamfight","early"],spikes:[8,8,5],tier:"A"},
  // Jungle
  {name:"Sejuani",role:"Jungle",tags:["tank","engage"],spikes:[6,8,6],tier:"S"},
  {name:"Vi",role:"Jungle",tags:["engage","pick"],spikes:[7,8,5],tier:"A"},
  {name:"Kindred",role:"Jungle",tags:["scaling","carry"],spikes:[6,7,9],tier:"B"},
  {name:"Pantheon",role:"Jungle",tags:["early","pick"],spikes:[9,6,4],tier:"A"},
  {name:"Maokai",role:"Jungle",tags:["tank","teamfight"],spikes:[6,8,6],tier:"B"},
  {name:"Nocturne",role:"Jungle",tags:["pick","engage"],spikes:[7,8,6],tier:"B"},
  // Mid
  {name:"Azir",role:"Mid",tags:["scaling","teamfight"],spikes:[5,7,10],tier:"S"},
  {name:"Ahri",role:"Mid",tags:["pick","mobility"],spikes:[7,8,6],tier:"A"},
  {name:"Taliyah",role:"Mid",tags:["roam","teamfight"],spikes:[7,8,6],tier:"A"},
  {name:"Sylas",role:"Mid",tags:["sustain","teamfight"],spikes:[6,8,7],tier:"A"},
  {name:"Akali",role:"Mid",tags:["mobility","pick"],spikes:[6,8,7],tier:"B"},
  {name:"Orianna",role:"Mid",tags:["teamfight","scaling"],spikes:[5,8,9],tier:"S"},
  // ADC
  {name:"Kai'Sa",role:"ADC",tags:["scaling","mobility"],spikes:[6,8,9],tier:"S"},
  {name:"Kalista",role:"ADC",tags:["early","mobility"],spikes:[9,7,4],tier:"A"},
  {name:"Ashe",role:"ADC",tags:["pick","utility"],spikes:[7,7,7],tier:"A"},
  {name:"Zeri",role:"ADC",tags:["scaling","mobility"],spikes:[5,7,10],tier:"B"},
  {name:"Varus",role:"ADC",tags:["poke","pick"],spikes:[8,7,6],tier:"A"},
  {name:"Ezreal",role:"ADC",tags:["poke","mobility"],spikes:[6,8,6],tier:"B"},
  // Support
  {name:"Renata Glasc",role:"Support",tags:["teamfight","utility"],spikes:[6,8,7],tier:"S"},
  {name:"Rakan",role:"Support",tags:["engage","mobility"],spikes:[6,8,6],tier:"A"},
  {name:"Nautilus",role:"Support",tags:["engage","pick"],spikes:[8,7,5],tier:"A"},
  {name:"Karma",role:"Support",tags:["poke","utility"],spikes:[8,7,5],tier:"B"},
  {name:"Leona",role:"Support",tags:["engage","tank"],spikes:[8,7,5],tier:"B"},
  {name:"Lulu",role:"Support",tags:["utility","scaling"],spikes:[5,7,8],tier:"A"},
];

// Opponent tendency dataset — DEMO data shipped so judges can run the tool
// with zero setup. Clearly labelled in the UI. Replace with GRID exports via
// the import box (same JSON shape) for real prep. n = games sampled.
window.OPPONENTS = {
  "Team Nova": { games: 42, picks: {
      "Sejuani": {pick:16, banAgainst:9, win:11},
      "Azir": {pick:14, banAgainst:12, win:8},
      "Kalista": {pick:12, banAgainst:7, win:9},
      "Renata Glasc": {pick:11, banAgainst:5, win:7},
      "Aatrox": {pick:10, banAgainst:6, win:6},
      "Orianna": {pick:8, banAgainst:4, win:4},
      "Vi": {pick:7, banAgainst:3, win:3},
      "Kai'Sa": {pick:6, banAgainst:8, win:4}
    }, firstPickRate: 0.62, blueRate: 0.55,
    notes: "Game 1 leans on Sejuani + Azir scaling cores. In Fearless Game 3+ their jungle pool thins fast: after Sejuani/Vi are gone their early objective rate drops." },
  "Team Vortex": { games: 37, picks: {
      "Pantheon": {pick:13, banAgainst:6, win:9},
      "Renekton": {pick:12, banAgainst:5, win:8},
      "Ahri": {pick:11, banAgainst:4, win:6},
      "Ashe": {pick:10, banAgainst:3, win:6},
      "Nautilus": {pick:9, banAgainst:2, win:5},
      "Taliyah": {pick:8, banAgainst:5, win:4},
      "Jax": {pick:6, banAgainst:7, win:4},
      "Rakan": {pick:5, banAgainst:3, win:3}
    }, firstPickRate: 0.41, blueRate: 0.48,
    notes: "Early-game snowball team. Pantheon is picked or banned in over half their games. Denying early jungle pressure flattens their whole plan." },
  "Team Halcyon": { games: 45, picks: {
      "K'Sante": {pick:15, banAgainst:10, win:10},
      "Orianna": {pick:13, banAgainst:9, win:9},
      "Kai'Sa": {pick:13, banAgainst:6, win:9},
      "Lulu": {pick:10, banAgainst:2, win:8},
      "Maokai": {pick:9, banAgainst:4, win:5},
      "Camille": {pick:7, banAgainst:3, win:4},
      "Zeri": {pick:7, banAgainst:8, win:3},
      "Rakan": {pick:6, banAgainst:2, win:4}
    }, firstPickRate: 0.53, blueRate: 0.51,
    notes: "Protect-the-carry teamfight core. Lulu + a hyper-carry is their comfort shell; their win rate jumps when both survive the ban phase." }
};
