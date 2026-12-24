---
title: 'COMBIN｜組合せの数を求める'
slug: 'combin-spread'
permalink: '/googledocs/function-spread/combin-spread/'
pubDate: '2014-10-30T09:00:21+09:00'
updatedDate: '2018-04-04T16:30:04+09:00'
firstImage: '/images/uploads/spreadsheet/spread-combin-qes.jpg'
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
  title: 'COMBIN｜組合せの数を求める【スプレッドシート,GoogleDocs】'
  keywords: 'COMBIN,組み合わせ,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した数の標本の集まりからいくつかの標本を選択するときの組み合わせの数を返します。

#### COMBIN(n, k)

- n：選択元の標本の数です。
- k：選択する標本の数です。

## 問題

![](/images/uploads/spreadsheet/spread-combin-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1U1h3MqUqkSVtIp6yBzO0N8LuRtkRgnZtVYv75kw6bco/edit?usp=sharing)】</span>

各総数から抜取数分とるときの組合せの数を求める。

## 回答

![](/images/uploads/spreadsheet/spread-combin-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=combin</kbd>と入力し「Enter」。
3.  nには、選択元の標本数であるセル<kbd>B3</kbd>と入力。
4.  kには、選択元から抜き取る数があるセル<kbd>C3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-combin-rlt.jpg)
<span>※COMBIN 関数は、通常 nCk と記述して「n 個から k 個選ぶ」と読みます。</span>
