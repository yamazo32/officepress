---
title: "FLOOR｜数値を最も近い整数の倍数に切り捨てます"
slug: "floor-spread"
permalink: "/googledocs/function-spread/floor-spread/"
pubDate: "2014-11-21T09:00:28+09:00"
updatedDate: "2018-04-04T18:58:07+09:00"
firstImage: "/images/uploads/spreadsheet/spread-floor-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "数学｜spread"
    slug: "math-spread"
seo:
  title: "FLOOR｜数値を最も近い整数の倍数に切り捨てます【スプレッドシート,GoogleDocs】"
  keywords: "FLOOR,倍数に切り捨て,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: true
---

## 構文

### 指定した基準値の倍数のうち、最も近い整数の倍数に数値を切り捨てます。

#### FLOOR(値, \[基準値\])

-   値：基準値の最も近い整数の倍数に切り捨てる値です。
-   \[基準値\]：値を切り捨てて求める倍数の基準値です。（デフォルトは 1）

## 問題

![](/images/uploads/spreadsheet/spread-floor-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1xBb2rXjEl5QtnuCqoLb8h0SuY5VWzkbNFC1W56DDYrI/edit?usp=sharing)】</span>

勤務の実働終了時間を求める。

## 回答

![](/images/uploads/spreadsheet/spread-floor-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=floor</kbd>と入力し「Enter」。
3.  値には、実際の終了時間であるセル<kbd>C3</kbd>と入力。
4.  基準値には、切り捨てる基準値のあるセル<kbd>D3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-floor-rlt.jpg)
