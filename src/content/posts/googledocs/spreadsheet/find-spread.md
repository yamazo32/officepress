---
title: "FIND｜検索文字が何番目にあるか"
slug: "find-spread"
permalink: "/googledocs/function-spread/find-spread/"
pubDate: "2014-11-20T09:00:36+09:00"
updatedDate: "2018-04-05T10:14:29+09:00"
firstImage: "/images/uploads/spreadsheet/spread-find-qes.jpg"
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
  title: "FIND｜文字列がテキスト内で最初に現れる位置【スプレッドシート,GoogleDocs】"
  keywords: "FIND,位置,spreadsheet,googledocs,スプレッドシート,グーグルドック"
---

## 構文

### 検索文字列がテキスト内で最初に現れる位置を返します。 大文字・小文字の区別あり。

#### FIND(検索文字列, 検索対象のテキスト, \[開始位置\])

-   検索文字列：検索する文字列。
-   検索対象のテキスト：検索の対象となる文字列。
-   \[開始位置\]：文字列で検索する開始位置。省略可。（デフォルトは 1）

## 問題

![](/images/uploads/spreadsheet/spread-find-qes.jpg)

【[サンプルファイル](https://docs.google.com/spreadsheets/d/1YTWmWJ-6Y50JOjeuXOcM2nu2XNikz21hHTbRVJCnqJE/edit?usp=sharing)】

"客"は何番目に出現するか調べる。

## 回答

![](/images/uploads/spreadsheet/spread-find-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  <kbd>\=find</kbd>と入力し「Enter」
3.  検索文字列には、検索したい文字列<kbd>"客"</kbd>と入力。
4.  検索対象のテキストには、検索したい文字が含まれるセル<kbd>B3</kbd>と入力。
5.  開始位置には、<kbd>1</kbd>と入力し「Enter」。

次の開始位置は5文字目に変わるので、<kbd>\=find("客",B4,5）</kbd>と入力。

## 結果

![](/images/uploads/spreadsheet/spread-find-rlt.jpg) <span style="color: #dc3545;">※大文字小文字を区別せずに検索するには、[SEARCH](https://officepress.net/googldocs/function-spread/search-spread.html) 関数を使用してください。</span>
