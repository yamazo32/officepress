---
title: 'INDEX｜行・列番号を指定しデータを取り出す'
slug: 'index-spread'
permalink: '/googledocs/function-spread/index-spread/'
pubDate: '2014-11-26T09:00:04+09:00'
updatedDate: '2018-04-04T19:32:07+09:00'
firstImage: '/images/uploads/spreadsheet/spread-index-qes.jpg'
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
  title: 'INDEX｜行・列番号を指定しデータを取り出す【スプレッドシート,GoogleDocs】'
  keywords: 'INDEX,行・列のオフセット,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 行と列のオフセットで指定したセルのコンテンツを返します。

#### INDEX(参照, 行, 列, \[範囲\])

- 参照：オフセットされるセルの配列です。
- 行：オフセット行数です。
- 列：オフセット列数です。
- \[範囲\]：Google スプレッドシートの現バージョンでは無視されます。（デフォルトは 1）

## 問題

![](/images/uploads/spreadsheet/spread-index-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1UN9c-byVt-i98ZfVmd34XekvR-E-PJbGh5IzER_pef0/edit?usp=sharing)】</span>

行・列を指定し、商品管理表からデータを取り出す。

## 回答

![](/images/uploads/spreadsheet/spread-index-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  <kbd>\=index</kbd>と入力し「Enter」。
3.  参照には、データが含まれるセル範囲<kbd>B3:D7</kbd>と入力。
4.  行には、行番号を指定しているセル<kbd>D9</kbd>と入力。
5.  列には、列番号を指定しているセル<kbd>D10</kbd>と入力。
6.  範囲は、省略し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-index-rlt.jpg)
