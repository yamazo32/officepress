---
title: 'POWER｜指数でべき乗した数値'
slug: 'power'
permalink: '/libreoffice/function/power/'
pubDate: '2010-12-13T09:00:10+09:00'
updatedDate: '2021-10-17T18:16:50+09:00'
firstImage: '/images/uploads/calc/calc-power-qes.jpg'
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
  title: 'POWER｜数値のべき乗を求める【LibreOffice,OpenOffice】'
  keywords: 'POWER,数値のべき乗,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### べき乗にした数を返します

#### POWER(基数; 指数)

- 基数：べき乗の底となる数値。
- 指数：べき乗の指数となる数値。

指数演算子 ^ を使用しても同じ結果を得られます。

## 問題

![](/images/uploads/calc/calc-power-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsZk5SNkVMaElDMGs/view?usp=sharing&resourcekey=0-9zCNOdRE0yIgm4Fx0PYMmg)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各数値の、3のべき乗を求める。

## 回答

![](/images/uploads/calc/calc-power-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「POWER」を選択。
4.  基数には、3のべき乗を求めるので<kbd>3</kbd>と入力。
5.  指数には、指数が指定してあるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-power-rlt.jpg)
