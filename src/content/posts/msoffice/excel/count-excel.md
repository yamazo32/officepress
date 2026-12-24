---
title: 'COUNT｜範囲内の数値の個数'
slug: 'count-excel'
permalink: '/msoffice/function-excel/count-excel/'
pubDate: '2015-06-20T09:00:17+09:00'
updatedDate: '2021-10-17T20:28:43+09:00'
firstImage: '/images/uploads/excel/excel-count-qes.jpg'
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
  title: 'COUNT｜範囲内の数値の個数【EXCEL】'
  keywords: 'COUNT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 範囲内の数値が含まれるセルの個数を返します。

#### COUNT(値 1, \[値 2\], ...)

- 値1：数値の個数を調べる 1 つ目の項目、セル参照、またはセル範囲。
- \[値2\], ...：数値の個数を調べる追加の項目、セル参照、またはセル範囲。 引数は最大 255 個まで指定できます。

## 問題

![](/images/uploads/excel/excel-count-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsVHJiN2l5cWlDMmM/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-MMdSeo4x7vRitzhLvXPahg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

商品を仕入れた業者の数を求める。

## 回答

![](/images/uploads/excel/excel-count-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「COUNT」を選択し「OK」。
4.  値1には、数える数値が含まれるセル範囲<kbd>C3:C9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-count-rlt.jpg)

<span class="text-danger">※COUNT 関数は数値のみをカウントしテキスト値は無視されます。</span>
