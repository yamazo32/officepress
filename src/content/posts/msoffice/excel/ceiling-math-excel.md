---
title: "CEILING.MATH｜数値を最も近い基準値の倍数に切り上げ"
slug: "ceiling-math-excel"
permalink: "/msoffice/function-excel/ceiling-math-excel/"
pubDate: "2015-06-09T09:00:50+09:00"
updatedDate: "2021-10-17T20:34:34+09:00"
firstImage: "/images/uploads/excel/excel-ceilingmath-qes.jpg"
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
  title: "CEILING.MATH｜数値を最も近い基準値の倍数に切り上げます【EXCEL】"
  keywords: "CEILING.MATH,切り上げ,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: true
---

## 構文

### 数値を最も近い整数、または最も近い基準値の倍数に切り上げます。

#### CEILING.MATH(数値, \[基準値\], \[モード\])

-   数値：数値は、9.99E+307 未満でかつ -2.229E-308 より大きくなければなりません。
-   \[基準値\]：切り捨てる倍数の数値を指定します。
-   \[モード\]：負の数値の場合は、0 に近い値または 0 から離れた値のどちらに値を丸めるかを制御します。

## 問題

![](/images/uploads/excel/excel-ceilingmath-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsYlBPNURKSy03V0k/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-B7amoqBo18g3LSpISxxkow&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

勤務の実働開始時間を求める。

## 回答

![](/images/uploads/excel/excel-ceilingmath-wzd.jpg)

1.  セル「E4」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学・三角」、関数「CEILING.MATH」を選択し「OK」。
4.  数値には、実際の出社時間であるセル<kbd>C4</kbd>と入力。
5.  基準値には、切り上げる基準値のあるセル<kbd>D4</kbd>と入力し「OK」。
6.  モードは、省略し「OK」。

## 結果

![](/images/uploads/excel/excel-ceilingmath-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定が必要な場合があります。</span>
