---
title: 'LOOKUP｜範囲から値を検索します'
slug: 'lookup-spread'
permalink: '/googledocs/function-spread/lookup-spread/'
pubDate: '2014-12-10T09:00:42+09:00'
updatedDate: '2018-04-04T20:02:38+09:00'
firstImage: '/images/uploads/spreadsheet/spread-lookup-qes.jpg'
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
  title: 'LOOKUP｜値を検索します【スプレッドシート,GoogleDocs】'
  keywords: 'LOOKUP,検索,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 行または列でキーを検索し、検索行または検索列と同じ位置にある結果の範囲に含まれるセルの値を返します。

#### LOOKUP(検索キー, 検索範囲|検索結果配列, \[結果範囲\])

- 検索キー：検索する値です（42、"猫"、I24 など）。
- 検索範囲|検索結果配列：検索対象の範囲です。範囲の先頭行で検索キーで指定したキーを検索します。
- \[結果範囲\]：結果を返す行の範囲です。

## 問題

![](/images/uploads/spreadsheet/spread-lookup-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1mDjFYZtWStgb4hXRxvxYiomX9nvATXGNgWCfcdrC9TA/edit?usp=sharing)】</span>

商品管理表のIDに対する商品名と価格を求める。

## 回答

![](/images/uploads/spreadsheet/spread-lookup-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  <kbd>\=lookup</kbd>と入力し「Enter」。
3.  検索キーには、検索する値のあるセル<kbd>$B$10</kbd>と入力。
4.  検索範囲には、データのるセル範囲<kbd>$B$3:$I$7</kbd>と入力。
5.  結果範囲には、結果を返すセル範囲<kbd>C3:C7</kbd>と入力し「Enter」。

※オートフィルを利用するため、検索範囲の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/spreadsheet/spread-lookup-rlt.jpg)
