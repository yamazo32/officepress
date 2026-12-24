---
title: 'MODE｜データ範囲における最頻値'
slug: 'mode'
permalink: '/libreoffice/function/mode/'
pubDate: '2010-12-05T09:00:04+09:00'
updatedDate: '2021-10-17T18:20:54+09:00'
firstImage: '/images/uploads/calc/calc-mode-qes.jpg'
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
  title: 'MODE｜データ中の最頻値【LibreOffice,OpenOffice】'
  keywords: 'MODE,最頻値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ中の最頻値を返します

#### MODE(数値1; 数値2; …数値30)

- 数値1;数値2;…数値30：計算するための1~30までの引数。

頻度が同じ値が複数ある場合は、その中の最小値を返します。 数値がすべて異なる場合には、エラー値を返します。

## 問題

![](/images/uploads/calc/calc-mode-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlseUJ2T0EyU2NPVU0/view?usp=sharing&resourcekey=0-elyqG6JvpWJFrqcXWWK11w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

最頻値を求める。

## 回答

![](/images/uploads/calc/calc-mode-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「MODE」を選択。
4.  数値1には、データのあるセル範囲<kbd>B3:B11</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-mode-rlt.jpg)
