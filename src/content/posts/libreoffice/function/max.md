---
title: 'MAX｜データ範囲における数値の最大値'
slug: 'max'
permalink: '/libreoffice/function/max/'
pubDate: '2010-11-27T09:00:36+09:00'
updatedDate: '2021-10-17T18:24:06+09:00'
firstImage: '/images/uploads/calc/calc-max-qes.jpg'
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
  title: 'MAX｜数値の最大値【LibreOffice,OpenOffice】'
  keywords: 'MAX,最大値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 引数リストの最大値を返します

#### MAX(数値1; 数値2; …数値30)

- 数値1;数値2;…数値30 ：対象となる30個までの数値。

## 問題

![](/images/uploads/calc/calc-max-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsNHhSb2ZKQVBONjA/view?usp=sharing&resourcekey=0-CL-FUpqlp61Kwae64CposQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

テスト結果から各教科の最高点（最大値）を求める。

## 回答

![](/images/uploads/calc/calc-max-wzd.jpg)

1.  セル「D11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「MAX」を選択。
4.  数値には、国語の点数があるセル範囲<kbd>D4:D8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-max-rlt.jpg)
