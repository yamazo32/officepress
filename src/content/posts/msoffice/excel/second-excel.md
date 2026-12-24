---
title: 'SECOND｜指定された時刻に対する「秒」'
slug: 'second-excel'
permalink: '/msoffice/function-excel/second-excel/'
pubDate: '2015-08-29T09:00:51+09:00'
updatedDate: '2021-10-17T19:38:48+09:00'
firstImage: '/images/uploads/excel/excel-second-qes.jpg'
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
  title: 'SECOND｜指定された時刻に対する「秒」 【Excel】'
  keywords: 'SECOND,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 時刻（シリアル値）から秒を取り出す。 戻り値は 0 (秒) ～ 59 (秒) の範囲の整数となります。

#### SECOND(時刻)

- 時刻：時間のシリアル値。

## 問題

![](/images/uploads/excel/excel-second-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsdzhpS28xdk5fUGc/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-M9VQ48N5wcL6TAE3SKfgNQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

時間から秒（second）を抽出する。

## 回答

![](/images/uploads/excel/excel-second-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「SECOND」を選択し「OK」。
4.  時刻には、時間データのあセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-second-rlt.jpg)

<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
