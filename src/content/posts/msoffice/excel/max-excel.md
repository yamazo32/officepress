---
title: 'MAX｜データ範囲における数値の最大値'
slug: 'max-excel'
permalink: '/msoffice/function-excel/max-excel/'
pubDate: '2015-07-30T09:00:05+09:00'
updatedDate: '2021-10-17T19:55:45+09:00'
firstImage: '/images/uploads/excel/excel-max-qes.jpg'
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
  title: 'MAX｜データ範囲における数値の最大値【Excel】'
  keywords: 'MAX,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 一連の引数のうち、最大の数値を返します。

#### MAX(数値 1, \[数値 2\], ...)

- 値1：最大値を見つける対象となる最初の値または範囲です。
- \[値2\], ...： 最大値を見つける対象となる追加の値または範囲です。最大255個まで指定できます。

## 問題

![](/images/uploads/excel/excel-max-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsTkFhdWI2NXRPNTg/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-e5L8t97PxiYS-ADxQaefHw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

テスト結果から各教科の最高点（最大値）を求める。

## 回答

![](/images/uploads/excel/excel-max-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「MAX」を選択し「OK」。
4.  値1には、国語の点数があるセル範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-max-rlt.jpg)
