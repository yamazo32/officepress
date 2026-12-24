---
title: 'ROUNDUP｜数値を切り上げる'
slug: 'roundup-excel'
permalink: '/msoffice/function-excel/roundup-excel/'
pubDate: '2015-08-25T09:00:42+09:00'
updatedDate: '2021-10-17T19:41:25+09:00'
firstImage: '/images/uploads/excel/excel-roundup-qes.jpg'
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
  title: 'ROUNDUP｜数値を切り上げる【Excel】'
  keywords: 'ROUNDUP,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 数値を指定した桁数で切り上げます

#### ROUNDUP(数値, 桁数)

- 数値：切り上げ対象となる数値。
- 桁数：切り上げした後の桁数。
  - 桁数が正の数の場合、そのひとつ下の桁を切り上げ。
  - 桁数が負の数の場合、その桁の数を切り上げ。

## 問題

![](/images/uploads/excel/excel-roundup-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsUGhlTUdVekxGWk0/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-BBg1siNy1aRVaAZRBXejJQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各商品の消費税を求める。（小数点以下は切り上げる）

## 回答

![](/images/uploads/excel/excel-roundup-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「ROUNDUP」を選択し「OK」。
4.  値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
5.  桁数には、小数点以下を切り上げるので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-roundup-rlt.jpg)
