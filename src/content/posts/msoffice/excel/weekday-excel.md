---
title: 'WEEKDAY｜指定した日付に対応する曜日'
slug: 'weekday-excel'
permalink: '/msoffice/function-excel/weekday-excel/'
pubDate: '2015-09-17T09:00:27+09:00'
updatedDate: '2021-10-17T19:27:35+09:00'
firstImage: '/images/uploads/excel/excel-weekday-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '日付・時刻｜excel'
    slug: 'date-excel'
seo:
  title: 'WEEKDAY｜指定した日付に対応する曜日【Excel】'
  keywords: 'WEEKDAY,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 日付に対応する曜日を返します。 既定では、戻り値は 1 (日曜) から 7 (土曜) までの範囲の整数となります。

#### WEEKDAY(シリアル値,\[週の基準\])

- シリアル値：検索する日付のシリアル値を指定します。
- \[週の基準\]： 戻り値の種類を数値で指定します。（デフォルトは 1）
  - 種類が 1 の場合、曜日を日曜日から数え始めて日曜日の値を 1 とするため、土曜日の値は 7 となります。
  - 種類が 2 の場合、曜日を月曜日から数え始めて月曜日の値を 1 とするため、日曜日の値は 7 となります。
  - 種類が 3 の場合、曜日を月曜日から数え初めて月曜日の値を 0 とするため、日曜日の値は 6 となります。

## 問題

![](/images/uploads/excel/excel-weekday-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsaV9laDN6ajlXM28/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-a8G8s5NBuQmOXQRH3CxTdA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

日付から曜日に対応する数値を表示する。

## 回答

![](/images/uploads/excel/excel-weekday-wzd.jpg)

1.  セル「C4」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「WEEKDAY」を選択し「OK」。
4.  日付には、日付データのあるセル<kbd>B4</kbd>と入力。
5.  種類には、日曜日から数えるタイプである<kbd>1</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/excel/excel-weekday-rlt.jpg)
