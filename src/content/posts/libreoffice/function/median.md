---
title: 'MEDIAN｜データ範囲における数値の中央値'
slug: 'median'
permalink: '/libreoffice/function/median/'
pubDate: '2010-11-28T09:30:05+09:00'
updatedDate: '2021-10-17T18:23:45+09:00'
firstImage: '/images/uploads/calc/calc-median-qes.jpg'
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
  title: 'MEDIAN｜データの中央値【LibreOffice,OpenOffice】'
  keywords: 'MEDIAN,中央値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データの中央値を返します

#### MEDIAN(数値1; 数値2; …数値30)

- 数値1,数値2,…数値30：対象となる30個までの引数。

データ数が奇数のときに中央に位置する値のことです。 データ数が偶数の場合は、中央に位置する 2 つのデータの平均が中央値になります。

## 問題

![](/images/uploads/calc/calc-median-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMndGSk1fdkoxSjg/view?usp=sharing&resourcekey=0-sktmyTObtLf4sGmceutxPQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各教科の中央値を求める。

## 回答

![](/images/uploads/calc/calc-median-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「MEDIAN」を選択。
4.  国語のデータのあるセル範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-median-rlt.jpg)
<span class="text-danger">※データセットに奇数個の値が含まれる場合に中央の値を返します。</span>

<span class="text-danger">値の引数に偶数個の値が含まれる場合は、2 つの中央値の平均を返します。</span>
