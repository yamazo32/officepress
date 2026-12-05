---
title: "MATCH｜検索値に対する位置を求める"
slug: "match-excel"
permalink: "/msoffice/function-excel/match-excel/"
pubDate: "2015-07-29T09:00:59+09:00"
updatedDate: "2021-10-17T19:56:07+09:00"
firstImage: "/images/uploads/excel/excel-match-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "検索・行列｜excel"
    slug: "procession-excel"
seo:
  title: "MATCH｜検索値に対する位置を求める【Excel】"
  keywords: "MATCH,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: 4
---

## 構文

### セルの範囲内で指定された項目を検索し、範囲内のその項目の相対的な位置を返します。

#### MATCH(検査値, 検査範囲, \[照合の型\])

-   検査値：検査範囲の中で検索する値を指定します。
-   検査範囲：検索するセルの範囲を指定します。
-   \[照合の型\]：1、0、1 の数値のいずれかを指定します。（デフォルトは 1）
    -   1 を指定すると、範囲が昇順で並べ替えられていると想定し、検査値以下の最も大きい値を返します。
    -   0 は完全一致を示し、範囲が並べ替えられていない場合に必須の値です。
    -   \-1 を指定すると、範囲が降順で並べ替えられていると想定し、検査値以上の最も小さい値を返します。

## 問題

![](/images/uploads/excel/excel-match-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsb2NuNXlkX3dBYkE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-0rSQw0KtGmri8wTeTfgIhg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

商品名「ステテコ」の行番号を求める。

## 回答

![](/images/uploads/excel/excel-match-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「MATCH」を選択し「OK」。
4.  検索キーには、商品名"ステテコ"のあるセル<kbd>C10</kbd>と入力。
5.  範囲には、商品名が含まれる列<kbd>C3:C7</kbd>と入力。
6.  検索の種類には、完全一致の<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-match-rlt.jpg)
