---
title: 'MINUTE｜指定された時刻に対する「分」'
slug: 'minute-excel'
permalink: '/msoffice/function-excel/minute-excel/'
pubDate: '2015-08-02T09:00:14+09:00'
updatedDate: '2021-10-17T19:54:19+09:00'
firstImage: '/images/uploads/excel/excel-minute-qes.jpg'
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
  title: 'MINUTE｜指定された時刻に対する「分」【Excel】'
  keywords: 'MINUTE,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 時刻（シリアル値）から分を取り出す。 戻り値は 0 (分) ～ 59 (分) の範囲の整数となります。

#### MINUTE(シリアル値)

- シリアル値：時間のシリアル値。

## 問題

![](/images/uploads/excel/excel-minute-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsYlVYRHpZdXVWOVE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-gfPovJmCJy8UFu-cuD3x8Q&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

時間から分（minute）を抽出する。

## 回答

![](/images/uploads/excel/excel-minute-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「MINUTE」を選択し「OK」。
4.  シリアル値には、時間データのあセル<kbd>B3</kbd>と入力し「Enter」。

## 結果

![](/images/uploads/excel/excel-minute-rlt.jpg)
<span class="text-danger">※値がわかる既知の時刻から時間要素を抽出するためよりも、主に他の計算で使用されます。</span>
