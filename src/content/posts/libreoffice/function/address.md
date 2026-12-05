---
title: "ADDRESS｜指定した行・列番号に対応するセルのアドレスを取得"
slug: "address"
permalink: "/libreoffice/function/address/"
pubDate: "2010-10-02T08:05:13+09:00"
updatedDate: "2021-10-17T18:57:08+09:00"
firstImage: "/images/uploads/calc/calc-address-qes.jpg"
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
  title: "ADDRESS｜指定した行・列番号に対応するセルの番地を文字列で表す【LibreOffice,OpenOffice】"
  keywords: "ADDRESS,列番号,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
---

## 構文

### 数値で指定したセル参照を文字列で返します

数値で指定された行番号と列番号から、セルのアドレス (参照) をテキストとして返します。絶対参照 ($A$1)、相対参照 (A1)、混在形式 (A$1 や $A1) のいずれにするかを指定できます。また、シート名も指定できます。

#### ADDRESS(行; 列; 種類; A1; “シート”)

-   行：セルの行番号。
-   列：セルの列番号。
-   種類：どの参照を使用するか指定。
    1.  絶対参照($A$1)
    2.  行が絶対参照、列が相対参照(A$1）
    3.  行が相対参照、列が絶対参照($A1）
    4.  相対参照(A1)
-   A1：参照スタイル。
    -   0またはFALSEの場合は、R1C1スタイル。
    -   他の値または省略の場合、A1スタイル。
-   シートは、シートの名前を表します。二重引用符で囲む。

## 問題

![](/images/uploads/calc/calc-address-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlseVk4UUZUNFZKeTg/view?usp=sharing&resourcekey=0-Zw2XDO0FER4jn1r8IMJDEA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

8行2列にあるセル「B8」の番地を文字列で表す。

## 回答

![](/images/uploads/calc/calc-address-wzd.jpg)

1.  セル「B3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「ADDRESS」を選択。
4.  行には、セルB8なので<kbd>8</kbd>と入力。
5.  列には、セルB8なので<kbd>2</kbd>と入力。
6.  種類には、ここでは絶対参照である<kbd>1</kbd>と入力。
7.  A1には、A1指定なので<kbd>1</kbd>と入力。
8.  シートは、省略し「OK」。

補足：その他は、種類/A1/シートなどを適宜変更する。

## 結果

![](/images/uploads/calc/calc-address-rlt.jpg)</span>
