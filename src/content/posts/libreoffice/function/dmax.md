---
title: 'DMAX｜データベースから指定した条件を満たす最大値'
slug: 'dmax'
permalink: '/libreoffice/function/dmax/'
pubDate: '2010-10-26T09:00:46+09:00'
updatedDate: '2021-10-17T18:38:34+09:00'
firstImage: '/images/uploads/calc/calc-dmax-qes.jpg'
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
  title: 'DMAX｜データベースから指定した条件を満たす最大値【LibreOffice,OpenOffice】'
  keywords: 'DMAX,データベース,条件を満たす最大値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### データ範囲内で、検索条件にあったセルの最大値を返します

#### DMAX(データベース; データベースフィールド; 検索条件)

- データベース：データのあるセル範囲。
- データベースフィールド：検索条件をあてはめるデータベースフィールド（列）。
- 検索条件は、検索条件含むセル範囲。

## 問題

![](/images/uploads/calc/calc-dmax-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsaTF4WHV2dE5EMEU/view?usp=sharing&resourcekey=0-UVitqgi6RKW4ris-N0sNhA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

2組の各教科の最高点（最大値）を求める。

## 回答

![](/images/uploads/calc/calc-dmax-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「データベース」、関数「DMAX」を選択。
4.  データーベースには、データの含まれるセル範囲<kbd>$B$3:$I$8</kbd>と入力。
5.  データーベースフォールドには、国語の最高点を求めるので、セル<kbd>D3</kbd>と入力。
6.  検索条件には、検索条件を入力したセル範囲<kbd>$B$11:$B$12</kbd>と入力し「OK」。

※オートフィルを利用するため、データベースと検索条件の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/calc/calc-dmax-rlt.jpg)</span>
