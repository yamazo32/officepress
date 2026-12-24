---
title: 'MINUTE｜指定された時刻に対する「分」'
slug: 'minute-spread'
permalink: '/googledocs/function-spread/minute-spread/'
pubDate: '2014-12-16T09:00:51+09:00'
updatedDate: '2018-04-05T12:25:09+09:00'
firstImage: '/images/uploads/spreadsheet/spread-minute-qes.jpg'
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
  title: 'MINUTE｜指定された時刻の分【スプレッドシート,GoogleDocs】'
  keywords: 'MINUTE,時刻,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 時刻（シリアル値）から分を取り出す。 戻り値は 0 (分) ～ 59 (分) の範囲の整数となります。

#### MINUTE(時刻)

- 時刻：時間のシリアル値。

## 問題

![](/images/uploads/spreadsheet/spread-minute-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1jOwipC7NTA1LxgxObzSwYghAQuJAxotgsyRNudM4wGY/edit?usp=sharing)】</span>

時間から分（minute）を抽出する。

## 回答

![](/images/uploads/spreadsheet/spread-minute-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=minute</kbd>と入力し「Enter」。
3.  時刻には、時間データのあセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-minute-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
