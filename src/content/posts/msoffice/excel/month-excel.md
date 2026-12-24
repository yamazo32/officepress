---
title: 'MONTH｜指定された日付に対応する「月」'
slug: 'month-excel'
permalink: '/msoffice/function-excel/month-excel/'
pubDate: '2015-08-06T09:00:49+09:00'
updatedDate: '2021-10-17T19:52:21+09:00'
firstImage: '/images/uploads/excel/excel-month-qes.jpg'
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
  title: 'MONTH｜指定された日付に対応する「月」【Excel】'
  keywords: 'MONTH,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データに含まれる月をシリアル値で返します。戻り値は 1 (月) ～ 12 (月) の範囲の整数となります。

#### MONTH(シリアル値)

- シリアル値：検索する月の日付を指定します。日付は、DATE 関数を使って入力するか、他の数式または他の関数の結果として指定します。

## 問題

![](/images/uploads/excel/excel-month-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsV09wa3NmdlBtRXM/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-bjNhrbhJTm2UxXQ2OP-xug&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

生年月日から月（month）を抽出する。

## 回答

![](/images/uploads/excel/excel-month-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「MONTH」を選択し「OK」。
4.  シリアル値には、月の抽出元となるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-month-rlt.jpg)
<span class="text-danger">※「セル書式設定」-「表示形式」にて設定変更が必要な場合があります。</span>
