---
title: "ROUNDDOWN｜数値を切り捨てる"
slug: "rounddown-excel"
permalink: "/msoffice/function-excel/rounddown-excel/"
pubDate: "2015-08-24T09:00:49+09:00"
updatedDate: "2021-10-17T19:42:10+09:00"
firstImage: "/images/uploads/excel/excel-rounddown-qes.jpg"
parentCategory:
  name: "MicrosoftOffice"
  slug: "msoffice"
childCategory:
  name: "エクセル関数"
  slug: "function-excel"
tags:
  - name: "数学・三角｜excel"
    slug: "math-excel"
seo:
  title: "ROUNDDOWN｜数値を切り捨てる【Excel】"
  keywords: "ROUNDDOWN,excel,microsoftoffice,エクセル,マイクロソフトオフィス"
recommend: true
---

## 構文

### 数値を指定した桁数で切り捨てます

#### ROUNDDOWN(数値, 桁数)

-   数値：切り捨て対象となる数値。
-   桁数：切捨てした後の桁数。
    -   桁数が正の数の場合、そのひとつ下の桁を切捨て。
    -   桁数が負の数の場合、その桁の数を切捨て。

## 問題

![](/images/uploads/excel/excel-rounddown-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsX0lIVW9vaHFfczA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-pTiH1vekRMgh4e_5SO3gww&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各商品の消費税を求める。（小数点以下は切り捨て）

## 回答

![](/images/uploads/excel/excel-rounddown-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「数学/三角」、関数「ROUNDDOWN」を選択し「OK」。
4.  数値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
5.  桁数には、小数点以下を切り捨てるので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-rounddown-rlt.jpg)
