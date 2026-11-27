---
title: "SEARCH｜検索文字が何番目にあるか"
slug: "search"
permalink: "/libreoffice/function/search/"
pubDate: "2010-12-26T09:00:58+09:00"
updatedDate: "2021-10-17T18:08:13+09:00"
firstImage: "/images/uploads/calc/calc-search-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "文字列｜calc"
    slug: "string-calc"
seo:
  title: "\tSEARCH｜検索文字が何番目にあるか【LibreOffice,OpenOffice】"
  keywords: "SEARCH,検索文字が何番目,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
---

## 構文

### 検索文字列がテキスト内で最初に現れる位置を返します。 大文字・小文字の区別なし。

#### SEARCH(“検索文字列“; “テキスト”; 開始位置)

-   検索文字列：検索する文字列。
-   テキスト：検索文字列を含む文字列。
-   開始位置：検索を開始する位置。

## 問題

![](/images/uploads/calc/calc-search-qes.jpg) 【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsTTZ5WVJIQVpJNW8/view?usp=sharing&resourcekey=0-91UJu3NcS5fkzIai-IYMhw)】<span style="color: #dc3545; font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。 文字列「県」は何番目に出現するか調べる。

## 回答

![](/images/uploads/calc/calc-search-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「SEARCH」を選択。
4.  検索文字列には、検索したい文字<kbd>"県"</kbd>を入力。
5.  テキストには、文字列が含まれるセル<kbd>B3</kbd>を入力。
6.  開始位置には、「省略」または<kbd>1</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-search-rlt.jpg) <span style="color: #dc3545;">※大文字小文字を区別して検索するには、[FIND](https://officepress.net/libreoffice/function/find.html) 関数を使用してください。</span></span>
