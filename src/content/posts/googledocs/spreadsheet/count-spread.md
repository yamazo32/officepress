---
title: 'COUNT｜範囲内の数値の個数'
slug: 'count-spread'
permalink: '/googledocs/function-spread/count-spread/'
pubDate: '2014-11-05T09:00:14+09:00'
updatedDate: '2018-04-04T16:44:49+09:00'
firstImage: '/images/uploads/spreadsheet/spread-count-qes.jpg'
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
  title: 'COUNT｜範囲内の数値の個数【スプレッドシート,GoogleDocs】'
  keywords: 'COUNT,データセット,個数,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### データセット内の数値の個数を返します。

#### COUNT(値1, \[値2, ...\])

- 値1：個数を数える最初の値または範囲です。
- \[値2, ...\]：個数を数える追加の値または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-count-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/13lr4zcuXzozfElEEgC3qa3trfNbUDLvRYwAxIQi-9A4/edit?usp=sharing)】</span>

商品を仕入れた業者の数を求める。

## 回答

![](/images/uploads/spreadsheet/spread-count-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  <kbd>\=count</kbd>と入力し「Enter」。
3.  値1には、数える数値が含まれるセル範囲<kbd>C3:C9</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-count-rlt.jpg)
<span class="text-danger">※COUNT 関数は数値のみをカウントし、テキスト値は無視されます。</span>
