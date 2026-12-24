---
title: 'NETWORKDAYS｜指定された2つの日付から営業日数を求める'
slug: 'networkdays-spread'
permalink: '/googledocs/function-spread/networkdays-spread/'
pubDate: '2014-12-21T09:00:16+09:00'
updatedDate: '2018-04-08T11:32:21+09:00'
firstImage: '/images/uploads/spreadsheet/spread-networkdays-qes.jpg'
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
  title: 'NETWORKDAYS｜指定された2つの日付から営業日数を求める【スプレッドシート,GoogleDocs】'
  keywords: 'NETWORKDAYS,就業日数,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した 2 つの日付の間に含まれる就業日数を返します。

#### NETWORKDAYS(開始日, 終了日, \[祝日\])

- 開始日：正味就業日数の計算対象となる期間の開始日です。
- 終了日：正味就業日数の計算対象となる期間の終了日です。
- \[祝日\]：祝日とみなす日付のシリアル値を含む範囲または配列定数です。

## 問題

![](/images/uploads/spreadsheet/spread-networkdays-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1WO4WuF_XR_dVqKyrIgf83ioHTR8L9bU_TLjFr1GmzZw/edit?usp=sharing)】</span>

2014年7月の営業日数を求める

## 回答

![](/images/uploads/spreadsheet/spread-networkdays-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=networkdays</kbd>と入力し「Enter」。
3.  開始日には、開始日となるセル<kbd>B3</kbd>と入力。
4.  終了日には、終了日となるセル<kbd>C3</kbd>と入力。
5.  祝日には、祝日リストであるセル範囲<kbd>B6:B8</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-networkdays-rlt.jpg)

7/5が土曜日、7/10と7/21が平日となるので、営業日数が減るのは2日分（7/10,7/21）となる。
