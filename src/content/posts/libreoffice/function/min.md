---
title: 'MIN｜データ範囲における数値の最小値'
slug: 'min'
permalink: '/libreoffice/function/min/'
pubDate: '2010-11-30T09:00:35+09:00'
updatedDate: '2021-10-17T18:22:51+09:00'
firstImage: '/images/uploads/calc/calc-min-qes.jpg'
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
  title: 'MIN｜値の最小値【LibreOffice,OpenOffice】'
  keywords: 'MIN,最小値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 引数リストの最小値を返します

#### MIN(数値1; 数値2; …数値30)

- 数値1;数値2;…数値30：対象となる30個までの数値。

セル参照として渡されたセル範囲に数値とエラーがない場合は、0 を返します。MIN() と MAX() は、テキストセルを無視します。値 (数値またはテキスト) とエラーがない場合、関数 MINA() と MAXA() は 0 を返します。MIN(“文字列”) のようにMIN() または MAX() にリテラル文字列引数を渡すと、依然としてエラーになります。

## 問題

![](/images/uploads/calc/calc-min-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsdlFicGFIR1R0NEU/view?usp=sharing&resourcekey=0-aDAGghH9eDfyTS40iNWA6w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

テスト結果から各教科の最低点（最小値）を求める

## 回答

![](/images/uploads/calc/calc-min-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「MIN」を選択。
4.  数値1には、国語の点数のあるセル範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-min-rlt.jpg)
