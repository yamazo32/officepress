---
title: 'LEFT｜文字列の左端から指定した文字数だけ取り出す'
slug: 'left-spread'
permalink: '/googledocs/function-spread/left-spread/'
pubDate: '2014-12-06T09:00:38+09:00'
updatedDate: '2018-04-04T19:57:47+09:00'
firstImage: '/images/uploads/spreadsheet/spread-left-qes.jpg'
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
  title: 'LEFT｜文字列の左端から指定した文字数だけ取り出す【スプレッドシート,GoogleDocs】'
  keywords: 'LEFT,先頭,文字列,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した文字列の先頭から部分文字列を返します。

#### LEFT(文字列, \[文字数\])

- 文字列：先頭部分を返す元の文字列です。
- \[文字数\]：文字列の先頭から返される文字数です。（デフォルトは 1）

## 問題

![](/images/uploads/spreadsheet/spread-left-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1hyCk60XRx09xzM3NzzIIAgW_ZaJcdfaF_-zT7AnqTxs/edit?usp=sharing)】</span>

文字列の左端から、3文字を取り出す。

## 回答

![](/images/uploads/spreadsheet/spread-left-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=left</kbd>と入力し「Enter」。
3.  文字列には、住所データのあるセル<kbd>B3</kbd>と入力。
4.  文字数には、左から3文字取り出すので<kbd>3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-left-rlt.jpg)
