---
title: 'REPLACE｜指定された文字数の文字を置換する'
slug: 'replace-excel'
permalink: '/msoffice/function-excel/replace-excel/'
pubDate: '2015-08-21T09:00:10+09:00'
updatedDate: '2021-10-17T19:43:42+09:00'
firstImage: '/images/uploads/excel/excel-replace-qes.jpg'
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
  title: 'REPLACE｜指定された文字数の文字を置換する'
  keywords: 'REPLACE,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 文字列に含まれる、指定された文字数の文字を別の文字に置き換えます。

#### REPLACE(文字列, 開始位置, 文字数, 置換文字列)

- 文字列：一部で置換を行うテキストです。
- 開始位置：置換の開始位置です（1 から開始）。
- 文字数：置換されるテキスト内の文字数です。
- 置換文字列：元のテキストに挿入されるテキストです。

## 問題

![](/images/uploads/excel/excel-replace-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsczhNdU9UTmdMaEE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-bLPZ9C3S_iUXZWiogrk60A&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各文字列を、文字の位置と文字数を指定して置換する。

## 回答

![](/images/uploads/excel/excel-replace-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「REPLACE」を選択し「OK」。
4.  文字列には、置換したい文字列のあるセル<kbd>B3</kbd>と入力。
5.  開始位置には、置換したい文字列の開始位置である<kbd>3</kbd>と入力。
6.  文字数には、置換する文字の数である<kbd>2</kbd>と入力。
7.  置換文字列には、置換後の文字列である<kbd>"10"</kbd>と入力し「OK」。

もう一つは、「addevent」を「addEvent」にしたいので、<kbd>\=replace(B4,4,1,"E")</kbd>と入力し「Enter」

## 結果

![](/images/uploads/excel/excel-replace-rlt.jpg)
