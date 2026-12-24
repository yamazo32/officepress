---
title: 'RIGHT｜文字列の右端から指定した文字数だけ取り出す'
slug: 'right-spread'
permalink: '/googledocs/function-spread/right-spread/'
pubDate: '2015-01-05T09:00:27+09:00'
updatedDate: '2018-04-05T09:26:49+09:00'
firstImage: '/images/uploads/spreadsheet/spread-right-qes.jpg'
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
  title: 'RIGHT｜文字列の右端から指定した文字数だけ取り出す【スプレッドシート,GoogleDocs】'
  keywords: 'RIGHT,末尾,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 指定した文字列の末尾から部分文字列を返します。

#### RIGHT(文字列, \[文字数\])

- 文字列：末尾部分を返す元の文字列です。
- \[文字数\]：文字列の末尾から返される文字数です。（デフォルトは 1）

## 問題

![](/images/uploads/spreadsheet/spread-right-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1DjUG4dnDwFd3ydetv8ZouttwXHqdwyOfEPMq---40HQ/edit?usp=sharing)】</span>

文字列の右端から、4文字を取り出す。

## 回答

![](/images/uploads/spreadsheet/spread-right-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=right</kbd>と入力し「Enter」。
3.  文字列には、取り出すデータのあるセル<kbd>B3</kbd>と入力。
4.  文字数には、4文字取り出したいので<kbd>4</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-right-rlt.jpg)
<span class="text-danger">※0 も文字数に指定でき、その場合、空白の文字列を返します。</span>
