---
title: 'ROUND｜数値を四捨五入する'
slug: 'round-excel'
permalink: '/msoffice/function-excel/round-excel/'
pubDate: '2015-08-26T09:00:45+09:00'
updatedDate: '2021-10-17T19:40:56+09:00'
firstImage: '/images/uploads/excel/excel-round-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '数学・三角｜excel'
    slug: 'math-excel'
seo:
  title: 'ROUND｜数値を四捨五入する【Excel】'
  keywords: 'ROUND,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 数値を四捨五入して、指定した桁数の数値を返す

#### ROUND(数値, 桁数)

- 数値：四捨五入したい数値。
- 桁数：四捨五入した後の桁数。
  - 桁数が正の数の場合、そのひとつ下の桁を四捨五入。
  - 桁数が負の数の場合、その桁の数を四捨五入。

## 問題

![](/images/uploads/excel/excel-round-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsNE9iTWJlVlFPVVk/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-7-iTPwHv3z8J520nqV8Mwg&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各商品の消費税を求める。（小数点以下は四捨五入）

## 回答

![](/images/uploads/excel/excel-round-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「ROUND」を選択し「OK」。
4.  値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
5.  桁数には、小数点以下を四捨五入するので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-round-rlt.jpg)

※桁数には負の値も指定できますが、その場合、値は小数点の左側の指定した桁数で丸められます。
