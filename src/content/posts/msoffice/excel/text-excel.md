---
title: 'TEXT｜数値を文字列に変換する'
slug: 'text-excel'
permalink: '/msoffice/function-excel/text-excel/'
pubDate: '2015-09-08T09:00:20+09:00'
updatedDate: '2021-10-17T19:31:37+09:00'
firstImage: '/images/uploads/excel/excel-text-qes.jpg'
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
  title: 'TEXT｜数値を文字列に変換する【Excel】'
  keywords: 'TEXT,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 指定した表示形式に従って、数値をテキストに変換します。

#### TEXT(値, 表示形式)

- 値：数値、数値に評価される数式、または数値を含むセルへの参照を指定します。
- 表示形式：数値書式を、"m/d/yyyy" や "#,##0.00" など、引用符で囲んだテキスト文字列として指定します。

## 問題

![](/images/uploads/excel/excel-text-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsRy0yRG9CQXFjb28/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-6bW4i0YAmOc3OV4zNXsGwA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各日付・時刻・数値を、文字列に変換する

## 回答

![](/images/uploads/excel/excel-text-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「文字列操作」、関数「TEXT」を選択し「OK」。
4.  数値には、日付データのあるセル<kbd>B3</kbd>と入力。
5.  表示形式には、○曜日と表示させたいので<kbd>"dddd"</kbd>と入力し「OK」。

その他のセルは、上記手順を繰り返す（表示形式の変更を）

## 結果

![](/images/uploads/excel/excel-text-rlt.jpg)
