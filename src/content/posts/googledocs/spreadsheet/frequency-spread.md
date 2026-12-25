---
title: 'FREQUENCY｜配列の度数分布'
slug: 'frequency-spread'
permalink: '/googledocs/function-spread/frequency-spread/'
pubDate: '2014-11-22T09:00:15+09:00'
updatedDate: '2018-04-02T18:37:08+09:00'
firstImage: '/images/uploads/spreadsheet/spread-frequency-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '配列｜spread'
    slug: 'arrangement-spread'
seo:
  title: 'FREQUENCY｜配列の度数分布【スプレッドシート,GoogleDocs】'
  keywords: 'FREQUENCY,配列の度数分布,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 1 列の配列の頻度分布を、特定のクラスにグループ化して返します。

#### FREQUENCY(データ, クラス)

- データ：カウントする値を含む配列または範囲です。
- クラス：クラスのセットを含む配列または範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-frequency-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1aDurJiuxOjK9KitxpPhf15sAsV0JrNviTK90qPXh8Fw/edit?usp=sharing)】</span>

仕入金額の度数分布を求める。

## 回答

![](/images/uploads/spreadsheet/spread-frequency-wzd.jpg)

1.  セル「F3」を選択状態にする。
2.  <kbd>\=frequency</kbd>と入力し「Enter」。
3.  データには、データ範囲であるセル<kbd>C3:C32</kbd>と入力。
4.  区間には、データを区切る範囲であるセル<kbd>E3:E9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/spreadsheet/spread-frequency-rlt.jpg)
