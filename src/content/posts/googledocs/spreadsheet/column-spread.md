---
title: 'COLUMN｜指定したセルの列番号を取り出す'
slug: 'column-spread'
permalink: '/googledocs/function-spread/column-spread/'
pubDate: '2014-10-29T09:00:08+09:00'
updatedDate: '2018-04-04T16:26:51+09:00'
firstImage: '/images/uploads/spreadsheet/spread-column-qes.jpg'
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
  title: 'COLUMN｜指定したセルの列番号を取り出す【スプレッドシート,GoogleDocs】'
  keywords: 'COLUMN,セルの列番号,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定したセルの列番号を返します（A は 1 となります）

#### COLUMN(\[セル参照\])

- \[セル参照\]：列番号を返すセルを指定します。A 列に対応する値は 1 です。（デフォルトは数式を含むセル）

## 問題

![](/images/uploads/spreadsheet/spread-column-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1ROVfCEipPTfoDP2oX80QXQ5r6F9RaP1M3s0uJ6-xLI4/edit?usp=sharing)】</span>

セルの列番号を調べる。

## 回答

![](/images/uploads/spreadsheet/spread-column-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=column</kbd>と入力し「Enter」。
3.  セル参照には、列番号を調べるセル<kbd>C2</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-column-rlt.jpg)
