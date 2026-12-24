---
title: 'MID｜文字列の位置を指定し、指定した文字数だけ取り出す'
slug: 'mid-spread'
permalink: '/googledocs/function-spread/mid-spread/'
pubDate: '2014-12-15T09:00:16+09:00'
updatedDate: '2018-04-02T20:06:30+09:00'
firstImage: '/images/uploads/spreadsheet/spread-mid-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: 'テキスト｜spread'
    slug: 'text-spread'
seo:
  title: 'MID｜文字列のセグメント【スプレッドシート,GoogleDocs】'
  keywords: 'MID,文字列,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 文字列のセグメントを返します。

#### MID(文字列, 開始位置, セグメントの長さ)

- 文字列：セグメントの取り出し元の文字列です。
- 開始位置：取り出しの開始位置を文字列の先頭から何文字目かを指定します。文字列の最初の文字の場合は 1 とします。
- セグメントの長さ：取り出すセグメントの長さです。

## 問題

![](/images/uploads/spreadsheet/spread-mid-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1gpTLqDDH9xRZoOF8kF-jEIvh40fsgjH3XkNauEVr7Ys/edit?usp=sharing)】</span>

文字列の4番目から、3文字を取り出す。

## 回答

![](/images/uploads/spreadsheet/spread-mid-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=mid</kbd>と入力し「Enter」。
3.  文字列には、文字列データのあるセル<kbd>B3</kbd>と入力。
4.  開始位置には、4番目からなので<kbd>4</kbd>と入力。
5.  セグメントの長さには、3文字取り出すので<kbd>3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-mid-rlt.jpg)
