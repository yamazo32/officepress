---
title: "SUMIF｜条件に一致するセルの合計"
slug: "sumif-excel"
permalink: "/msoffice/function-excel/sumif-excel/"
pubDate: "2015-09-04T09:00:21+09:00"
updatedDate: "2021-10-17T19:33:37+09:00"
firstImage: "/images/uploads/excel/excel-sumif-qes.jpg"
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
  title: "SUMIF｜条件に一致するセルの合計【Excel】"
  keywords: "SUMIF,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: 1
---

## 構文

### 範囲内で条件に一致するセルの合計を返します

#### SUMIF(範囲, 検索条件, \[合計範囲\])

-   範囲：条件によって評価するセル範囲を指定。
-   検索条件：条件が指定されているセル。数値、式、セル範囲、文字列、または関数で指定。
    -   文字列条件や論理記号または数学記号を含む条件は、二重引用符 (**“**) で囲む必要。条件が数値の場合、二重引用符は不要。
    -   \[条件に文字列が含まれる場合\]　ワイルドカードを使用して文字列の一部のみを含むデータを検索することもでき、例えば「〇〇県」といったように最後に「県」のつくものを条件とする場合、「？？県」や「＊県」で検索。ただし、「？」は任意の一文字、「＊」任意の文字列。
    -    \[条件に数値が含まれる場合\]　数値を指定すると、範囲内の各セルについて条件と等しいかどうかが検証されます。また、=、>、>=、<、<= のいずれかの演算子を先頭に付けた数値を指定できます。これらの演算子を付けた数値を指定した場合、それぞれ、範囲セルが条件の値と等しいか、条件の値より大きいか、条件の値以上か、条件の値より小さいか、条件の値以下かが検証されます。
-   \[合計範囲\]：(省略可)合計する範囲です。指定されていない場合は、範囲の値を合計します。

## 問題

![](/images/uploads/excel/excel-sumif-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsQnBSd3pta0d0OGM/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-0BO0mlzpywElkOspPkY2ag&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

売り上げたステテコの合計を求める。

## 回答

![](/images/uploads/excel/excel-sumif-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「SUMIF」を選択し「OK」。
4.  範囲には、条件と比較するデータのあるセル範囲<kbd>C3:C10</kbd>と入力。
5.  検索条件には、<kbd>"ステテコ"</kbd>と入力するか、又は<kbd>B11</kbd>と入力。
6.  合計範囲には、価格のデータがるセル範囲<kbd>D3:D10</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-sumif-rlt.jpg)
