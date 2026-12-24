---
title: 'FACT｜数値の階乗'
slug: 'fact'
permalink: '/libreoffice/function/fact/'
pubDate: '2014-11-07T09:00:06+09:00'
updatedDate: '2021-10-17T17:53:25+09:00'
firstImage: '/images/uploads/calc/calc-fact-qes.jpg'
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
  title: 'FACT｜数値の階乗【LibreOffice,OpenOffice】'
  keywords: 'FACT,数値の階乗,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 数値の階乗を返します

#### FACT(数値)

- 数値：階乗を求める数値。

定義上、=FACT(0) は 1 を返します。 負の数の乗数は、「無効な引数」エラーを返します。

## 問題

![](/images/uploads/calc/calc-fact-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlscHdvMzZMWkdOT0k/view?usp=sharing&resourcekey=0-WcClZF_0-OT_AcnCtQnMdA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各数値の階乗を求める。

## 回答

![](/images/uploads/calc/calc-fact-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「FACT」を選択し「次へ」。
4.  数値には、数値あるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-fact-rlt.jpg)
<span class="text-danger">※小数部を含む数値または数値への参照を指定すると、小数部は計算前に自動的に切り捨てられます。</span>
