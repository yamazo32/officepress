---
title: 'DMIN｜データベースから指定した条件を満たす最小値'
slug: 'dmin'
permalink: '/libreoffice/function/dmin/'
pubDate: '2010-10-27T09:00:22+09:00'
updatedDate: '2021-10-17T18:38:11+09:00'
firstImage: '/images/uploads/calc/calc-dmin-qes.jpg'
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
  title: 'DMIN｜データベースから指定した条件を満たす最小値【LibreOffice,OpenOffice】'
  keywords: 'DMIN,データベース,指定した条件を満たす最小値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、検索条件にあったセルの最小値を返します

#### DMIN(データベース; データベースフィールド; 検索条件)

- データベース：データのあるセル範囲。
- データベースフィールド：検索条件をあてはめるデータベースフィールド（列）。
- 検索条件は、検索条件含むセル範囲。

## 問題

![](/images/uploads/calc/calc-dmin-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsbEJLQTh6eWlxUFE/view?usp=sharing&resourcekey=0-JdOTFHglyxRJqQ4J2GQxzw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

2組の各教科の最低点（最小値）を求める。

## 回答

![](/images/uploads/calc/calc-dmin-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「データベース」、関数「DMIN」を選択。
4.  データーベースには、データの含まれるセル範囲<kbd>$B$3:$I$8</kbd>と入力。
5.  データーベースフォールドには、国語の最低点を求めるので、セル<kbd>D3</kbd>と入力。
6.  検索条件には、検索条件を入力したセル<kbd>$B$11:$B$12</kbd>と入力し「OK」。

※オートフィルを利用するため、データベースと検索条件の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-dmin-rlt.jpg)</span>
