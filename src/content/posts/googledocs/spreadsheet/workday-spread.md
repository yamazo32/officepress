---
title: 'WORKDAY｜開始日からの就業日数'
slug: 'workday-spread'
permalink: '/googledocs/function-spread/workday-spread/'
pubDate: '2015-02-02T09:00:30+09:00'
updatedDate: '2018-04-04T20:48:50+09:00'
firstImage: '/images/uploads/spreadsheet/spread-workday-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '数学｜spread'
    slug: 'math-spread'
seo:
  title: 'WORKDAY｜開始日からの就業日数【スプレッドシート,GoogleDocs】'
  keywords: 'WORKDAY,開始日からの就業日数,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した開始日からの就業日数を計算します。

#### WORKDAY(開始日, 日数, \[祝日\])

- 開始日：数え始める最初の日付です。
- 日数：開始日以降の就業日数です。この値が負の場合、開始日から遡って数えます。
- \[祝日\]：祝日とみなす日付を含む範囲または配列定数です。

## 問題

![](/images/uploads/spreadsheet/spread-workday-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1TtLoH74KiUx1X75vKxeLci6jh8CvMniDdEtshtQFw-U/edit?usp=sharing)】</span>

2014年8月1日から、14営業日後の日付を求める。

## 回答

![](/images/uploads/spreadsheet/spread-workday-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=workday</kbd>」と入力し「Enter」。
3.  開始日には、開始日のあるセル<kbd>B3</kbd>と入力。
4.  日数には、営業日データのあるセル<kbd>C3</kbd>と入力。
5.  祝日には、祭日リストのあるセル範囲<kbd>$G$3:$G$17</kbd>」と入力し「Enter」。

※オートフィルを利用するため、祝日の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/spreadsheet/spread-workday-rlt.jpg)
