---
title: "SEARCH｜検索文字が何番目にあるか"
slug: "search-spread"
permalink: "/googledocs/function-spread/search-spread/"
pubDate: "2015-01-10T09:00:48+09:00"
updatedDate: "2018-04-05T10:08:45+09:00"
firstImage: "/images/uploads/spreadsheet/spread-search-qes.jpg"
parentCategory:
  name: "GoogleDocs"
  slug: "googledocs"
childCategory:
  name: "スプレッドシート関数"
  slug: "function-spread"
tags:
  - name: "テキスト｜spread"
    slug: "text-spread"
seo:
  title: "SEARCH｜検索文字が何番目にあるか【スプレッドシート,GoogleDocs】"
  keywords: "SEARCH,最初に現れる位置,spreadsheet,googledocs,スプレッドシート,グーグルドック"
---

## 構文

### 検索文字列がテキスト内で最初に現れる位置を返します。 大文字・小文字の区別なし。

#### SEARCH(検索文字列, 検索対象のテキスト, \[開始位置\])

-   検索文字列：検索する文字列。
-   検索対象のテキスト：検索文字列を含む文字列。
-   \[開始位置\]：検索を開始する位置。省略可（デフォルトは 1）

## 問題

![](/images/uploads/spreadsheet/spread-search-qes.jpg)

【[サンプルファイル](https://docs.google.com/spreadsheets/d/1Yux_R1C5zhq6P9E_VSwZxauELxluchI6KkxW_LY3yPQ/edit?usp=sharing)】

文字列「県」は何番目に出現するか調べる。

## 回答

![](/images/uploads/spreadsheet/spread-search-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  <kbd>\=search</kbd>と入力し「Enter」。
3.  検索文字列には、検索したい文字<kbd>"県"</kbd>と入力。
4.  検索対象のテキストには、文字列が含まれるセル<kbd>B3</kbd>と入力。
5.  開始位置は、先頭からなので省略し「Enter」。

## 結果

![](/images/uploads/spreadsheet/spread-search-rlt.jpg) <span style="color: #dc3545;">※大文字小文字を区別して検索するには、[FIND](https://officepress.net/msoffice/function-spread/find-spread.html) 関数を使用してください。</span>
