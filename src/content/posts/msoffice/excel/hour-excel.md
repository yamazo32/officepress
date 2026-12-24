---
title: 'HOUR｜指定された時刻に対する「時」'
slug: 'hour-excel'
permalink: '/msoffice/function-excel/hour-excel/'
pubDate: '2015-07-10T09:00:02+09:00'
updatedDate: '2021-10-17T20:12:40+09:00'
firstImage: '/images/uploads/excel/excel-hour-qes.jpg'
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
  title: 'HOUR｜指定された時刻に対する「時」【EXCEL】'
  keywords: 'HOUR,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 時刻（シリアル値）から時を取り出す。 戻り値は 0 (午前 0 時) ～ 23 (午後 11 時) の範囲の整数となります。

#### HOUR(シリアル値)

- シリアル値：時間のシリアル値。

## 問題

![](/images/uploads/excel/excel-hour-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsQWRuZi1rd2lJS0U/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-q-RL5KT85rZH3CaPox-wcw&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

時間から時（hour）を抽出する。

## 回答

![](/images/uploads/excel/excel-hour-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時間」、関数「HOUR」を選択し「OK」。
4.  時刻には、時間データのあセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-hour-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
