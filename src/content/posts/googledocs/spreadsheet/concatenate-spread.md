---
title: 'CONCATENATE｜文字列を結合し1つにまとめる'
slug: 'concatenate-spread'
permalink: '/googledocs/function-spread/concatenate-spread/'
pubDate: '2014-10-31T09:00:04+09:00'
updatedDate: '2018-04-04T16:31:35+09:00'
firstImage: '/images/uploads/spreadsheet/spread-concatenate-qes.jpg'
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
  title: 'CONCATENATE｜文字列を結合し1つにまとめる【スプレッドシート,GoogleDocs】'
  keywords: 'CONCATENATE,文字列を連結,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 文字列を別の文字列に結合します。

#### CONCATENATE(文字列1, \[文字列2, ...\])

- 文字列1：最初の文字列です。
- \[文字列2, ...\]：順番に連結するその他の文字列です。

## 問題

![](/images/uploads/spreadsheet/spread-concatenate-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1BJOE_Muy2ruiKZfvRC2JYnRWNQ2aVhrKeKhH92Dyxtw/edit?usp=sharing)】</span>

各文字列を結合し1つにまとめる。

## 回答

![](/images/uploads/spreadsheet/spread-concatenate-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=concatenate</kbd>と入力し「Enter」。
3.  文字列1には、連結したい文字列のあるセル<kbd>B3</kbd>と入力。
4.  文字列2には、連結したい文字列のあるセル<kbd>C3</kbd>と入力。
5.  文字列3には、連結したい文字列のあるセル<kbd>D3</kbd>と入力し「Enter」。

<span class="text-danger">※引数を1つ1つ入力しましたが、文字列1に範囲<kbd>B3:D3</kbd>と入力しても同様の結果となります。</span>

## 結果

![](/images/uploads/spreadsheet/spread-concatenate-rlt.jpg)
