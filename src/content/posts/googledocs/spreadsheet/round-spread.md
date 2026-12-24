---
title: 'ROUND｜数値を四捨五入する'
slug: 'round-spread'
permalink: '/googledocs/function-spread/round-spread/'
pubDate: '2015-01-08T09:00:12+09:00'
updatedDate: '2018-04-16T16:09:57+09:00'
firstImage: '/images/uploads/spreadsheet/spread-round-qes.jpg'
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
  title: 'ROUND｜数値を四捨五入する【スプレッドシート,GoogleDocs】'
  keywords: 'ROUND,四捨五入,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 数値を四捨五入して、指定した桁数の数値を返す

#### ROUND(値, \[桁数\])

- 値：四捨五入したい数値。
- \[桁数\]：四捨五入した後の桁数。省略可（デフォルトは 0）
  - 桁数が正の数の場合、そのひとつ下の桁を四捨五入。
  - 桁数が負の数の場合、その桁の数を四捨五入。

## 問題

![](/images/uploads/spreadsheet/spread-round-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1n1BDnqetwX8HL_ZJCuHl7TtnacVpkoyB1IqePt5SogA/edit?usp=sharing)】</span>

各商品の消費税を求める。（小数点以下は四捨五入）

## 回答

![](/images/uploads/spreadsheet/spread-round-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=round</kbd>と入力し「Enter」。
3.  値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
4.  桁数には、小数点以下を四捨五入するので<kbd>0</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-round-rlt.jpg)
<span class="text-danger">※桁数には負の値も指定できますが、その場合、値は小数点の左側の指定した桁数で丸められます。</span>
