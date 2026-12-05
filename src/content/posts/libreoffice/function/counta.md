---
title: "COUNTA｜空白でないセルの個数"
slug: "counta"
permalink: "/libreoffice/function/counta/"
pubDate: "2010-10-16T09:00:15+09:00"
updatedDate: "2021-10-17T18:46:35+09:00"
firstImage: "/images/uploads/calc/calc-counta-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "統計｜calc"
    slug: "statistics-calc"
seo:
  title: "COUNTA｜空白でないセルの個数【LibreOffice,OpenOffice】"
  keywords: "COUNTA,空白でないセル,個数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: 3
---

## 構文

### 引数リストに含まれる空白でないセルの個数を返します

#### COUNTA(値1; 値2; … 値30)

-   値1; 値2, …値30：数えられる値。

## 問題

![](/images/uploads/calc/calc-counta-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsVUJMNjZHRWdjdlU/view?usp=sharing&resourcekey=0-xTx6oFU6FsZeSrXchnPgAw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

商品を仕入れた業者の数を求める。

## 回答

![](/images/uploads/calc/calc-counta-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「COUNTA」を選択。
4.  数値1には、業者名が含まれるデータ範囲<kbd>C3:C9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-counta-rlt.jpg)
<span class="text-danger">※COUNTA は数値以外も含むため、テキストなどもカウントされます。</span>
