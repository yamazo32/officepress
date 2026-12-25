---
title: 'TEXT｜数値を文字列に変換する'
slug: 'text-spread'
permalink: '/googledocs/function-spread/text-spread/'
pubDate: '2015-01-21T09:00:09+09:00'
updatedDate: '2018-04-03T08:48:47+09:00'
firstImage: '/images/uploads/spreadsheet/spread-text-qes.jpg'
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
  title: 'TEXT｜数値を文字列に変換する【スプレッドシート,GoogleDocs】'
  keywords: 'TEXT,数値をテキストに変換,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した表示形式に従って、数値をテキストに変換します。

#### TEXT(数値, 表示形式)

- 数値：変換する番号、日付、時刻です。
- 表示形式：変換する数値の表示形式を、二重引用符で囲って指定します。

## 問題

![](/images/uploads/spreadsheet/spread-text-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1qu86IRQBBBitzgxWxvQH090lHbYFOOIv_EMJwsEcubM/edit?usp=sharing)】</span>

各日付・時刻・数値を、文字列に変換する

## 回答

![](/images/uploads/spreadsheet/spread-text-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=text</kbd>と入力し「Enter」。
3.  数値には、日付データのあるセル<kbd>B3</kbd>と入力。
4.  表示形式には、○曜日と表示させたいので<kbd>"dddd"</kbd>と入力し「Enter」。

その他のセルは、上記手順を繰り返す（表示形式の変更を）

## 結果

![](/images/uploads/spreadsheet/spread-text-rlt.jpg)
