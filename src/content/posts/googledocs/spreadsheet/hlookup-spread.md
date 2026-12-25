---
title: 'HLOOKUP｜検索条件に対応する値を返す（横方向）'
slug: 'hlookup-spread'
permalink: '/googledocs/function-spread/hlookup-spread/'
pubDate: '2014-11-23T09:00:43+09:00'
updatedDate: '2018-04-04T19:02:07+09:00'
firstImage: '/images/uploads/spreadsheet/spread-hlookup-qes.jpg'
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
  title: 'HLOOKUP｜検索条件に対応する値を返す（横方向）【スプレッドシート,GoogleDocs】'
  keywords: 'HLOOKUP,水平方向の検索,spreadsheet,googledocs,スプレッドシート,グーグルドック'
recommend: false
---

## 構文

### 水平方向の検索です。範囲の 1 行目で指定したキーを検索し、同じ列内にある指定したセルの値を返します。

#### HLOOKUP(検索キー, 範囲, 番号, \[並べ替え済み\])

- 検索キー：検索する値です（42、"猫"、I24 など）。
- 範囲：検索対象の範囲です。範囲の先頭行で検索キーで指定したキーを検索します。
- 番号：値を返す行の番号です。範囲の先頭行を 1 とします。
- \[並べ替え済み\]：検索する行（指定した範囲の先頭行）が並べ替え済みであるかを指定します。 （デフォルトは TRUE）

## 問題

![](/images/uploads/spreadsheet/spread-hlookup-qes.jpg) <span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/1ij2gytWuHhOk_jbzMPHBLPH3tyOlAL5mwGnWzG6ix-w/edit?usp=sharing)】</span>

成績表から、5行目（阿部友美）の各項目の値を引き出す。

## 回答

![](/images/uploads/spreadsheet/spread-hlookup-wzd.jpg)

1.  セル「B11」を選択状態にする。
2.  <kbd>\=hlookup</kbd>と入力し「Enter」。
3.  検索キーには、検索する値のあるセル<kbd>B10</kbd>と入力。
4.  範囲には、データのセル範囲<kbd>$B$3:$I$8</kbd>と入力。
5.  番号には、値を返す行番号<kbd>5</kbd>と入力。
6.  並べ替え済みには、並べ替えを行っていないので<kbd>false</kbd>と入力し「Enter」。

※オートフィルを利用するので、範囲部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/spreadsheet/spread-hlookup-rlt.jpg)
