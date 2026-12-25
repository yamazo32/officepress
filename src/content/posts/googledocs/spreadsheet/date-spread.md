---
title: 'DATE｜年月日に対応するシリアル値'
slug: 'date-spread'
permalink: '/googledocs/function-spread/date-spread/'
pubDate: '2014-11-06T09:00:02+09:00'
updatedDate: '2018-04-04T16:48:48+09:00'
firstImage: '/images/uploads/spreadsheet/spread-date-qes.jpg'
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
  title: 'DATE｜年月日に対応するシリアル値【スプレッドシート,GoogleDocs】'
  keywords: 'DATE,日付に変換,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した年、月、日を日付に変換します。

#### DATE(年, 月, 日)

- 年：日付の年引数です。
- 月：日付の月引数です。
- 日：日付の日引数です。

## 問題

![](/images/uploads/spreadsheet/spread-date-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/19rUhWNJJAiKI0S5xdWeOJfMOGCDJbKMPSuaLuzXKHhw/edit?usp=sharing)】</span>

年・月・日から年月日（date）を表示する。

## 回答

![](/images/uploads/spreadsheet/spread-date-wzd.jpg)

1.  セル「F3」を選択状態にする。
2.  <kbd>\=date</kbd>と入力し「Enter」。
3.  年には、年のデータがるセル<kbd>C3</kbd>と入力。
4.  月には、月のデータがるセル<kbd>D3</kbd>と入力。
5.  日には、日のデータがるセル<kbd>E3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-date-rlt.jpg)
<span class="text-danger">※DATE 関数には数値を指定する必要があります。</span>

<span class="text-danger">文字列や文字列を含むセルへの参照を指定すると、#VALUE! エラーが返されます。</span>
