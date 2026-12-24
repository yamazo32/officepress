---
title: 'MEDIAN｜データ範囲における数値の中央値'
slug: 'median-spread'
permalink: '/googledocs/function-spread/median-spread/'
pubDate: '2014-12-14T09:00:56+09:00'
updatedDate: '2018-04-04T20:08:42+09:00'
firstImage: '/images/uploads/spreadsheet/spread-median-qes.jpg'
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
  title: 'MEDIAN｜数値のデータセットにおける中央値【スプレッドシート,GoogleDocs】'
  keywords: 'MEDIAN,中央値,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 数値のデータセットにおける中央値を返します。

#### MEDIAN(値1, \[値2, ...\])

- 値1：中央値の計算対象となる最初の値または範囲です。
- \[値2, ...\]：中央値の計算対象となる追加の値または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-median-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1hwFmEO3S-NFWK9IwbJnVV-muB0djdQr0ZLQ-o2Wvvik/edit?usp=sharing)】</span>

各教科の点数の中央値を求める。

## 回答

![](/images/uploads/spreadsheet/spread-median-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  <kbd>\=median</kbd>と入力し「Enter」。
3.  値1には、国語のデータのあるセル範囲<kbd>D4:D8</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-median-rlt.jpg)
<span class="text-danger">※データセットに奇数個の値が含まれる場合に中央の値を返します。</span>

<span class="text-danger">値の引数に偶数個の値が含まれる場合は、2 つの中央値の平均を返します。</span>
