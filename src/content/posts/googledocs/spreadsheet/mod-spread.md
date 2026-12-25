---
title: 'MOD｜数値を除数で割った余り（剰余演算子）'
slug: 'mod-spread'
permalink: '/googledocs/function-spread/mod-spread/'
pubDate: '2014-12-19T09:00:28+09:00'
updatedDate: '2018-04-02T20:10:37+09:00'
firstImage: '/images/uploads/spreadsheet/spread-mod-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '数学｜spread'
    slug: 'math-spread'
seo:
  title: 'MOD｜剰余演算子【スプレッドシート,GoogleDocs】'
  keywords: 'MOD,剰余演算子'
recommend: false
---

## 構文

### モジュロ演算の結果、すなわち除算の剰余を返します。

#### MOD(被除数, 除数)

- 被除数 - 剰余を求める除算の割られる方の数値です。
- 除数 - 割る方の数値です。

## 問題

![](/images/uploads/spreadsheet/spread-mod-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1MmU_KQYkUKMhTCsE2qXcxGTm8sBQZd4Ee2loLUddfDk/edit?usp=sharing)】</span>

1,500円のビール券で1本336円のビールを購入可能本数購入したときのおつりは？

## 回答

![](/images/uploads/spreadsheet/spread-mod-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=mod</kbd>と入力し「Enter」。
3.  被除数には、割られる数（除数ではない）のセル<kbd>C3</kbd>と入力。
4.  除数には、割る数（除数）のセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-mod-rlt.jpg)
