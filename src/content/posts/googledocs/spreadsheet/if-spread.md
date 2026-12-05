---
title: "IF｜論理式に応じて値を返します"
slug: "if-spread"
permalink: "/googledocs/function-spread/if-spread/"
pubDate: "2014-11-25T09:00:56+09:00"
updatedDate: "2018-04-04T19:30:08+09:00"
firstImage: "/images/uploads/spreadsheet/spread-if-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "論理｜spread"
    slug: "logic-spread"
seo:
  title: "IF｜論理式に応じて値を返します【スプレッドシート,GoogleDocs】"
  keywords: "IF,論理式,spreadsheet,googledocs,スプレッドシート,グーグルドック"
recommend: true
---

## 構文

### 論理式が TRUE の場合はある値を返し、FALSE の場合は別の値を返します。

#### IF(論理式, TRUE値, \[FALSE値\])

-   論理式：式、または論理値 TRUE か FALSE を表す式を含むセルへの参照です。
-   TRUE値：論理式が TRUE の場合に返される値です。
-   \[FALSE値\]：論理式が FALSE の場合に返される値です。（デフォルトは空白）

## 問題

![](/images/uploads/spreadsheet/spread-if-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1ueIMekWHH0y19Q8U_meLNfaql7dac0AM0FIkGWS0jTQ/edit?usp=sharing)】</span>

合計点が400点以上の場合は「合格」、それ以外は「不合格」の判定をする。

## 回答

![](/images/uploads/spreadsheet/spread-if-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  <kbd>\=if</kbd>と入力し「Enter」。
3.  論理式には、400点以上なので<kbd>I4>=400</kbd>と入力。
4.  True値には、<kbd>"合格"</kbd>と入力。
5.  False値には、<kbd>"不合格"</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-if-rlt.jpg)
