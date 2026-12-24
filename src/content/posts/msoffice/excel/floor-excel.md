---
title: 'FLOOR.MATH｜数値を最も近い整数の倍数に切り捨てます'
slug: 'floor-excel'
permalink: '/msoffice/function-excel/floor-excel/'
pubDate: '2015-07-07T09:00:32+09:00'
updatedDate: '2021-10-17T20:14:10+09:00'
firstImage: '/images/uploads/excel/excel-floormath-qes.jpg'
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
  title: 'FLOOR.MATH｜数値を最も近い整数の倍数に切り捨てます【EXCEL】'
  keywords: 'FLOOR.MATH,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 指定された基準値の倍数のうち、最も近い値に数値を切り捨てます。

#### FLOOR.MATH(数値, 基準値, \[モード\])

- 数値：切り捨ての対象となる数値を指定します。
- 基準値：倍数の基準となる数値を指定します。
- \[モード\]：負の数値を、0 に向かう方向または 0 とは逆の方向に丸めます。

## 問題

![](/images/uploads/excel/excel-floormath-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsQ09sTmJTZ0pMVE0/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-CwfEtbyK0b6SbBL0tCDqdg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

勤務の実働終了時間を求める。

## 回答

![](/images/uploads/excel/excel-floormath-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「FLOOR.MATH」を選択し「OK」。
4.  数値には、実際の終了時間であるセル<kbd>C3</kbd>と入力。
5.  基準値には、切り捨てる基準値のあるセル<kbd>D3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-floormath-rlt.jpg)
