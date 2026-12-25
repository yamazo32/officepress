---
title: 'PERMUT｜順列の組合せの数を求める'
slug: 'permut-spread'
permalink: '/googledocs/function-spread/permut-spread/'
pubDate: '2014-12-26T09:00:32+09:00'
updatedDate: '2018-04-02T20:38:42+09:00'
firstImage: '/images/uploads/spreadsheet/spread-permut-qes.jpg'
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
  title: 'PERMUT｜特定の個数の標本からの順列の数【スプレッドシート,GoogleDocs】'
  keywords: 'PERMUT,順列,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 特定のサイズの標本の集まりからいくつかの標本を選択するときの、順序を考慮した組み合わせの数を返します。

#### PERMUT(n, k)

- n：選択元の標本の数です。
- k：選択する標本の数です。

## 問題

![](/images/uploads/spreadsheet/spread-permut-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1SI1bTv1hvEP3vvoPEuEUKnVir2YMvdBePBv15EsKPkI/edit?usp=sharing)】</span>

各総数から選択した数抜き取るときの組合せの数を求める。

## 回答

![](/images/uploads/spreadsheet/spread-permut-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=permut</kbd>と入力し「Enter」。
3.  nには、選択元となる総数がるセル<kbd>B3</kbd>と入力。
4.  kには、抜き取る数のあるセル<kbd>C3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-permut-rlt.jpg)
<span class="text-danger">※標準的な組み合わせ論関数で、通常 nPk と記述されます。</span>
