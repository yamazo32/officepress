---
title: 'ISERROR｜値がエラーであるかを検証'
slug: 'iserror-excel'
permalink: '/msoffice/function-excel/iserror-excel/'
pubDate: '2015-07-16T09:00:59+09:00'
updatedDate: '2021-10-17T20:03:30+09:00'
firstImage: '/images/uploads/excel/excel-iserror-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '情報｜excel'
    slug: 'information-excel'
seo:
  title: 'ISERROR｜値がエラーであるかを検証【EXCEL】'
  keywords: 'ISERROR,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: 5
recommend: false
---

## 構文

### 値がエラーであるかどうかを検証します。

#### ISERROR(テストの対象)

- テストの対象：エラータイプであるかを検証する値を指定します。

## 問題

![](/images/uploads/excel/excel-iserror-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsWTNEcEJ6NTBHNkE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-5Y-s7MqExaJvlgdpNBgNrQ&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

各セルの値が、エラーかどうかを調べる。

## 回答

![](/images/uploads/excel/excel-iserror-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「情報」、関数「ISERROR」を選択し「OK」。
4.  テストの対象には、調べる対象となるセル<kbd>D3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/excel/excel-iserror-rlt.jpg)
<span class="text-danger">※通常、[IF](/msoffice/function-excel/if-excel/) 関数と組み合わせて条件文で使用されます。</span>
