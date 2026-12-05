---
title: "VLOOKUP｜検索条件に対応する値を返す（縦方向）"
slug: "vlookup-spread"
permalink: "/googledocs/function-spread/vlookup-spread/"
pubDate: "2015-01-29T09:00:32+09:00"
updatedDate: "2018-04-04T20:41:40+09:00"
firstImage: "/images/uploads/spreadsheet/spread-vlookup-qes.jpg"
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
  title: "VLOOKUP｜検索条件に対応する値を返す（縦方向）【スプレッドシート,GoogleDocs】"
  keywords: "VLOOKUP,垂直方向の検索"
recommend: 1
---

## 構文

### 垂直方向の検索。 範囲の 1 列目で指定したキーを垂直方向に検索し、同じ行内にある指定したセルの値を返します。

#### VLOOKUP(検索キー, 範囲, 番号, \[並べ替え済み\])

-   検索キー：検索する値です（42、"猫"、I24 など）。
-   範囲：検索対象の範囲です。範囲の先頭列で検索キーで指定したキーを検索します。
-   番号：値を返す列の番号です。範囲の先頭列を 1 とします。
-   \[並べ替え済み\]：検索対象の列（指定した範囲の先頭列）が並べ替え済みであるかを指定します。 （デフォルトは TRUE）

## 問題

![](/images/uploads/spreadsheet/spread-vlookup-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/14mvJjCXxlqlVLyMGhGMCvlkq0lP9ML10jopDGXZcPeo/edit?usp=sharing)】</span>

商品ID：1003の商品名と価格を抜き出す。

## 回答

![](/images/uploads/spreadsheet/spread-vlookup-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  <kbd>\=vlookup</kbd>と入力し「Enter」。
3.  検索キーには、検索するIDが入力されたセル<kbd>$B$10</kbd>と入力。
4.  範囲には、検索対象となるセル範囲<kbd>$B$3:$D$7</kbd>と入力。
5.  番号には、商品名を抜き取るので、データ2列目である<kbd>2</kbd>と入力。
6.  並べ替え済みには、IDが並び替え済みなので<kbd>True</kbd>と入力し「Enter」。

※オートフィルを利用するため、検索キーと範囲の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/spreadsheet/spread-vlookup-rlt.jpg)
