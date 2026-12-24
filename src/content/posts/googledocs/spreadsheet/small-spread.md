---
title: 'SMALL｜指定されたデータの中でN番目に小さい要素'
slug: 'small-spread'
permalink: '/googledocs/function-spread/small-spread/'
pubDate: '2015-01-14T09:00:05+09:00'
updatedDate: '2018-04-05T13:15:00+09:00'
firstImage: '/images/uploads/spreadsheet/spread-small-qes.jpg'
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
  title: 'SMALL｜指定されたデータの中でK番目に小さい要素【スプレッドシート,GoogleDocs】'
  keywords: 'SMALL,小さい要素,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### データ範囲内で、小さい方から N 番目のデータを返します

#### SMALL(データ, n)

- データ：データが入力されているセル範囲。
- n：小さい方から数えたときの順位。

## 問題

![](/images/uploads/spreadsheet/spread-small-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/10FFvbDjpbronoNq_LKRtw1SuY1Rk1XE7mJ5WgPVDeCs/edit?usp=sharing)】</span>

テスト結果から各教科の（小さい方から）2番目の点数を抜き出す。

## 回答

![](/images/uploads/spreadsheet/spread-small-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  <kbd>\=small</kbd>と入力し「Enter」。
3.  データには、国語のデータのセル範囲<kbd>D4:D8</kbd>と入力。
4.  Nには、点数の低い方から2番目なので<kbd>2</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-small-rlt.jpg)
