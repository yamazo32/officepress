---
title: "VLOOKUP｜検索条件に対応する値を返す（縦方向）"
slug: "vlookup"
permalink: "/libreoffice/function/vlookup/"
pubDate: "2011-01-14T09:00:26+09:00"
updatedDate: "2021-10-17T17:58:29+09:00"
firstImage: "/images/uploads/calc/calc-vlookup-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "表｜calc"
    slug: "table-calc"
seo:
  title: "VLOOKUP｜検索条件に対応する値を返す（縦方向）【LibreOffice,OpenOffice】"
  keywords: "VLOOKUP,検索条件に対応する値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: 4
---

## 構文

### 範囲内の一行目で行を特定し、その行の指定列のセルの値を返します

#### VLOOKUP(検索基準; 配列; インデックス; データ順序)

-   検索基準：1列目で検索する値。
-   配列：関数の対象となる範囲。
-   インデックス：範囲内での列番号。最初の列の番号は、1です。
-   データ順序：指定あるいはTRUEを指定するには1列目のデータが昇順に並んでいる必要があります。

## 問題

![](/images/uploads/calc/calc-vlookup-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsWGVzb0dmX2VrMWs/view?usp=sharing&resourcekey=0-8uJLBEVUY9crqqtx-3yoRw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

商品ID：1003の商品名と価格を抜き出す。

## 回答

![](/images/uploads/calc/calc-vlookup-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「VLOOKUP」を選択。
4.  検索基準には、検索するIDが入力されたセル<kbd>$B$10</kbd>と入力。
5.  配列には、検索対象となるセル範囲<kbd>$B$3:$D$7</kbd>と入力。
6.  インデックスには、商品名を抜き取るので、データ2列目である<kbd>2</kbd>と入力。
7.  データ順序には、検索条件のＩＤが昇順であるので<kbd>True</kbd>と入力し「OK」。

※オートフィルを利用するため、検索基準と配列の部分は絶対参照としました。 <span style="color: #dc3545;">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-vlookup-rlt.jpg)
