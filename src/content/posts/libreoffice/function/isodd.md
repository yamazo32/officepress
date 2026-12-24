---
title: 'ISODD｜指定した値が奇数であるか検証'
slug: 'isodd'
permalink: '/libreoffice/function/isodd/'
pubDate: '2010-11-16T09:00:27+09:00'
updatedDate: '2021-10-17T18:29:13+09:00'
firstImage: '/images/uploads/calc/calc-isodd-qes.jpg'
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
  title: 'ISODD｜指定した値が奇数であるか検証【LibreOffice,OpenOffice】'
  keywords: 'ISODD,奇数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 値が奇数の場合は、TRUEを返します

#### ISODD(値)

- 値：検査対象となる値。値が整数ではない場合、小数点以下のすべての桁数は無視されます。値の符号も無視されます。

## 問題

![](/images/uploads/calc/calc-isodd-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsS3NqSzdFaWdUZFk/view?usp=sharing&resourcekey=0-XbwZmCmkE1kk3l0O4hAdXQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

値が、奇数であるか調べる。

## 回答

![](/images/uploads/calc/calc-isodd-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「情報」、関数「ISODD」を選択。
4.  値には、調べる対象となるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-isodd-rlt.jpg)
<span class="text-danger">※通常、IF 関数と組み合わせて条件文で使用されます。</span>
