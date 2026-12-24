---
title: 'CHOOSE｜リストの中から特定の値を取り出す'
slug: 'choose-excel'
permalink: '/msoffice/function-excel/choose-excel/'
pubDate: '2015-06-11T09:00:22+09:00'
updatedDate: '2021-10-17T20:33:29+09:00'
firstImage: '/images/uploads/excel/excel-choose-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '検索・行列｜excel'
    slug: 'procession-excel'
seo:
  title: 'CHOOSE｜リストの中から特定の値を取り出す【EXCEL】'
  keywords: 'CHOOSE,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### インデックスを使って、引数のリストから値を返します。

#### CHOOSE(インデックス, 値1, \[値2\], ...)

- インデックス：どの値引数が選択されるかを指定します。
- 値1：1 ～ 254 個の値引数を指定します。
- \[値2\]：リスト内の追加の値です。

## 問題

![](/images/uploads/excel/excel-choose-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsM01UN2xIX1JaRjA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0--XXAEFIH1klkAH0ntmIsSw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

商品リストの4行目に対応する商品名を取り出す。

## 回答

![](/images/uploads/excel/excel-choose-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索・行列」、関数「CHOOSE」を選択し「OK」。
4.  インデックスには、指定した番号のあるセル<kbd>B9</kbd>と入力。
5.  値1には、1番目の商品のあるセル<kbd>C3</kbd>と入力。
6.  値2には、2番目の商品のあるセル<kbd>C4</kbd>と入力。
7.  値3には、3番目の商品のあるセル<kbd>C5</kbd>と入力。
8.  値4には、4番目の商品のあるセル<kbd>C6</kbd>と入力。
9.  値5には、5番目の商品のあるセル<kbd>C7</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-choose-rlt.jpg)
