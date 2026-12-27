# Five machines that sell weather

[繁體中文](README.zh-TW.md)

![Five vending machines under striped tarps](docs/og.jpg)

AI models built five weather vending machines from the same short prompt, with one try per machine. Play them and score them before you check which model made each one.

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

## About the five machines

The files are in `docs/runs/`. Claude models made all five on 25 December 2026. Each machine comes from a single run, so please don't treat this as a ranking. The only change to the code was renaming the save data in two files, because the names clashed. To find out which model made each one, use the button on the page.

## Files

- `docs/`: the site. No build step. To run it locally: `python3 -m http.server -d docs`
- `docs/config.js`: author, links and the [Kit](https://kit.com) form number for the email list. The email box stays hidden while the number is empty.
- `docs/i18n.js`: all text, in English, 繁體中文, Español, Português, 日本語, 한국어, Tiếng Việt and ไทย. Claude wrote the translations, and corrections are welcome.

The page keeps your scores in your own browser.

Made by [theclancyjack](https://theclancyjack.art) with Claude. If you enjoyed it, you can [buy me a coffee](https://buymeacoffee.com/theclancyjack). MIT license.
