---
title: "COUNTA｜空白でないセルの個数"
slug: "counta-spread"
permalink: "/googledocs/function-spread/counta-spread/"
pubDate: "2014-11-02T09:00:31+09:00"
updatedDate: "2018-04-04T16:34:35+09:00"
firstImage: "/images/uploads/spreadsheet/spread-counta-qes.jpg"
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
  title: "COUNTA｜空白でないセルの個数【スプレッドシート,GoogleDocs】"
  keywords: "COUNTA,データセット,個数,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: 3
---

## 構文

### データセット内の値の個数を返します。

#### COUNTA(値1, \[値2, ...\])

-   値1：個数を数える最初の値または範囲です。
-   \[値2, ...\]：個数を数える追加の値または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-counta-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/19lEZmO_QbR_FmY2JPOLqEhwXMFhigvcDiE9McfEesmQ/edit?usp=sharing)】</span>

商品を仕入れた業者の数を求める。

## 回答

![](/images/uploads/spreadsheet/spread-counta-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  <kbd>\=counta</kbd>と入力し「Enter」。
3.  値1には、数える値が含まれるセル範囲<kbd>C3:C9</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-counta-rlt.jpg)
<span class="text-danger">※COUNTA は数値以外も含むため、テキストなどもカウントされます。</span>
