---
title: 'ROW｜指定したセルの行番号を取り出す'
slug: 'row-spread'
permalink: '/googledocs/function-spread/row-spread/'
pubDate: '2015-01-09T09:00:29+09:00'
updatedDate: '2018-04-05T09:57:52+09:00'
firstImage: '/images/uploads/spreadsheet/spread-row-qes.jpg'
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
  title: 'ROW｜指定したセルの行番号を取り出す 【スプレッドシート,GoogleDocs】'
  keywords: 'ROW,行番号,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定したセルまたはセル範囲の行番号を返します

#### ROW(\[セル参照\])

- \[セル参照\]：行番号を調べるセルまたはセル範囲。省略可。（デフォルトは数式を入力したセル）

## 問題

![](/images/uploads/spreadsheet/spread-row-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1nNzRkI_vX5pm4qQRNsaTDkZuoex9r59AN7dvg9TbZNM/edit?usp=sharing)】</span>

各セルの行番号を調べる。

## 回答

![](/images/uploads/spreadsheet/spread-row-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=row</kbd>と入力し「Enter」。
3.  セル参照には、行番号を調べるセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-row-rlt.jpg)
