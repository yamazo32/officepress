---
title: 'FREQUENCY｜配列の度数分布'
slug: 'frequency-excel'
permalink: '/msoffice/function-excel/frequency-excel/'
pubDate: '2015-07-08T09:00:40+09:00'
updatedDate: '2021-10-17T20:13:34+09:00'
firstImage: '/images/uploads/excel/excel-frequency-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '統計｜excel'
    slug: 'statistics-excel'
seo:
  title: 'FREQUENCY｜配列の度数分布【EXCEL】'
  keywords: 'FREQUENCY,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 範囲内でのデータの頻度分布を計算し、縦方向の数値の配列として返します。

#### FREQUENCY(データ配列, 区間配列)

- データ配列：頻度分布の計算対象となる値セットの配列、またはこのセットへの参照を指定します。
- 区間配列：区間配列の値をグループ化する間隔の配列、またはこの間隔への参照を指定します。

## 問題

![](/images/uploads/excel/excel-frequency-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsS3B6cXROc1RRNzQ/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-wz6VfBcQt52wdTLtkfM00Q&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

仕入金額の度数分布を求める。

## 回答

![](/images/uploads/excel/excel-frequency-wzd.jpg)

1.  セル「<span class="text-danger">F3:F10</span>」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「FREQUENCY」を選択し「OK」。
4.  データ配列には、データ範囲であるセル<kbd>C3:C32</kbd>と入力。
5.  区間配列には、データを区切る範囲であるセル<kbd>E3:E9</kbd>と入力し、 <span class="text-danger">「Shift」＋「Ctrl」を押したまま</span>「OK」をクリック。

## 結果

![](/images/uploads/excel/excel-frequency-rlt.jpg)
