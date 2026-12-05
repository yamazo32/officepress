---
title: "IF｜論理式に応じて値を返します"
slug: "if-excel"
permalink: "/msoffice/function-excel/if-excel/"
pubDate: "2015-07-11T09:00:07+09:00"
updatedDate: "2021-10-17T20:06:41+09:00"
firstImage: "/images/uploads/excel/excel-if-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "論理｜excel"
    slug: "logic-excel"
seo:
  title: "IF｜論理式に応じて値を返します【EXCEL】"
  keywords: "IF,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
---

## 構文

### 論理式が TRUE の場合はある値を返し、FALSE の場合は別の値を返します。

#### IF(論理式, \[真の場合\], \[偽の場合\])

-   論理式：式、または論理値 TRUE か FALSE を表す式を含むセルへの参照です。
-   \[真の場合\]：論理式が TRUE の場合に返される値です。
-   \[偽の場合\]：論理式が FALSE の場合に返される値です。

## 問題

![](/images/uploads/excel/excel-if-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsWG45VU1iZzhCTE0/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-JbJ_QCwme99znT70h8w4SQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

合計点が400点以上の場合は「合格」、それ以外は「不合格」の判定をする。

## 回答

![](/images/uploads/excel/excel-if-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「IF」を選択し「OK」。
4.  論理式には、400点以上なので<kbd>I4>=400</kbd>と入力。
5.  真の場合には、<kbd>"合格"</kbd>と入力。
6.  偽の場合には、<kbd>"不合格"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-if-rlt.jpg)
