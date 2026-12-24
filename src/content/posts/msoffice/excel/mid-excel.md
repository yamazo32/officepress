---
title: 'MID｜文字列の位置を指定し、指定した文字数だけ取り出す'
slug: 'mid-excel'
permalink: '/msoffice/function-excel/mid-excel/'
pubDate: '2015-08-01T09:00:05+09:00'
updatedDate: '2021-10-17T19:54:59+09:00'
firstImage: '/images/uploads/excel/excel-mid-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '文字列操作｜excel'
    slug: 'string-excel'
seo:
  title: 'MID｜文字列の位置を指定し、指定した文字数だけ取り出す【Excel】'
  keywords: 'MID,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 文字列の指定された位置から指定された文字数の文字を返します。

#### MID(文字列, 開始位置, 文字数)

- 文字列：取り出す文字を含む文字列を指定します。
- 開始位置：文字列から取り出す先頭文字の位置を数値で指定します。 文字列の先頭文字の位置が 1 になります。
- 文字数：取り出す文字数を指定します。

## 問題

![](/images/uploads/excel/excel-mid-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsOUhaSThhbXM3b1U/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-kOCJr4PZauD6H4CYQ6fPlQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

文字列の4番目から、3文字を取り出す。

## 回答

![](/images/uploads/excel/excel-mid-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「MID」を選択し「OK」。
4.  文字列には、文字列データのあるセル<kbd>B3</kbd>と入力。
5.  開始位置には、4番目からなので<kbd>4</kbd>と入力。
6.  文字数には、3文字取り出すので<kbd>3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-mid-rlt.jpg)
