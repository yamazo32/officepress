---
title: "ISBLANK｜参照セルが空白であるかを検証"
slug: "isblank-spread"
permalink: "/googledocs/function-spread/isblank-spread/"
pubDate: "2014-11-29T09:00:09+09:00"
updatedDate: "2018-04-02T19:45:27+09:00"
firstImage: "/images/uploads/spreadsheet/spread-isblank-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "情報｜spread"
    slug: "information-spread"
seo:
  title: "ISBLANK｜参照セルが空白であるかを検証【スプレッドシート,GoogleDocs】"
  keywords: "ISBLANK,参照セルが空白,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: true
---

## 構文

### 参照セルが空白であるかどうかを検証します。

#### ISBLANK(値)

-   値：空白を判定するセルへの参照です。

## 問題

![](/images/uploads/spreadsheet/spread-isblank-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1Uw-YYwLBmg98Bn3lCS3syrG8D9ZTExawcGdrZhMfmy4/edit?usp=sharing)】</span>

各セルに、値があるかどうかを調べる。(空白の場合、Trueを返す)

## 回答

![](/images/uploads/spreadsheet/spread-isblank-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=isblank</kbd>と入力し「Enter」。
3.  値には、値の有無を調べるセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-isblank-rlt.jpg)
<span class="text-danger">※通常、IF 関数と組み合わせて条件文で使用されます。</span>
