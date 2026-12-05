---
title: "CELL｜セルに関する情報を取得"
slug: "cell"
permalink: "/libreoffice/function/cell/"
pubDate: "2010-10-08T08:00:16+09:00"
updatedDate: "2021-10-17T18:54:36+09:00"
firstImage: "/images/uploads/calc/calc-cell-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "情報｜calc"
    slug: "information-calc"
seo:
  title: "CELL｜セルに関する情報を取得【LibreOffice,OpenOffice】"
  keywords: "CELL,セル情報,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
---

## 構文

### セルの書式設定、位置、内容に関する情報を返します

#### CELL(“検査の種類“; 参照)

-   検査の種類：調べたいセル情報の種類を表す文字列値を指定。
-   参照：調べるセルを指定。
    -   COL – 参照列の番号を数で返します。
    -   ROW – 参照行の番号を返します。
    -   SHEET – 参照シートの番号を返します。
    -   ADDRESS – 参照セルの絶対参照を返します。
    -   FILENAME – 参照セルのファイル名と表名を返します。
    -   COORD – Lotus(TM)表記でセルの完全な参照を返します。
    -   CONTENTS – 参照セルの内容を書式なしで返します。
    -   TYPE – セル内容の種類を返します。
    -   WIDTH – 参照列の幅を返します。標準フォントの標準サイズで入力できるゼロ (0) の数で幅を表します。
    -   PREFIX – 参照セルの文字配置の種類を返します。
    -   PROTECT – セルが保護されているかどうかを返します。
    -   FORMAT – 数の書式が付いた文字列を返します。
    -   COLOR – 負の数が色付きに設定されている場合は 1、それ以外は 0 を返します。
    -   PARENTHESES – 書式コードに左かっこ ( が含まれている場合は 1、それ以外は 0 を返します。

## 問題

![](/images/uploads/calc/calc-cell-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsemNaS0I0MmlEQjQ/view?usp=sharing&resourcekey=0-PZIz3vk4_YR0RDharR0GXA)】
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

セル「E2」の書式・位置・内容などの情報を検査する。

## 回答

![](/images/uploads/calc/calc-cell-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「情報」、関数「CELL」を選択。
4.  検査の種類には、調べたもの、ここでは<kbd>"col"</kbd>を入力。
5.  参照には、検査をするセル<kbd>E2</kbd>を入力し「OK」。

<span class="text-danger">※複数のセルを選択した場合は、左上隅のセルの情報を返します。</span>

## 結果

![](/images/uploads/calc/calc-cell-rlt.jpg)</span>
