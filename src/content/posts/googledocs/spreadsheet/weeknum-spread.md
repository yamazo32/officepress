---
title: 'WEEKNUM｜日付がその年の第何週目に当たるか'
slug: 'weeknum-spread'
permalink: '/googledocs/function-spread/weeknum-spread/'
pubDate: '2015-02-01T09:00:42+09:00'
updatedDate: '2018-04-04T20:47:01+09:00'
firstImage: '/images/uploads/spreadsheet/spread-weeknum-qes.jpg'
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
  title: 'WEEKNUM｜日付がその年の第何週目に当たるか【スプレッドシート,GoogleDocs】'
  keywords: 'WEEKNUM,年間の週番号,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した日付がその年の何週間目に当たるかを数値で返します。

#### WEEKNUM(日付, \[種類\])

- 日付：何週目に当たるかを決定する日付です。日付、日付の種類を返す関数、または数字を含むセルが参照先になっている必要があります。
- \[種類\]：週の最初の曜日を表す数字と、その年の最初の週を決定するために使用するシステムを表します。（デフォルトは 1 ）

## 問題

![](/images/uploads/spreadsheet/spread-weeknum-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1V1p0q6nYvH7dFmZ_20umg9o19uxqwUhbm2IhZOdCFDo/edit?usp=sharing)】</span>

各日付が2014年の何週目になるのか？

## 回答

![](/images/uploads/spreadsheet/spread-weeknum-wzd.jpg)

1.  セル「D4」を選択状態にする。
2.  <kbd>\=weeknum</kbd>と入力し「Enter」。
3.  日付には、日付データのあるセル<kbd>C4</kbd>」と入力。
4.  種類には、週の始まりを日曜日である<kbd>1</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-weeknum-rlt.jpg)
