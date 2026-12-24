---
title: 'MID｜文字列の位置を指定し、指定した文字数だけ取り出す'
slug: 'mid'
permalink: '/libreoffice/function/mid/'
pubDate: '2010-11-29T09:00:17+09:00'
updatedDate: '2021-10-17T18:23:17+09:00'
firstImage: '/images/uploads/calc/calc-mid-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '文字列｜calc'
    slug: 'string-calc'
seo:
  title: 'MID｜文字列の位置を指定し、指定した文字数だけ取り出す【LibreOffice,OpenOffice】'
  keywords: 'MID,文字列,位置,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 文字列の特定部分を返します

#### MID(“テキスト“; 開始位置; 数値)

- テキスト：取り出す文字を含む文字列。
- 開始位置：文字列から取り出す先頭文字の位置（文字番号）。
- 数値：取り出す文字数。

## 問題

![](/images/uploads/calc/calc-mid-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMWNQdFpJUHJJdDg/view?usp=sharing&resourcekey=0-XjC80MYDpGlrKGw7pniLrA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

文字列の4番目から、3文字を取り出す。

## 回答

![](/images/uploads/calc/calc-mid-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「MID」を選択。
4.  テキストには、文字列データのあるセル<kbd>B3</kbd>と入力。
5.  開始位置には、4番目からなので<kbd>4</kbd>と入力。
6.  数値には、3文字取り出すので<kbd>3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-mid-rlt.jpg)
