---
title: 'CLEAN｜印刷できない文字を削除'
slug: 'clean-spread'
permalink: '/googledocs/function-spread/clean-spread/'
pubDate: '2014-10-28T09:00:16+09:00'
updatedDate: '2018-04-02T17:51:51+09:00'
firstImage: '/images/uploads/spreadsheet/spread-clean-qes.jpg'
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
  title: 'CLEAN｜テキストの一部から印刷不可能な文字を削除します【スプレッドシート,GoogleDocs】'
  keywords: 'CLEAN,印刷不可能,削除,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 印刷不可能な ASCII 文字を削除したテキストを返します。

#### CLEAN(テキスト)

- テキスト：印刷不可能な文字を削除するテキストです。

印刷不可能な ASCII 文字のみを削除します。 ASCII に含まれない印刷不可能な Unicode 文字は削除されません。

## 問題

![](/images/uploads/spreadsheet/spread-clean-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1I08uxr3O7nX3YbEN58fMrvGRG1Tg4ifzmJYPJiXKWHo/edit?usp=sharing)】</span>

改行を削除する。

## 回答

![](/images/uploads/spreadsheet/spread-clean-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=clean</kbd>と入力し「Enter」。
3.  テキストには、削除したい文字を含むセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-clean-rlt.jpg)
