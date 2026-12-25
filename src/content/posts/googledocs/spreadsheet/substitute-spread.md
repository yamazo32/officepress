---
title: 'SUBSTITUTE｜文字を検索し置換する'
slug: 'substitute-spread'
permalink: '/googledocs/function-spread/substitute-spread/'
pubDate: '2015-01-16T09:00:03+09:00'
updatedDate: '2018-04-10T14:22:37+09:00'
firstImage: '/images/uploads/spreadsheet/spread-substitute-qes.jpg'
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
  title: 'SUBSTITUTE｜文字を検索し置換する【スプレッドシート,GoogleDocs】'
  keywords: 'SUBSTITUTE,置換,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 文字列中の特定の文字を他の文字に置き換えます

#### SUBSTITUTE(検索対象のテキスト, 検索文字列, 置換文字列, \[出現回数\])

- 検索対象のテキスト：置換される文字を含む文字列。
- 検索文字列：置換される文字列。
- 置換文字列：検索文字列と置換文字列。
- \[出現回数\]：検索対象のテキスト内の検索文字列を置換文字列と置換する回数を指定します。省略可。

## 問題

![](/images/uploads/spreadsheet/spread-substitute-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1eXEtS7Ljk8sCkytDGW6E5Ff-re2btIrLaJdjnHb7CLs/edit?usp=sharing)】</span>

旧市町村表示を、新市町村表示に変更する。

## 回答

![](/images/uploads/spreadsheet/spread-substitute-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=substitute</kbd>と入力し「Enter」。
3.  検索対象のテキストには、置換する文字列のあるセル<kbd>B3</kbd>と入力。
4.  検索文字列には、置換する文字列<kbd>"浦和市"</kbd>と入力。
5.  置換文字列には、置換後の文字列<kbd>"さいたま市"</kbd>と入力し「Enter」。

もう一つは、セル「C4」に<kbd>\=substitute(B4,"水沢市","奥州市水沢区")</kbd>と入力。

## 結果

![](/images/uploads/spreadsheet/spread-substitute-rlt.jpg)
