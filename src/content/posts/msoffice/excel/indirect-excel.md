---
title: 'INDIRECT｜文字列で指定したセル参照'
slug: 'indirect-excel'
permalink: '/msoffice/function-excel/indirect-excel/'
pubDate: '2015-07-13T09:00:59+09:00'
updatedDate: '2021-10-17T20:05:33+09:00'
firstImage: '/images/uploads/excel/excel-indirect-qes.jpg'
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
  title: 'INDIRECT｜文字列で指定したセル参照【EXCEL】'
  keywords: 'INDIRECT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 指定される文字列への参照を返します。

#### INDIRECT(参照文字列, \[参照形式\])

- 参照文字列：A1 形式、R1C1 形式の参照、参照として定義されている名前が入力されているセルへの参照、または文字列としてのセルへの参照を指定します。
- \[参照形式\]：参照文字列で指定されたセルに含まれるセル参照の種類を、論理値で指定します。

## 問題

![](/images/uploads/excel/excel-indirect-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsNDVEbDZ4b1VWUVE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-UnGgb1ZAtKqccfgTruh_oA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

セルC9からC11にある文字列（セル番）を参照し、そのセル番のデータを引き出す

## 回答

![](/images/uploads/excel/excel-indirect-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「INDIRECT」を選択し「OK」。
4.  セル参照の文字列には、参照文字列のあるセル<kbd>C9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-indirect-rlt.jpg)
