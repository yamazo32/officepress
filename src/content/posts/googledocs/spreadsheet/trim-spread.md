---
title: 'TRIM｜先頭と末尾のスペースを削除（半角のみ）'
slug: 'trim-spread'
permalink: '/googledocs/function-spread/trim-spread/'
pubDate: '2015-01-25T09:00:32+09:00'
updatedDate: '2018-04-03T08:51:41+09:00'
firstImage: '/images/uploads/spreadsheet/spread-trim-qes.jpg'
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
  title: 'TRIM｜先頭と末尾のスペースを削除【スプレッドシート,GoogleDocs】'
  keywords: 'TRIM,先頭と末尾のスペースを削除,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した文字列内の先頭と末尾のスペースを削除します。

#### TRIM(テキスト)

- テキスト：スペースを削除する文字列または文字列を含むセルへの参照です。

## 問題

![](/images/uploads/spreadsheet/spread-trim-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/11CeYtPyEjxzGfHqQSTC60_EOfl4rUkPyAz0p94q3-Zg/edit?usp=sharing)】</span>

先頭と末尾の余分なスペースを削除する。

## 回答

![](/images/uploads/spreadsheet/spread-trim-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=trim</kbd>と入力し「Enter」。
3.  テキストには、スペースを削除するデータのあるセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-trim-rlt.jpg)
<span class="text-danger">※削除されるスペースは半角のみ。</span>
