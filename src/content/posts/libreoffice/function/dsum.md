---
title: 'DSUM｜複数の条件を満たすセルの合計'
slug: 'dsum'
permalink: '/libreoffice/function/dsum/'
pubDate: '2010-10-28T09:00:25+09:00'
updatedDate: '2021-10-17T18:37:48+09:00'
firstImage: '/images/uploads/calc/calc-dsum-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: 'データベース｜calc'
    slug: 'db-calc'
seo:
  title: 'DSUM｜複数の条件を満たすセルの合計【LibreOffice,OpenOffice】'
  keywords: 'DSUM,複数の条件を満たす,セルの合計,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、検索条件にあったセルの合計を返します

#### DSUM(データベース; データベースフィールド; 検索条件)

- データベース：データのあるセル範囲。
- データベースフィールド：検索条件をあてはめるデータベースフィールド（列）。
- 検索条件は、検索条件含むセル範囲。

## 問題

![](/images/uploads/calc/calc-dsum-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsVDRwYlh4UlBfUW8/view?usp=sharing&resourcekey=0-QrioY4HZPDKTZrvsPhqlEQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

表の中から「ジーンズ」と「ステテコ」の合計金額を求める。

## 回答

![](/images/uploads/calc/calc-dsum-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「データベース」、関数「DSUM」を選択。
4.  データベースには、データの含まれるセル範囲<kbd>B2:D9</kbd>と入力。
5.  データベースフィールドには、金額を求めるので、見出しとなるセル<kbd>D2</kbd>と入力。 ※データ表が3列目なので、<kbd>3</kbd>と入力しても良い。
6.  検索条件には、検索条件が含まれるセル範囲<kbd>F2:F4</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-dsum-rlt.jpg)
