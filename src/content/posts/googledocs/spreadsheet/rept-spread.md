---
title: 'REPT｜指定した回数だけテキストを繰り返します'
slug: 'rept-spread'
permalink: '/googledocs/function-spread/rept-spread/'
pubDate: '2015-01-04T09:00:22+09:00'
updatedDate: '2018-04-03T08:13:03+09:00'
firstImage: '/images/uploads/spreadsheet/spread-rept-qes.jpg'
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
  title: 'REPT｜指定した回数だけテキストを繰り返します【スプレッドシート,GoogleDocs】'
  keywords: 'REPT,けテキストを繰り返す,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した回数だけテキストを繰り返して表示します。

#### REPT(繰り返すテキスト, 繰り返し回数)

- 繰り返すテキスト：繰り返す文字または文字列です。
- 繰り返し回数：返される値の中に繰り返すテキストが現れる回数です。

## 問題

![](/images/uploads/spreadsheet/spread-rept-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1HAamaAemwd1Irl35cN8kf62PGgivEP-wcjZV4ULkHt4/edit?usp=sharing)】</span>

洋菓子の評価を★で表す。

## 回答

![](/images/uploads/spreadsheet/spread-rept-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=rept</kbd>と入力し「Enter」。
3.  繰り返すテキストには、繰り返し表示させたい文字列である<kbd>"★"</kbd>と入力。
4.  繰り返し回数には、繰り返したい回数である数値データのあるセル<kbd>C3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-rept-rlt.jpg)
<span class="text-danger">※繰り返し回数は最大で 100 まで指定できます。</span>
