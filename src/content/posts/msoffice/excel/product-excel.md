---
title: 'PRODUCT｜指定した数値の積'
slug: 'product-excel'
permalink: '/msoffice/function-excel/product-excel/'
pubDate: '2015-08-15T09:00:19+09:00'
updatedDate: '2021-10-17T19:46:20+09:00'
firstImage: '/images/uploads/excel/excel-product-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '数学・三角｜excel'
    slug: 'math-excel'
seo:
  title: 'PRODUCT｜指定した数値の積【Excel】'
  keywords: 'PRODUCT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 引数として指定されたすべての数値を積算し、その積を返します。

#### PRODUCT(数値1, \[数値2\], ...)

- 因数1：積を計算する最初の数値または範囲を指定します。
- \[因数2\] ... 因数30：積を計算する 2 番目以降の数値または範囲を指定します 。引数は 1 ～ 255 個まで指定できます。

## 問題

![](/images/uploads/excel/excel-product-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlseEMxb3FUcHRpNkU/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-nzt2WNIwyFT92pilZ7kHnw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

3つの数値の積を求める。

## 回答

![](/images/uploads/excel/excel-product-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「PRODUCT」を選択し「OK」。
4.  因数1には、積を求めるセル範囲<kbd>B3:D3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-product-rlt.jpg)
<span class="text-danger">※各因数には数値または範囲を指定でき、範囲を指定する場合、空白のセルは無視されます。</span>
