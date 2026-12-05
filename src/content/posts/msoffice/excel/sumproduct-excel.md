---
title: "SUMPRODUCT｜2つの配列の要素の積の合計"
slug: "sumproduct-excel"
permalink: "/msoffice/function-excel/sumproduct-excel/"
pubDate: "2015-09-05T09:00:42+09:00"
updatedDate: "2021-10-17T19:33:04+09:00"
firstImage: "/images/uploads/excel/excel-sumproduct-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "数学・三角｜excel"
    slug: "math-excel"
seo:
  title: "SUMPRODUCT｜2つの配列の要素の積の合計【EXCEL】"
  keywords: "SUMPRODUCT,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: 2
---

## 構文

### 引数として指定した配列の対応する要素間の積をまず計算し、さらにその和を返します。

#### SUMPRODUCT(配列1, \[配列2\], ...)

-   配列1：計算の対象となる要素を含む最初の配列引数を指定します。
-   \[配列2\]：計算の対象となる要素を含む配列引数を指定します。引数は 2 ～ 255 個まで指定できます。省略可。

## 問題

![](/images/uploads/excel/excel-sumproduct-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsa1RaMGhzTjI2cVE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-FRqRpxQ1DcXLPMIQbofEUw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

売り上げた商品の仕入原価の合計を求める。

## 回答

![](/images/uploads/excel/excel-sumproduct-wzd.jpg)

1.  セル「F9」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「SUBPRODUCT」を選択し「OK」。
4.  配列1には、販売個数のあるセル範囲<kbd>C3:C8</kbd>と入力。
5.  配列2には、金額一覧のあるセル範囲<kbd>D3:D8</kbd>と入力。
6.  配列3には、掛率一覧のあるセル範囲<kbd>E3:E8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-sumproduct-rlt.jpg)
