---
title: 'AVERAGEA｜空白セル以外の値の平均値'
slug: 'averagea-excel'
permalink: '/msoffice/function-excel/averagea-excel/'
pubDate: '2015-06-07T09:00:34+09:00'
updatedDate: '2021-10-17T20:35:34+09:00'
firstImage: '/images/uploads/excel/excel-averagea-qes.jpg'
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
  title: 'AVERAGEA｜空白セル以外の平均値【EXCEL】'
  keywords: 'AVERAGEA,平均値,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 引数の平均値を返します。引数の文字列及び FALSE は 0 、TRUE は 1 とみなします。引数には、数値、名前、配列、参照を含むことができます。

#### AVERAGEA(値1、\[値2\], ...)

- 値1：平均を算出する1つ目の数値、セル参照、またはセル範囲を指定します。
- \[値2\], ...：平均を求めるその他の数値、セル参照、またはセル範囲を指定します。引数は最大 255 個まで指定できます。

## 問題

![](/images/uploads/excel/excel-averagea-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsNEFCYWxZWXZXdnc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-JsCu3fiYavtJ-NdmHu739g&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各科目の平均値を求める。

## 回答

![](/images/uploads/excel/excel-averagea-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「AVERAGEA」を選択し「OK」。
4.  値1には、国語の点数のある範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-averagea-rlt.jpg)
<span class="text-danger">※値の引数に指定したテキストはすべて 0 と解釈され、計算に使用されます。</span>

<span class="text-danger">テキスト値を無視するには、[AVERAGE](/msoffice/function-excel/average-excel/) 関数を使用してください。</span>
