---
title: 'MOD｜数値を除数で割った余り（剰余演算子）'
slug: 'mod'
permalink: '/libreoffice/function/mod/'
pubDate: '2010-12-02T09:00:05+09:00'
updatedDate: '2021-10-17T18:21:52+09:00'
firstImage: '/images/uploads/calc/calc-mod-qes.jpg'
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
  title: 'MOD｜数値を除数で割った余り【LibreOffice,OpenOffice】'
  keywords: 'MOD,数値を除数で割った余り,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 数値を除数で割った余りを返します

#### MOD(被除数;除数)

- 被除数：割られる数
- 除数：割る数

## 問題

![](/images/uploads/calc/calc-mod-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsQVVkOXVlRE9zOW8/view?usp=sharing&resourcekey=0-bIqmCwZ_rCBMHc4nq048ng)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

1,500円のビール券で1本336円のビールを購入可能本数購入したときのおつりは？

## 回答

![](/images/uploads/calc/calc-mod-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「MOD」を選択。
4.  被除数には、割られる数（除数ではない）のセル<kbd>C3</kbd>と入力。
5.  除数には、割る数（除数）のセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-mod-rlt.jpg)
