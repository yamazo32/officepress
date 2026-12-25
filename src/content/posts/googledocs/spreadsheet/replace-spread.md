---
title: 'REPLACE｜指定された文字数の文字を置換する'
slug: 'replace-spread'
permalink: '/googledocs/function-spread/replace-spread/'
pubDate: '2015-01-03T09:00:59+09:00'
updatedDate: '2018-04-03T08:11:14+09:00'
firstImage: '/images/uploads/spreadsheet/spread-replace-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: 'テキスト｜spread'
    slug: 'text-spread'
seo:
  title: 'REPLACE｜指定された文字数の文字を置換する【スプレッドシート,GoogleDocs】'
  keywords: 'REPLACE,置換,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### テキスト文字列の一部を別のテキスト文字列に置き換えます。

#### REPLACE(テキスト, 位置, 長さ, 新規テキスト)

- テキスト：一部で置換を行うテキストです。
- 位置：置換の開始位置です（1 から開始）。
- 長さ：置換されるテキスト内の文字数です。
- 新規テキスト：元のテキストに挿入されるテキストです。

## 問題

![](/images/uploads/spreadsheet/spread-replace-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1uMMVLgzGyo0PupVvEK86hJq10V-h4PFXFQLYESxXfcs/edit?usp=sharing)】</span>

各文字列を、文字の位置と文字数を指定して置換する。

## 回答

![](/images/uploads/spreadsheet/spread-replace-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=replace</kbd>と入力し「Enter」。
3.  テキストには、置換したい文字列のあるセル<kbd>B3</kbd>と入力。
4.  位置には、置換したい文字列の開始位置である<kbd>3</kbd>と入力。
5.  長さには、置換する文字の数である<kbd>2</kbd>と入力。
6.  新規テキストには、置換後の文字列である<kbd>"14"</kbd>と入力し「Enter」。

もう一つは、「addevent」を「addEvent」にしたいので、<kbd>\=replace(B4,4,1,"E")</kbd>と入力し「Enter」

## 結果

![](/images/uploads/spreadsheet/spread-replace-rlt.jpg)
