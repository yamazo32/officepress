---
title: "SUMPRODUCT｜2つの配列の要素の積の合計"
slug: "sumproduct-spread"
permalink: "/googledocs/function-spread/sumproduct-spread/"
pubDate: "2015-01-18T09:00:54+09:00"
updatedDate: "2018-04-05T15:09:39+09:00"
firstImage: "/images/uploads/spreadsheet/spread-sumproduct-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "配列｜spread"
    slug: "arrangement-spread"
seo:
  title: "SUMPRODUCT｜2つの配列の要素の積の合計【スプレッドシート,GoogleDocs】"
  keywords: "SUMPRODUCT,配列,積の合計,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: 4
---

## 構文

### 2 つの同サイズの配列または範囲にある対応する要素の積を計算し、その合計を返します。

#### SUMPRODUCT(配列1, \[配列2, ...\])

-   配列1：2 つ目の配列または範囲の対応する要素と掛け合わせる要素を含む 1 つ目の配列または範囲です。
-   \[配列2, ...\]：1 つ目の配列または範囲の対応する要素と掛け合わせる要素を含む 2 つ目の配列または範囲です。省略可。（デフォルトは 配列1 と同じ長さの {1,1,1,...}）

## 問題

![](/images/uploads/spreadsheet/spread-sumproduct-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/10o00G1MN9KLWii89uMw5Lsj1a8DZ-id1bm6LrgnFB6c/edit?usp=sharing)】</span>

売り上げた商品の仕入原価の合計を求める。

## 回答

![](/images/uploads/spreadsheet/spread-sumproduct-wzd.jpg)

1.  セル「F9」を選択状態にする。
2.  <kbd>\=subproduct</kbd>と入力し「Enter」。
3.  配列1には、販売個数のあるセル範囲<kbd>C3:C8</kbd>と入力。
4.  配列2には、金額一覧のあるセル範囲<kbd>D3:D8</kbd>と入力。
5.  配列3には、掛率一覧のあるセル範囲<kbd>E3:E8</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-sumproduct-rlt.jpg)
