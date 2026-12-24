---
title: 'HLOOKUP｜検索条件に対応する値を返す（横方向）'
slug: 'hlookup-excel'
permalink: '/msoffice/function-excel/hlookup-excel/'
pubDate: '2015-07-09T09:00:42+09:00'
updatedDate: '2021-10-17T20:13:06+09:00'
firstImage: '/images/uploads/excel/excel-hlookup-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '検索・行列｜excel'
    slug: 'procession-excel'
seo:
  title: 'HLOOKUP｜検索条件に対応する値を返す（横方向）【EXCEL】'
  keywords: 'HLOOKUP,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### テーブルの上端行または配列内の特定の値を検索し、テーブルまたは配列内の指定した行から同じ列の値を返します。

#### HLOOKUP(検索値, 範囲, 行番号, \[検索の型\])

- 検索値：テーブルの上端行で検索する値を指定します。検索値には、値、参照、または文字列を指定します。
- 範囲：データを検索する情報のテーブルです。セル範囲への参照またはセル範囲名を使用します。
- 行番号：一致する値を返す、範囲内の行番号。
- \[検索の型\]：HLOOKUP を使用して検索値と完全に一致する値だけを検索するか、その近似値を含めて検索するかを指定する論理値です。

## 問題

![](/images/uploads/excel/excel-hlookup-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlseXBiaU51dFcwQzA/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-GDLP9zmpIewxBNMBO1VhnA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

成績表から、5行目（阿部友美）の各項目の値を引き出す。

## 回答

![](/images/uploads/excel/excel-hlookup-wzd.jpg)

1.  セル「B11」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「HLOOKUP」を選択し「OK」。
4.  検索値には、検索する値のあるセル<kbd>B10</kbd>と入力。
5.  範囲には、データのるセル範囲<kbd>$B$3:$I$8</kbd>と入力。
6.  行番号には、値を返す行番号<kbd>5</kbd>と入力。
7.  検索の型には、並べ替えを行っていないので<kbd>false(0)</kbd>と入力し「OK」。

※オートフィルを利用するため、範囲の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/excel/excel-hlookup-rlt.jpg)
