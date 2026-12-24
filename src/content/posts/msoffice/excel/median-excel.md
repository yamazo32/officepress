---
title: 'MEDIAN｜データ範囲における数値の中央値'
slug: 'median-excel'
permalink: '/msoffice/function-excel/median-excel/'
pubDate: '2015-07-31T09:00:22+09:00'
updatedDate: '2021-10-17T19:55:20+09:00'
firstImage: '/images/uploads/excel/excel-median-qes.jpg'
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
  title: 'MEDIAN｜データ範囲における数値の中央値【Excel】'
  keywords: 'MEDIAN,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 引数リストに含まれる数値の中央値を返します。

#### MEDIAN(数値 1, \[数値 2\], ...)

- 値1：中央値の計算対象となる最初の値または範囲です。
- \[値2\], ...：中央値の計算対象となる追加の値または範囲です。最大255個まで指定できます。

## 問題

![](/images/uploads/excel/excel-median-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsS2RwRnFoQmhqTDg/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-WXqV4D2bQntCUX8qgy6csQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各教科の点数の中央値を求める。

## 回答

![](/images/uploads/excel/excel-median-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「MEDIAN」を選択し「OK」。
4.  値1には、国語のデータのあるセル範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-median-rlt.jpg)
<span class="text-danger">※データセットに奇数個の値が含まれる場合に中央の値を返します。</span>

<span class="text-danger">値の引数に偶数個の値が含まれる場合は、2 つの中央値の平均を返します。</span>
