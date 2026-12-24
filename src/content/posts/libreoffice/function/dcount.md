---
title: 'DCOUNT｜データベースから条件を満たすレコード中でセル内が数値の個数'
slug: 'dcount'
permalink: '/libreoffice/function/dcount/'
pubDate: '2010-10-22T09:00:13+09:00'
updatedDate: '2021-10-17T18:43:01+09:00'
firstImage: '/images/uploads/calc/calc-dcount-qes.jpg'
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
  title: 'DCOUNT｜データベースから条件を満たすレコード中でセル内が数値の個数【LibreOffice,OpenOffice】'
  keywords: 'DCOUNT,データベース,個数,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、条件にあったセルの数を数えます

#### DCOUNT(データベース; データベースフィールド; 検索条件)

- データベース：データのあるセル範囲。
- データベースフィールド：検索条件をあてはめるデータベースフィールド（列）。
- 検索条件は、検索条件含むセル範囲。

## 問題

![](/images/uploads/calc/calc-dcount-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlscGhnZHBGUk9fYVE/view?usp=sharing&resourcekey=0-0Yg6RbteG6mjpFrOTkMg9g)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

身長が170cm以上の人数を調べる。

## 回答

![](/images/uploads/calc/calc-dcount-wzd.jpg)

1.  セル「C10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「データベース」、関数「DCOUNT」を選択。
4.  データーベースには、ラベル（見出し）を含むセル範囲<kbd>B3:E8</kbd>と入力。
5.  データーベースフォールドには、調べる対象のラベル（見出し）であるセル<kbd>D3</kbd>を選択。
6.  検索条件には、検索条件を入力したセル範囲<kbd>G3:G4</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-dcount-rlt.jpg)</span>
