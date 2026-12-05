---
title: "ADDRESS｜指定した行・列番号に対応するセルのアドレスを取得"
slug: "address-spread"
permalink: "/googledocs/function-spread/address-spread/"
pubDate: "2014-10-21T09:00:43+09:00"
updatedDate: "2018-04-04T14:47:15+09:00"
firstImage: "/images/uploads/spreadsheet/spread-address-qes.jpg"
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
  title: "ADDRESS｜セル参照の文字列【スプレッドシート,GoogleDocs】"
  keywords: "ADDRESS,セル参照,spreadsheet,googledocs,スプレッドシート,グーグルドック"
---

## 構文

### セル参照を文字列として返します。

#### ADDRESS(行, 列, \[絶対相対モード\], \[A1表記の使用\], \[シート\])

-   行：セル参照の行番号です。
-   列：セル参照の列番号です（名前ではありません）。A は列番号 1 です。
-   \[絶対相対モード\]：行/列の絶対参照であるかどうかを指定します。
    1.  行と列の絶対参照（例: $A$1）である場合（デフォルト）
    2.  行の絶対参照で列の相対参照（例: A$1）である場合
    3.  行の相対参照で列の絶対参照（例: $A1）である場合
    4.  行と列の相対参照（例: A1）である場合
-   \[A1表記の使用\]
    -   A1 型の場合は、「true」（デフォルト）
    -   R1C1 型の場合は、「false」
-   \[シート\]：番地が指すシートの名前を示す文字列です。（デフォルトは指定なし）

## 問題

![](/images/uploads/spreadsheet/spread-address-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1wZpd2gjlPPqQ_oHOPhnTnRAyJfFR1g9KuMrHVQ-ltwA/edit?usp=sharing)】</span>

8行2列にあるセル「B8」の番地を文字列で表す。

## 回答

![](/images/uploads/spreadsheet/spread-address-wzd.jpg)

1.  セル「B3」を選択状態にする。
2.  <kbd>=address</kbd>と入力し「Enter」。
3.  行には、セルB8を参照するので<kbd>8</kbd>と入力。
4.  列には、セルB8を参照するので<kbd>2</kbd>と入力。
5.  絶対相対モードには、絶対参照するので<kbd>1</kbd>と入力。
6.  A1表記には、A1表記なので<kbd>true</kbd>と入力。
7.  シートは、省略し「Enter」。

補足：その他は、絶対相対モード/A1表記/シートなどを適宜変更する。

## 結果

![](/images/uploads/spreadsheet/spread-address-rlt.jpg)
