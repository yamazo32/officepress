---
title: "ROUNDDOWN｜数値を切り捨てる"
slug: "rounddown"
permalink: "/libreoffice/function/rounddown/"
pubDate: "2010-12-23T09:00:42+09:00"
updatedDate: "2021-10-17T18:09:55+09:00"
firstImage: "/images/uploads/calc/calc-rounddown-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "数学｜calc"
    slug: "math-calc"
seo:
  title: "ROUNDDOWN｜数値を切り捨てる【LibreOffice,OpenOffice】"
  keywords: "ROUNDDOWN,数値を切り捨て,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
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

![](/images/uploads/calc/calc-rounddown-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsT1M5WGdmUEZoTUU/view?usp=sharing&resourcekey=0-iIxLK7mlx4zxCEECE0yWUQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各商品の消費税を求める。（小数点以下は切り捨て）

## 回答

![](/images/uploads/calc/calc-rounddown-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「ROUNDDOWN」を選択。
4.  数値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
5.  桁数には、小数点以下を切り捨てるので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-rounddown-rlt.jpg)
