---
title: 'LOG｜指定した数値を底とする対数を求める'
slug: 'log'
permalink: '/libreoffice/function/log/'
pubDate: '2010-11-22T09:00:00+09:00'
updatedDate: '2021-10-17T18:26:14+09:00'
firstImage: '/images/uploads/calc/calc-log-qes.jpg'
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
  title: 'LOG｜指定した数値を底とする対数を求める【LibreOffice,OpenOffice】'
  keywords: 'LOG,数値を底,対数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定した数を底とする数値の対数を返します。

#### LOG(数値; 基数)

- 数値：対数を求める正の実数。
- 基数：対数の鵜。省略すると、底は10とみなされます。

## 問題

![](/images/uploads/calc/calc-log-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsZkdHTjVtaDBSTzA/view?usp=sharing&resourcekey=0-7SMbjirtXvQPLSmRi8j5vw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各数値の、底を4としたときの対数を求める。

## 回答

![](/images/uploads/calc/calc-log-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「LOG」を選択。
4.  数値には、対数を求める数値のあるセル<kbd>B3</kbd>と入力。
5.  基数には、対数の底となる<kbd>4</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-log-rlt.jpg)
