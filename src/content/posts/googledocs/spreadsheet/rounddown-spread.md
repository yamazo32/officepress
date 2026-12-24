---
title: 'ROUNDDOWN｜数値を切り捨てる'
slug: 'rounddown-spread'
permalink: '/googledocs/function-spread/rounddown-spread/'
pubDate: '2015-01-06T09:00:35+09:00'
updatedDate: '2018-04-16T16:11:33+09:00'
firstImage: '/images/uploads/spreadsheet/spread-rounddown-qes.jpg'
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
  title: 'ROUNDDOWN｜数値を切り捨てます【スプレッドシート,GoogleDocs】'
  keywords: 'ROUNDDOWN,切り捨て,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 数値を指定した桁数で切り捨てます

#### ROUNDDOWN(値, \[桁数\])

- 値：切り捨て対象となる数値。
- \[桁数\]：切捨てした後の桁数。省略可（デフォルトは 0）
  - 桁数が正の数の場合、そのひとつ下の桁を切捨て。
  - 桁数が負の数の場合、その桁の数を切捨て。

## 問題

![](/images/uploads/spreadsheet/spread-rounddown-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1TR0ufPZc3T1Kp-ab2hqMAUu55sz4pWaskTqdReaejbU/edit?usp=sharing)】</span>

各商品の消費税を求める。（小数点以下は切り捨て）

## 回答

![](/images/uploads/spreadsheet/spread-rounddown-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=rounddown</kbd>と入力し「Enter」。
3.  値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
4.  桁数には、小数点以下を切り捨てるので<kbd>0</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-rounddown-rlt.jpg)
