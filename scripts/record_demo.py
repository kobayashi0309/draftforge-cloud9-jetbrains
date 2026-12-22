#!/usr/bin/env python3
"""Record the real DraftForge app with Playwright (screenshots + video).

Scenes (total well under 3 minutes; final cut is sped/trimmed in ffmpeg):
 1. Scouting table for Team Nova + counter-strategies
 2. Switch opponent to Team Halcyon
 3. Load example draft -> Game 2, Game 1 picks struck through, win-rate factors
 4. Finish game -> Game 3, pool visibly smaller
"""
import pathlib, time
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "demo" / "raw"
OUT.mkdir(parents=True, exist_ok=True)
SHOTS = ROOT / "screenshots"
SHOTS.mkdir(exist_ok=True)
URL = "http://127.0.0.1:8931/index.html"

with sync_playwright() as p:
    import os
    exe = os.environ.get("PW_CHROMIUM")
    browser = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1280, "height": 900},
                              record_video_dir=str(OUT), record_video_size={"width": 1280, "height": 900})
    page = ctx.new_page()
    page.goto(URL)
    page.wait_for_timeout(6000)
    page.screenshot(path=str(SHOTS / "01-scouting.png"))
    page.evaluate("document.getElementById('counters').scrollIntoView()")
    page.wait_for_timeout(6000)
    page.select_option("#opponent", "Team Halcyon")
    page.wait_for_timeout(6000)
    page.evaluate("window.scrollTo(0,0)")
    page.wait_for_timeout(2000)
    page.click("#demo")
    page.wait_for_timeout(8000)
    page.screenshot(path=str(SHOTS / "02-example-draft-game2.png"))
    page.click("#next-game")
    page.wait_for_timeout(8000)
    page.screenshot(path=str(SHOTS / "03-game3-pool-shrunk.png"))
    page.evaluate("document.getElementById('import').scrollIntoView()")
    page.wait_for_timeout(5000)
    ctx.close()
    browser.close()
print("recorded to", OUT)
