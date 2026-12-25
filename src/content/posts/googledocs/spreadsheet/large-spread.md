---
title: 'LARGE｜指定されたデータの中でN番目に大きい要素'
slug: 'large-spread'
permalink: '/googledocs/function-spread/large-spread/'
pubDate: '2014-12-05T09:00:41+09:00'
updatedDate: '2018-04-05T13:15:03+09:00'
firstImage: '/images/uploads/spreadsheet/spread-large-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '統計｜spread'
    slug: 'statistics-spread'
seo:
  title: 'LARGE｜データセット内でN番目に大きい要素【スプレッドシート,GoogleDocs】'
  keywords: 'LARGE,データセット,大きい要素,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### データ範囲内で、大きい方から N 番目のデータを返します

#### LARGE(データ, n)

- データ：データが入力されているセル範囲。
- n：大きい方から数えたときの順位。

## 問題

![](/images/uploads/spreadsheet/spread-large-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1M3aObQiqwz2Paq5O81ec3NEqtA3ZHBKd9e2Cyy1UDCo/edit?usp=sharing)】</span>

テスト結果から各教科の（大きい方から）2番目の点数を抜き出す。

## 回答

![](/images/uploads/spreadsheet/spread-large-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  <kbd>\=large</kbd>と入力し「Enter」。
3.  データには、国語のデータのセル範囲<kbd>D4:D8</kbd>と入力。
4.  Nには、点数の高い方から2番目なので<kbd>2</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-large-rlt.jpg)
