---
title: 'VLOOKUP｜検索条件に対応する値を返す（縦方向）'
slug: 'vlookup-excel'
permalink: '/msoffice/function-excel/vlookup-excel/'
pubDate: '2015-09-16T09:00:57+09:00'
updatedDate: '2021-10-17T19:28:02+09:00'
firstImage: '/images/uploads/excel/excel-vlookup-qes.jpg'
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
  title: 'VLOOKUP｜検索条件に対応する値を返す（縦方向）【Excel】'
  keywords: 'VLOOKUP,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
recommend: 3
---

## 構文

### テーブルの上端行または配列内の特定の値を検索し、テーブルまたは配列内の指定した列から同じ行の値を返します。

#### VLOOKUP(検索値, 範囲, 列番号, \[検索の型\])

- 検索値：検索の対象となる値。この値は、範囲で指定したセル範囲の左端の列に入っていなければなりません。
- 範囲：検索値と戻り値を検索するセル範囲。
- 列番号：戻り値を含む列の番号。
- \[検索の型\]：検索対象の列（指定した範囲の先頭列）が並べ替え済みであるかを指定します。 （デフォルトは TRUE）

## 問題

![](/images/uploads/excel/excel-vlookup-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsYVhNZGtyRXZ2WEk/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-PHSf21tc1w_g4nWUJR8Vew&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

商品ID：1003の商品名と価格を抜き出す。

## 回答

![](/images/uploads/excel/excel-vlookup-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「VLOOKUP」を選択し「OK」。
4.  検索値には、検索するIDが入力されたセル<kbd>$B$10</kbd>と入力。
5.  範囲には、検索対象となるセル範囲<kbd>$B$3:$D$7</kbd>と入力。
6.  列番号には、商品名を抜き取るので、データ2列目である<kbd>2</kbd>と入力。
7.  検索の型には、IDが並び替え済みなので<kbd>True</kbd>と入力し「OK」。

※オートフィルを利用するため、検索値と範囲の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/excel/excel-vlookup-rlt.jpg)
