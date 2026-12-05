---
title: "MATCH｜検索値に対する位置を求める"
slug: "match-spread"
permalink: "/googledocs/function-spread/match-spread/"
pubDate: "2014-12-12T09:00:26+09:00"
updatedDate: "2018-04-04T20:05:50+09:00"
firstImage: "/images/uploads/spreadsheet/spread-match-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "参照｜spread"
    slug: "reference-spread"
seo:
  title: "MATCH｜値と一致する範囲内のアイテムの位置【スプレッドシート,GoogleDocs】"
  keywords: "MATCH,一致,spreadsheet,googledocs,スプレッドシート,グーグルドック"
---

## 構文

### 指定した値と一致する範囲内のアイテムの相対的な位置を返します。

#### MATCH(検索キー, 範囲, \[検索の種類\])

-   検索キー：検索する値です（42、"猫"、I24 など）。
-   範囲：検索対象の 1 次元配列です。
-   \[検索の種類\]：検索の方法です。（デフォルトは 1）
    -   1 を指定すると、範囲が昇順で並べ替えられていると想定し、検索キー以下の最も大きい値を返します。
    -   0 は完全一致を示し、範囲が並べ替えられていない場合に必須の値です。
    -   \-1 を指定すると、範囲が降順で並べ替えられていると想定し、検索キー以上の最も小さい値を返します。

## 問題

![](/images/uploads/spreadsheet/spread-match-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1Eazcl9zXFnZ2lmXfqdCjBbQLBaEvrUwwTUk8RIwLz54/edit?usp=sharing)】</span>

商品名「ステテコ」の行番号を求める。

## 回答

![](/images/uploads/spreadsheet/spread-match-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  <kbd>\=match</kbd>と入力し「Enter」。
3.  検索キーには、商品名"ステテコ"のあるセル<kbd>C10</kbd>と入力。
4.  範囲には、商品名が含まれる列<kbd>C3:C7</kbd>と入力。
5.  検索の種類には、完全一致の<kbd>0</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-match-rlt.jpg)
