---
title: "COUNTIF｜範囲内の条件に一致する要素の個数"
slug: "countif"
permalink: "/libreoffice/function/countif/"
pubDate: "2010-10-18T09:00:31+09:00"
updatedDate: "2021-10-17T18:45:27+09:00"
firstImage: "/images/uploads/calc/calc-countif-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "数学｜calc"
    slug: "math-calc"
seo:
  title: "COUNTIF｜範囲内の条件に一致する要素の個数【LibreOffice,OpenOffice】"
  keywords: "COUNTIF,条件に合う値の数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
---

## 構文

### 範囲内で条件に合うデータの個数を返します。

#### COUNTIF(範囲; 条件)

-   範囲：データが含まれるセル範囲。
-   条件：範囲内の個数を数える条件が指定されているセル。数値、式、セル参照、または文字列で指定。
    -   文字列条件や論理記号または数学記号を含む条件は、二重引用符 (**“**) で囲む必要。条件が数値の場合、二重引用符は不要。
    -   \[条件に文字列が含まれる場合\]　ワイルドカードを使用して文字列の一部のみを含むデータを検索することもでき、例えば「〇〇県」といったように最後に「県」のつくものを条件とする場合、「？？県」や「＊県」で検索。ただし、「？」は任意の一文字、「＊」任意の文字列。
    -    \[条件に数値が含まれる場合\]　数値を指定すると、範囲内の各セルについて条件と等しいかどうかが検証されます。また、=、>、>=、<、<= のいずれかの演算子を先頭に付けた数値を指定できます。これらの演算子を付けた数値を指定した場合、それぞれ、範囲セルが条件の値と等しいか、条件の値より大きいか、条件の値以上か、条件の値より小さいか、条件の値以下かが検証されます。

## 問題

![](/images/uploads/calc/calc-countif-qes.jpg)

【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsbkd0b29NcTJCWmc/view?usp=sharing&resourcekey=0-o7Kq0QMHb6sRynAMiLrIqQ)】<span style="color: #dc3545; font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

仕入額が10000円以上の業者の数を求める。

## 回答

![](/images/uploads/calc/calc-countif-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「COUNTIF」を選択し「次へ」。
4.  範囲には、仕入金額が含まれるセル<kbd>C3:C9</kbd>を入力。
5.  条件には、仕入額が10000円以上であるから<kbd>">10000"</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-countif-rlt.jpg) <span style="color: #dc3545;">※COUNTIF 関数は、1 つの条件に基づいてのみカウントできます。</span> <span style="color: #dc3545;">複数の条件を使用するには、[DCOUNT](https://officepress.net/libreoffice/function/dcount.html) / [DCOUNTA](https://officepress.net/libreoffice/function/dcounta.html) を使用</span></span>
