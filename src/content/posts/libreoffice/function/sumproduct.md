---
title: "SUMPRODUCT｜2つの配列の要素の積の合計"
slug: "sumproduct"
permalink: "/libreoffice/function/sumproduct/"
pubDate: "2011-01-04T09:00:34+09:00"
updatedDate: "2021-10-17T18:03:53+09:00"
firstImage: "/images/uploads/calc/calc-sumproduct-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "行列｜calc"
    slug: "procession-calc"
seo:
  title: "SUMPRODUCT｜2つの配列の要素の積の合計【LibreOffice,OpenOffice】"
  keywords: "SUMPRODUCT,数値の積の総和,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: 7
---

## 構文

### 引数として指定した配列の対応する要素間の積を計算し、さらにその和を返します

#### SUMPRODUCT(行列1; 行列2…行列30)

-   行列1;行列2…行列30 ：要素を乗算する30個までの行列。

## 問題

![](/images/uploads/calc/calc-sumproduct-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsQ0J2MUFPSHNJRGs/view?usp=sharing&resourcekey=0-TispUKVlwVV2DeOdsD5NwQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

売り上げた商品の仕入原価の合計を求める。

## 回答

![](/images/uploads/calc/calc-sumproduct-wzd.jpg)

1.  セル「F9」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「行列」、関数「SUMPRODUCT」を選択。
4.  行列1には、販売個数のあるセル範囲<kbd>C3:C8</kbd>と入力。
5.  行列2には、単価一覧のあるセル範囲<kbd>D3:D8</kbd>」と入力。
6.  行列3には、掛率一覧のあるセル範囲<kbd>E3:E8</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-sumproduct-rlt.jpg)
