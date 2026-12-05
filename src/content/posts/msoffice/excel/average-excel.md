---
title: "AVERAGE｜数値の平均値"
slug: "average-excel"
permalink: "/msoffice/function-excel/average-excel/"
pubDate: "2015-06-08T09:00:51+09:00"
updatedDate: "2021-10-17T20:35:05+09:00"
firstImage: "/images/uploads/excel/excel-average-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "統計｜excel"
    slug: "statistics-excel"
seo:
  title: "AVERAGE｜数値の平均値【Excel】"
  keywords: "AVERAGE,平均値,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: true
---

## 構文

### 引数の平均値を返します。引数には、数値、名前、配列、セル参照を指定できます。

#### AVERAGE(数値1, \[数値2\], ...)

-   数値1：平均を算出する1つ目の数値、セル参照、またはセル範囲を指定します。
-   \[数値2\], ...：平均を求めるその他の数値、セル参照、またはセル範囲を指定します。引数は最大 255 個まで指定できます。

## 問題

![](/images/uploads/excel/excel-average-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsTWVDS3d5VTdEazQ/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-v0TgT8rMB2LpbWLUHfGJOg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各科目の平均値を求める。

## 回答

![](/images/uploads/excel/excel-average-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「AVERAGE」を選択し「OK」。
4.  数値1には、国語の点数のある範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-average-rlt.jpg)
<span class="text-danger">※値の引数に指定したテキストはすべて無視されます。</span>

<span class="text-danger">テキスト値を 0 として解釈するには、[AVERAGEA](/msoffice/function-excel/averagea-excel/) 関数を使用する。</span>
