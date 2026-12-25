---
title: 'CHOOSE｜リストの中から特定の値を取り出す'
slug: 'choose-spread'
permalink: '/googledocs/function-spread/choose-spread/'
pubDate: '2014-10-27T09:00:55+09:00'
updatedDate: '2018-04-04T16:23:29+09:00'
firstImage: '/images/uploads/spreadsheet/spread-choose-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '参照｜spread'
    slug: 'reference-spread'
seo:
  title: 'CHOOSE｜リストの中から特定の値を取り出す【スプレッドシート,GoogleDocs】'
  keywords: 'CHOOSE,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指数に基づいて値のリストから要素を返します。

#### CHOOSE(番号, 選択1, \[選択2, ...\])

- 番号：30 までのリストから返す値です。
- 選択1：リスト内の値の 1 つです。セルへの参照や個々の値を指定できます。
- \[選択2, ...\]：リスト内の追加の値です。

## 問題

![](/images/uploads/spreadsheet/spread-choose-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1NRyMIdYyfE8DunQnVpz39kEelxsGRqlYG6HrRkszijE/edit?usp=sharing)】</span>

商品リストの4行目に対応する商品名を取り出す。

## 回答

![](/images/uploads/spreadsheet/spread-choose-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  <kbd>\=choose</kbd>と入力し「Enter」
3.  番号には、指定した番号のあるセル<kbd>B9</kbd>。
4.  選択1には、1番目の商品のあるセル<kbd>C3</kbd>と入力。
5.  選択2には、2番目の商品のあるセル<kbd>C4</kbd>と入力。
6.  選択3には、3番目の商品のあるセル<kbd>C5</kbd>と入力。
7.  選択4には、4番目の商品のあるセル<kbd>C6</kbd>と入力。
8.  選択5には、5番目の商品のあるセル<kbd>C7</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-choose-rlt.jpg)
<span class="text-danger">※番号がゼロ、負の値、または指定した選択値よりも大きい場合、#VALUE! エラーが返されます。</span>
