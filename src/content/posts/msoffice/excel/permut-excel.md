---
title: 'PERMUT｜順列の組合せの数を求める'
slug: 'permut-excel'
permalink: '/msoffice/function-excel/permut-excel/'
pubDate: '2015-08-12T09:00:01+09:00'
updatedDate: '2021-10-17T19:48:04+09:00'
firstImage: '/images/uploads/excel/excel-permut-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '統計｜excel'
    slug: 'statistics-excel'
seo:
  title: 'PERMUT｜順列の組合せの数を求める【Excel】'
  keywords: 'PERMUT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 標本の個数から指定した個数を選択する場合の順列を返します。

#### PERMUT(標本数, 抜き取り数)

- 標本数：対象の総数を整数で指定します。
- 抜き取り数：順列計算のために選択する対象の個数を整数で指定します。

## 問題

![](/images/uploads/excel/excel-permut-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsaTNGNU9Rb0hKTFE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-zMrxrh27dvA1cFSxkQ9Igw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各総数から選択した数抜き取るときの組合せの数を求める。

## 回答

![](/images/uploads/excel/excel-permut-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「PERMUT」を選択し「OK」。
4.  標本数には、選択元となる総数がるセル<kbd>B3</kbd>と入力。
5.  抜き取り数には、抜き取る数のあるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-permut-rlt.jpg)
<span class="text-danger">※標準的な組み合わせ論関数で、通常 nPk と記述されます。</span>
