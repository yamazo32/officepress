---
title: 'REPT｜指定した回数だけテキストを繰り返します'
slug: 'rept-excel'
permalink: '/msoffice/function-excel/rept-excel/'
pubDate: '2015-08-22T09:00:23+09:00'
updatedDate: '2021-10-17T19:43:16+09:00'
firstImage: '/images/uploads/excel/excel-rept-qes.jpg'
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
  title: 'REPT｜指定した回数だけテキストを繰り返します【Excel】'
  keywords: 'REPT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 文字列を指定された回数だけ繰り返して表示します。

#### REPT(文字列, 繰り返し回数)

- 文字列：繰り返す文字列を指定します。
- 繰り返し回数：文字列を繰り返す回数を、正の数値で指定します。

## 問題

![](/images/uploads/excel/excel-rept-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsMGQyRmpkQUFhTWc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-48pMbaM4v8vIjo4cEa5gqg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

洋菓子の評価を★で表す。

## 回答

![](/images/uploads/excel/excel-rept-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「REPT」を選択し「OK」。
4.  文字列には、繰り返し表示させたい文字列である<kbd>"★"</kbd>と入力。
5.  繰り返し回数には、繰り返したい回数である数値データのあるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-rept-rlt.jpg)
