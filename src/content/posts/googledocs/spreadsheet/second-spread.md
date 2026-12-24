---
title: 'SECOND｜指定された時刻に対する「秒」'
slug: 'second-spread'
permalink: '/googledocs/function-spread/second-spread/'
pubDate: '2015-01-11T09:00:12+09:00'
updatedDate: '2018-04-05T12:25:12+09:00'
firstImage: '/images/uploads/spreadsheet/spread-second-qes.jpg'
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
  title: 'SECOND｜指定された時刻に対する「秒」 【スプレッドシート,GoogleDocs】'
  keywords: 'SECOND,秒,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 時刻（シリアル値）から秒を取り出す。 戻り値は 0 (秒) ～ 59 (秒) の範囲の整数となります。

#### SECOND(時刻)

- 時刻：時間のシリアル値。

## 問題

![](/images/uploads/spreadsheet/spread-second-qes.jpg)
<spam>【[サンプルファイル](https://docs.google.com/spreadsheets/d/14pO4pR0LIjN63P8xd61fHkqWzG8p_4FQAarm_LVvZ_c/edit?usp=sharing)】</span>

時間から秒（second）を抽出する。

## 回答

![](/images/uploads/spreadsheet/spread-second-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=second</kbd>と入力し「Enter」。
3.  時刻には、時間データのあセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-second-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
