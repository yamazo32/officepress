---
title: "CEILING｜数値を最も近い基準値の倍数に切り上げ"
slug: "ceiling-spread"
permalink: "/googledocs/function-spread/ceiling-spread/"
pubDate: "2014-10-25T09:00:15+09:00"
updatedDate: "2018-04-04T15:47:28+09:00"
firstImage: "/images/uploads/spreadsheet/spread-ceiling-qes.jpg"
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
  title: "CEILING｜数値を最も近い基準値の倍数に切り上げます【スプレッドシート,GoogleDocs】"
  keywords: "CEILING,倍数切り上げ,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: true
---

## 構文

### 指定した基準値の倍数のうち、最も近い整数の倍数に数値を切り上げます。

#### CEILING(値, \[基準値\])

-   値：基準値の最も近い整数の倍数に切り上げる値です。
-   \[基準値\]：値を切り上げて求める倍数の基準値です。（デフォルトは 1） 基準値を 0 にすることはできません。

## 問題

![](/images/uploads/spreadsheet/spread-ceiling-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1qfQ7TCZlKUvR-dAxkLKREe0dbwhgwPfYB76alDwlFJo/edit?usp=sharing)】</span>

勤務の実働開始時間を求める。

## 回答

![](/images/uploads/spreadsheet/spread-ceiling-wzd.jpg)

1.  セル「E4」を選択状態にする。
2.  <kbd>\=ceiling</kbd>と入力し「Enter」。
3.  値には、実際の出社時間であるセル<kbd>C4</kbd>と入力。
4.  基準値には、切り上げる基準値のあるセル<kbd>D4</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-ceiling-rlt.jpg)
<span class="text-danger">※表示形式が「自動」になっている場合、メニューバーの「表示形式」にて「時間」に変更が必要。</span>
