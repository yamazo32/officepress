---
title: 'TIME｜時・分・秒を時刻に変換する'
slug: 'time-spread'
permalink: '/googledocs/function-spread/time-spread/'
pubDate: '2015-01-22T09:00:57+09:00'
updatedDate: '2018-04-05T15:20:36+09:00'
firstImage: '/images/uploads/spreadsheet/spread-time-qes.jpg'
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
  title: 'TIME｜時・分・秒を時刻に変換する【スプレッドシート,GoogleDocs】'
  keywords: 'TIME,時刻に変換,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した時、分、秒を時刻（シリアル値）に変換します。

#### TIME(時, 分, 秒)

- 時：0～23の数値。
- 分：0～59の数値。
- 秒：0～59の数値。

## 問題

![](/images/uploads/spreadsheet/spread-time-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1IdAFc3pDdhMcjVg21dSrxxR7w53kMQrBiVOMwFrMA74/edit?usp=sharing)】</span>

時・分・秒から時刻（time）を表示する。

## 回答

![](/images/uploads/spreadsheet/spread-time-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=time</kbd>と入力し「Enter」。
3.  時には、時データのあるセル<kbd>B3</kbd>と入力。
4.  分には、分データのあるセル<kbd>C3</kbd>と入力。
5.  秒には、秒データのあるセル<kbd>D3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-time-rlt.jpg)
