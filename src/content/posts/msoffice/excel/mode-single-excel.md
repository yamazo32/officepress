---
title: 'MODE.SINGLE｜データ範囲における最頻値'
slug: 'mode-single-excel'
permalink: '/msoffice/function-excel/mode-single-excel/'
pubDate: '2015-08-04T09:00:19+09:00'
updatedDate: '2021-10-17T20:56:16+09:00'
firstImage: '/images/uploads/excel/excel-modesingle-qes.jpg'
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
  title: 'MODE.SINGLE｜データ範囲における最頻値【Excel】'
  keywords: 'MODE.SINGLE,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 配列またはセル範囲として指定されたデータの中で、最も頻繁に出現する値 (モード) を返します。

#### MODE.SINGLE(値1, \[値2, ...\])

- 値1：モードの計算の対象となる最初の引数を指定します。
- \[値2\], ...：モードの計算の対象となる 2 ～ 254 個の引数を指定します。また、半角のカンマ (,) で区切られた引数の代わりに、単一配列や、配列への参照を指定することもできます。

## 問題

![](/images/uploads/excel/excel-modesingle-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsT25aX0hUWURyM3M/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-7OJ20fajIc1x2S70-WIdoA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

最頻値を求める。

## 回答

![](/images/uploads/excel/excel-modesingle-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「統計」、関数「MODE」を選択し「OK」。
4.  数値1には、データのあるセル範囲<kbd>B3:B11</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-modesingle-rlt.jpg)
