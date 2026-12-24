---
title: 'ROUNDUP｜数値を切り上げる'
slug: 'roundup'
permalink: '/libreoffice/function/roundup/'
pubDate: '2010-12-24T09:00:04+09:00'
updatedDate: '2021-10-17T18:09:30+09:00'
firstImage: '/images/uploads/calc/calc-roundup-qes.jpg'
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
  title: 'ROUNDUP｜数値を切り上げる【LibreOffice,OpenOffice】'
  keywords: 'ROUNDUP,切り上げ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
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

![](/images/uploads/calc/calc-roundup-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsWEZMdGV3WDRpSFk/view?usp=sharing&resourcekey=0-mltKqyZLjqshLaH4G0-D4A)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各商品の消費税を求める。（小数点以下は切り上げる）

## 回答

![](/images/uploads/calc/calc-roundup-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「ROUNDUP」を選択。
4.  数値には、商品の消費税を求めたいので<kbd>D3\*0.08</kbd>と入力。
5.  桁数には、小数点以下を切り上げるので<kbd>0</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-roundup-rlt.jpg)
