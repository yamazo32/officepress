---
title: "AVERAGE｜数値の平均値"
slug: "average-spread"
permalink: "/googledocs/function-spread/average-spread/"
pubDate: "2014-10-24T09:00:23+09:00"
updatedDate: "2018-04-04T15:26:40+09:00"
firstImage: "/images/uploads/spreadsheet/spread-average-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "統計｜spread"
    slug: "statistics-spread"
seo:
  title: "AVERAGE｜データセット内のテキスト以外の値の平均値【スプレッドシート,GoogleDocs】"
  keywords: "AVERAGE,平均値,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: 5
---

## 構文

### データセット内の値の平均値を返します。テキストは無視されます。

#### AVERAGE(値1, \[値2, ...\])

-   値1：平均値の計算対象となる最初の値または範囲です。
-   \[値2, ...\]：平均値の計算対象となる追加の値または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-average-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1mf48JHf1Sz8VvPKgkdOYyVSqknRRcgXENpE3CWtYXGw/edit?usp=sharing)】</span>

各科目の平均値を求める。

## 回答

![](/images/uploads/spreadsheet/spread-average-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  <kbd>\=average</kbd>と入力し「Enter」。
3.  値1には、国語の点数のある範囲<kbd>D4:D8</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-average-rlt.jpg) <span class="text-danger">※値の引数に指定したテキストはすべて無視されます。</span>

<span class="text-danger">テキスト値を 0 として解釈するには、[AVERAGEA](/googledocs/function-spread/averagea-spread) 関数を使用する。</span>
