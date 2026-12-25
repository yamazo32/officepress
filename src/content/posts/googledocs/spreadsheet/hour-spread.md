---
title: 'HOUR｜指定された時刻に対する「時」'
slug: 'hour-spread'
permalink: '/googledocs/function-spread/hour-spread/'
pubDate: '2014-11-24T09:00:39+09:00'
updatedDate: '2018-04-05T12:25:09+09:00'
firstImage: '/images/uploads/spreadsheet/spread-hour-qes.jpg'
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
  title: 'HOUR｜指定された時刻に対する「時」【スプレッドシート,GoogleDocs】'
  keywords: 'HOUR,指定された時刻の時,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 時刻（シリアル値）から時を取り出す。 戻り値は 0 (午前 0 時) ～ 23 (午後 11 時) の範囲の整数となります。

#### HOUR(時刻)

- 時刻：時間のシリアル値。

## 問題

![](/images/uploads/spreadsheet/spread-hour-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1EiAfnC-tMc4qwpUW1oTIdR5k62nahD-GdEe83XUQX_c/edit?usp=sharing)】</span>

時間から時（hour）を抽出する。

## 回答

![](/images/uploads/spreadsheet/spread-hour-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=hour</kbd>と入力し「Enter」。
3.  時刻には、時間データのあセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-hour-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
