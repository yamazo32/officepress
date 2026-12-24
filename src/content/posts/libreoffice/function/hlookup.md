---
title: 'HLOOKUP｜検索条件に対応する値を返す（横方向）'
slug: 'hlookup'
permalink: '/libreoffice/function/hlookup/'
pubDate: '2010-11-06T09:00:00+09:00'
updatedDate: '2021-10-17T18:33:27+09:00'
firstImage: '/images/uploads/calc/calc-hlookup-qes.jpg'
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
  title: 'HLOOKUP｜検索条件に対応する値を返す（横方向）【LibreOffice,OpenOffice】'
  keywords: 'HLOOKUP,検索条件,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 範囲内の一行目で列を特定し、その列の指定行のセルの値を返します

#### HLOOKUP(検索値; 配列; インデックス; データ順序)

- 検索値：1行目で検索する値。
- 配列：関数の対象となる範囲。
- インデックス：範囲内での行番号。
- データ順序：指定なし、あるいはTRUEを指定するには1行目のデータが昇順に並んでいる必要があります。

## 問題

![](/images/uploads/calc/calc-hlookup-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsVVVVbVdibnhPeUE/view?usp=sharing&resourcekey=0-78ZraHnM-FtMLHH6wGLdww)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

成績表から、阿部友美の各項目の値を引き出す。

## 回答

![](/images/uploads/calc/calc-hlookup-wzd.jpg)

1.  セル「B11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「HLOOKUP」を選択。
4.  検索値には、抜き出したい項目のあるセル<kbd>B10</kbd>と入力。
5.  配列には、データのるセル範囲<kbd>$B$3:$I$8</kbd>と入力。
6.  インデックスには、値を返す行番号<kbd>5</kbd>と入力。
7.  並び替え順序には、検索条件のＩＤが昇順ではないので<kbd>0</kbd>と入力し「OK」。

※オートフィルを利用するため、配列の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-hlookup-rlt.jpg)
