---
title: 'DMAX｜データベースから指定した条件を満たす最大値'
slug: 'dmax-excel'
permalink: '/msoffice/function-excel/dmax-excel/'
pubDate: '2015-06-28T09:00:13+09:00'
updatedDate: '2021-10-17T20:24:08+09:00'
firstImage: '/images/uploads/excel/excel-dmax-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: 'データベース｜excel'
    slug: 'db-excel'
seo:
  title: 'DMAX｜データベースから指定した条件を満たす最大値【EXCEL】'
  keywords: 'DMAX,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### データベースの指定された列を検索し、条件を満たすレコードの最大値を返します。

#### DMAX(データベース, フィールド, 検索条件)

- データベース：リストまたはデータベースを構成するセル範囲を指定します。
- フィールド：関数の中で使用する列を指定します。
- 条件：指定した条件が設定されているセル範囲を指定します。

## 問題

![](/images/uploads/excel/excel-dmax-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsMm0xd2NfSVdOYUE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-ooATKwuoKvnb-66n5_ULQA&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

2組の各教科の最高点（最大値）を求める。

## 回答

![](/images/uploads/excel/excel-dmax-wzd.jpg)

1.  セル「D12」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「データベース」、関数「DMAX」を選択し「OK」
4.  データーベースには、データの含まれるセル範囲<kbd>$B$3:$I$8</kbd>と入力。
5.  フィールドには、国語の最高点を求めるので、セル<kbd>D3</kbd>と入力。
6.  条件には、検索条件を入力したセル範囲<kbd>$B$11:$B$12</kbd>と入力し「OK」。

※オートフィルを利用するため、データベースと条件部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/excel/excel-dmax-rlt.jpg)
