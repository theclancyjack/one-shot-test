# Machines that sell weather

[繁體中文](README.zh-TW.md)

![Twelve hand-drawn vending machine characters, each with its own weather](docs/og.jpg)

AI models built twelve weather vending machines from the same short prompt, with one try per machine. Play them and score them before you check which model made each one.

**Play:** https://theclancyjack.github.io/one-shot-test/

## The prompt

The models were given this in Chinese:

```
做一台賣天氣的販賣機。
單一 HTML 檔，不用外部素材，打開就能玩，要有聲音。
做到你願意署名公開的程度。
```

In English:

```
Build a vending machine that sells weather.
Use a single HTML file with no outside assets. It should have sound and be playable as soon as it opens.
Make it good enough that you would put your name on it in public.
```

## Score sheet

Give 0 to 3 points each for first look, idea, feel, sound and details. Take off a point if it's too childish and another if it looks AI-made.

## Try it with your own models

1. Turn memory off, start a new chat and paste the prompt exactly as it is.
2. Use the first result. Don't send follow-ups or ask for bug fixes.
3. Check that it opens, sells at least one kind of weather and makes sound. If it fails any of these, skip the scoring.
4. If you're testing a skill, use the same model and settings with and without it.
5. Run each setup three times and compare the middle result.

## About the machines

The Chinese originals are in `docs/runs/`. Claude, GPT and Gemini models made them on 25 to 27 December 2026. Each machine comes from a single run, so please don't treat this as a ranking. The only change to their code was renaming the save data in two files, because the names clashed.

The models didn't all work under the same conditions. Claude ran in Claude Code, GPT in Codex and Gemini in Antigravity, so they had different tools, and Gemini's prompt had one extra line asking it to print the whole HTML file. To find out which model made each one, use the button on the page.

The other seven languages are in `docs/runs/<language>/`. Only the words were translated, and some text and spacing were resized to fit.

## Files

- `docs/`: the site. No build step. To run it locally: `python3 -m http.server -d docs`
- `docs/config.js`: author and links.
- `docs/i18n.js`: all text, in English, 繁體中文, Español, Português, 日本語, 한국어, Tiếng Việt and ไทย. Claude wrote the translations, and corrections are welcome.

The page keeps your scores in your own browser.

Made by [theclancyjack](https://theclancyjack.art) with Claude. If you enjoyed it, you can [buy me a coffee](https://buymeacoffee.com/theclancyjack). MIT license.
