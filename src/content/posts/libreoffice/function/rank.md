---
title: "RANK｜データの中の順位"
slug: "rank"
permalink: "/libreoffice/function/rank/"
pubDate: "2010-12-18T09:00:45+09:00"
updatedDate: "2021-10-17T18:13:28+09:00"
firstImage: "/images/uploads/calc/calc-rank-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "統計｜calc"
    slug: "statistics-calc"
seo:
  title: "RANK｜データの中の順位【LibreOffice,OpenOffice】"
  keywords: "RANK,データの中の順位,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: true
---

## 構文

### データ範囲内で、特定の値の順位を返します。

#### RANK(値, データ, タイプ)

-   値：順位を特定する値です。
-   データ：データが入力されているセル範囲。
-   タイプ：0を指定するか省略すると降順。0以外の値を指定すると昇順。

## 問題

![](/images/uploads/calc/calc-rank-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsQVBVZkZ5dkJkZ3c/view?usp=sharing&resourcekey=0-RD8lRGHvtjuWcOdX_zCc0A)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

鈴木一郎さんの全科目の順位を求める。

## 回答

![](/images/uploads/calc/calc-rank-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「RANK」を選択。
4.  値には、鈴木さんの国語の点数データがあるセル<kbd>D4</kbd>と入力。
5.  データには、全体の国語の点数テータがあるセル範囲<kbd>D4:D8</kbd>と入力。
6.  タイプには、大きい方からの順位を求めいたので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-rank-rlt.jpg)
