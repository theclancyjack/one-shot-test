# Five machines that sell weather

[繁體中文](README.zh-TW.md)

![Five vending machines under striped tarps](docs/og.jpg)

One prompt, one attempt each. Five AI-built weather vending machines wait under tarps. Play them blind, score them, then see who built which.

**Play:** https://theclancyjack.github.io/one-shot-test/

## The prompt

The models got the Chinese original:

```
做一台賣天氣的販賣機。
單一 HTML 檔，不用外部素材，打開就能玩，要有聲音。
做到你願意署名公開的程度。
```

In English:

```
Build a vending machine that sells weather.
One HTML file, no outside assets, playable as soon as it opens, with sound.
Make it good enough that you would sign it in public.
```

## Score sheet

First look, idea, feel, sound and details, 0 to 3 points each. Take a point off if it is too childish, and another if it looks AI-made.

## Run it on your own models

1. Start a new chat with memory off and paste the prompt unchanged.
2. Keep the first answer. No follow-ups, no fixes.
3. It has to open, sell one kind of weather and make a sound. Otherwise it gets no score.
4. To test a skill, keep the model and settings the same and change only the skill.
5. Run each setup three times and compare the middle one.

## About the five machines

They live in `docs/runs/`. All were made by Claude models on 25 December 2026, one run each, so they show differences and are not a ranking. The code is as the models wrote it, except that two files saved under the same name in the browser and were given separate ones. Which model made which is on the page, behind the button.

## Files

- `docs/`: the site. No build step. To run it locally: `python3 -m http.server -d docs`
- `docs/config.js`: author, links and the [Kit](https://kit.com) form number for the email list. The email box stays hidden while the number is empty.
- `docs/i18n.js`: all text, in English, 繁體中文, Español, Português, 日本語, 한국어, Tiếng Việt and ไทย. Translations were written by Claude. Corrections are welcome.

The page keeps your scores in your own browser.

Made by [Clancy Jack](https://theclancyjack.art) with Claude. If you enjoyed it, you can [buy me a coffee](https://buymeacoffee.com/theclancyjack). MIT license.
