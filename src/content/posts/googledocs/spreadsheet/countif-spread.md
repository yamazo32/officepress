---
title: "COUNTIF｜範囲内の条件に一致する要素の個数"
slug: "countif-spread"
permalink: "/googledocs/function-spread/countif-spread/"
pubDate: "2014-11-04T09:00:36+09:00"
updatedDate: "2018-04-11T10:12:42+09:00"
firstImage: "/images/uploads/spreadsheet/spread-countif-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "数学｜spread"
    slug: "math-spread"
seo:
  title: "COUNTIF｜範囲内の条件に一致する要素の個数【スプレッドシート,GoogleDocs】"
  keywords: "COUNTIF,要素の個数,spreadsheet,googledocs,スプレッドシート,グーグルドック"
---

## 構文

### 範囲内で条件に合うデータの個数を返します。

#### COUNTIF(範囲, 条件)

-   範囲：データが含まれるセル範囲。
-   条件：範囲内の個数を数える条件が指定されているセル。
    -   文字列条件や論理記号または数学記号を含む条件は、二重引用符 (**“**) で囲む必要。条件が数値の場合、二重引用符は不要。
    -   \[条件に文字列が含まれる場合\]　ワイルドカードを使用して文字列の一部のみを含むデータを検索することもでき、例えば「〇〇県」といったように最後に「県」のつくものを条件とする場合、「？？県」や「＊県」で検索。ただし、「？」は任意の一文字、「＊」任意の文字列。
    -    \[条件に数値が含まれる場合\]　数値を指定すると、範囲内の各セルについて条件と等しいかどうかが検証されます。また、=、>、>=、<、<= のいずれかの演算子を先頭に付けた数値を指定できます。これらの演算子を付けた数値を指定した場合、それぞれ、範囲セルが条件の値と等しいか、条件の値より大きいか、条件の値以上か、条件の値より小さいか、条件の値以下かが検証されます。

## 問題

![](/images/uploads/spreadsheet/spread-countif-qes.jpg)

【[サンプルファイル](https://docs.google.com/spreadsheets/d/1_FANmjFMwXGKvf2gvXFoAlLo4nQ3F7KNZFjbA27BAVQ/edit?usp=sharing)】

仕入額が10000円以上の業者の数を求める。

## 回答

![](/images/uploads/spreadsheet/spread-countif-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  <kbd>\=countif</kbd>と入力し「Enter」。
3.  範囲には、検証する対象でるセル範囲<kbd>C3:C9</kbd>と入力。
4.  条件には、検証する対象となる数値演算子でる<kbd>">10000"</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-countif-rlt.jpg) <span style="color: #dc3545;">※COUNTIF 関数は、1 つの条件に基づいてのみカウントできます。</span> <span style="color: #dc3545;">複数の条件を使用するには、[DCOUNT](https://officepress.net/googledocs/function-spread/dcount-spread.html) / [DCOUNTA](https://officepress.net/googledocs/function-spread/dcounta-spread.html) を使用。</span>

## その他サンプル
