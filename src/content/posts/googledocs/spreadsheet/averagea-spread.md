---
title: 'AVERAGEA｜空白セル以外の平均値'
slug: 'averagea-spread'
permalink: '/googledocs/function-spread/averagea-spread/'
pubDate: '2014-10-23T09:00:36+09:00'
updatedDate: '2018-04-04T15:23:23+09:00'
firstImage: '/images/uploads/spreadsheet/spread-averagea-qes.jpg'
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
  title: 'AVERAGEA｜データセット内の値の平均値【スプレッドシート,GoogleDocs】'
  keywords: 'AVERAGEA, 平均値,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### データセット内の値の平均値を返します。

#### AVERAGEA(値1, \[値2, ...\])

- 値1：平均値の計算対象となる最初の値または範囲です。
- \[値2, ...\]：平均値の計算対象となる追加の値または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-averagea-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1kdwZjWcRBKfUdoBx1EMi24sNhLN7y6mErb8dQgA41vk/edit?usp=sharing)】</spanclass=>

各科目の平均値を求める。

## 回答

![](/images/uploads/spreadsheet/spread-averagea-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  <kbd>\=averagea</kbd>と入力し「Enter」。
3.  値1には、国語の点数のある範囲<kbd>D4:D8</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-averagea-rlt.jpg)
<span class="text-danger">※値の引数に指定したテキストはすべて 0 と解釈され、計算に使用されます。</span>

<span class="text-danger">テキスト値を無視するには、[AVERAGE](/googledocs/function-spread/average-spread) 関数を使用してください。</span>
