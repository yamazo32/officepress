---
title: 'TRUNC｜任意の桁数で数値を切り捨てる'
slug: 'trunc'
permalink: '/libreoffice/function/trunc/'
pubDate: '2011-01-11T09:00:07+09:00'
updatedDate: '2021-10-17T18:00:01+09:00'
firstImage: '/images/uploads/calc/calc-trunc-qes.jpg'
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
  title: 'TRUNC｜任意の桁数で数値を切り捨てる【LibreOffice,OpenOffice】'
  keywords: 'TRUNC,任意の桁数を切り捨て,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 数値を指定した任意の桁数で切り捨てます

#### TRUNC(数値, 桁数)

- 数値：切り捨て対象となる数値。
- 桁数：切捨てを行った後の桁数。

## 問題

![](/images/uploads/calc/calc-trunc-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsLXBLejJEa3I3YTA/view?usp=sharing&resourcekey=0-qcoZX9-OObM_9oSdWa-faw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

桁数を指定して数値を切り捨てる。

## 回答

![](/images/uploads/calc/calc-trunc-wzd.jpg)

1.  セル「D4」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「TRUNC」を選択。
4.  数値には、切り捨てる数値のあるセル<kbd>B4</kbd>と入力。
5.  桁数には、切り捨てる桁数<kbd>2</kbd>を直接入力するか、その数値が入ったセル<kbd>C4</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-trunc-rlt.jpg)
