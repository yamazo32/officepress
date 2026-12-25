---
title: 'VALUE｜文字列を数値に変換する'
slug: 'value-spread'
permalink: '/googledocs/function-spread/value-spread/'
pubDate: '2015-01-28T09:00:52+09:00'
updatedDate: '2018-04-02T20:46:47+09:00'
firstImage: '/images/uploads/spreadsheet/spread-value-qes.jpg'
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
  title: 'VALUE｜文字列を数値に変換する【スプレッドシート,GoogleDocs】'
  keywords: 'VALUE,文字列を数値に変換,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### Google スプレッドシートで認識される日付、時刻、番号の書式の文字列を数値に変換します。

#### VALUE(テキスト)

- テキスト：変換する値を含む文字列です。

## 問題

![](/images/uploads/spreadsheet/spread-value-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1-H0BE8yBk5LI8xCVM3UDhbP8akgTC4owh6xy69KCxOc/edit?usp=sharing)】</span>

各文字列を、数値に変換する。

## 回答

![](/images/uploads/spreadsheet/spread-value-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=value</kbd>と入力し「Enter」。
3.  テキストには、文字列データのあるせセル<kbd>B3と</kbd>入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-value-rlt.jpg)
<span class="text-danger">※指定した引数を日付と解釈した場合でも純粋な数値を返します。</span>
