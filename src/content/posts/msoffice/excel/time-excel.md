---
title: 'TIME｜時・分・秒を時刻に変換する'
slug: 'time-excel'
permalink: '/msoffice/function-excel/time-excel/'
pubDate: '2015-09-09T09:00:13+09:00'
updatedDate: '2021-10-17T19:31:08+09:00'
firstImage: '/images/uploads/excel/excel-time-qes.jpg'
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
  title: 'TIME｜時・分・秒を時刻に変換する【Excel】'
  keywords: 'TIME,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 指定した時刻に対応する小数を返します。

#### TIME(時, 分, 秒)

- 時：時を表す数値を 0 ～ 32767 の範囲で指定します。23 を超える値は 24 で除算され、剰余が時間として計算されます。
- 分：分を表す数値を 0 ～ 32767 の範囲で指定します。59 を超える値は時と分に変換されます。
- 秒：秒を表す数値を 0 ～ 32767 の範囲で指定します。59 を超える値は時、分、秒に変換されます。

## 問題

![](/images/uploads/excel/excel-time-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlscGtnT0ZuR05TbGs/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-5h1oox0Qoq3CgcWTSfIGCg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

時・分・秒から時刻（time）を表示する。

## 回答

![](/images/uploads/excel/excel-time-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「日付/時刻」、関数「TIME」を選択し「OK」。
4.  時には、時データのあるセル<kbd>B3</kbd>と入力。
5.  分には、分データのあるセル<kbd>C3</kbd>と入力。
6.  秒には、秒データのあるセル<kbd>D3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-time-rlt.jpg)
