---
title: 'COUNTA｜空白でないセルの個数'
slug: 'counta-excel'
permalink: '/msoffice/function-excel/counta-excel/'
pubDate: '2015-06-17T09:00:04+09:00'
updatedDate: '2021-10-17T20:30:48+09:00'
firstImage: '/images/uploads/excel/excel-counta-qes.jpg'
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
  title: 'COUNTA｜空白でないセルの個数【EXCEL】'
  keywords: 'COUNTA,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 範囲内の空白ではないセルの個数を返します。

#### COUNTA(値1, \[値2\], ...)

- 値1：計算対象として含める値を表す 1 つ目の引数。
- \[値2\], ...：計算対象として含める値を表す追加の引数。引数は、最大 255 個まで指定できます。

## 問題

![](/images/uploads/excel/excel-counta-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlseTRmU20wQi13YjA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-4XCaDjKny_GcbaMTn68erQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

商品を仕入れた業者の数を求める。

## 回答

![](/images/uploads/excel/excel-counta-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「COUNTA」を選択し「OK」。
4.  値1には、数える値が含まれるセル範囲<kbd>C3:C9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-counta-rlt.jpg)

<span class="text-danger">※COUNTA は数値以外も含むため、テキストなどもカウントされます。</span>
