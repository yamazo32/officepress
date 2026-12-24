---
title: 'SMALL｜指定されたデータの中でN番目に小さい要素'
slug: 'small-excel'
permalink: '/msoffice/function-excel/small-excel/'
pubDate: '2015-09-01T09:00:11+09:00'
updatedDate: '2021-10-17T19:37:06+09:00'
firstImage: '/images/uploads/excel/excel-small-qes.jpg'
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
  title: 'SMALL｜指定されたデータの中でK番目に小さい要素【Excel】'
  keywords: 'SMALL,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データ範囲内で、小さい方から N 番目のデータを返します

#### SMALL(範囲,  順位)

- 範囲：データが入力されているセル範囲。
- 順位：小さい方から数えたときの順位。

## 問題

![](/images/uploads/excel/excel-small-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsNnF0NlhqWjVmdjA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-w9iXgxCsxT6uwtGfwJfTuQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

テスト結果から各教科の（小さい方から）2番目の点数を抜き出す。

## 回答

![](/images/uploads/excel/excel-small-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「SMALL」を選択し「OK」。
4.  データには、国語のデータのセル範囲<kbd>D4:D8</kbd>と入力。
5.  Kには、点数の低い方から2番目なので<kbd>2</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-small-rlt.jpg)
