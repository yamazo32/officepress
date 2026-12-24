---
title: 'ISERROR｜値がエラーであるかを検証します'
slug: 'iserror-spread'
permalink: '/googledocs/function-spread/iserror-spread/'
pubDate: '2014-11-30T09:00:30+09:00'
updatedDate: '2018-04-02T19:46:45+09:00'
firstImage: '/images/uploads/spreadsheet/spread-iserror-qes.jpg'
parentCategory:
  name: 'GoogleDocs'
  slug: 'googledocs'
childCategory:
  name: 'スプレッドシート関数'
  slug: 'function-spread'
tags:
  - name: '情報｜spread'
    slug: 'information-spread'
seo:
  title: 'ISERROR｜値がエラーであるかを検証します【スプレッドシート,GoogleDocs】'
  keywords: 'ISERROR,値がエラー,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 値がエラーであるかどうかを検証します。

#### ISERROR(値)

- 値：エラー タイプであるかを検証する値を指定します。

## 問題

![](/images/uploads/spreadsheet/spread-iserror-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1LpObSp4t4Bnhis_4BXks19O_3uMofLt9O-CTghmFVvg/edit?usp=sharing)】</span>

各セルの値が、エラーかどうかを調べる。

## 回答

![](/images/uploads/spreadsheet/spread-iserror-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  <kbd>\=iserror</kbd>と入力し「Enter」。
3.  値には、調べる対象となるセル<kbd>D3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-iserror-rlt.jpg)
<span class="text-danger">※通常、IF 関数と組み合わせて条件文で使用されます。</span>
