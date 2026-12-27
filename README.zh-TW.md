# 賣天氣的販賣機

[English](README.md)

![十二台手繪販賣機角色，每台有自己的天氣](docs/og.jpg)

這十二台天氣販賣機都是 AI 照同一個題目做的，每台只做一次。建議先玩、先打分數，再看是誰做的。

**開始玩：** https://theclancyjack.github.io/one-shot-test/

## 題目

```
做一台賣天氣的販賣機。
單一 HTML 檔，不用外部素材，打開就能玩，要有聲音。
做到你願意署名公開的程度。
```

## 評分

第一眼、創意、手感、聲音、細節，每項 0 到 3 分。太童趣扣 1 分，有 AI 味也扣 1 分。

## 用你的模型試試看

1. 關掉記憶功能，開一個新對話，直接貼上題目，不要改字。
2. 用第一次做出來的成品，不要追問，也不要請它修 bug。
3. 先確認打得開、至少買得到一種天氣，而且有聲音。少一項就不用評分。
4. 要測 skill 的話，模型和設定都用一樣的，只差有沒有裝 skill。
5. 每種組合跑三次，拿中間的那一次來比。

## 關於這些販賣機

中文原版在 `docs/runs/`，是 Claude、GPT 和 Gemini 的模型在 2026 年 12 月 25 日到 27 日做的。每台只跑一次，所以不能當成排名。程式都沒有改，只有兩台的存檔名稱重複，所以換了名字。

各家模型的條件不完全一樣。Claude 在 Claude Code 裡跑，GPT 在 Codex 裡跑，Gemini 在 Antigravity 裡跑，能用的工具不同。Gemini 的題目後面還多加了一行，請它直接印出完整的 HTML。想知道哪台是誰做的，請按頁面上的按鈕。

其他七種語言在 `docs/runs/<語言>/`，只翻譯了文字，部分文字大小和間距也調過。

## 檔案

- `docs/`：網站本體，不用編譯。在自己電腦上看：`python3 -m http.server -d docs`
- `docs/config.js`：作者和連結。
- `docs/i18n.js`：八種語言的文字，由 Claude 翻譯，歡迎指正。

分數只存在你自己的瀏覽器裡。

由 [theclancyjack](https://theclancyjack.art) 和 Claude 一起製作。喜歡的話，可以[請我喝杯咖啡](https://buymeacoffee.com/theclancyjack)。MIT 授權。
