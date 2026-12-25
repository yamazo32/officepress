---
title: 'EOMONTH｜起算日の前または後の月の最終日'
slug: 'eomonth-spread'
permalink: '/googledocs/function-spread/eomonth-spread/'
pubDate: '2014-11-16T09:00:24+09:00'
updatedDate: '2018-04-04T18:23:55+09:00'
firstImage: '/images/uploads/spreadsheet/spread-eomonth-qes.jpg'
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
  title: 'EOMONTH｜起算日の前または後の月の最終日【スプレッドシート,GoogleDocs】'
  keywords: 'EOMONTH,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 起算日から指定した月数だけ前または後ろの月の最終日の日付を返します。

#### EOMONTH(開始日, 月数)

- 開始日：結果を計算するための起点となる日付です。
- 月数：開始日の前（負）または後ろ（正）の計算対象となる月数です。計算結果の月の最後の暦日が返されます。

## 問題

![](/images/uploads/spreadsheet/spread-eomonth-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1Zd0IBbB03qudgFEA26KNPaO75bi34YQ_oyG9RexeAQg/edit?usp=sharing)】</span>

請求日から2ヵ月後の月末の日付を求める。

## 回答

![](/images/uploads/spreadsheet/spread-eomonth-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=eomonth</kbd>と入力し「Enter」。
3.  開始日には、起点となる日付のあるセル<kbd>B3</kbd>と入力。
4.  月数には、開始日から2ヵ月後なので<kbd>2</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-eomonth-rlt.jpg)
<span class="text-danger">※「表示形式」の設定変更が必要な場合があります。</span>
