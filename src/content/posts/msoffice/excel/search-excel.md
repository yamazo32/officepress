---
title: "SEARCH｜検索文字が何番目にあるか"
slug: "search-excel"
permalink: "/msoffice/function-excel/search-excel/"
pubDate: "2015-08-28T09:00:13+09:00"
updatedDate: "2021-10-17T19:39:27+09:00"
firstImage: "/images/uploads/excel/excel-search-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "文字列操作｜excel"
    slug: "string-excel"
seo:
  title: "SEARCH｜検索文字が何番目にあるか【Excel】"
  keywords: "SEARCH,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
---

## 構文

### 検索文字列がテキスト内で最初に現れる位置を返します。 大文字・小文字の区別なし。

#### SEARCH(検索文字列,対象,\[開始位置\])

-   検索文字列：検索する文字列。
-   対象：検索文字列を含む文字列。
-   \[開始位置\]：検索を開始する位置。省略可。

## 問題

![](/images/uploads/excel/excel-search-qes.jpg)

【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlseklQOHBSSDVvTDg/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-edTZDy1Nr3xGQ3m1OFqzLA&rtpof=true&sd=true)】<span style="color: #dc354500; font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

文字列「県」は何番目に出現するか調べる。

## 回答

![](/images/uploads/excel/excel-search-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「SEARCH」を選択し「OK」。
4.  検索文字列には、検索したい文字<kbd>"県"</kbd>と入力。
5.  対象には、文字列が含まれるセル<kbd>B3</kbd>と入力。
6.  開始位置は、先頭からなので省略し「OK」。

## 結果

![](/images/uploads/excel/excel-search-rlt.jpg) <span style="color: #dc3545;">※大文字小文字を区別して検索するには、[FIND](https://officepress.net/msoffice/function-excel/find-excel.html) 関数を使用してください。</span>
