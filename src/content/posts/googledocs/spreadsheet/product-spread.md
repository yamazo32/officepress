---
title: 'PRODUCT｜一連の数値の乗算の積'
slug: 'product-spread'
permalink: '/googledocs/function-spread/product-spread/'
pubDate: '2014-12-29T09:00:33+09:00'
updatedDate: '2018-04-04T20:32:37+09:00'
firstImage: '/images/uploads/spreadsheet/spread-product-qes.jpg'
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
  title: 'PRODUCT｜指定した数値の積【スプレッドシート,GoogleDocs】'
  keywords: 'PRODUCT,乗算の積,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 一連の数値を乗算して積を返します。

#### PRODUCT(因数1, \[因数2, ...\])

- 因数1：積を求める最初の数値または範囲です。
- \[因数2, ...\]： 因数30：積を求める追加の値です。

## 問題

![](/images/uploads/spreadsheet/spread-product-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1GuRMwDbmyCwHBpkgJFRuCT__SLasu3eCstjvFc9dFAM/edit?usp=sharing)】</span>

3つの数値の積を求める。

## 回答

![](/images/uploads/spreadsheet/spread-product-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=product</kbd>と入力し「Enter」。
3.  因数1には、積を求めるセル範囲<kbd>B3:D3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-product-rlt.jpg)
<span class="text-danger">※各因数には数値または範囲を指定でき、範囲を指定する場合、空白のセルは無視されます。</span>
