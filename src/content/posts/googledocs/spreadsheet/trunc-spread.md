---
title: 'TRUNC｜任意の桁数で数値を切り捨てる'
slug: 'trunc-spread'
permalink: '/googledocs/function-spread/trunc-spread/'
pubDate: '2015-01-26T09:00:11+09:00'
updatedDate: '2018-04-05T15:32:13+09:00'
firstImage: '/images/uploads/spreadsheet/spread-trunc-qes.jpg'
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
  title: 'TRUNC｜任意の桁数で数値を切り捨てる【スプレッドシート,GoogleDocs】'
  keywords: 'TRUNC,切り捨て,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### ある数値の特定の有効桁数より後を切り捨てて、その有効桁数に変換します。

#### TRUNC(値, \[桁数\])

- 値：切り捨てを実行する値です。
- \[桁数\]：保持する小数点以下の有効桁数を数値で指定します。省略可。（デフォルトは 0）

## 問題

![](/images/uploads/spreadsheet/spread-trunc-qes.jpg)
<span?>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1nugMKSxug217bdPsEZr6EjJXtiQKUPHXOZWkreoitZk/edit?usp=sharing)】</span>

桁数を指定して数値を切り捨てる。

## 回答

![](/images/uploads/spreadsheet/spread-trunc-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=trunc</kbd>と入力し「Enter」。
3.  値には、切り捨てる数値のあるセル<kbd>B3</kbd>と入力。
4.  桁数には、指定した桁数が含まれるセル<kbd>C3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-trunc-rlt.jpg)
