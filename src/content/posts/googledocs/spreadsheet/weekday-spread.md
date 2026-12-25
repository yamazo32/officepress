---
title: 'WEEKDAY｜指定した日付に対応する曜日'
slug: 'weekday-spread'
permalink: '/googledocs/function-spread/weekday-spread/'
pubDate: '2015-01-30T09:00:53+09:00'
updatedDate: '2018-04-04T20:44:28+09:00'
firstImage: '/images/uploads/spreadsheet/spread-weekday-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '日付｜spread'
    slug: 'date-spread'
seo:
  title: 'WEEKDAY｜指定した日付に対応する曜日【スプレッドシート,GoogleDocs】'
  keywords: 'WEEKDAY,曜日,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した日付に対応する曜日を数値で返します。

#### WEEKDAY(日付, \[種類\])

- 日付：曜日を検証する日付です。日付を含むセルへの参照、日付の種類を返す関数、または数値を指定する必要があります。
- \[種類\]：曜日を表すのに使用する番号システムを数値で指定します。（デフォルトは 1）
  - 種類が 1 の場合、曜日を日曜日から数え始めて日曜日の値を 1 とするため、土曜日の値は 7 となります。
  - 種類が 2 の場合、曜日を月曜日から数え始めて月曜日の値を 1 とするため、日曜日の値は 7 となります。
  - 種類が 3 の場合、曜日を月曜日から数え初めて月曜日の値を 0 とするため、日曜日の値は 6 となります。

## 問題

![](/images/uploads/spreadsheet/spread-weekday-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1B34mkvaw0exW5zlObfXb8unJ-KnDly7O-DevR22nEkc/edit?usp=sharing)】</span>

日付から曜日に対応する数値を表示する。

## 回答

![](/images/uploads/spreadsheet/spread-weekday-wzd.jpg)

1.  セル「C4」を選択状態にする。
2.  <kbd>\=weekday</kbd>と入力し「Enter」。
3.  日付には、日付データのあるセル<kbd>B4</kbd>と入力。
4.  種類には、日曜日から数えるタイプである<kbd>1</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-weekday-rlt.jpg)
