---
title: 'VALUE｜文字列を数値に変換する'
slug: 'value-excel'
permalink: '/msoffice/function-excel/value-excel/'
pubDate: '2015-09-15T09:00:23+09:00'
updatedDate: '2021-10-17T19:28:22+09:00'
firstImage: '/images/uploads/excel/excel-value-qes.jpg'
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
  title: 'VALUE｜文字列を数値に変換する【Excel】'
  keywords: 'VALUE,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 数値を表す文字列を数値に変換します。

#### VALUE(文字列)

- 文字列：文字列を半角の二重引用符 (") で囲んで指定するか、または変換する文字列を含むセル参照を指定します。

## 問題

![](/images/uploads/excel/excel-value-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsaVk5M2l1akoxOFk/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-BuzgX5lyJIU3rrHlnCORrg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各文字列を、数値に変換する。

## 回答

![](/images/uploads/excel/excel-value-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「VALUE」を選択し「OK」。
4.  文字列には、文字列データのあるせセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-value-rlt.jpg)
<span class="text-danger">※指定した引数を日付と解釈した場合でも純粋な数値を返します。</span>
