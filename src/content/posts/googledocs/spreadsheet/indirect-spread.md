---
title: 'INDIRECT｜文字列で指定したセル参照'
slug: 'indirect-spread'
permalink: '/googledocs/function-spread/indirect-spread/'
pubDate: '2014-11-27T09:00:26+09:00'
updatedDate: '2018-04-04T19:44:34+09:00'
firstImage: '/images/uploads/spreadsheet/spread-indirect-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '参照｜spread'
    slug: 'reference-spread'
seo:
  title: 'INDIRECT｜文字列で指定したセル参照【スプレッドシート,GoogleDocs】'
  keywords: 'INDIRECT,セル参照,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 文字列で指定したセル参照を返します。

#### INDIRECT(セル参照の文字列, \[A1 形式にする\])

- セル参照の文字列：セル参照を二重引用符で囲んだ文字列で指定します。
- \[A1 形式にする\]：セルの参照形式を A1 形式と R1C1 形式のどちらにするかを指定します。（デフォルトは TRUE）

## 問題

![](/images/uploads/spreadsheet/spread-indirect-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/16U_MnhI6QLskqCI02tkBMgEDA6gde7ccxZJcvAj-McU/edit?usp=sharing)】</span>

セルC9からC11にある文字列（セル番）を参照し、そのセル番のデータを引き出す

## 回答

![](/images/uploads/spreadsheet/spread-indirect-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  <kbd>\=indirect</kbd>と入力し「Enter」。
3.  セル参照の文字列には、参照文字列のあるセル<kbd>C9</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-indirect-rlt.jpg)
