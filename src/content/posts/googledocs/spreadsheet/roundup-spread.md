---
title: 'ROUNDUP｜数値を切り上げる'
slug: 'roundup-spread'
permalink: '/googledocs/function-spread/roundup-spread/'
pubDate: '2015-01-07T09:00:23+09:00'
updatedDate: '2018-04-05T13:01:08+09:00'
firstImage: '/images/uploads/spreadsheet/spread-roundup-qes.jpg'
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
  title: 'ROUNDUP｜数値を切り上げる【スプレッドシート,GoogleDocs】'
  keywords: 'ROUNDUP,切り上げ,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 数値を指定した桁数で切り上げます

#### ROUNDUP(数値, \[桁数\])

- 数値：切り上げ対象となる数値。
- \[桁数\]：切り上げした後の桁数。省略可（デフォルトは 0）
  - 桁数が正の数の場合、そのひとつ下の桁を切り上げ。
  - 桁数が負の数の場合、その桁の数を切り上げ。

## 問題

![](/images/uploads/spreadsheet/spread-roundup-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1JMFDp0diKvTIGeX0dbYxoBZrvG4jePgfWxq2etEPr0M/edit?usp=sharing)】</span>

各商品の消費税を求める。（小数点以下は切り上げる）

## 回答

![](/images/uploads/spreadsheet/spread-roundup-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=roundup</kbd>と入力し「Enter」。
3.  値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
4.  桁数には、小数点以下を切り上げるので<kbd>0</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-roundup-rlt.jpg)
