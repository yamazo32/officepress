---
title: 'PERMUT｜順列の組合せの数を求める'
slug: 'permut'
permalink: '/libreoffice/function/permut/'
pubDate: '2010-12-11T09:00:40+09:00'
updatedDate: '2021-10-17T18:17:48+09:00'
firstImage: '/images/uploads/calc/calc-permut-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '統計｜calc'
    slug: 'statistics-calc'
seo:
  title: 'PERMUT｜順列の組合せの数を求める【LibreOffice,OpenOffice】'
  keywords: 'PERMUT,順列の組合せの数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### n 個のものから r 個取る順列の総数を返します

#### PERMUT(標本数n; 抜き取り数r)

- 標本数n：要素の総数。
- 抜き取り数r：一組に含まれる要素の数。

## 問題

![](/images/uploads/calc/calc-permut-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsLS1UWWpEUmlRTTA/view?usp=sharing&resourcekey=0-oM3qLULGg1bPCs2R4M4I8A)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各総数から抜取数分とるときの組合せの数を求める。

## 回答

![](/images/uploads/calc/calc-permut-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「PERMUT」を選択」。
4.  n には、選択元となる総数がるセル<kbd>B3</kbd>と入力。
5.  r には、抜き取る数のあるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-permut-rlt.jpg)
<span class="text-danger">※標準的な組み合わせ論関数で、通常 nPk と記述されます。</span>
