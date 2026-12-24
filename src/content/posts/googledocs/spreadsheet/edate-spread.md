---
title: 'EDATE｜起算日から数ヶ月前または後ろの日付'
slug: 'edate-spread'
permalink: '/googledocs/function-spread/edate-spread/'
pubDate: '2014-11-15T09:00:36+09:00'
updatedDate: '2018-04-04T18:21:19+09:00'
firstImage: '/images/uploads/spreadsheet/spread-edate-qes.jpg'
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
  title: 'EDATE｜起算日から数ヶ月前または後ろの日付【スプレッドシート,GoogleDocs】'
  keywords: 'EDATE,,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 起算日から指定した月数だけ前または後ろの日付を返します。

#### EDATE(開始日, 月数)

- 開始日：結果を計算するための起点となる日付です。
- 月数：開始日の前（負）または後ろ（正）の計算対象となる月数です。

## 問題

![](/images/uploads/spreadsheet/spread-edate-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1Mg7MjvswTvE2r-24fI4x3e3jDt2L44vAWF7fQ9vww-w/edit?usp=sharing)】</span>

請求日から2ヵ月後の支払日を求める。

## 回答

![](/images/uploads/spreadsheet/spread-edate-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=edate</kbd>と入力し「Enter」。
3.  開始日には、起点となる日付のあるセル<kbd>B3</kbd>と入力。
4.  月数には、開始日から2ヵ月後なので<kbd>2</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-edate-rlt.jpg)
<span class="text-danger">※「表示形式」の設定変更が必要な場合があります。</span>
