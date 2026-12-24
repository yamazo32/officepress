---
title: 'COUNT｜範囲内の数値の個数'
slug: 'count'
permalink: '/libreoffice/function/count/'
pubDate: '2010-10-15T09:00:51+09:00'
updatedDate: '2021-10-17T18:47:20+09:00'
firstImage: '/images/uploads/calc/calc-count-qes.jpg'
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
  title: 'COUNT｜範囲内の数値の個数【LibreOffice,OpenOffice】'
  keywords: 'COUNT,数値,個数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィスープンオフィス'
recommend: false
---

## 構文

### 引数リストに含まれる数値データの個数を返します

#### COUNT(値1; 値2; … 値30)

- 値 1; 値 2, …値30：数えられる値。

## 問題

![](/images/uploads/calc/calc-count-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsZ3RXcUxJS1BETlU/view?usp=sharing&resourcekey=0-nyb_L3TCNXCI2YTnAqGE8w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

商品を仕入れた業者の数を求める。

## 回答

![](/images/uploads/calc/calc-count-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「COUNT」を選択。
4.  数値1には、データの含まれるセル<kbd>C3:C9</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-count-rlt.jpg)
<span class="text-danger">※COUNT 関数は数値のみをカウントし、テキスト値は無視されます。</span></span>
