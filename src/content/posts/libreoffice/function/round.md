---
title: 'ROUND｜数値を四捨五入する'
slug: 'round'
permalink: '/libreoffice/function/round/'
pubDate: '2010-12-22T09:00:12+09:00'
updatedDate: '2021-10-17T18:10:28+09:00'
firstImage: '/images/uploads/calc/calc-round-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '数学｜calc'
    slug: 'math-calc'
seo:
  title: 'ROUND｜数値を四捨五入する【LibreOffice,OpenOffice】'
  keywords: 'ROUND,数値を四捨五入,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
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

![](/images/uploads/calc/calc-round-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsWEZMdGV3WDRpSFk/view?usp=sharing&resourcekey=0-mltKqyZLjqshLaH4G0-D4A)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各商品の消費税を求める。（小数点以下は四捨五入）

## 回答

![](/images/uploads/calc/calc-round-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「ROUND」を選択。
4.  数値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
5.  桁数には、小数点以下を四捨五入するので<kbd>0</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-round-rlt.jpg)
<span>※桁数には負の値も指定できますが、その場合、値は小数点の左側の指定した桁数で丸められます。</span>
