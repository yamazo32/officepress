---
title: 'LOOKUP｜範囲から値を検索します'
slug: 'lookup'
permalink: '/libreoffice/function/lookup/'
pubDate: '2010-11-24T09:00:37+09:00'
updatedDate: '2021-10-17T18:25:23+09:00'
firstImage: '/images/uploads/calc/calc-lookup-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '表｜calc'
    slug: 'table-calc'
seo:
  title: 'LOOKUP｜検索範囲に対する対応範囲からデータを取り出す【LibreOffice,OpenOffice】'
  keywords: 'LOOKUP,データ,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 値を一行または一列の範囲で検査して、対応する値を返します

単一行または単一列範囲からセルの内容を返します。場合によっては、同じインデックスの割り当てられた値が、別の列と行で返されます。 VLOOKUP および HLOOKUP とは対照的に、検索および結果範囲は位置が異なる場合があります。隣り合っている必要はありません。さらに、LOOKUP の検索範囲は昇順に並べ替えます。並べ替えない場合、検索は使用できる結果をまったく返さない場合があります。

#### LOOKUP(検索基準; 検索範囲; 結果範囲)

- 検索基準：検査を行う値。
- 検索範囲：検査値を比較する1行または1列の範囲。
- 結果範囲：戻り値のリストである1行または1列の範囲。結果は、検索範囲で検出されたインスタンスと同じインデックスを持つ結果範囲のセルです。

## 問題

![](/images/uploads/calc/calc-lookup-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsdHdoS0NiQjhJMDA/view?usp=sharing&resourcekey=0-h1b49vPi_rlUipfWQr-8Nw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

商品管理表のIDに対する商品名と価格を求める。

## 回答

![](/images/uploads/calc/calc-lookup-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「LOOKUP」を選択。
4.  検索基準には、検索する値のあるセル<kbd>$B$10</kbd>と入力。
5.  検索範囲には、データのるセル範囲<kbd>$B$3:$I$7</kbd>と入力。
6.  結果範囲には、結果を返すはセル範囲<kbd>C3:C7</kbd>」と入力し「OK」。

※オートフィルを利用するため、検索基準と検索範囲の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-lookup-rlt.jpg)
