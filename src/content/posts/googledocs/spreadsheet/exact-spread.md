---
title: 'EXACT｜２つの文字列が同一であるか検証'
slug: 'exact-spread'
permalink: '/googledocs/function-spread/exact-spread/'
pubDate: '2014-11-17T09:00:11+09:00'
updatedDate: '2018-04-02T18:29:41+09:00'
firstImage: '/images/uploads/spreadsheet/spread-exact-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: 'テキスト｜spread'
    slug: 'text-spread'
seo:
  title: 'EXACT｜２つの文字列が同一であるか検証【スプレッドシート,GoogleDocs】'
  keywords: 'EXACT,同一,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 2 つの文字列が同一であるかを検証します。

#### EXACT(文字列1, 文字列2)

- 文字列1：比較する 1 つ目の文字列です。
- 文字列2：比較する 2 つ目の文字列です。

## 問題

![](/images/uploads/spreadsheet/spread-exact-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1WjAKr273spGQx_o8j_Ydg7-CjxHZrymBv5d-cbGvngY/edit?usp=sharing)】</span>

2つの文字列を比較する。

## 回答

![](/images/uploads/spreadsheet/spread-exact-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=exact</kbd>と入力し「Enter」。
3.  文字列1には、比較する文字があるセル<kbd>B3</kbd>と入力。
4.  文字列2には、比較する文字があるセル<kbd>C3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-exact-rlt.jpg)
<span class="text-danger">※大文字小文字、空白文字、非表示の文字も比較されます。</span>
