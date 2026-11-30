---
title: "FIND｜検索文字が何番目にあるか"
slug: "find-excel"
permalink: "/msoffice/function-excel/find-excel/"
pubDate: "2015-07-06T09:00:46+09:00"
updatedDate: "2021-10-17T20:14:53+09:00"
firstImage: "/images/uploads/excel/excel-find-qes.jpg"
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
  title: "FIND｜検索文字が何番目にあるか【EXCEL】"
  keywords: "FIND,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
---

## 構文

### 検索文字列がテキスト内で最初に現れる位置を返します。 大文字・小文字の区別あり。

#### FIND(検索文字列, 対象, \[開始位置\])

-   検索文字列：検索する文字列。
-   対象：検索の対象となる文字列。
-   \[開始位置\]：文字列で検索する開始位置。省略可。

## 問題

![](/images/uploads/excel/excel-find-qes.jpg)

【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsVUVxR2twX0hYLTA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-HtMzWVpELiHvo678iRiCaQ&rtpof=true&sd=true)】<span style="color: #dc3545; font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

"客"は何番目に出現するか調べる。

## 回答

![](/images/uploads/excel/excel-find-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「FIND」を選択し「OK」。
4.  検索文字列には、検索したい文字列<kbd>"客"</kbd>と入力。
5.  対象には、検索したい文字が含まれるセル<kbd>B3</kbd>と入力。
6.  開始位置には、<kbd>1</kbd>と入力し「OK」。

次の開始位置は5文字目に変わるので、<kbd>\=find("客",B4,5）</kbd>と入力。

## 結果

![](/images/uploads/excel/excel-find-rlt.jpg) <span style="color: #dc3545;">※大文字小文字を区別せずに検索するには、[SEARCH](https://officepress.net/msoffice/function-excel/search-excel.html) 関数を使用してください。</span>
