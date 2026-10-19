#!/usr/bin/env python3
"""Rebuild src/content/en/pages/why-i-joined.md from Alexandre's essay on hurleveur.github.io.

Usage: npx -y defuddle parse <essay url> --md > /tmp/essay.md && scripts/import-essay.py /tmp/essay.md
Run once on 2026-10-19; edit the Markdown file directly after that.
"""
import re
import sys

URL = "https://hurleveur.github.io/alignment/i-think-ai-is-the-most-pressing-issue-of-our-time"
YT = {
    "i30jVPqQeOM": "Ex-Anthropic insider tells CNN how AI could kill all humans by 2030 (CNN)",
    "KUkHhVYv3jU": "The King and the Golem (Rational Animations)",
    "r0tcKM1_IP4": "Thus Spoke Compute (ilker yoldas)",
}

src = open(sys.argv[1]).read()
# Video embeds from the Quartz page become plain links: mdsvex has no embed for them.
src = re.sub(r"!\[\]\(https://www\.youtube\.com/watch\?v=([\w-]+)\)",
             lambda m: f"[▶ {YT[m.group(1)]}](https://www.youtube.com/watch?v={m.group(1)})", src)
src = src.replace(" [quote](https://hurleveur.github.io/tags/quote)", "")
src = src.replace("More on pauseAI and why they exist: PauseAI",
                  "More on PauseAI and why it exists: [pauseai.info/about](https://pauseai.info/about).")
src = src.replace("respond the call", "answer the call")
src = re.sub(r"[ \t]+\n", "\n", src).replace("\n  \n", "\n\n")

front = f"""---
title: Why I joined PauseAI
lead: "I was among those working towards improving AI capabilities myself, but I have put all my research offline as I realized how dangerous it was."
author: Alexandre De Groodt
description: A personal essay on why AI is the most pressing issue of our time, by a PauseAI Belgium volunteer.
original: {URL}
---

"""
tail = f"\n\n*First published on [hurleveur.github.io]({URL}) by Alexandre De Groodt.*\n"
open("src/content/en/pages/why-i-joined.md", "w").write(front + src.strip() + tail)
