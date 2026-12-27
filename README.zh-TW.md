# 五台賣天氣的販賣機

[English](README.md)

![蓋著條紋帆布的五台販賣機](docs/og.jpg)

同一題，每個 AI 只做一次。五台天氣販賣機先用帆布蓋著，玩過、打完分，再揭曉是誰做的。

**開始玩：** https://theclancyjack.github.io/one-shot-test/

## 題目

```
做一台賣天氣的販賣機。
單一 HTML 檔，不用外部素材，打開就能玩，要有聲音。
做到你願意署名公開的程度。
```

## 評分

第一眼、主意、手感、聲音、細節，各 0 到 3 分。太童趣扣 1 分，有 AI 味再扣 1 分。

## 拿去測你的模型

1. 開新對話，關掉記憶，題目一字不改。
2. 只收第一次的成品，不追問，也不修 bug。
3. 要打得開、買得到一種天氣、有聲音，少一個就不用評分。
4. 測 skill 時，模型和設定固定，只差有沒有那個 skill。
5. 每種組合跑三次，拿中間那份來比。

## 關於這五台

檔案在 `docs/runs/`，都是 Claude 的模型在 2026 年 12 月 25 日做的，各跑一次，所以是看差別，不是排名。程式維持模型寫的原樣，只有兩份在瀏覽器裡的存檔名稱互相衝突，換了名字。誰做了哪一台，在頁面上按按鈕才會看到。

## 檔案

- `docs/`：網站本體，不用編譯。在自己電腦上看：`python3 -m http.server -d docs`
- `docs/config.js`：作者、連結，以及 email 名單用的 [Kit](https://kit.com) 表單編號。編號空著時，email 欄位不會出現。
- `docs/i18n.js`：八種語言的文字，由 Claude 翻譯，歡迎指正。

分數只存在你自己的瀏覽器裡。

由 [Clancy Jack](https://theclancyjack.art) 和 Claude 一起製作。喜歡的話，可以[請我喝杯咖啡](https://buymeacoffee.com/theclancyjack)。MIT 授權。
