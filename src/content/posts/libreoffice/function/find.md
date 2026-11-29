---
title: "FIND｜検索文字が何番目にあるか"
slug: "find"
permalink: "/libreoffice/function/find/"
pubDate: "2010-11-03T09:00:10+09:00"
updatedDate: "2021-10-17T18:34:34+09:00"
firstImage: "/images/uploads/calc/calc-find-qes.jpg"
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
  title: "FIND｜検索文字が何番目にあるか【LibreOffice,OpenOffice】"
  keywords: "FIND,検索文字,何番目,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
---

## 構文

### 検索文字列がテキスト内で最初に現れる位置を返します。 大文字・小文字の区別あり。

#### FIND(“検索文字列“; “テキスト“; 開始位置)

-   検索文字列：検索する文字列。
-   テキスト：検索の対象となる文字列。
-   開始位置：文字列で検索する開始位置。

## 問題

![](/images/uploads/calc/calc-find-qes.jpg)

【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMS12SEFBOFVkNHM/view?usp=sharing&resourcekey=0-cJsm2J4yTbM9x2bCOPkXwA)】<span style="color: #dc3545; font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

"客"は何番目に出現するか調べる。

## 回答

![](/images/uploads/calc/calc-find-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「FIND」を選択。
4.  検索文字列には、検索したい文字列<kbd>"客"</kbd>と入力。
5.  テキストには、検索したい文字が含まれるセル<kbd>B3</kbd>を入力。
6.  開始位置には、<kbd>1</kbd>を入力し「OK」。

次の開始位置は5文字目に変わるので、<kbd>\=find("客",B4,5）</kbd>と入力。

## 結果

![](/images/uploads/calc/calc-find-rlt.jpg) <span style="color: #dc3545;">※大文字小文字を区別せずに検索するには、[SEARCH](https://officepress.net/msoffice/function-calc/search.html) 関数を使用してください。</span></span>
