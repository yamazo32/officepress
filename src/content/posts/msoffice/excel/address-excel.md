---
title: "ADDRESS｜指定した行・列番号に対応するセルのアドレスを取得"
slug: "address-excel"
permalink: "/msoffice/function-excel/address-excel/"
pubDate: "2015-06-04T09:00:23+09:00"
updatedDate: "2021-10-17T20:36:48+09:00"
firstImage: "/images/uploads/excel/excel-address-qes.jpg"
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
  title: "ADDRESS｜指定した行・列番号に対応するセルのアドレスを取得【Excel】"
  keywords: "ADDRESS,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
---

## 構文

### 指定したセルの参照を文字列の形式で返します。

#### ADDRESS(行番号, 列番号, \[参照の種類\], \[参照形式\], \[シート名\])

-   行番号：セル参照に使用する行番号を指定する数値。
-   列番号：セル参照に使用する列番号を指定する数値。
-   \[参照の種類\]：返される参照の種類を指定する数値。
    1.  行と列の絶対参照である場合
    2.  行の絶対参照で列の相対参照である場合
    3.  行の相対参照で列の絶対参照である場合
    4.  行と列の相対参照である場合
-   \[参照形式\]：A1 か R1C1 の参照形式を指定する論理値です。
    -   A1の場合は、「true」（デフォルト）
    -   R1C1の場合は、「false」
-   \[シート名\]：外部参照として使用するワークシートの名前を指定する文字列値です。

※\[引数\]は、引数を省略可。

## 問題

![](/images/uploads/excel/excel-address-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsbm1TV19ib3VKVTg/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-GOXZGGaTNvvgETO8tEGgXw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

8行2列にあるセル「B8」のアドレスを文字列で表す。

## 回答

![](/images/uploads/excel/excel-address-wzd.jpg)

1.  セル「B3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索・行列」、関数「ADDRESS」を選択し「OK」。
4.  行番号には、セルB8を参照するので<kbd>8</kbd>と入力。
5.  列番号には、セルB8を参照するので<kbd>2</kbd>と入力。
6.  参照の種類には、絶対参照するので<kbd>1</kbd>と入力。
7.  参照形式には、A1表記なので<kbd>true</kbd>と入力。
8.  シート名は、省略し「OK」。

補足：その他は、参照の種類/参照形式/シート名などを適宜変更する。

## 結果

![](/images/uploads/excel/excel-address-rlt.jpg)
