---
title: 'ISBLANK｜参照セルが空白であるかを検証'
slug: 'isblank-excel'
permalink: '/msoffice/function-excel/isblank-excel/'
pubDate: '2015-07-15T09:00:35+09:00'
updatedDate: '2021-10-17T20:04:12+09:00'
firstImage: '/images/uploads/excel/excel-isblank-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '情報｜excel'
    slug: 'information-excel'
seo:
  title: 'ISBLANK｜参照セルが空白であるかを検証【EXCEL】'
  keywords: 'ISBLANK,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 参照セルが空白であるかどうかを検証します。

#### ISBLANK(テストの対象)

- テストの対象：空白を判定するセルへの参照です。

## 問題

![](/images/uploads/excel/excel-isblank-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsS24yVUtlYk9ySXc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-RL4d4Kk1lRbRGNxN7BI5OA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各セルに、値があるかどうかを調べる。(空白の場合、Trueを返す)

## 回答

![](/images/uploads/excel/excel-isblank-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「情報」、関数「ISBLANK」を選択し「OK」。
4.  テストの対象には、値の有無を調べるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-isblank-rlt.jpg)
<span class="text-danger">※通常、[IF](/msoffice/function-excel/if-excel/) 関数と組み合わせて条件文で使用されます。</span>
