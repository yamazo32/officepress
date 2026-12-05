---
title: "MATCH｜検索値に対する位置を求める"
slug: "match"
permalink: "/libreoffice/function/match/"
pubDate: "2010-11-26T09:00:52+09:00"
updatedDate: "2021-10-17T18:24:27+09:00"
firstImage: "/images/uploads/calc/calc-match-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "表｜calc"
    slug: "table-calc"
seo:
  title: "MATCH｜検索値に対する位置（行/列）を求める【LibreOffice,OpenOffice】"
  keywords: "MATCH,検索値に対する位置（行/列）,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: true
---

## 構文

### 値を比較して範囲内の位置を表す数値を返します

#### MATCH(検索基準; 検査範囲; タイプ)

-   検索基準：比較に使用する値。
-   検査範囲：検査の対象となるセル範囲。ルックアップ行列は、単一行、単一列、または単一行や単一列の一部の場合があります。
-   タイプ：1、0、または-1のいずれかの値を指定し、検査範囲の中で検査値を探す方法を指定します。タイプ=0 の場合、完全一致だけが検出されます。検索条件が複数回検出された場合、関数は最初に一致した値のインデックスを返します。

## 問題

![](/images/uploads/calc/calc-match-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsdFZMYnZCWUhqMEU/view?usp=sharing&resourcekey=0-alaSyxFL6ae702pkobLCRw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

商品名「ステテコ」の行番号を求める。

## 回答

![](/images/uploads/calc/calc-match-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「MATCH」を選択。
4.  検索基準には、商品名"ステテコ"のあるセル<kbd>C10</kbd>と入力。
5.  検査範囲には、商品名が含まれる列<kbd>C3:C7</kbd>と入力。
6.  タイプには、完全一致の<kbd>0</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-match-rlt.jpg)
